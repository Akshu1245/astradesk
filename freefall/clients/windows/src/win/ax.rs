//! UI Automation on the bound target only: ElementFromHandleBuildCache on each
//! of the target's top-level windows with one cache request (control view,
//! subtree), then `uia::to_ax`. Field values are read afterwards for plain
//! text fields only; a password field, and anything under one, is never read.
//!
//! A window whose whole read fails, runs past 600 ms or hits the element cap
//! (Telegram's Qt chat list) is read bounded from then on: breadth first, one
//! level per call, on-screen controls only, inside 250 ms (`uia::bounded`).
//!
//! A Store app is read from its CoreWindow (winlist::owner), never from the
//! frame host that draws every Store app.
//!
//! Acting never touches the pointer: InvokePattern, TogglePattern,
//! SelectionItemPattern, ExpandCollapsePattern, ValuePattern.SetValue and
//! SetFocus on the element the session picked from the table, and as the last
//! press choice LegacyIAccessible DoDefaultAction (classic Win32 controls with
//! none of those patterns). One action is chosen in `uia::plan_act`; never a
//! password field.

use freefall_client_core::backend::{Accessibility, AxAction};
use freefall_client_core::privacy::{AxNode, TargetBinding};
use freefall_client_core::protocol::AxElement;
use windows::Win32::System::Com::{CLSCTX_INPROC_SERVER, CoCreateInstance};
use windows::Win32::UI::Accessibility::{
    CUIAutomation, IUIAutomation, IUIAutomation2, IUIAutomationCacheRequest, IUIAutomationElement, IUIAutomationExpandCollapsePattern,
    IUIAutomationInvokePattern, IUIAutomationLegacyIAccessiblePattern, IUIAutomationSelectionItemPattern,
    IUIAutomationCondition, IUIAutomationTogglePattern, IUIAutomationValuePattern, TreeScope_Children,
    TreeScope_Element, TreeScope_Subtree, UIA_AutomationIdPropertyId, UIA_IsOffscreenPropertyId,
    UIA_BoundingRectanglePropertyId, UIA_ControlTypePropertyId, UIA_ExpandCollapsePatternId, UIA_HelpTextPropertyId,
    UIA_InvokePatternId, UIA_IsEnabledPropertyId, UIA_IsPasswordPropertyId, UIA_LegacyIAccessiblePatternId,
    UIA_NamePropertyId, UIA_PROPERTY_ID, UIA_ProcessIdPropertyId, UIA_SelectionItemPatternId, UIA_TogglePatternId,
    UIA_ValuePatternId,
};
use windows::Win32::System::Variant::VARIANT;
use windows::core::{BSTR, Interface};

use std::collections::HashMap;
use std::time::Instant;

use super::probe;
use crate::uia::{self, Patterns, UiaAct, UiaElement, property};
use crate::winlist;

// The pure module's ids are the SDK's: checked when this compiles for Windows.
const _: () = {
    assert!(UIA_BoundingRectanglePropertyId.0 == property::BOUNDING_RECTANGLE);
    assert!(UIA_ProcessIdPropertyId.0 == property::PROCESS_ID);
    assert!(UIA_ControlTypePropertyId.0 == property::CONTROL_TYPE);
    assert!(UIA_NamePropertyId.0 == property::NAME);
    assert!(UIA_IsEnabledPropertyId.0 == property::IS_ENABLED);
    assert!(UIA_AutomationIdPropertyId.0 == property::AUTOMATION_ID);
    assert!(UIA_HelpTextPropertyId.0 == property::HELP_TEXT);
    assert!(UIA_IsPasswordPropertyId.0 == property::IS_PASSWORD);
};

/// Bounds of one read, so a huge app cannot stall the session.
const MAX_NODES: usize = 3000;
/// Longest wait on one app's answer, in ms (patch 12). Windows' defaults
/// are 2 s to connect and 20 s per call, so a hung app froze the session.
const UIA_TIMEOUT_MS: u32 = 1000;
const MAX_DEPTH: usize = 40;

fn err(what: &'static str) -> impl Fn(windows::core::Error) -> String {
    move |e| format!("uia: {what}: {e}")
}

pub struct WinAx {
    uia: IUIAutomation,
    cache: IUIAutomationCacheRequest,
    /// Same properties, this element only: the root of a bounded read.
    one: IUIAutomationCacheRequest,
    /// Same properties, direct children: one level of a bounded read.
    kids: IUIAutomationCacheRequest,
    /// Control view and on screen: what a bounded read asks for.
    visible: IUIAutomationCondition,
    /// Windows read bounded, by handle, with why (kept until they close).
    slow: HashMap<isize, uia::Why>,
    /// Live elements of the last read, indexed by `UiaElement::handle`.
    store: Vec<IUIAutomationElement>,
    last: Vec<UiaElement>,
}

impl WinAx {
    pub fn new() -> Result<WinAx, String> {
        // SAFETY: COM is initialized (MTA) by win::init.
        unsafe {
            let uia: IUIAutomation =
                CoCreateInstance(&CUIAutomation, None, CLSCTX_INPROC_SERVER).map_err(err("CUIAutomation"))?;
            // A hung app now fails one read after a second, not twenty.
            if let Ok(u2) = uia.cast::<IUIAutomation2>() {
                let _ = u2.SetConnectionTimeout(UIA_TIMEOUT_MS);
                let _ = u2.SetTransactionTimeout(UIA_TIMEOUT_MS);
            }
            let cache = uia.CreateCacheRequest().map_err(err("cache request"))?;
            for id in property::CACHED {
                cache.AddProperty(UIA_PROPERTY_ID(id)).map_err(err("cache property"))?;
            }
            cache.SetTreeScope(TreeScope_Subtree).map_err(err("tree scope"))?;
            cache
                .SetTreeFilter(&uia.ControlViewCondition().map_err(err("control view"))?)
                .map_err(err("tree filter"))?;
            let one = uia.CreateCacheRequest().map_err(err("cache request"))?;
            let kids = uia.CreateCacheRequest().map_err(err("cache request"))?;
            for c in [&one, &kids] {
                for id in property::CACHED {
                    c.AddProperty(UIA_PROPERTY_ID(id)).map_err(err("cache property"))?;
                }
                c.SetTreeScope(TreeScope_Element).map_err(err("tree scope"))?;
            }
            let on_screen = uia
                .CreatePropertyCondition(UIA_IsOffscreenPropertyId, &VARIANT::from(false))
                .map_err(err("offscreen condition"))?;
            let visible = uia
                .CreateAndCondition(&uia.ControlViewCondition().map_err(err("control view"))?, &on_screen)
                .map_err(err("and condition"))?;
            Ok(WinAx {
                uia,
                cache,
                one,
                kids,
                visible,
                slow: HashMap::new(),
                store: Vec::new(),
                last: Vec::new(),
            })
        }
    }

    /// One cached element to the pure struct, without children; stored, and
    /// its value read only when allowed.
    fn one(&mut self, e: &IUIAutomationElement, under_password: bool) -> UiaElement {
        // SAFETY: cached reads on an element from this thread's UIA client.
        unsafe {
            let control_type = e.CachedControlType().map(|c| c.0).unwrap_or(0); // unknown: "group", never listed as a control
            let is_password = e.CachedIsPassword().map(|b| b.as_bool()).unwrap_or(true); // unknown: treat as secret
            let r = e.CachedBoundingRectangle().unwrap_or_default();
            let mut out = UiaElement {
                handle: self.store.len(),
                control_type,
                name: e.CachedName().map(|s| s.to_string()).unwrap_or_default(),
                automation_id: e.CachedAutomationId().map(|s| s.to_string()).unwrap_or_default(),
                help_text: e.CachedHelpText().map(|s| s.to_string()).unwrap_or_default(),
                is_enabled: e.CachedIsEnabled().map(|b| b.as_bool()).unwrap_or(false),
                is_password,
                process_id: e.CachedProcessId().unwrap_or(0) as u32,
                // Screen rect for now; mapped to frame pixels by `tree`.
                rect: [
                    r.left as i64,
                    r.top as i64,
                    (r.right - r.left) as i64,
                    (r.bottom - r.top) as i64,
                ],
                ..Default::default()
            };
            self.store.push(e.clone());
            if uia::reads_value(control_type, is_password, under_password)
                && let Ok(p) = e.GetCurrentPatternAs::<IUIAutomationValuePattern>(UIA_ValuePatternId)
                && let Ok(v) = p.CurrentValue()
            {
                out.value = Some(uia::clip_value(&v.to_string()));
            }
            out
        }
    }

    /// One cached element and its cached subtree (a whole read).
    fn read(&mut self, e: &IUIAutomationElement, under_password: bool, depth: usize) -> Result<UiaElement, String> {
        let mut out = self.one(e, under_password);
        let is_password = out.is_password;
        // SAFETY: cached children of an element from this thread's UIA client.
        unsafe {
            if depth < MAX_DEPTH
                && self.store.len() < MAX_NODES
                && let Ok(children) = e.GetCachedChildren()
            {
                let n = children.Length().unwrap_or(0);
                for i in 0..n {
                    if self.store.len() >= MAX_NODES {
                        break;
                    }
                    if let Ok(c) = children.GetElement(i) {
                        let child = self.read(&c, under_password || is_password, depth + 1)?;
                        out.children.push(child);
                    }
                }
            }
            Ok(out)
        }
    }

    /// The bounded read of one window (see the module comment).
    fn read_bounded(&mut self, hwnd: windows::Win32::Foundation::HWND) -> Result<(UiaElement, usize, Option<uia::Cut>), String> {
        struct Lv<'a> {
            kids: &'a IUIAutomationCacheRequest,
            visible: &'a IUIAutomationCondition,
            /// Control view alone: used when the window's own children all
            /// claim to be off screen (some Qt builds report that wrongly).
            loose: IUIAutomationCondition,
            use_loose: bool,
            calls: usize,
            t0: Instant,
        }
        impl Lv<'_> {
            fn find(&self, n: &IUIAutomationElement, c: &IUIAutomationCondition) -> Result<Vec<IUIAutomationElement>, String> {
                // SAFETY: one level of a live element, cached on the way back.
                unsafe {
                    let a = n.FindAllBuildCache(TreeScope_Children, c, self.kids).map_err(|e| e.to_string())?;
                    let len = a.Length().unwrap_or(0);
                    Ok((0..len).filter_map(|i| a.GetElement(i).ok()).collect())
                }
            }
        }
        impl uia::Levels for Lv<'_> {
            type Node = IUIAutomationElement;
            fn children(&mut self, n: &IUIAutomationElement) -> Result<Vec<IUIAutomationElement>, String> {
                self.calls += 1;
                if self.use_loose {
                    return self.find(n, &self.loose);
                }
                let got = self.find(n, self.visible)?;
                if got.is_empty() && self.calls == 1 {
                    self.use_loose = true;
                    return self.find(n, &self.loose);
                }
                Ok(got)
            }
            fn elapsed_ms(&self) -> u64 {
                self.t0.elapsed().as_millis() as u64
            }
        }
        // SAFETY: a window of the target, checked by the caller.
        let root = unsafe { self.uia.ElementFromHandleBuildCache(hwnd, &self.one) }.map_err(err("bounded root"))?;
        // SAFETY: a condition object from this thread's UIA client.
        let loose = unsafe { self.uia.ControlViewCondition() }.map_err(err("control view"))?;
        let mut lv = Lv {
            kids: &self.kids,
            visible: &self.visible,
            loose,
            use_loose: false,
            calls: 0,
            t0: Instant::now(),
        };
        let (nodes, cut) = uia::bounded(&mut lv, root, uia::Bounds::FALLBACK);
        let first = self.store.len();
        let mut flat = Vec::with_capacity(nodes.len());
        let mut parents = Vec::with_capacity(nodes.len());
        let mut secret: Vec<bool> = Vec::with_capacity(nodes.len());
        for (node, parent) in &nodes {
            let under = parent.is_some_and(|p| secret[p]);
            let e = self.one(node, under);
            secret.push(under || e.is_password);
            flat.push(e);
            parents.push(*parent);
        }
        let n = self.store.len() - first;
        let tree = uia::assemble(flat, &parents).ok_or("uia: bounded read came back empty")?;
        Ok((tree, n, cut))
    }

    fn patterns(e: &IUIAutomationElement) -> Patterns {
        // SAFETY: pattern queries on a live element; failures mean "not supported".
        unsafe {
            Patterns {
                invoke: e
                    .GetCurrentPatternAs::<IUIAutomationInvokePattern>(UIA_InvokePatternId)
                    .is_ok(),
                toggle: e
                    .GetCurrentPatternAs::<IUIAutomationTogglePattern>(UIA_TogglePatternId)
                    .is_ok(),
                selection_item: e
                    .GetCurrentPatternAs::<IUIAutomationSelectionItemPattern>(UIA_SelectionItemPatternId)
                    .is_ok(),
                expand_collapse: e
                    .GetCurrentPatternAs::<IUIAutomationExpandCollapsePattern>(UIA_ExpandCollapsePatternId)
                    .is_ok(),
                value: e
                    .GetCurrentPatternAs::<IUIAutomationValuePattern>(UIA_ValuePatternId)
                    .is_ok(),
                default_action: e
                    .GetCurrentPatternAs::<IUIAutomationLegacyIAccessiblePattern>(UIA_LegacyIAccessiblePatternId)
                    .and_then(|p| p.CurrentDefaultAction())
                    .is_ok_and(|a| !a.is_empty()),
            }
        }
    }
}

fn map_rects(e: &mut UiaElement, region: [f64; 4], frame: [u32; 2]) {
    let r = e.rect;
    e.rect = uia::frame_rect([r[0] as f64, r[1] as f64, r[2] as f64, r[3] as f64], region, frame);
    for c in &mut e.children {
        map_rects(c, region, frame);
    }
}

impl Accessibility for WinAx {
    fn tree(&mut self, target: TargetBinding, region: [f64; 4], frame: [u32; 2]) -> Result<Vec<AxNode>, String> {
        self.store.clear();
        self.last.clear();
        if probe::start_time(target.pid) != Some(target.start_time) {
            return Err("uia: the target app exited".into());
        }
        // Only the target's own top-level windows: no other process is read.
        let windows = probe::windows();
        let mut seen: Vec<isize> = Vec::new();
        for (hwnd, _) in winlist::paint_order(&windows, target).into_iter().rev() {
            // A Store app is read from its CoreWindow: the frame around it
            // belongs to the frame host, and to_ax drops other processes' nodes.
            let (pid, root) = probe::owner_of(probe::hwnd(hwnd));
            if pid != target.pid {
                continue; // changed owner between the list and the read
            }
            let key = root;
            seen.push(key);
            let h = probe::hwnd(root);
            let mut e = if self.slow.contains_key(&key) {
                match self.read_bounded(h) {
                    Ok((e, _, _)) => e,
                    Err(_) => continue, // closed between the list and the read
                }
            } else {
                let t0 = Instant::now();
                let before = self.store.len();
                // SAFETY: a window of the target, checked just above.
                let whole = unsafe { self.uia.ElementFromHandleBuildCache(h, &self.cache) };
                let read = whole.as_ref().ok().map(|r| self.read(r, false, 0));
                let ms = t0.elapsed().as_millis() as u64;
                let failed = !matches!(read, Some(Ok(_)));
                let hit_cap = self.store.len() >= MAX_NODES;
                match uia::give_up_whole(failed, ms, hit_cap) {
                    None => match read {
                        Some(Ok(e)) => e,
                        _ => continue,
                    },
                    Some(why) => {
                        if failed && !probe::is_window(h) {
                            continue; // closed between the list and the read: not slow
                        }
                        // Drop what the whole read stored, then read bounded.
                        self.store.truncate(before);
                        self.slow.insert(key, why);
                        let t1 = Instant::now();
                        match self.read_bounded(h) {
                            Ok((e, n, cut)) => {
                                eprintln!(
                                    "uia: read bounded: {n} elements in {} ms ({}{}); this window stays bounded",
                                    t1.elapsed().as_millis(),
                                    why.word(),
                                    match cut {
                                        Some(uia::Cut::Deadline) => ", cut at the time limit",
                                        Some(uia::Cut::Nodes) => ", cut at the element limit",
                                        None => "",
                                    }
                                );
                                e
                            }
                            Err(m) => {
                                eprintln!("uia: read bounded failed too: {m}");
                                continue;
                            }
                        }
                    }
                }
            };
            map_rects(&mut e, region, frame);
            self.last.push(e);
        }
        // Forget windows that closed, so a handle reused later starts whole.
        self.slow.retain(|k, _| seen.contains(k));
        let start = probe::memo_start_time();
        Ok(self.last.iter().map(|e| uia::to_ax(e, &start)).collect())
    }

    fn act(&mut self, target: TargetBinding, element: &AxElement, action: &AxAction) -> Result<&'static str, String> {
        let start = probe::memo_start_time();
        let found = uia::locate(&self.last, element, &start, target)
            .ok_or("stale_target")?
            .clone();
        let live = self.store.get(found.handle).ok_or("stale_target")?.clone();
        let mut e = found;
        e.patterns = Self::patterns(&live);
        // The current text, to append to (never read for a password field:
        // plan_act refuses those before anything is read or written).
        let current = if matches!(action, AxAction::Insert(_)) && !e.is_password {
            // SAFETY: ValuePattern on a live, non-password element of the target.
            unsafe {
                let p = live
                    .GetCurrentPatternAs::<IUIAutomationValuePattern>(UIA_ValuePatternId)
                    .ok();
                if let Some(p) = &p
                    && p.CurrentIsReadOnly().map(|b| b.as_bool()).unwrap_or(true)
                {
                    return Err("bad_command: the field is read-only".into());
                }
                p.and_then(|p| p.CurrentValue().ok()).map(|v| v.to_string())
            }
        } else {
            None
        };
        let act = uia::plan_act(&e, action, current.as_deref())?;
        // SAFETY: pattern calls on a live element of the bound target.
        unsafe {
            match &act {
                UiaAct::Invoke => live
                    .GetCurrentPatternAs::<IUIAutomationInvokePattern>(UIA_InvokePatternId)
                    .and_then(|p| p.Invoke()),
                UiaAct::Toggle => live
                    .GetCurrentPatternAs::<IUIAutomationTogglePattern>(UIA_TogglePatternId)
                    .and_then(|p| p.Toggle()),
                UiaAct::Select => live
                    .GetCurrentPatternAs::<IUIAutomationSelectionItemPattern>(UIA_SelectionItemPatternId)
                    .and_then(|p| p.Select()),
                UiaAct::Expand => live
                    .GetCurrentPatternAs::<IUIAutomationExpandCollapsePattern>(UIA_ExpandCollapsePatternId)
                    .and_then(|p| p.Expand()),
                UiaAct::DefaultAction => live
                    .GetCurrentPatternAs::<IUIAutomationLegacyIAccessiblePattern>(UIA_LegacyIAccessiblePatternId)
                    .and_then(|p| p.DoDefaultAction()),
                UiaAct::Focus => live.SetFocus(),
                UiaAct::SetValue(v) => live
                    .GetCurrentPatternAs::<IUIAutomationValuePattern>(UIA_ValuePatternId)
                    .and_then(|p| p.SetValue(&BSTR::from(v.as_str()))),
            }
        }
        .map_err(err("act"))?;
        Ok(act.via())
    }
}
