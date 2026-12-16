//! Crash log (patch 7): a panic writes one small file to the log folder
//! (`%LOCALAPPDATA%\Freefall\logs\crash-<unix secs>.log` on Windows) with the
//! client's name and version, the panic message and where in the code it
//! happened, and prints that path. Nothing from the screen, the request or
//! the brain is added. The default panic output still goes to stderr.

use std::path::{Path, PathBuf};

/// The text of one crash log.
pub fn report(client: &str, message: &str, location: Option<String>) -> String {
    format!(
        "client: {client}\nversion: {}\nos: {}\nlocation: {}\npanic: {message}\n",
        env!("CARGO_PKG_VERSION"),
        std::env::consts::OS,
        location.unwrap_or_else(|| "unknown".into()),
    )
}

/// Write `text` as a new crash log in `dir`; returns its path.
pub fn write(dir: &Path, text: &str) -> Option<PathBuf> {
    std::fs::create_dir_all(dir).ok()?;
    let path = dir.join(format!("crash-{}.log", crate::paths::unix_secs()));
    std::fs::write(&path, text).ok()?;
    Some(path)
}

/// Install the hook once, at the start of `main`.
pub fn install(client: &'static str) {
    let default = std::panic::take_hook();
    std::panic::set_hook(Box::new(move |info| {
        default(info);
        let message = info
            .payload()
            .downcast_ref::<&str>()
            .map(|s| s.to_string())
            .or_else(|| info.payload().downcast_ref::<String>().cloned())
            .unwrap_or_else(|| "(no message)".into());
        let location = info.location().map(|l| format!("{}:{}", l.file(), l.line()));
        if let Some(dir) = crate::paths::log_dir().ok()
            && let Some(path) = write(&dir, &report(client, &message, location))
        {
            eprintln!(
                "Freefall stopped on an internal error. A crash log is at {}",
                path.display()
            );
        }
    }));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_crash_log_names_the_build_and_the_panic_only() {
        let t = report(
            "freefall-windows/0.1",
            "index out of bounds",
            Some("core/src/plan.rs:12".into()),
        );
        assert!(t.contains("client: freefall-windows/0.1\n"));
        assert!(t.contains("panic: index out of bounds\n"));
        assert!(t.contains("location: core/src/plan.rs:12\n"));
        let dir = std::env::temp_dir().join(format!("ff-crash-{}", std::process::id()));
        let p = write(&dir, &t).unwrap();
        assert_eq!(std::fs::read_to_string(&p).unwrap(), t);
        let _ = std::fs::remove_dir_all(&dir);
    }
}
