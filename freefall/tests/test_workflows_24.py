"""Patch 24: saved workflows on teach and replay (idea from OpenSky, no code copied).

`run NAME with WORDS` fills the blank, wait_for and expect check the screen,
and a missing element is waited for briefly before the planner is asked.
The `app` fixture fails the test if any planner is built: every case here
must use 0 brain tokens."""

import asyncio

import pytest

from freefall.server import routines as server_routines
from freefall.tasks.routines import Routine, valid_fill
from test_routine_steps import BUTTON, FIELD, SEND, search
from test_routines import app

RESULTS = dict(n=4, role="AXStaticText", title="Results", x=4, y=40, w=60, h=12)


def plan(*steps, request="Send this"):
    return dict(request=request, target="FixtureApp", steps=list(steps))


def press(label):
    return dict(action="press", role="AXButton", label=label)


def later(client, delay, *elements):
    asyncio.get_running_loop().call_later(delay, lambda: client.frame(*elements))


def test_run_with_words_types_them_instead_of_the_saved_word(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            await client.register()  # "search for Jev": type into Search, press Search
            done = await client.ask("run weekly report with ferry tickets")
            assert done["state"] == "done"
            assert client.lines == ['type #1 "ferry tickets"', "press #2"]
            assert "Jev" not in " ".join(client.lines)
            assert any("2 of 2 steps replayed with no model call" in n for n in done["notes"])

    asyncio.run(run())


def test_words_that_look_like_a_code_or_a_routine_without_a_blank_are_refused(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            await client.register()
            with pytest.raises(ValueError, match="plain words"):
                await client.ask("run weekly report with 4111 1111 1111 1111")
            await client.register(plan(press("Send")), name="send it")
            with pytest.raises(ValueError, match="types nothing"):
                await client.ask("run send it with hello")
            assert client.lines == []

    asyncio.run(run())


def test_a_name_with_the_word_with_still_runs_whole(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            await client.register(plan(press("Send")), name="tea with milk")
            assert (await client.ask("run tea with milk"))["state"] == "done"
            assert client.lines == ["press #3"]

    asyncio.run(run())


def test_wait_for_lets_a_slow_app_catch_up_then_goes_on(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            steps = (press("Search"), dict(action="wait_for", role="AXStaticText", label="Results", seconds=3))
            await client.register(plan(*steps, press("Send")))

            def after_search(c):
                c.frame(FIELD, BUTTON, SEND)  # the page answers, results not drawn yet
                later(c, 0.3, FIELD, BUTTON, SEND, RESULTS)

            client.after = after_search
            done = await client.ask()
            assert done["state"] == "done"
            assert client.lines == ["press #2", "press #3"]
            assert any("1 check passed" in n for n in done["notes"]), done["notes"]

    asyncio.run(run())


def test_expect_stops_the_routine_and_keeps_done_steps(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            await client.register(
                plan(press("Search"), dict(action="expect", role="AXStaticText", label="Results"), press("Send"))
            )
            client.after = lambda c: c.frame(FIELD, BUTTON, SEND)
            done = await client.ask()
            assert done["state"] == "stopped"
            assert client.lines == ["press #2"]  # Send never pressed, Search not undone

    asyncio.run(run())


def test_missing_button_is_waited_for_before_any_brain_call(tmp_path, monkeypatch):
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            await client.register(plan(press("Search"), press("Send")))

            def after_search(c):
                c.frame(FIELD, BUTTON)  # Send not drawn yet
                later(c, 0.3, FIELD, BUTTON, SEND)

            client.after = after_search
            done = await client.ask()
            assert done["state"] == "done"
            assert client.lines == ["press #2", "press #3"]
            assert any("1 found after waiting" in n and "0 sent to the planner" in n for n in done["notes"])

    asyncio.run(run())


@pytest.mark.parametrize(
    "steps",
    [
        [press("Send"), dict(action="wait_for", role="AXStaticText", label="Sent", seconds=0)],
        [press("Send"), dict(action="wait_for", role="AXStaticText", label="Sent", seconds=11)],
        [press("Send"), dict(action="expect", role="AXStaticText", label="Sent", seconds=2)],
        [press("Send"), dict(action="expect", role="group", label="Sent")],
        [dict(action="expect", role="AXButton", label="Send")],  # checks alone do nothing
        [press("Send"), dict(action="expect", role="AXButton", label="Send", line="press #3")],
    ],
)
def test_bad_check_steps_are_refused(steps):
    with pytest.raises(ValueError):
        Routine.read(plan(*steps))


def test_filled_request_and_plain_word_rule():
    routine = search().candidate("done")
    assert routine.request_with("ferry tickets") == "search for ferry tickets"
    assert routine.request_with(None) == "search for Jev"
    for ok in ["ferry tickets", "Goa 25 Dec", "rock & roll", "a b"]:
        assert valid_fill(ok), ok
    for bad in ["", " ", "4111111111111111", "code 123456", "my password", "x" * 81, "line\nbreak", "#3"]:
        assert not valid_fill(bad), bad


def test_match_prefers_whole_names_and_needs_run_first():
    rows = {"weekly report": search().candidate("done")}
    assert server_routines.match_fill(rows, "run weekly report.")[1] is None
    assert server_routines.match_fill(rows, "Run Weekly Report with Ferry")[1] == "Ferry"
    assert server_routines.match_fill(rows, "please run weekly report") is None
    assert server_routines.match_fill(rows, "run monthly report with x") is None


def test_five_step_workflow_with_a_blank_and_checks_uses_zero_brain_tokens(tmp_path, monkeypatch):
    # The plan's pass mark for patch 24: 5 saved steps, 0 brain tokens.
    async def run():
        async with app(tmp_path, monkeypatch) as client:
            steps = [
                dict(action="type", role="AXTextField", label="Search", word=3),
                press("Search"),
                dict(action="wait_for", role="AXStaticText", label="Results", seconds=2),
                press("Send"),
                dict(action="expect", role="AXStaticText", label="Results"),
            ]
            await client.register(plan(*steps, request="search for Jev"), name="find and send")

            def again(c):
                c.frame(FIELD, BUTTON, SEND, RESULTS)
                return again

            client.after = again
            done = await client.ask("run find and send with ferry tickets")
            assert done["state"] == "done"
            assert client.lines == ['type #1 "ferry tickets"', "press #2", "press #3"]
            note = next(n for n in done["notes"] if n.startswith("routine: "))
            assert "3 of 5 steps replayed with no model call, 0 sent to the planner, 2 checks passed" in note
            assert "about 0 prompt tokens used" in note

    asyncio.run(run())
