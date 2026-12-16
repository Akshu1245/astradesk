//! Drive mode's one-time consent (patch 6).
//!
//! Drive mode moves the real mouse and types on the real keyboard, so the
//! client asks once per Windows user, in the terminal, before the first
//! drive run, and keeps the answer in `drive-consent.txt` in the config
//! directory. `--forget-consent` deletes it. A run without a terminal (no one
//! to ask) is refused, never assumed to agree.

use std::io::{BufRead, Write};
use std::path::{Path, PathBuf};

/// Bump when the text changes in a way that needs a new yes.
pub const VERSION: &str = "drive-consent v1";
pub const FILE: &str = "drive-consent.txt";

pub const TEXT: &str = "\
Drive mode lets Freefall move your mouse and type on your keyboard.
- The screen (or only the app given with --private) is captured and sent to
  the brain's model. With --juno that is Juno's machine on your tailnet.
- The microphone is used only with --listen.
- Password fields are never read or typed into.
- Press Esc twice at any time to stop everything. While you hold Shift, Ctrl,
  Alt or Win, Freefall's input is refused.
- --forget-consent takes this back.
Type yes to allow drive mode for this Windows user, or anything else to cancel: ";

pub fn path(dir: &Path) -> PathBuf {
    dir.join(FILE)
}

/// True when this user already agreed to this version of the text.
pub fn given(dir: &Path) -> bool {
    std::fs::read_to_string(path(dir)).is_ok_and(|s| s.lines().next() == Some(VERSION))
}

/// Ok when consent is on file, or the user types yes now (then it is saved).
pub fn ensure(dir: &Path, interactive: bool, input: &mut dyn BufRead, out: &mut dyn Write) -> Result<(), String> {
    if given(dir) {
        return Ok(());
    }
    if !interactive {
        return Err("drive mode needs your consent once: run freefall-windows --mode drive in a terminal".into());
    }
    out.write_all(TEXT.as_bytes()).map_err(|e| e.to_string())?;
    out.flush().map_err(|e| e.to_string())?;
    let mut answer = String::new();
    input.read_line(&mut answer).map_err(|e| e.to_string())?;
    if !answer.trim().eq_ignore_ascii_case("yes") {
        return Err("drive mode was not allowed".into());
    }
    std::fs::create_dir_all(dir).map_err(|e| format!("could not save consent: {e}"))?;
    std::fs::write(
        path(dir),
        format!("{VERSION}\naccepted {}\n", crate::paths::unix_secs()),
    )
    .map_err(|e| format!("could not save consent: {e}"))
}

/// `--forget-consent`: Ok whether or not there was one.
pub fn forget(dir: &Path) -> Result<(), String> {
    match std::fs::remove_file(path(dir)) {
        Ok(()) => Ok(()),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(()),
        Err(e) => Err(format!("could not remove consent: {e}")),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn dir(name: &str) -> PathBuf {
        let d = std::env::temp_dir().join(format!("ff-consent-{name}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&d);
        d
    }

    #[test]
    fn yes_is_saved_and_not_asked_again() {
        let d = dir("yes");
        let mut out = Vec::new();
        ensure(&d, true, &mut "yes\n".as_bytes(), &mut out).unwrap();
        assert!(String::from_utf8(out).unwrap().contains("Esc twice"));
        assert!(given(&d));
        let mut out = Vec::new();
        ensure(&d, false, &mut "".as_bytes(), &mut out).unwrap();
        assert!(out.is_empty(), "asked again");
        forget(&d).unwrap();
        assert!(!given(&d));
        forget(&d).unwrap();
    }

    #[test]
    fn anything_but_yes_refuses_and_saves_nothing() {
        let d = dir("no");
        for answer in ["no\n", "y\n", "\n", "yes please\n"] {
            let r = ensure(&d, true, &mut answer.as_bytes(), &mut Vec::new());
            assert!(r.is_err(), "{answer:?} was taken as yes");
            assert!(!given(&d));
        }
        assert!(ensure(&d, true, &mut " YES \n".as_bytes(), &mut Vec::new()).is_ok());
        forget(&d).unwrap();
    }

    #[test]
    fn no_terminal_means_no_consent() {
        let d = dir("tty");
        let err = ensure(&d, false, &mut "yes\n".as_bytes(), &mut Vec::new()).unwrap_err();
        assert!(err.contains("in a terminal"), "{err}");
        assert!(!given(&d));
    }

    #[test]
    fn an_older_version_asks_again() {
        let d = dir("old");
        std::fs::create_dir_all(&d).unwrap();
        std::fs::write(path(&d), "drive-consent v0\n").unwrap();
        assert!(!given(&d));
        forget(&d).unwrap();
    }
}
