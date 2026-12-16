//! `open "name"` and spoken replies on Windows.
//!
//! What a name opens is decided in `freefall_client_core::desktop`, tested on
//! any OS: a fixed `ms-settings:` page, a fixed `shell:` folder, or an app the
//! Start menu lists (`shell:AppsFolder`). Nothing from the brain is handed to
//! ShellExecute as a path, URL or command line.
//!
//! Each launch runs on its own short-lived single-threaded COM apartment, as
//! the shell asks; speech runs on one long-lived thread that owns the SAPI
//! voice, so `speak` never blocks the session.

use std::sync::mpsc;
use std::thread;
use std::time::Duration;

use freefall_client_core::backend::Desktop;
use freefall_client_core::desktop::{self, AppEntry, Place};
use windows::Win32::Media::Speech::{ISpVoice, SPF_ASYNC, SPF_IS_NOT_XML, SPF_PURGEBEFORESPEAK, SpVoice};
use windows::Win32::System::Com::{
    CLSCTX_ALL, COINIT_APARTMENTTHREADED, COINIT_DISABLE_OLE1DDE, COINIT_MULTITHREADED, CoCreateInstance,
    CoInitializeEx, CoTaskMemFree, CoUninitialize, IBindCtx,
};
use windows::Win32::UI::Shell::{
    BHID_EnumItems, FOLDERID_AppsFolder, IEnumShellItems, IShellItem, KF_FLAG_DEFAULT, SHGetKnownFolderItem, SIGDN,
    SIGDN_NORMALDISPLAY, SIGDN_PARENTRELATIVEPARSING, ShellExecuteW,
};
use windows::Win32::UI::WindowsAndMessaging::SW_SHOWNORMAL;
use windows::core::{HSTRING, PCWSTR, w};

/// At most this many Start menu entries are read.
const MAX_APPS: usize = 5000;
/// On exit, a reply still being spoken gets this long to finish.
const FINISH_MS: u32 = 8000;

enum Voice {
    Say(String),
    Stop,
    Finish(mpsc::Sender<()>),
}

#[derive(Default)]
pub struct WinDesktop {
    /// The Start menu list, read on the first `open` and once more when a
    /// name is not found (an app installed since).
    apps: Option<Vec<AppEntry>>,
    voice: Option<mpsc::Sender<Voice>>,
}

impl WinDesktop {
    /// Replies spoken with Kokoro from `dir` (patch 9) instead of SAPI. The
    /// model loads now, so a bad folder fails before the session starts.
    #[cfg(feature = "local-voice")]
    pub fn with_kokoro(dir: &str) -> Result<Self, String> {
        Ok(WinDesktop { apps: None, voice: Some(start_kokoro(std::path::PathBuf::from(dir))?) })
    }

    #[cfg(not(feature = "local-voice"))]
    pub fn with_kokoro(_: &str) -> Result<Self, String> {
        Err("this build has no on-device voice; build it with --features local-voice".into())
    }

    fn launch(&mut self, place: &Place) -> Result<&'static str, String> {
        let (target, via) = match place {
            Place::Settings(page) => (format!("ms-settings:{page}"), "open-settings"),
            Place::Folder(folder) => (format!("shell:{folder}"), "open-folder"),
            Place::App(app) => {
                if app.id.chars().any(char::is_control) {
                    return Err("open_not_found: that Start menu entry has no usable id".into());
                }
                (format!("shell:AppsFolder\\{}", app.id), "open-app")
            }
        };
        on_sta(move || shell_open(&target))?;
        Ok(via)
    }
}

impl Desktop for WinDesktop {
    fn open(&mut self, name: &str) -> Result<&'static str, String> {
        // Settings pages and folders need no Start menu list.
        if let Ok(place @ (Place::Settings(_) | Place::Folder(_))) = desktop::resolve(name, &[]) {
            return self.launch(&place);
        }
        let fresh = self.apps.is_none();
        if fresh {
            self.apps = Some(on_sta(start_menu)?);
        }
        let mut found = desktop::resolve(name, self.apps.as_deref().unwrap_or_default());
        if !fresh && matches!(&found, Err(e) if e.contains("no app")) {
            self.apps = Some(on_sta(start_menu)?);
            found = desktop::resolve(name, self.apps.as_deref().unwrap_or_default());
        }
        self.launch(&found?)
    }

    fn speak(&mut self, text: &str) -> Result<(), String> {
        if self.voice.is_none() {
            self.voice = Some(start_voice()?);
        }
        let tx = self.voice.as_ref().expect("voice started above");
        if tx.send(Voice::Say(text.to_string())).is_err() {
            self.voice = None;
            return Err("the Windows voice stopped".into());
        }
        Ok(())
    }

    fn stop_speaking(&mut self) {
        if let Some(tx) = &self.voice {
            let _ = tx.send(Voice::Stop);
        }
    }
}

impl Drop for WinDesktop {
    /// Let the last reply finish (bounded) instead of cutting it off on exit.
    fn drop(&mut self) {
        if let Some(tx) = self.voice.take() {
            let (done_tx, done_rx) = mpsc::channel();
            if tx.send(Voice::Finish(done_tx)).is_ok() {
                let _ = done_rx.recv_timeout(Duration::from_millis(u64::from(FINISH_MS) + 500));
            }
        }
    }
}

/// Run `f` on a new thread in a single-threaded apartment (ShellExecute and
/// the shell's folder objects expect one; the session thread is MTA).
fn on_sta<T: Send + 'static>(f: impl FnOnce() -> Result<T, String> + Send + 'static) -> Result<T, String> {
    thread::spawn(move || {
        // SAFETY: this thread's own apartment, set up before any COM call on
        // it and torn down after the last one.
        unsafe {
            let hr = CoInitializeEx(None, COINIT_APARTMENTTHREADED | COINIT_DISABLE_OLE1DDE);
            if hr.is_err() {
                return Err(format!("COM: {}", windows::core::Error::from(hr)));
            }
            let r = f();
            CoUninitialize();
            r
        }
    })
    .join()
    .map_err(|_| "the launcher thread panicked".to_string())?
}

fn shell_open(target: &str) -> Result<(), String> {
    let file = HSTRING::from(target);
    // SAFETY: every pointer is a live, NUL-terminated wide string or null.
    let h = unsafe { ShellExecuteW(None, w!("open"), &file, PCWSTR::null(), PCWSTR::null(), SW_SHOWNORMAL) };
    // ShellExecute reports success as a value above 32.
    let code = h.0 as isize;
    if code > 32 {
        Ok(())
    } else {
        Err(format!("open_failed: Windows could not open {target} (code {code})"))
    }
}

/// The apps the Start menu lists: display name and AppUserModelID (or the
/// known-folder path a desktop app is listed under), as `shell:AppsFolder`
/// shows them. Runs on an STA thread.
fn start_menu() -> Result<Vec<AppEntry>, String> {
    // SAFETY: COM calls on this thread's apartment; every returned string is
    // copied and freed in `display_name`.
    unsafe {
        let folder: IShellItem = SHGetKnownFolderItem(&FOLDERID_AppsFolder, KF_FLAG_DEFAULT, None)
            .map_err(|e| format!("Start menu: {e}"))?;
        let items: IEnumShellItems = folder
            .BindToHandler(None::<&IBindCtx>, &BHID_EnumItems)
            .map_err(|e| format!("Start menu: {e}"))?;
        let mut apps = Vec::new();
        while apps.len() < MAX_APPS {
            let mut one: [Option<IShellItem>; 1] = [None];
            let mut fetched = 0u32;
            if items.Next(&mut one, Some(&mut fetched)).is_err() || fetched == 0 {
                break;
            }
            let Some(item) = one[0].take() else { break };
            let name = display_name(&item, SIGDN_NORMALDISPLAY);
            let id = display_name(&item, SIGDN_PARENTRELATIVEPARSING);
            if let (Some(name), Some(id)) = (name, id) {
                apps.push(AppEntry { name, id });
            }
        }
        Ok(apps)
    }
}

/// # Safety
/// Call on a thread with COM initialized.
unsafe fn display_name(item: &IShellItem, kind: SIGDN) -> Option<String> {
    // SAFETY: the caller's apartment; the string is freed once, after copying.
    unsafe {
        let p = item.GetDisplayName(kind).ok()?;
        let s = p.to_string().ok();
        CoTaskMemFree(Some(p.0 as *const _));
        s.filter(|s| !s.trim().is_empty())
    }
}

/// Start the thread that speaks with Kokoro and plays the result with
/// PlaySound from memory. A new reply or Stop cuts off the one playing.
#[cfg(feature = "local-voice")]
fn start_kokoro(dir: std::path::PathBuf) -> Result<mpsc::Sender<Voice>, String> {
    use std::time::Instant;

    use freefall_client_core::local_tts::{LocalTts, wav};
    use windows::Win32::Media::Audio::{PlaySoundW, SND_ASYNC, SND_FLAGS, SND_MEMORY, SND_NODEFAULT};

    /// The WAV playing and when it ends. PlaySound reads the buffer while it
    /// plays, so it is dropped only after playback is stopped.
    struct Playing {
        _wav: Vec<u8>,
        end: Instant,
    }

    fn stop(playing: &mut Option<Playing>) {
        if playing.take().is_some() {
            // SAFETY: a null sound stops whatever this process is playing.
            unsafe {
                let _ = PlaySoundW(PCWSTR::null(), None, SND_FLAGS(0));
            }
        }
    }

    let (tx, rx) = mpsc::channel::<Voice>();
    let (ready_tx, ready_rx) = mpsc::channel::<Result<(), String>>();
    thread::spawn(move || {
        let tts = match LocalTts::open(&dir) {
            Ok(t) => t,
            Err(e) => {
                let _ = ready_tx.send(Err(e));
                return;
            }
        };
        let _ = ready_tx.send(Ok(()));
        let mut playing: Option<Playing> = None;
        for msg in rx {
            match msg {
                Voice::Say(text) => {
                    let asked = Instant::now();
                    match tts.speak(&text) {
                        Ok(out) => {
                            stop(&mut playing);
                            let buf = wav(&out.pcm, out.rate);
                            // SAFETY: `buf` is a whole WAV file that stays alive
                            // in `playing` until playback is stopped.
                            let ok = unsafe {
                                PlaySoundW(PCWSTR(buf.as_ptr().cast()), None, SND_MEMORY | SND_ASYNC | SND_NODEFAULT)
                            };
                            eprintln!(
                                "kokoro: first audio {} ms after the reply came, {:.1} s of speech{}",
                                asked.elapsed().as_millis(),
                                out.seconds(),
                                if ok.as_bool() { "" } else { " (Windows did not play it)" }
                            );
                            let end = Instant::now() + Duration::from_secs_f64(out.seconds());
                            playing = Some(Playing { _wav: buf, end });
                        }
                        Err(e) => eprintln!("kokoro: {e}"),
                    }
                }
                Voice::Stop => stop(&mut playing),
                Voice::Finish(done) => {
                    if let Some(p) = &playing {
                        let left = p.end.saturating_duration_since(Instant::now());
                        thread::sleep(left.min(Duration::from_millis(u64::from(FINISH_MS))));
                    }
                    stop(&mut playing);
                    let _ = done.send(());
                    break;
                }
            }
        }
        stop(&mut playing);
    });
    // Loading Kokoro takes a few seconds on a laptop CPU.
    ready_rx
        .recv_timeout(Duration::from_secs(60))
        .map_err(|_| "Kokoro did not load within a minute".to_string())??;
    Ok(tx)
}

/// Start the thread that owns the SAPI voice (the voice set in Windows
/// Settings, at its speed). Fails if Windows has no voice.
fn start_voice() -> Result<mpsc::Sender<Voice>, String> {
    let (tx, rx) = mpsc::channel::<Voice>();
    let (ready_tx, ready_rx) = mpsc::channel::<Result<(), String>>();
    thread::spawn(move || {
        // SAFETY: this thread's own apartment and voice object; SAPI speaks
        // asynchronously on its own threads, so no message loop is needed.
        unsafe {
            if CoInitializeEx(None, COINIT_MULTITHREADED).is_err() {
                let _ = ready_tx.send(Err("COM for the voice".into()));
                return;
            }
            let voice: ISpVoice = match CoCreateInstance(&SpVoice, None, CLSCTX_ALL) {
                Ok(v) => v,
                Err(e) => {
                    let _ = ready_tx.send(Err(format!("no Windows voice: {e}")));
                    CoUninitialize();
                    return;
                }
            };
            let _ = ready_tx.send(Ok(()));
            let say = (SPF_ASYNC.0 | SPF_PURGEBEFORESPEAK.0 | SPF_IS_NOT_XML.0) as u32;
            let purge = (SPF_ASYNC.0 | SPF_PURGEBEFORESPEAK.0) as u32;
            for msg in rx {
                match msg {
                    Voice::Say(text) => {
                        let _ = voice.Speak(&HSTRING::from(text), say, None);
                    }
                    // A null text with purge set drops what is queued or speaking.
                    Voice::Stop => {
                        let _ = voice.Speak(PCWSTR::null(), purge, None);
                    }
                    Voice::Finish(done) => {
                        let _ = voice.WaitUntilDone(FINISH_MS);
                        let _ = done.send(());
                        break;
                    }
                }
            }
            drop(voice);
            CoUninitialize();
        }
    });
    ready_rx
        .recv_timeout(Duration::from_secs(5))
        .map_err(|_| "the Windows voice did not start".to_string())??;
    Ok(tx)
}
