"""Patch 16: check each action on the screen before anything is called done.

After an action runs, the brain looks at what came back from the client, with
no model call:

- `open "X"`: X is the app in front (or, with no app report, the screen
  changed);
- `type "text"` / `type #N "text"`: a field in the new element table holds
  the text (or, with no values in the table, the screen changed);
- a click, a key press, a focus or a drag: the screen changed.

A check that sees no change at all may run the action once more (only a
click, a key press, a focus or an open, and only when the safety gate let it
through without asking the user: retyping or redragging could double the
effect). A check that still fails is told to the planner, and the run can't
end as done until a later check passes.

Scrolls, moves, holds and copies are not checked: no change there is normal
(the end of a list, a hover, the clipboard).
"""

from __future__ import annotations

import unicodedata
from dataclasses import dataclass

from ..commands import Command
from ..elements import ElementTable

APP, TEXT, CHANGE = "app", "text", "change"

_KIND = {
    "open": APP,
    "type": TEXT,
    "el_type": TEXT,
    "click": CHANGE,
    "double": CHANGE,
    "el_press": CHANGE,
    "el_focus": CHANGE,
    "press": CHANGE,
    "drag": CHANGE,
}
# A second try is safe only where a repeat of an action that did nothing
# can't double an effect.
_RETRY = {"open", "click", "el_press", "el_focus", "press"}
NEEDLE_CHARS = 60


def kind(cmd: Command) -> str | None:
    """What to look for after this command, or None for no check."""
    return _KIND.get(cmd.verb)


def retry_safe(cmd: Command) -> bool:
    return cmd.verb in _RETRY


def _norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s)
    return " ".join(s.casefold().split())


@dataclass(frozen=True)
class Check:
    ok: bool
    why: str


def judge(
    cmd: Command,
    *,
    changed: bool,
    front: str | None = None,
    table: ElementTable | None = None,
    same_app=None,
) -> Check:
    """Pass or fail for one action, from what the client showed after it."""
    k = kind(cmd)
    if k == APP:
        name = cmd.args.get("text", "")
        if front and same_app is not None:
            if same_app(name, front):
                return Check(True, f'"{front}" is in front')
            return Check(False, f'"{name}" is not in front (the frontmost app is "{front}")')
        return Check(changed, "the screen changed" if changed else "nothing changed on screen")
    if k == TEXT:
        needle = _norm(cmd.args.get("text", ""))[:NEEDLE_CHARS]
        values = [_norm(el["value"]) for el in (table.elements.values() if table else []) if el.get("value")]
        if needle and values:
            if any(needle in v for v in values):
                return Check(True, "the text is in a field")
            if not changed:
                return Check(False, "nothing changed on screen")
            return Check(False, "the screen changed but no field holds the typed text")
        return Check(changed, "the screen changed" if changed else "nothing changed on screen")
    return Check(changed, "the screen changed" if changed else "nothing changed on screen")
