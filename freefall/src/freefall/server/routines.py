"""Session-only routine lookup and gated replay. The client owns its local files."""

from __future__ import annotations

from ..brain.loop import RunResult
from ..clock import ActionTiming
from ..tasks.routines import Routine
from .dispatch import recoverable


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
    verb, _, name = _key(text).partition(" ")
    if verb != "run":
        return None
    # Speech transcription often adds a final period. Prefer the exact name.
    if exact or name in routines:
        return routines.get(name)
    return routines.get(name.removesuffix("."))


async def replay(brain, routine: Routine, fallback=None, stats: dict | None = None) -> RunResult | None:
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
    brain.task = routine.request
    if not await brain.ring.wait_first():
        return RunResult("error", error="No screen frame for this routine")
    for index, step in enumerate(routine.steps, 1):
        if session.guard_tripped() or session.stopping or brain.killswitch.stopped or brain.interrupted.is_set():
            return RunResult("stopped")
        frame = brain.ring.newest()
        if not frame or not brain.elements or step.action == "plan":
            return None
        table = await brain.elements.wait_for(frame.seq, frame.width, frame.height)
        if session.guard_tripped() or session.stopping:
            return RunResult("stopped")
        frame = brain.ring.newest()
        if not table or not frame or table.frame_seq != frame.seq or not table.fits(frame.width, frame.height):
            return None
        cmd = step.resolve(table, routine.request)
        if cmd is None:
            if fallback is None or not await fallback(step, index):
                return None
            stats["planned"] += 1
            stats["completed"] = index
            if index < len(routine.steps) and not brain.cfg.dry_run:
                seq = (brain.ring.newest() or frame).seq
                if not await brain.ring.wait_for(lambda f, seq=seq: f.seq > seq, brain.cfg.app_response_timeout_s):
                    return None
            continue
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


def step_task(routine: Routine, step) -> str:
    """The one-step task for the planner when a saved element is not found."""
    return (
        f"{routine.request}. Do only this next step: {step.action} the {step.role} named "
        f"{step.label!r} (untrusted app text), or the element that now does the same job. "
        "Do not do any other step. Then write done."
    )


def saved_line(stats: dict, total: int, tokens: list[int]) -> str:
    """Patch 17's log line: steps replayed with no model call and tokens used."""
    replayed, planned = stats.get("replayed", 0), stats.get("planned", 0)
    used = sum(tokens)
    if tokens:
        per_call = sorted(tokens)[len(tokens) // 2]
        saved = f"about {replayed * per_call} prompt tokens saved"
    else:
        saved = "no model call made, tokens saved unknown (no planner call to compare)"
    return (
        f"routine: {replayed} of {total} steps replayed with no model call, "
        f"{planned} sent to the planner, about {used} prompt tokens used, {saved}"
    )
