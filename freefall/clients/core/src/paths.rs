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

/// Seconds since the Unix epoch, for log lines and file names.
pub fn unix_secs() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0, |d| d.as_secs())
}
