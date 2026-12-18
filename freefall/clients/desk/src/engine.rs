//! The bar's side of the link to freefall-windows.exe: which arguments a
//! request starts it with, and what each line it prints means for the pill.
//! No Tauri here, so it is tested on any machine.

use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};

/// The bar's few settings, kept as JSON in the app's config folder.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct Settings {
    /// "dry-run" plans and clicks nothing; "drive" clicks for real.
    pub mode: String,
    /// "juno" goes through the local relay; "local" starts the bundled brain.
    pub brain: String,
    pub speak: bool,
    /// Silence that ends a spoken request, in ms.
    pub end_ms: u32,
    /// Always true: there is no first-run wizard any more. bar.js checks it.
    pub onboarded: bool,
    /// A task gets this long before the engine gives up.
    pub seconds: u32,
}

impl Default for Settings {
    fn default() -> Self {
        Settings {
            mode: "dry-run".into(),
            brain: "juno".into(),
            speak: true,
            end_ms: 250,
            onboarded: true,
            seconds: 120,
        }
    }
}

impl Settings {
    /// Keep only values the engine accepts, so a hand-edited file can't
    /// start it with something odd.
    pub fn checked(mut self) -> Settings {
        if !matches!(self.mode.as_str(), "dry-run" | "drive") {
            self.mode = "dry-run".into();
        }
        if !matches!(self.brain.as_str(), "juno" | "local") {
            self.brain = "juno".into();
        }
        self.end_ms = self.end_ms.clamp(150, 2000);
        self.seconds = self.seconds.clamp(10, 600);
        self.onboarded = true;
        self
    }
}

#[derive(Clone, Debug, PartialEq)]
pub enum Task {
    Text(String),
    Listen,
}

/// The arguments for one request. The bar always passes --control-stdin, so
/// it can stop the run ("stop") or end listening ("done") on the engine's
/// stdin, and closing the bar closes stdin, which stops the run too.
pub fn args(s: &Settings, task: &Task) -> Vec<String> {
    let mut v: Vec<String> = Vec::new();
    match task {
        Task::Text(t) => {
            v.push("--text".into());
            v.push(t.clone());
        }
        Task::Listen => {
            v.push("--listen".into());
            v.push("--end-ms".into());
            v.push(s.end_ms.to_string());
        }
    }
    v.push("--control-stdin".into());
    v.push("--mode".into());
    v.push(s.mode.clone());
    v.push("--seconds".into());
    v.push(s.seconds.to_string());
    v.push(if s.brain == "local" { "--start-brain" } else { "--juno" }.into());
    if !s.speak {
        v.push("--quiet".into());
    }
    v
}

/// What one stdout line means for the pill.
#[derive(Clone, Debug, PartialEq)]
pub enum Line {
    /// Something the assistant said: the pill's reply.
    Say(String),
    /// A step that failed: shown if nothing better comes.
    Failed(String),
    /// Patch 20: the engine asks the person to confirm one step.
    Confirm { id: String, what: String },
    /// Anything else: kept out of the pill.
    Other,
}

pub fn read_line(line: &str) -> Line {
    let line = line.trim();
    if let Some(rest) = line.strip_prefix("confirm? ") {
        let (id, what) = rest.split_once(' ').unwrap_or((rest, ""));
        if !id.is_empty() {
            return Line::Confirm {
                id: id.to_string(),
                what: what.trim().chars().take(200).collect(),
            };
        }
    }
    if let Some(s) = line.strip_prefix("say: ").or_else(|| line.strip_prefix("reply: ")) {
        return Line::Say(s.trim().to_string());
    }
    // "<cmd id> ok=false <error>"
    let mut parts = line.splitn(3, ' ');
    if let (Some(_id), Some("ok=false")) = (parts.next(), parts.next()) {
        let why = parts.next().unwrap_or("").trim();
        return Line::Failed(if why.is_empty() { "A step failed".into() } else { why.to_string() });
    }
    Line::Other
}

/// The pill's last line for a finished run.
pub fn final_status(exit_ok: bool, said: &[String], failed: Option<&str>, error: Option<&str>) -> String {
    let short = |s: &str| s.chars().take(300).collect::<String>();
    if exit_ok {
        match said.last() {
            Some(s) if !s.is_empty() => short(s),
            _ => match failed {
                Some(f) => short(f),
                None => "Done".into(),
            },
        }
    } else if let Some(e) = error {
        let e = e.strip_prefix("error: ").unwrap_or(e);
        if e.contains("consent") {
            "Drive needs a one-time consent: run freefall-windows --mode drive once in a terminal".into()
        } else {
            short(e)
        }
    } else {
        "The engine stopped".into()
    }
}

pub fn engine_name() -> &'static str {
    if cfg!(windows) { "freefall-windows.exe" } else { "freefall-windows" }
}

/// FREEFALL_ENGINE if set, else freefall-windows beside the bar's own exe
/// (the installer puts both in one folder).
pub fn engine_path(env: Option<PathBuf>, own_exe: &Path) -> PathBuf {
    env.unwrap_or_else(|| own_exe.parent().unwrap_or(Path::new(".")).join(engine_name()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn text_request_args() {
        let s = Settings::default();
        assert_eq!(
            args(&s, &Task::Text("open calculator".into())),
            [
                "--text",
                "open calculator",
                "--control-stdin",
                "--mode",
                "dry-run",
                "--seconds",
                "120",
                "--juno"
            ]
        );
    }

    #[test]
    fn listen_args_local_brain_quiet() {
        let s = Settings {
            brain: "local".into(),
            speak: false,
            end_ms: 300,
            ..Settings::default()
        };
        let a = args(&s, &Task::Listen);
        assert_eq!(&a[..3], ["--listen", "--end-ms", "300"]);
        assert!(a.contains(&"--start-brain".to_string()));
        assert!(a.contains(&"--quiet".to_string()));
        assert!(!a.contains(&"--juno".to_string()));
    }

    #[test]
    fn checked_settings_fall_back_to_safe_values() {
        let s = Settings {
            mode: "anything".into(),
            brain: "cloud".into(),
            end_ms: 5,
            seconds: 99_999,
            onboarded: false,
            ..Settings::default()
        }
        .checked();
        assert_eq!(s.mode, "dry-run");
        assert_eq!(s.brain, "juno");
        assert_eq!(s.end_ms, 150);
        assert_eq!(s.seconds, 600);
        assert!(s.onboarded);
    }

    #[test]
    fn settings_file_with_missing_fields_reads() {
        let s: Settings = serde_json::from_str(r#"{"mode":"drive"}"#).unwrap();
        assert_eq!(s.mode, "drive");
        assert_eq!(s.end_ms, 250);
    }

    #[test]
    fn confirm_lines() {
        assert_eq!(
            read_line("confirm? c7 pressing \"Send\" (send)"),
            Line::Confirm {
                id: "c7".into(),
                what: "pressing \"Send\" (send)".into()
            }
        );
        assert_eq!(read_line("confirm? "), Line::Other);
    }

    #[test]
    fn lines() {
        assert_eq!(read_line("say: Calculator is open"), Line::Say("Calculator is open".into()));
        assert_eq!(read_line("reply: hi"), Line::Say("hi".into()));
        assert_eq!(read_line("c3 ok=false no such window"), Line::Failed("no such window".into()));
        assert_eq!(read_line("c3 ok=true "), Line::Other);
        assert_eq!(read_line("session s_1 with fake:demo"), Line::Other);
    }

    #[test]
    fn final_lines() {
        assert_eq!(final_status(true, &["Opened it".into()], None, None), "Opened it");
        assert_eq!(final_status(true, &[], None, None), "Done");
        assert_eq!(final_status(true, &[], Some("no such window"), None), "no such window");
        assert!(final_status(false, &[], None, Some("error: drive mode needs consent first")).contains("one-time consent"));
        assert_eq!(final_status(false, &[], None, Some("error: no microphone")), "no microphone");
        assert_eq!(final_status(false, &[], None, None), "The engine stopped");
    }

    #[test]
    fn engine_beside_the_bar() {
        let p = engine_path(None, Path::new("/opt/astradesk/astradesk-bar"));
        assert_eq!(p, Path::new("/opt/astradesk").join(engine_name()));
        assert_eq!(engine_path(Some("/x/e".into()), Path::new("/a/b")), Path::new("/x/e"));
    }
}
