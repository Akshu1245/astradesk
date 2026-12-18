//! Patch 20: the safety envelope around every action the brain asks for.
//!
//! Ideas borrowed (no code copied) from DeskDive (MIT/Apache-2.0,
//! github.com/lymvista/DeskDive): refuse an action aimed at a screen that
//! changed since it was read, keep the agent's own windows out of its targets,
//! pause when the person touches the mouse or keyboard, and a confirmation
//! that only a local person can give. And from Opensky (MIT,
//! github.com/saadkamal/opensky): a numbered choice is never guessed.
//!
//! Four rules, all enforced here in the client, whatever brain or tool sent
//! the command:
//!
//! 1. Stale screen: a pixel action names the frame it was planned on. If the
//!    target's windows moved, resized, appeared or closed since that frame,
//!    the action is refused (`stale_frame`), so a click never lands on a spot
//!    that has moved. Element actions already re-read the element (patch 13).
//! 2. Own windows: the AstraDesk bar and this engine are never a target, and
//!    in drive mode a click or scroll whose point is covered by another
//!    window (the bar included) is refused (`covered`).
//! 3. Takeover pause: after the person types, clicks, scrolls or moves the
//!    mouse in drive mode, nothing is posted for [`PAUSE_AFTER_USER_S`]
//!    (`paused_by_user`). Esc twice still stops everything.
//! 4. Confirm lock: pressing an element named Send, Delete, Pay, Post and the
//!    like, or Enter in a message box, needs a confirmation for that exact
//!    command from the person on this machine (the bar's Confirm, sent down
//!    the bar's own pipe). No brain message, relay or tool can give it; a
//!    run with no bar refuses those steps (`needs_local_confirm`).

use std::collections::HashSet;

use crate::lines::Line;
use crate::plan::PlannedEvent;
use crate::privacy::WindowInfo;
use crate::privacy::TargetBinding;
use crate::protocol::AxElement;

/// Drive mode: no input is posted for this long after the person's own input.
pub const PAUSE_AFTER_USER_S: f64 = 1.5;

/// Window rects may differ by this much (points) and still count as unmoved:
/// fractional scaling rounds rects by a point either way.
const RECT_SLACK: f64 = 2.0;

/// The target's on-screen window rects, in the order the backend lists them,
/// sorted so that a change in z-order alone is not a change.
pub fn target_rects(windows: &[WindowInfo], target: TargetBinding) -> Vec<[f64; 4]> {
    let mut v: Vec<[f64; 4]> = windows
        .iter()
        .filter(|w| w.on_screen && w.owner == target)
        .map(|w| w.rect)
        .collect();
    v.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    v
}

/// `Err(stale_frame)` when the target's windows are not where they were when
/// the frame the command was planned on was captured.
pub fn check_unmoved(then: &[[f64; 4]], now: &[[f64; 4]]) -> Result<(), String> {
    let same = then.len() == now.len()
        && then
            .iter()
            .zip(now)
            .all(|(a, b)| a.iter().zip(b).all(|(p, q)| (p - q).abs() <= RECT_SLACK));
    if same {
        Ok(())
    } else {
        Err("stale_frame: the window moved or changed since the screen was read; read it again".into())
    }
}

fn contains(r: &[f64; 4], x: f64, y: f64) -> bool {
    x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3]
}

/// The points where the planned events press or scroll: the pointer position
/// just before each mouse down or scroll.
pub fn action_points(events: &[PlannedEvent]) -> Vec<(f64, f64)> {
    let mut at: Option<(f64, f64)> = None;
    let mut out = Vec::new();
    for e in events {
        match e {
            PlannedEvent::MouseMove { x, y } => at = Some((*x, *y)),
            PlannedEvent::MouseDown { .. } | PlannedEvent::Scroll { .. } => {
                if let Some(p) = at {
                    out.push(p);
                }
            }
            _ => {}
        }
    }
    out
}

/// Drive mode, with windows listed front first: every press or scroll point
/// must be on the target's own window, with no other window over it (the
/// bar is always on top, so a click under the bar is refused here).
pub fn check_uncovered(points: &[(f64, f64)], windows_front_first: &[WindowInfo], target: TargetBinding) -> Result<(), String> {
    for &(x, y) in points {
        let top = windows_front_first.iter().find(|w| w.on_screen && contains(&w.rect, x, y));
        match top {
            Some(w) if w.owner == target => {}
            Some(_) => {
                return Err(format!(
                    "covered: another window is over the target at ({x:.0}, {y:.0}); nothing was clicked"
                ));
            }
            None => return Err(format!("covered: no target window at ({x:.0}, {y:.0}); nothing was clicked")),
        }
    }
    Ok(())
}

/// `Err(own_window)` when the target is this engine or the bar that runs it.
pub fn check_not_own(target: TargetBinding, own_pids: &[u32]) -> Result<(), String> {
    if own_pids.contains(&target.pid) {
        Err("own_window: AstraDesk never acts on its own windows".into())
    } else {
        Ok(())
    }
}

/// Words in an element's name that make pressing it a step the person must
/// confirm on this machine. Whole words, any case.
const TIER2_WORDS: [&str; 14] = [
    "send",
    "submit",
    "post",
    "publish",
    "delete",
    "remove",
    "erase",
    "pay",
    "buy",
    "purchase",
    "checkout",
    "transfer",
    "unsubscribe",
    "tweet",
];
const TIER2_PHRASES: [&str; 5] = ["place order", "check out", "confirm order", "confirm payment", "move to trash"];

/// Words in a text box's name that make Enter there a send.
const MESSAGE_FIELD_WORDS: [&str; 8] = ["message", "chat", "reply", "comment", "compose", "post", "tweet", "send"];

fn words(s: &str) -> Vec<String> {
    s.to_lowercase()
        .split(|c: char| !c.is_alphanumeric())
        .filter(|w| !w.is_empty())
        .map(str::to_string)
        .collect()
}

fn name_of(e: &AxElement) -> String {
    [e.title.as_deref(), e.label.as_deref(), e.placeholder.as_deref()]
        .into_iter()
        .flatten()
        .collect::<Vec<_>>()
        .join(" ")
}

/// Why pressing this element needs a local confirmation, if it does.
pub fn tier2_element(e: &AxElement) -> Option<String> {
    let name = name_of(e);
    let w = words(&name);
    let joined = w.join(" ");
    let hit = TIER2_WORDS.iter().find(|t| w.iter().any(|x| x == *t)).map(|s| s.to_string()).or_else(|| {
        TIER2_PHRASES
            .iter()
            .find(|p| format!(" {joined} ").contains(&format!(" {p} ")))
            .map(|s| s.to_string())
    })?;
    Some(format!("pressing \"{}\" ({hit})", name.trim()))
}

/// Is this element a box where Enter sends what was typed?
pub fn is_message_field(e: &AxElement) -> bool {
    let w = words(&name_of(e));
    MESSAGE_FIELD_WORDS.iter().any(|t| w.iter().any(|x| x == *t))
}

/// Enter (alone or with ctrl, or shift-less) as a key press.
pub fn is_enter(line: &Line) -> bool {
    match line {
        Line::Press { keys } => {
            let k: Vec<String> = keys.iter().map(|k| k.to_lowercase()).collect();
            k.last().is_some_and(|l| l == "enter" || l == "return") && !k.iter().any(|x| x == "shift")
        }
        _ => false,
    }
}

/// Confirmations given by the person on this machine, one per command id.
/// Only [`LocalConfirms::grant`] adds one, and only the bar's own pipe (the
/// control stdin) calls it; a brain message never does.
#[derive(Debug, Default)]
pub struct LocalConfirms {
    granted: HashSet<String>,
}

impl LocalConfirms {
    pub fn grant(&mut self, cmd_id: &str) {
        self.granted.insert(cmd_id.to_string());
    }
    /// Use up the confirmation for `cmd_id`: true once, then false.
    pub fn take(&mut self, cmd_id: &str) -> bool {
        self.granted.remove(cmd_id)
    }
    pub fn clear(&mut self) {
        self.granted.clear();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn w(pid: u32, rect: [f64; 4]) -> WindowInfo {
        WindowInfo {
            owner: TargetBinding { pid, start_time: 1 },
            rect,
            on_screen: true,
        }
    }
    fn t(pid: u32) -> TargetBinding {
        TargetBinding { pid, start_time: 1 }
    }
    fn el(title: &str) -> AxElement {
        AxElement {
            n: Some(1),
            role: "button".into(),
            title: Some(title.into()),
            label: None,
            placeholder: None,
            id: None,
            value: None,
            enabled: None,
            x: 0,
            y: 0,
            w: 10,
            h: 10,
        }
    }

    #[test]
    fn a_moved_window_makes_the_frame_stale() {
        let then = target_rects(&[w(7, [0.0, 0.0, 800.0, 600.0]), w(9, [5.0, 5.0, 10.0, 10.0])], t(7));
        let same = target_rects(&[w(7, [1.0, 0.0, 800.0, 601.0])], t(7));
        let moved = target_rects(&[w(7, [40.0, 0.0, 800.0, 600.0])], t(7));
        let closed = target_rects(&[], t(7));
        assert!(check_unmoved(&then, &same).is_ok());
        assert!(check_unmoved(&then, &moved).unwrap_err().starts_with("stale_frame"));
        assert!(check_unmoved(&then, &closed).unwrap_err().starts_with("stale_frame"));
    }

    #[test]
    fn a_click_under_another_window_is_refused() {
        let bar = w(2, [100.0, 0.0, 200.0, 50.0]);
        let target = w(7, [0.0, 0.0, 800.0, 600.0]);
        let front_first = [bar, target];
        assert!(check_uncovered(&[(400.0, 300.0)], &front_first, t(7)).is_ok());
        assert!(check_uncovered(&[(150.0, 20.0)], &front_first, t(7)).unwrap_err().starts_with("covered"));
        assert!(check_uncovered(&[(900.0, 20.0)], &front_first, t(7)).unwrap_err().starts_with("covered"));
    }

    #[test]
    fn press_points_are_where_the_button_goes_down() {
        use crate::lines::Button;
        let ev = [
            PlannedEvent::MouseMove { x: 1.0, y: 2.0 },
            PlannedEvent::MouseMove { x: 3.0, y: 4.0 },
            PlannedEvent::MouseDown { button: Button::Left },
            PlannedEvent::MouseUp { button: Button::Left },
            PlannedEvent::KeyDown { key: "a".into() },
        ];
        assert_eq!(action_points(&ev), vec![(3.0, 4.0)]);
    }

    #[test]
    fn own_windows_are_never_targets() {
        assert!(check_not_own(t(42), &[42, 43]).unwrap_err().starts_with("own_window"));
        assert!(check_not_own(t(7), &[42, 43]).is_ok());
    }

    #[test]
    fn risky_names_need_a_local_confirm() {
        for name in ["Send", "Delete message", "Pay now", "Place order", "Move to trash", "Post"] {
            assert!(tier2_element(&el(name)).is_some(), "{name}");
        }
        for name in ["Search", "Sender name", "Settings", "Open", "Sort order", "Payload viewer"] {
            assert!(tier2_element(&el(name)).is_none(), "{name}");
        }
    }

    #[test]
    fn enter_in_a_message_box_counts_as_send() {
        assert!(is_message_field(&el("Write a message…")));
        assert!(!is_message_field(&el("Search")));
        assert!(is_enter(&Line::Press { keys: vec!["enter".into()] }));
        assert!(is_enter(&Line::Press { keys: vec!["ctrl".into(), "Enter".into()] }));
        assert!(!is_enter(&Line::Press { keys: vec!["shift".into(), "enter".into()] }));
        assert!(!is_enter(&Line::Press { keys: vec!["tab".into()] }));
    }

    #[test]
    fn a_local_confirm_is_used_once() {
        let mut c = LocalConfirms::default();
        assert!(!c.take("c1"));
        c.grant("c1");
        assert!(c.take("c1"));
        assert!(!c.take("c1"));
    }
}
