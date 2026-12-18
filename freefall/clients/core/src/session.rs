//! One client session with the brain: send frames and element tables, run the
//! brain's commands through the mode gate, answer confirmations and queries.
//!
//! Defaults are the safe ones: dry-run mode (plan, post nothing), full-screen
//! capture unless the user picks Private mode, confirmations denied by a
//! client without UI, Esc twice stops everything.

use std::collections::VecDeque;
use std::time::{Duration, Instant};

use serde::Serialize;
use serde_json::{Value, json};

use crate::backend::{AxAction, Backends};
use crate::lines::{self, Line};
use crate::media::{self, MediaKind};
use crate::plan::{self, Mapping};
use crate::privacy::{self, CaptureScope, FrameGuard, TargetBinding};
use crate::protocol::*;
use crate::safety::{self, ConfirmPolicy, Decision, InputArbiter, UserEvent};
use crate::transport::{Incoming, Transport};

#[derive(Debug, Clone)]
pub struct ClientConfig {
    /// `client` in session.create, e.g. "freefall-windows/0.1".
    pub client_name: String,
    pub mode: Mode,
    pub scope: CaptureScope,
    pub drive_consent: bool,
    pub confirm: ConfirmPolicy,
    /// `platform` in session.create (macos, windows, linux): the brain plans
    /// ctrl shortcuts on Windows and Linux. From the client name by default.
    pub platform: Option<String>,
    /// Speak the brain's `say` replies aloud (`--quiet` turns it off).
    pub speak: bool,
}

impl ClientConfig {
    pub fn new(client_name: &str) -> Self {
        ClientConfig {
            client_name: client_name.to_string(),
            mode: Mode::DryRun,
            scope: CaptureScope::FullScreen { display: 1 },
            drive_consent: false,
            confirm: ConfirmPolicy::Deny,
            platform: platform_of(client_name).map(str::to_string),
            speak: true,
        }
    }
}

/// One spoken turn in a reflex session, on the session clock (seconds).
#[derive(Debug, Clone, Copy, PartialEq, Default)]
pub struct ReflexTurn {
    /// The brain said the user stopped talking.
    pub speech_end: f64,
    /// The first command batch of the turn arrived.
    pub first_command: Option<f64>,
    /// The first result of the turn went back to the brain.
    pub first_result: Option<f64>,
}

/// What the reflex (live) session did, kept on the laptop only.
#[derive(Debug, Clone, Default)]
pub struct ReflexTrace {
    /// None until the brain answers `live.start`.
    pub on: Option<bool>,
    pub provider: String,
    pub error: Option<String>,
    pub heard: Vec<String>,
    pub replies: Vec<String>,
    pub turns: Vec<ReflexTurn>,
    /// Agent voice bytes the brain sent; patch 8 speaks the text instead.
    pub voice_bytes: usize,
    pub interruptions: u32,
    /// Session clock of the last speech, command or reply: the idle timer.
    pub last_activity: f64,
}

/// Drains the user's input since the last call (the OS monitor).
pub type UserMonitor = Box<dyn FnMut() -> Vec<UserEvent>>;

const KEEP_FRAMES: usize = 16;
const KEEP_TABLES: usize = 8;

/// With a change-tracking capture backend, an unchanged screen is still sent
/// this often (seconds), like the macOS client's heartbeat.
pub const HEARTBEAT_S: f64 = 1.0;
/// Patch 22 (idea from DeskDive's fast-capture path): a window whose element
/// read keeps returning fewer than this many usable controls is a canvas
/// (game, video, remote desktop, a Qt app with no UIA). Walking its tree on
/// every frame costs time and gives the brain nothing.
pub const CANVAS_MIN: usize = 3;
/// Reads in a row under CANVAS_MIN before the walks back off.
pub const CANVAS_READS: u32 = 2;
/// How long to skip walks on a canvas window before trying again.
pub const CANVAS_BACKOFF_S: f64 = 5.0;

pub struct Client<T: Transport> {
    pub cfg: ClientConfig,
    t: T,
    b: Backends,
    started: Instant,
    ids: u64,
    pub session: Option<String>,
    seq: u32,
    frames: VecDeque<(u32, Mapping)>,
    guard: FrameGuard,
    tables: VecDeque<(String, Vec<AxElement>)>,
    last_table: Option<(Vec<AxElement>, [u32; 2])>,
    table_serial: u32,
    /// When the last frame was sent (session clock), for the heartbeat.
    last_frame_at: Option<f64>,
    /// Accessibility reads skipped on idle frames (patch 12).
    ax_reads_skipped: u64,
    /// Patch 22: element reads in a row that found a canvas window.
    canvas_reads: u32,
    /// Patch 22: walks are skipped until this time (session clock).
    canvas_until: Option<f64>,
    /// Patch 22: back-off length, CANVAS_BACKOFF_S unless a test sets it.
    canvas_backoff_s: f64,
    /// Patch 22: walks skipped because the window is a canvas.
    ax_reads_canvas_skipped: u64,
    /// Patch 22: element reads that failed or timed out; each one sent an
    /// empty table instead of stopping the run.
    ax_read_errors: u64,
    /// Each element read: (elements kept, wall ms), for the run summary.
    ax_reads: Vec<(usize, f64)>,
    arbiter: InputArbiter,
    /// Commands not finished yet, the running one first.
    queue: VecDeque<WireCommand>,
    /// When the `wait` at the front of the queue is over.
    wake: Option<Instant>,
    /// Results not sent yet.
    finished: Vec<CommandResult>,
    stopped: bool,
    /// The OS user-input monitor (low-level hooks on Windows), polled between
    /// brain messages and before every command, so takeover and Esc twice
    /// fire while a batch runs.
    monitor: Option<UserMonitor>,
    /// Local-only notes (never sent to the brain or a model).
    pub log: Vec<String>,
    pub said: Vec<String>,
    pub labels: Vec<String>,
    pub results: Vec<CommandResult>,
    pub reflex: ReflexTrace,
    mic_seq: u32,
}

impl<T: Transport> Client<T> {
    pub fn new(cfg: ClientConfig, t: T, b: Backends) -> Self {
        let guard = FrameGuard::new(&cfg.scope);
        Client {
            cfg,
            t,
            b,
            started: Instant::now(),
            ids: 0,
            session: None,
            seq: 0,
            frames: VecDeque::new(),
            guard,
            tables: VecDeque::new(),
            last_table: None,
            table_serial: 0,
            last_frame_at: None,
            ax_reads_skipped: 0,
            canvas_reads: 0,
            canvas_until: None,
            canvas_backoff_s: CANVAS_BACKOFF_S,
            ax_reads_canvas_skipped: 0,
            ax_read_errors: 0,
            ax_reads: Vec::new(),
            arbiter: InputArbiter::new(),
            queue: VecDeque::new(),
            wake: None,
            finished: Vec::new(),
            stopped: false,
            monitor: None,
            log: Vec::new(),
            said: Vec::new(),
            labels: Vec::new(),
            results: Vec::new(),
            reflex: ReflexTrace::default(),
            mic_seq: 0,
        }
    }

    pub fn now(&self) -> f64 {
        self.started.elapsed().as_secs_f64()
    }

    pub fn stopped(&self) -> bool {
        self.stopped
    }

    fn send(&mut self, kind: &str, data: &impl Serialize) -> Result<(), String> {
        self.ids += 1;
        let text = encode(kind, self.session.as_deref(), self.now(), self.ids, data);
        self.t.send_text(text)
    }

    fn binding(&self) -> Option<TargetBinding> {
        self.cfg.scope.binding()
    }

    /// Send `session.create` and wait for `session.created`.
    pub fn start(&mut self, timeout: Duration) -> Result<SessionCreated, String> {
        let mut modes = vec![Mode::DryRun];
        if self.cfg.mode != Mode::DryRun {
            modes.push(self.cfg.mode);
        }
        let target_app = match &self.cfg.scope {
            CaptureScope::Private { name, .. } => Some(name.clone()),
            CaptureScope::FullScreen { .. } => None,
        };
        let mut capabilities = vec![CAPABILITIES[0].to_string()];
        if target_app.is_some() {
            capabilities.push(CAPABILITIES[1].to_string()); // element tables need a bound target
        }
        // The brain uses the first display until the frame metadata arrives.
        let mut displays = self.b.capture.displays();
        if self.cfg.platform.as_deref() == Some("windows")
            && let CaptureScope::Private { display, .. } = self.cfg.scope
            && let Some(index) = displays.iter().position(|d| d.id == display)
        {
            displays[..=index].rotate_right(1);
        }
        let create = SessionCreate {
            client: self.cfg.client_name.clone(),
            displays,
            modes,
            mode: self.cfg.mode,
            input_backend: if self.cfg.mode.posts_nothing() {
                "dry-run".into()
            } else {
                self.b.input.name().into()
            },
            target_app,
            capabilities,
            drive_consent: (self.cfg.mode == Mode::Drive).then_some(self.cfg.drive_consent),
            platform: self.cfg.platform.clone(),
        };
        self.send(ev::SESSION_CREATE, &create)?;
        let deadline = Instant::now() + timeout;
        while Instant::now() < deadline {
            if let Some(BrainEvent::SessionCreated(c)) = self.pump(deadline - Instant::now())? {
                return Ok(c);
            }
        }
        Err("no session.created from the brain".into())
    }

    /// Speak a short line from this machine at once (patch 11's ack), unless
    /// the user asked for quiet or stopped the run. Never sent to the brain.
    pub fn speak_now(&mut self, text: &str) {
        if self.cfg.speak
            && !self.stopped
            && let Err(e) = self.b.desktop.speak(text)
        {
            self.log.push(format!("speak failed: {e}"));
        }
    }

    pub fn send_text(&mut self, text: &str) -> Result<(), String> {
        self.send(ev::INPUT_TEXT_APPEND, &json!({ "text": text }))
    }

    /// One spoken request: the utterance as 40 ms `AudioIn` frames (24 kHz
    /// mono PCM16), then `input.audio.end`. The brain transcribes it and
    /// starts the task. Audio frames number on their own (the brain ignores
    /// their seq), so screen frame numbers stay continuous.
    pub fn send_audio(&mut self, pcm: &[i16]) -> Result<(), String> {
        for (i, payload) in crate::audio::frames(pcm).iter().enumerate() {
            let frame = media::encode(MediaKind::AudioIn, self.now(), i as u32 + 1, payload);
            self.t.send_binary(frame)?;
        }
        self.send(ev::INPUT_AUDIO_END, &json!({}))
    }

    /// Ask the brain for its realtime (reflex) session. The brain keeps the
    /// model connection and its key; this client only streams the microphone
    /// and frames to the brain on this machine. `speak: false`: the agent's
    /// own audio is not forwarded, its words are spoken here instead.
    pub fn live_start(&mut self, provider: Option<&str>) -> Result<(), String> {
        let mut data = json!({ "speak": false });
        if let Some(p) = provider {
            data["provider"] = json!(p);
        }
        self.reflex.last_activity = self.now();
        self.send(ev::LIVE_START, &data)
    }

    pub fn live_stop(&mut self) -> Result<(), String> {
        self.send(ev::LIVE_STOP, &json!({}))
    }

    /// Stream microphone samples to the live session as 40 ms `AudioIn` frames.
    pub fn send_mic(&mut self, pcm: &[i16]) -> Result<(), String> {
        for payload in crate::audio::frames(pcm) {
            self.mic_seq = self.mic_seq.wrapping_add(1);
            let frame = media::encode(MediaKind::AudioIn, self.now(), self.mic_seq, &payload);
            self.t.send_binary(frame)?;
        }
        Ok(())
    }

    fn on_live(&mut self, event: &BrainEvent) {
        let now = self.now();
        let r = &mut self.reflex;
        match event {
            BrainEvent::LiveState(s) => {
                r.on = Some(s.on);
                r.provider = s.provider.clone();
                r.error = s.error.clone();
            }
            BrainEvent::LiveActivity(a) => {
                r.last_activity = now;
                if a.interrupted {
                    r.interruptions += 1;
                    self.b.desktop.stop_speaking();
                } else if a.who == "user" && a.active {
                    // The user talks over the agent: stop its voice at once.
                    self.b.desktop.stop_speaking();
                } else if a.who == "user" && !a.active {
                    r.turns.push(ReflexTurn {
                        speech_end: now,
                        ..ReflexTurn::default()
                    });
                }
            }
            BrainEvent::LiveTranscript(t) if t.is_final => {
                r.last_activity = now;
                let text = t.text.trim().to_string();
                if text.is_empty() {
                    return;
                }
                if t.role == "user" {
                    r.heard.push(text);
                } else {
                    r.replies.push(text.clone());
                    let speakable = crate::desktop::speakable(&text);
                    let already = self.said.last().is_some_and(|s| s.trim() == text);
                    if self.cfg.speak
                        && !self.stopped
                        && !already
                        && !speakable.is_empty()
                        && let Err(e) = self.b.desktop.speak(&speakable)
                    {
                        self.log.push(format!("speak failed: {e}"));
                    }
                }
            }
            _ => {}
        }
    }

    /// How often the runner should call `capture_once`: four times a second
    /// when the capture backend tracks changes (an idle look costs almost
    /// nothing and only changed frames are sent), else once a second.
    pub fn frame_interval(&self) -> Duration {
        if self.b.capture.tracks_changes() {
            Duration::from_millis(250)
        } else {
            Duration::from_secs(1)
        }
    }

    /// Capture and send one frame if the scope allows it, then the target's
    /// element table (Private mode). Returns whether a frame was sent.
    pub fn capture_once(&mut self) -> Result<bool, String> {
        if self.stopped || self.guard.tripped().is_some() {
            return Ok(false);
        }
        let display = self.cfg.scope.display();
        let bounds = self.b.capture.display_bounds(display).ok_or("unknown display")?;
        let windows = self.b.capture.windows();
        let plan = match privacy::plan_capture(&self.cfg.scope, bounds, &windows) {
            Ok(p) => p,
            Err(why) => {
                self.log.push(format!("no frame: {why:?}"));
                return Ok(false);
            }
        };
        // Commands run in this same loop, so every input acknowledged so far
        // was posted before this instant and none during the grab.
        let captured = self.now();
        let frame = self.b.capture.grab(display, &plan)?;
        if !self.guard.allow(frame.owner, self.b.probe.as_ref()) {
            self.log
                .push(format!("capture stopped: {}", self.guard.tripped().unwrap_or("guard")));
            return Ok(false);
        }
        // A backend that tracks changes reports an idle screen as `Some([])`:
        // that frame goes out only as the heartbeat, at most once a second.
        let idle = frame.changed.as_ref().is_some_and(|r| r.is_empty());
        if idle && self.last_frame_at.is_some_and(|t| self.now() - t < HEARTBEAT_S) {
            return Ok(false);
        }
        self.last_frame_at = Some(self.now());
        self.seq += 1;
        let seq = self.seq;
        let size = [frame.width, frame.height];
        self.t
            .send_binary(media::encode(MediaKind::ScreenFrame, self.now(), seq, &frame.jpeg))?;
        let private = plan.keep.is_some();
        let meta = FrameMeta {
            seq,
            width: frame.width,
            height: frame.height,
            display,
            scale: frame.width as f64 / plan.region[2],
            changed_rect: frame.changed.clone(),
            region: private.then_some(plan.region),
            windows: plan.windows,
            captured: Some(captured),
        };
        self.send(ev::FRAME_META, &meta)?;
        self.frames.push_back((
            seq,
            Mapping {
                region: plan.region,
                frame: size,
            },
        ));
        while self.frames.len() > KEEP_FRAMES {
            self.frames.pop_front();
        }
        if let Some(target) = self.binding() {
            // Patch 12: an idle frame (the heartbeat) shows the same pixels,
            // so the last element table still holds: no new tree walk.
            let canvas = self.canvas_until.is_some_and(|t| self.now() < t);
            if idle && self.resend_unchanged_table(seq, size)? {
                self.ax_reads_skipped += 1;
            } else if canvas && self.resend_unchanged_table(seq, size)? {
                // Patch 22: a canvas window had no usable controls a moment
                // ago; its pixels change but its control list does not.
                self.ax_reads_canvas_skipped += 1;
            } else {
                self.send_table(target, seq, plan.region, size)?;
            }
        }
        Ok(true)
    }

    /// Every element read this run: (elements kept, wall ms).
    pub fn ax_reads(&self) -> &[(usize, f64)] {
        &self.ax_reads
    }

    /// Accessibility reads skipped because the screen had not changed.
    pub fn ax_reads_skipped(&self) -> u64 {
        self.ax_reads_skipped
    }

    /// Accessibility reads skipped because the window is a canvas (patch 22).
    pub fn ax_reads_canvas_skipped(&self) -> u64 {
        self.ax_reads_canvas_skipped
    }

    /// Shorten the canvas back-off (tests).
    #[doc(hidden)]
    pub fn set_canvas_backoff_s(&mut self, s: f64) {
        self.canvas_backoff_s = s;
    }

    /// Accessibility reads that failed and sent an empty table (patch 22).
    pub fn ax_read_errors(&self) -> u64 {
        self.ax_read_errors
    }

    /// Count the controls a brain could use, and back off the walks after
    /// CANVAS_READS reads in a row with fewer than CANVAS_MIN (patch 22).
    fn note_canvas(&mut self, elements: &[AxElement]) {
        let useful = elements
            .iter()
            .filter(|e| e.role != "document" && e.enabled != Some(false))
            .count();
        if useful >= CANVAS_MIN {
            self.canvas_reads = 0;
            self.canvas_until = None;
            return;
        }
        self.canvas_reads += 1;
        if self.canvas_reads >= CANVAS_READS {
            self.canvas_until = Some(self.now() + self.canvas_backoff_s);
        }
    }

    /// Send the last table again as `unchanged` for frame `seq`, if there is
    /// one for this frame size. Returns whether it did.
    fn resend_unchanged_table(&mut self, seq: u32, size: [u32; 2]) -> Result<bool, String> {
        let same_size = self.last_table.as_ref().is_some_and(|(_, s)| *s == size);
        let Some((table, _)) = self.tables.back().filter(|_| same_size).cloned() else {
            return Ok(false);
        };
        self.send(
            ev::AX_ELEMENTS,
            &AxElements {
                table,
                frame_seq: seq,
                frame: size,
                elements: None,
                truncated: None,
                unchanged: Some(true),
            },
        )?;
        Ok(true)
    }

    fn send_table(&mut self, target: TargetBinding, seq: u32, region: [f64; 4], size: [u32; 2]) -> Result<(), String> {
        let started = std::time::Instant::now();
        // Patch 22: a read that fails or hits the hang limit sends an empty
        // table (the brain then looks at the frame) instead of ending the run.
        let tree = match self.b.ax.tree(target, region, size) {
            Ok(tree) => tree,
            Err(e) => {
                self.ax_read_errors += 1;
                eprintln!("element read failed, sending none: {e}");
                Vec::new()
            }
        };
        let (elements, truncated) = privacy::element_table(&tree, target, size);
        self.note_canvas(&elements);
        self.ax_reads.push((elements.len(), started.elapsed().as_secs_f64() * 1000.0));
        if self.last_table.as_ref() == Some(&(elements.clone(), size))
            && let Some((table, _)) = self.tables.back()
        {
            let table = table.clone();
            return self.send(
                ev::AX_ELEMENTS,
                &AxElements {
                    table,
                    frame_seq: seq,
                    frame: size,
                    elements: None,
                    truncated: None,
                    unchanged: Some(true),
                },
            );
        }
        self.table_serial += 1;
        let table = format!("t{}", self.table_serial);
        self.tables.push_back((table.clone(), elements.clone()));
        while self.tables.len() > KEEP_TABLES {
            self.tables.pop_front();
        }
        self.last_table = Some((elements.clone(), size));
        self.send(
            ev::AX_ELEMENTS,
            &AxElements {
                table,
                frame_seq: seq,
                frame: size,
                elements: Some(elements),
                truncated: truncated.then_some(true),
                unchanged: None,
            },
        )
    }

    /// Receive and handle at most one message, and carry on after a `wait`
    /// that is over. Returns early when a `wait` ends before `timeout`.
    pub fn pump(&mut self, timeout: Duration) -> Result<Option<BrainEvent>, String> {
        let left = |t: Instant| t.saturating_duration_since(Instant::now());
        let timeout = self.wake.map_or(timeout, |t| timeout.min(left(t)));
        let text = match self.t.recv(timeout)? {
            // Only when nothing has arrived: a stop already sent comes first.
            None => return self.run_queue().map(|_| None),
            Some(Incoming::Binary(b)) => {
                // Agent voice (kind 3). Live sessions here ask for none; count
                // anything that comes so the trace shows it.
                if let Ok((MediaKind::VoiceOut, _, _, pcm)) = media::decode(&b) {
                    self.reflex.voice_bytes += pcm.len();
                }
                return Ok(None);
            }
            Some(Incoming::Closed) => return Err("brain closed the session".into()),
            Some(Incoming::Text(t)) => t,
        };
        let event = BrainEvent::parse(&text)?;
        self.handle(&event)?;
        Ok(Some(event))
    }

    fn handle(&mut self, event: &BrainEvent) -> Result<(), String> {
        match event {
            BrainEvent::SessionCreated(c) => self.session = Some(c.session.clone()),
            BrainEvent::Label(l) => {
                if matches!(l.label.as_str(), "Paused" | "Listening") {
                    // The task ended. As on macOS, what is left never runs and
                    // nothing stays held; the brain forgets its holds here too.
                    self.queue.clear();
                    self.wake = None;
                    self.release_input();
                }
                self.labels.push(l.label.clone());
            }
            BrainEvent::Say(s) => {
                self.said.push(s.text.clone());
                let text = crate::desktop::speakable(&s.text);
                if self.cfg.speak
                    && !self.stopped
                    && !text.is_empty()
                    && let Err(e) = self.b.desktop.speak(&text)
                {
                    self.log.push(format!("speak failed: {e}"));
                }
            }
            BrainEvent::Error(e) => self.log.push(format!("brain error {}: {}", e.code, e.message)),
            BrainEvent::Commands(c) => {
                let now = self.now();
                self.reflex.last_activity = now;
                if let Some(turn) = self.reflex.turns.last_mut()
                    && turn.first_command.is_none()
                {
                    turn.first_command = Some(now);
                }
                self.queue.extend(c.cmds.iter().cloned());
                self.run_queue()?;
            }
            BrainEvent::ConfirmRequest(r) => {
                let approved = self.cfg.confirm == ConfirmPolicy::Approve && !self.stopped;
                self.log.push(format!("confirm {:?}: {}", approved, r.summary));
                self.send(
                    ev::CONFIRM_REPLY,
                    &ConfirmReply {
                        confirm_id: r.confirm_id.clone(),
                        approved,
                    },
                )?;
            }
            BrainEvent::AxQuery(q) => {
                // Only the bound target's elements; without one, nothing (no other app is read).
                let (elements, frame) = match (self.binding(), self.frames.back().map(|(_, m)| *m)) {
                    (Some(target), Some(m)) => {
                        let tree = self.b.ax.tree(target, m.region, m.frame)?;
                        (privacy::element_table(&tree, target, m.frame).0, Some(m.frame))
                    }
                    _ => (Vec::new(), None),
                };
                let app = match &self.cfg.scope {
                    CaptureScope::Private { name, .. } => Some(name.clone()),
                    CaptureScope::FullScreen { .. } => None,
                };
                self.send(
                    ev::AX_RESULT,
                    &AxResult {
                        query_id: q.query_id.clone(),
                        app,
                        elements,
                        frame,
                    },
                )?;
            }
            BrainEvent::LiveState(_) | BrainEvent::LiveTranscript(_) | BrainEvent::LiveActivity(_) => {
                self.on_live(event)
            }
            BrainEvent::TaskUpdated(_) | BrainEvent::Other(_) => {}
        }
        Ok(())
    }

    /// Run queued commands up to a `wait` that is not over, and send their
    /// results. It never sleeps: frames, queries and stop go on meanwhile.
    fn run_queue(&mut self) -> Result<(), String> {
        while let Some(c) = self.queue.front().cloned() {
            // The user moves first: a takeover or Esc twice since the last
            // command NACKs the rest, which then never run.
            if self.poll_user()? != Decision::Ignore {
                break;
            }
            if let Ok(Line::Wait { ms }) = lines::parse(&c.line)
                && !self.stopped
            {
                let now = Instant::now();
                if now < *self.wake.get_or_insert(now + Duration::from_millis(ms)) {
                    break;
                }
                self.wake = None;
            }
            let result = self.execute(&c);
            self.finished.push(result);
            self.queue.pop_front();
        }
        self.send_results()
    }

    fn send_results(&mut self) -> Result<(), String> {
        if self.finished.is_empty() {
            return Ok(());
        }
        let results = std::mem::take(&mut self.finished);
        let now = self.now();
        if let Some(turn) = self.reflex.turns.last_mut()
            && turn.first_command.is_some()
            && turn.first_result.is_none()
        {
            turn.first_result = Some(now);
        }
        self.results.extend(results.iter().cloned());
        self.send(ev::COMMAND_RESULTS, &CommandResults { results })
    }

    fn execute(&mut self, c: &WireCommand) -> CommandResult {
        let outcome = self.run(c);
        let at = self.now();
        match outcome {
            Ok(observed) => CommandResult {
                cmd_id: c.cmd_id.clone(),
                ok: true,
                at,
                error: None,
                observed: Some(observed),
            },
            Err(error) => CommandResult {
                cmd_id: c.cmd_id.clone(),
                ok: false,
                at,
                error: Some(error),
                observed: None,
            },
        }
    }

    fn run(&mut self, c: &WireCommand) -> Result<Value, String> {
        if self.stopped {
            return Err("bad_command: stopped by the user".into());
        }
        let line = lines::parse(&c.line).map_err(|e| format!("bad_command: {e}"))?;
        safety::protected(&line)?;
        if !line.posts_input() {
            return Ok(json!({ "via": "noop" }));
        }
        let target = self.binding();
        // `open` delivers no input to any window, so Background needs no bound
        // target for it: as the brain's no_target_app hint says, opening the app
        // is how a task starts there. Guide and unconsented Drive still refuse.
        let bound = target.is_some() || matches!(line, Line::Open { .. });
        safety::check_mode(self.cfg.mode, c.mode, self.cfg.drive_consent, bound)?;
        if line.is_element() {
            return self.run_element(c, &line);
        }
        if matches!(&line, Line::Release { key } if key == "all") {
            if self.cfg.mode == Mode::DryRun {
                return Ok(json!({ "via": "dry-run", "planned": ["release all"] }));
            }
            // The brain's own `release all` ends a drag where the pointer is.
            let released = self.release(false);
            return Ok(json!({ "via": "hid-events", "released": released }));
        }
        if let Line::Open { target } = &line {
            return self.open(target);
        }
        let seq = c.frame_seq.or(c.seq).ok_or("no_frame_mapping")?;
        let mapping = self
            .frames
            .iter()
            .find(|(s, _)| *s == seq)
            .map(|(_, m)| *m)
            .ok_or("no_frame_mapping")?;
        let events = plan::plan(&line, &mapping)?;
        if self.cfg.mode == Mode::DryRun {
            let planned: Vec<String> = events.iter().map(ToString::to_string).collect();
            return Ok(json!({ "via": "dry-run", "planned": planned }));
        }
        match self.b.input.post(&events, self.cfg.mode, target) {
            Ok(via) => Ok(json!({ "via": via })),
            Err(e) => {
                // Part of the events may have gone out: let go of anything
                // the agent still holds before reporting the failure.
                let released = self.release_input();
                if !released.is_empty() {
                    self.log.push(format!("released after a failed post: {released:?}"));
                }
                Err(e)
            }
        }
    }

    /// Let go of every key and button the agent holds (drive mode), as a stop
    /// does: a held mouse button goes back to where it went down first.
    /// Returns the names released; a failure is logged, never fatal.
    pub fn release_input(&mut self) -> Vec<String> {
        self.release(true)
    }

    fn release(&mut self, back: bool) -> Vec<String> {
        if self.cfg.mode.posts_nothing() {
            return Vec::new();
        }
        let res = if back {
            self.b.input.let_go()
        } else {
            self.b.input.release_all()
        };
        match res {
            Ok(names) => names,
            Err(e) => {
                self.log.push(format!("release failed: {e}"));
                Vec::new()
            }
        }
    }

    /// The OS user-input monitor, polled between brain messages and before
    /// every command.
    pub fn set_user_monitor(&mut self, monitor: UserMonitor) {
        self.monitor = Some(monitor);
    }

    /// Feed everything the user did since the last poll to the session.
    /// Returns the strongest decision (KillAll over Interrupt over Ignore).
    pub fn poll_user(&mut self) -> Result<Decision, String> {
        let events = match self.monitor.as_mut() {
            Some(m) => m(),
            None => return Ok(Decision::Ignore),
        };
        let mut strongest = Decision::Ignore;
        for e in events {
            match self.on_user_event(e)? {
                Decision::KillAll => strongest = Decision::KillAll,
                Decision::Interrupt if strongest == Decision::Ignore => strongest = Decision::Interrupt,
                _ => {}
            }
        }
        Ok(strongest)
    }

    /// `open "name"`: no input events. A session with a target app opens only
    /// that app (`Notepad` is `notepad.exe`). Dry-run plans it; otherwise the
    /// backend opens what the name resolves to (`desktop::resolve`): a
    /// Settings page, a known folder or a Start menu app, never a path or URL.
    fn open(&mut self, name: &str) -> Result<Value, String> {
        let app = |s: &str| s.trim().to_lowercase().trim_end_matches(".exe").to_string();
        if let CaptureScope::Private { name: target, .. } = &self.cfg.scope
            && app(name) != app(target)
        {
            return Err("off_target_app".into());
        }
        if self.cfg.mode == Mode::DryRun {
            return Ok(json!({ "via": "dry-run", "planned": ["open"] }));
        }
        let via = self.b.desktop.open(name)?;
        Ok(json!({ "via": via }))
    }

    fn run_element(&mut self, c: &WireCommand, line: &Line) -> Result<Value, String> {
        let target = self.binding().ok_or("no_target_app")?;
        let r = c.element.as_ref().ok_or("bad_command: element line without a table")?;
        let n = match line {
            Line::PressElement { n } | Line::TypeElement { n, .. } | Line::FocusElement { n } => *n,
            _ => unreachable!(),
        };
        if n != r.n {
            return Err("bad_command: element id differs from the table reference".into());
        }
        let (_, table) = self.tables.iter().find(|(t, _)| *t == r.table).ok_or("stale_target")?;
        let el = table.iter().find(|e| e.n == Some(n)).cloned().ok_or("stale_target")?;
        // Re-read: the element must still be there with the same role, name and frame.
        let m = self.frames.back().map(|(_, m)| *m).ok_or("no_frame_mapping")?;
        let tree = self.b.ax.tree(target, m.region, m.frame)?;
        let (now, _) = privacy::element_table(&tree, target, m.frame);
        let same = |e: &AxElement| {
            e.role == el.role
                && (
                    e.title.as_ref(),
                    e.label.as_ref(),
                    e.placeholder.as_ref(),
                    e.id.as_ref(),
                ) == (
                    el.title.as_ref(),
                    el.label.as_ref(),
                    el.placeholder.as_ref(),
                    el.id.as_ref(),
                )
                && (e.x - el.x).abs() <= 1
                && (e.y - el.y).abs() <= 1
                && (e.w - el.w).abs() <= 1
                && (e.h - el.h).abs() <= 1
        };
        let current = now.into_iter().find(same).ok_or("stale_target")?;
        let action = match line {
            Line::PressElement { .. } => AxAction::Press,
            Line::FocusElement { .. } => AxAction::Focus,
            Line::TypeElement { text, .. } => AxAction::Insert(text.clone()),
            _ => unreachable!(),
        };
        if current.enabled == Some(false) && action != AxAction::Focus {
            return Err("element_disabled".into());
        }
        let read_back = json!({ "role": current.role, "title": current.title, "label": current.label });
        if self.cfg.mode == Mode::DryRun {
            let verb = match action {
                AxAction::Press => "press",
                AxAction::Focus => "focus",
                AxAction::Insert(_) => "insert",
            };
            return Ok(json!({ "via": "dry-run", "planned": [format!("ax {verb} #{n}")], "element": read_back }));
        }
        let via = self.b.ax.act(target, &current, &action)?;
        Ok(json!({ "via": via, "element": read_back }))
    }

    /// Feed one user input event from the OS monitor. Esc twice stops the
    /// session for good; other user input NACKs what is in flight.
    ///
    /// Takeover follows the macOS client: it applies while commands are in
    /// flight or the agent holds a key or button, and not in background or
    /// guide mode (the user keeps working elsewhere there). Esc twice applies
    /// in every mode. Both let go of whatever the agent holds.
    pub fn on_user_event(&mut self, e: UserEvent) -> Result<Decision, String> {
        let interrupts = !matches!(self.cfg.mode, Mode::Background | Mode::Guide);
        let busy = interrupts && (!self.queue.is_empty() || !self.b.input.held().is_empty());
        let d = self.arbiter.observe(e, busy);
        let scope = match d {
            Decision::Ignore => return Ok(d),
            Decision::Interrupt => NackScope::UserInput,
            Decision::KillAll => {
                self.stopped = true;
                self.b.desktop.stop_speaking();
                NackScope::Escape
            }
        };
        let released = self.release_input();
        self.wake = None;
        let cmd_ids: Vec<String> = self.queue.drain(..).map(|c| c.cmd_id).collect();
        let at = self.now();
        self.finished.extend(cmd_ids.iter().map(|id| CommandResult {
            cmd_id: id.clone(),
            ok: false,
            at,
            error: Some("bad_command: interrupted by the user".into()),
            observed: None,
        }));
        let nack = InputNack {
            scope,
            cmd_ids,
            released,
        };
        self.send(ev::INPUT_NACK, &nack)?;
        self.send_results()?;
        Ok(d)
    }

    /// `client.state` with the pointer and held keys. `frontmost` is the
    /// frontmost app instance; only the target's name is ever sent.
    pub fn send_state(
        &mut self,
        held: Vec<String>,
        pointer: Point,
        frontmost: Option<TargetBinding>,
    ) -> Result<(), String> {
        let state = ClientState {
            held,
            frontmost_app: privacy::frontmost_for_wire(frontmost, &self.cfg.scope),
            pointer,
            drive_consent: (self.cfg.mode == Mode::Drive).then_some(self.cfg.drive_consent),
        };
        self.send(ev::CLIENT_STATE, &state)
    }
}

/// Exit, an error or a panic: never leave a key or button down.
impl<T: Transport> Drop for Client<T> {
    fn drop(&mut self) {
        let _ = self.release_input();
    }
}
