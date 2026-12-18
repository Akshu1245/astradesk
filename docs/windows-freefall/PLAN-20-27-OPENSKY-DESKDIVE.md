# AstraDesk patches 20 to 27: what we take from OpenSky and DeskDive

Licences checked: OpenSky is MIT (Saad Kamal and contributors), DeskDive is MIT or Apache-2.0 (DeskDive contributors). Both allow reuse with credit. We take ideas only and write our own code, credited in the source. Nothing is copied whole.

AstraDesk stays: UIA first and screenshots last, Juno (or Akshay) as brain, his browser relay on 8790 (frozen, his build). Every patch is its own branch off the gate commit 594ae69 and waits for the laptop gate.

Already in AstraDesk before this plan (found while reading): numbered elements (`press #3`) with a re-read before acting, physical takeover through tagged input, and confirms denied by default.

| # | Patch | From | Pass mark (laptop) |
|---|---|---|---|
| 20 | Safety envelope: moved window, covered click, never its own window, 1.5 s pause after his input, Send/Delete/Pay/Post only with his Confirm in the bar, bar hidden from capture | DeskDive | 0 clicks on a moved or covered window; 0 tier-2 steps without his Confirm; bar absent from a snip |
| 21 | Local matching: "click 7", "click Save", "type in Search" resolved on the live element list with no brain call; numbers expire after 20 s; a wrong or old number is never guessed; secrets, emails and long digit runs never sent as names | OpenSky | ≥ 90% of 20 simple commands done with 0 brain tokens; 0 wrong-element clicks; local step under 150 ms from end of speech |
| 22 | Fast capture only for windows with no useful UIA (games, canvas, video): one grab, no tree walk | DeskDive | used only when UIA has fewer than 3 actionable elements; never for Chrome, Brave, Notepad |
| 23 | MCP over stdio (read elements, act, status) plus `doctor` and `bench` that print JSON | DeskDive | MCP has no confirm field at all; doctor lists UIA, mic, models, relay in under 2 s; bench gives UIA cold/warm and action times |
| 24 | Saved workflows on teach-and-replay (17): steps as role + name, `{{field}}` blanks, "wait for" and "expect" checks | OpenSky | a saved 5-step task replays with 0 brain tokens; a missing element falls back to the brain for that step only |
| 25 | Approval in the bar: one line "what will happen", Confirm or Stop, then the result | OpenSky | every tier-2 step shows its line before it runs |
| 26 | Own pointer: a small ring shows where AstraDesk is about to click, hidden from capture | OpenSky | ring shows ≥ 150 ms before each click |
| 27 | Signed installer and auto-update, last, after the laptop passes | OpenSky | needs a code-signing certificate (his choice and cost; nothing bought) |

Other changes that should help speed or accuracy, each with a pass mark:
- Ask Juno for a number, not coordinates (21): pass when 0 Juno answers carry pixel points for elements that are in the list.
- Drop the names of password fields and anything that looks like a code from what Juno sees (21): pass when a test page with a code and a password shows neither in the request log.
- Re-read only the changed part of the tree after each step (live table from 19): pass when the median re-read is under 50 ms on Chrome.
- One retry after `stale_frame` or `covered`: re-read, re-plan the one step, then stop: pass when a moved window costs at most one extra read.
