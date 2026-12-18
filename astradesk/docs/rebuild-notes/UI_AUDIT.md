# UI audit — AstraDesk (boss's screenshots, 15 Dec 2026)

Boss sent back the AstraDesk bar and options screenshots: "a lot of
mistakes in the UI, the scroll, the colour you picked, everything."
Every defect below was fixed, then re-shot and inspected pixel by
pixel. All paths are relative to `rebuilt/` unless stated. Screenshots
live in `~/workspace/opensky-re/verification/screenshots/`.

Before shots (boss's copies): `astradesk-bar.png`,
`astradesk-options.png`, `astradesk-options-bottom.png`.
After shots: `astradesk-ui-fix-*.png` (bar, chat, thinking,
options-top, options-middle, options-bottom, teach-overlay, teach-bar,
safety, dashboard).

## Palette

Old accent `#1765e8` on near-black read as default Bootstrap blue.
New palette (documented with contrast ratios in `REBUILD.md`): deep
navy surfaces (`#141926` / `#1d2536` dark, `#f7f8fa` / `#e9edf3`
light), one accent `#2456c8` (hover `#1d46a6`), ink `#16202e` /
`#e9edf5`, muted `#47586c` / `#c0ccdd`. White on `#2456c8` is 6.5:1
(old: 5.2:1); muted dark on surface is 10.8:1; all muted text is WCAG
AA. No gradients, no glow, no purple/cyan. `app/style.css` tokens.

## Defects found and fixed

### Bar

1. **Placeholder truncated with "..."** — before:
   `astradesk-bar.png`. The bar was 480px wide and the placeholder
   carried a literal trailing ellipsis, so it read as cut off.
   Fix: bar widened to 560px (`app/main.js:27` `BAR_WIDTH`, used at
   lines 408–410, 1283, 1509) and placeholder shortened to "Ask
   AstraDesk to do something", no ellipsis (`app/bar.html:24`).
   After: `astradesk-ui-fix-bar.png`. The screenshot script asserts
   in-page that the placeholder does not overflow
   (`scripts/astradesk-screenshots.js`).
2. **Settings/gear icon cramped against the mic, tiny, low contrast**
   — before: `astradesk-bar.png`. Fix: command buttons 40px, go
   button 44px, grid-centred, gear in AA muted (`app/style.css`,
   `#command button`, `#command #go`). After:
   `astradesk-ui-fix-bar.png`.
3. **Mic button a big bright blue circle dominating the bar** —
   before: `astradesk-bar.png`. Fix: deeper `#2456c8`, 44px, flat
   shadow, no glow (`app/style.css`, `#command #go`). After:
   `astradesk-ui-fix-bar.png`.
4. **Privacy box looked like a box inside a box** — before:
   `astradesk-bar.png`. Fix: the response area is now one light
   conversation card (`#f4f5f7`, `app/style.css` `#response`), text
   and dismiss X vertically centred, dismiss 36px
   (`app/style.css` `#dismiss`). After:
   `astradesk-ui-fix-bar.png`, `astradesk-ui-fix-chat.png`.
5. **Bright blue on near-black looked like default Bootstrap** —
   before: both shots. Fix: palette above, applied consistently to
   bar, options, overlay (`app/label.css`, `app/overlay.html`),
   dashboard and safety (`app/style.css`). After: all
   `astradesk-ui-fix-*.png`.

### Options / scroll

6. **"Mouse speed / Normal" row cut in half by the sticky footer** —
   before: `astradesk-options.png`, `astradesk-options-bottom.png`.
   Root cause: `#settings` was the scroll container and the footer
   was `position: sticky` inside it, so rows slid under the footer
   mid-scroll. This is a defect, not expected sticky behaviour.
   Fix (structural, `app/bar.html:85,399`): `#settings` is now a
   fixed 590px flex column with `overflow: hidden`
   (`app/style.css:411`); `#settingsBody` is the only scroller
   (`app/style.css:431`); the footer is a static flex child after
   the body, outside the scroll area. No sticky footer remains
   anywhere. After: `astradesk-ui-fix-options-middle.png` (Mouse
   speed fully visible) and `astradesk-ui-fix-options-bottom.png`
   (last row fully above Skip/Continue). The screenshot script
   asserts in-page that the body is scrolled to the bottom within
   2px and the last row clears the footer.
7. **Old-looking scrollbar** (thin grey thumb, dark track, tiny
   arrows top/bottom, sticking out at the right edge) — before:
   `astradesk-options.png`. Fix: 10px rounded thumb, transparent
   track, arrow buttons `display: none`, `scrollbar-gutter: stable`
   (`app/style.css:442` and `#settingsBody` rules). Found on
   re-shoot: tiny up/down arrow triangles still sat at the track
   ends. Root cause: the standard `scrollbar-width: thin` /
   `scrollbar-color` declarations made Linux Chromium draw its
   standard thin scrollbar, whose arrow buttons no `-webkit` rule
   can remove. Fix: those two declarations were deleted; the
   `-webkit` rules own the scrollbar now, and a custom `-webkit`
   scrollbar has no buttons unless one is styled in. Pixel-proved:
   the triangles are gone in the re-shot
   `astradesk-ui-fix-options-top.png` (thumb runs the full track,
   no marks at the ends). Test pins it
   (`test/ui-audit.test.js`, scrollbar test).
   After: `astradesk-ui-fix-options-top.png`.
8. **"AstraDesk 45.7.0"** — 45.7.0 is the Electron version, not
   AstraDesk. Root cause: settings used `app.getVersion()`, which
   in development returns Electron's version. Fix: version comes
   from `package.json` (`app/main.js:26,318`) and the Electron
   version is labelled separately — "AstraDesk 0.6.3" and
   "Electron 45.7.0 · Updates from GitHub"
   (`app/setup.js:645-647`, `app/bar.js` update-status handler).
   After: `astradesk-ui-fix-options-top.png`. Checked, not changed:
   `app/updates.js` still uses `app.getVersion()` for update checks,
   because in a packaged app that returns the app version.
9. **Tabs too dim, active state unclear** — before:
   `astradesk-options.png`. Fix: inactive tabs in AA muted
   (`#47586c` / `#c0ccdd`), active tab ink on surface with a shadow
   pill (`app/style.css`, nav rules). After:
   `astradesk-ui-fix-options-top.png`.
10. **Muted helper text low contrast, awkward wrapping** — before:
    `astradesk-options.png`. Fix: helper text raised to AA muted,
    13px / 1.55 line-height (`app/style.css`, `p`, `details`,
    `#permissions`). After: `astradesk-ui-fix-options-top.png`.
11. **Custom instructions textarea placeholder too dim, radius /
    padding inconsistent** — before: `astradesk-options.png`. Fix:
    one control system — 40px height, 10px radius, `line-strong`
    border, one focus ring, placeholder at full opacity
    (`app/style.css`, inputs/selects/textarea). After:
    `astradesk-ui-fix-options-bottom.png`.
12. **"Show AstraDesk" + Ctrl+Space pill** — before:
    `astradesk-options.png`. Fix: `kbd` is ink text (weight 600,
    surface-2 background, `line-strong` border), not a dim
    button lookalike (`app/style.css`, `kbd`). After:
    `astradesk-ui-fix-options-bottom.png`.
13. **Footer Skip for now vs Continue** — before:
    `astradesk-options.png`. Fix: static footer, solid surface,
    full padding, neither button cut off at any scroll position
    (`app/style.css`, `#settingsActions`). After:
    `astradesk-ui-fix-options-bottom.png`.

### Conversation view + Alfred (boss's new direction)

14. **No conversation/history view** — the response area was a bare
    status line. Fix: light chat card like the reference — soft
    grey user bubble (`#e9eaec`), white assistant bubble (`#ffffff`
    + hairline border), generous spacing (`app/bar.html:56-116`,
    `app/style.css` `#response`, `.bubble`). The card is always
    light inside the dark shell, by design, so bubbles read the
    same in both themes. History and macro rows in settings use
    the same grey bubbles (`app/style.css` `#historyList p`,
    `#macroList p`). After: `astradesk-ui-fix-chat.png`.
15. **No assistant character** — Fix: Alfred, an original SVG
    drawing (amber blob, round glasses, black bowtie),
    `assets/alfred.svg`. Inline animated copy in the bar
    (`app/bar.html:63-99`); static copy beside the teach text on
    the overlay (`app/overlay.js`, `app/label.css`
    `.alfred-mark`); safety/teach confirmations share the assistant
    bubble, so he is present for the safety pause too. On the
    overlay he first sat touching the ring; nudged down 8px
    (`top: 42px`) so there is a clean gap. After:
    `astradesk-ui-fix-chat.png`, `astradesk-ui-fix-teach-overlay.png`,
    `astradesk-ui-fix-safety.png`.
16. **No thinking state** — Fix: "Alfred Thinking..." with three
    bouncing dots (`app/bar.html:101-107`, `app/style.css`
    `#thinking`, `.dots`, `@keyframes dots-bounce`). Shown on
    submit and while busy with no reply yet; retired by the first
    reply or by dismiss (`app/bar.js:51-56,143-150,283-289`).
    After: `astradesk-ui-fix-thinking.png`.

### dots-10 (boss's command, investigated first)

`npx shadcn@latest add @shadcn-space/dots-10` is **Dots 10 -
Circle** (`https://shadcnspace.com/r/dots-10.json`, free): a round
amber dot with dash eyes that blink and look around — a character,
not a three-dot loading spinner. It is React + `motion`, so it
cannot drop into this vanilla Electron app without forcing a
React/shadcn stack in for one animation. Its behaviour was
vendored/adapted as plain CSS/JS instead and credited in
`REBUILD.md` and `assets/alfred.svg`: hop every ~2.95s
(`alfred-hop`), blink every ~4s (`alfred-blink`), random glance
every 1.2–2.8s (`app/bar.js:311-323`). The thinking dots are the
standard three-dot bounce pattern (3 dots, 1.2s cycle, 0.2s stagger).
All motion is transform/opacity only and stops under
`prefers-reduced-motion`.

## Checked and clean

- Teach overlay, safety, dashboard: no clipping, overlap,
  truncation or contrast defect in the new shots. The overlay box
  border still used the old `#1765e8`; fixed to `#2456c8`
  (`app/overlay.html:21,24`).
- Keyboard focus visibility and reduced-motion CSS remain present
  (`app/style.css`).

## Still not perfect

- Light theme was verified only through the light conversation
  card, which is always light; the full light-theme settings UI
  was not screenshot-verified headless in this round (the Xvfb
  shots run the dark default). The tokens are `light-dark()`
  pairs, so the light values are the documented ones, but they
  have not been seen in a screenshot.
- The conversation view is one exchange deep: each new command
  replaces the previous user/assistant bubbles. Full multi-turn
  history stays in the settings History list, not in the bar.
- Alfred's face is no longer in the orb (round 3 target match: the
  black pointer is the mark now). His mark still sits beside teach
  text on the overlay, and "Alfred Thinking..." is still the thinking
  state. The dots-10 blink/glance behaviour lives in the thinking
  dots only.

## Round 3 — target match (15 Dec 2026, evening)

Boss sent the exact target image: blue flower orb, black pointer
inside, pale blue "Listening" pill with a black stop circle. The
round-2 orb had Alfred's face in it — replaced by the pointer, per
the image. Alfred stays as the assistant's name and his mark stays
on the teach overlay.

Defects found by looking at the new shots, and fixed:

- Black cursor invisible on dark desktops: the first cursor shot
  showed only a white outline — the black fill vanished against the
  black overlay background. Fixed: cursor stroke widened to 6 and a
  white halo (`drop-shadow`) added in `app/label.css`; re-shot and
  the triangle now reads on any background.
- Thinking shot showed a stale pill ("Listening" while thinking):
  the shot set the state without calling `refresh()`, so the pill
  never updated. Real flow calls `refresh()` on the busy event, but
  the shot now asserts the pill text too, so a stale pill cannot
  pass silently again.
- Orb too small vs the pill (88px vs 44px; target ratio is ~3.4):
  raised to 112px, re-shot, proportions now match the target.
- Pointer too slim vs the target's fat pointer: scale 0.8 → 0.95
  in the orb, re-shot.

Side-by-side: `verification/screenshots/skydive-target-comparison.png`
(target left, AstraDesk right). Remaining differences, stated
plainly: the target orb is glossier/more 3D; ours is flatter; our
shell is dark navy where the target sits on blue (ours is a window
over the desktop, the shell is the frame).

## Robot head + full audit (16 Dec 2026)

Boss order: `npm i robot-heads`. The character is now a robot head
(`fayazara/robot-heads`, MIT © Fayaz Ahmed, v0.4.0), vendored as plain
JS (`app/robot-head-engine.js`, licence + credit in the header) because
this is a vanilla Electron app with no React. Shape: square (biggest
LED face at 112px, most legible; tested all four on dark and light).
Colours: shell `#2456c8`, trim `#aebdd6`, screen `#e8f2ff`. The flower
orb and Alfred's yellow blob face are retired and their files deleted
(`assets/orb.svg`, `assets/alfred.svg`); Alfred survives only as the
assistant name ("Alfred Thinking..."). The Skydive pill and the black
agent cursor stay. State map is in `REBUILD.md` (real signals only;
speaking never fakes).

### Defects found and fixed (UI-visible)

1. **State map never loaded, head stuck on four states** — the map
   file used a bare `module.exports`, which throws in a classic
   browser script, so `window.RobotHead` never existed and the
   error/happy/sleeping/searching faces never showed. Fix: guarded
   UMD footer (`app/robot-head.js:84`). After:
   `robot-head-error.png`, `robot-head-happy.png`.
2. **Stop button stayed visible while idle** — a task ending via
   `status()`/`fail()` never hid it. Fix: `status()` owns the stop
   button (`app/bar.js:244`). After: `robot-head-pill.png`.
3. **Stale pill ("Listening" after voice ended)** — fix: `refresh()`
   owns the pill reset (`app/bar.js:179,226`). After:
   `robot-head-thinking.png` (pill "Thinking…", not "Listening").
4. **Error face stuck through a later success** — `agentFailed` was
   never cleared. Fix: `status()` clears it on any new status
   (`app/bar.js:202,342`). After: `robot-head-happy.png` shows the
   happy face, not the red X.
5. **Pill and head fought over the state** — `setPill` drove the head
   to coarse "working" after `syncRobotHead()` had picked finer
   "thinking". Fix: `setOrb` sets dataset only; one driver
   (`app/bar.js:53`). After: `robot-head-working.png` (pill and face
   agree).
6. **Failed safety confirm dropped the action with no retry** — the
   main process cleared the pending batch before running it, and the
   bar hid the Confirm button before invoking. Fix: batch clears
   only after success (`app/main.js:686`), button returns after
   `fail()` (`app/bar.js:261` — after, because `fail()` calls
   `status()`, which hides Confirm buttons). After: verified live
   in `scripts/full-audit.js` (button returns, second confirm fails
   with the tool error, never "Nothing waiting").
7. **Stream fps 6–10 silently ignored on save** — the settings input
   allows 1–10 but `saveConfig` capped at 5 and kept the old value.
   Fix: cap 10 (`app/providers.js:137`). After: unit test
   (`test/rebuild.test.js`).

### Full-flow audit defects (not UI-visible, fixed in the same round)

- Plans/macros dispatched from the focused bar aborted with "Paused ·
  You took control" (`app/main.js:285,307` — `release()` added to
  both handlers).
- Dead local model reported as success: a local client that fails
  resolves `ask()` anyway, so the fallback chain stopped and the
  plan recorded a success (`app/main.js:1255` — client error callback
  now throws).
- Plus code-audit fixes 6–11 in `REBUILD.md` (frame-capture race,
  minicpm fallback, `wmctrl` regex, cloud-cap counting, wake-word
  memory key, privacy comment).

### Re-shot and inspected this round

`robot-head-shapes-dark/light.png`, `robot-head-listening/thinking/
working/error/happy/pill.png`, `astradesk-ui-fix-bar/chat/thinking/
options-top/middle/bottom/dashboard/teach-overlay/teach-bar/safety.png`
— all opened, no truncation, clipping, overlap, cut rows, broken
scrollbar or stale text. Options bottom: last row fully above the
footer (scrollTop 1364 / scrollHeight 1761 / clientHeight 397 in the
last in-page proof). Dashboard: all rows readable, "Routes: none yet".

### Still not perfect (updated)

- Light-theme settings UI still not screenshot-verified headless
  (dark default in Xvfb); only the always-light conversation card
  is seen light.
- The thinking screenshot stages "Alfred Thinking..." with the pill
  idle (the script sets the thinking row without a busy state); the
  live thinking state drives the pill to "Thinking…" properly.
- Bar head shows idle while a teach/safety confirm is pending (the
  agent waits on the user); the overlay head shows thinking.
  Judgement call, kept.
- Speaking face never triggers (no spoken replies) — honest, not
  faked.
- Failed local steps record nothing in history, so a session of only
  failures shows 0 entries; the dashboard safety-block counter
  still counts blocks.
- Live stream fps was not re-measured this round (mocked voice path
  starts the display capture unreliably under Xvfb); round 3's
  7.8–10.0 fps stands as the last live measurement, not claimed as
  current.

## Final UI check (16 Dec 2026) — boss order: check the UI, fix all the issues

Dedicated UI pass, not a feature round. Every screenshot in
`verification/screenshots/` was re-opened and inspected, plus the live
app under Xvfb. New shots: `ui-final-*.png` (robot
listening/thinking/working/error/happy, pill, bar, chat, thinking,
options-top/middle/bottom, light-options-top/middle/bottom,
light-bar, teach-overlay, teach-bar, safety, dashboard, cursor).
Old shots kept, not overwritten. Tests: `test/ui-final.test.js`
(9 tests). Script: `scripts/ui-final-shots.js` — every shot carries
an in-page assertion (pill text, snap settle, placeholder fit, cursor
snap) and fails the run instead of passing silently.

### Defects found and fixed

1. **Pill lied about the state** — before: `robot-head-error.png`,
   `astradesk-ui-fix-safety.png`. The head showed the error face
   while the pill said "AstraDesk ready"; the safety card blocked
   while the pill said "ready"; "Done" showed under a happy face
   with the pill saying "ready". Root cause: `status()` in
   `app/bar.js` reset the pill to "AstraDesk ready" for every final
   status, and the busy-clear handler clobbered it again the moment
   the busy flag cleared. Fix: a kept `pillStatus` — final statuses
   stay on the pill while idle ("Calculator is not installed",
   "Done", "Paused · Safety check", "Teach · Confirm to click");
   cleared by a new command, a dismiss, or the happy timer
   (`app/bar.js`, `status()`, `refresh()`, `reset()`, submit,
   busy handler). After: `ui-final-robot-error.png` (pill
   "Calculator is not installed"), `ui-final-robot-happy.png`
   (pill "Done"), `ui-final-safety.png` (pill "Paused · Safety
   check"), `ui-final-teach-bar.png` (pill "Teach · Confirm to
   click"), `ui-final-chat.png` (pill "Calculator is open.").
2. **Head showed idle while a confirm was pending** — before:
   `astradesk-ui-fix-teach-bar.png`, `astradesk-ui-fix-safety.png`.
   The agent was blocked waiting on the user, but the head showed
   idle (the overlay head showed thinking). Fix: `syncRobotHead()`
   now treats a visible Confirm button as a pause
   (`app/bar.js`), and the safety/teach handlers re-sync after
   unhiding the button. After: `ui-final-teach-bar.png`,
   `ui-final-safety.png` — sleeping face while waiting.
3. **Latency cluttered the pill** — before:
   `skydive-target-match.png` ("Listening overlay 4ms" in grey next
   to the status). Fix: latency left the pill entirely; samples are
   still measured and sent to the main process, and the live numbers
   live in the dashboard only (`app/bar.js` `renderLatency()`,
   `app/bar.html` — `#pillLatency` span and its CSS removed).
   After: `ui-final-robot-listening.png` — pill reads "Listening".
4. **Settings gear beside the pill was a faint bare glyph** —
   before: every `robot-head-*.png` and `astradesk-ui-fix-*.png`.
   34px, no background, border or colour of its own, cramped
   against the pill. Fix: real 36px button, `surface-2` background,
   `line-strong` border, ink icon, 8px gap, hover + focus-visible
   (`app/style.css` `#pillGear`, `#pillRow`). After:
   `ui-final-robot-listening.png` — a visible dark circle with a
   white sliders icon.
5. **Mid-scroll rows cut in half at the scrollport edge** — before:
   `astradesk-ui-fix-options-middle.png` ("Live screen stream"
   input sliced in half), `astradesk-ui-fix-dashboard.png` (tray
   paragraph's second line cut). Fix: `scroll-snap-type: y
   proximity` on `#settingsBody` with `scroll-snap-align: start`
   on every direct row, so scrolls settle on whole rows
   (`app/style.css`). Proved in-page: the middle shot asserts the
   scrolled-to row is fully visible and reports
   `sliced-at-bottom-edge=[]`. After:
   `ui-final-options-middle.png` — Mouse speed, Teach mode and the
   stream input all whole.
6. **Checkboxes were ~13px native specks** — before:
   `astradesk-ui-fix-options-middle.png` (Teach mode box barely
   visible). Fix: 20px, `accent-color: #2456c8`, label rows
   min-height 36px (`app/style.css`). After:
   `ui-final-options-middle.png`, `ui-final-light-options-middle.png`.
7. **Teach overlay head read as a tilted speck** — before:
   `astradesk-ui-fix-teach-overlay.png` (48px). Fix: 64px mount and
   host box, repositioned (`app/overlay.js`, `app/label.css`).
   After: `ui-final-teach-overlay.png` — the head reads as the
   robot, thinking face visible.
8. **Agent cursor trailed the real pointer, two arrows on screen** —
   before: `skydive-cursor.png`. The agent cursor eased 35%
   forever, so the white system arrow stayed a few pixels ahead of
   the black agent pointer. Fix: ease 60% and snap within 8px
   (`app/overlay.js`); the shot also moves the real pointer to the
   same point with xdotool (`scripts/ui-final-shots.js`). After:
   `ui-final-cursor.png` — one pointer, "Click Save" chip, ripple.
9. **Cursor white stroke too thick at small size** — found by
   zooming the new cursor shot: a 6px stroke plus a white halo
   blurred into a white arrow with a black core. Fix: stroke 3px
   in `assets/cursor.svg`, white halo removed, one subtle dark
   shadow kept (`app/label.css`). After: `ui-final-cursor.png`
   (zoomed) — a crisp black pointer with a thin white edge; on a
   dark desktop it reads as the white edge, on a light one as the
   black fill.
10. **Pill shot staged a duplicate** — before:
    `robot-head-pill.png`: the user bubble and the assistant bubble
    showed the same clarification text (the shot script set both to
    it). Not a product bug — the shot lied. Fix: distinct texts in
    `scripts/robot-head-shots.js` and `scripts/ui-final-shots.js`.
    After: `ui-final-pill.png` — user "Call Andrew", assistant
    "Which Andrew? Several contacts match that name, pick one",
    pill truncated with ellipsis and click-to-expand.
11. **Thinking shot staged the pill idle** — before:
    `astradesk-ui-fix-thinking.png` set the thinking row without a
    busy state. Fix: the new shot drives `busy = true` with no
    reply, so the pill reads "Thinking…" for real
    (`scripts/ui-final-shots.js`). After: `ui-final-thinking.png`.
12. **Shot scripts staged confirm buttons without re-syncing the
    head** — `scripts/astradesk-screenshots.js` (teach-bar, safety)
    unhid the Confirm button after `status()` without calling
    `syncRobotHead()`, so the head stayed idle in the shot while
    the real handler shows the pause. Fix: staging now mirrors the
    real handler. After: `ui-final-teach-bar.png`.

### Light theme — verified this round (was unverified before)

`ui-final-light-options-top/middle/bottom.png`,
`ui-final-light-bar.png` (nativeTheme "light", real settings).
Light settings read clean: ink on white, muted grey readable,
blue accent, same controls, same scrollbar, bottom rows whole.
The robot head reads on white; the pill stays pale blue; the
privacy card stays light grey with dark text.

### Checked and cleared (not bugs)

- No OpenSky name in visible UI: only the `OPENSKY_` env fallback
  in `app/env.js` and the rename test, both intentional.
- Version is real: "AstraDesk 0.6.3" + "Electron 45.7.0", dark and
  light.
- The 4–5px top edge of the next row showing above the footer at
  scrollTop = 0 (both themes): investigated, not a cut row — it is
  the standard "more content below" hint of a scrollable panel, and
  no row is ever cut in half (proved by the middle-shot assertion).
  A fixed-height tweak to hide it would be whack-a-mole across
  tabs, so it was left as the scroll affordance, not hidden.
- The teach head still tilts ~15° in stills: that is the engine's
  mid-glance pose, not a layout error — in motion it is alive, and
  at 64px it reads as the character.
- The cursor on a black desktop reads as a white-edge arrow (black
  fill blends into black); on a light desktop the black fill reads.
  By construction it works on both.

### Verification this round

- `npm run check`: 257 tests pass, 0 fail (248 + 9 new
  `test/ui-final.test.js`).
- Smoke (`scripts/smoke.js` under Xvfb): pass.
- Pack: pass, `dist/linux-unpacked/astradesk` present (235 MB),
  `dist/` removed after.
- All `ui-final-*.png` opened and inspected; every in-page
  assertion in `scripts/ui-final-shots.js` passed (pill texts,
  snap settle with zero sliced rows, placeholder fit, cursor snap).

### Still not perfect (updated)

- Speaking face never triggers (no spoken replies) — honest, not
  faked.
- Failed local steps record nothing in history, so a session of
  only failures shows 0 entries; the dashboard safety-block counter
  still counts blocks.
- Live stream fps was not re-measured this round (mocked voice path
  starts the display capture unreliably under Xvfb); round 3's
  7.8–10.0 fps stands as the last live measurement, not claimed as
  current.
- Push still blocked: `anilkumara9/astradesk` does not exist yet and
  there is no valid token. Commit locally only.

## Pill-only bar (16 Dec 2026)

Boss sent the bar screenshot back: a white box below the Listening
pill ("Privacy mode is on: local only." with an X) that had no
business being there, and Skydive references showing the conversation
as the pill itself. The whole bar is now robot head + one pill,
nothing below.

### What changed

- Deleted from the bar: the command/input row, the whole
  conversation card (bubbles, thinking row, answer, dismiss X), the
  identity line with model/state, and the old gear/stop buttons.
- The pill is the single conversation surface: Listening / Thinking /
  the user's utterance / the assistant's reply / the current task,
  one line, 48 chars + ellipsis. Click expands to the full text and
  the recent exchange; click again collapses.
- Typing happens inside the pill, not in a row below it.
- Privacy mode is a lock inside the pill plus a line in the expanded
  pill plus the Settings toggle. No box, no banner, no second row.
- Safety/teach Confirm buttons live in the expanded pill and a pause
  opens it, so the button cannot be invisible.
- Window resized to head + pill only: 94 → 216px tall. Idle main
  height measured 188px (184px in privacy mode), no dead space
  where the old box was.

### Defects found and fixed in this round

- Go button kept its submit arrow after the input was cleared
  programmatically. `exitTyping()` now refreshes the button state.
- The comparison shot rendered blank twice (file:// images blocked
  inside a data: page; then a `#` hex color truncating the data URL
  at the fragment). Fixed with embedded base64 images, `rgb()`
  color, and showing the window inactive before capture.
- Smoke and the ui-final shot script still referenced the deleted
  `#activeModel`, `#stop`, and `#state` elements; all updated to the
  pill (`activeModelLabel`, `#pillStop`, `#pillText`).

### Verification this round

- `npm run check`: 263 tests pass, 0 fail (257 + 6 new
  `test/pill-only.test.js`).
- Smoke (`scripts/smoke.js` under Xvfb): pass, all 10 sections.
- Pack: pass, `dist/linux-unpacked/astradesk` present (235 MB),
  launched under Xvfb, `dist/` removed after.
- `scripts/ui-final-shots.js` re-run: pass.
- All 12 `pill-only-*.png` opened and inspected: idle Listening
  with nothing below; long line truncated with ellipsis;
  expanded pill with full user + assistant text; privacy mode with
  lock in the pill and no box; thinking; working; typing inside the
  pill; safety pause with a visible Confirm button; side-by-side
  with the Skydive target.
- Side-by-side verdict: layout matches Skydive (character + one-line
  pale blue pill + black stop, nothing below). Character differs on
  purpose: the robot head boss chose, not Skydive's flower orb.

### Still not perfect (updated)

- Speaking face never triggers (no spoken replies) — honest, not
  faked.
- Failed local steps record nothing in history, so a session of
  only failures shows 0 entries; the dashboard safety-block counter
  still counts blocks.
- Live stream fps was not re-measured this round (mocked voice path
  starts the display capture unreliably under Xvfb); round 3's
  7.8–10.0 fps stands as the last live measurement, not claimed as
  current.
- The "Sharing mic + screen" i18n string is now unused (the pill
  says "Listening" while voice is on); left in the locale files.
- Push still blocked: `anilkumara9/astradesk` does not exist yet and
  there is no valid token. Commit locally only.
