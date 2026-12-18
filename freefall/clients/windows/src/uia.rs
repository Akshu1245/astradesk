//! UI Automation elements to the core's normalized accessibility nodes. Pure:
//! the real backend reads these fields with IUIAutomation (cached properties,
//! a cache request scoped to the target's top-level windows) and hands them
//! here, so the mapping and the privacy rules are tested on any OS.

use freefall_client_core::backend::AxAction;
use freefall_client_core::privacy::{AxNode, TargetBinding};
use freefall_client_core::protocol::AxElement;

/// UIA_*ControlTypeId values.
pub mod control {
    pub const BUTTON: i32 = 50000;
    pub const CHECK_BOX: i32 = 50002;
    pub const COMBO_BOX: i32 = 50003;
    pub const EDIT: i32 = 50004;
    pub const HYPERLINK: i32 = 50005;
    pub const IMAGE: i32 = 50006;
    pub const LIST_ITEM: i32 = 50007;
    pub const MENU_ITEM: i32 = 50011;
    pub const RADIO_BUTTON: i32 = 50013;
    pub const SLIDER: i32 = 50015;
    pub const SPINNER: i32 = 50016;
    pub const TAB_ITEM: i32 = 50019;
    pub const TEXT: i32 = 50020;
    pub const TREE_ITEM: i32 = 50024;
    pub const DATA_ITEM: i32 = 50029;
    pub const DOCUMENT: i32 = 50030;
    pub const SPLIT_BUTTON: i32 = 50031;
    pub const WINDOW: i32 = 50032;
}

pub fn role(control_type: i32) -> &'static str {
    use control::*;
    match control_type {
        BUTTON | SPLIT_BUTTON => "button",
        EDIT => "field",
        DOCUMENT => "document", // a whole page or document: not a text field for the focus floor
        HYPERLINK => "link",
        TAB_ITEM => "tab",
        MENU_ITEM => "menuitem",
        DATA_ITEM => "cell",
        LIST_ITEM | TREE_ITEM => "row",
        CHECK_BOX => "checkbox",
        RADIO_BUTTON => "radio",
        COMBO_BOX => "combobox",
        SLIDER | SPINNER => "slider",
        TEXT => "text",
        IMAGE => "image",
        WINDOW => "window",
        _ => "group",
    }
}

/// UIA_*PropertyId values the backend's one cache request holds. The value
/// (ValuePattern.Value) is deliberately not cached: it is read afterwards for
/// text fields only, and never for a password field or anything under it.
pub mod property {
    pub const BOUNDING_RECTANGLE: i32 = 30001;
    pub const PROCESS_ID: i32 = 30002;
    pub const CONTROL_TYPE: i32 = 30003;
    pub const NAME: i32 = 30005;
    pub const IS_ENABLED: i32 = 30010;
    pub const AUTOMATION_ID: i32 = 30011;
    pub const HELP_TEXT: i32 = 30013;
    pub const IS_PASSWORD: i32 = 30019;

    pub const CACHED: [i32; 8] = [
        BOUNDING_RECTANGLE,
        PROCESS_ID,
        CONTROL_TYPE,
        NAME,
        IS_ENABLED,
        AUTOMATION_ID,
        HELP_TEXT,
        IS_PASSWORD,
    ];
}

/// Longest field value put in an element table.
pub const MAX_VALUE_CHARS: usize = 200;

/// Is the value of this element read for the table? Text fields and combo
/// boxes only, never a password field, never anything under one.
pub fn reads_value(control_type: i32, is_password: bool, under_password: bool) -> bool {
    !is_password && !under_password && matches!(control_type, control::EDIT | control::COMBO_BOX)
}

/// A field value as the table holds it: at most MAX_VALUE_CHARS characters.
pub fn clip_value(v: &str) -> String {
    v.chars().take(MAX_VALUE_CHARS).collect()
}

/// The control patterns an element supports, asked at act time.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct Patterns {
    pub invoke: bool,
    pub toggle: bool,
    pub selection_item: bool,
    pub expand_collapse: bool,
    pub value: bool,
    /// LegacyIAccessiblePattern: classic Win32 controls that offer none of
    /// the patterns above still have a default action (from public #75).
    pub default_action: bool,
}

/// The UIA properties the backend caches for each element.
#[derive(Debug, Clone, Default)]
pub struct UiaElement {
    /// Index of the live IUIAutomationElement in the backend's store.
    pub handle: usize,
    pub patterns: Patterns,
    pub control_type: i32,
    pub name: String,
    pub automation_id: String,
    pub help_text: String,
    /// ValuePattern.Value; never read for password fields.
    pub value: Option<String>,
    pub is_enabled: bool,
    /// UIA_IsPasswordPropertyId.
    pub is_password: bool,
    pub process_id: u32,
    /// BoundingRectangle mapped to frame pixels by the backend.
    pub rect: [i64; 4],
    pub children: Vec<UiaElement>,
}

fn non_empty(s: &str) -> Option<String> {
    (!s.trim().is_empty()).then(|| s.to_string())
}

/// `start_time` answers the start time of a pid (GetProcessTimes), so each
/// node carries the app instance it belongs to and the core can drop nodes
/// of any other process.
pub fn to_ax(e: &UiaElement, start_time: &dyn Fn(u32) -> Option<u64>) -> AxNode {
    AxNode {
        role: role(e.control_type).to_string(),
        title: non_empty(&e.name),
        label: non_empty(&e.help_text),
        placeholder: None,
        id: non_empty(&e.automation_id),
        value: if e.is_password { None } else { e.value.clone() },
        enabled: e.is_enabled,
        secure: e.is_password,
        owner: start_time(e.process_id).map(|start_time| TargetBinding {
            pid: e.process_id,
            start_time,
        }),
        rect: e.rect,
        children: if e.is_password {
            Vec::new()
        } else {
            e.children.iter().map(|c| to_ax(c, start_time)).collect()
        },
    }
}

/// A BoundingRectangle (`[left, top, width, height]` in screen pixels) to
/// pixels of the frame that shows `region` (global points; on Windows the
/// client is per-monitor DPI aware, so points are physical pixels) at `frame`.
pub fn frame_rect(screen: [f64; 4], region: [f64; 4], frame: [u32; 2]) -> [i64; 4] {
    let sx = frame[0] as f64 / region[2];
    let sy = frame[1] as f64 / region[3];
    [
        ((screen[0] - region[0]) * sx).round() as i64,
        ((screen[1] - region[1]) * sy).round() as i64,
        (screen[2] * sx).round() as i64,
        (screen[3] * sy).round() as i64,
    ]
}

/// The live element the session picked from the table: walked with the same
/// rules as the table (other processes and password subtrees skipped), same
/// role and names, rect within a pixel. None when it is gone.
pub fn locate<'a>(
    roots: &'a [UiaElement],
    el: &AxElement,
    start_time: &dyn Fn(u32) -> Option<u64>,
    target: TargetBinding,
) -> Option<&'a UiaElement> {
    fn walk<'a>(
        e: &'a UiaElement,
        el: &AxElement,
        start_time: &dyn Fn(u32) -> Option<u64>,
        target: TargetBinding,
    ) -> Option<&'a UiaElement> {
        if e.is_password || start_time(e.process_id) != Some(target.start_time) || e.process_id != target.pid {
            return None;
        }
        let n = to_ax(
            &UiaElement {
                children: Vec::new(),
                ..e.clone()
            },
            start_time,
        );
        let close = |a: i64, b: i64| (a - b).abs() <= 1;
        if n.role == el.role
            && (n.title.as_ref(), n.label.as_ref(), n.id.as_ref())
                == (el.title.as_ref(), el.label.as_ref(), el.id.as_ref())
            && close(n.rect[0], el.x)
            && close(n.rect[1], el.y)
            && close(n.rect[2], el.w)
            && close(n.rect[3], el.h)
        {
            return Some(e);
        }
        e.children.iter().find_map(|c| walk(c, el, start_time, target))
    }
    roots.iter().find_map(|r| walk(r, el, start_time, target))
}

/// What the backend does through UI Automation for one action.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum UiaAct {
    Invoke,
    Toggle,
    Select,
    Expand,
    /// LegacyIAccessiblePattern.DoDefaultAction: the last press fallback.
    DefaultAction,
    Focus,
    /// ValuePattern.SetValue with the whole new value.
    SetValue(String),
}

impl UiaAct {
    /// `observed.via` for the result.
    pub fn via(&self) -> &'static str {
        match self {
            UiaAct::Invoke | UiaAct::Toggle | UiaAct::Select | UiaAct::Expand | UiaAct::DefaultAction => "ax-press",
            UiaAct::Focus => "ax-focus",
            UiaAct::SetValue(_) => "ax-value",
        }
    }
}

/// Pick the pattern for an action, without the pointer. `current` is the
/// field's ValuePattern.Value read just before (never for a password field);
/// typed text is appended to it.
pub fn plan_act(e: &UiaElement, action: &AxAction, current: Option<&str>) -> Result<UiaAct, String> {
    if e.is_password {
        return Err("bad_command: secure text fields are never read or typed by element".into());
    }
    let p = e.patterns;
    let field = matches!(role(e.control_type), "field" | "combobox" | "document");
    Ok(match action {
        AxAction::Focus => UiaAct::Focus,
        AxAction::Press if p.invoke => UiaAct::Invoke,
        AxAction::Press if p.toggle => UiaAct::Toggle,
        AxAction::Press if p.selection_item => UiaAct::Select,
        AxAction::Press if p.expand_collapse => UiaAct::Expand,
        // "press #N" on a text field focuses it (the planner prompt says so).
        AxAction::Press if field => UiaAct::Focus,
        // Only when no modern pattern is there: one action, chosen here, never a try-and-fall-through.
        AxAction::Press if p.default_action => UiaAct::DefaultAction,
        AxAction::Press => return Err("bad_command: element has no press action".into()),
        AxAction::Insert(text) if p.value => {
            let current = current.ok_or("bad_command: could not read the current field value")?;
            UiaAct::SetValue(format!("{current}{text}"))
        }
        AxAction::Insert(_) => return Err("bad_command: element takes no text".into()),
    })
}

/// Limits of a bounded read: the fallback for apps whose whole tree is too big
/// or too slow to cache in one call (Telegram's chat list, long Qt lists).
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Bounds {
    /// Most elements kept in all.
    pub max_nodes: usize,
    /// Most children kept under one element (the first ones in order: on
    /// screen first when the reader filters off-screen elements out).
    pub max_children: usize,
    pub max_depth: usize,
    /// Stop asking for more children after this; what was read is kept.
    pub deadline_ms: u64,
}

impl Bounds {
    pub const FALLBACK: Bounds = Bounds {
        max_nodes: 500,
        max_children: 60,
        max_depth: 30,
        deadline_ms: 250,
    };
}

/// How a bounded read ended early, if it did.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Cut {
    Nodes,
    Deadline,
}

/// One level of a tree, fetched on demand (one UIA call per element on Windows).
pub trait Levels {
    type Node;
    fn children(&mut self, n: &Self::Node) -> Result<Vec<Self::Node>, String>;
    fn elapsed_ms(&self) -> u64;
}

/// Breadth-first read under `b`: every element of one level before any of the
/// next, so a cut keeps the window's shape (toolbars, the search box, the
/// first rows of a list) instead of one deep list. Returns the nodes in that
/// order with each one's parent index (None for the root), plus how it was
/// cut. A failed child fetch skips that element's children only.
/// Nodes of a bounded read, each with its parent's index.
pub type Read<N> = Vec<(N, Option<usize>)>;

pub fn bounded<L: Levels>(l: &mut L, root: L::Node, b: Bounds) -> (Read<L::Node>, Option<Cut>) {
    let mut out: Read<L::Node> = vec![(root, None)];
    let mut depth = vec![0usize];
    let mut next = 0;
    while next < out.len() {
        if out.len() >= b.max_nodes {
            return (out, Some(Cut::Nodes));
        }
        if l.elapsed_ms() >= b.deadline_ms {
            return (out, Some(Cut::Deadline));
        }
        let d = depth[next];
        if d < b.max_depth
            && let Ok(kids) = l.children(&out[next].0)
        {
            for k in kids.into_iter().take(b.max_children) {
                if out.len() >= b.max_nodes {
                    return (out, Some(Cut::Nodes));
                }
                out.push((k, Some(next)));
                depth.push(d + 1);
            }
        }
        next += 1;
    }
    (out, None)
}

/// Rebuild the tree from a `bounded` read: `nodes[i]` has no children yet and
/// `parents[i]` is its parent's index (None for the root, which is index 0).
/// Children keep the order they were read in.
pub fn assemble(nodes: Vec<UiaElement>, parents: &[Option<usize>]) -> Option<UiaElement> {
    let n = nodes.len();
    if n == 0 || parents.len() != n {
        return None;
    }
    let mut kids: Vec<Vec<usize>> = vec![Vec::new(); n];
    for (i, p) in parents.iter().enumerate().skip(1) {
        if let Some(p) = p
            && *p < i
        {
            kids[*p].push(i);
        }
    }
    let mut slots: Vec<Option<UiaElement>> = nodes.into_iter().map(Some).collect();
    // Children always come after their parent, so filling from the end up
    // finishes every child before its parent takes it.
    for i in (0..n).rev() {
        let mine: Vec<UiaElement> = kids[i].iter().filter_map(|&k| slots[k].take()).collect();
        if let Some(e) = slots[i].as_mut() {
            e.children = mine;
        }
    }
    slots[0].take()
}

/// When a whole-tree read of one window is given up for the bounded read.
/// A window that failed, ran past `SLOW_MS` or hit the node cap once is read
/// bounded from then on, until it closes (its handle leaves the list).
pub const SLOW_MS: u64 = 600;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Why {
    Failed,
    Slow,
    TooBig,
}

pub fn give_up_whole(failed: bool, ms: u64, hit_cap: bool) -> Option<Why> {
    if failed {
        Some(Why::Failed)
    } else if hit_cap {
        Some(Why::TooBig)
    } else if ms > SLOW_MS {
        Some(Why::Slow)
    } else {
        None
    }
}

impl Why {
    pub fn word(self) -> &'static str {
        match self {
            Why::Failed => "whole read failed",
            Why::Slow => "whole read too slow",
            Why::TooBig => "whole read hit the element cap",
        }
    }
}

#[cfg(test)]
mod tests {
    /// A fake tree: node n has `fan(n)` children numbered after it; each
    /// fetch costs `cost` ms on a fake clock.
    struct Fake {
        fan: fn(u32) -> u32,
        cost: u64,
        clock: u64,
        next: u32,
        fail: Option<u32>,
    }
    impl Levels for Fake {
        type Node = u32;
        fn children(&mut self, n: &u32) -> Result<Vec<u32>, String> {
            self.clock += self.cost;
            if self.fail == Some(*n) {
                return Err("timed out".into());
            }
            let k = (self.fan)(*n);
            let first = self.next;
            self.next += k;
            Ok((first..first + k).collect())
        }
        fn elapsed_ms(&self) -> u64 {
            self.clock
        }
    }
    fn fake(fan: fn(u32) -> u32, cost: u64) -> Fake {
        Fake { fan, cost, clock: 0, next: 1, fail: None }
    }


    fn el(name: &str) -> UiaElement {
        UiaElement {
            name: name.into(),
            ..Default::default()
        }
    }

    #[test]
    fn assemble_rebuilds_the_tree_in_read_order() {
        // root -> a, b ; a -> c, d ; b -> e   (breadth-first: root a b c d e)
        let nodes = ["root", "a", "b", "c", "d", "e"].map(el).to_vec();
        let parents = [None, Some(0), Some(0), Some(1), Some(1), Some(2)];
        let t = assemble(nodes, &parents).unwrap();
        let names = |e: &UiaElement| e.children.iter().map(|c| c.name.clone()).collect::<Vec<_>>();
        assert_eq!(names(&t), ["a", "b"]);
        assert_eq!(names(&t.children[0]), ["c", "d"]);
        assert_eq!(names(&t.children[1]), ["e"]);
    }

    #[test]
    fn assemble_refuses_a_bad_list() {
        assert!(assemble(vec![], &[]).is_none());
        assert!(assemble(vec![el("a")], &[None, Some(0)]).is_none());
    }

    #[test]
    fn whole_read_is_given_up_on_failure_slowness_or_the_cap() {
        assert_eq!(give_up_whole(true, 5, false), Some(Why::Failed));
        assert_eq!(give_up_whole(false, 50, true), Some(Why::TooBig));
        assert_eq!(give_up_whole(false, SLOW_MS + 1, false), Some(Why::Slow));
        assert_eq!(give_up_whole(false, 120, false), None);
    }

    #[test]
    fn bounded_read_keeps_inside_the_warm_target() {
        const { assert!(Bounds::FALLBACK.deadline_ms <= 250, "a bounded read must stay under the 300 ms warm target") };
    }

    #[test]
    fn bounded_reads_a_small_tree_whole() {
        // root 0 -> 1,2 ; 1 -> 3,4 ; nothing else
        let mut f = fake(|n| if n < 2 { 2 } else { 0 }, 1);
        let (nodes, cut) = bounded(&mut f, 0, Bounds::FALLBACK);
        assert_eq!(cut, None);
        let got: Vec<(u32, Option<usize>)> = nodes;
        assert_eq!(got, vec![(0, None), (1, Some(0)), (2, Some(0)), (3, Some(1)), (4, Some(1))]);
    }

    #[test]
    fn bounded_caps_a_huge_list_and_keeps_the_rest_of_the_window() {
        // root -> [toolbar 1, chat list 2, search 3]; the chat list has 5,000 rows.
        let mut f = fake(
            |n| match n {
                0 => 3,
                2 => 5000,
                _ => 0,
            },
            1,
        );
        let (nodes, cut) = bounded(&mut f, 0, Bounds::FALLBACK);
        assert_eq!(cut, None);
        assert!(nodes.iter().any(|(n, _)| *n == 3), "the search box survives");
        let rows = nodes.iter().filter(|(_, p)| *p == Some(2)).count();
        assert_eq!(rows, Bounds::FALLBACK.max_children);
        assert!(nodes.len() <= Bounds::FALLBACK.max_nodes);
    }

    #[test]
    fn bounded_stops_at_the_node_limit_breadth_first() {
        let mut f = fake(|_| 10, 0); // endless
        let (nodes, cut) = bounded(&mut f, 0, Bounds::FALLBACK);
        assert_eq!(cut, Some(Cut::Nodes));
        assert_eq!(nodes.len(), Bounds::FALLBACK.max_nodes);
        // every node of depth 1 and 2 came before any of depth 3
        assert!(nodes[..111].iter().all(|(n, _)| *n <= 110));
    }

    #[test]
    fn bounded_keeps_what_it_read_when_time_runs_out() {
        let mut f = fake(|_| 3, 200); // a slow app: 200 ms per level fetch
        let (nodes, cut) = bounded(&mut f, 0, Bounds::FALLBACK);
        assert_eq!(cut, Some(Cut::Deadline));
        assert!(f.clock <= Bounds::FALLBACK.deadline_ms + 200, "at most one fetch past the deadline");
        assert!(nodes.len() >= 4, "root and its children are kept");
    }

    #[test]
    fn bounded_skips_only_the_children_of_an_element_that_fails() {
        let mut f = fake(|n| if n < 3 { 2 } else { 0 }, 1);
        f.fail = Some(1);
        let (nodes, cut) = bounded(&mut f, 0, Bounds::FALLBACK);
        assert_eq!(cut, None);
        assert!(nodes.iter().all(|(_, p)| *p != Some(1)));
        assert!(nodes.iter().any(|(_, p)| *p == Some(2)), "its sibling's children are read");
    }

    use super::*;
    use freefall_client_core::privacy::element_table;

    #[test]
    fn a_document_is_not_a_text_field() {
        // The brain treats "field" as a text field that keeps focus; a
        // Document is a whole web page or document.
        assert_eq!(role(control::DOCUMENT), "document");
        assert_eq!(role(control::EDIT), "field");
    }

    #[test]
    fn maps_controls_and_never_lists_password_fields_or_other_processes() {
        let me = TargetBinding {
            pid: 10,
            start_time: 99,
        };
        let el = |control_type, name: &str, pid, rect| UiaElement {
            control_type,
            name: name.into(),
            is_enabled: true,
            process_id: pid,
            rect,
            ..Default::default()
        };
        let mut pw = el(control::EDIT, "Password", 10, [0, 40, 100, 20]);
        pw.is_password = true;
        pw.value = Some("hunter2".into());
        let mut window = el(control::WINDOW, "Sign in", 10, [0, 0, 400, 300]);
        window.children = vec![
            el(control::EDIT, "User", 10, [0, 10, 100, 20]),
            pw,
            el(control::BUTTON, "OK", 10, [0, 80, 50, 20]),
            el(control::BUTTON, "Injected", 11, [0, 120, 50, 20]),
        ];
        let start = |pid: u32| Some(if pid == 10 { 99 } else { 1 });
        let node = to_ax(&window, &start);
        assert_eq!(node.children[1].value, None);
        let (table, _) = element_table(&[node], me, [400, 300]);
        let names: Vec<_> = table
            .iter()
            .map(|e| (e.role.as_str(), e.title.clone().unwrap()))
            .collect();
        assert_eq!(names, vec![("field", "User".to_string()), ("button", "OK".to_string())]);
        assert_eq!(role(control::SPLIT_BUTTON), "button");
        assert_eq!(role(12345), "group");
    }

    #[test]
    fn rects_map_into_the_frame() {
        // A 2560-wide region shown in a 1280-wide frame, offset by its origin.
        assert_eq!(
            frame_rect([300.0, 200.0, 100.0, 40.0], [100.0, 100.0, 2560.0, 1600.0], [1280, 800]),
            [100, 50, 50, 20]
        );
        assert_eq!(
            frame_rect([0.0, 0.0, 10.0, 10.0], [0.0, 0.0, 100.0, 100.0], [100, 100]),
            [0, 0, 10, 10]
        );
    }

    fn fixture() -> (UiaElement, TargetBinding) {
        let me = TargetBinding {
            pid: 10,
            start_time: 99,
        };
        let mut field = UiaElement {
            handle: 1,
            control_type: control::EDIT,
            name: "Name".into(),
            is_enabled: true,
            process_id: 10,
            rect: [10, 20, 200, 24],
            ..Default::default()
        };
        field.patterns.value = true;
        let mut button = UiaElement {
            handle: 2,
            control_type: control::BUTTON,
            name: "Press me".into(),
            is_enabled: true,
            process_id: 10,
            rect: [10, 100, 90, 30],
            ..Default::default()
        };
        button.patterns.invoke = true;
        let mut pw = UiaElement {
            handle: 3,
            control_type: control::EDIT,
            name: "Press me".into(),
            is_password: true,
            is_enabled: true,
            process_id: 10,
            rect: [10, 100, 90, 30],
            ..Default::default()
        };
        pw.patterns = Patterns {
            invoke: true,
            value: true,
            ..Default::default()
        };
        let window = UiaElement {
            handle: 0,
            control_type: control::WINDOW,
            name: "Fixture".into(),
            is_enabled: true,
            process_id: 10,
            rect: [0, 0, 400, 300],
            children: vec![pw, field, button],
            ..Default::default()
        };
        (window, me)
    }

    #[test]
    fn locate_finds_the_table_element_and_never_a_password_field() {
        let (window, me) = fixture();
        let start = |pid: u32| (pid == 10).then_some(99);
        let (table, _) = element_table(&[to_ax(&window, &start)], me, [400, 300]);
        let button = table.iter().find(|e| e.role == "button").unwrap();
        // The password field has the same name and rect; it is skipped, the button found.
        assert_eq!(
            locate(std::slice::from_ref(&window), button, &start, me)
                .unwrap()
                .handle,
            2
        );
        let mut moved = button.clone();
        moved.y += 5;
        assert!(locate(std::slice::from_ref(&window), &moved, &start, me).is_none());
        let reused = TargetBinding { pid: 10, start_time: 1 };
        assert!(
            locate(std::slice::from_ref(&window), button, &start, reused).is_none(),
            "pid reused"
        );
    }

    #[test]
    fn actions_pick_a_pattern_without_the_pointer() {
        let (window, _) = fixture();
        let [pw, field, button] = [&window.children[0], &window.children[1], &window.children[2]];
        assert_eq!(plan_act(button, &AxAction::Press, None).unwrap(), UiaAct::Invoke);
        assert_eq!(plan_act(button, &AxAction::Focus, None).unwrap().via(), "ax-focus");
        assert!(plan_act(button, &AxAction::Insert("x".into()), None).is_err());
        assert_eq!(plan_act(field, &AxAction::Press, None).unwrap(), UiaAct::Focus);
        let insert = AxAction::Insert("lo".into());
        let set = plan_act(field, &insert, Some("hel")).unwrap();
        assert_eq!((set.via(), set), ("ax-value", UiaAct::SetValue("hello".into())));
        let empty = plan_act(field, &insert, Some("")).unwrap();
        assert_eq!(empty, UiaAct::SetValue("lo".into()));
        assert!(plan_act(field, &insert, None).is_err());
        assert!(plan_act(pw, &AxAction::Insert("secret".into()), None).is_err());
        assert!(plan_act(pw, &AxAction::Press, None).is_err());
        let mut check = UiaElement {
            control_type: control::CHECK_BOX,
            ..Default::default()
        };
        check.patterns.toggle = true;
        assert_eq!(plan_act(&check, &AxAction::Press, None).unwrap(), UiaAct::Toggle);
        let text = UiaElement {
            control_type: control::TEXT,
            ..Default::default()
        };
        assert!(plan_act(&text, &AxAction::Press, None).is_err());
    }

    #[test]
    fn default_action_is_the_last_press_fallback_and_never_for_passwords() {
        // A classic Win32 control with only LegacyIAccessible: pressable without the pointer.
        let mut legacy = UiaElement {
            control_type: control::BUTTON,
            ..Default::default()
        };
        legacy.patterns.default_action = true;
        let act = plan_act(&legacy, &AxAction::Press, None).unwrap();
        assert_eq!((act.via(), act), ("ax-press", UiaAct::DefaultAction));
        // A modern pattern always wins; a text field is still focused, not "pressed".
        legacy.patterns.invoke = true;
        assert_eq!(plan_act(&legacy, &AxAction::Press, None).unwrap(), UiaAct::Invoke);
        let mut field = UiaElement {
            control_type: control::EDIT,
            ..Default::default()
        };
        field.patterns.default_action = true;
        assert_eq!(plan_act(&field, &AxAction::Press, None).unwrap(), UiaAct::Focus);
        // Never on a password field, and never for typing.
        let mut pw = UiaElement {
            control_type: control::EDIT,
            is_password: true,
            ..Default::default()
        };
        pw.patterns.default_action = true;
        assert!(plan_act(&pw, &AxAction::Press, None).is_err());
        let mut other = UiaElement {
            control_type: control::BUTTON,
            ..Default::default()
        };
        other.patterns.default_action = true;
        assert!(plan_act(&other, &AxAction::Insert("x".into()), None).is_err());
    }

    #[test]
    fn values_are_read_for_plain_fields_only() {
        assert!(reads_value(control::EDIT, false, false));
        assert!(!reads_value(control::EDIT, true, false), "password field");
        assert!(!reads_value(control::EDIT, false, true), "under a password field");
        assert!(!reads_value(control::BUTTON, false, false));
        assert!(!reads_value(control::DOCUMENT, false, false), "documents can be huge");
        assert_eq!(clip_value(&"x".repeat(500)).len(), MAX_VALUE_CHARS);
        assert!(
            !property::CACHED.contains(&30045),
            "the value is never in the cache request"
        );
    }
}
