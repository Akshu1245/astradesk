//! Fake OS backends: a fixture frame, a scripted accessibility tree, an input
//! recorder. They run on any OS and never touch the real screen, pointer or
//! keyboard, so the whole client is testable on a Mac.

use std::cell::RefCell;
use std::collections::{HashMap, VecDeque};
use std::rc::Rc;

use crate::backend::{Accessibility, AxAction, Backends, Capture, Frame, Input};
use crate::plan::{Held, PlannedEvent};
use crate::privacy::{AxNode, CapturePlan, ProcessProbe, TargetBinding, WindowInfo};
use crate::protocol::{AxElement, DisplayInfo, Mode};

/// 1280x800 JPEG: white, a blue button-sized block in the middle.
pub const FIXTURE_JPEG: &[u8] = include_bytes!("../fixtures/frame.jpg");
pub const FIXTURE_SIZE: [u32; 2] = [1280, 800];

pub struct FakeCapture {
    pub display: DisplayInfo,
    pub windows: Vec<WindowInfo>,
    /// The owner the next frames report (Private mode). None = full screen.
    pub owner: Option<TargetBinding>,
    pub grabs: Rc<RefCell<u32>>,
    /// Scripted change tracking: when set, the capture tracks changes and
    /// each grab reports the next entry as `Frame.changed` (`Some([])` once
    /// the script runs out: an idle screen).
    pub changes: Rc<RefCell<Option<VecDeque<Vec<i64>>>>>,
    /// Patch 20: when set, `windows()` lists these instead (a window moved,
    /// another one came on top).
    pub windows_now: Rc<RefCell<Option<Vec<WindowInfo>>>>,
    /// Patch 20: `windows()` lists the topmost window first.
    pub front_first: Rc<RefCell<bool>>,
}

impl FakeCapture {
    pub fn new() -> Self {
        FakeCapture {
            display: DisplayInfo {
                id: 1,
                width_pt: 1280.0,
                height_pt: 800.0,
                scale: 1.0,
                origin: [0.0, 0.0],
            },
            windows: Vec::new(),
            owner: None,
            grabs: Rc::new(RefCell::new(0)),
            changes: Rc::new(RefCell::new(None)),
            windows_now: Rc::new(RefCell::new(None)),
            front_first: Rc::new(RefCell::new(false)),
        }
    }
}

impl Default for FakeCapture {
    fn default() -> Self {
        Self::new()
    }
}

impl Capture for FakeCapture {
    fn displays(&self) -> Vec<DisplayInfo> {
        vec![self.display.clone()]
    }
    fn display_bounds(&self, display: u32) -> Option<[f64; 4]> {
        (display == self.display.id).then_some([
            self.display.origin[0],
            self.display.origin[1],
            self.display.width_pt,
            self.display.height_pt,
        ])
    }
    fn windows(&self) -> Vec<WindowInfo> {
        self.windows_now.borrow().clone().unwrap_or_else(|| self.windows.clone())
    }
    fn windows_front_first(&self) -> bool {
        *self.front_first.borrow()
    }
    fn grab(&mut self, _display: u32, plan: &CapturePlan) -> Result<Frame, String> {
        *self.grabs.borrow_mut() += 1;
        // The fixture stands in for whatever the plan allows; Private-mode
        // frames report the owner the test set.
        let owner = if plan.keep.is_some() { self.owner } else { None };
        Ok(Frame {
            jpeg: FIXTURE_JPEG.to_vec(),
            width: FIXTURE_SIZE[0],
            height: FIXTURE_SIZE[1],
            owner,
            changed: self
                .changes
                .borrow_mut()
                .as_mut()
                .map(|q| q.pop_front().unwrap_or_default()),
        })
    }
    fn tracks_changes(&self) -> bool {
        self.changes.borrow().is_some()
    }
}

#[derive(Default)]
pub struct FakeAccessibility {
    pub tree: Rc<RefCell<Vec<AxNode>>>,
    pub acted: Rc<RefCell<Vec<(String, AxAction)>>>,
    pub reads: Rc<RefCell<Vec<TargetBinding>>>,
}

impl Accessibility for FakeAccessibility {
    fn tree(&mut self, target: TargetBinding, _region: [f64; 4], _frame: [u32; 2]) -> Result<Vec<AxNode>, String> {
        self.reads.borrow_mut().push(target);
        Ok(self.tree.borrow().clone())
    }
    fn act(&mut self, _target: TargetBinding, element: &AxElement, action: &AxAction) -> Result<&'static str, String> {
        let name = element.title.clone().or(element.label.clone()).unwrap_or_default();
        self.acted.borrow_mut().push((name, action.clone()));
        Ok(match action {
            AxAction::Press => "ax-press",
            AxAction::Focus => "ax-focus",
            AxAction::Insert(_) => "ax-insert",
        })
    }
}

/// Records what would be posted and what the agent would hold. `fail_after`
/// makes the next post stop after that many events, like a SendInput call
/// that Windows cuts short; the fake then releases, as a real backend must.
#[derive(Default)]
pub struct FakeInput {
    pub posted: Rc<RefCell<Vec<(Mode, PlannedEvent)>>>,
    pub held: Rc<RefCell<Held>>,
    /// Every release, with what it let go of.
    pub released: Rc<RefCell<Vec<Vec<String>>>>,
    pub fail_after: Rc<RefCell<Option<usize>>>,
}

impl Input for FakeInput {
    fn name(&self) -> &'static str {
        "fake"
    }
    fn post(
        &mut self,
        events: &[PlannedEvent],
        mode: Mode,
        target: Option<TargetBinding>,
    ) -> Result<&'static str, String> {
        assert!(
            !mode.posts_nothing(),
            "dry-run and guide must never reach an input backend"
        );
        let cut = self.fail_after.borrow_mut().take();
        for e in events.iter().take(cut.unwrap_or(usize::MAX)) {
            self.posted.borrow_mut().push((mode, e.clone()));
            self.held.borrow_mut().apply(e);
        }
        if cut.is_some_and(|n| n < events.len()) {
            self.release_all()?;
            return Err("input: blocked part way (fake)".into());
        }
        Ok(if mode == Mode::Background && target.is_some() {
            "pid-events"
        } else {
            "hid-events"
        })
    }
    fn held(&self) -> Vec<String> {
        self.held.borrow().names()
    }
    fn release_all(&mut self) -> Result<Vec<String>, String> {
        let ups = self.held.borrow().release_events();
        self.release_with(ups)
    }
    fn let_go(&mut self) -> Result<Vec<String>, String> {
        let ups = self.held.borrow().let_go_events();
        self.release_with(ups)
    }
}

impl FakeInput {
    fn release_with(&mut self, ups: Vec<PlannedEvent>) -> Result<Vec<String>, String> {
        let names = self.held.borrow().names();
        let mode = self.posted.borrow().last().map(|(m, _)| *m).unwrap_or(Mode::Drive);
        self.posted.borrow_mut().extend(ups.into_iter().map(|e| (mode, e)));
        self.held.borrow_mut().clear();
        self.released.borrow_mut().push(names.clone());
        Ok(names)
    }
}

/// A launcher and voice that only record: `open` resolves against a short
/// fake Start menu, `speak` keeps the text.
#[derive(Default, Clone)]
pub struct FakeDesktop {
    pub opened: Rc<RefCell<Vec<crate::desktop::Place>>>,
    pub spoken: Rc<RefCell<Vec<String>>>,
    pub stops: Rc<RefCell<u32>>,
}

impl FakeDesktop {
    pub fn start_menu() -> Vec<crate::desktop::AppEntry> {
        [
            ("Notepad", "notepad"),
            ("Google Chrome", "chrome"),
            ("Calculator", "calc"),
        ]
        .into_iter()
        .map(|(n, i)| crate::desktop::AppEntry {
            name: n.into(),
            id: i.into(),
        })
        .collect()
    }
}

impl crate::backend::Desktop for FakeDesktop {
    fn open(&mut self, name: &str) -> Result<&'static str, String> {
        let place = crate::desktop::resolve(name, &Self::start_menu())?;
        let via = match place {
            crate::desktop::Place::Settings(_) => "open-settings",
            crate::desktop::Place::Folder(_) => "open-folder",
            crate::desktop::Place::App(_) => "open-app",
        };
        self.opened.borrow_mut().push(place);
        Ok(via)
    }
    fn speak(&mut self, text: &str) -> Result<(), String> {
        self.spoken.borrow_mut().push(text.to_string());
        Ok(())
    }
    fn stop_speaking(&mut self) {
        *self.stops.borrow_mut() += 1;
    }
}

#[derive(Default, Clone)]
pub struct FakeProbe {
    pub alive: Rc<RefCell<HashMap<u32, u64>>>,
}

impl ProcessProbe for FakeProbe {
    fn start_time(&self, pid: u32) -> Option<u64> {
        self.alive.borrow().get(&pid).copied()
    }
}

/// Handles to inspect the fakes after they are boxed into `Backends`.
pub struct FakeHandles {
    pub grabs: Rc<RefCell<u32>>,
    pub changes: Rc<RefCell<Option<VecDeque<Vec<i64>>>>>,
    pub tree: Rc<RefCell<Vec<AxNode>>>,
    pub acted: Rc<RefCell<Vec<(String, AxAction)>>>,
    pub ax_reads: Rc<RefCell<Vec<TargetBinding>>>,
    pub posted: Rc<RefCell<Vec<(Mode, PlannedEvent)>>>,
    pub held: Rc<RefCell<Held>>,
    pub released: Rc<RefCell<Vec<Vec<String>>>>,
    pub fail_after: Rc<RefCell<Option<usize>>>,
    pub alive: Rc<RefCell<HashMap<u32, u64>>>,
    pub opened: Rc<RefCell<Vec<crate::desktop::Place>>>,
    pub spoken: Rc<RefCell<Vec<String>>>,
    pub speech_stops: Rc<RefCell<u32>>,
    pub windows_now: Rc<RefCell<Option<Vec<WindowInfo>>>>,
    pub front_first: Rc<RefCell<bool>>,
}

/// Fake backends. `target` makes the fake capture report frames from that
/// app instance and lists one window for it; it is also alive in the probe.
pub fn backends(target: Option<TargetBinding>) -> (Backends, FakeHandles) {
    let mut capture = FakeCapture::new();
    let probe = FakeProbe::default();
    if let Some(t) = target {
        capture.owner = Some(t);
        capture.windows.push(WindowInfo {
            owner: t,
            rect: [100.0, 100.0, 800.0, 500.0],
            on_screen: true,
        });
        probe.alive.borrow_mut().insert(t.pid, t.start_time);
    }
    let ax = FakeAccessibility::default();
    let input = FakeInput::default();
    let desktop = FakeDesktop::default();
    let handles = FakeHandles {
        grabs: capture.grabs.clone(),
        changes: capture.changes.clone(),
        tree: ax.tree.clone(),
        acted: ax.acted.clone(),
        ax_reads: ax.reads.clone(),
        posted: input.posted.clone(),
        held: input.held.clone(),
        released: input.released.clone(),
        fail_after: input.fail_after.clone(),
        alive: probe.alive.clone(),
        opened: desktop.opened.clone(),
        spoken: desktop.spoken.clone(),
        speech_stops: desktop.stops.clone(),
        windows_now: capture.windows_now.clone(),
        front_first: capture.front_first.clone(),
    };
    (
        Backends {
            capture: Box::new(capture),
            ax: Box::new(ax),
            input: Box::new(input),
            probe: Box::new(probe),
            desktop: Box::new(desktop),
        },
        handles,
    )
}

/// A microphone that hears 0.3 s of silence, 1 s of a loud tone (a
/// "request"), then silence: the fake runs' `--listen`.
pub struct FakeMic {
    samples: std::collections::VecDeque<i16>,
}

impl FakeMic {
    pub fn scripted(silence_ms: usize, speech_ms: usize) -> Self {
        let n = |ms: usize| crate::audio::RATE as usize * ms / 1000;
        let mut samples = std::collections::VecDeque::new();
        samples.extend(std::iter::repeat_n(0i16, n(silence_ms)));
        samples.extend((0..n(speech_ms)).map(|i| (9000.0 * (i as f64 * 0.11).sin()) as i16));
        FakeMic { samples }
    }
}

impl crate::audio::Mic for FakeMic {
    fn read(&mut self, _wait: std::time::Duration) -> Result<Vec<i16>, String> {
        // 20 ms per read; silence once the script ends.
        let step = crate::audio::STEP;
        let mut out: Vec<i16> = self.samples.drain(..step.min(self.samples.len())).collect();
        out.resize(step, 0);
        Ok(out)
    }
}

/// The fake runs' voice input: [`FakeMic`] and no Enter.
pub fn listener() -> crate::audio::Listener {
    crate::audio::Listener {
        mic: Box::new(FakeMic::scripted(300, 1000)),
        done: Box::new(|| false),
        detector: None,
        transcriber: None,
    }
}

/// A transcriber that "hears" `text` one word per `every` steps of speech,
/// for runs that test `--stt-local` without a model.
pub struct FakeTranscriber {
    words: Vec<String>,
    every: usize,
    steps: usize,
}

impl FakeTranscriber {
    pub fn new(text: &str, every: usize) -> Self {
        FakeTranscriber { words: text.split_whitespace().map(String::from).collect(), every, steps: 0 }
    }
    fn heard(&self) -> String {
        let n = (self.steps / self.every.max(1)).min(self.words.len());
        self.words[..n].join(" ")
    }
}

impl crate::audio::Transcriber for FakeTranscriber {
    fn feed(&mut self, step: &[i16]) -> Option<String> {
        if crate::audio::rms_dbfs(step) < -50.0 {
            return None; // silence: nothing new
        }
        let before = self.heard();
        self.steps += 1;
        let now = self.heard();
        (now != before).then_some(now)
    }
    fn finish(&mut self) -> String {
        self.words.join(" ")
    }
    fn first_words_at(&self) -> Option<f64> {
        Some(0.5)
    }
    fn real_time_factor(&self) -> f64 {
        0.05
    }
}
