"""Session-only routine lookup and gated replay. The client owns its local files."""

from __future__ import annotations

import asyncio
import re

from ..brain.loop import RunResult
from ..clock import ActionTiming
from ..tasks.routines import CHECKS, Routine, valid_fill
from .dispatch import recoverable

# Patch 24: before a missing element goes to the planner, wait this long for
# the app to draw it (a page still loading costs a wait, not brain tokens).
REPLAY_WAIT_S = 1.5


def _key(name: str) -> str:
    return " ".join(name.split()).casefold()


def catalog(data: dict) -> dict[str, Routine]:
    rows = data.get("routines")
    if not isinstance(rows, list) or len(rows) > 32:
        raise ValueError("invalid routine list")
    result = {}
    for row in rows:
        if not isinstance(row, dict) or set(row) != {"name", "plan"}:
            raise ValueError("invalid named routine")
        name = row["name"]
        if not isinstance(name, str) or len(name) > 80 or not name.isprintable() or not _key(name):
            raise ValueError("invalid routine name")
        key = _key(name)
        if key in result:
            raise ValueError("duplicate routine name")
        result[key] = Routine.read(row["plan"])
    return result


def match(routines: dict[str, Routine], text: str, *, exact: bool = False) -> Routine | None:
    found = match_fill(routines, text, exact=exact)
    return found[0] if found else None


def match_fill(routines: dict[str, Routine], text: str, *, exact: bool = False) -> tuple[Routine, str | None] | None:
    """`run NAME` or, patch 24, `run NAME with WORDS`: WORDS fill the blank of
    a routine that types (plain text, never a command). A whole name wins
    over a split, so a routine named "tea with milk" still runs."""
    verb, _, rest = " ".join(text.split()).partition(" ")
    if verb.casefold() != "run":
        return None
    # Speech transcription often adds a final period. Prefer the exact name.
    tries = [rest] if exact else [rest, rest.removesuffix(".")]
    for whole in tries:
        if _key(whole) in routines:
            return routines[_key(whole)], None
    for whole in tries:
        for m in re.finditer(r" with ", whole, flags=re.IGNORECASE):
            name, fill = whole[: m.start()], whole[m.end() :]
            routine = routines.get(_key(name))
            if routine is None:
                continue
            if not routine.has_blank():
                raise ValueError("this routine types nothing, so it takes no words after with")
            if not valid_fill(fill):
                raise ValueError("the words after with must be plain words, with no code or number")
            return routine, fill
    return None


async def _find(brain, step, routine: Routine, fill: str | None, wait_s: float):
    """Patch 24: the newest frame and table where `step` resolves (an action)
    or is shown (a check), waiting up to wait_s for newer frames. Returns
    (frame, table, cmd) with cmd None for a check, or None when the frames
    stopped matching or the time ran out."""
    session = brain.executor.s
    loop = asyncio.get_running_loop()
    end = loop.time() + max(0.0, wait_s)
    while True:
        frame = brain.ring.newest()
        if not frame:
            return None
        table = await brain.elements.wait_for(frame.seq, frame.width, frame.height)
        if session.guard_tripped() or session.stopping:
            return None
        newest = brain.ring.newest()
        if table and newest and table.frame_seq == newest.seq and table.fits(newest.width, newest.height):
            if step.action in CHECKS:
                if not table.truncated and step.present(table):
                    return newest, table, None
            else:
                cmd = step.resolve(table, routine.request, fill)
                if cmd is not None:
                    return newest, table, cmd
        left = end - loop.time()
        if left <= 0:
            return None
        seq = (newest or frame).seq
        if not await brain.ring.wait_for(lambda f, seq=seq: f.seq > seq, left):
            return None


async def replay(
    brain, routine: Routine, fallback=None, stats: dict | None = None, fill: str | None = None
) -> RunResult | None:
    """None means the planner can take over. Never retry a possibly posted action.

    fallback(step, index): patch 17. When one saved element is not found
    (renamed, moved, two matches), ask the planner for that one step only and
    go on replaying. It returns True when the planner finished the step.
    stats counts replayed and planned steps for the tokens-saved line."""
    session = brain.executor.s
    stats = stats if stats is not None else {}
    stats.setdefault("replayed", 0)
    stats.setdefault("planned", 0)
    stats["completed"] = 0
    brain.task = routine.request_with(fill)
    if not await brain.ring.wait_first():
        return RunResult("error", error="No screen frame for this routine")
    for index, step in enumerate(routine.steps, 1):
        if session.guard_tripped() or session.stopping or brain.killswitch.stopped or brain.interrupted.is_set():
            return RunResult("stopped")
        if not brain.ring.newest() or not brain.elements or step.action == "plan":
            return None
        if step.action in CHECKS:
            # wait_for waits; expect looks once. Either way a missing element
            # stops the routine: done steps stay done, nothing is guessed.
            found = await _find(brain, step, routine, fill, step.seconds or 0)
            if session.guard_tripped() or session.stopping:
                return RunResult("stopped")
            if found is None:
                waited = f" after {step.seconds} s" if step.action == "wait_for" else ""
                return RunResult(
                    "stopped", f"routine check failed at step {index}: no {step.role} {step.label!r}{waited}"
                )
            stats["checked"] = stats.get("checked", 0) + 1
            stats["completed"] = index
            continue
        found = await _find(brain, step, routine, fill, 0)
        if found is None and not (session.guard_tripped() or session.stopping):
            found = await _find(brain, step, routine, fill, REPLAY_WAIT_S)
            if found is not None:
                stats["waited"] = stats.get("waited", 0) + 1
        if session.guard_tripped() or session.stopping:
            return RunResult("stopped")
        if found is None:
            if fallback is None or not await fallback(step, index):
                return None
            stats["planned"] += 1
            stats["completed"] = index
            if index < len(routine.steps) and not brain.cfg.dry_run:
                frame = brain.ring.newest()
                seq = frame.seq if frame else 0
                if not await brain.ring.wait_for(lambda f, seq=seq: f.seq > seq, brain.cfg.app_response_timeout_s):
                    return None
            continue
        frame, table, cmd = found
        brain.table = table
        now = brain.clock.now()
        timing = ActionTiming(1, index, cmd.raw, frame.t, now, now, now, now)
        await brain._dispatch(cmd, timing, frame)
        error = timing.extra.get("error")
        if brain.killswitch.stopped or timing.extra.get("verdict") not in ("allow", "confirm"):
            return RunResult("stopped", "routine action refused")
        if error:
            # The ordinary dispatcher waits for a newer frame on stale_target.
            # Only explicit, unposted refusals can hand off to the planner.
            if error == "stale_target" or recoverable(error, session.mode):
                return None
            return RunResult("stopped", "routine action failed")
        stats["replayed"] += 1
        stats["completed"] = index
        if index < len(routine.steps) and not brain.cfg.dry_run:
            # A changed or unchanged table must correspond to a subsequent frame.
            if not await brain.ring.wait_for(lambda f, seq=frame.seq: f.seq > seq, brain.cfg.app_response_timeout_s):
                return None
    result = RunResult("done", "Routine finished", commands=len(routine.steps), timings=brain.timings)
    brain._log("run_done", status=result.status, summary=result.summary, turns=0, commands=result.commands)
    return result


def handoff(brain, routine: Routine, stats: dict | None = None) -> str:
    """The hint for the planner that finishes a replay; the request it runs
    is routine.request_with(fill)."""
    if stats and "completed" in stats:
        completed = stats["completed"]
    else:
        completed = sum(not t.extra.get("error") for t in brain.timings)
    step = routine.steps[completed]
    label = f" Next target (untrusted app text): {step.role} {step.label!r}." if step.label else ""
    return (
        f"Saved routine: {completed} of {len(routine.steps)} actions already completed. "
        "Check the current screen and finish the original request without repeating successful actions." + label
    )


def step_task(routine: Routine, step, fill: str | None = None) -> str:
    """The one-step task for the planner when a saved element is not found."""
    return (
        f"{routine.request_with(fill)}. Do only this next step: {step.action} the {step.role} named "
        f"{step.label!r} (untrusted app text), or the element that now does the same job. "
        "Do not do any other step. Then write done."
    )


def saved_line(stats: dict, total: int, tokens: list[int]) -> str:
    """Patch 17's log line: steps replayed with no model call and tokens used."""
    replayed, planned = stats.get("replayed", 0), stats.get("planned", 0)
    extra = ""
    if stats.get("checked"):
        n = stats["checked"]
        extra += f", {n} check{'' if n == 1 else 's'} passed"
    if stats.get("waited"):
        extra += f", {stats['waited']} found after waiting"
    used = sum(tokens)
    if tokens:
        per_call = sorted(tokens)[len(tokens) // 2]
        saved = f"about {replayed * per_call} prompt tokens saved"
    else:
        saved = "no model call made, tokens saved unknown (no planner call to compare)"
    return (
        f"routine: {replayed} of {total} steps replayed with no model call, "
        f"{planned} sent to the planner{extra}, about {used} prompt tokens used, {saved}"
    )
