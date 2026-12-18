"""Patch 10: one planner call per request, element text instead of a
screenshot when the table covers the window, and a screenshot again after a
failed turn."""

import asyncio

from freefall.brain.prompt import NEXT_FEW_LINE, WHOLE_PLAN_LINE, system_prompt
from freefall.elements import ElementStore

from test_brain import make

W, H = 1280, 831


def els(n):
    return [
        dict(n=i, role="AXButton", title=f"Button {i}", id=f"b{i}", x=10 + 20 * i, y=10, w=18, h=16)
        for i in range(1, n + 1)
    ]


def brain_with_table(script, n_elements=10, **cfg):
    brain, provider, backend, decider = make(script, **cfg)
    store = ElementStore()
    store.receive(dict(table="t1", frame_seq=brain.ring.newest().seq, frame=[W, H], elements=els(n_elements)))
    brain.elements = store
    return brain, provider


def test_prompt_asks_for_the_whole_plan_only_when_on():
    assert NEXT_FEW_LINE in system_prompt(platform="windows")
    on = system_prompt(platform="windows", whole_plan=True)
    assert WHOLE_PLAN_LINE in on and NEXT_FEW_LINE not in on


def test_whole_plan_with_elements_is_one_call_and_no_screenshot():
    brain, provider = brain_with_table('el_click 1\nel_click 2\ndone "ok"\n', whole_plan=True, text_first=True)
    result = asyncio.run(brain.run("press two buttons"))
    assert result.status == "done"
    assert result.model_calls == 1 and len(provider.calls) == 1
    assert provider.calls[0]["images"] == 0 and result.images_sent == 0
    assert "No screenshot this turn" in provider.calls[0]["messages"][1].content


def test_a_small_table_still_sends_the_screenshot():
    brain, provider = brain_with_table('el_click 1\ndone "ok"\n', n_elements=3, text_first=True)
    asyncio.run(brain.run("press a button"))
    assert provider.calls[0]["images"] == 1


def test_a_turn_with_no_commands_brings_the_screenshot_back():
    # Turn 1 writes nothing (the list was not enough); turn 2 must see the screen.
    brain, provider = brain_with_table("", whole_plan=True, text_first=True, max_turns=2)
    asyncio.run(brain.run("something unclear"))
    assert [c["images"] for c in provider.calls] == [0, 1]


def test_off_by_default_keeps_old_behaviour():
    brain, provider = brain_with_table('el_click 1\ndone "ok"\n')
    result = asyncio.run(brain.run("press a button"))
    assert provider.calls[0]["images"] == 1 and result.model_calls == 1
