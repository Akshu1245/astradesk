//! The OS seams. Each client implements these for its platform; `fakes`
//! implements them for tests on any OS.

use crate::plan::PlannedEvent;
use crate::privacy::{AxNode, CapturePlan, ProcessProbe, TargetBinding, WindowInfo};
use crate::protocol::{AxElement, DisplayInfo, Mode};

/// One encoded frame.
#[derive(Debug, Clone)]
pub struct Frame {
    pub jpeg: Vec<u8>,
    pub width: u32,
    pub height: u32,
    /// The process the pixels came from: Some(binding) for a Private-mode
    /// frame built only from that process's windows, None for full screen.
    pub owner: Option<TargetBinding>,
    /// What changed since the last frame this backend returned, in frame
    /// pixels: None when the backend does not track changes (the frame is
    /// always sent), `Some([])` when nothing changed (the JPEG is the last
    /// one again; the session sends it only as a heartbeat), else
    /// `Some([x, y, w, h])`. Sent to the brain as `changed_rect`.
    pub changed: Option<Vec<i64>>,
}

pub trait Capture {
    fn displays(&self) -> Vec<DisplayInfo>;
    /// `[x, y, w, h]` of a display in global points.
    fn display_bounds(&self, display: u32) -> Option<[f64; 4]>;
    /// Top-level windows with their owning process (for Private mode).
    fn windows(&self) -> Vec<WindowInfo>;
    /// Capture what `plan` allows: its region, masked to `plan.keep` when set.
    /// Windows: Windows.Graphics.Capture (per window in Private mode).
    /// Linux: X11 per-window capture, or the ScreenCast portal on Wayland.
    fn grab(&mut self, display: u32, plan: &CapturePlan) -> Result<Frame, String>;
    /// True when `grab` is cheap on an idle screen and fills `Frame.changed`:
    /// the runner then looks up to four times a second and the session sends
    /// only changed frames, plus a heartbeat. Otherwise one frame a second.
    fn tracks_changes(&self) -> bool {
        false
    }
}

#[derive(Debug, Clone, PartialEq)]
pub enum AxAction {
    Press,
    Focus,
    Insert(String),
}

pub trait Accessibility {
    /// The bound target's accessibility tree, rects in pixels of the frame
    /// that shows `region` at `frame` size. Reads only that process.
    /// Windows: UI Automation. Linux: AT-SPI.
    fn tree(&mut self, target: TargetBinding, region: [f64; 4], frame: [u32; 2]) -> Result<Vec<AxNode>, String>;
    /// Act on an element without the pointer (invoke, focus, set value).
    /// Returns the `observed.via` value: ax-press, ax-focus, ax-insert, ax-value.
    fn act(&mut self, target: TargetBinding, element: &AxElement, action: &AxAction) -> Result<&'static str, String>;
    /// What has keyboard focus now, as (role, name), and the pointer in
    /// screen coordinates: only the target's element when there is a target.
    /// None when it cannot tell. Read only with `--act-while-speaking`.
    fn focused(&mut self, target: Option<TargetBinding>) -> Option<(String, String, [f64; 2])> {
        let _ = target;
        None
    }
}

pub trait Input {
    /// `input_backend` in session.create.
    fn name(&self) -> &'static str;
    /// Post events. Background mode delivers to `target` only (no pointer
    /// takeover); drive mode posts system input. Returns `observed.via`.
    fn post(
        &mut self,
        events: &[PlannedEvent],
        mode: Mode,
        target: Option<TargetBinding>,
    ) -> Result<&'static str, String>;
    /// Keys and buttons the agent holds down now (`plan::Held::names`). A
    /// backend that posts system input tracks them, leaves them out of its
    /// "user holds a modifier" check, and lets go of them in `release_all`.
    fn held(&self) -> Vec<String> {
        Vec::new()
    }
    /// Let go of everything the agent holds; returns what was released. The
    /// session calls it on Esc twice, user takeover, a failed post, `release
    /// all` and exit. A backend whose post fails part way through also
    /// releases before returning the error.
    fn release_all(&mut self) -> Result<Vec<String>, String> {
        Ok(Vec::new())
    }
    /// Let go as a stop does (Esc twice, takeover, a failed post, exit): a
    /// held mouse button first goes back to where it went down
    /// (`Held::let_go_events`), so the control it was dragged onto does not
    /// fire. Backends that hold a button override it.
    fn let_go(&mut self) -> Result<Vec<String>, String> {
        self.release_all()
    }
}

/// Opening apps, folders and Settings pages, and speaking `say` replies.
pub trait Desktop {
    /// Open what `name` resolves to (`desktop::resolve`): never a path, URL
    /// or command line. Returns `observed.via`: open-app, open-folder,
    /// open-settings.
    fn open(&mut self, name: &str) -> Result<&'static str, String> {
        let _ = name;
        Err("bad_command: this client cannot open apps or folders yet".into())
    }
    /// Speak a reply aloud, replacing whatever is being spoken. Errors are
    /// logged, never fatal.
    fn speak(&mut self, text: &str) -> Result<(), String> {
        let _ = text;
        Ok(())
    }
    /// Stop speaking now (Esc twice, takeover, the task ending).
    fn stop_speaking(&mut self) {}
}

/// A client with no launcher and no voice (Linux for now).
pub struct NoDesktop;

impl Desktop for NoDesktop {}

/// Every OS seam a client needs, boxed so the session is OS-neutral.
pub struct Backends {
    pub capture: Box<dyn Capture>,
    pub ax: Box<dyn Accessibility>,
    pub input: Box<dyn Input>,
    pub probe: Box<dyn ProcessProbe>,
    pub desktop: Box<dyn Desktop>,
}
