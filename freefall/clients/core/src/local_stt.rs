//! Speech to text on the laptop (the `local-voice` feature).
//!
//! A streaming Zipformer transducer through sherpa-onnx (Apache-2.0). The
//! model directory holds `encoder*.onnx`, `decoder*.onnx`, `joiner*.onnx`
//! (the `.int8.onnx` files are used when present) and `tokens.txt`, as in
//! sherpa-onnx's `sherpa-onnx-streaming-zipformer-en-20M-2023-02-17` archive.
//!
//! It runs while you talk: [`LocalStt::feed`] takes each step of microphone
//! audio and returns the words so far, so the client can print them before
//! you finish. [`LocalStt::finish`] returns the final text. No audio and no
//! text leave the laptop; the brain receives only the final text.

use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

use sherpa_onnx::{
    OnlineModelConfig, OnlineRecognizer, OnlineRecognizerConfig, OnlineStream,
    OnlineTransducerModelConfig,
};

use crate::audio::RATE;

/// Finds `<part>*.onnx` in `dir`, preferring the int8 file.
fn pick(dir: &Path, part: &str) -> Result<PathBuf, String> {
    let mut plain = None;
    let mut int8 = None;
    let entries = std::fs::read_dir(dir)
        .map_err(|e| format!("local speech: cannot read {}: {e}", dir.display()))?;
    for entry in entries.flatten() {
        let name = entry.file_name().to_string_lossy().into_owned();
        if !name.starts_with(part) || !name.ends_with(".onnx") {
            continue;
        }
        if name.ends_with(".int8.onnx") {
            int8 = Some(entry.path());
        } else {
            plain = Some(entry.path());
        }
    }
    int8.or(plain)
        .ok_or_else(|| format!("local speech: no {part}*.onnx in {}", dir.display()))
}

fn s(p: &Path) -> Option<String> {
    Some(p.to_string_lossy().into_owned())
}

/// What one utterance took, for the latency lines.
#[derive(Debug, Default, Clone, PartialEq)]
pub struct SttTiming {
    /// Seconds of audio fed.
    pub audio_s: f64,
    /// Time spent decoding, summed.
    pub decode: Duration,
    /// From the first fed step to the first words, on the clock.
    pub first_words: Option<Duration>,
    /// How far into the fed audio the first words came, in seconds. Live,
    /// this is how long you have been talking (plus any silence before).
    pub first_words_at: Option<f64>,
}

impl SttTiming {
    /// Decode time per second of audio; under 1 keeps up with speech.
    pub fn real_time_factor(&self) -> f64 {
        if self.audio_s <= 0.0 { 0.0 } else { self.decode.as_secs_f64() / self.audio_s }
    }
}

pub struct LocalStt {
    rec: OnlineRecognizer,
    stream: OnlineStream,
    /// The stream's sample rate, set by the first feed. sherpa-onnx ends the
    /// process if one stream is given two rates, so other rates are refused.
    rate: i32,
    text: String,
    started: Option<Instant>,
    pub timing: SttTiming,
}

impl LocalStt {
    pub fn open(dir: &Path) -> Result<Self, String> {
        if !dir.is_dir() {
            return Err(format!("local speech: no model folder at {}", dir.display()));
        }
        let tokens = dir.join("tokens.txt");
        if !tokens.is_file() {
            return Err(format!("local speech: no tokens.txt in {}", dir.display()));
        }
        let config = OnlineRecognizerConfig {
            model_config: OnlineModelConfig {
                transducer: OnlineTransducerModelConfig {
                    encoder: s(&pick(dir, "encoder")?),
                    decoder: s(&pick(dir, "decoder")?),
                    joiner: s(&pick(dir, "joiner")?),
                },
                tokens: s(&tokens),
                num_threads: 2,
                provider: Some("cpu".into()),
                ..Default::default()
            },
            decoding_method: Some("greedy_search".into()),
            ..Default::default()
        };
        let rec = OnlineRecognizer::create(&config)
            .ok_or_else(|| format!("local speech: sherpa-onnx could not load {}", dir.display()))?;
        let stream = rec.create_stream();
        Ok(LocalStt {
            rec,
            stream,
            rate: 0,
            text: String::new(),
            started: None,
            timing: SttTiming::default(),
        })
    }

    fn decode(&mut self) {
        let t = Instant::now();
        while self.rec.is_ready(&self.stream) {
            self.rec.decode(&self.stream);
        }
        self.timing.decode += t.elapsed();
        if let Some(r) = self.rec.get_result(&self.stream) {
            self.text = r.text.trim().to_string();
        }
    }

    /// Feeds 24 kHz microphone audio. Returns the words so far when they
    /// changed (sherpa-onnx resamples to the model's 16 kHz).
    pub fn feed(&mut self, pcm: &[i16]) -> Option<String> {
        let f: Vec<f32> = pcm.iter().map(|&v| v as f32 / 32768.0).collect();
        self.feed_f32(RATE as i32, &f)
    }

    /// Feeds audio at any rate, as f32 in [-1, 1].
    pub fn feed_f32(&mut self, rate: i32, f: &[f32]) -> Option<String> {
        if f.is_empty() || rate <= 0 || (self.rate != 0 && rate != self.rate) {
            return None;
        }
        if self.rate == 0 {
            self.rate = rate;
            // Half a second of silence first: without it these streaming
            // models drop the first second or so of speech (seen on
            // sherpa-onnx's own test recordings).
            self.stream.accept_waveform(rate, &vec![0.0; rate as usize / 2]);
        }
        self.started.get_or_insert_with(Instant::now);
        self.timing.audio_s += f.len() as f64 / rate as f64;
        self.stream.accept_waveform(rate, f);
        let before = self.text.clone();
        self.decode();
        if self.text.is_empty() || self.text == before {
            return None;
        }
        if self.timing.first_words.is_none() {
            self.timing.first_words = self.started.map(|s| s.elapsed());
            self.timing.first_words_at = Some(self.timing.audio_s);
        }
        Some(self.text.clone())
    }

    /// Ends the utterance and returns its text (empty if nothing was heard).
    pub fn finish(&mut self) -> String {
        // Trailing silence flushes the last frames through the model.
        let rate = if self.rate == 0 { RATE as i32 } else { self.rate };
        self.stream.accept_waveform(rate, &vec![0.0f32; rate as usize * 3 / 10]);
        self.stream.input_finished();
        self.decode();
        self.text.clone()
    }
}

impl crate::audio::Transcriber for LocalStt {
    fn feed(&mut self, step: &[i16]) -> Option<String> {
        LocalStt::feed(self, step)
    }
    fn finish(&mut self) -> String {
        LocalStt::finish(self)
    }
    fn first_words_at(&self) -> Option<f64> {
        self.timing.first_words_at
    }
    fn real_time_factor(&self) -> f64 {
        self.timing.real_time_factor()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn says_which_model_file_is_missing() {
        let dir = std::env::temp_dir().join(format!("ff-stt-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let err = LocalStt::open(&dir).err().unwrap();
        assert!(err.contains("tokens.txt"), "{err}");
        std::fs::write(dir.join("tokens.txt"), "a 0\n").unwrap();
        std::fs::write(dir.join("encoder-epoch-99-avg-1.onnx"), "").unwrap();
        std::fs::write(dir.join("encoder-epoch-99-avg-1.int8.onnx"), "").unwrap();
        assert_eq!(
            pick(&dir, "encoder").unwrap().file_name().unwrap(),
            "encoder-epoch-99-avg-1.int8.onnx"
        );
        let err = LocalStt::open(&dir).err().unwrap();
        assert!(err.contains("no decoder"), "{err}");
        std::fs::remove_dir_all(&dir).unwrap();
    }

    /// With the real model and a 16 kHz mono WAV of English speech:
    /// `FREEFALL_STT_MODEL=dir FREEFALL_STT_WAV=file.wav cargo test -p
    /// freefall-client-core --features local-voice -- --ignored local_stt`.
    #[test]
    #[ignore]
    fn local_stt_transcribes_a_recording_while_it_plays() {
        let dir = std::env::var("FREEFALL_STT_MODEL").expect("FREEFALL_STT_MODEL");
        let wav = std::env::var("FREEFALL_STT_WAV").expect("FREEFALL_STT_WAV");
        let w = sherpa_onnx::Wave::read(&wav).expect("wav");
        assert_eq!(w.sample_rate(), 16_000);
        let mut stt = LocalStt::open(Path::new(&dir)).unwrap();
        let mut partials = 0;
        // 20 ms steps, as the microphone delivers them.
        let step: usize = std::env::var("FREEFALL_STT_STEP").ok().and_then(|v| v.parse().ok()).unwrap_or(320);
        for chunk in w.samples().chunks(step) {
            if stt.feed_f32(16_000, chunk).is_some() {
                partials += 1;
            }
        }
        let t = Instant::now();
        let text = stt.finish();
        let tail = t.elapsed();
        println!(
            "local stt: {:.1} s audio, first words {:.2} s into it, final {} ms after the end, \
             real-time factor {:.3}, {partials} partials: {text}",
            stt.timing.audio_s,
            stt.timing.first_words_at.unwrap_or(-1.0),
            tail.as_millis(),
            stt.timing.real_time_factor()
        );
        assert!(partials > 0 && !text.is_empty());
        assert!(stt.timing.real_time_factor() < 0.5);
    }
}
