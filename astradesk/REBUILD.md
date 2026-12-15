# OpenSky rebuild — what changed and how it was verified

Source: OpenSky v0.6.3 (MIT), cloned at `source/` (HEAD `4bed6b4`).
Rebuilt tree: `rebuilt/` — same files plus the changes below. Nothing was
pushed anywhere; no token was used. All paths below are relative to
`rebuilt/` unless stated.

## Known-issue fixes (each re-verified in source first)

### a. Linux `typing()` always returned false — `app/linux.js:141`
Real check now. On X11 it runs `xinput list` once (cached keyboard ids),
then `xinput --query-state <id>` and reports true when any `key[N]=down`
line appears. On Hyprland there is no unprivileged key-state signal
(`hyprctl`/`wtype` expose none), so it tries the same `xinput` query under
XWayland as a best effort and returns false when no X11 keyboard state is
visible. That limit is honest, not a stub: the X11 path is a real query.
`typing()` is now async; both call sites in `app/main.js:427,577` await it
(awaiting a sync boolean still works for the macOS/Windows driver).
Test: `test/rebuild.test.js` — held key, idle keyboard, missing xinput.

### b. `click()` ignored its coordinates — `app/linux.js:82`, `app/native.js`
Linux `click(point, button, count)` now moves to the passed point first
(Hyprland dispatch / `xdotool mousemove`) and clicks there; a missing or
invalid point keeps the old behaviour (click where the cursor is) so local
voice "click" still works — `main.js` resolves that to the live cursor
before validation. Windows `click(p, ...)` in `native.js` now calls
`SetCursorPos(p)` first; macOS Quartz already took the point. `act()`'s
move-first plus `alignWindowsPointer()` remain as defence.
Test: `test/rebuild.test.js` — Hyprland click emits move then click;
`test/linux.test.js` unchanged expectations still pass.

### c. `validate()` had no chord check and bare clicks fired at the cursor — `app/commands.js:178`
`press` steps now go through the shared `parseChord()` (known modifiers
plus one known key; unknown/empty/too many modifiers rejected with the
reason). `click`/`double_click`/`right_click` without `x` and `y` are
rejected with "Click needs coordinates". The local voice path resolves a
bare "click" to the live cursor position in `main.js` `act()` before
validation, so "click" still means "click here" for the user while a model
can no longer fire a coordinate-less click. Three client call sites
(`app/chat-completions.js:41`, `app/codex.js:273`,
`app/local-vision.js:122`) now pass the local step straight to `act()`
instead of validating before the coordinates exist.
Test: `test/rebuild.test.js`; `test/core.test.js` bare-click cases updated
to use coordinates.

### d. Record filename was `Date.now()` only — `app/main.js:620`
Now `Opensky-<ms>-<8 hex random>.webm`. Two recordings in the same
millisecond no longer overwrite each other.

### e. `mods.reverse()` mutated in place — `app/linux.js`
Hyprland `press()` now spreads `[...wtypeMods].reverse()`. Same emitted
`wtype` args as before (verified by `test/linux.test.js`); the copy removes
the latent mutation.

### f. `openProgram()` TypeError on a missing Windows target — `app/main.js:499`
Uses `desktopTarget()` from `app/apps.js`, which returns null for unknown
apps (with a `hasOwn` guard, so even `"constructor"` cannot slip through
the prototype). Unknown apps now fail with "Unsupported app", never a
TypeError.

### g. Dedup: three app-launch tables, three key tables
- `app/apps.js` (new) is the single app-launch table: each app carries its
  mac name, Windows target and Linux command. `app/commands.js` derives
  `programs` from it, `app/linux.js` launches from it, `main.js`
  dispatches from it. Adding an app is now one edit.
- `app/keys.js` (new) is the single chord-syntax table:
  `parseChord()` decides validity once. `app/linux.js` (X11 symbols),
  `app/native.js` (macOS/Windows keycodes) and `app/commands.js`
  (validation) all use it; the per-platform tables remain only as
  keycode/symbol mappings, which cannot be shared without breaking
  behaviour. `app/shortcuts.js` phrases stay separate: they are natural
  language ("open a new tab"), not a key table.
- While deduping, the same prototype hole as (f) was fixed in
  `desktopTarget()`/`linuxCommand()` (`Object.hasOwn`).

### h. Duplicate Error-prefix stripping — `app/errors.js` (new)
One helper, `cleanErrorMessage()`, loaded as a plain script in `bar.html`
before both users and require-able from Node. `app/bar.js` `fail()` and
`app/setup.js` `message()` both use it now.

### i. `#settings` defined twice — `app/style.css`
Merged into one rule with the effective values: the later rule won in the
browser, so the merged rule keeps `border: 0`, `max-height: 590px`
(the 540px value was dead), `padding: 20px 7px 16px`, `margin: 0 14px`,
`overflow: auto`. The shared `#response, #settings` rule is now
`#response` only. No visual change; verified by the settings screenshots.

### j. `phrases.json` only localised calculator/browser offline
Added offline "open X" forms for every other app in the open allow-list
(calendar, mail, notes, files, settings, music, camera, spotify, chrome,
slack, textedit, notepad) in English plus German, French, Spanish,
Portuguese and Italian. `app/languages.js` now registers all of them in
the exact-match phrasebook and skips languages that lack a form instead
of crashing. The other 61 languages keep calculator/browser until a
native-speaker form exists; that gap is explicit, not hidden.
Test: `test/rebuild.test.js` — every defined form round-trips through
`local()` + `validate()`.

### k. Label OCR was white-text-only — `app/label-worker.js`
The binarisation mask now accepts ink in both directions: bright text on
a dark surface (unchanged thresholds) or dark text on a bright surface
(`gray < 61`, `gray < mean - 33`, `mean > 90`). Tried tightening the
bright thresholds first (205/45/150): it fixed a synthetic 64px fixture
but dropped muted `#c8c8c8` text entirely, so the original bright
thresholds were kept. Fixtures are realistic 1280x720 settings pages
(`test/fixtures/label-dark.*`, `label-light.*`); both read at 0.63–0.97
confidence. Test: `test/label-worker.test.js` (real tesseract-wasm run).

## New features (all tested, no stubs)

### Provider fallback chain — `app/fallback.js`, `app/main.js:730`
`fallbackChain()` orders primary first, then every other configured
provider (cloud providers with a key, local providers with a configured
model). `askWithFallback()` tries each in turn; on failure the bar shows
"X failed, trying Y…" and the next provider is tried. ChatGPT
subscription is never auto-tried: it needs an interactive sign-in, so it
can only be primary. The chain is shown in Settings ("If gemini fails,
Opensky retries with api."). Limit: fallback triggers on thrown errors
from `connect()`/`ask()`; a provider that fails only through its async
`fail` callback still ends the turn with its own message.
Test: `test/rebuild.test.js` — chain order, retry order, all-fail throw.

### Offline-first / privacy mode — `app/privacy.js`, `app/main.js:184`
One toggle in Settings (Options tab) plus `privacyMode` in saved config.
When on, `connect()` refuses every cloud provider before any key, prompt,
frame or audio can leave the machine, and the fallback chain is filtered
to local providers only. Built-in commands and local models (Ollama,
Studio, MiniCPM) keep working. Turning it on stops any live session.
Test: `test/rebuild.test.js` — cloud blocked, local allowed, off = open.

### Multi-step task macros — `app/macros.js`, `app/main.js:199`
Named sequences stored locally in `userData/macros.json` (max 50 macros,
8 steps each). Steps are plain local-command lines ("open calculator",
"press primary+t", "click 500 400") parsed with the same matcher as typed
commands, so a macro can only do what a typed command could. Settings has
a Macros section (list with Run/Delete, name + steps form); a macro also
runs from the bar via the settings list. Bad lines are rejected at save
with the offending line named.
Test: `test/rebuild.test.js` — parse, persist, delete, bad-line error.

### Smarter pointing: dual-theme OCR + re-verify before click
Dual-theme OCR is (k) above. Re-verify lives in `app/main.js` (`reverify()`
+ `app/pointing.js:86` `reverifyPoint()`): when a batch contains a `label`
step followed by a click, the click is re-checked against a fresh frame —
the label is re-read with OCR, a small drift snaps the click to the new
spot, a missing or jumped label aborts with "…is no longer where it was.
Stopped before clicking." It only runs when a capture is already active
(`media("active")`, `app/bar.js`); otherwise it keeps the original point
instead of popping a capture picker mid-action. Move-first +
`alignWindowsPointer()` still defend the click itself. Limit: a click in
a later turn than its label carries no label text, so it cannot be
re-verified; only label+click in one batch is covered.
Test: `test/rebuild.test.js` — snap, vanish, far-jump, no-frame cases.

### Session history + cost guard — `app/history.js`, `app/main.js:217`
Local log in `userData/history.json` (last 200 entries): timestamp,
provider, action summary. Per-provider call counts per calendar day.
`dailyCap` (Settings, 0 = no limit) blocks cloud calls once hit, with a
plain message naming the count. Counts reset daily; entries older than 7
days are dropped. Settings shows "Cloud calls today: N of cap" and the
last 10 history rows.
Test: `test/rebuild.test.js` — counts, cap message, next-day reset.

### Fuzzy local-command matching — `app/fuzzy.js`, `app/commands.js`
After the exact matcher misses, typos in a built-in phrase are tolerated
("opne calculator", "scrol down"). Gating is strict on purpose: input
must be letters/digits/spaces only, same word count as the candidate, and
every word within a small edit distance (2 for words of 4+ letters, 1 for
short words), plus a clear margin over the runner-up. "open ../Documents"
and "open calendar and find lunch" do not match. Never used for model
output or transcripts.
Test: `test/rebuild.test.js`, plus the pre-existing `test/shortcuts.test.js`
guards (which caught the first, too-eager version).

## UI
- Settings → Preferences gains: Privacy mode checkbox, daily cloud call
  cap input + today's count, fallback note, Macros section, Session
  history section (`app/bar.html`, `app/setup.js`, `app/main.js` IPC
  handlers `privacyMode` / `dailyCap` / `macros` / `saveMacro` /
  `deleteMacro` / `runMacro` / `history`; channels added to the
  `app/preload.js` allow-list).
- Two CSS defects found by the screenshots and fixed: the new labels
  wrapped because `input { width: 100% }` squeezed them — `#privacyMode`
  now has an explicit 17px width like `#slow`, `#dailyCap` is fixed at
  110px (`app/style.css`).

## Verification (logs in `../verification/`)
- `npm run check` (prettier + `node --test`): exit 0 — **140 tests pass,
  0 fail**, including 13 new rebuild tests and 2 new label-worker tests.
  (`verification/check.log`)
- `npm run smoke` under `xvfb-run` with `ELECTRON_DISABLE_SANDBOX=1` as
  root: exit 0. (`verification/smoke.log`)
- `npm run pack` (`electron-builder --dir`): exit 0, produced
  `dist/linux-unpacked/` (removed after verification; gitignored).
  The packed binary was also launched headless under Xvfb for 20s and
  stayed up (only benign dbus errors). (`verification/pack.log`,
  `verification/packed-launch.log`)
- Screenshots: real app under Xvfb, `verification/screenshots/` —
  standard set via `scripts/screenshots.js` plus rebuild shots via
  `scripts/rebuild-screenshots.js` (`rebuild-options.png`,
  `rebuild-options-bottom.png`, `rebuild-privacy-row.png`,
  `rebuild-bar.png`). Every PNG was opened and inspected; the two
  wrapping defects found that way are fixed and re-shot.

## What was NOT fully fixed
- Linux `typing()` on Hyprland: no unprivileged key-state signal exists
  (see (a)). X11 is a real query; Hyprland falls back to an XWayland
  `xinput` best effort, else false. Documented here, not hidden.
- Provider fallback only catches thrown errors, not async `fail`
  callbacks (see above).
- Re-verify covers label+click in one batch only (see above).
- Offline phrasebook: 61 of 67 languages still only localise
  calculator/browser (see (j)).
