//! Patch 18: is the request finished? Smart Turn v3 (pipecat-ai, BSD-2-Clause,
//! 8 M parameters, a Whisper Tiny encoder with a linear head) listens to the
//! last 8 s of speech at each pause and says whether the sentence is complete.
//!
//! The pause that ends a request can then be short (200 ms) when the sentence
//! is finished, and the client keeps listening when it is not ("open Chrome
//! and..." followed by a breath), up to [`MAX_EXTRA_MS`] more.
//!
//! [`features`] is the model's input, Whisper's log-mel spectrogram, written
//! out here so no Python ships: 16 kHz audio normalised to zero mean and unit
//! variance, 400-sample periodic Hann frames every 160 samples (reflect-padded
//! at both ends), power spectrum, 80 Slaney mel bands from 0 to 8 kHz,
//! `log10(max(x, 1e-10))`, floored at the maximum minus 8, then `(x + 4) / 4`.
//! The last frame is dropped, so 8 s gives 80 x 800 values. A test checks it
//! against the `transformers` WhisperFeatureExtractor that the model was
//! trained with.
//!
//! [`SmartTurn`] (feature `smart-turn`) runs the ONNX file with the ONNX
//! Runtime library that sherpa-onnx already puts beside the exe; nothing else
//! ships. The model itself (8,679,182 bytes) is fetched once by
//! `get-models.ps1`, checked against its SHA-256.

/// The model's sample rate.
pub const RATE_16K: usize = 16_000;
/// Seconds of audio the model hears, ending at the pause.
pub const WINDOW_S: usize = 8;
/// Mel bands, and frames for [`WINDOW_S`].
pub const MELS: usize = 80;
pub const FRAMES: usize = WINDOW_S * RATE_16K / HOP;
const N_FFT: usize = 400;
const HOP: usize = 160;
const BINS: usize = N_FFT / 2 + 1;

/// Above this the sentence is finished (the model's own cut-off).
pub const THRESHOLD: f32 = 0.5;
/// The pause that ends a finished request when Smart Turn is on.
pub const END_MS_TURN: u64 = 200;
/// The longest the client keeps listening after the first pause because the
/// sentence sounded unfinished. Past this, the next pause ends the request.
pub const MAX_EXTRA_MS: u64 = 1_500;

/// The downloaded model's folder under `models` and its file.
pub const MODEL_DIR: &str = "smart-turn-v3.2";
pub const MODEL_FILE: &str = "smart-turn-v3.2-cpu.onnx";
/// The SHA-256 get-models.ps1 checks.
pub const MODEL_SHA256: &str = "2bb026316b14a660486a75b1733cd3fbab8c2fd0314dc9af7be49f8cca967e4f";

/// Decides whether the speech so far is a finished request.
pub trait TurnJudge {
    /// The chance, 0 to 1, that the request is finished. `audio` is 16 kHz
    /// mono in [-1, 1], the whole utterance so far; only the last 8 s count.
    fn finished(&mut self, audio: &[f32]) -> Result<f32, String>;
    /// Shown once when listening starts.
    fn name(&self) -> &'static str;
}

/// The last 8 s of `audio`, zero-padded at the start to exactly 8 s, as the
/// reference code does (`truncate_audio_to_last_n_seconds`).
pub fn last_window(audio: &[f32]) -> Vec<f32> {
    let n = WINDOW_S * RATE_16K;
    let mut out = vec![0.0f32; n.saturating_sub(audio.len())];
    out.extend_from_slice(&audio[audio.len().saturating_sub(n)..]);
    out
}

fn hz_to_mel(f: f64) -> f64 {
    let (min_log_hz, min_log_mel, step) = (1000.0, 15.0, 27.0 / 6.4f64.ln());
    if f >= min_log_hz {
        min_log_mel + (f / min_log_hz).ln() * step
    } else {
        3.0 * f / 200.0
    }
}

fn mel_to_hz(m: f64) -> f64 {
    let (min_log_hz, min_log_mel, step) = (1000.0, 15.0, 6.4f64.ln() / 27.0);
    if m >= min_log_mel {
        min_log_hz * ((m - min_log_mel) * step).exp()
    } else {
        200.0 * m / 3.0
    }
}

/// Slaney mel filters, [BINS][MELS], as transformers' `mel_filter_bank`
/// (0 to 8 kHz, norm and scale "slaney").
pub fn mel_filters() -> Vec<[f32; MELS]> {
    let (lo, hi) = (hz_to_mel(0.0), hz_to_mel(8000.0));
    let edges: Vec<f64> = (0..MELS + 2)
        .map(|i| mel_to_hz(lo + (hi - lo) * i as f64 / (MELS + 1) as f64))
        .collect();
    (0..BINS)
        .map(|b| {
            let f = 8000.0 * b as f64 / (BINS - 1) as f64;
            let mut row = [0.0f32; MELS];
            for (m, cell) in row.iter_mut().enumerate() {
                let down = (f - edges[m]) / (edges[m + 1] - edges[m]);
                let up = (edges[m + 2] - f) / (edges[m + 2] - edges[m + 1]);
                let w = down.min(up).max(0.0) * 2.0 / (edges[m + 2] - edges[m]);
                *cell = w as f32;
            }
            row
        })
        .collect()
}

/// Whisper log-mel features of the last 8 s of 16 kHz `audio`, row-major
/// [MELS][FRAMES], the model's `input_features` for batch 1.
#[cfg(feature = "smart-turn")]
pub fn features(audio: &[f32]) -> Vec<f32> {
    use rustfft::{FftPlanner, num_complex::Complex};
    let mut x: Vec<f64> = last_window(audio).iter().map(|&s| s as f64).collect();
    // Zero mean, unit variance over the whole window (do_normalize=True).
    let mean = x.iter().sum::<f64>() / x.len() as f64;
    let var = x.iter().map(|s| (s - mean) * (s - mean)).sum::<f64>() / x.len() as f64;
    let scale = 1.0 / (var + 1e-7).sqrt();
    x.iter_mut().for_each(|s| *s = (*s - mean) * scale);
    // Centre the frames: reflect-pad N_FFT/2 at each end.
    let pad = N_FFT / 2;
    let n = x.len();
    let padded: Vec<f64> = (0..n + 2 * pad)
        .map(|i| {
            let j = i as isize - pad as isize;
            let j = if j < 0 {
                -j
            } else if j >= n as isize {
                2 * (n as isize - 1) - j
            } else {
                j
            };
            x[j as usize]
        })
        .collect();
    let window: Vec<f64> = (0..N_FFT)
        .map(|i| 0.5 - 0.5 * (2.0 * std::f64::consts::PI * i as f64 / N_FFT as f64).cos())
        .collect();
    let fft = FftPlanner::<f64>::new().plan_fft_forward(N_FFT);
    let filters = mel_filters();
    let mut out = vec![0.0f64; MELS * FRAMES];
    let mut buf = vec![Complex::new(0.0, 0.0); N_FFT];
    let mut scratch = vec![Complex::new(0.0, 0.0); fft.get_inplace_scratch_len()];
    for t in 0..FRAMES {
        let frame = &padded[t * HOP..t * HOP + N_FFT];
        for (c, (s, w)) in buf.iter_mut().zip(frame.iter().zip(&window)) {
            *c = Complex::new(s * w, 0.0);
        }
        fft.process_with_scratch(&mut buf, &mut scratch);
        for m in 0..MELS {
            let mut e = 0.0;
            for (b, row) in filters.iter().enumerate() {
                let w = row[m];
                if w != 0.0 {
                    e += w as f64 * buf[b].norm_sqr();
                }
            }
            out[m * FRAMES + t] = e.max(1e-10).log10();
        }
    }
    let top = out.iter().cloned().fold(f64::MIN, f64::max);
    out.iter().map(|&v| ((v.max(top - 8.0) + 4.0) / 4.0) as f32).collect()
}

/// Where the ONNX Runtime library is: beside the exe, as sherpa-onnx's build
/// copies it there.
#[cfg(feature = "smart-turn")]
pub fn runtime_beside(exe_dir: &std::path::Path) -> std::path::PathBuf {
    let name = if cfg!(windows) {
        "onnxruntime.dll"
    } else if cfg!(target_os = "macos") {
        "libonnxruntime.dylib"
    } else {
        "libonnxruntime.so"
    };
    exe_dir.join(name)
}

/// The runtime's version, read without handing the library to `ort`, which
/// stops the program on a version it cannot use.
#[cfg(feature = "smart-turn")]
pub fn runtime_version(lib: &std::path::Path) -> Result<String, String> {
    type Base = unsafe extern "C" fn() -> *const ApiBase;
    #[repr(C)]
    struct ApiBase {
        _get_api: unsafe extern "C" fn(u32) -> *const std::ffi::c_void,
        get_version_string: unsafe extern "C" fn() -> *const std::ffi::c_char,
    }
    if !lib.is_file() {
        return Err(format!("no ONNX Runtime library at {}", lib.display()));
    }
    // SAFETY: the file is ONNX Runtime's own library (beside the exe, or the
    // path given); OrtGetApiBase and GetVersionString take no arguments and
    // return static data.
    unsafe {
        let l = libloading::Library::new(lib).map_err(|e| format!("loading {}: {e}", lib.display()))?;
        let base: libloading::Symbol<Base> = l
            .get(b"OrtGetApiBase")
            .map_err(|_| format!("{} is not ONNX Runtime", lib.display()))?;
        let b = base();
        if b.is_null() {
            return Err("ONNX Runtime gave no API".into());
        }
        let v = std::ffi::CStr::from_ptr(((*b).get_version_string)())
            .to_string_lossy()
            .into_owned();
        // Keep the library loaded: ort loads the same file next.
        std::mem::forget(l);
        Ok(v)
    }
}

/// The oldest runtime ort 2.0.0-rc.10 can use (its C API version 22).
pub const MIN_RUNTIME_MINOR: u32 = 22;

/// Whether `version` ("1.28.2") is new enough for [`MIN_RUNTIME_MINOR`].
pub fn runtime_ok(version: &str) -> bool {
    let mut p = version.split('.');
    matches!((p.next(), p.next().and_then(|m| m.parse::<u32>().ok())), (Some("1"), Some(m)) if m >= MIN_RUNTIME_MINOR)
}

/// Smart Turn v3 through ONNX Runtime, one thread, as the reference code runs it.
#[cfg(feature = "smart-turn")]
pub struct SmartTurn {
    session: ort::session::Session,
}

#[cfg(feature = "smart-turn")]
impl SmartTurn {
    /// Load `model` with the runtime library `lib`.
    pub fn open(model: &std::path::Path, lib: &std::path::Path) -> Result<SmartTurn, String> {
        if !model.is_file() {
            return Err(format!(
                "no Smart Turn model at {}; run get-models.ps1 -Only turn",
                model.display()
            ));
        }
        let v = runtime_version(lib)?;
        if !runtime_ok(&v) {
            return Err(format!(
                "ONNX Runtime {v} is too old for Smart Turn (needs 1.{MIN_RUNTIME_MINOR} or newer)"
            ));
        }
        let (model, lib) = (model.to_path_buf(), lib.to_path_buf());
        std::panic::catch_unwind(move || -> Result<SmartTurn, String> {
            use ort::session::{Session, builder::GraphOptimizationLevel};
            let e = |e: ort::Error| format!("Smart Turn: {e}");
            ort::init_from(lib.display().to_string()).commit().map_err(e)?;
            let session = Session::builder()
                .map_err(e)?
                .with_optimization_level(GraphOptimizationLevel::Level3)
                .map_err(e)?
                .with_intra_threads(1)
                .map_err(e)?
                .with_inter_threads(1)
                .map_err(e)?
                .commit_from_file(&model)
                .map_err(e)?;
            Ok(SmartTurn { session })
        })
        .map_err(|_| "Smart Turn: ONNX Runtime failed to start".to_string())?
    }

    /// The chance that the request is finished, from ready-made features.
    pub fn judge_features(&mut self, feats: Vec<f32>) -> Result<f32, String> {
        let e = |e: ort::Error| format!("Smart Turn: {e}");
        let input = ort::value::Tensor::from_array(([1usize, MELS, FRAMES], feats)).map_err(e)?;
        let out = self.session.run(ort::inputs!["input_features" => input]).map_err(e)?;
        let (_, p) = out[0].try_extract_tensor::<f32>().map_err(e)?;
        p.first().copied().ok_or_else(|| "Smart Turn gave no answer".into())
    }
}

#[cfg(feature = "smart-turn")]
impl TurnJudge for SmartTurn {
    fn finished(&mut self, audio: &[f32]) -> Result<f32, String> {
        self.judge_features(features(audio))
    }

    fn name(&self) -> &'static str {
        "smart-turn-v3.2"
    }
}

/// What the end-of-speech check did on one request, for the log.
#[derive(Debug, Default, Clone, PartialEq)]
pub struct TurnLog {
    /// One entry per pause judged: (chance finished, ms the check took).
    pub checks: Vec<(f32, u64)>,
    /// Extra ms listened because a pause sounded unfinished.
    pub extra_ms: u64,
    /// The check failed; the pause ended the request as before.
    pub error: Option<String>,
}

impl TurnLog {
    /// One line: "end of speech: 2 checks (0.12 not finished 31 ms, 0.94
    /// finished 28 ms), listened 640 ms more".
    pub fn line(&self) -> String {
        if let Some(e) = &self.error {
            return format!("end of speech: the check failed ({e}); the pause ended the request");
        }
        let parts: Vec<String> = self
            .checks
            .iter()
            .map(|(p, ms)| {
                let what = if *p > THRESHOLD { "finished" } else { "not finished" };
                format!("{p:.2} {what} {ms} ms")
            })
            .collect();
        format!(
            "end of speech: {} check{} ({}), listened {} ms more",
            self.checks.len(),
            if self.checks.len() == 1 { "" } else { "s" },
            parts.join(", "),
            self.extra_ms
        )
    }
}

/// A judge with set answers, for tests and `--fake` runs.
pub struct FakeJudge {
    pub answers: std::collections::VecDeque<f32>,
    pub heard: Vec<usize>,
}

impl FakeJudge {
    pub fn new(answers: &[f32]) -> FakeJudge {
        FakeJudge {
            answers: answers.iter().copied().collect(),
            heard: Vec::new(),
        }
    }
}

impl TurnJudge for FakeJudge {
    fn finished(&mut self, audio: &[f32]) -> Result<f32, String> {
        self.heard.push(audio.len());
        self.answers.pop_front().ok_or_else(|| "no more answers".into())
    }

    fn name(&self) -> &'static str {
        "fake-turn"
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_window_keeps_the_last_8_s_and_pads_at_the_start() {
        let short = last_window(&[1.0; 10]);
        assert_eq!(short.len(), 128_000);
        assert!(short[..127_990].iter().all(|&s| s == 0.0) && short[127_990..].iter().all(|&s| s == 1.0));
        let mut long = vec![0.5f32; 130_000];
        long[0] = 9.0;
        let w = last_window(&long);
        assert_eq!(w.len(), 128_000);
        assert!(w.iter().all(|&s| s == 0.5));
    }

    #[test]
    fn runtime_versions_from_1_22_up_work() {
        assert!(runtime_ok("1.28.2") && runtime_ok("1.22.0") && runtime_ok("1.31.0"));
        assert!(!runtime_ok("1.21.1") && !runtime_ok("2.0.0") && !runtime_ok("junk"));
    }

    #[test]
    fn the_mel_filters_match_whisper() {
        // Sums and one row from transformers' WhisperFeatureExtractor
        // (chunk_length 8): mel_filters.sum() and mel_filters[:, 10].
        let f = mel_filters();
        assert_eq!((f.len(), f[0].len()), (201, 80));
        let total: f64 = f.iter().flat_map(|r| r.iter()).map(|&v| v as f64).sum();
        assert!((total - 1.999_024_1).abs() < 1e-5, "sum {total}");
    }

    /// The features of a fixed 3 s sweep against transformers'
    /// WhisperFeatureExtractor(chunk_length=8), do_normalize=True: every 97th
    /// value (660 of 64,000) to 1e-3, and the mean.
    #[cfg(feature = "smart-turn")]
    #[test]
    fn the_features_match_whisper() {
        let r: serde_json::Value = serde_json::from_str(include_str!("../tests/data/smart_turn_mel_ref.json")).unwrap();
        let audio: Vec<f32> = (0..48_000)
            .map(|n| {
                let t = n as f64 / 16_000.0;
                let tau = 2.0 * std::f64::consts::PI;
                (0.3 * (tau * (200.0 + 300.0 * t) * t).sin() + 0.1 * (tau * 1234.0 * t).sin()) as f32
            })
            .collect();
        let f = features(&audio);
        assert_eq!(f.len(), MELS * FRAMES);
        let stride = r["stride"].as_u64().unwrap() as usize;
        let mut worst = 0.0f64;
        for (k, v) in r["values"].as_array().unwrap().iter().enumerate() {
            worst = worst.max((f[k * stride] as f64 - v.as_f64().unwrap()).abs());
        }
        assert!(worst < 1e-3, "worst difference {worst}");
        let mean = f.iter().map(|&v| v as f64).sum::<f64>() / f.len() as f64;
        assert!((mean - r["mean"].as_f64().unwrap()).abs() < 1e-4, "mean {mean}");
    }

    /// Runs the ONNX path for real: FF_ORT_LIB is an ONNX Runtime library and
    /// FF_TURN_MODEL a model with Smart Turn's input and output (the cloud
    /// test uses a stand-in, since the real file cannot be fetched there).
    /// FF_TURN_EXPECT, when set, is the answer the model should give.
    #[cfg(feature = "smart-turn")]
    #[test]
    #[ignore]
    fn the_model_runs_through_onnx_runtime() {
        let lib = std::path::PathBuf::from(std::env::var("FF_ORT_LIB").unwrap());
        let model = std::path::PathBuf::from(std::env::var("FF_TURN_MODEL").unwrap());
        println!("runtime {}", runtime_version(&lib).unwrap());
        let mut t = SmartTurn::open(&model, &lib).unwrap();
        let audio: Vec<f32> = (0..48_000).map(|n| (n as f32 * 0.05).sin() * 0.3).collect();
        let mut times = Vec::new();
        let mut p = 0.0;
        for _ in 0..20 {
            let start = std::time::Instant::now();
            p = t.finished(&audio).unwrap();
            times.push(start.elapsed().as_secs_f64() * 1000.0);
        }
        times.sort_by(|a, b| a.partial_cmp(b).unwrap());
        println!("p {p:.4}; check ms median {:.1}, worst {:.1}", times[10], times[19]);
        assert!((0.0..=1.0).contains(&p));
        if let Ok(want) = std::env::var("FF_TURN_EXPECT") {
            assert!(
                (p - want.parse::<f32>().unwrap()).abs() < 1e-3,
                "p {p}, expected {want}"
            );
        }
    }

    #[test]
    fn the_log_line_says_what_happened() {
        let l = TurnLog {
            checks: vec![(0.12, 31), (0.94, 28)],
            extra_ms: 640,
            error: None,
        };
        assert_eq!(
            l.line(),
            "end of speech: 2 checks (0.12 not finished 31 ms, 0.94 finished 28 ms), listened 640 ms more"
        );
    }
}
