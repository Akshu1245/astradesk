"""Patch 19: acting while the user speaks. The rules alone: no session, no
model, no input. Times are milliseconds since the first partial."""

import pytest

from freefall import reflex
from freefall.reflex import Speculator, classify, resolve_corrections, split


def lines(acts):
    return [(a.kind, a.lines) for a in acts]


def run_all(sp, acts, now, ok=True):
    for a in acts:
        if a.kind == "run":
            sp.ran(a.step, ok, now)


@pytest.mark.parametrize(
    "text, want",
    [
        ("open chrome and search for cats", ["open chrome", "search for cats"]),
        ("open chrome, then new tab, then scroll down", ["open chrome", "new tab", "scroll down"]),
        ("search for cats and dogs", ["search for cats and dogs"]),  # the text keeps its "and"
        ("open notepad and type hello, world", ["open notepad", "type hello, world"]),
        ("", []),
    ],
)
def test_split_keeps_text_whole(text, want):
    assert split(text) == want


@pytest.mark.parametrize(
    "text, want",
    [
        ("open chrome no edge", "open edge"),
        ("open chrome, I mean edge", "open edge"),
        ("open chrome, actually open edge", "open edge"),
        ("open chrome and never mind", ""),
        ("never mind, open edge", "open edge"),
        ("open chrome no", "open chrome"),  # the rest is still coming
        ("open edge and search for no cats", "open edge and search for no cats"),  # text is left alone
    ],
)
def test_spoken_corrections(text, want):
    assert resolve_corrections(text) == want


@pytest.mark.parametrize(
    "clause, kind, tier",
    [
        ("open chrome", "open", 0),
        ("switch to Spotify", "open", 0),
        ("launch calculator", "open", 0),
        ("new tab", "press", 0),
        ("next tab", "press", 0),
        ("scroll down", "scroll", 0),
        ("zoom in", "press", 0),
        ("search for cats", "search", 1),
        ("type hello", "type", 1),
        ("send it", "later", 2),
        ("delete the file", "later", 2),
        ("pay the bill", "later", 2),
        ("post it", "later", 2),
        ("press enter", "later", 2),
        ("click", "later", None),  # no click runs early
        ("open the first result", "later", None),
        ("reload", "later", None),  # a reload can lose what was typed in a form
        ("go back", "later", None),
    ],
)
def test_tiers(clause, kind, tier):
    c = classify(clause, platform="windows")
    assert (c.kind, c.tier) == (kind, tier), clause


def test_open_runs_once_another_clause_follows_or_words_settle():
    sp = Speculator(platform="windows")
    assert sp.feed("open chr", 0) == []  # word still coming, not stable yet
    assert sp.feed("open chrome", 120) == []
    acts = sp.tick(250)  # 130 ms unchanged: not yet
    assert acts == []
    acts = sp.tick(330)  # 210 ms unchanged
    assert lines(acts) == [("run", ['open "chrome"'])]
    # Another clause closes the first at once.
    sp2 = Speculator(platform="windows")
    assert lines(sp2.feed("open notepad and", 0)) == [("run", ['open "notepad"'])]
    sp3 = Speculator(platform="windows")
    assert lines(sp3.feed("open notepad and type", 0)) == [("run", ['open "notepad"'])]


def test_correction_takes_the_open_back():
    sp = Speculator(platform="windows")
    acts = sp.feed("open chrome and", 0)
    run_all(sp, acts, 30)
    assert lines(acts) == [("run", ['open "chrome"'])]
    acts = sp.feed("open chrome no edge", 400)
    # chrome gives way to the window that was in front; edge waits until stable
    assert lines(acts) == [("undo", ["press alt+tab"])]
    acts = sp.tick(620)
    assert lines(acts) == [("run", ['open "edge"'])]
    run_all(sp, acts, 650)
    sp.finish("open chrome no edge", 900)
    r = sp.report(900)
    assert (r["ran"], r["kept"], r["undone"]) == (2, 1, 1)
    assert r["pass"] is False  # 1 of 2 taken back is far over 5%


def test_typing_waits_for_a_focused_field_and_never_presses_return():
    focused = {"v": False}
    sp = Speculator(platform="windows", field_focused=lambda: focused["v"])
    acts = sp.feed("open chrome and search for cats", 0)
    run_all(sp, acts, 40)
    assert lines(acts) == [("run", ['open "chrome"'])]
    assert sp.tick(400) == []  # no field has focus yet: wait
    focused["v"] = True
    acts = sp.tick(450)
    assert lines(acts) == [("run", ['type "cats"'])]
    run_all(sp, acts, 470)
    acts = sp.feed("open chrome and search for cats and dogs", 600)
    assert acts == []  # not stable yet
    acts = sp.tick(800)
    assert lines(acts) == [("extend", ['type " and dogs"'])]
    assert sp.finish("open chrome and search for cats and dogs", 1000) == []
    rest, done = sp.remainder()
    assert rest == "press enter"  # Return only at the end of the turn
    assert done == ['opened "chrome"', 'typed "cats and dogs" into the focused field']
    r = sp.report(1000)
    assert (r["ran"], r["kept"], r["undone"], r["overwritten"], r["tier2_early"]) == (2, 2, 0, 0, 0)
    assert r["pass"] is True
    assert r["first_action_before_end_ms"] == 1000


def test_changed_words_erase_the_typing_and_type_the_new_words():
    sp = Speculator(platform="windows", field_focused=lambda: True)
    acts = sp.feed("type hello", 0)
    acts += sp.tick(200)
    run_all(sp, acts, 210)
    assert lines(acts) == [("run", ['type "hello"'])]
    acts = sp.feed("type yellow", 300)
    assert lines(acts) == [("undo", ["press backspace"] * 5)]
    acts = sp.tick(500)
    assert lines(acts) == [("run", ['type "yellow"'])]
    run_all(sp, acts, 520)
    sp.finish("type yellow", 700)
    r = sp.report(700)
    assert (r["kept"], r["overwritten"]) == (1, 1)


def test_tier_two_never_runs_early_and_stops_what_follows():
    sp = Speculator(platform="windows", field_focused=lambda: True)
    acts = sp.feed("open gmail and send it and open chrome", 0)
    acts += sp.tick(1000)
    run_all(sp, acts, 1001)
    assert lines(acts) == [("run", ['open "gmail"'])]  # chrome comes after "send": it waits
    sp.finish("open gmail and send it and open chrome", 1200)
    rest, _ = sp.remainder()
    assert rest == "send it and open chrome"
    r = sp.report(1200)
    assert r["tier2_heard"] == 1 and r["tier2_early"] == 0


def test_a_failed_step_stops_the_rest():
    sp = Speculator(platform="windows", field_focused=lambda: True)
    acts = sp.feed("open nosuchapp and type hi", 0)
    run_all(sp, acts, 20, ok=False)
    assert sp.tick(500) == []
    sp.finish("open nosuchapp and type hi", 600)
    rest, done = sp.remainder()
    assert rest == "open nosuchapp and type hi" and done == []


def test_never_mind_takes_everything_back_in_reverse_order():
    sp = Speculator(platform="windows", field_focused=lambda: True)
    acts = sp.feed("open chrome and new tab and", 0)
    run_all(sp, acts, 50)
    assert [a.lines for a in acts] == [['open "chrome"'], ["press control+t"]]
    acts = sp.feed("open chrome and new tab and never mind", 300)
    assert [a.lines for a in acts] == [["press control+w"], ["press alt+tab"]]
    sp.finish("open chrome and new tab and never mind", 500)
    assert sp.remainder() == ("", [])
    assert sp.report(500)["undone"] == 2


def test_scroll_is_taken_back_by_the_opposite_scroll():
    sp = Speculator(platform="windows", frame_size=(1000, 800))
    acts = sp.feed("scroll down and", 0)
    run_all(sp, acts, 10)
    assert acts[0].lines == ["scroll 500 400 0 360"]
    acts = sp.feed("scroll up", 200)
    assert acts[0].kind == "undo" and acts[0].lines == ["scroll 500 400 0 -360"]


def test_report_line_names_every_count():
    sp = Speculator(platform="windows")
    acts = sp.feed("open chrome and", 0)
    run_all(sp, acts, 5)
    sp.finish("open chrome", 800)
    line = reflex.report_line(sp.report(800))
    assert line.startswith("while speaking: 1 early steps, 1 kept, 0 undone, 0 overwritten, 0 failed")
    assert "run early 0" in line and "800 ms before the end of speech" in line


def test_a_trailing_correction_word_keeps_the_step_before_it():
    # Found by the end-to-end test: "and wait" left "open notepad and", which
    # did not match the open already done, so a right step was undone.
    assert reflex.resolve_corrections("open notepad and wait") == "open notepad"
    assert reflex.resolve_corrections("open chrome, no") == "open chrome"
    s = reflex.Speculator(platform="windows")
    s.feed("open notepad", 0)
    for a in s.tick(300):
        s.ran(a.step, True, 300)
    assert s.finish("open notepad and wait", 1000) == []
    assert s.report()["kept"] == 1 and s.report()["pass"]
