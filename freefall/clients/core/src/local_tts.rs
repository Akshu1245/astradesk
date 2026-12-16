//! Text to speech on the laptop (the `local-voice` feature).
//!
//! Kokoro-82M (Apache-2.0) through sherpa-onnx. The model folder holds
//! `model.onnx` or `model.int8.onnx`, `voices.bin`, `tokens.txt` and, for
//! English, a `lexicon*.txt` (sherpa-onnx 2.x no longer reads espeak-ng
//! data). The client turns the brain's `say` text into a WAV in memory and
//! the Windows client plays it; nothing leaves the laptop.

use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

use sherpa_onnx::{
    GenerationConfig, OfflineTts, OfflineTtsConfig, OfflineTtsKokoroModelConfig,
    OfflineTtsModelConfig,
};

fn first(dir: &Path, names: &[&str]) -> Option<PathBuf> {
    names.iter().map(|n| dir.join(n)).find(|p| p.is_file())
}

/// Every `lexicon*.txt` in the folder, US English first, comma-joined as
/// sherpa-onnx takes them.
fn lexicons(dir: &Path) -> Option<String> {
    let mut found: Vec<PathBuf> = std::fs::read_dir(dir)
        .ok()?
        .flatten()
        .map(|e| e.path())
        .filter(|p| {
            let n = p.file_name().map(|n| n.to_string_lossy().into_owned()).unwrap_or_default();
            n.starts_with("lexicon") && n.ends_with(".txt")
        })
        .collect();
    // US English alone when it is there: two English lexicons disagree.
    if let Some(us) = found.iter().find(|p| p.to_string_lossy().ends_with("lexicon-us-en.txt")) {
        return Some(us.to_string_lossy().into_owned());
    }
    found.sort();
    if found.is_empty() {
        return None;
    }
    Some(found.iter().map(|p| p.to_string_lossy().into_owned()).collect::<Vec<_>>().join(","))
}

fn s(p: &Path) -> Option<String> {
    Some(p.to_string_lossy().into_owned())
}

pub struct LocalTts {
    tts: OfflineTts,
    /// Kokoro speaker number (0 is the first voice in voices.bin).
    pub voice: i32,
}

/// One spoken line: 16-bit mono PCM and how long making it took.
pub struct Spoken {
    pub pcm: Vec<i16>,
    pub rate: u32,
    pub took: Duration,
}

impl Spoken {
    pub fn seconds(&self) -> f64 {
        self.pcm.len() as f64 / self.rate.max(1) as f64
    }
}

impl LocalTts {
    pub fn open(dir: &Path) -> Result<Self, String> {
        if !dir.is_dir() {
            return Err(format!("local voice: no model folder at {}", dir.display()));
        }
        let model = first(dir, &["model.int8.onnx", "model.onnx"])
            .ok_or_else(|| format!("local voice: no model.onnx in {}", dir.display()))?;
        let voices = first(dir, &["voices.bin"])
            .ok_or_else(|| format!("local voice: no voices.bin in {}", dir.display()))?;
        let tokens = first(dir, &["tokens.txt"])
            .ok_or_else(|| format!("local voice: no tokens.txt in {}", dir.display()))?;
        let lexicon = lexicons(dir).ok_or_else(|| {
            format!(
                "local voice: no lexicon*.txt in {}; use a Kokoro folder that has \
                 lexicon-us-en.txt (sherpa-onnx's kokoro-multi-lang archives)",
                dir.display()
            )
        })?;
        let dict = dir.join("dict");
        let config = OfflineTtsConfig {
            model: OfflineTtsModelConfig {
                kokoro: OfflineTtsKokoroModelConfig {
                    model: s(&model),
                    voices: s(&voices),
                    tokens: s(&tokens),
                    lexicon: Some(lexicon),
                    dict_dir: if dict.is_dir() { s(&dict) } else { None },
                    lang: Some("en-us".into()),
                    ..Default::default()
                },
                num_threads: std::env::var("FREEFALL_KOKORO_THREADS").ok().and_then(|v| v.parse().ok()).unwrap_or(2),
                provider: Some("cpu".into()),
                ..Default::default()
            },
            max_num_sentences: 1,
            ..Default::default()
        };
        let tts = OfflineTts::create(&config)
            .ok_or_else(|| format!("local voice: sherpa-onnx could not load {}", dir.display()))?;
        Ok(LocalTts { tts, voice: 0 })
    }

    /// Speaks `text` into PCM. Takes a few hundred milliseconds per short
    /// sentence on a laptop CPU; [`Spoken::took`] says how long.
    pub fn speak(&self, text: &str) -> Result<Spoken, String> {
        let t = Instant::now();
        let config = GenerationConfig { speed: 1.0, sid: self.voice, ..Default::default() };
        let audio = self
            .tts
            .generate_with_config(text, &config, None::<fn(&[f32], f32) -> bool>)
            .ok_or("local voice: Kokoro made no audio")?;
        let pcm = audio
            .samples()
            .iter()
            .map(|&v| (v.clamp(-1.0, 1.0) * 32767.0) as i16)
            .collect();
        Ok(Spoken { pcm, rate: audio.sample_rate().max(1) as u32, took: t.elapsed() })
    }
}

/// A RIFF WAV file (PCM16 mono) in memory, for players that take one.
pub fn wav(pcm: &[i16], rate: u32) -> Vec<u8> {
    let data = (pcm.len() * 2) as u32;
    let mut w = Vec::with_capacity(44 + data as usize);
    w.extend_from_slice(b"RIFF");
    w.extend_from_slice(&(36 + data).to_le_bytes());
    w.extend_from_slice(b"WAVEfmt ");
    w.extend_from_slice(&16u32.to_le_bytes());
    w.extend_from_slice(&1u16.to_le_bytes()); // PCM
    w.extend_from_slice(&1u16.to_le_bytes()); // mono
    w.extend_from_slice(&rate.to_le_bytes());
    w.extend_from_slice(&(rate * 2).to_le_bytes());
    w.extend_from_slice(&2u16.to_le_bytes());
    w.extend_from_slice(&16u16.to_le_bytes());
    w.extend_from_slice(b"data");
    w.extend_from_slice(&data.to_le_bytes());
    for v in pcm {
        w.extend_from_slice(&v.to_le_bytes());
    }
    w
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wav_header_matches_the_samples() {
        let w = wav(&[0, 1, -1, 32767], 24_000);
        assert_eq!(&w[0..4], b"RIFF");
        assert_eq!(u32::from_le_bytes(w[4..8].try_into().unwrap()), 36 + 8);
        assert_eq!(u32::from_le_bytes(w[24..28].try_into().unwrap()), 24_000);
        assert_eq!(u32::from_le_bytes(w[40..44].try_into().unwrap()), 8);
        assert_eq!(w.len(), 52);
        assert_eq!(&w[50..52], &32767i16.to_le_bytes());
    }

    #[test]
    fn says_which_voice_file_is_missing() {
        let dir = std::env::temp_dir().join(format!("ff-tts-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        std::fs::write(dir.join("model.int8.onnx"), "").unwrap();
        std::fs::write(dir.join("voices.bin"), "").unwrap();
        std::fs::write(dir.join("tokens.txt"), "").unwrap();
        let err = LocalTts::open(&dir).err().unwrap();
        assert!(err.contains("lexicon"), "{err}");
        std::fs::write(dir.join("lexicon-zh.txt"), "").unwrap();
        std::fs::write(dir.join("lexicon-us-en.txt"), "").unwrap();
        assert!(lexicons(&dir).unwrap().ends_with("lexicon-us-en.txt"));
        std::fs::remove_dir_all(&dir).unwrap();
    }

    /// With a real Kokoro folder: `FREEFALL_KOKORO=dir cargo test -p
    /// freefall-client-core --features local-voice -- --ignored local_tts`.
    #[test]
    #[ignore]
    fn local_tts_speaks_a_say_line() {
        let dir = std::env::var("FREEFALL_KOKORO").expect("FREEFALL_KOKORO");
        let tts = LocalTts::open(Path::new(&dir)).unwrap();
        for text in ["Opening Calculator.", "Done.", "I can't find the Wi-Fi settings page."] {
            let out = tts.speak(text).unwrap();
            println!(
                "kokoro: {:?} took {} ms for {:.2} s of audio at {} Hz",
                text,
                out.took.as_millis(),
                out.seconds(),
                out.rate
            );
            assert!(out.seconds() > 0.3 && out.pcm.iter().any(|&v| v.unsigned_abs() > 1000));
            if let Ok(stt) = std::env::var("FREEFALL_STT_MODEL") {
                // Round trip: the local recognizer should hear the words back.
                let mut rec = crate::local_stt::LocalStt::open(Path::new(&stt)).unwrap();
                let f: Vec<f32> = out.pcm.iter().map(|&v| v as f32 / 32768.0).collect();
                rec.feed_f32(out.rate as i32, &f);
                println!("  heard back: {}", rec.finish());
            }
            if let Ok(dir) = std::env::var("FREEFALL_KOKORO_OUT") {
                let name = text.chars().filter(|c| c.is_alphanumeric()).collect::<String>();
                std::fs::write(Path::new(&dir).join(format!("{name}.wav")), wav(&out.pcm, out.rate)).unwrap();
            }
        }
    }
}
