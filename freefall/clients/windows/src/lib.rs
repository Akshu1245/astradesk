//! Freefall client for Windows.
//!
//! The session, protocol, safety and privacy rules come from
//! `freefall-client-core`. This crate adds the Windows backends:
//!
//! - capture: Windows.Graphics.Capture. Full screen (the default): one
//!   monitor item. Private mode (opt-in): one item per top-level window of
//!   the bound process (pid plus creation time), composited on black; no
//!   window, no frame ([`frame`], [`winlist`], `win::capture`).
//! - accessibility: UI Automation, one cache request on the target's own
//!   windows; password fields are never read ([`uia`], `win::ax`).
//! - input: UIA patterns (Invoke, Toggle, Select, Value, SetFocus) for
//!   element lines and posted window messages for raw lines in background
//!   mode, never moving the pointer ([`background`]); SendInput tagged with
//!   EVENT_TAG only in drive mode, refused while a modifier is held ([`keys`]).
//! - user monitor: low-level keyboard and mouse hooks; Esc twice stops
//!   everything, user input takes over ([`hooks`], `win::monitor`).
//!
//! Everything that decides something is OS-neutral and tested on any OS.
//! The `win` module only calls the Windows APIs and is compiled on Windows
//! (checked from a Mac with `make check-windows`).

pub mod background;
pub mod frame;
pub mod hooks;
pub mod keys;
pub mod uia;
pub mod winlist;

#[cfg(windows)]
pub mod win;

use freefall_client_core::fakes;
use freefall_client_core::runner::{self, Args, FAKE_TARGET, RunHooks};

pub const CLIENT_NAME: &str = "freefall-windows/0.1";

/// Shown before the first frame: what is shared, with whom, and how to stop.
pub fn disclosure(a: &Args) -> String {
    let what = match &a.private {
        Some(name) => format!("only the windows of {name} (Private mode)"),
        None => "your full screen (display 1)".into(),
    };
    format!(
        "Freefall is sharing {what} with the brain at {} until this run ends. \
         Windows draws a yellow border around what is shared. Press Esc twice to stop everything. \
         Esc twice may not reach Freefall while a window running as administrator has focus; \
         click another window first, or close this terminal to stop.",
        a.brain
    )
}

/// The binary: `--fake` runs the fake backends on any OS; otherwise the real
/// Windows backends (Windows only).
pub fn main() -> i32 {
    freefall_client_core::crash::install(CLIENT_NAME);
    let args: Vec<String> = std::env::args().skip(1).collect();
    let a = match runner::parse_args(&args) {
        Ok(a) => a,
        Err(e) => {
            eprintln!("{e}");
            return 2;
        }
    };
    if a.forget_consent {
        let r = freefall_client_core::paths::config_dir().and_then(|d| freefall_client_core::consent::forget(&d));
        if r.is_ok() {
            eprintln!("drive-mode consent removed; the next drive run asks again");
        }
        return runner::exit_code(r);
    }
    // Patch 23: a read-only report; no consent, brain or input needed.
    if a.doctor {
        if a.fake {
            let target = a.private.as_ref().map(|_| FAKE_TARGET);
            return runner::run_doctor(CLIENT_NAME, &a, fakes::backends(target).0, target);
        }
        return doctor_real(&a);
    }
    // Drive moves the real mouse and keyboard: ask once, before anything starts.
    if let Err(e) = runner::drive_consent(&a) {
        return runner::exit_code(Err(e));
    }
    let exe = std::env::current_exe().ok();
    let exe_dir = exe.as_deref().and_then(std::path::Path::parent);
    // --start-brain / --juno: the brain (and the relay) run until this returns.
    let mut started = match freefall_client_core::launch::start_for(&a, exe_dir, relay_token, |l| eprintln!("{l}")) {
        Ok(s) => s,
        Err(e) => return runner::exit_code(Err(e)),
    };
    let print = |line: String| println!("{line}");
    let result = if a.fake {
        let backends = fakes::backends(a.private.as_ref().map(|_| FAKE_TARGET)).0;
        runner::run_with_output(
            CLIENT_NAME,
            &a,
            backends,
            runner::with_control(&a, RunHooks::fake()),
            print,
        )
    } else {
        eprintln!("{}", disclosure(&a));
        real(&a, print)
    };
    runner::exit_code(started.explain(result))
}

#[cfg(windows)]
fn doctor_real(a: &Args) -> i32 {
    let setup = || -> Result<_, String> {
        win::init()?;
        let target = a.private.as_deref().map(win::find_target).transpose()?;
        Ok((win::backends(target, None)?, target))
    };
    match setup() {
        Ok((backends, target)) => runner::run_doctor(CLIENT_NAME, a, backends, target),
        Err(e) => {
            println!("{}", serde_json::json!({"ok": false, "fixes": [e]}));
            1
        }
    }
}

#[cfg(not(windows))]
fn doctor_real(_: &Args) -> i32 {
    println!("{}", serde_json::json!({"ok": false, "fixes": ["--doctor without --fake runs on Windows only"]}));
    1
}

#[cfg(windows)]
fn relay_token() -> Result<String, String> {
    win::cred::relay_token()
}

#[cfg(not(windows))]
fn relay_token() -> Result<String, String> {
    Err("--juno reads its token from Windows Credential Manager; it runs on Windows only".into())
}

/// Voice input with Enter as "done talking": a thread waits for one line on
/// the console, so the utterance ends at once instead of after the silence wait.
/// With `--control-stdin` the bar owns stdin, so no thread reads it here
/// ([`runner::with_control`] sets `done`).
fn runner_listener(
    mic: Box<dyn freefall_client_core::audio::Mic>,
    detector: Option<Box<dyn freefall_client_core::audio::SpeechDetector>>,
    transcriber: Option<Box<dyn freefall_client_core::audio::Transcriber>>,
    enter_ends: bool,
) -> freefall_client_core::audio::Listener {
    let (tx, rx) = std::sync::mpsc::channel();
    std::thread::spawn(move || {
        if !enter_ends {
            return;
        }
        let mut line = String::new();
        if std::io::stdin().read_line(&mut line).is_ok_and(|n| n > 0) {
            let _ = tx.send(());
        }
    });
    freefall_client_core::audio::Listener {
        mic,
        done: Box::new(move || rx.try_recv().is_ok()),
        detector,
        transcriber,
    }
}

#[cfg(windows)]
fn real(a: &Args, output: impl FnMut(String)) -> Result<(), String> {
    win::init()?;
    let target = a.private.as_deref().map(win::find_target).transpose()?;
    let backends = win::backends(target, a.voice_kokoro.as_deref())?;
    let monitor = win::monitor::Monitor::start()?;
    // The microphone opens only for --listen and --reflex (reflex streams it
    // to the brain on this machine, which runs its own voice detection).
    let listen = if a.listen || a.reflex.is_some() {
        let exe = std::env::current_exe().ok();
        let detector = runner::speech_detector(a, exe.as_deref().and_then(std::path::Path::parent))?;
        let transcriber = runner::local_transcriber(a)?;
        Some(runner_listener(
            Box::new(win::mic::WinMic::open()?),
            detector,
            transcriber,
            !a.control_stdin,
        ))
    } else {
        None
    };
    let hooks = RunHooks {
        // Unused without --private (full screen binds nothing).
        target: target.unwrap_or(FAKE_TARGET),
        // The session owns the monitor; the hooks come off when it ends.
        user_events: Box::new(move || monitor.drain()),
        listen,
    };
    runner::run_with_output(CLIENT_NAME, a, backends, runner::with_control(a, hooks), output)
}

#[cfg(not(windows))]
fn real(_: &Args, _: impl FnMut(String)) -> Result<(), String> {
    let _ = RunHooks {
        target: FAKE_TARGET,
        user_events: Box::new(Vec::new),
        listen: None,
    };
    let _ = runner_listener;
    Err("the real Windows backends run on Windows only; use --fake here".into())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_disclosure_names_what_is_shared() {
        let full = runner::parse_args(&["--fake".to_string()]).unwrap();
        assert!(disclosure(&full).contains("full screen"));
        assert!(disclosure(&full).contains("Esc twice"));
        assert!(
            disclosure(&full).contains("running as administrator has focus"),
            "the hooks' known gap is said"
        );
        let private = runner::parse_args(&["--private".to_string(), "notepad".to_string()]).unwrap();
        assert!(disclosure(&private).contains("only the windows of notepad"));
    }

    #[test]
    fn real_backends_say_where_they_run() {
        #[cfg(not(windows))]
        assert!(
            real(&runner::parse_args(&[]).unwrap(), |_| {})
                .unwrap_err()
                .contains("Windows only")
        );
    }
}
