//! The command line both client binaries share.
//!
//! ```text
//! freefall-windows --fake [--brain ws://127.0.0.1:8765/v1/session] [--text "..."]
//!                  [--mode dry-run|background|drive] [--private NAME] [--seconds N] [--listen]
//! ```
//!
//! `--listen` takes the request by voice instead of `--text`: the client
//! listens on the microphone until you stop talking (half a second of
//! silence) or press Enter, sends the recording, and the brain transcribes it.
//! `--silero PATH` decides what is speech with the Silero model (builds with
//! the `silero` feature); such a build also uses `silero_vad.onnx` next to the
//! binary when it is there. Otherwise the energy gate decides.
//!
//! Dry-run is the default. `--fake` uses the fake backends (fixture frame,
//! scripted accessibility tree, input recorder): nothing on this machine is
//! captured or touched. Without `--fake` the OS backends are used once they
//! exist. A headless client denies every confirmation.

use std::time::{Duration, Instant};

use crate::audio::{self, Listener};
use crate::backend::Backends;
use crate::fakes;
use crate::privacy::{CaptureScope, TargetBinding, private_display};
use crate::protocol::{BrainEvent, DEFAULT_BRAIN_URL, Mode};
use crate::session::{Client, ClientConfig, UserMonitor};
use crate::transport::{Transport, WsTransport};

#[derive(Debug, Clone, PartialEq)]
pub struct Args {
    pub brain: String,
    pub text: Option<String>,
    pub mode: Mode,
    pub private: Option<String>,
    pub fake: bool,
    pub seconds: u64,
    pub listen: bool,
    pub quiet: bool,
    pub silero: Option<String>,
    /// Start the brain for this run (patch 5); `--juno` implies it.
    pub start_brain: bool,
    /// Plan with Juno through the local relay.
    pub juno: bool,
    /// Arguments after `--`, passed to the brain that `--start-brain` starts.
    pub brain_args: Vec<String>,
    /// Delete the saved drive-mode consent and exit.
    pub forget_consent: bool,
}

/// The speech detector for `--listen`: Silero from `--silero`, or from
/// `silero_vad.onnx` beside the binary (`exe_dir`); None leaves the energy gate.
#[cfg(feature = "silero")]
pub fn speech_detector(
    a: &Args,
    exe_dir: Option<&std::path::Path>,
) -> Result<Option<Box<dyn audio::SpeechDetector>>, String> {
    use crate::silero::{MODEL_FILE, Silero};
    let path = match (&a.silero, exe_dir) {
        (Some(p), _) => std::path::PathBuf::from(p),
        (None, Some(dir)) if dir.join(MODEL_FILE).is_file() => dir.join(MODEL_FILE),
        _ => return Ok(None),
    };
    Ok(Some(Box::new(Silero::open(&path)?)))
}

#[cfg(not(feature = "silero"))]
pub fn speech_detector(
    a: &Args,
    _exe_dir: Option<&std::path::Path>,
) -> Result<Option<Box<dyn audio::SpeechDetector>>, String> {
    match a.silero {
        Some(_) => Err("this build has no Silero support; build it with --features silero".into()),
        None => Ok(None),
    }
}

pub fn parse_args(args: &[String]) -> Result<Args, String> {
    let mut a = Args {
        brain: DEFAULT_BRAIN_URL.into(),
        text: None,
        mode: Mode::DryRun,
        private: None,
        fake: false,
        seconds: 30,
        listen: false,
        quiet: false,
        silero: None,
        start_brain: false,
        juno: false,
        brain_args: Vec::new(),
        forget_consent: false,
    };
    let (args, brain_args) = match args.iter().position(|x| x == "--") {
        Some(i) => (&args[..i], args[i + 1..].to_vec()),
        None => (args, Vec::new()),
    };
    a.brain_args = brain_args;
    let mut it = args.iter();
    while let Some(flag) = it.next() {
        let mut value = || it.next().cloned().ok_or(format!("{flag} needs a value"));
        match flag.as_str() {
            "--brain" => a.brain = value()?,
            "--text" => a.text = Some(value()?),
            "--mode" => a.mode = Mode::parse(&value()?).ok_or("mode is dry-run, background, guide or drive")?,
            "--private" => a.private = Some(value()?),
            "--seconds" => a.seconds = value()?.parse().map_err(|_| "seconds must be a number")?,
            "--fake" => a.fake = true,
            "--listen" => a.listen = true,
            "--quiet" => a.quiet = true,
            "--silero" => a.silero = Some(value()?),
            "--start-brain" => a.start_brain = true,
            "--forget-consent" => a.forget_consent = true,
            "--juno" => {
                a.juno = true;
                a.start_brain = true;
            }
            "--help" | "-h" => return Err(USAGE.into()),
            other => return Err(format!("unknown argument {other}\n{USAGE}")),
        }
    }
    // Drive mode (patch 6) needs the one-time consent in the terminal; see
    // [`drive_consent`], which the binaries call before any capture. The drive
    // fixes from the #55 review (held keys outside the modifier guard and
    // released on Esc twice, takeover mid-batch, a cut-short SendInput, drive
    // points and keys refused outside the target in Private mode) are tested
    // with fakes here and by `e2e_windows` on a real desktop.
    if a.text.as_ref().is_some_and(|text| text.trim().is_empty()) {
        return Err("--text needs a non-empty request".into());
    }
    if a.listen && a.text.is_some() {
        return Err("use --text or --listen, not both".into());
    }
    if a.silero.is_some() && !a.listen {
        return Err("--silero is for --listen".into());
    }
    if !a.brain_args.is_empty() && !a.start_brain {
        return Err("arguments after -- go to the brain that --start-brain starts".into());
    }
    if a.start_brain {
        crate::launch::brain_port(&a.brain)?;
    }
    if a.juno && a.fake {
        return Err("--juno plans with Juno for real; leave out --fake".into());
    }
    Ok(a)
}

pub const USAGE: &str = "usage: --fake [--brain URL] [--text TEXT | --listen] [--mode dry-run|background|guide] [--private NAME] [--seconds N] [--quiet] [--silero MODEL] [--start-brain | --juno] [--forget-consent] [-- BRAIN ARGS]";

/// Before a real drive run: the one-time consent, asked in the terminal.
/// Fake runs move nothing and need none. `--forget-consent` deletes it.
pub fn drive_consent(a: &Args) -> Result<(), String> {
    if a.mode != Mode::Drive || a.fake {
        return Ok(());
    }
    use std::io::IsTerminal;
    let dir = crate::paths::config_dir()?;
    let stdin = std::io::stdin();
    let interactive = stdin.is_terminal();
    crate::consent::ensure(&dir, interactive, &mut stdin.lock(), &mut std::io::stderr())
}

/// The fake app instance `--private` binds to in fake runs.
pub const FAKE_TARGET: TargetBinding = TargetBinding {
    pid: 4242,
    start_time: 1,
};
const TASK_TIMEOUT: &str = "timed out before the task ended";

/// The binaries' exit code for a run: 0 when the task finished (or there was
/// no task, only a connection check), 1 with the reason on stderr otherwise.
/// Lines already went to stdout, so a failed task still shows its results.
pub fn exit_code(result: Result<(), String>) -> i32 {
    match result {
        Ok(()) => 0,
        Err(e) => {
            eprintln!("error: {e}");
            1
        }
    }
}

pub fn main(client_name: &str, real: fn() -> Result<Backends, String>) -> i32 {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let a = match parse_args(&args) {
        Ok(a) => a,
        Err(e) => {
            eprintln!("{e}");
            return 2;
        }
    };
    let backends = if a.fake {
        fakes::backends(a.private.as_ref().map(|_| FAKE_TARGET)).0
    } else {
        match real() {
            Ok(b) => b,
            Err(e) => {
                eprintln!("{e}");
                return 2;
            }
        }
    };
    exit_code(run_with_output(client_name, &a, backends, RunHooks::fake(), |line| {
        println!("{line}")
    }))
}

/// What an OS binary adds to [`run`]: the real Private-mode target and the
/// user-input monitor (low-level hooks on Windows).
pub struct RunHooks {
    /// The app instance `--private NAME` binds to.
    pub target: TargetBinding,
    /// User input from the OS monitor. The session owns it and polls it
    /// between brain messages and before every command (Esc twice stops
    /// everything, other input takes over).
    pub user_events: UserMonitor,
    /// The microphone for `--listen`. None: voice is unavailable.
    pub listen: Option<Listener>,
}

impl RunHooks {
    /// The hooks of a `--fake` run: the fake target and no user input.
    pub fn fake() -> Self {
        RunHooks {
            target: FAKE_TARGET,
            user_events: Box::new(Vec::new),
            listen: Some(fakes::listener()),
        }
    }
}

/// Connect, send one request, answer the brain until the task ends or time is up.
/// A timeout or a task the brain stopped is an error; its lines are dropped
/// (the binaries use [`run_with_output`], which prints them first).
pub fn run(client_name: &str, a: &Args, backends: Backends) -> Result<Vec<String>, String> {
    run_with(client_name, a, backends, RunHooks::fake())
}

/// [`run`] with a real target and a user-input monitor.
pub fn run_with(client_name: &str, a: &Args, backends: Backends, hooks: RunHooks) -> Result<Vec<String>, String> {
    let mut lines = Vec::new();
    run_with_output(client_name, a, backends, hooks, |line| lines.push(line))?;
    Ok(lines)
}

/// [`run_with`] that hands each line to `output` as it comes, so command
/// results and replies stay visible even when the task fails.
pub fn run_with_output(
    client_name: &str,
    a: &Args,
    backends: Backends,
    mut hooks: RunHooks,
    mut output: impl FnMut(String),
) -> Result<(), String> {
    // Don't submit a task the client would abandon at once.
    if (a.text.is_some() || a.listen) && a.seconds == 0 {
        return Err(TASK_TIMEOUT.into());
    }
    let mut cfg = ClientConfig::new(client_name);
    cfg.mode = a.mode;
    cfg.speak = !a.quiet;
    if let Some(name) = &a.private {
        // Select once. Capture still checks the bound instance on every frame.
        let display = if cfg.platform.as_deref() == Some("windows") {
            match backends.capture.displays().as_slice() {
                [] => return Err("no display".into()),
                [only] => only.id,
                displays => private_display(hooks.target, displays, &backends.capture.windows())
                    .ok_or_else(|| format!("no visible window of {name:?} on any display"))?,
            }
        } else {
            1
        };
        cfg.scope = CaptureScope::Private {
            display,
            binding: hooks.target,
            name: name.clone(),
        };
    }
    let t = WsTransport::connect(&a.brain, Duration::from_secs(5))?;
    let mut c = Client::new(cfg, t, backends);
    c.set_user_monitor(hooks.user_events);
    let created = c.start(Duration::from_secs(5))?;
    output(format!("session {} with {}", created.session, created.brain));
    c.capture_once()?;
    let budget = Duration::from_secs(a.seconds);
    let outcome = match (&a.text, a.listen) {
        (Some(text), _) => {
            c.send_text(text)?;
            let start = Instant::now();
            wait_for_task(&mut c, budget, || start.elapsed())
        }
        (None, true) => {
            let l = hooks.listen.as_mut().ok_or("no microphone")?;
            let detector = l.detector.as_ref().map_or("energy", |d| d.name());
            output(format!(
                "listening ({detector}): say your request, then pause or press Enter"
            ));
            let start = Instant::now();
            match audio::record_utterance(l, budget, || start.elapsed())? {
                None => Err("no speech heard".into()),
                Some(pcm) => {
                    output(format!(
                        "heard {:.1} s of speech",
                        pcm.len() as f64 / audio::RATE as f64
                    ));
                    c.capture_once()?; // the screen as it is now, before the plan
                    c.send_audio(&pcm)?;
                    let start = Instant::now();
                    wait_for_task(&mut c, budget, || start.elapsed())
                }
            }
        }
        (None, false) => Ok(()), // a connection check
    };
    // Exit: let go of anything the agent still holds (the Drop does it too,
    // for error paths; this one reports what was released).
    let released = c.release_input();
    for r in &c.results {
        output(format!(
            "{} ok={} {}",
            r.cmd_id,
            r.ok,
            r.error.as_deref().unwrap_or_default()
        ));
    }
    for s in &c.said {
        output(format!("say: {s}"));
    }
    if c.stopped() {
        output("stopped: Esc pressed twice".into());
    }
    if !released.is_empty() {
        output(format!("released: {}", released.join(", ")));
    }
    outcome
}

/// Answer the brain until the task ends. `Ok` when it is done or the user
/// pressed Esc twice (their own stop, reported as a line); an error when the
/// brain stopped it or `budget` ran out. Polls take the remaining budget, so a
/// huge `--seconds` never overflows an `Instant`.
fn wait_for_task<T: Transport>(
    c: &mut Client<T>,
    budget: Duration,
    mut elapsed: impl FnMut() -> Duration,
) -> Result<(), String> {
    let mut last_frame = Duration::ZERO;
    loop {
        let remaining = budget.saturating_sub(elapsed());
        if remaining.is_zero() {
            break;
        }
        c.poll_user()?;
        if c.stopped() {
            return Ok(());
        }
        let event = c.pump(remaining.min(Duration::from_millis(100)))?;
        if c.stopped() {
            return Ok(()); // Esc twice while a batch ran
        }
        match event {
            Some(BrainEvent::TaskUpdated(t)) => match t.state.as_str() {
                "done" => return Ok(()),
                "stopped" => return Err("task stopped".into()),
                _ => {}
            },
            // A spoken request the brain could not use (no speech heard,
            // speech-to-text failed or has no key): no task will start.
            Some(BrainEvent::Error(e)) if e.code.starts_with("audio") => return Err(e.message),
            _ => {}
        }
        // A read can cross both the refresh interval and the task timeout.
        let now = elapsed();
        if now >= budget {
            break;
        }
        if now.saturating_sub(last_frame) >= c.frame_interval() {
            c.capture_once()?;
            last_frame = elapsed();
        }
    }
    Err(TASK_TIMEOUT.into())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn s(v: &[&str]) -> Vec<String> {
        v.iter().map(|x| x.to_string()).collect()
    }

    #[test]
    fn refresh_only_while_the_task_is_pending() {
        use crate::protocol::{encode, ev};
        use crate::transport::mem_pair;
        use serde_json::json;

        let check = |states: &[&str], seconds, expected, frames| {
            let (transport, mut brain) = mem_pair();
            let (backends, h) = fakes::backends(Some(FAKE_TARGET));
            let mut cfg = ClientConfig::new("test");
            cfg.scope = CaptureScope::Private {
                display: 1,
                binding: FAKE_TARGET,
                name: "Fixture".into(),
            };
            let mut c = Client::new(cfg, transport, backends);
            let created = json!({"session": "s_1", "brain": "test"});
            brain
                .send_text(encode(ev::SESSION_CREATED, Some("s_1"), 0.0, 1, &created))
                .unwrap();
            c.start(Duration::from_secs(1)).unwrap();
            c.capture_once().unwrap();
            for (i, state) in states.iter().enumerate() {
                let task = json!({"task_id": 1, "state": state, "title": "test"});
                brain
                    .send_text(encode(ev::TASK_UPDATED, Some("s_1"), 1.0, i as u64 + 2, &task))
                    .unwrap();
            }
            // The first read reaches the one-second refresh boundary.
            let budget = Duration::from_secs(seconds);
            let mut clock = [0, 1, 1, 1].into_iter().map(Duration::from_secs);
            let outcome = wait_for_task(&mut c, budget, || clock.next().unwrap_or(budget));
            assert_eq!(outcome, expected);
            assert_eq!(*h.grabs.borrow(), frames);
            assert_eq!(h.ax_reads.borrow().len(), frames as usize);
        };
        check(&["done"], u64::MAX, Ok(()), 1);
        check(&["stopped"], 2, Err("task stopped".into()), 1);
        check(&["active"], 1, Err(TASK_TIMEOUT.into()), 1);
        check(&["active", "done"], 2, Ok(()), 2);
    }

    #[test]
    fn juno_starts_a_local_brain_and_brain_args_follow_the_dashes() {
        let a = parse_args(&s(&["--juno", "--text", "open Calculator", "--", "--stt", "fake:x"])).unwrap();
        assert!(a.juno && a.start_brain);
        assert_eq!(a.brain_args, s(&["--stt", "fake:x"]));
        assert_eq!(a.text.as_deref(), Some("open Calculator"));
        let b = parse_args(&s(&["--start-brain", "--brain", "ws://127.0.0.1:8799/v1/session"])).unwrap();
        assert!(b.start_brain && !b.juno);
        assert!(
            parse_args(&s(&["--text", "hi", "--", "--provider", "x"])).is_err(),
            "-- without --start-brain"
        );
        assert!(parse_args(&s(&["--start-brain", "--brain", "ws://100.64.0.1:8765/v1/session"])).is_err());
        assert!(parse_args(&s(&["--juno", "--fake"])).is_err());
    }

    #[test]
    fn dry_run_is_the_default_and_drive_is_allowed_to_parse() {
        let a = parse_args(&s(&["--fake", "--text", "hi"])).unwrap();
        assert_eq!(
            (a.mode, a.fake, a.brain.as_str()),
            (Mode::DryRun, true, DEFAULT_BRAIN_URL)
        );
        assert!(parse_args(&s(&["--text", "  "])).is_err());
        assert_eq!(parse_args(&s(&["--mode", "drive"])).unwrap().mode, Mode::Drive);
        assert!(parse_args(&s(&["--forget-consent"])).unwrap().forget_consent);
        // A fake drive run moves nothing, so it needs no consent.
        assert!(drive_consent(&parse_args(&s(&["--fake", "--mode", "drive"])).unwrap()).is_ok());
        assert!(parse_args(&s(&["--mode"])).is_err());
        assert!(parse_args(&s(&["--bogus"])).is_err());
        assert_eq!(
            parse_args(&s(&["--mode", "background", "--private", "FixtureApp"]))
                .unwrap()
                .private
                .as_deref(),
            Some("FixtureApp")
        );
    }
}
