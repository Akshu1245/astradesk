//! AstraDesk bar on Tauri 2: the AstraDesk pill and robot head as the only
//! window, with freefall-windows.exe doing the work underneath. One engine
//! run per request, started with --control-stdin; "stop" and "done" go to
//! its stdin. Ctrl+Space shows or hides the bar.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod engine;

use engine::{Line, Settings, Task};
use serde::Serialize;
use serde_json::{Value, json};
use std::io::{BufRead, BufReader, Read, Write};
use std::path::PathBuf;
use std::process::{ChildStdin, Command, Stdio};
use std::sync::{Arc, Mutex};
use tauri::{AppHandle, Emitter, LogicalSize, Manager, State};
use tauri_plugin_global_shortcut::{Code, Modifiers, Shortcut, ShortcutState};

struct Run {
    stdin: Option<ChildStdin>,
    listening: bool,
}

#[derive(Default)]
struct Desk {
    run: Arc<Mutex<Option<Run>>>,
    settings: Mutex<Settings>,
    /// Patch 20: the step the engine is waiting for the person to confirm.
    asking: Arc<Mutex<Option<String>>>,
}

#[derive(Clone, Serialize)]
struct Ui {
    name: &'static str,
    data: Value,
}

fn ui(app: &AppHandle, name: &'static str, data: Value) {
    let _ = app.emit("ui", Ui { name, data });
}

fn settings_file(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_config_dir().map_err(|e| e.to_string())?;
    Ok(dir.join("desk-settings.json"))
}

fn load_settings(app: &AppHandle) -> Settings {
    settings_file(app)
        .ok()
        .and_then(|p| std::fs::read_to_string(p).ok())
        .and_then(|s| serde_json::from_str::<Settings>(&s).ok())
        .unwrap_or_default()
        .checked()
}

fn engine() -> PathBuf {
    let own = std::env::current_exe().unwrap_or_default();
    engine::engine_path(std::env::var_os("FREEFALL_ENGINE").map(PathBuf::from), &own)
}

/// Start one engine run for a request. Its stdout says what happened; its
/// exit ends the run and frees the bar for the next request.
fn start(app: &AppHandle, desk: &Desk, task: Task) -> Result<(), String> {
    let mut slot = desk.run.lock().map_err(|_| "bar state is broken")?;
    if slot.is_some() {
        return Err("A task is already running".into());
    }
    let settings = desk.settings.lock().map_err(|_| "bar state is broken")?.clone();
    let mut cmd = Command::new(engine());
    cmd.args(engine::args(&settings, &task))
        // The engine never acts on the bar's own window.
        .args(["--own-pid".to_string(), std::process::id().to_string()])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }
    let mut child = cmd
        .spawn()
        .map_err(|e| format!("Could not start {}: {e}", engine::engine_name()))?;
    let listening = task == Task::Listen;
    *slot = Some(Run {
        stdin: child.stdin.take(),
        listening,
    });
    drop(slot);
    ui(app, "busy", json!(true));
    ui(app, "status", json!(if listening { "Listening…" } else { "Working…" }));

    let stdout = child.stdout.take();
    // stderr on its own thread, so neither pipe can fill and stall the engine.
    let stderr = child.stderr.take().map(|mut e| {
        std::thread::spawn(move || {
            let mut text = String::new();
            let _ = e.read_to_string(&mut text);
            text
        })
    });
    let run = desk.run.clone();
    let asking = desk.asking.clone();
    let app = app.clone();
    std::thread::spawn(move || {
        let mut said = Vec::new();
        let mut failed = None;
        if let Some(out) = stdout {
            for line in BufReader::new(out).lines().map_while(Result::ok) {
                match engine::read_line(&line) {
                    Line::Say(s) => said.push(s),
                    Line::Failed(f) => failed = failed.or(Some(f)),
                    Line::Confirm { id, what } => {
                        if let Ok(mut a) = asking.lock() {
                            *a = Some(id);
                        }
                        ui(&app, "safetyBlock", json!(format!("{what}. Confirm, or press Stop.")));
                    }
                    Line::Other => {}
                }
            }
        }
        let err = stderr.and_then(|t| t.join().ok()).unwrap_or_default();
        let ok = child.wait().map(|s| s.success()).unwrap_or(false);
        let error = err.lines().rev().find(|l| !l.trim().is_empty());
        if let Ok(mut slot) = run.lock() {
            *slot = None;
        }
        if let Ok(mut a) = asking.lock() {
            *a = None;
        }
        ui(&app, "busy", json!(false));
        ui(&app, "status", json!(engine::final_status(ok, &said, failed.as_deref(), error)));
    });
    Ok(())
}

fn tell_engine(desk: &Desk, word: &str) -> bool {
    let Ok(mut slot) = desk.run.lock() else { return false };
    let Some(run) = slot.as_mut() else { return false };
    let Some(stdin) = run.stdin.as_mut() else { return false };
    stdin.write_all(format!("{word}\n").as_bytes()).and_then(|_| stdin.flush()).is_ok()
}

#[tauri::command]
fn command(app: AppHandle, desk: State<'_, Desk>, text: String) -> Result<(), String> {
    let text = text.trim().to_string();
    if text.is_empty() {
        return Ok(());
    }
    start(&app, &desk, Task::Text(text)).inspect_err(|e| ui(&app, "status", json!(e)))
}

/// The head: first press starts listening, a second press ends it. Returns
/// null so bar.js does not open a microphone in the page; the engine has
/// its own.
#[tauri::command]
fn voice(app: AppHandle, desk: State<'_, Desk>) -> Result<Value, String> {
    let listening = desk
        .run
        .lock()
        .map(|r| r.as_ref().map(|r| r.listening))
        .unwrap_or(None);
    match listening {
        Some(true) => {
            tell_engine(&desk, "done");
        }
        Some(false) => {}
        None => {
            if let Err(e) = start(&app, &desk, Task::Listen) {
                ui(&app, "status", json!(e));
            }
        }
    }
    Ok(Value::Null)
}

/// Patch 20: the person's answer to the step the engine asked about. Only
/// this button reaches the engine's confirm; the brain cannot press it.
#[tauri::command]
fn confirm_step(desk: State<'_, Desk>, yes: bool) -> Result<(), String> {
    let id = desk.asking.lock().ok().and_then(|mut a| a.take());
    let Some(id) = id else {
        return Err("Nothing is waiting for a confirm".into());
    };
    let word = if yes { "confirm" } else { "deny" };
    if tell_engine(&desk, &format!("{word} {id}")) {
        Ok(())
    } else {
        Err("The engine is not running".into())
    }
}

#[tauri::command]
fn stop(desk: State<'_, Desk>) {
    tell_engine(&desk, "stop");
}

#[tauri::command]
fn hide(app: AppHandle) {
    if let Some(w) = app.get_webview_window("bar") {
        let _ = w.hide();
    }
}

#[tauri::command]
fn resize(app: AppHandle, height: f64) {
    if let Some(w) = app.get_webview_window("bar") {
        let _ = w.set_size(LogicalSize::new(560.0, height.clamp(80.0, 640.0)));
    }
}

#[tauri::command]
fn get_settings(desk: State<'_, Desk>) -> Result<Settings, String> {
    Ok(desk.settings.lock().map_err(|_| "bar state is broken")?.clone())
}

#[tauri::command]
fn save_settings(app: AppHandle, desk: State<'_, Desk>, settings: Settings) -> Result<Settings, String> {
    let s = settings.checked();
    let path = settings_file(&app)?;
    if let Some(dir) = path.parent() {
        std::fs::create_dir_all(dir).map_err(|e| format!("Could not save settings: {e}"))?;
    }
    let text = serde_json::to_string_pretty(&s).map_err(|e| e.to_string())?;
    std::fs::write(&path, text).map_err(|e| format!("Could not save settings: {e}"))?;
    *desk.settings.lock().map_err(|_| "bar state is broken")? = s.clone();
    Ok(s)
}

#[tauri::command]
fn self_check(desk: State<'_, Desk>) -> Vec<Value> {
    let path = engine();
    let s = desk.settings.lock().map(|s| s.clone()).unwrap_or_default();
    vec![
        json!({"name": "Engine", "ok": path.is_file(), "detail": path.display().to_string()}),
        json!({"name": "Mode", "ok": true, "detail": if s.mode == "drive" { "drive: clicks for real (needs one-time consent)" } else { "dry run: nothing is clicked" }}),
        json!({"name": "Brain", "ok": true, "detail": if s.brain == "local" { "local brain on this laptop" } else { "Juno through the local relay" }}),
    ]
}

fn toggle(app: &AppHandle) {
    let Some(w) = app.get_webview_window("bar") else { return };
    if w.is_visible().unwrap_or(false) && w.is_focused().unwrap_or(false) {
        let _ = w.hide();
    } else {
        let _ = w.show();
        let _ = w.set_focus();
        ui(app, "focus", Value::Null);
    }
}

fn main() {
    let shortcut = Shortcut::new(Some(Modifiers::CONTROL), Code::Space);
    tauri::Builder::default()
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(move |app, sc, event| {
                    if *sc == shortcut && event.state() == ShortcutState::Pressed {
                        toggle(app);
                    }
                })
                .build(),
        )
        .manage(Desk::default())
        .setup(move |app| {
            let handle = app.handle().clone();
            *app.state::<Desk>().settings.lock().map_err(|_| "bar state is broken")? = load_settings(&handle);
            use tauri_plugin_global_shortcut::GlobalShortcutExt;
            if let Err(e) = app.global_shortcut().register(shortcut) {
                eprintln!("Ctrl+Space is taken by another app: {e}");
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            command,
            voice,
            confirm_step,
            stop,
            hide,
            resize,
            get_settings,
            save_settings,
            self_check
        ])
        .run(tauri::generate_context!())
        .expect("AstraDesk bar failed to start");
}
