"""Acting while the user speaks, through a real brain session: partial words
(input.text.partial) start safe steps through the safety gate before the
final words arrive; send/delete/pay never start early. No model, no network."""

import asyncio
import json

from test_instant import NoNetwork, ack, client, send


async def next_event(ws, timeout=1.0):
    async with asyncio.timeout(timeout):
        return json.loads(await ws.recv())


async def collect(ws, kind, timeout=1.0, answer=True):
    """Events until `kind` arrives; acknowledges every command on the way."""
    seen = []
    async with asyncio.timeout(timeout):
        while True:
            ev = await next_event(ws, timeout)
            seen.append(ev)
            if answer and ev["type"] == "computer.commands":
                for c in ev["data"]["cmds"]:
                    await ack(ws, c)
            if ev["type"] == kind:
                return ev["data"], seen


def lines(seen):
    return [c["line"] for ev in seen if ev["type"] == "computer.commands" for c in ev["data"]["cmds"]]


async def quiet(ws, seconds):
    """Commands posted within `seconds` (acknowledged)."""
    seen = []
    try:
        async with asyncio.timeout(seconds):
            while True:
                ev = json.loads(await ws.recv())
                seen.append(ev)
                if ev["type"] == "computer.commands":
                    for c in ev["data"]["cmds"]:
                        await ack(ws, c)
    except TimeoutError:
        pass
    return seen


def test_open_runs_before_the_sentence_ends_and_nothing_calls_a_model(monkeypatch):
    net = NoNetwork(monkeypatch)

    async def run():
        async with client("background") as (ws, s):
            await send(ws, "input.text.partial", text="open notepad and")
            _, seen = await collect(ws, "computer.commands")
            assert lines(seen) == ['open "notepad"']
            assert s.spec is not None  # still speaking
            await send(ws, "input.text.partial", text="open notepad and scroll down")
            seen = await quiet(ws, 0.6)
            assert lines(seen) == ["scroll 64 48 0 360"]
            await send(ws, "input.text.append", text="open notepad and scroll down")
            report, seen = await collect(ws, "reflex.report")
            assert lines(seen) == []  # nothing new at the end: both already ran
            assert (report["ran"], report["kept"], report["undone"], report["tier2_early"]) == (2, 2, 0, 0)
            assert report["pass"] is True and report["first_action_before_end_ms"] > 0
            done, _ = await collect(ws, "task.updated", timeout=2)
            await asyncio.wait_for(s.job, 1) if s.job else None
            assert s.spec is None

    asyncio.run(run())
    assert net.calls == []


def test_a_correction_switches_back_and_opens_the_new_app(monkeypatch):
    NoNetwork(monkeypatch)

    async def run():
        async with client("drive") as (ws, s):
            await send(ws, "input.text.partial", text="open chrome")
            seen = await quiet(ws, 0.5)
            assert lines(seen) == ['open "chrome"']
            await send(ws, "input.text.partial", text="open chrome no edge")
            seen = await quiet(ws, 0.6)
            got = lines(seen)
            assert got[0].startswith("press ") and "tab" in got[0]  # back to the app before
            assert got[1:] == ['open "edge"']
            await send(ws, "input.text.append", text="open chrome no edge")
            report, _ = await collect(ws, "reflex.report")
            assert (report["ran"], report["kept"], report["undone"]) == (2, 1, 1)
            assert report["pass"] is False  # 1 of 2 taken back is over the 5% limit
            assert report["undo_failed"] == 0

    asyncio.run(run())


def test_background_never_switches_apps_so_the_undo_is_reported_as_not_taken_back(monkeypatch):
    NoNetwork(monkeypatch)

    async def run():
        async with client("background") as (ws, s):
            await send(ws, "input.text.partial", text="open chrome")
            assert lines(await quiet(ws, 0.5)) == ['open "chrome"']
            await send(ws, "input.text.partial", text="open chrome no edge")
            assert lines(await quiet(ws, 0.6)) == ['open "edge"']  # the switch back was refused
            await send(ws, "input.text.append", text="open chrome no edge")
            report, _ = await collect(ws, "reflex.report")
            assert (report["undone"], report["undo_failed"]) == (1, 1)
            assert "1 could not be taken back" in report["line"]

    asyncio.run(run())


def test_send_never_runs_early_and_goes_to_the_normal_path(monkeypatch):
    NoNetwork(monkeypatch)

    async def run():
        async with client("background") as (ws, s):
            await send(ws, "input.text.partial", text="send the message to anna and")
            seen = await quiet(ws, 0.5)
            assert lines(seen) == []
            await send(ws, "input.text.append", text="send the message to anna")
            report, seen = await collect(ws, "reflex.report")
            assert lines(seen) == []
            assert (report["ran"], report["tier2_heard"], report["tier2_early"]) == (0, 1, 0)
            # Nothing ran early: the whole sentence goes to the planner, which
            # here has no key (no network): an error, never an action.
            err, seen = await collect(ws, "error", timeout=2)
            assert lines(seen) == []

    asyncio.run(run())


def test_partial_words_are_ignored_while_a_task_owns_the_turn_and_in_guide(monkeypatch):
    NoNetwork(monkeypatch)

    async def run():
        async with client("background") as (ws, s):
            s.mode = "guide"  # Guide never acts
            await send(ws, "input.text.partial", text="open notepad and")
            assert lines(await quiet(ws, 0.4)) == [] and s.spec is None
            s.mode = "background"
            s.acting = True  # a Live act owns the turn
            await send(ws, "input.text.partial", text="open notepad and")
            assert lines(await quiet(ws, 0.4)) == [] and s.spec is None
            s.acting = False

    asyncio.run(run())


def test_stop_drops_the_early_steps(monkeypatch):
    NoNetwork(monkeypatch)

    async def run():
        async with client("background") as (ws, s):
            await send(ws, "input.text.partial", text="open notepad and")
            await quiet(ws, 0.3)
            assert s.spec is not None
            await s.stop()
            assert s.spec is None and not s.turn_busy()

    asyncio.run(run())
