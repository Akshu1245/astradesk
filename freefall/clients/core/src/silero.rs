//! Silero voice detection through sherpa-onnx (the `silero` feature).
//!
//! The model is `silero_vad.onnx` (about 640 KB, MIT) from sherpa-onnx's
//! releases; it runs on the CPU in a few milliseconds per second of audio.
//! It only answers "is this step speech?": [`crate::audio::EnergyVad`] keeps
//! the start, hangover and cap timing, so `--listen` behaves the same except
//! that fans, music, typing and steady hum no longer count as speech.

use std::path::Path;

use sherpa_onnx::{SileroVadModelConfig, VadModelConfig, VoiceActivityDetector};

use crate::audio::{SpeechDetector, to_16k};

/// The model file's usual name, looked for next to the client binary.
pub const MODEL_FILE: &str = "silero_vad.onnx";

pub struct Silero {
    vad: VoiceActivityDetector,
}

impl Silero {
    pub fn open(model: &Path) -> Result<Self, String> {
        if !model.is_file() {
            return Err(format!("silero: no model file at {}", model.display()));
        }
        let config = VadModelConfig {
            silero_vad: SileroVadModelConfig {
                model: Some(model.to_string_lossy().into_owned()),
                threshold: 0.5,
                // Short, so the EnergyVad state machine decides the timing.
                min_silence_duration: 0.1,
                min_speech_duration: 0.05,
                window_size: 512,
                max_speech_duration: 30.0,
            },
            sample_rate: 16_000,
            num_threads: 1,
            ..Default::default()
        };
        let vad = VoiceActivityDetector::create(&config, 30.0)
            .ok_or_else(|| format!("silero: sherpa-onnx could not load {}", model.display()))?;
        Ok(Silero { vad })
    }
}

impl SpeechDetector for Silero {
    fn is_speech(&mut self, step: &[i16]) -> bool {
        self.vad.accept_waveform(&to_16k(step));
        // The segments it collects are not used; drop them so memory stays flat.
        while !self.vad.is_empty() {
            self.vad.pop();
        }
        self.vad.detected()
    }

    fn name(&self) -> &'static str {
        "silero"
    }
}
