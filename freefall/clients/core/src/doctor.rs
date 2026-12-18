//! `--doctor`: one JSON object that says whether this machine can run
//! AstraDesk, and how fast its element reads are (patch 23, idea from
//! DeskDive's doctor and bench commands; no code copied).
//!
//! Read-only. It presses no key, moves no pointer, starts no brain and sends
//! nothing anywhere. A capture is timed and its pixels dropped at once.

use std::path::Path;
use std::time::Instant;

use serde_json::{Value, json};

use crate::backend::Backends;
use crate::privacy::{self, CapturePlan, TargetBinding};

/// Element reads timed when `--reads` is not given.
pub const DEFAULT_READS: u32 = 5;
/// A warm element read slower than this fails the check (his pass mark).
pub const WARM_READ_LIMIT_MS: f64 = 300.0;
/// Fewer usable controls than this and the window reads as a canvas (game,
/// video, remote desktop): AstraDesk then works from the frame.
pub const CANVAS_MIN: usize = 3;

/// What the doctor looks at, beyond the backends.
pub struct DoctorInput<'a> {
    pub client: &'a str,
    /// `--private NAME`: the app whose element reads are timed.
    pub app: Option<(&'a str, TargetBinding)>,
    pub reads: u32,
    /// The folder the exe runs from (for the bundled brain and Silero).
    pub exe_dir: Option<&'a Path>,
    /// The downloaded speech models folder.
    pub models_dir: Option<std::path::PathBuf>,
    /// Was the relay built in?
    pub relay_built: bool,
    /// Is something listening on the relay's port right now?
    pub relay_listening: bool,
    /// `FREEFALL_BRAIN_EXE`, if set.
    pub brain_exe_env: Option<String>,
}

fn median(sorted: &[f64]) -> f64 {
    sorted[sorted.len() / 2]
}

fn round1(x: f64) -> f64 {
    (x * 10.0).round() / 10.0
}

/// Run every check and return the report. `ok` is true only when nothing
/// in `fixes` is left.
pub fn doctor(backends: &mut Backends, input: &DoctorInput) -> Value {
    let mut fixes: Vec<String> = Vec::new();

    // Displays and one timed capture.
    let displays = backends.capture.displays();
    let mut capture = json!({"displays": displays.len()});
    if let Some(d) = displays.first() {
        let plan = match backends.capture.display_bounds(d.id) {
            Some(region) => CapturePlan {
                region,
                keep: None,
                windows: None,
            },
            None => {
                fixes.push("Windows reports no size for the main display.".into());
                CapturePlan {
                    region: [0.0, 0.0, 0.0, 0.0],
                    keep: None,
                    windows: None,
                }
            }
        };
        let started = Instant::now();
        match backends.capture.grab(d.id, &plan) {
            Ok(frame) => {
                capture["grab_ms"] = json!(round1(started.elapsed().as_secs_f64() * 1000.0));
                capture["size"] = json!([frame.width, frame.height]);
            }
            Err(e) => {
                capture["error"] = json!(e);
                fixes.push("Screen capture failed; check that a display is on and unlocked.".into());
            }
        }
    } else {
        fixes.push("No display found.".into());
    }

    // Element reads on the bound app: first read, then warm reads.
    let uia = match input.app {
        None => json!({"skipped": "pass --private NAME to time element reads"}),
        Some((name, target)) => {
            let region = backends
                .capture
                .windows()
                .into_iter()
                .find(|w| w.owner == target)
                .map(|w| w.rect)
                .unwrap_or([0.0, 0.0, 1920.0, 1080.0]);
            let size = [region[2].max(1.0) as u32, region[3].max(1.0) as u32];
            let mut ms = Vec::new();
            let mut counts = Vec::new();
            let mut errors = 0u32;
            for _ in 0..input.reads.max(1) {
                let started = Instant::now();
                match backends.ax.tree(target, region, size) {
                    Ok(tree) => {
                        let (elements, _) = privacy::element_table(&tree, target, size);
                        ms.push(started.elapsed().as_secs_f64() * 1000.0);
                        counts.push(elements.len());
                    }
                    Err(_) => errors += 1,
                }
            }
            let mut r = json!({"app": name, "reads": input.reads.max(1), "errors": errors});
            if let Some((&first, warm)) = ms.split_first() {
                r["first_ms"] = json!(round1(first));
                r["elements"] = json!(counts.iter().max());
                if !warm.is_empty() {
                    let mut w = warm.to_vec();
                    w.sort_by(f64::total_cmp);
                    r["warm_median_ms"] = json!(round1(median(&w)));
                    r["warm_worst_ms"] = json!(round1(w[w.len() - 1]));
                    r["warm_pass"] = json!(median(&w) < WARM_READ_LIMIT_MS);
                    if median(&w) >= WARM_READ_LIMIT_MS {
                        fixes.push(format!(
                            "Warm element reads of {name} take {:.0} ms (limit {WARM_READ_LIMIT_MS:.0} ms).",
                            median(&w)
                        ));
                    }
                }
                if counts.iter().max().copied().unwrap_or(0) < CANVAS_MIN {
                    r["canvas"] = json!(true);
                }
            }
            if errors > 0 {
                fixes.push(format!("{errors} element read(s) of {name} failed."));
            }
            r
        }
    };

    // Speech models: fetched on first run, never shipped.
    let models = match &input.models_dir {
        Some(dir) => {
            let stt = dir.join(crate::paths::STT_MODEL).is_dir();
            let kokoro = dir.join(crate::paths::KOKORO_MODEL).is_dir();
            if !stt || !kokoro {
                fixes.push("Speech models are missing; run get-models.ps1 once.".into());
            }
            json!({"stt": stt, "kokoro": kokoro})
        }
        None => {
            fixes.push("Cannot find the models folder.".into());
            json!({"stt": false, "kokoro": false})
        }
    };
    let silero = input
        .exe_dir
        .is_some_and(|d| d.join("silero_vad.onnx").is_file());

    // The brain this exe would start.
    let bundled = input.exe_dir.is_some_and(|d| {
        d.join("brain")
            .join("python")
            .join(if cfg!(windows) { "python.exe" } else { "bin/python3" })
            .is_file()
    });
    let brain_env = input.brain_exe_env.as_deref().is_some_and(|s| !s.trim().is_empty());
    if !bundled && !brain_env {
        fixes.push(format!(
            "No brain found: no bundled brain beside the exe and {} is not set.",
            crate::launch::BRAIN_EXE_ENV
        ));
    }

    json!({
        "ok": fixes.is_empty(),
        "client": input.client,
        "version": env!("CARGO_PKG_VERSION"),
        "capture": capture,
        "uia": uia,
        "models": models,
        "silero": silero,
        "brain": {"bundled": bundled, "env": brain_env},
        "relay": {
            "built": input.relay_built,
            "listening": input.relay_listening,
            "note": "listening only while the exe runs with --juno",
        },
        "fixes": fixes,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::fakes;
    use crate::privacy::AxNode;
    use crate::runner::FAKE_TARGET;

    fn button(title: &str, x: i64) -> AxNode {
        AxNode {
            role: "button".into(),
            title: Some(title.into()),
            enabled: true,
            owner: Some(FAKE_TARGET),
            rect: [x, 10, 60, 30],
            ..Default::default()
        }
    }

    fn input<'a>(app: Option<(&'a str, TargetBinding)>) -> DoctorInput<'a> {
        DoctorInput {
            client: "freefall-test/0.1",
            app,
            reads: 4,
            exe_dir: None,
            models_dir: None,
            relay_built: false,
            relay_listening: false,
            brain_exe_env: Some("C:\\brain.exe".into()),
        }
    }

    #[test]
    fn times_element_reads_and_presses_nothing() {
        let (mut b, h) = fakes::backends(Some(FAKE_TARGET));
        *h.tree.borrow_mut() = vec![button("Save", 10), button("Open", 100), button("Close", 200)];
        let r = doctor(&mut b, &input(Some(("FixtureApp", FAKE_TARGET))));
        assert_eq!(r["uia"]["reads"], 4);
        assert_eq!(r["uia"]["errors"], 0);
        assert_eq!(r["uia"]["elements"], 3);
        assert!(r["uia"]["first_ms"].is_number());
        assert_eq!(r["uia"]["warm_pass"], true);
        assert!(r["uia"].get("canvas").is_none());
        assert_eq!(h.ax_reads.borrow().len(), 4);
        assert!(h.posted.borrow().is_empty(), "doctor never sends input");
        assert!(h.acted.borrow().is_empty(), "doctor never presses a control");
        assert!(r["capture"]["grab_ms"].is_number());
        assert_eq!(r["brain"]["env"], true);
        // Models are missing in the test, so that is the one fix.
        assert_eq!(r["ok"], false);
        assert_eq!(r["fixes"].as_array().unwrap().len(), 1, "{r}");
    }

    #[test]
    fn a_failed_read_and_a_canvas_window_are_reported() {
        let (mut b, h) = fakes::backends(Some(FAKE_TARGET));
        *h.tree_error.borrow_mut() = Some("timed out".into());
        let r = doctor(&mut b, &input(Some(("Telegram", FAKE_TARGET))));
        assert_eq!(r["uia"]["errors"], 4);
        assert!(r["fixes"].to_string().contains("4 element read(s) of Telegram failed"));
        *h.tree_error.borrow_mut() = None;
        *h.tree.borrow_mut() = vec![button("Menu", 10)];
        let r = doctor(&mut b, &input(Some(("Game", FAKE_TARGET))));
        assert_eq!(r["uia"]["canvas"], true);
    }

    #[test]
    fn without_an_app_it_skips_element_reads_and_names_missing_parts() {
        let (mut b, h) = fakes::backends(None);
        let mut i = input(None);
        i.brain_exe_env = None;
        let r = doctor(&mut b, &i);
        assert!(r["uia"]["skipped"].is_string());
        assert!(h.ax_reads.borrow().is_empty());
        let fixes = r["fixes"].to_string();
        assert!(fixes.contains("No brain found"));
        assert!(fixes.contains("get-models.ps1") || fixes.contains("models folder"));
        assert_eq!(r["relay"]["listening"], false);
    }

    #[test]
    fn models_present_and_a_brain_set_make_it_ok() {
        let dir = std::env::temp_dir().join(format!("ff-doctor-{}", std::process::id()));
        std::fs::create_dir_all(dir.join(crate::paths::STT_MODEL)).unwrap();
        std::fs::create_dir_all(dir.join(crate::paths::KOKORO_MODEL)).unwrap();
        let (mut b, h) = fakes::backends(Some(FAKE_TARGET));
        *h.tree.borrow_mut() = vec![button("Save", 10), button("Open", 100), button("Close", 200)];
        let mut i = input(Some(("FixtureApp", FAKE_TARGET)));
        i.models_dir = Some(dir.clone());
        let r = doctor(&mut b, &i);
        assert_eq!(r["ok"], true, "{r}");
        assert_eq!(r["models"]["stt"], true);
        let _ = std::fs::remove_dir_all(&dir);
    }
}
