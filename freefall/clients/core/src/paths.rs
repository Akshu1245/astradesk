//! Where the client keeps its few files: settings (relay config, drive
//! consent) and logs (relay log, crash logs). `FREEFALL_HOME` overrides both,
//! for tests and portable installs.
//!
//! Windows: `%APPDATA%\Freefall` and `%LOCALAPPDATA%\Freefall\logs`.
//! Elsewhere: `$XDG_CONFIG_HOME/freefall` and `$XDG_STATE_HOME/freefall/logs`,
//! falling back to `~/.config` and `~/.local/state`.

use std::path::PathBuf;

fn var(name: &str) -> Option<PathBuf> {
    std::env::var_os(name).filter(|v| !v.is_empty()).map(PathBuf::from)
}

/// Settings: `relay.toml`, `drive-consent.txt`.
pub fn config_dir() -> Result<PathBuf, String> {
    if let Some(home) = var("FREEFALL_HOME") {
        return Ok(home);
    }
    if cfg!(windows) {
        return var("APPDATA")
            .map(|d| d.join("Freefall"))
            .ok_or_else(|| "APPDATA is not set".into());
    }
    var("XDG_CONFIG_HOME")
        .or_else(|| var("HOME").map(|h| h.join(".config")))
        .map(|d| d.join("freefall"))
        .ok_or_else(|| "neither XDG_CONFIG_HOME nor HOME is set".into())
}

/// Logs: `relay.log`, `crash-<time>.log`. Never holds screen content or text.
pub fn log_dir() -> Result<PathBuf, String> {
    if let Some(home) = var("FREEFALL_HOME") {
        return Ok(home.join("logs"));
    }
    if cfg!(windows) {
        return var("LOCALAPPDATA")
            .map(|d| d.join("Freefall").join("logs"))
            .ok_or_else(|| "LOCALAPPDATA is not set".into());
    }
    var("XDG_STATE_HOME")
        .or_else(|| var("HOME").map(|h| h.join(".local").join("state")))
        .map(|d| d.join("freefall").join("logs"))
        .ok_or_else(|| "neither XDG_STATE_HOME nor HOME is set".into())
}

/// Speech models fetched on first use by `get-models.ps1` (never shipped in
/// the exe or the installer): `%LOCALAPPDATA%\Freefall\models`.
pub fn models_dir() -> Result<PathBuf, String> {
    if let Some(home) = var("FREEFALL_HOME") {
        return Ok(home.join("models"));
    }
    if cfg!(windows) {
        return var("LOCALAPPDATA")
            .map(|d| d.join("Freefall").join("models"))
            .ok_or_else(|| "LOCALAPPDATA is not set".into());
    }
    var("XDG_DATA_HOME")
        .or_else(|| var("HOME").map(|h| h.join(".local").join("share")))
        .map(|d| d.join("freefall").join("models"))
        .ok_or_else(|| "neither XDG_DATA_HOME nor HOME is set".into())
}

/// The folder each downloaded model unpacks to, under [`models_dir`].
pub const STT_MODEL: &str = "sherpa-onnx-streaming-zipformer-en-2023-06-26";
pub const KOKORO_MODEL: &str = "kokoro-int8-multi-lang-v1_1";

/// A model flag's value: `default` means the downloaded copy in `models`.
pub fn model_folder(value: &str, models: impl FnOnce() -> Result<PathBuf, String>, name: &str) -> Result<String, String> {
    if value != "default" {
        return Ok(value.to_string());
    }
    let dir = models()?.join(name);
    if !dir.is_dir() {
        return Err(format!(
            "no downloaded model at {}; run get-models.ps1 once, or pass the folder",
            dir.display()
        ));
    }
    Ok(dir.to_string_lossy().into_owned())
}

/// Seconds since the Unix epoch, for log lines and file names.
pub fn unix_secs() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0, |d| d.as_secs())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn default_means_the_downloaded_model_and_a_path_stays_a_path() {
        let base = std::env::temp_dir().join(format!("ff-models-{}", unix_secs()));
        let models = || Ok(base.clone());
        assert_eq!(model_folder("C:\\m\\stt", models, STT_MODEL).unwrap(), "C:\\m\\stt");
        let missing = model_folder("default", models, STT_MODEL).unwrap_err();
        assert!(missing.contains("get-models.ps1"), "{missing}");
        std::fs::create_dir_all(base.join(KOKORO_MODEL)).unwrap();
        let got = model_folder("default", models, KOKORO_MODEL).unwrap();
        assert!(got.ends_with(KOKORO_MODEL));
        let _ = std::fs::remove_dir_all(&base);
    }
}
