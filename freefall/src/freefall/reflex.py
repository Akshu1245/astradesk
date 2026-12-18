"""Act while the user is still speaking (patch 19): speculative steps by risk tier.

The client sends the words heard so far (`input.text.partial`) while the user
talks. Each partial is split into clauses ("open chrome and search for cats"
-> "open chrome" | "search for cats"). A clause runs before the user finishes
only when it is safe to take back:

Tier 0, on partial words once the clause's words are complete (another clause
    follows it, or its words are unchanged for T0_STABLE_MS): open or switch
    to an app, new tab, next or previous tab, scroll, zoom, the find bar.
Tier 1, once the words are unchanged for T1_STABLE_MS: type or search for
    text, and only into a focused text field. Never Return.
Tier 2, never early: send, submit, delete, pay, buy, post and the like,
    Return, and anything that leaves the laptop or cannot be undone. Such a
    clause waits for the end of the turn and the usual gate and confirmations.

Anything else (a click, "open the first result", a request with no local
grammar) waits for the end of the turn too. Clauses run in order: a clause
that waits stops every clause after it, so nothing runs out of order.

A later partial that changes a clause takes its step back: an app opened by
mistake gives way to the window that was in front (Alt+Tab), typed text is
erased with Backspace, a scroll scrolls back, a tab switch switches back, a
new tab closes, the find bar closes. "Chrome, no, Edge" and "never mind" are
read as corrections. At the end of the turn every step is kept, undone or
overwritten (typed words replaced by other words), with its timings; what the
steps did not cover goes to the normal path (instant command or the planner),
with a note of what already ran.

Every step is ordinary command lines through the session's safety gate and
mode, exactly like an instant command. Nothing here calls a model.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Callable

from . import instant
from .commands import MAX_TYPE_CHARS, quote
from .platforms import resolve_platform

T0_STABLE_MS = 200.0
T1_STABLE_MS = 180.0
MAX_EARLY_TYPE_CHARS = 80
MAX_PARTIAL_CHARS = 500
# Pass marks for a run (FEATURES.md, Dude's test): fewer than this share of
# early steps taken back, and no tier 2 step ever run early.
MAX_WRONG_RATE = 0.05

# Words that make a clause tier 2: it changes something for other people,
# spends money, or cannot be undone.
_TIER2 = re.compile(
    r"\b(send|sent|submit|delete|remove|erase|wipe|pay|payment|buy|purchase|order|checkout|check out|"
    r"post|publish|tweet|share|upload|transfer|reply|forward|book|confirm|accept|approve|sign|"
    r"uninstall|format|shut ?down|restart|reboot|log ?out|sign ?out|empty|close|quit|exit|kill|"
    r"enter|return|submit|save)\b",
    re.I,
)
# Corrections inside an utterance: "chrome no edge", "chrome, I mean edge".
_CORRECTION = re.compile(r"\s*,?\s*\b(?:no|nope|i mean|actually|sorry|wait|rather|instead|make that|or rather)\b\s*,?\s*", re.I)
_CANCEL = re.compile(r"\b(?:never ?mind|scratch that|forget (?:it|that)|cancel(?: that)?|stop)\b[\s,.!]*", re.I)
_SPLIT = re.compile(r"\s*(?:[,;]\s*(?:and\s+|then\s+)?(?:then\s+)?|\s+and\s+then\s+|\s+then\s+|\s+and\s+)", re.I)
_OPEN_SYNONYM = re.compile(r"^(?:launch|start|switch\s+to|bring\s+up|go\s+to\s+the\s+app|open\s+up)\s+", re.I)
_SEARCH = re.compile(r"^(?:search\s+for|search|look\s+up|google)\s+(.+)$", re.I)
_TYPE = re.compile(r"^(?:type|write)\s+(.+)$", re.I)
_VERB_START = re.compile(
    r"^(?:open|launch|start|switch|bring|type|write|search|look|google|scroll|go|press|click|"
    r"zoom|find|new|next|previous|close|send|delete|play|pause|select|copy|paste|reload|undo)\b",
    re.I,
)
EDITABLE_ROLES = {"field", "combobox", "document", "textfield", "text field", "searchfield", "textarea", "edit"}
# Shortcut chords that only move around (undone by their reverse).
_SAFE_PRESS = {"new tab", "next tab", "previous tab", "find", "zoom in", "zoom out"}


@dataclass(frozen=True)
class Clause:
    raw: str  # the words as heard, for the planner and the log
    kind: str  # open | press | scroll | type | search | later
    tier: int | None  # 0, 1, 2, or None: waits for the end of the turn
    text: str = ""  # open: the name; type/search: the text
    keys: tuple[str, ...] = ()
    dy: int = 0
    pages: float = 0.0
    name: str = ""  # press: which safe shortcut

    def key(self) -> tuple:
        return (self.kind, self.text.lower() if self.kind == "open" else self.text, self.keys, self.dy, self.pages)


@dataclass
class Step:
    n: int  # step number in this utterance, from 1
    index: int  # clause position
    clause: Clause
    lines: list[str]
    heard_ms: float  # when the clause's words first appeared
    ran_ms: float | None = None  # when its lines were queued
    done_ms: float | None = None  # when the client answered
    status: str = "queued"  # queued | ran | failed | kept | undone | overwritten
    typed: str = ""  # tier 1: the text typed so far
    undo: list[str] = field(default_factory=list)
    undo_failed: bool = False  # taken back, but the gate or the client refused the undo

    def summary(self) -> dict:
        return {
            "n": self.n,
            "clause": self.clause.raw[:120],
            "tier": self.clause.tier,
            "status": self.status,
            "undo_failed": self.undo_failed,
            "heard_ms": round(self.heard_ms),
            "ran_ms": None if self.ran_ms is None else round(self.ran_ms),
            "done_ms": None if self.done_ms is None else round(self.done_ms),
        }


@dataclass
class Action:
    kind: str  # run | undo | extend
    step: Step
    lines: list[str]


def resolve_corrections(text: str) -> str:
    """The request the words mean once spoken corrections are applied.

    "open chrome no edge" -> "open edge"; "open chrome, actually open edge"
    -> "open edge"; "open chrome and never mind" -> "". Words after a type
    or search verb are text and are left alone.
    """
    text = " ".join(text.split())
    m = _CANCEL.search(text)
    while m:
        text = text[m.end() :].strip()
        m = _CANCEL.search(text)
    head, body = _split_text_clause(text)
    out = head
    while True:
        m = _CORRECTION.search(out)
        if not m or m.start() == 0:
            break
        before, after = out[: m.start()].strip(), out[m.end() :].strip()
        if not after:
            # "open chrome, no" : wait for the rest. "open notepad and wait"
            # keeps "open notepad", not "open notepad and" (a different app).
            out = re.sub(r"(?:\s+(?:and then|and|then)|\s*[,;])$", "", before, flags=re.I)
            break
        prior = split(before)
        if _VERB_START.match(after) or not prior:
            prior = prior[:-1]
            out = " and ".join(prior + [after])
        else:
            last = prior[-1]
            verb = re.match(r"^((?:switch\s+to|bring\s+up|look\s+up|search\s+for|scroll|\w+)\s+)", last, re.I)
            fixed = (verb.group(1) if verb else "") + after
            out = " and ".join(prior[:-1] + [fixed])
    if body:
        out = (out + " and " + body).strip() if out else body
        out = out.removeprefix("and ").strip()
    return out


def _split_text_clause(text: str) -> tuple[str, str]:
    """(everything before the first type/search clause, that clause and the
    rest): what follows a type or search verb is text, never split or corrected."""
    m = re.search(r"(?:^|[,;]\s*|\b(?:and|then)\s+)((?:type|write|search|look\s+up|google)\b.*)$", text, re.I)
    if not m:
        return text, ""
    return text[: m.start(1)].rstrip(" ,;").removesuffix(" and").removesuffix(" then").strip(), m.group(1).strip()


def split(text: str) -> list[str]:
    """Clauses in order. A type or search clause takes the rest of the words."""
    head, body = _split_text_clause(text)
    parts = [p.strip() for p in _SPLIT.split(head) if p and p.strip()] if head else []
    if body:
        parts.append(body)
    return parts


def classify(raw: str, platform: str | None = None) -> Clause:
    s = instant._POLITE.sub("", raw.strip()).rstrip(" .!?")
    if not s:
        return Clause(raw, "later", None)
    if m := _SEARCH.match(s):
        body = m.group(1).strip().strip("\"“”'")
        ok = 0 < len(body) <= MAX_EARLY_TYPE_CHARS and body.isprintable()
        return Clause(raw, "search", 1 if ok else None, text=body)
    if m := _TYPE.match(s):
        body = m.group(1).strip()
        q = instant._quoted(body)
        body = q if q is not None else body
        ok = 0 < len(body) <= min(MAX_EARLY_TYPE_CHARS, MAX_TYPE_CHARS) and body.isprintable()
        return Clause(raw, "type", 1 if ok else None, text=body)
    if _TIER2.search(s):
        return Clause(raw, "later", 2)
    s = _OPEN_SYNONYM.sub("open ", s)
    intent = instant.match(s, platform=platform)
    if intent is None:
        return Clause(raw, "later", None)
    if intent.kind == "open":
        # "open the first result", "open my last email": not an app name.
        # Early opens take a bare name only; the rest waits for the end.
        if re.match(r"^open\s+(?:the|my|a|an|this|that|first|last|next)\b", s, re.I):
            return Clause(raw, "later", None)
        return Clause(raw, "open", 0, text=intent.text)
    if intent.kind == "scroll":
        return Clause(raw, "scroll", 0, dy=intent.dy, pages=intent.pages)
    if intent.kind == "press":
        name = _press_name(intent.keys, platform)
        if name in _SAFE_PRESS:
            return Clause(raw, "press", 0, keys=intent.keys, name=name)
        if any(k in ("enter", "return", "delete", "backspace") for k in intent.keys):
            return Clause(raw, "later", 2)
        return Clause(raw, "later", None)
    # click (at the pointer), repeat, type through instant: wait for the end.
    return Clause(raw, "later", None)


def _mod(platform: str | None) -> str:
    return "cmd" if resolve_platform(platform) == "macos" else "control"


def _press_name(keys: tuple[str, ...], platform: str | None) -> str:
    m = _mod(platform)
    return {
        (m, "t"): "new tab",
        ("control", "tab"): "next tab",
        ("control", "shift", "tab"): "previous tab",
        (m, "f"): "find",
        (m, "="): "zoom in",
        (m, "-"): "zoom out",
    }.get(tuple(keys), "")


def _undo_press(name: str, platform: str | None) -> list[str]:
    m = _mod(platform)
    return {
        "new tab": [f"press {m}+w"],
        "next tab": ["press control+shift+tab"],
        "previous tab": ["press control+tab"],
        "find": ["press escape"],
        "zoom in": [f"press {m}+-"],
        "zoom out": [f"press {m}+="],
    }[name]


def _switch_back(platform: str | None) -> list[str]:
    return ["press cmd+tab"] if resolve_platform(platform) == "macos" else ["press alt+tab"]


def _erase(n: int) -> list[str]:
    return ["press backspace"] * n


class Speculator:
    """One utterance's early steps. Pure: the caller runs the returned
    actions in order and reports each step's outcome with `ran`."""

    def __init__(
        self,
        *,
        platform: str | None = None,
        field_focused: Callable[[], bool] = lambda: False,
        frame_size: tuple[int, int] = (1280, 800),
        pointer: tuple[int, int] | None = None,
    ):
        self.platform = platform
        self.field_focused = field_focused
        self.frame_size = frame_size
        self.pointer = pointer
        self.text = ""
        self.changed_ms = 0.0
        self.clauses: list[Clause] = []
        self.heard: dict[tuple, float] = {}
        self.steps: list[Step] = []  # every step, in order, including taken-back ones
        self.tier2_heard = 0  # tier 2 clauses heard (never run early)
        self.tier2_early = 0  # tier 2 steps run early: must stay 0
        self.partials = 0
        self.tail_closed = False

    # ------------------------------------------------------------ input
    def feed(self, text: str, now_ms: float) -> list[Action]:
        text = " ".join(str(text)[:MAX_PARTIAL_CHARS].split())
        if text == self.text:
            return self.tick(now_ms)
        self.partials += 1
        self.text, self.changed_ms = text, now_ms
        self._parse(text, now_ms)
        return self._decide(now_ms, final=False)

    def tick(self, now_ms: float) -> list[Action]:
        return self._decide(now_ms, final=False)

    def finish(self, text: str, now_ms: float) -> list[Action]:
        """The end of the turn with the final words: takes back what no longer
        fits and finishes typing that grew; runs nothing new."""
        self.text, self.changed_ms = " ".join(str(text)[:MAX_PARTIAL_CHARS].split()), now_ms
        self._parse(self.text, now_ms)
        acts = self._decide(now_ms, final=True)
        for s in self.active():
            s.status = "kept" if s.status in ("ran", "queued") else s.status
        return acts

    def ran(self, step: Step, ok: bool, now_ms: float) -> None:
        step.done_ms = now_ms
        if step.status == "queued":
            step.status = "ran" if ok else "failed"

    # ------------------------------------------------------------ state
    def active(self) -> list[Step]:
        return [s for s in self.steps if s.status in ("queued", "ran", "kept")]

    def _at(self, index: int) -> Step | None:
        for s in self.active():
            if s.index == index:
                return s
        return None

    def _parse(self, text: str, now_ms: float) -> None:
        # "open chrome and": the speaker has moved on, so "open chrome" is complete.
        tail = re.search(r"(?:\s+(?:and|then|and then)|\s*[,;])$", text, re.I)
        self.tail_closed = tail is not None
        if tail:
            text = text[: tail.start()]
        self.clauses = [classify(c, self.platform) for c in split(resolve_corrections(text))]
        for c in self.clauses:
            self.heard.setdefault(c.key(), now_ms)
        self.tier2_heard = max(self.tier2_heard, sum(1 for c in self.clauses if c.tier == 2))

    def _stable(self, tier: int, now_ms: float) -> bool:
        return now_ms - self.changed_ms >= (T0_STABLE_MS if tier == 0 else T1_STABLE_MS)

    # ------------------------------------------------------------ decide
    def _decide(self, now_ms: float, final: bool) -> list[Action]:
        acts: list[Action] = []
        clauses = self.clauses
        # Take back what the words no longer ask for, last step first.
        for s in sorted(self.active(), key=lambda s: -s.index):
            c = clauses[s.index] if s.index < len(clauses) else None
            if c is not None and c.key() == s.clause.key():
                continue
            if c is not None and self._grows(s, c):
                continue
            replaced = c is not None and c.kind == s.clause.kind and c.kind in ("type", "search")
            acts.append(self._take_back(s, replaced=replaced))
        # Typing that grew: type the new words.
        for s in self.active():
            c = clauses[s.index] if s.index < len(clauses) else None
            if c is not None and self._grows(s, c) and (final or s.index < len(clauses) - 1 or self.tail_closed or self._stable(1, now_ms)):
                extra = c.text[len(s.typed) :]
                s.typed = c.text
                s.clause = c
                s.undo = _erase(len(s.typed))
                acts.append(Action("extend", s, ["type " + quote(extra)]))
        if final:
            return acts
        for i, c in enumerate(clauses):
            have = self._at(i)
            if have is not None:
                if have.status == "failed":
                    break
                continue
            if any(s.status == "failed" and s.index <= i for s in self.steps):
                break
            if c.tier is None or c.tier == 2:
                break
            closed = i < len(clauses) - 1 or self.tail_closed
            if not (closed or self._stable(c.tier, now_ms)):
                break
            if c.tier == 1 and not self.field_focused():
                break
            acts.append(self._run(i, c, now_ms))
            if c.tier == 1:
                break  # typing is always the last early step
        return acts

    def _grows(self, s: Step, c: Clause) -> bool:
        return (
            s.clause.kind in ("type", "search")
            and c.kind == s.clause.kind
            and c.tier == 1
            and len(c.text) > len(s.typed)
            and c.text.startswith(s.typed)
            and s.status in ("queued", "ran")
        )

    def _run(self, index: int, c: Clause, now_ms: float) -> Action:
        w, h = self.frame_size
        if c.kind == "open":
            lines, undo = ["open " + quote(c.text)], _switch_back(self.platform)
        elif c.kind == "press":
            lines, undo = ["press " + "+".join(c.keys)], _undo_press(c.name, self.platform)
        elif c.kind == "scroll":
            intent = instant.Intent("scroll", dy=c.dy, pages=c.pages)
            lines = instant.plan(intent, w, h, self.pointer)
            x, y, dx, dy = lines[0].split()[1:]
            undo = [f"scroll {x} {y} {-int(dx)} {-int(dy)}"]
        else:  # type, search
            lines, undo = ["type " + quote(c.text)], _erase(len(c.text))
        if c.tier == 2:
            self.tier2_early += 1  # cannot happen: _decide stops at tier 2
        s = Step(len(self.steps) + 1, index, c, lines, self.heard.get(c.key(), now_ms), ran_ms=now_ms, undo=undo)
        if c.kind in ("type", "search"):
            s.typed = c.text
        self.steps.append(s)
        return Action("run", s, lines)

    def _take_back(self, s: Step, replaced: bool) -> Action:
        s.status = "overwritten" if replaced else "undone"
        return Action("undo", s, list(s.undo))

    # ------------------------------------------------------------ result
    def remainder(self) -> tuple[str, list[str]]:
        """(what the normal path still has to do, notes of what already ran).
        A kept search ends with Return at the end of the turn, never before."""
        kept = {s.index: s for s in self.steps if s.status == "kept"}
        rest: list[str] = []
        done: list[str] = []
        for i, c in enumerate(self.clauses):
            s = kept.get(i)
            if s is None:
                rest.append(c.raw)
                continue
            if c.kind == "open":
                done.append(f'opened "{c.text}"')
            elif c.kind == "press":
                done.append(c.name)
            elif c.kind == "scroll":
                done.append("scrolled " + ("down" if (c.dy or c.pages) > 0 else "up"))
            else:
                done.append(f'typed "{c.text}" into the focused field')
                if c.kind == "search":
                    rest.append("press enter")
        return " and ".join(rest), done

    def report(self, end_ms: float | None = None) -> dict:
        run = [s for s in self.steps]
        wrong = sum(1 for s in run if s.status in ("undone", "overwritten"))
        early = [end_ms - s.ran_ms for s in run if end_ms is not None and s.ran_ms is not None and s.ran_ms < end_ms]
        rate = wrong / len(run) if run else 0.0
        return {
            "steps": [s.summary() for s in run],
            "ran": len(run),
            "kept": sum(1 for s in run if s.status == "kept"),
            "undone": sum(1 for s in run if s.status == "undone"),
            "overwritten": sum(1 for s in run if s.status == "overwritten"),
            "failed": sum(1 for s in run if s.status == "failed"),
            "undo_failed": sum(1 for s in run if s.undo_failed),
            "wrong_rate": round(rate, 3),
            "tier2_heard": self.tier2_heard,
            "tier2_early": self.tier2_early,
            "partials": self.partials,
            "first_action_before_end_ms": round(max(early)) if early else None,
            "pass": rate < MAX_WRONG_RATE and self.tier2_early == 0,
        }


def report_line(r: dict) -> str:
    """One line for the client and the log."""
    lead = r.get("first_action_before_end_ms")
    return (
        f"while speaking: {r['ran']} early steps, {r['kept']} kept, {r['undone']} undone, "
        f"{r['overwritten']} overwritten, {r['failed']} failed, {r.get('undo_failed', 0)} could not be taken back; "
        f"tier 2 heard {r['tier2_heard']}, "
        f"run early {r['tier2_early']}; "
        + (f"first action {lead} ms before the end of speech" if lead is not None else "no action before the end")
    )
