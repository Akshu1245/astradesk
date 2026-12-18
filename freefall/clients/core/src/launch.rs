//! `--start-brain`: start Freefall's Python brain on this machine for the
//! length of one run, so one command does the whole job (patch 5).
//!
//! The brain still listens on loopback only and the client still refuses any
//! other brain. With `--juno`, the brain's model calls go to the local relay
//! (see [`crate::relay`]) instead of a vendor's API.

use std::net::{SocketAddr, TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant};

/// Element text per Juno call, in characters (about 600 tokens).
pub const JUNO_ELEMENT_BUDGET: &str = "2400";

/// The env var that names a brain program to run instead of the bundled one
/// (for example the `freefall` script in a venv). It is run with `serve ...`.
pub const BRAIN_EXE_ENV: &str = "FREEFALL_BRAIN_EXE";
/// The relay's base URL as the brain sees it.
pub fn relay_base_url(relay_port: u16) -> String {
    format!("http://127.0.0.1:{relay_port}/v1")
}

/// What to run, built without touching the system so it can be tested.
#[derive(Debug, Clone, PartialEq)]
pub struct BrainCommand {
    pub program: PathBuf,
    pub args: Vec<String>,
    pub env_set: Vec<(String, String)>,
    pub env_remove: Vec<String>,
    pub port: u16,
}

/// The port of a `ws://127.0.0.1:PORT/...` brain URL. The brain this client
/// starts is on loopback, so the URL must be too.
pub fn brain_port(url: &str) -> Result<u16, String> {
    let rest = url
        .strip_prefix("ws://")
        .ok_or("--start-brain needs a ws://127.0.0.1:PORT brain URL")?;
    let authority = rest.split('/').next().unwrap_or("");
    let (host, port) = authority
        .rsplit_once(':')
        .ok_or("--start-brain needs a brain URL with a port")?;
    if !matches!(host, "127.0.0.1" | "localhost") {
        return Err("--start-brain starts a brain on this machine only (127.0.0.1)".into());
    }
    port.parse().map_err(|_| "the brain URL has a bad port".into())
}

/// The command line for the brain.
///
/// - program: `FREEFALL_BRAIN_EXE` (run as `PROGRAM serve ...`), else the
///   bundled `brain\python\python.exe -B -m freefall.cli serve ...` beside the
///   client;
/// - `--juno`: `--provider openai-compatible:juno --decider local`, the base
///   URL pointed at the relay, and any OpenAI-compatible key removed from the
///   brain's environment (the relay holds the only token);
/// - `extra`: everything after `--` on the client's command line, appended.
pub fn brain_command(
    exe_dir: Option<&Path>,
    brain_exe_env: Option<String>,
    port: u16,
    juno: Option<u16>,
    extra: &[String],
) -> Result<BrainCommand, String> {
    let (program, mut args) = match brain_exe_env.filter(|s| !s.trim().is_empty()) {
        Some(p) => (PathBuf::from(p), vec!["serve".to_string()]),
        None => {
            let dir = exe_dir.ok_or("cannot find the folder this program runs from")?;
            let python =
                dir.join("brain")
                    .join("python")
                    .join(if cfg!(windows) { "python.exe" } else { "bin/python3" });
            if !python.is_file() {
                return Err(format!(
                    "no bundled brain at {}; set {BRAIN_EXE_ENV} to your brain program (for example C:\\ff\\src\\.venv\\Scripts\\freefall.exe)",
                    python.display()
                ));
            }
            (python, ["-B", "-m", "freefall.cli", "serve"].map(String::from).to_vec())
        }
    };
    args.extend(["--host".into(), "127.0.0.1".into(), "--port".into(), port.to_string()]);
    let mut env_set = Vec::new();
    let mut env_remove = Vec::new();
    if let Some(relay_port) = juno {
        for flag in ["--provider", "--host", "--port"] {
            if extra.iter().any(|e| e == flag) {
                return Err(format!(
                    "{flag} is set by --juno and --start-brain; leave it out after --"
                ));
            }
        }
        args.extend(["--provider".into(), "openai-compatible:juno".into()]);
        if !extra.iter().any(|e| e == "--decider") {
            args.extend(["--decider".into(), "local".into()]);
        }
        // Patch 10: each planner call is a round trip to Juno, so plan to
        // the end in one call and send element text, not a screenshot,
        // whenever the element list covers the window, capped at about 600
        // tokens of element text per call (unless the brain args set it).
        args.extend(["--whole-plan".into(), "--text-first".into()]);
        if !extra.iter().any(|e| e == "--element-budget") {
            args.extend(["--element-budget".into(), JUNO_ELEMENT_BUDGET.into()]);
        }
        env_set.push(("FREEFALL_OPENAI_COMPATIBLE_BASE_URL".into(), relay_base_url(relay_port)));
        env_remove.push("OPENAI_COMPATIBLE_API_KEY".into());
    }
    args.extend(extra.iter().cloned());
    Ok(BrainCommand {
        program,
        args,
        env_set,
        env_remove,
        port,
    })
}

/// True when nothing listens on this loopback port.
pub fn port_free(port: u16) -> bool {
    TcpListener::bind(("127.0.0.1", port)).is_ok()
}

/// The running brain; dropping it stops it.
pub struct BrainChild {
    child: Child,
}

impl BrainChild {
    pub fn id(&self) -> u32 {
        self.child.id()
    }

    /// The brain's exit status if it has stopped.
    pub fn exited(&mut self) -> Option<std::process::ExitStatus> {
        self.child.try_wait().ok().flatten()
    }
}

impl Drop for BrainChild {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

/// Start the brain and wait until its port accepts connections.
pub fn start(cmd: &BrainCommand, ready_within: Duration) -> Result<BrainChild, String> {
    if !port_free(cmd.port) {
        return Err(format!(
            "port {} is already in use: another brain may be running. Stop it, or leave out --start-brain to use it",
            cmd.port
        ));
    }
    let mut c = Command::new(&cmd.program);
    c.args(&cmd.args).stdin(Stdio::null());
    for (k, v) in &cmd.env_set {
        c.env(k, v);
    }
    for k in &cmd.env_remove {
        c.env_remove(k);
    }
    let child = c
        .spawn()
        .map_err(|e| format!("could not start the brain ({}): {e}", cmd.program.display()))?;
    let mut brain = BrainChild { child };
    let addr = SocketAddr::from(([127, 0, 0, 1], cmd.port));
    let deadline = Instant::now() + ready_within;
    loop {
        if let Ok(Some(status)) = brain.child.try_wait() {
            return Err(format!(
                "the brain stopped while starting ({status}); its messages are above"
            ));
        }
        if TcpStream::connect_timeout(&addr, Duration::from_millis(200)).is_ok() {
            return Ok(brain);
        }
        if Instant::now() >= deadline {
            return Err(format!(
                "the brain did not start listening on port {} within {} s",
                cmd.port,
                ready_within.as_secs()
            ));
        }
        std::thread::sleep(Duration::from_millis(250));
    }
}

/// What `--start-brain` / `--juno` keep running for one client run. Fields
/// drop in order: the brain stops first, then the relay.
pub struct Started {
    _brain: Option<BrainChild>,
    _relay: Option<crate::relay::RelayGuard>,
}

impl Started {
    /// A run's error, with a plain note when the brain this run started has
    /// stopped (the usual reason a session drops).
    pub fn explain(&mut self, result: Result<(), String>) -> Result<(), String> {
        match (result, self._brain.as_mut().and_then(BrainChild::exited)) {
            (Err(e), Some(status)) => Err(format!("{e}\nthe brain stopped ({status}); its messages are above")),
            (r, _) => r,
        }
    }
}

/// Start the relay (for `--juno`) and the brain (for `--start-brain`).
/// `token` reads the relay's token; it is called only for `--juno`.
pub fn start_for(
    a: &crate::runner::Args,
    exe_dir: Option<&Path>,
    token: impl FnOnce() -> Result<String, String>,
    mut say: impl FnMut(String),
) -> Result<Started, String> {
    if !a.start_brain {
        return Ok(Started {
            _brain: None,
            _relay: None,
        });
    }
    let port = brain_port(&a.brain)?;
    let relay = if a.juno {
        Some(start_relay(token, &mut say)?)
    } else {
        None
    };
    let cmd = brain_command(
        exe_dir,
        std::env::var(BRAIN_EXE_ENV).ok(),
        port,
        a.juno.then_some(crate::relay::DEFAULT_PORT),
        &a.brain_args,
    )?;
    say(format!("starting the brain on 127.0.0.1:{port}"));
    let brain = start(&cmd, Duration::from_secs(60))?;
    Ok(Started {
        _brain: Some(brain),
        _relay: relay,
    })
}

#[cfg(feature = "relay")]
fn start_relay(
    token: impl FnOnce() -> Result<String, String>,
    say: &mut impl FnMut(String),
) -> Result<crate::relay::RelayGuard, String> {
    use crate::relay;
    use std::sync::Arc;
    let dir = crate::paths::config_dir()?;
    let file = dir.join(relay::CONFIG_FILE);
    let text = std::fs::read_to_string(&file).map_err(|e| {
        format!(
            "--juno needs {} ({e}); the batch prompt shows what goes in it",
            file.display()
        )
    })?;
    let cfg = relay::Config::parse(&text)?;
    let limits = relay::Limits::default();
    let fwd = relay::HttpsForward::new(&cfg, token()?, &limits)?;
    let listener = relay::bind(relay::DEFAULT_PORT)?;
    let logs = crate::paths::log_dir().ok();
    say(format!(
        "relay on 127.0.0.1:{} forwards the brain's model calls to {} only",
        relay::DEFAULT_PORT,
        cfg.upstream.host
    ));
    // One look at the bridge now, so a dead bridge shows up at the start and
    // not as a 502 in the middle of a task.
    use relay::Forward as _;
    match fwd.probe() {
        Ok(()) => say("relay: Juno's bridge answers".into()),
        Err(e) => say(format!(
            "relay: WARNING {e}. Model calls will fail until it is up. Check any time: curl http://127.0.0.1:{}{}",
            relay::DEFAULT_PORT,
            relay::HEALTH_PATH
        )),
    }
    Ok(relay::RelayGuard::start(listener, Arc::new(fwd), limits, move |line| {
        if let Some(dir) = &logs {
            relay::append_log(dir, &line);
        }
    }))
}

#[cfg(not(feature = "relay"))]
fn start_relay(
    _token: impl FnOnce() -> Result<String, String>,
    _say: &mut impl FnMut(String),
) -> Result<crate::relay::RelayGuard, String> {
    Err("this build has no relay; build it with the relay feature".into())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn s(v: &[&str]) -> Vec<String> {
        v.iter().map(|x| x.to_string()).collect()
    }

    #[test]
    fn the_brain_must_be_on_this_machine() {
        assert_eq!(brain_port("ws://127.0.0.1:8765/v1/session").unwrap(), 8765);
        assert_eq!(brain_port("ws://localhost:8799/v1/session").unwrap(), 8799);
        assert!(brain_port("ws://100.64.0.1:8765/v1/session").is_err());
        assert!(brain_port("wss://127.0.0.1:8765/v1/session").is_err());
        assert!(brain_port("ws://127.0.0.1/v1/session").is_err());
    }

    #[test]
    fn juno_points_the_brain_at_the_relay_and_drops_any_key() {
        let c = brain_command(None, Some("C:\\ff\\freefall.exe".into()), 8765, Some(8790), &[]).unwrap();
        assert_eq!(
            c.args,
            s(&[
                "serve",
                "--host",
                "127.0.0.1",
                "--port",
                "8765",
                "--provider",
                "openai-compatible:juno",
                "--decider",
                "local",
                "--whole-plan",
                "--text-first",
                "--element-budget",
                "2400"
            ])
        );
        assert_eq!(
            c.env_set,
            vec![(
                "FREEFALL_OPENAI_COMPATIBLE_BASE_URL".into(),
                "http://127.0.0.1:8790/v1".into()
            )]
        );
        assert_eq!(c.env_remove, s(&["OPENAI_COMPATIBLE_API_KEY"]));
    }

    #[test]
    fn extra_brain_arguments_follow_but_cannot_move_the_brain_or_its_model() {
        let c = brain_command(
            None,
            Some("b".into()),
            8799,
            None,
            &s(&["--provider", "fake:demo", "--stt", "fake:hi"]),
        )
        .unwrap();
        assert!(c.args.ends_with(&s(&["--provider", "fake:demo", "--stt", "fake:hi"])));
        assert!(c.env_set.is_empty());
        for bad in ["--provider", "--host", "--port"] {
            assert!(
                brain_command(None, Some("b".into()), 8765, Some(8790), &s(&[bad, "x"])).is_err(),
                "{bad}"
            );
        }
        let d = brain_command(None, Some("b".into()), 8765, Some(8790), &s(&["--decider", "jev"])).unwrap();
        assert_eq!(d.args.iter().filter(|a| *a == "--decider").count(), 1);
    }

    #[test]
    fn a_missing_bundled_brain_says_how_to_point_at_one() {
        let dir = std::env::temp_dir().join(format!("ff-launch-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let e = brain_command(Some(&dir), None, 8765, None, &[]).unwrap_err();
        assert!(e.contains(BRAIN_EXE_ENV), "{e}");
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn a_busy_port_is_refused_before_anything_starts() {
        let l = TcpListener::bind(("127.0.0.1", 0)).unwrap();
        let port = l.local_addr().unwrap().port();
        assert!(!port_free(port));
        let cmd = BrainCommand {
            program: "does-not-run".into(),
            args: vec![],
            env_set: vec![],
            env_remove: vec![],
            port,
        };
        let e = start(&cmd, Duration::from_secs(1)).err().unwrap();
        assert!(e.contains("already in use"), "{e}");
    }

    #[cfg(unix)]
    #[test]
    fn a_brain_that_dies_while_starting_is_reported() {
        let port = TcpListener::bind(("127.0.0.1", 0))
            .unwrap()
            .local_addr()
            .unwrap()
            .port();
        let cmd = BrainCommand {
            program: "/bin/false".into(),
            args: vec![],
            env_set: vec![],
            env_remove: vec![],
            port,
        };
        let e = start(&cmd, Duration::from_secs(5)).err().unwrap();
        assert!(e.contains("stopped while starting"), "{e}");
    }

    #[cfg(unix)]
    #[test]
    fn waits_for_the_port_and_stops_the_brain_on_drop() {
        let port = TcpListener::bind(("127.0.0.1", 0))
            .unwrap()
            .local_addr()
            .unwrap()
            .port();
        let script = format!(
            "import socket,time\ns=socket.socket();s.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)\ntime.sleep(0.5)\ns.bind(('127.0.0.1',{port}));s.listen()\ntime.sleep(60)"
        );
        let cmd = BrainCommand {
            program: "python3".into(),
            args: vec!["-c".into(), script],
            env_set: vec![],
            env_remove: vec![],
            port,
        };
        let brain = start(&cmd, Duration::from_secs(10)).unwrap();
        assert!(!port_free(port));
        drop(brain);
        std::thread::sleep(Duration::from_millis(300));
        assert!(port_free(port), "the brain kept running after drop");
    }
}
