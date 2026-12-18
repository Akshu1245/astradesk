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
//! `--stt-local DIR` (builds with the `local-voice` feature) works out the
//! words on this machine with a streaming model while you talk, prints them
//! as they come, and sends the brain only the final text. `--voice-kokoro
//! DIR` speaks the brain's replies with Kokoro on this machine instead of the
//! Windows voice.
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
    /// Reflex mode (patch 8): the brain's realtime session hears the
    /// microphone and sees the screen and acts while you talk. `Some("")`
    /// uses the brain's `live_provider`; `fake:windows` runs offline.
    pub reflex: Option<String>,
    /// Seconds with nothing said and nothing done before reflex mode closes.
    pub idle: u64,
    /// `--end-ms N`: the pause in ms that ends a spoken request (patch 11).
    pub end_ms: Option<u64>,
    /// `--no-ack`: no spoken "On it." while the brain plans.
    pub no_ack: bool,
    /// Patch 9: a streaming speech model folder; `--listen` then sends text.
    pub stt_local: Option<String>,
    /// Patch 9: a Kokoro folder; replies are spoken with it on this machine.
    pub voice_kokoro: Option<String>,
    /// Patch 15: `--control-stdin`, steered by the bar (see [`crate::control`]).
    pub control_stdin: bool,
    /// `--routines FILE|default`: saved routines on this laptop (patch 17).
    pub routines: Option<String>,
    /// `--teach NAME`: save the finished task as a routine under NAME.
    pub teach: Option<String>,
    /// Patch 24: `--list-routines` prints the saved routines and exits.
    pub list_routines: bool,
    /// Patch 24: `--forget-routine NAME` removes one and exits.
    pub forget_routine: Option<String>,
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

/// The on-device speech-to-text for `--listen --stt-local DIR`, or None.
#[cfg(feature = "local-voice")]
pub fn local_transcriber(a: &Args) -> Result<Option<Box<dyn audio::Transcriber>>, String> {
    match &a.stt_local {
        None => Ok(None),
        Some(dir) => Ok(Some(Box::new(crate::local_stt::LocalStt::open(std::path::Path::new(
            dir,
        ))?))),
    }
}

#[cfg(not(feature = "local-voice"))]
pub fn local_transcriber(a: &Args) -> Result<Option<Box<dyn audio::Transcriber>>, String> {
    match a.stt_local {
        Some(_) => Err("this build has no on-device speech; build it with --features local-voice".into()),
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
        end_ms: None,
        no_ack: false,
        brain_args: Vec::new(),
        forget_consent: false,
        reflex: None,
        idle: REFLEX_IDLE_S,
        stt_local: None,
        voice_kokoro: None,
        control_stdin: false,
        routines: None,
        teach: None,
        list_routines: false,
        forget_routine: None,
    };
    let (args, brain_args) = match args.iter().position(|x| x == "--") {
        Some(i) => (&args[..i], args[i + 1..].to_vec()),
        None => (args, Vec::new()),
    };
    a.brain_args = brain_args;
    let mut it = args.iter().peekable();
    while let Some(flag) = it.next() {
        if flag == "--reflex" {
            // The provider is optional: `--reflex` or `--reflex fake:windows`.
            let provider = match it.peek() {
                Some(v) if !v.starts_with("--") => it.next().cloned().unwrap_or_default(),
                _ => String::new(),
            };
            a.reflex = Some(provider);
            continue;
        }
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
            "--stt-local" => {
                a.stt_local = Some(crate::paths::model_folder(
                    &value()?,
                    crate::paths::models_dir,
                    crate::paths::STT_MODEL,
                )?)
            }
            "--voice-kokoro" => {
                a.voice_kokoro = Some(crate::paths::model_folder(
                    &value()?,
                    crate::paths::models_dir,
                    crate::paths::KOKORO_MODEL,
                )?)
            }
            "--start-brain" => a.start_brain = true,
            "--forget-consent" => a.forget_consent = true,
            "--idle" => {
                a.idle = value()?.parse().map_err(|_| "idle must be a number of seconds")?;
                if a.idle == 0 {
                    return Err("--idle must be at least 1 second".into());
                }
            }
            "--juno" => {
                a.juno = true;
                a.start_brain = true;
            }
            "--end-ms" => {
                let ms: u64 = value()?.parse().map_err(|_| "--end-ms must be a number of ms")?;
                if !(100..=2000).contains(&ms) {
                    return Err("--end-ms must be between 100 and 2000".into());
                }
                a.end_ms = Some(ms);
            }
            "--no-ack" => a.no_ack = true,
            "--routines" => {
                let v = value()?;
                a.routines = Some(if v == "default" {
                    crate::routines::default_file()?.display().to_string()
                } else {
                    v
                });
            }
            "--teach" => {
                let v = value()?;
                if !crate::routines::valid_name(&v) {
                    return Err("--teach needs a name of 1 to 80 printable characters".into());
                }
                a.teach = Some(v);
            }
            "--list-routines" => a.list_routines = true,
            "--forget-routine" => a.forget_routine = Some(value()?),
            "--control-stdin" => a.control_stdin = true,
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
    if (a.end_ms.is_some() || a.no_ack) && !a.listen {
        return Err("--end-ms and --no-ack are for --listen".into());
    }
    if a.stt_local.is_some() && !a.listen {
        return Err("--stt-local is for --listen".into());
    }
    let admin = a.list_routines || a.forget_routine.is_some();
    if admin {
        if a.routines.is_none() {
            return Err("--list-routines and --forget-routine need --routines FILE|default".into());
        }
        if a.list_routines && a.forget_routine.is_some() {
            return Err("pick one of --list-routines and --forget-routine".into());
        }
        if a.teach.is_some() || a.text.is_some() || a.listen || a.reflex.is_some() || a.start_brain || a.juno {
            return Err("--list-routines and --forget-routine only edit the file; they run no task".into());
        }
    }
    if !admin && (a.routines.is_some() || a.teach.is_some()) && a.private.is_none() {
        return Err("--routines and --teach need --private APP (routines name the app's elements)".into());
    }
    if a.teach.is_some() && (a.routines.is_none() || (a.text.is_none() && !a.listen)) {
        return Err("--teach needs --routines and a task (--text or --listen)".into());
    }
    if a.voice_kokoro.is_some() && a.quiet {
        return Err("--quiet speaks nothing; leave out --voice-kokoro".into());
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
    if a.reflex.is_some() {
        if a.text.is_some() || a.listen {
            return Err("--reflex listens all the time; leave out --text and --listen".into());
        }
        // His rule: the reflex brain is on only while driving. Dry-run plans
        // and posts nothing, so it stays allowed for tests.
        if !matches!(a.mode, Mode::DryRun | Mode::Drive) {
            return Err("--reflex runs in dry-run or drive mode only".into());
        }
        if a.juno {
            return Err("--reflex and --juno are separate brains; pick one per run".into());
        }
    }
    Ok(a)
}

pub const USAGE: &str = "usage: --fake [--brain URL] [--text TEXT | --listen | --reflex [PROVIDER] [--idle N]] [--mode dry-run|background|guide|drive] [--private NAME] [--seconds N] [--quiet] [--silero MODEL] [--stt-local DIR|default] [--voice-kokoro DIR|default] [--end-ms N] [--no-ack] [--control-stdin] [--routines FILE|default [--teach NAME | --list-routines | --forget-routine NAME]] [--start-brain | --juno] [--forget-consent] [-- BRAIN ARGS]";

/// Reflex mode closes after this long with nothing said and nothing done.
pub const REFLEX_IDLE_S: u64 = 60;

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

/// One line on the element reads of a run: the first read (cold), and the
/// median and worst of the rest, so a laptop test can compare them.
pub fn ax_read_summary(reads: &[(usize, f64)]) -> Option<String> {
    let (first, rest) = reads.split_first()?;
    let mut line = format!("element reads: {} | first {} elements in {:.0} ms", reads.len(), first.0, first.1);
    if !rest.is_empty() {
        let mut ms: Vec<f64> = rest.iter().map(|r| r.1).collect();
        ms.sort_by(f64::total_cmp);
        let max_elems = rest.iter().map(|r| r.0).max().unwrap_or(0);
        line.push_str(&format!(
            " | later median {:.0} ms, worst {:.0} ms, up to {} elements",
            ms[ms.len() / 2],
            ms[ms.len() - 1],
            max_elems
        ));
    }
    Some(line)
}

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

/// Patch 24: `--list-routines` and `--forget-routine` work on the file
/// alone and connect to nothing. None: this run is not one of them.
pub fn routine_admin(a: &Args) -> Option<Result<Vec<String>, String>> {
    let file = std::path::PathBuf::from(a.routines.as_ref()?);
    if a.list_routines {
        return Some(crate::routines::load(&file).map(|rows| crate::routines::describe(&rows)));
    }
    let name = a.forget_routine.as_ref()?;
    Some(crate::routines::forget(&file, name).map(|left| vec![format!("routine removed: {name:?} ({left} left)")]))
}

/// Print a [`routine_admin`] result; the exit code.
pub fn print_admin(r: Result<Vec<String>, String>) -> i32 {
    match r {
        Ok(lines) => {
            lines.iter().for_each(|l| println!("{l}"));
            0
        }
        Err(e) => {
            eprintln!("{e}");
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
    if let Some(r) = routine_admin(&a) {
        return print_admin(r);
    }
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
    exit_code(run_with_output(
        client_name,
        &a,
        backends,
        with_control(&a, RunHooks::fake()),
        |line| println!("{line}"),
    ))
}

/// With `--control-stdin`, let the bar steer `hooks`: `stop` on stdin acts as
/// Esc twice and `done` ends listening (see [`crate::control`]). The binary
/// must not read stdin itself in this mode.
pub fn with_control(a: &Args, mut hooks: RunHooks) -> RunHooks {
    if !a.control_stdin {
        return hooks;
    }
    let (stop, done) = crate::control::Control::spawn(std::io::BufReader::new(std::io::stdin())).split();
    hooks.user_events = stop.wrap(hooks.user_events);
    if let Some(l) = hooks.listen.as_mut() {
        l.done = done;
    }
    hooks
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
    if (a.text.is_some() || a.listen || a.reflex.is_some()) && a.seconds == 0 {
        return Err(TASK_TIMEOUT.into());
    }
    let mut cfg = ClientConfig::new(client_name);
    cfg.mode = a.mode;
    cfg.speak = !a.quiet;
    cfg.routines = a.routines.is_some();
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
    if let Some(file) = &a.routines {
        let rows = crate::routines::load(std::path::Path::new(file))?;
        if !rows.is_empty() {
            c.set_routines(&rows)?;
        }
        output(format!("routines: {} saved on this laptop", rows.len()));
    }
    c.capture_once()?;
    let budget = Duration::from_secs(a.seconds);
    let outcome = match (&a.text, a.listen) {
        _ if a.reflex.is_some() => {
            let l = hooks.listen.as_mut().ok_or("no microphone")?;
            let provider = a.reflex.as_deref().filter(|p| !p.is_empty());
            let start = Instant::now();
            run_reflex(
                &mut c,
                l,
                provider,
                Duration::from_secs(a.seconds),
                Duration::from_secs(a.idle),
                || start.elapsed(),
                &mut output,
            )
        }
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
            let end_ms = a.end_ms.unwrap_or_else(|| audio::default_end_ms(l));
            let heard = audio::record_utterance_tuned(
                l,
                budget,
                || start.elapsed(),
                &mut |words| output(format!("hearing: {words}")),
                end_ms,
            )?;
            let ack = (!a.no_ack && !a.quiet).then_some(ACK_AFTER);
            match heard {
                None => Err("no speech heard".into()),
                Some(pcm) => {
                    output(format!(
                        "heard {:.1} s of speech",
                        pcm.len() as f64 / audio::RATE as f64
                    ));
                    match l.transcriber.as_mut() {
                        // Words worked out here: only the text goes to the brain.
                        Some(t) => {
                            let end = Instant::now();
                            let text = t.finish();
                            output(format!(
                                "local speech: final text {} ms after the end of speech, first words {} s in, \
                                 decoding at {:.3}x real time",
                                end.elapsed().as_millis(),
                                t.first_words_at().map_or("-".into(), |s| format!("{s:.2}")),
                                t.real_time_factor()
                            ));
                            if text.trim().is_empty() {
                                Err("no words heard".to_string())
                            } else {
                                output(format!("heard on this machine: {text}"));
                                c.capture_once()?;
                                c.send_text(&text)?;
                                let start = Instant::now();
                                let lead = start.duration_since(end);
                                let acked = wait_for_task_ack(&mut c, budget, || start.elapsed(), ack);
                                if let Ok(Some(at)) = acked {
                                    output(format!(
                                        "ack: \"{ACK_TEXT}\" spoken {} ms after the end of speech",
                                        (lead + at).as_millis()
                                    ));
                                }
                                acked.map(|_| ())
                            }
                        }
                        None => {
                            c.capture_once()?; // the screen as it is now, before the plan
                            c.send_audio(&pcm)?;
                            let start = Instant::now();
                            let acked = wait_for_task_ack(&mut c, budget, || start.elapsed(), ack);
                            if let Ok(Some(at)) = acked {
                                output(format!(
                                    "ack: \"{ACK_TEXT}\" spoken {} ms after the audio was sent",
                                    at.as_millis()
                                ));
                            }
                            acked.map(|_| ())
                        }
                    }
                }
            }
        }
        (None, false) => Ok(()), // a connection check
    };
    if outcome.is_ok() {
        for line in routine_lines(a, c.last_done.as_ref()) {
            output(line);
        }
    }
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
    for h in &c.reflex.heard {
        output(format!("heard: {h}"));
    }
    for r in &c.reflex.replies {
        output(format!("reply: {r}"));
    }
    for line in reflex_timing(&c.reflex) {
        output(line);
    }
    if let Some(line) = ax_read_summary(c.ax_reads()) {
        output(line);
    }
    if c.ax_reads_skipped() > 0 {
        output(format!(
            "element reads skipped on idle frames: {}",
            c.ax_reads_skipped()
        ));
    }
    if c.stopped() {
        output("stopped: Esc pressed twice".into());
    }
    if !released.is_empty() {
        output(format!("released: {}", released.join(", ")));
    }
    outcome
}

/// Reflex mode: start the brain's live session, stream the microphone and the
/// screen to it and run its commands until the budget ends, Enter or Esc
/// twice, the brain ends it, or `idle` passes with nothing said or done.
/// Always asks the brain to stop the live session on the way out.
fn run_reflex<T: Transport>(
    c: &mut Client<T>,
    l: &mut audio::Listener,
    provider: Option<&str>,
    budget: Duration,
    idle: Duration,
    elapsed: impl Fn() -> Duration,
    output: &mut impl FnMut(String),
) -> Result<(), String> {
    c.live_start(provider)?;
    // The brain answers with live.state; a model that cannot connect says why.
    let started = elapsed();
    while c.reflex.on.is_none() {
        if elapsed().saturating_sub(started) >= Duration::from_secs(15) {
            let _ = c.live_stop();
            return Err("the brain did not answer live.start".into());
        }
        c.pump(Duration::from_millis(100))?;
    }
    if c.reflex.on != Some(true) {
        let why = c.reflex.error.clone().unwrap_or_else(|| "no reason given".into());
        return Err(format!("reflex did not start: {why}"));
    }
    output(format!(
        "reflex on ({}): talk to it; Enter or Esc twice ends it, {} s of quiet closes it",
        c.reflex.provider,
        idle.as_secs()
    ));
    let mut last_frame = Duration::ZERO;
    let outcome = loop {
        let now = elapsed();
        if now >= budget {
            break Ok(());
        }
        c.poll_user()?;
        if c.stopped() || (l.done)() {
            break Ok(());
        }
        let pcm = l.mic.read(Duration::from_millis(20))?;
        if !pcm.is_empty() {
            c.send_mic(&pcm)?;
        }
        c.pump(Duration::from_millis(10))?;
        if c.reflex.on == Some(false) {
            break match c.reflex.error.clone() {
                Some(e) => Err(format!("reflex session ended: {e}")),
                None => Ok(()),
            };
        }
        if c.now() - c.reflex.last_activity >= idle.as_secs_f64() {
            output(format!(
                "reflex closed after {} s with nothing said or done",
                idle.as_secs()
            ));
            break Ok(());
        }
        let now = elapsed();
        if now.saturating_sub(last_frame) >= c.frame_interval() {
            c.capture_once()?;
            last_frame = now;
        }
    };
    if c.reflex.on == Some(true) {
        c.live_stop()?;
        // Let the brain's last results and its live.state off arrive.
        let end = elapsed() + Duration::from_millis(500);
        while elapsed() < end && c.reflex.on == Some(true) {
            c.pump(Duration::from_millis(50))?;
        }
    }
    outcome
}

/// One line per spoken turn: speech end to the first command, and to its result.
pub fn reflex_timing(r: &crate::session::ReflexTrace) -> Vec<String> {
    let ms = |a: f64, b: Option<f64>| b.map_or("none".to_string(), |b| format!("{:.0} ms", (b - a) * 1000.0));
    let mut out: Vec<String> = r
        .turns
        .iter()
        .enumerate()
        .map(|(i, t)| {
            format!(
                "reflex turn {}: speech end to first command {}, to first result {}",
                i + 1,
                ms(t.speech_end, t.first_command),
                ms(t.speech_end, t.first_result)
            )
        })
        .collect();
    if r.on.is_some() {
        out.push(format!(
            "reflex: {} turns, {} interrupted, {} bytes of agent voice received",
            r.turns.len(),
            r.interruptions,
            r.voice_bytes
        ));
    }
    out
}

/// Answer the brain until the task ends. `Ok` when it is done or the user
/// pressed Esc twice (their own stop, reported as a line); an error when the
/// brain stopped it or `budget` ran out. Polls take the remaining budget, so a
/// huge `--seconds` never overflows an `Instant`.
/// Spoken from this machine when the brain has said and done nothing yet
/// (patch 11), so a voice request is answered at once even while Juno plans.
pub const ACK_TEXT: &str = "On it.";
/// How long after a voice request is sent the ack waits for the brain first.
pub const ACK_AFTER: Duration = Duration::from_millis(250);

fn wait_for_task<T: Transport>(
    c: &mut Client<T>,
    budget: Duration,
    elapsed: impl FnMut() -> Duration,
) -> Result<(), String> {
    wait_for_task_ack(c, budget, elapsed, None).map(|_| ())
}

/// [`wait_for_task`], and with `ack` set, speak [`ACK_TEXT`] once that long
/// after the start if the brain has not spoken, sent commands or asked to
/// confirm by then. Returns when the ack was spoken, if it was.
fn wait_for_task_ack<T: Transport>(
    c: &mut Client<T>,
    budget: Duration,
    mut elapsed: impl FnMut() -> Duration,
    ack: Option<Duration>,
) -> Result<Option<Duration>, String> {
    let mut last_frame = Duration::ZERO;
    let mut ack_due = ack;
    let mut acked = None;
    loop {
        let remaining = budget.saturating_sub(elapsed());
        if remaining.is_zero() {
            break;
        }
        c.poll_user()?;
        if c.stopped() {
            return Ok(acked);
        }
        let step = if ack_due.is_some() { 50 } else { 100 };
        let event = c.pump(remaining.min(Duration::from_millis(step)))?;
        if c.stopped() {
            return Ok(acked); // Esc twice while a batch ran
        }
        if matches!(
            event,
            Some(BrainEvent::Say(_) | BrainEvent::Commands(_) | BrainEvent::ConfirmRequest(_))
        ) {
            ack_due = None; // the brain answered first: no ack needed
        }
        match event {
            Some(BrainEvent::TaskUpdated(t)) => match t.state.as_str() {
                "done" => return Ok(acked),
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
        if let Some(due) = ack_due
            && now >= due
        {
            c.speak_now(ACK_TEXT);
            acked = Some(now);
            ack_due = None;
        }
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

/// Patch 17: the replay summary the brain noted, and the save for `--teach`.
fn routine_lines(a: &Args, done: Option<&crate::protocol::TaskUpdated>) -> Vec<String> {
    let mut lines = Vec::new();
    let Some(done) = done else {
        if a.teach.is_some() {
            lines.push("routine not saved: the task did not finish".into());
        }
        return lines;
    };
    if let Some(line) = crate::routines::replay_line(&done.notes) {
        lines.push(line.to_string());
    }
    if let (Some(name), Some(file)) = (&a.teach, &a.routines) {
        lines.push(match &done.routine {
            None => "routine not saved: the brain offered none (a step had no named element, \
                     or the task was a replay)"
                .into(),
            Some(plan) => match crate::routines::save(std::path::Path::new(file), name, plan) {
                Ok(n) => format!(
                    "routine saved: {name:?}, {} element steps; `--text \"run {name}\"` replays it \
                     with no brain call ({n} saved)",
                    crate::routines::steps(plan)
                ),
                Err(e) => format!("routine not saved: {e}"),
            },
        });
    }
    lines
}

#[cfg(test)]
mod routine_line_tests {
    use super::*;
    use crate::protocol::TaskUpdated;
    use serde_json::json;

    fn args(file: &std::path::Path) -> Args {
        let mut a = parse_args(&["--fake".into(), "--text".into(), "x".into(), "--private".into(), "Notepad".into()])
            .unwrap();
        a.routines = Some(file.display().to_string());
        a.teach = Some("new note".into());
        a
    }

    #[test]
    fn teach_saves_the_brains_routine() {
        let dir = std::env::temp_dir().join(format!("ff-teach-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        let file = dir.join("routines.json");
        let done = TaskUpdated {
            task_id: json!(1),
            state: "done".into(),
            title: "x".into(),
            routine: Some(json!({"request": "x", "target": "Notepad", "steps": [{"action": "press"}]})),
            notes: vec![],
        };
        let lines = routine_lines(&args(&file), Some(&done));
        assert!(lines[0].starts_with("routine saved: \"new note\", 1 element steps"), "{lines:?}");
        assert_eq!(crate::routines::load(&file).unwrap().len(), 1);
    }

    #[test]
    fn a_replay_reports_its_line_and_saves_nothing() {
        let file = std::env::temp_dir().join(format!("ff-teach-none-{}.json", std::process::id()));
        let done = TaskUpdated {
            task_id: json!(1),
            state: "done".into(),
            title: "run new note".into(),
            routine: None,
            notes: vec!["routine: 2 of 2 steps replayed with no model call, 0 sent to the planner".into()],
        };
        let lines = routine_lines(&args(&file), Some(&done));
        assert!(lines[0].contains("2 of 2 steps replayed"));
        assert!(lines[1].starts_with("routine not saved"));
        assert!(!file.exists());
    }

    #[test]
    fn list_and_forget_edit_the_file_and_run_nothing() {
        let v = |s: &[&str]| parse_args(&s.iter().map(|x| x.to_string()).collect::<Vec<_>>());
        let file = std::env::temp_dir().join(format!("ff-admin-{}.json", std::process::id()));
        let f = file.display().to_string();
        assert!(v(&["--list-routines"]).is_err());
        assert!(v(&["--routines", &f, "--list-routines", "--text", "x"]).is_err());
        assert!(v(&["--routines", &f, "--list-routines", "--forget-routine", "a"]).is_err());
        let a = v(&["--routines", &f, "--list-routines"]).unwrap();
        assert_eq!(routine_admin(&a).unwrap().unwrap()[0], "routines: none saved on this laptop");
        crate::routines::save(&file, "a", &json!({"steps": [{"action": "press"}]})).unwrap();
        let a = v(&["--routines", &f, "--forget-routine", "A"]).unwrap();
        assert_eq!(routine_admin(&a).unwrap().unwrap()[0], "routine removed: \"A\" (0 left)");
        assert!(routine_admin(&v(&["--fake", "--text", "x"]).unwrap()).is_none());
        let _ = std::fs::remove_file(&file);
    }

    #[test]
    fn flags_need_a_private_app() {
        let v = |s: &[&str]| parse_args(&s.iter().map(|x| x.to_string()).collect::<Vec<_>>());
        assert!(v(&["--fake", "--routines", "r.json", "--text", "x"]).is_err());
        assert!(v(&["--fake", "--teach", "n", "--private", "A", "--text", "x"]).is_err());
        assert!(v(&["--fake", "--routines", "r.json", "--teach", "n", "--private", "A", "--text", "x"]).is_ok());
    }
}

#[cfg(test)]
mod ax_summary_tests {
    use super::ax_read_summary;

    #[test]
    fn summary_line() {
        assert_eq!(ax_read_summary(&[]), None);
        assert_eq!(
            ax_read_summary(&[(208, 373.4)]).unwrap(),
            "element reads: 1 | first 208 elements in 373 ms"
        );
        assert_eq!(
            ax_read_summary(&[(340, 1045.0), (300, 90.0), (310, 120.0), (305, 60.0)]).unwrap(),
            "element reads: 4 | first 340 elements in 1045 ms | later median 90 ms, worst 120 ms, up to 310 elements"
        );
    }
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

    /// A client on the fake rig whose brain already sent `events` (kind, data).
    fn rigged(events: &[(&str, serde_json::Value)]) -> (Client<crate::transport::MemTransport>, fakes::FakeHandles) {
        use crate::protocol::{encode, ev};
        use crate::transport::mem_pair;
        use serde_json::json;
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
        for (i, (kind, data)) in events.iter().enumerate() {
            brain
                .send_text(encode(kind, Some("s_1"), 1.0, i as u64 + 2, data))
                .unwrap();
        }
        std::mem::forget(brain); // keep the pipe open for the reads
        (c, h)
    }

    #[test]
    fn a_silent_brain_gets_a_local_ack_once() {
        use crate::protocol::ev;
        use serde_json::json;
        let active = json!({"task_id": 1, "state": "active", "title": "t"});
        let done = json!({"task_id": 1, "state": "done", "title": "t"});
        // Clock: each read moves 100 ms; the ack is due at 250 ms.
        let (mut c, h) = rigged(&[(ev::TASK_UPDATED, active.clone()), (ev::TASK_UPDATED, done.clone())]);
        let mut t = 0u64;
        let got = wait_for_task_ack(
            &mut c,
            Duration::from_secs(5),
            || {
                t += 100;
                Duration::from_millis(t)
            },
            Some(ACK_AFTER),
        );
        // The task finished on the second read, before 250 ms: no ack.
        assert_eq!(got, Ok(None));
        assert!(h.spoken.borrow().is_empty());

        let (mut c, h) = rigged(&[(ev::TASK_UPDATED, active.clone())]);
        let mut t = 0u64;
        let got = wait_for_task_ack(
            &mut c,
            Duration::from_millis(900),
            || {
                t += 100;
                Duration::from_millis(t)
            },
            Some(ACK_AFTER),
        );
        assert_eq!(got, Err(TASK_TIMEOUT.into()));
        assert_eq!(*h.spoken.borrow(), vec![ACK_TEXT.to_string()], "spoken once, not again");
    }

    #[test]
    fn no_ack_when_the_brain_speaks_or_acts_first() {
        use crate::protocol::ev;
        use serde_json::json;
        let active = json!({"task_id": 1, "state": "active", "title": "t"});
        let say = json!({"text": "Opening Calculator."});
        let (mut c, h) = rigged(&[(ev::SAY, say), (ev::TASK_UPDATED, active)]);
        let mut t = 0u64;
        let _ = wait_for_task_ack(
            &mut c,
            Duration::from_millis(900),
            || {
                t += 100;
                Duration::from_millis(t)
            },
            Some(ACK_AFTER),
        );
        assert_eq!(
            *h.spoken.borrow(),
            vec!["Opening Calculator.".to_string()],
            "no ack on top"
        );
    }

    #[test]
    fn end_ms_and_no_ack_belong_to_listen() {
        let a = parse_args(&s(&["--listen", "--end-ms", "250", "--no-ack"])).unwrap();
        assert_eq!(a.end_ms, Some(250));
        assert!(a.no_ack);
        assert!(parse_args(&s(&["--listen", "--end-ms", "50"])).is_err(), "below 100");
        assert!(parse_args(&s(&["--listen", "--end-ms", "3000"])).is_err(), "above 2000");
        assert!(parse_args(&s(&["--listen", "--end-ms", "soon"])).is_err());
        assert!(
            parse_args(&s(&["--text", "hi", "--end-ms", "300"])).is_err(),
            "needs --listen"
        );
        assert!(parse_args(&s(&["--text", "hi", "--no-ack"])).is_err(), "needs --listen");
        assert_eq!(parse_args(&s(&["--listen"])).unwrap().end_ms, None);
    }

    #[test]
    fn local_voice_flags_belong_to_listen_and_speaking() {
        let a = parse_args(&s(&[
            "--listen",
            "--stt-local",
            "C:\\models\\stt",
            "--voice-kokoro",
            "k",
        ]))
        .unwrap();
        assert_eq!(a.stt_local.as_deref(), Some("C:\\models\\stt"));
        assert_eq!(a.voice_kokoro.as_deref(), Some("k"));
        assert!(
            parse_args(&s(&["--text", "hi", "--stt-local", "x"])).is_err(),
            "needs --listen"
        );
        assert!(parse_args(&s(&["--text", "hi", "--quiet", "--voice-kokoro", "x"])).is_err());
        assert!(parse_args(&s(&["--text", "hi", "--voice-kokoro", "x"])).is_ok());
        #[cfg(not(feature = "local-voice"))]
        assert!(local_transcriber(&a).err().unwrap().contains("local-voice"));
        #[cfg(feature = "local-voice")]
        assert!(local_transcriber(&a).err().unwrap().contains("no model folder"));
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

    fn reflex_run(
        events: &[(&str, serde_json::Value)],
        budget_ms: u64,
        idle_s: u64,
    ) -> (
        Result<(), String>,
        Vec<String>,
        Vec<String>,
        usize,
        crate::session::ReflexTrace,
    ) {
        use crate::protocol::{encode, ev};
        use crate::transport::{Incoming, mem_pair};
        use serde_json::json;

        let (transport, mut brain) = mem_pair();
        let (backends, _h) = fakes::backends(None);
        let mut c = Client::new(ClientConfig::new("test-windows"), transport, backends);
        let created = json!({"session": "s_1", "brain": "test"});
        brain
            .send_text(encode(ev::SESSION_CREATED, Some("s_1"), 0.0, 1, &created))
            .unwrap();
        c.start(Duration::from_secs(1)).unwrap();
        for (i, (kind, data)) in events.iter().enumerate() {
            brain
                .send_text(encode(kind, Some("s_1"), 1.0, i as u64 + 2, data))
                .unwrap();
        }
        let mut l = fakes::listener();
        let mut out = Vec::new();
        let start = Instant::now();
        let r = run_reflex(
            &mut c,
            &mut l,
            Some("fake:windows"),
            Duration::from_millis(budget_ms),
            Duration::from_secs(idle_s),
            || start.elapsed(),
            &mut |line| out.push(line),
        );
        // What the brain got: event kinds in order, and how many audio frames.
        let (mut kinds, mut audio) = (Vec::new(), 0);
        while let Ok(Some(m)) = brain.recv(Duration::from_millis(1)) {
            match m {
                Incoming::Text(t) => {
                    let v: serde_json::Value = serde_json::from_str(&t).unwrap();
                    let kind = v["type"].as_str().unwrap_or_default().to_string();
                    if kind == ev::LIVE_START {
                        assert_eq!(v["data"], json!({"provider": "fake:windows", "speak": false}));
                    }
                    kinds.push(kind);
                }
                Incoming::Binary(b) if b[0] == 2 => audio += 1,
                _ => {}
            }
        }
        (r, out, kinds, audio, c.reflex.clone())
    }

    #[test]
    fn reflex_streams_the_mic_runs_commands_and_times_the_turn() {
        use crate::protocol::ev;
        use serde_json::json;
        let (r, out, kinds, audio, trace) = reflex_run(
            &[
                (ev::LIVE_STATE, json!({"on": true, "provider": "fake:windows"})),
                (ev::LIVE_ACTIVITY, json!({"who": "user", "active": true})),
                (ev::LIVE_ACTIVITY, json!({"who": "user", "active": false})),
                (
                    ev::LIVE_TRANSCRIPT,
                    json!({"role": "user", "text": "open calculator", "final": true}),
                ),
                (
                    ev::COMMANDS,
                    json!({"cmds": [{"cmd_id": "c1", "line": "open \"Calculator\""}]}),
                ),
                (
                    ev::LIVE_TRANSCRIPT,
                    json!({"role": "agent", "text": "Opening Calculator.", "final": true}),
                ),
            ],
            800,
            60,
        );
        assert_eq!(r, Ok(()));
        assert!(out[0].starts_with("reflex on (fake:windows)"), "{out:?}");
        assert!(audio > 0, "the microphone was streamed");
        assert_eq!(kinds.first().map(String::as_str), Some(ev::SESSION_CREATE));
        assert!(kinds.contains(&ev::LIVE_START.to_string()));
        assert!(kinds.contains(&ev::COMMAND_RESULTS.to_string()));
        assert_eq!(kinds.last().map(String::as_str), Some(ev::LIVE_STOP), "{kinds:?}");
        assert_eq!(trace.heard, ["open calculator"]);
        assert_eq!(trace.replies, ["Opening Calculator."]);
        assert_eq!(trace.turns.len(), 1);
        assert!(trace.turns[0].first_command.is_some() && trace.turns[0].first_result.is_some());
        let timing = reflex_timing(&trace);
        assert!(
            timing[0].starts_with("reflex turn 1: speech end to first command "),
            "{timing:?}"
        );
    }

    #[test]
    fn reflex_says_why_it_did_not_start_and_closes_when_idle() {
        use crate::protocol::ev;
        use serde_json::json;
        let (r, _, kinds, _, _) = reflex_run(
            &[(
                ev::LIVE_STATE,
                json!({"on": false, "provider": "gemini-live:gemini-4-live", "error": "MissingKey: GEMINI_API_KEY"}),
            )],
            2000,
            60,
        );
        assert_eq!(r, Err("reflex did not start: MissingKey: GEMINI_API_KEY".into()));
        assert!(!kinds.contains(&ev::LIVE_STOP.to_string()));

        let (r, out, kinds, _, _) = reflex_run(
            &[(ev::LIVE_STATE, json!({"on": true, "provider": "fake:windows"}))],
            5000,
            1,
        );
        assert_eq!(r, Ok(()));
        assert!(
            out.iter()
                .any(|l| l == "reflex closed after 1 s with nothing said or done"),
            "{out:?}"
        );
        assert_eq!(kinds.last().map(String::as_str), Some(ev::LIVE_STOP));
    }

    #[test]
    fn reflex_arguments() {
        let a = parse_args(&s(&["--reflex", "--seconds", "120"])).unwrap();
        assert_eq!((a.reflex.as_deref(), a.idle, a.seconds), (Some(""), REFLEX_IDLE_S, 120));
        let b = parse_args(&s(&["--reflex", "fake:windows", "--mode", "drive", "--idle", "30"])).unwrap();
        assert_eq!(
            (b.reflex.as_deref(), b.mode, b.idle),
            (Some("fake:windows"), Mode::Drive, 30)
        );
        assert!(parse_args(&s(&["--reflex", "--text", "hi"])).is_err());
        assert!(parse_args(&s(&["--reflex", "--listen"])).is_err());
        assert!(parse_args(&s(&["--reflex", "--mode", "background"])).is_err());
        assert!(parse_args(&s(&["--reflex", "--juno"])).is_err());
        assert!(parse_args(&s(&["--reflex", "--idle", "0"])).is_err());
    }
}
