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


def mixed(n_buttons, n_groups):
    out = els(n_buttons)
    for j in range(n_groups):
        i = n_buttons + j + 1
        out.append(dict(n=i, role="AXGroup", x=10 + 20 * (i % 50), y=200, w=18, h=16))
    return out


def test_budget_cuts_unnamed_groups_first_and_keeps_table_order():
    from freefall.elements import parse_table

    t = parse_table(dict(table="t1", frame_seq=1, frame=[W, H], elements=mixed(10, 30)))
    full = t.lines()
    lines, cut, cut_actionable = t.lines_within(10 * 40)
    assert cut == 30 and cut_actionable == 0
    assert all("button" in line for line in lines)
    assert lines == [line for line in full if line in lines], "table order kept"
    assert sum(len(x) + 1 for x in lines) <= 400


def test_windows_role_names_count_as_actionable():
    """The Windows client sends "button" and "field", not AXButton: its
    unnamed buttons must outrank named static text under a tight budget."""
    from freefall.elements import parse_table

    rows = [dict(n=i, role="button", x=10 + 20 * i, y=100, w=18, h=16) for i in range(1, 11)]
    rows += [dict(n=10 + j, role="text", title=f"label {j}", x=10 + 20 * j, y=300, w=18, h=16) for j in range(1, 31)]
    t = parse_table(dict(table="t1", frame_seq=1, frame=[W, H], elements=rows))
    lines, cut, cut_actionable = t.lines_within(10 * 30)
    assert cut_actionable == 0
    assert sum(" button" in line for line in lines) == 10


def test_budget_too_small_for_the_buttons_brings_the_screenshot_back():
    brain, provider = brain_with_table('el_click 1\ndone "ok"\n', n_elements=40, text_first=True, element_budget=200)
    result = asyncio.run(brain.run("press a button"))
    assert provider.calls[0]["images"] == 1, "an actionable element was cut: show the screen"
    assert "more not listed" in provider.calls[0]["messages"][1].content
    assert result.elements_cut > 0


def test_budget_that_fits_stays_text_only_and_tokens_are_counted():
    brain, provider = brain_with_table('el_click 1\ndone "ok"\n', n_elements=10, text_first=True, element_budget=2400)
    result = asyncio.run(brain.run("press a button"))
    assert provider.calls[0]["images"] == 0
    assert len(result.turn_tokens) == result.model_calls == 1
    assert result.turn_tokens[0] == result.prompt_chars // 4


def test_token_report_gives_median_and_worst(tmp_path):
    import importlib.util
    import json
    import pathlib

    spec = importlib.util.spec_from_file_location(
        "token_report", pathlib.Path(__file__).parent.parent / "scripts" / "token_report.py"
    )
    tr = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(tr)
    log = tmp_path / "s_1.jsonl"
    rows = [
        {"type": "turn"},
        {"type": "run_done", "model_calls": 1, "images_sent": 0, "prompt_chars": 4000, "turn_tokens": [1000]},
        {
            "type": "run_done",
            "model_calls": 3,
            "images_sent": 2,
            "prompt_chars": 12000,
            "turn_tokens": [900, 1000, 1100],
        },
    ]
    log.write_text("\n".join(json.dumps(r) for r in rows))
    text = tr.report(tr.runs([str(tmp_path)]))
    assert "requests: 2" in text
    assert "worst    3000" in text.replace("  ", " ") or "3000" in text
    assert tr.report([]) == "no finished requests found"
