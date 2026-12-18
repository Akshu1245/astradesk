"""Patch 16: no false done. Each action is checked on the screen after it runs."""

import asyncio

from freefall.brain import action_check
from freefall.commands import parse_line
from freefall.decide.fake import FakeDecider
from test_brain import _clicks, _live, _screen_moves_after_each_action

SURE = FakeDecider({"risk": 0, "step_done": 0.9})  # the screenshot judge agrees: only the check decides


def cmd(line):
    return parse_line(line)


class Table:
    def __init__(self, values):
        self.elements = {i: {"value": v} for i, v in enumerate(values)}


def test_kinds_and_retries():
    assert action_check.kind(cmd('open "Calculator"')) == action_check.APP
    assert action_check.kind(cmd('type "hello"')) == action_check.TEXT
    assert action_check.kind(cmd("click 10 10")) == action_check.CHANGE
    assert action_check.kind(cmd("scroll 10 10 0 300")) is None
    assert action_check.retry_safe(cmd("click 10 10"))
    assert not action_check.retry_safe(cmd('type "hello"'))


def test_open_passes_only_when_the_app_is_in_front():
    same = lambda a, b: a.lower() in b.lower()  # noqa: E731
    c = cmd('open "Calculator"')
    assert action_check.judge(c, changed=True, front="Calculator", same_app=same).ok
    bad = action_check.judge(c, changed=True, front="Notepad", same_app=same)
    assert not bad.ok and "Notepad" in bad.why


def test_typed_text_must_be_in_a_field():
    c = cmd('type "Hello  World"')
    assert action_check.judge(c, changed=True, table=Table(["hello world"])).ok
    miss = action_check.judge(c, changed=True, table=Table(["something else"]))
    assert not miss.ok and "no field holds" in miss.why
    # No values to read: fall back to whether the screen changed.
    assert action_check.judge(c, changed=True, table=Table([])).ok
    assert not action_check.judge(c, changed=False).ok


def test_a_click_that_changes_the_screen_passes():
    brain, provider, backend, _ = _live(['click 10 10\ndone "ok"\n'], SURE, check_actions=True, check_timeout_s=0.05)
    _screen_moves_after_each_action(brain)
    result = asyncio.run(brain.run("press the button"))
    assert result.status == "done"
    assert result.checks_passed == 1 and result.checks_failed == 0 and result.checks_retried == 0
    assert _clicks(backend) == 1


def test_a_click_that_changes_nothing_is_tried_once_more_and_done_is_refused():
    brain, provider, backend, _ = _live(
        ['click 10 10\ndone "ok"\n'], SURE, check_actions=True, check_timeout_s=0.05, max_turns=1
    )
    result = asyncio.run(brain.run("press the button"))
    assert result.status == "unverified" and "action check failed" in result.error
    assert result.checks_failed == 1 and result.checks_retried == 1
    assert _clicks(backend) == 2  # the action and its one retry


def test_off_by_default():
    brain, provider, backend, _ = _live(['click 10 10\ndone "ok"\n'], SURE, check_timeout_s=0.05)
    _screen_moves_after_each_action(brain)
    result = asyncio.run(brain.run("press the button"))
    assert result.checks_passed == result.checks_failed == 0


def test_accuracy_counts_missing_elements_and_refused_done():
    # A line naming an element that is not in the table is refused and never run;
    # a done after an unchanged screen is refused; both are counted for the laptop report.
    brain, provider, backend, out = _live(
        ['press #7\nclick 10 10\ndone "ok"\n'], SURE, check_actions=True, check_timeout_s=0.05, max_turns=1
    )
    result = asyncio.run(brain.run("press the button"))
    assert result.missing_elements == 1
    assert result.done_refused >= 1 and result.status == "unverified"
    assert _clicks(backend) == 2  # only the coordinate click and its one retry ran
