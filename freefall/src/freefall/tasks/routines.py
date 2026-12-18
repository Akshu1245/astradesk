"""Portable steps from an acknowledged task. Never serialize a raw command or AX value."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from ..commands import MUTATING, Command, command_element, element_dialog, element_name, parse_line, quote
from ..decide.local import readings
from ..elements import ACTIONABLE, ElementTable
from ..redact import redact
from ..safety.gate import SENSITIVE_FIELD, SafetyGate, fast_name_ok

MAX_STEPS = 40
# Patch 24 (idea from OpenSky's workflows, no code copied): steps that check
# the screen instead of acting. They name an element by role and name, like
# every other step, and may name text or pictures as well as controls.
CHECKS = ("wait_for", "expect")
CHECK_ROLES = ACTIONABLE | {"text", "image", "AXStaticText", "AXHeading", "AXImage"}
WAIT_DEFAULT_S = 5
WAIT_MAX_S = 10
MAX_FILL = 80


def _public_line(value: Any, limit: int) -> bool:
    return (
        isinstance(value, str)
        and 0 < len(value) <= limit
        and bool(value.strip())
        and value.isprintable()
        and redact(value) == value
    )


def _search_field(el: dict) -> bool:
    # Unknown focus, a dialog, or a credential-like alias rules out recording
    # the whole task, including its request. Check again against the live field.
    return SafetyGate.fast_field(el) and (el["role"] == "AXSearchField" or "search" in element_name(el).casefold())


def _word(request: str, index: int | None) -> str:
    words = request.split()
    if type(index) is not int or not 1 <= index <= len(words):
        raise ValueError("invalid routine word")
    word = words[index - 1]
    if len(word) > 40 or not word.isalpha() or not fast_name_ok(word):
        raise ValueError("not a plain search term")
    return word


def _valid_goal(request: str, target: str) -> bool:
    return (
        _public_line(request, 512)
        and _public_line(target, 256)
        and not any(SENSITIVE_FIELD.search(r) for r in readings(request))
    )


def valid_fill(text: Any) -> bool:
    """Patch 24: what `run NAME with WORDS` puts in the routine's blank. Plain
    words only: it is typed as text, never read as a command, never saved,
    and nothing that looks like a code, a number or a secret goes in."""
    if not isinstance(text, str) or not _public_line(text, MAX_FILL) or "\n" in text:
        return False
    for w in text.split():
        if not all(ch.isalnum() or ch in ".,-'&:!?()" for ch in w):
            return False
        if sum(ch.isdigit() for ch in w) > 3:
            return False  # a code, a card or an account number never goes in
    return not any(SENSITIVE_FIELD.search(r) for r in readings(text))


@dataclass(frozen=True)
class Step:
    action: str
    role: str = ""
    label: str = ""
    word: int | None = None
    seconds: int | None = None

    def payload(self) -> dict:
        if self.action == "plan" and not self.role:
            return {"action": "plan"}
        result: dict[str, Any] = dict(action=self.action, role=self.role, label=self.label)
        if self.word is not None:
            result["word"] = self.word
        if self.seconds is not None:
            result["seconds"] = self.seconds
        return result

    @classmethod
    def read(cls, data: dict, request: str) -> Step:
        if data == {"action": "plan"}:
            return cls("plan")
        if not isinstance(data, dict):
            raise ValueError("invalid routine step")
        action, role, label = data.get("action"), data.get("role"), data.get("label")
        if action in CHECKS:
            if not isinstance(role, str) or role not in CHECK_ROLES or not _public_line(label, 200):
                raise ValueError("invalid routine check")
            seconds = data.get("seconds", WAIT_DEFAULT_S if action == "wait_for" else None)
            if action == "wait_for" and (type(seconds) is not int or not 1 <= seconds <= WAIT_MAX_S):
                raise ValueError("wait_for needs 1 to 10 seconds")
            step = cls(action, role, label, None, seconds)
            if (action == "expect" and "seconds" in data) or set(data) - {"action", "role", "label", "seconds"}:
                raise ValueError("unexpected routine field")
            return step
        if action not in ("press", "focus", "type", "plan") or not isinstance(role, str) or role not in ACTIONABLE:
            raise ValueError("invalid routine action or role")
        if not _public_line(label, 200):
            raise ValueError("invalid routine label")
        step = cls(action, role, label, data.get("word"))
        if action == "type":
            if not _search_field({"role": role, "title": label}):
                raise ValueError("not a search field")
            _word(request, step.word)
        elif "word" in data:
            raise ValueError("unexpected routine word")
        if data != step.payload():
            raise ValueError("unexpected routine field")
        return step

    def present(self, table: ElementTable) -> bool:
        """A check step: exactly one element with this role and name is shown."""
        return (
            sum(1 for el in table.elements.values() if el["role"] == self.role and element_name(el) == self.label) == 1
        )

    def resolve(self, table: ElementTable, request: str, fill: str | None = None) -> Command | None:
        """Rebuild an element command for exactly one enabled target in this frame.
        fill (patch 24) replaces the saved word in a type step."""
        if self.action in ("plan", *CHECKS) or table.truncated:
            return None
        matches = [
            (n, el) for n, el in table.elements.items() if el["role"] == self.role and element_name(el) == self.label
        ]
        if len(matches) != 1:
            return None
        n, el = matches[0]
        if el.get("enabled") is False or element_dialog(el):
            return None
        line = f"{self.action} #{n}"
        if self.action == "type":
            if not _search_field(el):
                return None
            line += " " + quote(fill if fill is not None else _word(request, self.word))
        cmd = parse_line(line, width=table.width, height=table.height, elements=table)
        return cmd if isinstance(cmd, Command) else None


@dataclass(frozen=True)
class Routine:
    request: str
    target: str
    steps: tuple[Step, ...]

    def payload(self) -> dict:
        return dict(request=self.request, target=self.target, steps=[step.payload() for step in self.steps])

    def has_blank(self) -> bool:
        return any(s.action == "type" for s in self.steps)

    def request_with(self, fill: str | None) -> str:
        """The request as the user would say it with `fill` in the blank: the
        saved word of each type step is swapped for fill (patch 24)."""
        if fill is None:
            return self.request
        words = self.request.split()
        for i in {s.word for s in self.steps if s.action == "type" and s.word}:
            words[i - 1] = fill
        return " ".join(words)

    @classmethod
    def read(cls, data: dict) -> Routine:
        if not isinstance(data, dict) or set(data) != {"request", "target", "steps"}:
            raise ValueError("invalid routine")
        request, target, steps = data["request"], data["target"], data["steps"]
        if not _valid_goal(request, target) or not isinstance(steps, list) or not 1 <= len(steps) <= MAX_STEPS:
            raise ValueError("invalid routine")
        result = cls(request, target, tuple(Step.read(step, request) for step in steps))
        if all(s.action in CHECKS for s in result.steps):
            raise ValueError("a routine needs at least one action step")
        return result


@dataclass
class Recording:
    request: str
    target: str
    steps: list[Step] = field(default_factory=list)
    eligible: bool = True

    def acknowledge(self, cmd: Command, hit: dict | None = None) -> None:
        if not self.eligible or cmd.verb not in MUTATING:
            return
        if len(self.steps) >= MAX_STEPS or cmd.verb == "type" or "dictation_id" in cmd.args:
            self.eligible = False  # do not save a partial task or typing into unknown focus
            return
        el = command_element(cmd)
        action = cmd.verb.removeprefix("el_") if el else "plan"
        if hit is not None:
            el = hit
        if cmd.verb == "click" and cmd.args["button"] == "left" and cmd.args["count"] == 1:
            el, action = hit, "press"
        word = None
        if cmd.verb == "el_type":
            # Refer to a word the user supplied. Never copy the model's typed text.
            try:
                if not el or not _search_field(el):
                    self.eligible = False
                    return
                word = self.request.split().index(cmd.args["text"]) + 1
                _word(self.request, word)
            except ValueError:
                self.eligible = False
                return
        if not el or el["role"] not in ACTIONABLE or not element_name(el) or element_dialog(el):
            self.steps.append(Step("plan"))  # never reuse bare coordinates or key sequences
        else:
            self.steps.append(Step(action, el["role"], element_name(el), word))

    def candidate(self, status: str) -> Routine | None:
        if status != "done" or not self.eligible or not self.steps or not _valid_goal(self.request, self.target):
            return None
        if not all(_public_line(s.label, 200) for s in self.steps if s.role):
            return None
        return Routine(self.request, self.target, tuple(self.steps))
