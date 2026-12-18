"""Local target matching: "click Save", "click 7", "type hello into Search".

Resolved on the element table the client already sent for the newest frame,
so no screenshot is taken and no model is called (0 brain tokens). The idea
of matching a spoken target against the accessibility list and of numbered
controls comes from OpenSky (MIT, Saad Kamal and Opensky contributors); this
is our own code.

Rules, all of them refusals rather than guesses:
- A name must match exactly one enabled, actionable element. Two Save
  buttons, or none, sends the request to the model instead.
- An exact name beats a partial one; a partial match counts only when it is
  the only one (all spoken words found, in order, at word starts).
- A number means a control in the last "show numbers" list, which is kept for
  NUMBER_TTL_S seconds and only for the table it was made from. An old,
  unknown or out-of-range number is refused with a message, never mapped
  to something else.
- Elements whose names look like secrets, mail addresses, links or long
  digit runs are never match targets.
- Typing needs a field.
"""

from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass

from .commands import MAX_TYPE_CHARS, element_names
from .elements import ACTIONABLE, ElementTable

NUMBER_TTL_S = 20.0
MAX_SHOWN = 30  # numbered controls shown at once
MAX_TARGET_WORDS = 6

FIELD_ROLES = {"field", "combobox", "AXTextField", "AXTextArea", "AXSearchField", "AXComboBox"}
# Words people add after a name ("the Save button"): dropped before matching,
# and used as a role hint when the name alone is not unique.
_ROLE_WORDS = {
    "button": {"button", "AXButton", "AXMenuButton", "AXPopUpButton"},
    "link": {"link", "AXLink"},
    "tab": {"tab", "AXTab"},
    "field": FIELD_ROLES,
    "box": FIELD_ROLES | {"checkbox", "AXCheckBox"},
    "checkbox": {"checkbox", "AXCheckBox"},
    "menu": {"menuitem", "AXMenuItem", "AXMenuButton", "AXPopUpButton"},
    "item": {"menuitem", "AXMenuItem", "cell", "row", "AXCell", "AXRow"},
    "icon": {"button", "AXButton", "link", "AXLink"},
    "option": {"radio", "AXRadioButton", "menuitem", "AXMenuItem"},
}
_UNITS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
_NUMBER_WORDS = {w: i for i, w in enumerate(_UNITS)} | {"twenty": 20, "thirty": 30}
_NUMBER_WORDS |= {f"twenty {u}": 20 + i for i, u in enumerate(_UNITS[1:10], 1)}

_POLITE = re.compile(
    r"^(?:please\s+|hey\s+(?:freefall|astradesk)[,\s]+|(?:freefall|astradesk)[,\s]+|can you\s+|could you\s+)+", re.I
)
_CLICK_VERB = re.compile(r"^(?:click|press|tap|hit|select)(?:\s+on)?\s+(.+)$", re.I)
_NUMBER = re.compile(r"^(?:number\s+|#\s*|no\.?\s+)?(\d{1,3})$", re.I)
_NUMBER_SPOKEN = re.compile(r"^(?:number\s+)?([a-z]+(?:\s+[a-z]+)?)$", re.I)
_SHOW = re.compile(r"^(?:show|display)\s+(?:the\s+)?(?:numbers|numbered\s+controls|control\s+numbers)$", re.I)
_TYPE_INTO = re.compile(r"^(?:type|write|enter)\s+(.+?)\s+(?:in|into|inside)\s+(?:the\s+)?(.+)$", re.I)
_TYPE_IN_FIRST = re.compile(r"^(?:type|write)\s+(?:in|into)\s+(?:the\s+)?(.+?)\s*:\s*(.+)$", re.I)

_SECRETISH = re.compile(r"\d{6,}|@|https?:|www\.|\b(password|passcode|pin|otp|token|secret|cvv|iban|ssn)\b", re.I)


@dataclass(frozen=True)
class ElementIntent:
    kind: str  # el_press | el_type | el_show
    table: str = ""
    n: int = 0  # the element id in `table`
    text: str = ""  # el_type: the text
    what: str = ""  # how the user named it, for messages
    numbers: tuple[tuple[int, int], ...] = ()  # el_show: (shown number, element id)


@dataclass
class Shown:
    """The last numbered list: shown number -> element id in `table`."""

    table: str
    t: float
    numbers: dict[int, int]


class MatchRefused(ValueError):
    """A request that clearly meant a control but cannot be done safely;
    the message is for the user. Nothing ran."""


def _norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s).lower().replace("’", "'")
    s = re.sub(r"[^\w\s']", " ", s)
    return " ".join(s.split())


def _strip_request(text: str) -> str:
    s = _POLITE.sub("", text.strip())
    s = re.sub(r",?\s+please[.!]*$", "", s, flags=re.I)
    return s.strip().rstrip(" .!").strip()


def _target(words: str) -> tuple[str, set[str] | None]:
    """'the Save button' -> ('save', button roles)."""
    w = _norm(words).split()
    while w and w[0] in {"the", "a", "an", "on", "my", "that", "this"}:
        w = w[1:]
    hint = None
    if len(w) >= 2 and w[-1] in _ROLE_WORDS:
        hint = _ROLE_WORDS[w[-1]]
        w = w[:-1]
    return " ".join(w), hint


def _candidates(table: ElementTable, roles: set[str] | None = None):
    for n, el in table.elements.items():
        role = el.get("role")
        if role not in ACTIONABLE or el.get("enabled") is False:
            continue
        if roles is not None and role not in roles:
            continue
        names = [nm for nm in element_names(el) if not _SECRETISH.search(nm)]
        if names:
            yield n, el, [_norm(nm) for nm in names]


# A partial name never picks a control with one of these words: "click send"
# must not press "Send now" or "Send money" because no plain "Send" exists.
_RISKY = re.compile(
    r"\b(send|delete|remove|erase|discard|pay|buy|order|post|publish|submit|sign|transfer|purchase|confirm|reply|forward|share|uninstall|format)\b"
)


def _partial(spoken: list[str], name: str) -> bool:
    """The spoken words are words of `name`, in order (the last may be the
    start of a word), and the name has no risky word."""
    if _RISKY.search(name):
        return False
    words = name.split()
    i = 0
    for j, s in enumerate(spoken):
        last = j == len(spoken) - 1
        while i < len(words) and not (words[i] == s or (last and words[i].startswith(s))):
            i += 1
        if i == len(words):
            return False
        i += 1
    return True


def resolve_name(table: ElementTable, spoken: str, hint: set[str] | None, roles: set[str] | None = None) -> int | None:
    """The one element `spoken` names, or None (none or several)."""
    if not spoken or len(spoken.split()) > MAX_TARGET_WORDS:
        return None
    cands = list(_candidates(table, roles))
    for level in ("exact", "partial"):
        if level == "exact":
            hits = [n for n, _, names in cands if spoken in names]
        else:
            sw = spoken.split()
            hits = [n for n, _, names in cands if any(_partial(sw, nm) for nm in names)]
        hits = list(dict.fromkeys(hits))
        if len(hits) > 1 and hint:
            hits = [n for n in hits if table.elements[n].get("role") in hint]
        if len(hits) == 1:
            return hits[0]
        if len(hits) > 1:
            return None  # several: never guess, and a partial match cannot break the tie
    return None


def _number(words: str) -> int | None:
    m = _NUMBER.match(words.strip())
    if m:
        return int(m.group(1))
    m = _NUMBER_SPOKEN.match(_norm(words))
    if m:
        return _NUMBER_WORDS.get(m.group(1).lower())
    return None


def numbered(table: ElementTable, limit: int = MAX_SHOWN) -> list[tuple[int, int]]:
    """(shown number, element id) for the first `limit` controls in table
    order (the client sorts it top-left first)."""
    out = []
    for n, _, _ in _candidates(table):
        out.append((len(out) + 1, n))
        if len(out) >= limit:
            break
    return out


def match(text: str, table: ElementTable | None, shown: Shown | None, now: float) -> ElementIntent | None:
    """The element request in `text`, or None (send it to the model).

    `now` is on the same clock as `shown.t` (time.monotonic). Raises
    MatchRefused for a number that is old, unknown or from another screen.
    """
    if not isinstance(text, str) or "\n" in text.strip() or len(text) > MAX_TYPE_CHARS + 80:
        return None
    s = _strip_request(text)
    if not s:
        return None
    if _SHOW.match(s):
        if table is None:
            raise MatchRefused("There is no control list for this window yet.")
        nums = numbered(table)
        if not nums:
            raise MatchRefused("This window shows no controls I can number.")
        return ElementIntent("el_show", table=table.table, numbers=tuple(nums), what="numbers")
    if table is None:
        return None

    if m := (_TYPE_IN_FIRST.match(s)):
        target_words, body = m.group(1), m.group(2)
    elif m := _TYPE_INTO.match(s):
        body, target_words = m.group(1), m.group(2)
    else:
        m = None
    if m:
        body = body.strip()
        if len(body) >= 2 and body[0] == body[-1] and body[0] in "\"'":
            body = body[1:-1]
        if not body or len(body) > MAX_TYPE_CHARS or not body.isprintable():
            return None
        spoken, hint = _target(target_words)
        n = resolve_name(table, spoken, hint, roles=FIELD_ROLES)
        if n is None:
            return None
        return ElementIntent("el_type", table=table.table, n=n, text=body, what=spoken)

    m = _CLICK_VERB.match(s)
    if not m:
        return None
    rest = m.group(1).strip()
    k = _number(rest)
    if k is not None:
        fresh = shown is not None and now - shown.t <= NUMBER_TTL_S
        if fresh and shown.table == table.table:
            n = shown.numbers.get(k)
            if n is None or n not in table.elements:
                raise MatchRefused(f"There is no number {k} on screen.")
            return ElementIntent("el_press", table=table.table, n=n, what=f"number {k}")
        # No list for this screen: a control may be named "7" (a keypad).
        spoken, hint = _target(rest)
        n = resolve_name(table, spoken, hint)
        if n is not None:
            return ElementIntent("el_press", table=table.table, n=n, what=spoken)
        if fresh:
            raise MatchRefused("The screen changed since the numbers were shown. Say “show numbers” again.")
        raise MatchRefused("Say “show numbers” first, then the number, or say the control's name.")
    spoken, hint = _target(rest)
    n = resolve_name(table, spoken, hint)
    if n is None:
        return None
    return ElementIntent("el_press", table=table.table, n=n, what=spoken)


def lines(intent: ElementIntent) -> list[str]:
    """Command lines for the intent (parsed later against the same table)."""
    from .commands import quote

    if intent.kind == "el_press":
        return [f"press #{intent.n}"]
    if intent.kind == "el_type":
        return [f"type #{intent.n} {quote(intent.text)}"]
    if intent.kind == "el_show":
        return [f"step {k} #{n} @num{k} keep" for k, n in intent.numbers]
    raise ValueError(f"unknown element intent {intent.kind!r}")
