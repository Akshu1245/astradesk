# Patch 19 plan: live reflex (replaces the game plan)

Status: plan only. Held behind the laptop gate for patches 5 to 15, like 16 to 18.

## What changed

His boss's game example meant live screen tracking: the agent watches the screen and
clicks, types and listens in real time while he speaks. It did not mean a game model.

Dropped: the Subway Surfers model, behaviour cloning and the YOLO detector. A per-game
model does not carry over to normal apps, and Ultralytics YOLO is AGPL-3.0, which
clashes with the MIT licence.

## Builds on (nothing built twice)

| Patch | What patch 19 reuses |
|---|---|
| 9 | Local streaming speech to text (sherpa-onnx streaming Zipformer). It already returns words while he talks. |
| 11 | Instant layer (scroll, tabs, zoom, keys with no model), spoken ack, 250 ms end of speech, Kokoro streaming voice. |
| 12 | Warm UIA tree with one cache request, 1 s hang limit, idle frames reuse the last table. |
| 13 | Element budget and short ids (only used when Juno is called). |
| 16 | Check each action on screen; no "done" without the check. |
| 17 | Saved element steps (role and name) replay with no Juno call. |
| 18 | Smart Turn v3 end of turn (BSD-2, 8 MB, CPU). |

## Part A: live element table (UIA events)

Today (patch 12) the tree is read on a request and reused when the screen is idle.
Patch 19A keeps it current from UIA events instead:

- One UIA client thread (MTA) registers on the foreground window only:
  focus changed, structure changed (subtree), property changed for Name, IsEnabled,
  IsOffscreen, ToggleState, Value, ExpandCollapseState and BoundingRectangle.
- Each handler is given the same cache request as patch 12, so an event carries the
  fields we need with no extra cross-process call.
- Events patch the table in place by runtime id. A storm (more than 50 structure
  events in 100 ms, common in Chromium) collapses into one subtree re-read of the
  changed parent, not the whole window.
- Foreground window change: drop the handlers, register on the new window, one warm
  read (patch 12 path, 1 s limit).
- Apps that send no useful events or show fewer than 8 elements (Telegram is Qt):
  fall back to patch 12 timed re-reads, and to a screenshot for Juno as today.

Target: table updated within 100 ms p95 after a change on screen, in Chrome, Brave,
Notepad and Explorer. Idle CPU for the watcher under 2 percent of one core [target, guess].

How it is measured: a local test page changes one element (adds a button, renames
it, disables it) 200 times at random gaps and writes the time of each change to its
title. The exe logs when the table shows each change. Report median, p95 and worst,
per app, plus missed changes.

Known risks [Likely]: Chromium only fills its accessibility tree once a UIA client
asks, so the first read stays slow (this is the 0.5 to 1 s cold read seen on the
laptop). Some events arrive late or twice; the table is keyed by runtime id so
duplicates do no harm. Handlers must never be removed from inside a handler.

## Part B: streaming speech picks the target while he talks

- Patch 9 already returns partial words every audio step. Patch 19B matches each
  partial against the live table: a verb word (click, press, open, type, select,
  switch, scroll) and an element name, fuzzy matched on whole words.
- When one element matches, it is held as the likely target. Nothing is clicked yet.
- End of turn: Smart Turn v3 (patch 18) says the sentence is complete; the 250 ms
  silence rule stays as the fallback. Only then does the action run, on the target
  checked again against the current table.
- If he changes his mind mid-sentence, the held target simply changes. Only the
  final words decide.

Target: the right element is held before end of speech in at least 8 of 10 scripted
phrases; the match takes under 5 ms per partial [guess].

## Part C: local executor, Juno only when needed

- Runs locally, no Juno call, 0 tokens: click or press NAME, type TEXT in NAME,
  select NAME, scroll, open APP, switch to APP or tab, plus the patch 11 instant
  commands and patch 17 saved routines.
- Every local action goes through the same safety gate as Juno's actions, and
  patch 16 checks it on screen.
- Goes to Juno: more than one step, no element matches, two or more elements match
  (ambiguous), anything the gate holds for confirmation, or a question.
- When Juno is called, the spoken ack (patch 11) plays first, and Juno gets element
  text, not a screenshot (patch 10 and 13).

## Honest numbers: end of speech to the action

| Stage | Simple command (local) | Juno command |
|---|---|---|
| End of turn detected | 10 to 60 ms Smart Turn on CPU (maker's figure, not measured here), or 250 ms silence fallback | same |
| Final words | 0 to 50 ms, partials already in hand [guess, laptop number from patch 9 still pending] | same |
| Match to live table | under 5 ms [guess] | not used |
| Juno plan call | none | unmeasured; bridge is down. Expect about 1.5 to 5 s for one cloud plan call [guess] |
| Action (UIA Invoke or SendInput) | 10 to 50 ms [guess] | same, per step |
| Check on screen (patch 16) | 100 to 300 ms, after the action, does not delay it [guess] | same |
| Total, end of speech to action | about 50 to 150 ms with Smart Turn, about 300 to 400 ms with the silence fallback [guess]. Target p95 under 500 ms | about 1.6 to 5 s [guess]. Ack voice under 1 s |

None of these totals is measured on the laptop yet. The laptop numbers so far are
only the cold UIA reads (Brave 851 ms, Chrome 503 ms), which Part A is meant to remove
from the path.

What cannot be real time: anything that needs Juno. A cloud round trip is seconds,
not tens of milliseconds, and no local change fixes that. Real time is only possible
for commands the local executor can do by itself.

## Acceptance criteria (laptop, Dude runs, Juno checks)

1. 19A: table update after a change, p95 under 100 ms in Chrome, Brave, Notepad and
   Explorer over 200 changes each; under 1 percent missed; Telegram falls back cleanly.
2. 19B: right element held before end of speech in at least 8 of 10 phrases; no action
   before end of turn in 10 of 10.
3. 19C: 10 simple spoken commands: end of speech to action p95 under 500 ms, 0 Juno
   calls, 0 tokens, 10 of 10 pass the patch 16 check, 0 wrong targets. 5 multi-step
   commands go to Juno, each with the ack under 1 s and the Juno time logged.

## Order

19A first (everything else reads the live table), then 19C (biggest speed win), then
19B. Each part is one patch with its own laptop check. None starts until 5 to 15 pass.
