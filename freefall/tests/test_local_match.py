"""Patch 21: local target matching ("click Save", "click 7", "type x into Search").

Matched on the element table the client sent, with no model call and no
screenshot. Every unclear case goes to the model or is refused: never a guess.
"""

import asyncio
import time

import pytest

from freefall import local_match
from freefall.local_match import MatchRefused, Shown, match

from test_elements import FIELD, RESULT, SEARCH, SEND, client, payload, table
from test_server import send, until

SAVE = dict(n=5, role="button", title="Save", x=4, y=80, w=30, h=10)
SAVE_AS = dict(n=6, role="button", title="Save as copy", x=40, y=80, w=30, h=10)
SEND_LATER = dict(n=7, role="button", title="Send later", x=80, y=80, w=30, h=10)
OK_A = dict(n=8, role="button", title="OK", x=4, y=70, w=10, h=8)
OK_B = dict(n=9, role="link", title="OK", x=20, y=70, w=10, h=8)
CODE = dict(n=10, role="button", title="Copy code 483920", x=40, y=70, w=10, h=8)
OFF = dict(n=11, role="button", title="Archive", enabled=False, x=60, y=70, w=10, h=8)
KEY7 = dict(n=12, role="button", title="7", x=80, y=70, w=10, h=8)

NOW = 1000.0


def t(*els, **kw):
    return table(*els, **kw)


@pytest.mark.parametrize(
    "said,n",
    [
        ("click Save", 5),
        ("click save", 5),
        ("Click on the Save button.", 5),
        ("please press Save", 5),
        ("tap search button", 2),
        ("click save as", 6),  # partial, unique: "Save as copy"
        ("hey astradesk, click Save", 5),
    ],
)
def test_a_unique_name_is_matched(said, n):
    got = match(said, t(FIELD, SEARCH, SEND, RESULT, SAVE, SAVE_AS), None, NOW)
    assert got and got.kind == "el_press" and got.n == n and got.table == "t1"
    assert local_match.lines(got) == [f"press #{n}"]


@pytest.mark.parametrize(
    "said",
    [
        "click OK",  # two OKs: never guess
        "click Search",  # the field and the button are both "Search"
        "click send",  # exact "Send" is absent and "Send later" is risky: model
        "click Archive",  # disabled
        "click copy code",  # a name with a long digit run is never a target
        "click the third result in the list on the left",  # long: model
        "click Nothing here",
        "open Save",  # open is the app launcher's verb
        "save the file",
    ],
)
def test_unclear_requests_go_to_the_model(said):
    assert match(said, t(FIELD, SEARCH, RESULT, SEND_LATER, OK_A, OK_B, CODE, OFF), None, NOW) is None


def test_a_role_word_breaks_a_tie_and_an_exact_name_beats_a_partial():
    tb = t(OK_A, OK_B, SAVE, SAVE_AS)
    assert match("click the OK link", tb, None, NOW).n == 9
    assert match("click OK button", tb, None, NOW).n == 8
    assert match("click save", tb, None, NOW).n == 5  # "Save" exactly, not "Save as copy"


def test_typing_needs_a_field():
    tb = t(FIELD, SEARCH, SEND)
    got = match("type hello world into Search", tb, None, NOW)
    assert got.kind == "el_type" and got.n == 1 and got.text == "hello world"
    assert local_match.lines(got) == ['type #1 "hello world"']
    got = match('type "a and b" in the search field', tb, None, NOW)
    assert got.n == 1 and got.text == "a and b"
    assert match("type in search: cats", tb, None, NOW).text == "cats"
    assert match("type hi into Send", tb, None, NOW) is None  # a button is not a field
    assert match("type hi", tb, None, NOW) is None


def test_numbers_come_from_the_last_shown_list_only():
    tb = t(FIELD, SEARCH, SEND, RESULT)
    show = match("show numbers", tb, None, NOW)
    assert show.kind == "el_show" and show.numbers == ((1, 1), (2, 2), (3, 3))  # static text is not a control
    assert local_match.lines(show)[0] == "step 1 #1 @num1 keep"
    shown = Shown("t1", NOW, dict(show.numbers))
    assert match("click 2", tb, shown, NOW + 5).n == 2
    assert match("click number three", tb, shown, NOW + 5).n == 3
    with pytest.raises(MatchRefused, match="no number 9"):
        match("click 9", tb, shown, NOW + 5)
    with pytest.raises(MatchRefused, match="Say “show numbers” first"):
        match("click 2", tb, shown, NOW + 21)  # older than 20 s
    with pytest.raises(MatchRefused, match="screen changed"):
        match("click 2", t(FIELD, SEARCH, table="t2"), shown, NOW + 5)
    with pytest.raises(MatchRefused, match="Say “show numbers” first"):
        match("click 2", tb, None, NOW)


def test_a_keypad_digit_is_a_name_when_no_list_is_shown():
    tb = t(SEARCH, KEY7)
    assert match("click 7", tb, None, NOW).n == 12


def test_nothing_without_a_table():
    assert match("click Save", None, None, NOW) is None
    with pytest.raises(MatchRefused):
        match("show numbers", None, None, NOW)


def test_matching_a_full_table_is_fast():
    els = [dict(n=i, role="button", title=f"Button {i} item", x=i % 100, y=i % 90, w=4, h=4) for i in range(1, 151)]
    tb = t(*els, size=(200, 200))
    t0 = time.perf_counter()
    for _ in range(100):
        match("click button 149 item", tb, None, NOW)
    assert (time.perf_counter() - t0) / 100 < 0.010  # well under the 150 ms budget


# ----------------------------------------------------------------- session
async def ack(ws, c):
    await send(ws, "computer.command.results", results=[dict(cmd_id=c["cmd_id"], at=1, ok=True)])


def test_click_by_name_runs_with_no_model_call():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SAVE))
            await asyncio.sleep(0.05)
            await send(ws, "input.text.append", text="click Save")
            c = (await until(ws, "computer.commands"))["cmds"][0]
            assert c["line"] == "press #5" and c["element"]["table"] == "t1"
            await ack(ws, c)
            await until(ws, "task.updated", state="done")
            await asyncio.wait_for(s.job, 1)
            await send(ws, "input.text.append", text="type cats into Search")
            c = (await until(ws, "computer.commands"))["cmds"][0]
            assert c["line"] == 'type #1 "cats"'
            await ack(ws, c)
            await asyncio.wait_for(s.job, 1)

    asyncio.run(run())


def test_old_numbers_are_refused_and_nothing_is_sent():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SAVE))
            await asyncio.sleep(0.05)
            await send(ws, "input.text.append", text="click 2")
            err = await until(ws, "error", code="instant")
            assert "show numbers" in err["message"]
            await asyncio.wait_for(s.job, 1)

    asyncio.run(run())


def test_show_numbers_needs_a_client_that_draws():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SAVE))
            await asyncio.sleep(0.05)
            s.capabilities = [c for c in s.capabilities if c != "draw"]
            await send(ws, "input.text.append", text="show numbers")
            err = await until(ws, "error", code="instant")
            assert "name" in err["message"]
            assert s.shown_numbers is None

    asyncio.run(run())


def test_a_table_that_changed_before_running_is_refused():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SAVE))
            await asyncio.sleep(0.05)
            intent = local_match.match("click Save", s.element_table_now(), None, 0)
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SAVE, table="t2"))
            await asyncio.sleep(0.05)
            s.start_instant("click Save", intent)
            err = await until(ws, "error", code="instant")
            assert "screen changed" in err["message"]

    asyncio.run(run())
