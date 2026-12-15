# AstraDesk rebuild — what changed and how it was verified

**Current state (16 Dec 2026):** AstraDesk 0.6.3, local head is the GlassyUI glass round commit below. Robot-head character (square, `robot-heads` vendored, MIT), pill-only bar (conversation lives in the Listening pill only, nothing below it), Skydive-style orb + pill + black agent cursor, live stream, provider fallback, privacy mode, macros, dual-theme OCR, history + cost cap. **283 tests pass, 0 fail.** Install: `npm install` (`node_modules/` is not in the repo) then `npm start`; build: `npm run pack`. No Skydive parity claimed — see the honest comparison below. Home: https://github.com/anilkumara9/astradesk

Source: OpenSky v0.6.3 (MIT, saadkamal/opensky), cloned at `source/` (HEAD `4bed6b4`).
Rebuilt tree: `rebuilt/` — same files plus the changes below. Earlier commits
`733d381` and `070a121` were pushed to anilkumara9/opensky; the full history
now lives at https://github.com/anilkumara9/astradesk. All paths below are
relative to `rebuilt/` unless stated.

## Pill-only bar (latest, commit `690a41e`)

Conversation lives in the Listening pill only, like Skydive on Mac: robot head + one-line pale blue pill + black stop button, nothing below the bar. Pill shows Listening / Thinking / the current utterance or task (48 chars + ellipsis), click to expand to full text and recent exchange, click again to collapse. Typing happens inside the pill. Privacy mode is a lock in the pill, no box below. Window height 94 → 216.

## AstraDesk rename + premium UI (this round)

**New name: AstraDesk** — Astra (stars) + Desk (desktop). Checked before
renaming: `anilkumara9/astradesk` returns 404 (free under that account);
only 13 repos globally are named `astradesk` on GitHub search, vs
SkyForge 419, Zephyr 13,916, Aether 27,199. Backups if boss rejects it:
OrbitMind (33 global), NovaDesk (167).

### Rename log

- Product name everywhere it is the product: `package.json`
  (`astradesk` / `AstraDesk` / `app.astradesk.desktop`, executable
  `astradesk`, artifact `AstraDesk-*`), `app/*` (bar, tray, setup,
  updates, i18n keys + Korean values, record filenames
  `AstraDesk-<ms>-<hex>.webm`), `scripts/*`, `test/*`, `README.md`,
  `REBUILD.md`, `CONTRIBUTING.md`, `SECURITY.md`, `.github/*`,
  `packaging/omarchy/astradesk.lua` (file renamed), `docs/*` including
  `docs/inside-astradesk/` (directory renamed) and `docs/index.html`
  metadata. GitHub/update URLs now point to
  `anilkumara9/astradesk` (repo not yet created).
- Env vars renamed `OPENSKY_*` → `ASTRADESK_*`, with a deprecated
  fallback: new `app/env.js` (`envValue`) reads `ASTRADESK_` first, then
  `OPENSKY_`, so existing setups keep working. Wired into
  `providers.js`, `local-services.js`, `realtime.js`.
- Spoken wake word: `app/commands.js` `spoken()` now strips
  "Hey AstraDesk," / "AstraDesk,"; "Hey, Open Sky" stays as a legacy
  alias. Test: `test/shortcuts.test.js`.
- Icon: new solid-navy Astra star mark (`assets/icon.svg`, no gradient),
  regenerated with `npm run assets` (`icon.png` 1024, `tray.png` 36,
  `banner.png`, `social.png`).
- Translated READMEs (`docs/languages/*`, 75 files): prose NOT
  retranslated. Only mechanical links updated so tests and links stay
  true: Omarchy file path, download URLs (now
  `anilkumara9/astradesk` + `AstraDesk-` artifacts), demo preview links
  (`anilkumara9.github.io/astradesk/#demo`, `#stargazing`).
- Intentionally NOT renamed, with reasons: `LICENSE` (upstream
  copyright "Saad Kamal and Opensky contributors"); `docs/benchmarks/*`
  (measurement data); `docs/demo/*` media files (upstream demo
  recordings); upstream links that must stay — `saadkamal/opensky`
  credit in README/REBUILD, `saadkamal/monstarx-studio` paths, and the
  upstream demo/blog links still present in translated READMEs.
- After the rename, `grep -rni opensky` over the tree (excluding
  `node_modules`, `.git`) returns only those intentional upstream
  references. Test: `test/rename.test.js` asserts no visible UI string
  says OpenSky, the package identity, the README credit, and the env
  fallback.

### Premium UI changes

Followed `local-ui-skills`: `baseline-ui`, `fixing-accessibility`
(WCAG 2.2 AA), `fixing-motion-performance`. No gradients, no glow, no
purple/cyan, one solid accent (`#1765e8`, hover `#1459cc`).

- Tokens: higher-contrast muted text (`#55647a` light / `#b3bfd4`
  dark), solid surfaces, one shadow scale, 14px card radius.
- Bar: solid accent mic button (was a blue gradient), 36–40px touch
  targets, privacy status as a card, new star icon, placeholder
  "Ask AstraDesk to do something…".
- Settings: sections with consistent labels/controls, `details`
  (Macros / History / Speed) as bordered cards, visible
  `:focus-visible` outlines everywhere, `aria-label` on the dismiss
  button. The sticky footer is now solid (was translucent, so text
  peeked out below it) with `scroll-padding-bottom: 84px`; the bottom
  shot shows Skip/Continue fully visible, nothing cut off. A row
  half-hidden under the sticky footer mid-scroll is expected sticky
  behaviour, not a defect — scrolling reveals it.
- Overlay: teach ring stays white/blue; teach text is now solid dark
  navy `#0f2a5c` with white text (12:1) instead of `#1765e8` (4.6:1).
  Highlight boxes use a solid `#1765e8` border.
- Motion: transform/opacity only, at most 150ms `ease-out`, and
  `prefers-reduced-motion: reduce` disables all animation.
- Flaky-test fix found on the way: `test/speed.test.js` parallel bound
  was 100 ms and measured 158 ms under a loaded full-suite run while
  passing alone 3/3 — bound relaxed to 300 ms with a comment;
  parallelism is proven by `maxActive`, not the wall clock.

### Verification (this round, Linux x64, Xvfb)

- `npm run check`: exit 0, **215 tests pass, 0 fail** (209 + 6 new
  rename tests). Prettier clean.
- `npm run smoke` (`ELECTRON_DISABLE_SANDBOX=1 xvfb-run`): exit 0 —
  label dispatch 53 ms, warm submit-to-overlay median 7.5 ms, p95
  29.6 ms (`verification/smoke-astradesk.log`; DBus errors are VM noise).
- `npm run pack -- --publish never`: exit 0, `dist/linux-unpacked/`
  contained the `astradesk` binary (284M; `dist/` removed after).
- Screenshots (`scripts/astradesk-screenshots.js`, all opened and
  inspected; one defect found and fixed — translucent footer letting
  text peek below it — then re-shot):
  `verification/screenshots/astradesk-bar.png`,
  `astradesk-options.png`, `astradesk-options-bottom.png`,
  `astradesk-teach-overlay.png`, `astradesk-teach-bar.png`,
  `astradesk-safety.png`, `astradesk-dashboard.png`.

### Push status

Commit ready locally, NOT pushed: the GitHub token was revoked after
the last push, and no valid token was supplied for this job. The new
repo `anilkumara9/astradesk` does not exist yet — it needs creating
(with a fresh repo-scope token) before this commit can land. Nothing
was pushed to `anilkumara9/opensky` (remote still `070a121`) or to
anilkumara9.

## UI audit fix + Alfred conversation view (this round)

Boss sent back the AstraDesk bar and options screenshots: a lot of
mistakes in the UI — scroll, colour, everything. Every defect below was
fixed, then re-shot. Full list with before/after shots: `UI_AUDIT.md`
at the repo root (`../UI_AUDIT.md`). Tests: `test/ui-audit.test.js`.

### Palette (replaces the old `#1765e8` Bootstrap blue everywhere)

Deep navy surfaces, one muted-but-clear accent, no gradients, no glow,
no purple/cyan. All muted text is WCAG AA (4.5:1) or better.

| Token | Light | Dark | Contrast (text on surface) |
| --- | --- | --- | --- |
| Ink | `#16202e` | `#e9edf5` | 15.4:1 on light, 15.4:1 on dark |
| Muted | `#47586c` | `#c0ccdd` | 6.9:1 on light, 10.8:1 on dark |
| Line / line-strong | `#1b2a441f` / `#1b2a4440` | `#ffffff29` / `#ffffff40` | — |
| Surface / surface-2 | `#f7f8fa` / `#e9edf3` | `#141926` / `#1d2536` | — |
| Accent solid / hover | `#2456c8` / `#1d46a6` | same | White on `#2456c8`: 6.5:1; white on `#1d46a6`: 8.5:1 |
| Accent text | `#2456c8` | `#8fb4ff` | 6.1:1 on light, 8.5:1 on dark |
| Accent soft | `#e7eefc` | `#1c2a47` | — |
| Danger / hover | `#9a3412` / `#7c2d12` | same | White on `#9a3412`: 7.3:1; white on `#7c2d12`: 9.4:1 |
| OK | `#0f7a4d` | `#5fd3a0` | — |
| Teach navy | `#0f2a5c` | same | White on `#0f2a5c`: 13.9:1 |

Radius token 14px → 12px. The old accent white-on-`#1765e8` was 5.2:1;
the new white-on-`#2456c8` is 6.5:1.

### Scroll fix (the big one)

`#settings` was itself the scroll container with a sticky footer inside
it, so the "Mouse speed / Normal" row slid half under the footer and
could not be read or used. That is a defect, not expected sticky
behaviour. Structural fix, `app/bar.html`: `#settings` is now a fixed
590px flex column with `overflow: hidden`; new `#settingsBody` is the
only scroller; the footer is a normal static flex child after the body,
outside the scroll area. Content can no longer slide under the footer.
`app/style.css` also gives the body 24px bottom padding, a 10px rounded
WebKit thumb with no arrow buttons, and `scrollbar-gutter: stable`.

### Bar fixes

- Bar widened 480px → 560px (`BAR_WIDTH` in `app/main.js`, all three
  places) and the placeholder lost its trailing ellipsis: "Ask
  AstraDesk to do something", no truncation in the default state.
- Gear and mic buttons 40px, go button 44px, dismiss 36px, all grid
  centred; mic is now the deeper `#2456c8` with a flat shadow, no glow.
- Privacy/status box is now one surface with the bar shell, border,
  12px radius, text and dismiss X vertically centred.
- Version: settings now shows the real app version from
  `package.json` ("AstraDesk 0.6.3") and labels the Electron version
  separately ("Electron 45.7.0 · Updates from GitHub"). `app/main.js`
  passes `version: packageVersion` and
  `electronVersion: process.versions.electron`. `app/updates.js` still
  uses `app.getVersion()` for update checks on purpose: in a packaged
  app that returns the app version.
- One control system: inputs, selects, textareas share 40px height,
  10px radius, `line-strong` border, one focus ring; placeholder at
  full opacity; `kbd` is ink text, not a dim button lookalike.

### Conversation view + Alfred

Boss's reference style: a clean chat UI — light background, soft
light-grey user bubble, white assistant bubble, generous spacing,
simple sans text, no heavy chrome. Applied to the bar's response area
(`app/bar.html`, `app/style.css`): `#response` is now a light
conversation card (`#f4f5f7`) inside the dark shell, always light so
the bubbles read the same in both themes. User bubble `#e9eaec` (dark
ink text on it), assistant bubble `#ffffff` with a hairline border.
Session history and macro rows in settings read as the same chat:
past commands are grey user bubbles. The dark shell stays for the bar,
settings, overlay, dashboard and safety; only the conversation card is
light, by design, not half dark/half light.

Alfred is the assistant character: a yellow blob with round glasses
and a black bowtie, drawn from scratch as `assets/alfred.svg` (no
trademarked image copied). He sits beside assistant messages in the
bar, beside the teach text on the overlay (`app/overlay.js`,
`app/label.css`), and the safety/teach confirmations share the same
assistant bubble, so he is there for the safety pause too. On submit
the command appears as a grey user bubble and Alfred shows
"Alfred Thinking..." until the first reply arrives (`app/bar.js`:
`status()` retires the thinking row, `busy` re-shows it while work
runs with no reply yet).

### dots-10 investigation (what the boss's command really is)

`npx shadcn@latest add @shadcn-space/dots-10` installs **Dots 10 -
Circle** from Shadcn Space (`https://shadcnspace.com/r/dots-10.json`,
free, `isPro: false`): a round amber dot with dash eyes that blink
and look around — it is a character, not a three-dot loading spinner.
It is React + `motion`, so it cannot drop into this vanilla
Electron HTML/CSS/JS app without forcing a React/shadcn stack in just
for one animation. Instead its behaviour was vendored/adapted as plain
CSS/JS and credited here and in `assets/alfred.svg`:

- Amber dot (here Alfred's blob, `#f6c945`), eyes blink every ~4s
  (CSS `alfred-blink`, scaleY 0.1 for ~200ms) and glance around at
  random 1.2–2.8s intervals, centre 25% of the time (JS in `app/bar.js`,
  `translate` on `.alfred-glance`).
- Body hops: `translateY(-4px)` over 0.45s, repeating every ~2.95s
  (CSS `alfred-hop`).
- The thinking dots beside "Alfred Thinking..." are the standard
  three-dot bounce loader pattern (3 dots, 1.2s cycle, 0.2s stagger —
  reui `c-spinner-10` / animbits `loaders-dots`): plain spans,
  `translateY` + opacity only, `aria-hidden`, the text carries the
  state for screen readers.
- Everything animated is transform/opacity only, and
  `prefers-reduced-motion: reduce` disables it all (CSS kills the
  animations; the JS glance interval never starts).

### Verification (this round, Linux x64, Xvfb)

- `npm run check`: exit 0, **225 tests pass, 0 fail** (215 + 10 new
  UI-audit tests). Prettier clean.
- `npm run smoke` (`ELECTRON_DISABLE_SANDBOX=1 xvfb-run`): exit 0.
- `npm run pack -- --publish never`: exit 0, `dist/linux-unpacked/`
  contained the `astradesk` binary (`dist/` removed after).
- Screenshots (`scripts/astradesk-screenshots.js`, all opened and
  inspected):
  `verification/screenshots/astradesk-ui-fix-bar.png`,
  `astradesk-ui-fix-chat.png`, `astradesk-ui-fix-thinking.png`,
  `astradesk-ui-fix-options-top.png`,
  `astradesk-ui-fix-options-middle.png`,
  `astradesk-ui-fix-options-bottom.png`,
  `astradesk-ui-fix-teach-overlay.png`,
  `astradesk-ui-fix-teach-bar.png`, `astradesk-ui-fix-safety.png`,
  `astradesk-ui-fix-dashboard.png`.
  The bottom shot proves the last options row is fully visible above
  Skip/Continue; the script asserts it in-page (body scrolled to
  bottom within 2px, last row clear of the footer by 1px) and asserts
  the placeholder is not truncated.

### Push status (this round)

Commit ready locally, NOT pushed: no valid token, and
`anilkumara9/astradesk` does not exist yet. Nothing was pushed to
`anilkumara9/opensky` or anilkumara9.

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

Now `AstraDesk-<ms>-<8 hex random>.webm`. Two recordings in the same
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
AstraDesk retries with api."). Limit: fallback triggers on thrown errors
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

- `app/pointing.js:86` `reverifyPoint()`): when a batch contains a `label`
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

## Skydive-beating round (15 Dec 2026) — measured, not claimed

Boss order: make it more powerful than OpenAI Skydive
(openai.com/index/meet-skydive/). Honest framing first: **we cannot match
GPT-6 frontier model intelligence, and "super AGI" is not a real claim.**
This build does not claim it. Intelligence is bounded by whichever provider
model the user picks. What we can beat Skydive on is platform, price,
choice, privacy and measured local speed — and those are the things this
round adds and measures. Speed numbers below are local dispatch latencies
on this machine (Linux x64, Xvfb), not OSWorld task times; we did not run
OSWorld and do not claim task-level parity with Skydive's ~2 min/task.

### New features (all tested)

1. **Live screen stream** — `app/stream.js`, `app/main.js` frame cache +
   `startFrameStream()`. The model reads a continuous frame feed instead
   of one screenshot per round: the stream loop polls the active capture,
   forwards only changed frames (hash differs) at 1–5 fps (configurable),
   and the provider's `frame()` call returns the freshest changed frame
   from cache (fresh < 1.5 s) instead of capturing again. Measured:
   13 frames in 0.6 ms, 4 sent, 9 skipped at 2 fps
   (`verification/skydive-timings.json`). Limit: the loop only runs while
   a capture is already active; it never pops a capture picker.
2. **Start-while-talking** — `app/early.js`, `ipcMain "partial"` in
   `app/main.js`. A partial transcript that is already a complete, safe
   local command ("open calculator", "scroll down") starts at once instead
   of waiting for the utterance to finish. Gated to open/scroll/label/
   screenshot only — never type, press or click early. The full-command
   handler skips a step that already ran early (same step within 5 s), so
   nothing runs twice. Limit, stated plainly: the channel is wired and
   unit-tested, but today's live providers report final transcripts, so
   it fires when a provider reports partials (e.g. local Whisper
   streaming), not on every voice turn.
3. **Overlay annotations + teach mode** — `app/overlay.js` `annotate`,
   `app/label.css` `.annotate`, `app/main.js` `annotate()` +
   `waitTeach()`, bar Confirm button. Every click is drawn as a numbered
   ring on the overlay with an explanation beside it; in teach mode the
   click waits for the user to confirm in the bar. Screenshots:
   `verification/screenshots/skydive-teach-overlay.png`,
   `skydive-teach-bar.png`.
4. **Real-time safety guard** — `app/safety.js`, `app/main.js` `act()`.
   Runs before EVERY tool batch, not just as prompt text. Blocks terminal
   access, credential-looking text, destructive shell commands, and
   send/purchase/delete/publish/commit steps (including Enter after such
   a type) until the user confirms in the bar; the block is logged and
   counted. Verified end to end: a credential-typing batch paused with
   "Safety check paused this action…" and the safety count rose to 1.
   Screenshot: `skydive-safety.png`. Rule-based, not model-based: it
   cannot judge intent, only patterns.
5. **Interrupt priority + mouse speed** — `app/main.js` `arm()` polls
   every 25 ms on Linux (100 ms Hyprland), down from 45/140 ms; the user
   always wins within one poll. Mouse speed is now a real setting
   (Slow 16 frames / Normal 4 / Fast 1, settle 250/55/15 ms) in
   `app/mouse-speed.js`, replacing the old slow checkbox. Interrupt
   detection is recorded as the poll window; no takeover occurred during
   verification, so no observed pause latency was recorded — the bound is
   the 25 ms poll, not a measured pause.
6. **Planner + verifier loop** — `app/planner.js`, `ipcMain "runPlan"`.
   A request splits on "then" into ordered steps (local steps run locally,
   the rest go to the model); after each step the screen is re-read, a
   mismatch retries once, then it aborts with a clear reason — never a
   silent wrong click. Verify only has a signal for clicks (label
   re-check) and for model/click/type/scroll steps (frame hash must
   change); other steps are accepted. Measured: a 2-step plan ran in
   26–47 ms end to end (`verification/skydive-timings.json`).
7. **Task memory** — `app/task-memory.js`. The last successful plan for a
   repeated request is remembered locally (`tasks.json`, max 20) and
   replayed by "do that again" / "same as yesterday" / the exact request.
   Failed plans are never remembered. Verified: replay returned
   `source: "memory"`.
8. **Speed dashboard** — `app/metrics.js`, Settings → Speed. Shows real
   local numbers only: per-kind sample count, median, p95 (frame, OCR,
   action, provider round-trip, interrupt), tasks completed, safety
   blocks. Measured in verification: action execution 5 samples, median
   1 ms, p95 1–3 ms (label steps only — small, fast steps, not model
   calls); label command to visible overlay 9–65 ms across two runs;
   smoke warm submit-to-overlay median 13.4 ms, p95 53.0 ms (20 samples).
   Screenshot: `skydive-dashboard.png`.

### Skydive comparison (honest)

| Area               | Skydive (OpenAI page)                             | This rebuild                                                                                                                                |
| ------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Platform           | macOS only at launch                              | macOS + Windows + Linux — we win                                                                                                            |
| Price / cap        | Pro / Business Premium, 5–25 hrs/week             | Free, open source, no weekly cap (daily cloud cap is user-set, 0 = none) — we win                                                           |
| Model              | GPT-6 family only                                 | 10 providers incl. local models — we win on choice                                                                                          |
| Model intelligence | GPT-6 frontier                                    | Bounded by the provider the user picks — Skydive wins, plainly                                                                              |
| Speed              | 10x faster, 17x/26x response, OSWorld ~2 min/task | Local dispatch measured: label→overlay 9–65 ms, 2-step plan 26–47 ms, action median 1 ms — not OSWorld, not comparable, no task-level claim |
| Live view          | Streamed video feed                               | Continuous changed-frames feed, 1–5 fps — same idea, lower fps                                                                              |
| Voice              | Streamed audio tokens                             | Live providers stream audio; start-while-talking for safe locals only                                                                       |
| Overlay / teach    | Annotations + teach mode                          | Numbered rings + teach confirm — matches in kind                                                                                            |
| Safety             | Real-time checks, pause before send/delete        | Pre-action guard on every batch + confirm — matches in kind, rule-based                                                                     |
| Privacy            | No screen/audio stored                            | Local-first, privacy mode blocks cloud, everything in userData                                                                              |

### Verification (this round, logs in `../verification/`)

- `npm run check`: exit 0 — **147 tests pass, 0 fail** (7 new in
  `test/skydive.test.js`). (`verification/check.log`)
- `npm run smoke` under Xvfb: exit 0. (`verification/smoke2.log`)
- `npm run pack`: exit 0; packed binary launched headless under Xvfb and
  stayed up 20 s (killed by the 20 s timeout, exit 124 — expected).
  (`verification/pack.log`, `verification/packed-launch.log`)
- `scripts/skydive-verify.js` under Xvfb: exit 0 — stream dedupe,
  runPlan + memory replay, safety block + count, and all four screenshots.
  (`verification/skydive-verify.log`, `verification/skydive-timings.json`)
- Screenshots inspected visually; two defects found that way were fixed
  and re-shot: the teach ring's "1" was invisible on its fill (now a
  white ring with a blue 1) and a stale Confirm button stayed visible
  after a new status (status() now retires both Confirm buttons first).

### What was NOT claimed

- No "super AGI" claim anywhere in code or README.
- No OSWorld / task-time comparison: not run, not claimed.
- Early-start fires only on reported partial transcripts (see 2).
- Safety guard is pattern-based, not intent-based (see 4).
- Interrupt latency is reported as the 25 ms poll bound, not an observed
  pause (see 5).

## What was NOT fully fixed

- Linux `typing()` on Hyprland: no unprivileged key-state signal exists
  (see (a)). X11 is a real query; Hyprland falls back to an XWayland
  `xinput` best effort, else false. Documented here, not hidden.
- Provider fallback only catches thrown errors, not async `fail`
  callbacks (see above).
- Re-verify covers label+click in one batch only (see above).
- Offline phrasebook: 61 of 67 languages still only localise
  calculator/browser (see (j)).

## Beat-Skydive round 2 (15 Dec 2026) — OSWorld baseline first, then the gap-closers

Boss order: beat Skydive as a product on measured real tasks, and beat
upstream v0.6.3 too. OSWorld measurement came first.

### OSWorld baseline — what was actually measured

Full OSWorld 2.1 was NOT run: it needs a dedicated Ubuntu VM plus
provider keys and cannot run on this headless Linux VM. Instead a local
proxy benchmark ran in the live Electron app under Xvfb, 12 real desktop
tasks, timed around the real IPC/dispatch path with no mocks
(`scripts/osworld-baseline.js`, `../verification/osworld-baseline.json`).
This is a local proxy, NOT OSWorld 2.1, and the numbers are not OSWorld
scores — that caveat is in both output files.

Baseline at head `070a121` (before this round), with `xdotool` and
`gnome-calculator` NOT installed on the VM: 7/12 passed, median 32 ms,
p95 103 ms — all 5 failures were missing tools, not app bugs. After
installing both tools and wiring this round: **12/12 passed, median
63 ms, p95 518 ms, total 1380 ms** (tasks now do real work instead of
failing fast, so total time rose while pass rate went 7 → 12). Task 7
(click a labelled button, 518 ms) is the slowest — it waits on the
real desktop. No provider keys were used; model steps were not run live.

### New in this round (all tested)

1. **Strongest-model routing** — `app/router.js`, wired in `app/main.js`
   `command` handler. Local built-ins stay local; named controls go to
   grounding; everything else goes to the strongest configured provider:
   Codex GPT-6 family first, then Gemini Live `gemini-4-live`, OpenRouter
   `google/gemini-4-neon`, Vercel `gemini-4-neon-fast`, Ollama local.
   Explicit choice in Settings → Frontier model (Auto / ChatGPT / Gemini /
   OpenRouter / Vercel / Ollama); privacy mode forces local only. Routes
   are counted in the Speed dashboard (`Routes: grounding:ollama ×1` in
   verification). `askWithFallback(input, head)` now starts from the
   routed provider instead of always the configured primary.
   Test: `test/router.test.js` (14 tests).
2. **Real grounding** — `app/grounding.js` + `app/a11y.js`, wired via
   `groundAndAct()` in `app/main.js`. OCR candidates (0.78 floor) are
   scored against the focused window's geometry (`xdotool` X11 /
   `hyprctl` Hyprland, fixed argv): OCR alone 0.8 (0.9 strong), OCR
   inside the focused window 0.95, no match or unresolvable ambiguity
   null — never a guess. A click with no point stops with "I couldn't
   locate X"; a `label` display falls back to its original placeholder
   mark. Accessibility tree: NOT available in this build (no AT-SPI
   binding on Linux, no AXAPI/UIA wired) — `queryAccessibilityTree()`
   reports unavailable instead of faking nodes. That is the remaining
   grounding gap vs a native implementation.
   Test: `test/grounding.test.js` (16 tests, real tesseract fixtures).
   Verified live: "click Save" with no capture and no running vision
   model refuses honestly — screenshot `beat-grounding-refusal.png`.
   Real bug found while wiring: the provider client's `fail()` displays
   its raw error and cancels the turn (epoch++), swallowing the caller's
   handling — so `groundAndAct()` now checks `verifyOllama()` BEFORE
   calling a local vision model.
3. **Speed: 10 fps feed + parallel safe steps** — `app/stream.js`
   (cap 5 → 10 fps, adaptive 1–10, ±1 per tick), `app/main.js`
   `startFrameStream` poll 250 ms → 100 ms (without this the 10 fps cap
   could never deliver more than 4 fps), `app/parallel.js` (scroll/label/
   screenshot only, cap 3, results in order; clicks/types/presses always
   sequential). Measured in unit tests: 6×50 ms scroll steps ~303 ms
   sequential → ~102 ms parallel (3.0×); frame hash 0.029 ms avg.
   Test: `test/speed.test.js` (8 tests).
4. **Model-based safety** — `app/model-safety.js` + `app/safety.js`
   `checkBatchModel()`, wired in `act()`. When a REST provider is
   available (OpenRouter / Vercel / custom) and the batch types, presses
   or opens, a terse classification call judges it; unsafe blocks with
   the model's reason, source `model`. No provider, a provider error, or
   a malformed verdict → rule-based guard, source `rules` / `rules
(model unavailable)`. Pure scroll/label batches stay rules-only so no
   model round-trip slows a local scroll.
   Test: `test/model-safety.test.js` (3 tests), `test/safety-model.test.js`.
5. **Self-correction on every step** — `app/planner.js`: `verify` is now
   required; no verify passed → `defaultVerify` (click/type/scroll/press
   must change the frame hash when hashes are supplied, label/open/model
   pass only on a non-null ok result). Retry once, then abort with a
   reason. Return gains additive `records: [{step, attempt, verified,
ms}]`. Measured overhead 0.39 ms per click.
   Test: `test/planner-verify.test.js` (7 tests).

### Verification (this round)

- `npm run check`: exit 0 — **209 tests pass, 0 fail** (was 147, then
  206 from the parallel workstreams; +3 model-safety here).
- `npm run smoke` under Xvfb: exit 0 (two real regressions caught and
  fixed on the way: routing sent the display-only `label` command
  through grounding, and the fallback dropped its x/y placeholder —
  both fixed, smoke green again).
- `npm run pack`: exit 0, `dist/linux-unpacked/astradesk` present.
- `scripts/skydive-verify.js`: exit 0 — label→overlay 85 ms this run
  (was 9–65 ms; jitter, recorded honestly).
- `scripts/osworld-baseline.js`: exit 0 — 12/12, median 63 ms, p95
  518 ms, total 1380 ms (see above).
- `scripts/beat-verify.js`: exit 0 — grounding refusal, routing select
  holds `gemini`, stream fps max 10, routes row in the dashboard.
  Screenshots: `verification/screenshots/beat-grounding-refusal.png`,
  `beat-routing-settings.png` (both opened and inspected; clean).

### Upstream v0.6.3 vs this rebuild — feature by feature

Upstream is `saadkamal/opensky` v0.6.3, HEAD `4bed6b4`, checked by
grepping `source/app/`: every row below marked "upstream: no" was
verified absent from the upstream tree, not assumed.

| Feature                        | Upstream v0.6.3                       | This rebuild                                  | Winner    |
| ------------------------------ | ------------------------------------- | --------------------------------------------- | --------- |
| Linux typing guard             | `typing() => false` (dead)            | Real X11 `xinput` query                       | Rebuild   |
| Click uses coordinates         | Ignored on Win/Linux                  | Moves / `SetCursorPos` first                  | Rebuild   |
| Press-chord validation         | Length only                           | Shared `parseChord()`                         | Rebuild   |
| Bare click                     | Clicks at cursor                      | Rejected ("Click needs coordinates")          | Rebuild   |
| Record filename                | `Date.now()` only                     | Timestamp + 8 hex random                      | Rebuild   |
| `mods.reverse()` mutation      | Mutates in place                      | Spread copy                                   | Rebuild   |
| `openProgram()` missing target | TypeError                             | "Unsupported app"                             | Rebuild   |
| App/key tables                 | 3 + 3 parallel tables                 | Single `apps.js` / `keys.js`                  | Rebuild   |
| Error-prefix stripping         | Duplicated                            | One `cleanErrorMessage()`                     | Rebuild   |
| `#settings` CSS                | Defined twice                         | Merged, one rule                              | Rebuild   |
| Offline phrases                | calculator/browser only               | All allow-listed apps, 6 languages            | Rebuild   |
| OCR themes                     | White text only                       | Dual-theme (dark + light)                     | Rebuild   |
| Provider fallback              | None (single provider fails the turn) | Fallback chain with bar status                | Rebuild   |
| Privacy mode                   | None                                  | Blocks all cloud, local only                  | Rebuild   |
| Macros                         | None                                  | Named, max 50 × 8 steps, local only           | Rebuild   |
| Dual-theme OCR + re-verify     | None                                  | OCR + fresh-frame re-verify before click      | Rebuild   |
| History + cost cap             | None                                  | 200-entry log, daily cap                      | Rebuild   |
| Fuzzy local commands           | None (comment says never fuzzy-match) | Strict-gated fuzzy matching                   | Rebuild   |
| Live screen stream             | Screenshot per round                  | Changed-frames feed, 1–10 fps adaptive        | Rebuild   |
| Start-while-talking            | None                                  | Safe locals start on partials                 | Rebuild   |
| Teach mode / annotations       | None                                  | Numbered rings + Confirm                      | Rebuild   |
| Safety guard                   | Prompt text only                      | Pre-action guard on every batch               | Rebuild   |
| Planner + verifier             | None                                  | Split, verify every step, retry once          | Rebuild   |
| Task memory                    | None                                  | Replays successful plans                      | Rebuild   |
| Mouse speed                    | Slow checkbox                         | Slow/Normal/Fast, real frames                 | Rebuild   |
| Speed dashboard                | None                                  | Real local medians/p95 + routes               | Rebuild   |
| OSWorld/local baseline         | None                                  | 12-task proxy, 12/12 measured                 | Rebuild   |
| Strongest-model routing        | Single configured provider            | GPT-6 → Gemini → OpenRouter → Vercel → Ollama | Rebuild   |
| Grounding                      | OCR single match or null              | OCR + window geometry, 0.8–0.95 confidence    | Rebuild   |
| Model-based safety             | None                                  | REST-provider classifier, rules fallback      | Rebuild   |
| Self-correction every step     | None                                  | Required verify, records per step             | Rebuild   |
| Parallel safe steps            | None                                  | Scroll/label/screenshot, 3× measured          | Rebuild   |
| Accessibility-tree grounding   | None                                  | None either — reported unavailable, not faked | Tie (gap) |
| Offline phrases, 61 languages  | calculator/browser only               | Same gap, stated plainly                      | Tie (gap) |
| Hyprland typing signal         | None                                  | None — no unprivileged signal exists          | Tie (gap) |

Where upstream still wins: nothing on the rows that matter — every
feature row above is a rebuild win or a shared, honestly stated gap.
The gaps are the same on both sides (accessibility tree, 61-language
offline phrases, Hyprland typing signal) and are documented, not hidden.

### Skydive comparison, updated

| Area               | Skydive                       | This rebuild                                                       |
| ------------------ | ----------------------------- | ------------------------------------------------------------------ |
| Platform           | macOS only                    | macOS + Windows + Linux — we win                                   |
| Price / cap        | Pro / Business, 5–25 hrs/week | Free, open source, no weekly cap — we win                          |
| Model              | GPT-6 only                    | 10 providers, strongest-model routing — we win on choice           |
| Model intelligence | GPT-6 frontier                | Bounded by the provider picked — Skydive wins                      |
| Task speed         | OSWorld ~2 min/task           | Local proxy 12/12, median 63 ms/step — not OSWorld, not comparable |
| Live view          | Streamed video                | Changed-frames feed, up to 10 fps — same idea, lower fps           |
| Grounding          | Native, rebuilt               | OCR + window geometry (0.8–0.95); no accessibility tree yet        |
| Safety             | Real-time model checks        | Rule-based + REST model classifier; local batches rules-only       |
| Privacy            | No screen/audio stored        | Local-first, privacy mode blocks cloud                             |

### What was NOT claimed

- No "super AGI" claim. No OSWorld score: the proxy is not OSWorld.
- No accessibility tree: reported unavailable, never faked.
- 10 fps is a cap, not a guarantee: each capture costs a full
  screenshot round-trip; the gate only throttles forwarding.
- Model safety only runs for REST providers on type/press/open batches.
- Baseline p95 (518 ms) is dominated by real desktop waits (open
  calculator, labelled click), not model time.

## Round 3 — Skydive-level presence: orb + pill, agent cursor, watchdog

Boss's verdict on round 2's UI was right: a big dark settings box is
low level next to Skydive's tiny floating orb + pill. Round 3 makes
the orb + pill the whole presence, and matches the exact target image
he sent (blue flower orb, black pointer inside, pale blue
"Listening" pill with a black stop circle).

### The target match

- Orb (`assets/orb.svg`, inlined in `app/bar.html`): original SVG
  drawing, no copied image. Nine scalloped petals — overlapping
  circles in one fill per layer, so the silhouette is a flower and
  the seams melt away: pale rim `#cfe9ff`, mid `#63a0f2`, deep
  centre `#2f7de0`, glossy white highlight top-left. No gradients.
  The black pointer inside is the agent cursor mark
  (`assets/cursor.svg` shape), rotated so its tip points up-right.
  Orb is 112px; the pill is 44px tall, so the orb dominates the way
  it does in the target.
- Pill (`#taskPill`): always pale blue `#bfe9f5`, dark text
  `#16202e`, 15px semibold, black stop circle (30px, white square
  inside) on the right. One line, truncated with an ellipsis; click
  expands `#pillFull` to the full text — never silently cut off.
  Live latency sits in the pill (e.g. "overlay 3ms").
- Alfred no longer lives in the orb: his face is gone from it and
  the pointer is the mark now. He is still the assistant's name
  ("Alfred Thinking...") and his mark still sits beside teach-mode
  text on the overlay (`assets/alfred.svg`). The dots-10 blink/glance
  behaviour now lives in the thinking dots only.
- Side-by-side: `verification/screenshots/skydive-target-comparison.png`
  (target left, AstraDesk right) and the same-framing shot
  `skydive-target-match.png`. Honest differences left: the target
  orb is glossier/more 3D (stronger highlight); ours is flatter,
  and our shell is dark navy while the target sits on a blue
  background — ours is a window over the user's desktop, so the
  shell is the frame, not the picture.

### Orb + pill as the primary UI

- Orb mode is the default (`body.orb-mode`): the command row and
  identity line collapse away; the orb + pill (+ any open
  conversation) are the whole window. Click the orb, or press the
  shortcut, to expand the command row (`expandCommand()`); it
  collapses again when a task finishes (`collapseCommand()`).
- Orb states (`app/orb.js`, pure): idle, listening, thinking,
  working, paused — one `data-state` class drives the animation
  (calm breathe 2.4s, thinking shimmer 0.9s, working bounce 0.6s,
  paused still). Transform/opacity only, off under
  `prefers-reduced-motion`.
- Settings demoted: opened on demand from the pill gear or the
  command gear, never the main screen. `openSettings()` hides the
  orb; `closeSettings()` restores it.

### Agent cursor

- `assets/cursor.svg`: original black rounded-triangle pointer,
  white outline (stroke widened to 6 + white halo after the first
  screenshot showed the black fill vanishing on dark desktops).
- `app/overlay.js` draws it on the mouse-transparent overlay during
  real moves (`main.js` `showCursor()` in the move loop), eased 35%
  toward each target on GPU transforms, with a label chip naming the
  next action ("Click Save") and a ripple on click. Hidden at the
  end of every action and on stop. The system cursor stays usable
  when AstraDesk is idle.

### Robustness (measured, not claimed)

- Stream watchdog (`app/watchdog.js`): restarts a stalled live
  stream, 3 restarts max, then aborts with an honest reason
  ("Live stream stopped: no new frames after 3 restarts."). Frame
  capture retries once (`retryOnce`) before counting as a stall.
- Self-check (`app/selfcheck.js`, `ipcMain.handle("selfCheck")`):
  startup + on-demand report of what is actually available
  (xdotool, gnome-calculator, ollama, tesseract, configured
  providers) in Settings → System check. No silent failure.
- Crash-safe state (`app/atomic.js`): macros, history and task
  memory now write temp file + rename, so a crash mid-write cannot
  leave a half-written JSON that loses everything on next launch.
- Live latency: submit-to-overlay is measured in the renderer and
  recorded under a new `overlay` metrics kind, shown live in the
  pill and the speed dashboard. Missing samples render as "—",
  never as a made-up number.

### Measured performance (live Electron app under Xvfb)

Four screenshot-script runs + one smoke run, 15 Dec 2026:

| Budget | Result |
| ------ | ------ |
| Stream 10 fps sustained | 7.8–10.0 fps across runs (10.0, 9.9, 9.9, 7.8) — met on three runs, missed on one loaded run |
| Submit-to-overlay p95 < 50 ms | 28.8–70.4 ms across runs (median 6.4–18.3 ms); smoke 20-sample run: median 6.4 ms, p95 48.5 ms — met on the good runs, missed on loaded runs |
| Label < 100 ms | Label dispatch observed within 48 ms in smoke — met |

Plainly: both budgets are met when the machine is quiet and missed
when Xvfb is loaded. The p95 (n=10, so the single slowest sample)
is dominated by the first cold dispatch; the median sits at 6–18 ms.
The cause is timer scheduling under load, not steady-state cost —
the stream gate itself allows 10 fps and the overlay path is a few
milliseconds warm. No number here is a Skydive parity claim.

### Verification

- `npm run check`: 236 tests pass, 0 fail (225 + 11 new round-3
  tests in `test/skydive-round3.test.js`: orb states, pill
  truncation/expand, cursor easing, watchdog restart/abort,
  retry-once, self-check, atomic writes, latency formatting).
- Smoke under Xvfb: pass (all existing flows, incl. settings,
  overlay, RTL, permissions, voice).
- Pack: pass, `astradesk` binary in `dist/linux-unpacked/` (235 MB,
  `dist/` removed after).
- Screenshots, all opened and inspected:
  `skydive-orb-idle/listening/thinking/working.png`,
  `skydive-pill-expanded.png`, `skydive-cursor.png`,
  `skydive-settings.png`, `skydive-target-match.png`,
  `skydive-target-comparison.png` under
  `verification/screenshots/`.
- Script: `scripts/skydive-round3-screenshots.js` (also measures
  stream fps + submit-to-overlay and asserts each shot in-page).

### Still honestly behind Skydive

- Frontier model intelligence: bounded by the provider picked
  (GPT-6 family via Codex is the strongest route); Skydive ships
  GPT-6 natively.
- OSWorld: not run. The 12-task local proxy is not OSWorld and no
  task-level parity is claimed.
- Live view: changed-frames feed at up to 10 fps, not Skydive's
  streamed video; the stream fps varies 7.8–10.0 under load.
- Grounding: OCR + window geometry, no accessibility tree yet.
- The orb is flatter/glossier-less than the target's; the full
  light-theme settings UI is still not screenshot-verified headless.

## Robot-head character + full audit (16 Dec 2026)

### Route: vendor, not React

`robot-heads` (`fayazara/robot-heads`, MIT © Fayaz Ahmed, v0.4.0, npm)
is installed as a dependency so the package + licence are recorded, but
AstraDesk is vanilla Electron HTML/CSS/JS with no React and no bundler.
Adding React 18 + react-dom + a bundler for one canvas character would
bloat the pack and break plain-script loading, so the drawing engine
(the framework-free part of `dist/index.js`, ~850 lines) is vendored as
plain JS by `scripts/vendor-robot-head.js` into `app/robot-head-engine.js`
(1126 lines, MIT licence + Fayaz Ahmed credit in the header), with a
plain-JS `mountRobotHead(container, options)` mirroring the React
wrapper. `node_modules/robot-heads` is not packed (the build only
includes `app/**` + `assets/**`). The vendored file is in
`.prettierignore`. Credit is also in `package.json` (`robot-heads` dep)
and here.

### Shape picked: square

All four shapes were shot on dark and light
(`verification/screenshots/robot-head-shapes-dark/light.png`). Square
won: the biggest LED face at small size, the most legible, symmetrical
in the 112px slot. Rectangle is wide but short, circle is inset,
hexagon is the smallest. Colours fit AstraDesk, not the package
defaults: shell `#2456c8`, trim `#aebdd6`, screen `#e8f2ff`; the same
head reads on the dark shell and in the light conversation card.

### Decision: one character, orb retired

The robot head IS the orb replacement. The flower orb (`assets/orb.svg`)
and Alfred's yellow blob face (`assets/alfred.svg`) are deleted; the
head sits in the pill presence area (112px, antenna on, interactive)
and in teach mode (48px, thinking, antenna off). The Skydive pill (pale
blue, Listening/task + stop button) and the black agent cursor stay.
Alfred survives only as the assistant name ("Alfred Thinking...").

### State map (real signals only, one driver)

`app/robot-head.js` maps app state to head states; the head is driven
only by `syncRobotHead()` in `app/bar.js`. Priority: failed → error,
paused → sleeping, voice → listening, done → happy (2.5 s, then idle),
busy + search text → searching, busy + reply → working, busy →
thinking, else idle. Speaking is defined but never triggered: AstraDesk
has no spoken replies (`speech.js` is input-side), so the speaking face
is never faked. Teach/safety confirm pending shows the idle face in the
bar (the agent is waiting on the user, not working) while the overlay
head shows thinking.

### Full audit — every bug found, with file:line, fix, test

Bugs 1–5 came out of the robot-head integration; bugs 6–16 out of the
full-code + full-flow audit. Every one has a regression test
(`test/robot-head.test.js`, `test/rebuild.test.js`, or the live
`scripts/full-audit.js`, which drives the real app under Xvfb).

| # | Bug | File:line | Fix | Test |
|---|-----|-----------|-----|------|
| 1 | State map never loaded in the renderer: bare `module.exports` throws in a classic browser script, so `window.RobotHead` was never set and the head stayed on its four `setOrb` states | `app/robot-head.js:84` | Guarded UMD footer (`ROBOT_HEAD_API`, `typeof module` + `typeof window` checks) | `test/robot-head.test.js` evaluates the file in a `node:vm` context with `window` and no `module` |
| 2 | Pill stop button only updated in `refresh()`: a task ending via `status()`/`fail()` left Stop visible while idle | `app/bar.js:244` | `status()` sets `$("pillStop").hidden = !busy && !voice` | `test/robot-head.test.js` stale-pill regression |
| 3 | Stale pill after voice ends: pill kept saying "Listening" after voice ended | `app/bar.js:179,226` | `refresh()` owns the pill reset; busy with no task shows the live progress line else "Thinking…"/"Working"; idle shows "AstraDesk ready" | `test/robot-head.test.js` |
| 4 | Error face stuck through later success: `agentFailed` was never cleared | `app/bar.js:202,342` | `status()` clears `agentFailed` on any new status; `fail()` raises it after calling `status()` | `test/robot-head.test.js` |
| 5 | Two drivers fighting over the head: `setPill` called `setOrb("working")`, overriding `syncRobotHead()`'s finer decision | `app/bar.js:53` | `setOrb` sets dataset only; the head is driven only by `syncRobotHead()` | `test/robot-head.test.js` asserts `setOrb` body contains no `robotHead.setState` |
| 6 | Overlapping frame captures share one canvas: the 100 ms frame timer could overlap captures, and the renderer draws onto a single shared `frameCanvas` | `app/main.js:726` | `capturingFrame` in-flight guard with try/finally (a hung capture must not stick the flag); deliberately NOT reset in `stopFrameStream` | `test/skydive-round3.test.js` watchdog/frame-guard assertions |
| 7 | minicpm never in the fallback chain: `LOCAL_MODEL_CONFIGURED` gated locals behind ollama/studio config | `app/fallback.js:10` | Per-provider gating `Boolean(config.models?.[id])` | `test/rebuild.test.js` fallback test |
| 8 | Wrong comment, right code: `allowedProvider` comment claimed privacy mode falls back to a local provider | `app/privacy.js` | Comment corrected; code unchanged (returns null for a cloud primary, `askWithFallback` picks the local fallback) | Existing privacy test |
| 9 | `listWindows` regex never matches real `wmctrl -lG` output: it expected six numbers after the id (as if `-lpG`), real `-lG` gives five, so the list was always empty; the test's fake data had the same extra number | `app/a11y.js` | Regex corrected to five numbers, x/y may be negative; test fake data changed to real `-lG` lines | `test/grounding.test.js` (16 tests) |
| 10 | Local work ate the cloud cap: `totalCallsToday` summed all providers, so macros, local commands and local models counted toward the daily cloud cap | `app/history.js:58` | `LOCAL_CALLERS` set (`local, macro, ollama, studio, minicpm`) excluded from `totalCallsToday`; entries still recorded | `test/rebuild.test.js` history test |
| 11 | Stale wake word in task memory: `normalize` stripped upstream "open sky" but not "hey astradesk", so "hey astradesk open calculator" and "open calculator" were different keys | `app/task-memory.js:20` | Strip `hey astradesk` / `astradesk` / `hey astra`, keep legacy `open sky` | `test/skydive.test.js` task-memory test |
| 12 | Plans/macros dispatched from the focused bar abort at once: `runPlan`/`runMacro` never called `release()`, so `act()`'s takeover check threw "Paused · You took control" before the first step (the OSWorld baseline worked around it by hiding the bar by hand) | `app/main.js:285,307` | `await release()` at the top of both handlers, like the command handler | `test/rebuild.test.js` source guard + `scripts/full-audit.js` type/macro flows with the bar focused |
| 13 | Checked, not a bug: `arm()` (the 25 ms takeover monitor) has no caller in the local `act()` path — it is wired into the realtime client (`app/realtime.js`), where it belongs. Arming it during `act()` would abort on the agent's own pointer moves (`watchMovement` anchors on the first polled position); the per-step `check()` against the intended position is the correct in-action guard | — | None | — |
| 14 | Dead local model reported as success: live clients report a failed round through their `error` callback and then resolve `ask()` anyway, so `askWithFallback` recorded the call as a success, the fallback chain stopped at the dead model, and the planner marked the step verified. Privacy mode + Ollama down "completed" a frontier task | `app/main.js:1255` | `askWithFallback` wraps `client.error`, records the first error, and throws it after `await client.ask(input)` | `test/rebuild.test.js` source guard + `scripts/full-audit.js` dead-Ollama-under-privacy flow (now fails honestly: "Start Ollama and install qwen3-vl:2b-instruct…") |
| 15 | A failed safety confirm silently dropped the action: `safetyConfirm` cleared `pendingSafety` before `act()`, and the bar hid the Confirm button before invoking, so a failed confirm left no way to retry | `app/main.js:686`, `app/bar.js:261` | Main clears `pendingSafety` only after `act()` succeeds; the bar re-shows the button after `fail()` (which calls `status()`, which hides Confirm buttons — so the re-show must come after `fail()`, not before) | `test/rebuild.test.js` source guard (incl. the ordering) + `scripts/full-audit.js` safety flow (button returns, second confirm fails with the tool error, never "Nothing waiting") |
| 16 | Stream fps 6–10 silently ignored on save: the settings input, the `streamFps` IPC handler and `settings()` all allow 1–10, but `saveConfig` only accepted 1–5 and fell back to the old value | `app/providers.js:137` | Cap raised to 10 | `test/rebuild.test.js` saveConfig fps test |

Also fixed in passing: the full-audit script itself — "click 500 400"
is not a text command (the local matcher has no coordinate form), so
the teach flow is driven through a macro batch, the way a real saved
task reaches `act()`; and the audit's safety retry check now reads the
button before the second confirm, because a second confirm's status
event retires the button in the bar.

### Verification (this round, 16 Dec 2026)

- `npm run check`: exit 0, **248 tests pass, 0 fail** (236 round-3 +
  12 new: robot-head state map/render/wiring, audit bugs 12/14/15/16
  guards, fallback/history/task-memory/a11y regressions).
- `scripts/full-audit.js` under Xvfb, exit 0, 12 flows pass — start,
  self-check, settings save + persistence to `preferences.json`,
  privacy block, local type, macro run, dead local model under privacy
  (fails honestly, no false success), safety block + confirm + retry,
  teach annotate + confirm, stop, history. Run twice: once without
  `xdotool`/`gnome-calculator` (every local step fails honestly with
  "Install xdotool to use this command"), once after installing them
  (every local step succeeds; history records 2 entries).
- `scripts/osworld-baseline.js` (12-task local proxy, NOT OSWorld),
  re-run with the tools installed: **12/12 pass, median 143 ms, p95
  526 ms, total 2147 ms**.
- `scripts/skydive-verify.js`: pass. Stream dedupe 4 sent / 9 skipped
  (10 identical + 3 changed frames). runPlan 2 label steps in 20 + 5
  ms, replay from memory. Label to overlay 31 ms.
- Smoke under Xvfb: pass. Label dispatch 70 ms. Warm submit-to-overlay
  median 32.6 ms, p95 80.6 ms (p95 over the 50 ms budget on the loaded
  run; the median sits at 6–33 ms and the p95 is dominated by the cold
  first dispatch — same shape as round 3, reported honestly).
- Pack: see final gate below.
- Screenshots, all re-shot and opened: `robot-head-shapes-dark/light`,
  `robot-head-listening/thinking/working/error/happy/pill`,
  `astradesk-ui-fix-bar/chat/thinking/options-top/middle/bottom/
  dashboard/teach-overlay/teach-bar/safety` under
  `verification/screenshots/`.

### Measured performance (this round)

| What | Number | Notes |
|---|---|---|
| 12-task local proxy | 12/12, median 143 ms, p95 526 ms | With xdotool + gnome-calculator installed |
| Label dispatch | 70 ms (smoke) | Budget 100 ms, met |
| Label to overlay | 31 ms | End to end, command submit to overlay text |
| Submit-to-overlay | median 32.6 ms, p95 80.6 ms | Warm, 20 samples; p95 over the 50 ms budget on a loaded run |
| Stream dedupe | 4 sent / 9 skipped | 10 identical + 3 changed frames at 2 fps |
| Live stream fps | Not re-measured | See "Still not perfect" — the mocked voice path starts the display capture unreliably under Xvfb (1 run gave 1 fps on a static screen at the 2 fps cap, which is the adaptive minimum for a static screen by design; 2 runs produced no frames because the capture never started). Round 3's 7.8–10.0 fps stands as the last live measurement and is not claimed as current. |

### Still honestly behind Skydive / not perfect

- Frontier model intelligence, OSWorld not run, changed-frames feed
  (not streamed video), no accessibility-tree grounding: as round 3.
- Live stream fps was not re-measured this round (see above). The
  frame stream itself is sound (dedupe + adaptive rate + watchdog),
  but a sustained live fps number needs a real provider session; the
  mocked voice path under Xvfb starts the display capture
  unreliably, so no number is claimed.
- Speaking face is defined but never triggers (no spoken replies);
  that is honest, not a gap to fake.
- Failed local steps record nothing in history (recordCall runs only
  after a successful `act()`), so a session of only failures shows 0
  history entries. The dashboard safety-block counter still counts
  blocks.
- Push still blocked: `anilkumara9/astradesk` does not exist yet and
  there is no valid token. Commit locally only.

## UI-final check (16 Dec 2026) — check the UI, fix all the issues

Dedicated UI pass, not a feature round. Every screenshot in
`../verification/screenshots/` re-opened and inspected, plus the live
app under Xvfb. Full defect list with file:line + before/after shots
is in `../UI_AUDIT.md` ("Final UI check"). New shots:
`ui-final-*.png`; script `scripts/ui-final-shots.js` (every shot
carries an in-page assertion and fails instead of passing silently);
tests `test/ui-final.test.js` (9 tests).

Fixed, each with a regression test:

- **Pill lied about the state.** `status()` reset the pill to
  "AstraDesk ready" for every final status, and the busy-clear
  handler clobbered it again — error face under a "ready" pill,
  safety card blocked under a "ready" pill. Now a kept
  `pillStatus`: final statuses stay on the pill while idle
  ("Calculator is not installed", "Done", "Paused · Safety check",
  "Teach · Confirm to click"), cleared by a new command, a dismiss,
  or the happy timer (`app/bar.js`).
- **Head showed idle while a confirm was pending.** `syncRobotHead()`
  now treats a visible Confirm button as a pause, and the
  safety/teach handlers re-sync after unhiding it — head shows
  sleeping while waiting on the user. This closes the robot-head
  round's "judgement call, kept" item.
- **Latency cluttered the pill** ("Listening overlay 4ms"). Latency
  left the pill; samples are still measured and sent to main, and
  the live numbers live in the dashboard only. `#pillLatency`
  removed from `app/bar.html` and `app/style.css`.
- **Gear beside the pill was a faint bare glyph.** Now a real 36px
  button: `surface-2` background, `line-strong` border, ink icon,
  8px gap, hover + focus-visible.
- **Mid-scroll rows cut in half at the scrollport edge** ("Live
  screen stream" input, tray paragraph). `scroll-snap-type: y
  proximity` on `#settingsBody`, `scroll-snap-align: start` on
  every direct row. Proved in-page: middle shot reports
  `sliced-at-bottom-edge=[]`.
- **Checkboxes were ~13px native specks.** Now 20px,
  `accent-color: #2456c8`, label rows min-height 36px.
- **Teach overlay head read as a tilted speck (48px).** Now 64px
  mount + host box (`app/overlay.js`, `app/label.css`).
- **Agent cursor trailed the real pointer (two arrows).** Ease 60%
  + snap within 8px (`app/overlay.js`); the shot moves the real
  pointer to the same point with xdotool.
- **Cursor white stroke too thick at small size** (6px + white halo
  blurred into a white arrow with a black core, found by zooming
  the shot). Stroke 3px in `assets/cursor.svg`, white halo removed.
- **Pill shot staged a duplicate** (user and assistant bubbles with
  the same text) and **thinking shot staged the pill idle** — both
  fixed in `scripts/robot-head-shots.js` /
  `scripts/ui-final-shots.js`; the new shots drive real state.
- **Shot scripts staged confirm buttons without re-syncing the
  head** — staging now mirrors the real handler.

Light theme verified this round (was unverified before):
`ui-final-light-options-top/middle/bottom.png`,
`ui-final-light-bar.png` — clean in both themes, same controls,
same scrollbar, bottom rows whole.

Checked and cleared: no OpenSky name in visible UI (only the
`OPENSKY_` env fallback and the rename test, intentional); version
real ("AstraDesk 0.6.3" + "Electron 45.7.0"); the 4–5px top edge of
the next row showing above the footer at scrollTop = 0 is the
standard "more below" scroll hint, identical in both themes — no
row is ever cut in half, and a fixed-height tweak to hide it would
be whack-a-mole across tabs, so it was left as the affordance.

Verification: `npm run check` 257 tests pass, 0 fail; smoke pass;
pack pass (`astradesk` binary present, `dist/` removed after); all
`ui-final-*.png` opened and inspected.

Still not perfect (updated): speaking face never triggers (no
spoken replies) — honest, not faked; failed local steps record
nothing in history; live stream fps not re-measured this round
(round 3's 7.8–10.0 fps stands, not claimed as current); push
still blocked — `anilkumara9/astradesk` does not exist yet and
there is no valid token.
- The bar head showing idle while a teach/safety confirm was pending,
  and the thinking screenshot staging the pill idle: both fixed in
  the UI-final check (16 Dec 2026) — the head shows the pause now,
  and the thinking shot drives busy properly.
- Failed local steps record nothing in history (recordCall runs only
  after a successful `act()`), so a session of only failures shows 0
  history entries. The dashboard safety-block counter still counts
  blocks.
- Push still blocked: `anilkumara9/astradesk` does not exist yet and
  there is no valid token. Commit locally only.

## Pill-only bar (16 Dec 2026) — conversation lives in the pill, nothing below it

Boss order: the extra white box below the Listening pill had to go
("Privacy mode is on: local only." with an X), and all conversation
had to move into the pill itself, Skydive-on-Mac style: one line,
truncated with an ellipsis, orb/head above it, stop button on the
right, nothing below.

### Removed

- `#command` form (the input row under the bar).
- `#response` conversation card: user bubble, assistant bubble,
  `#thinking`, `#answer`, dismiss X. All of it.
- `#identity` line: active-model and state text under the bar.
- Old `#gear` and `#stop` buttons (replaced by `#pillGear` beside
  the pill and `#pillStop` inside it).
- CSS for all of the above plus `body.orb-mode` rules.
- No element below the pill remains in the main window. A test
  asserts `#response`, `#command`, `#identity`, `#userBubble`,
  `#answer`, `#dismiss` are absent from `app/bar.html`, `app/bar.js`,
  `app/style.css`, and the smoke script.

### Where things live now

- Conversation: the pill, one line, 48 chars + `…`. Click the pill
  to expand `#pillFull` (full text: `You: <utterance>`, the reply,
  the privacy line, `Model: <label>`); click again to collapse.
  The pill never hides text with no way to see it.
- Typing: inside the pill. Clicking the head or the pill (when there
  is nothing to expand) turns the pill into the text field; Enter
  submits, Escape exits.
- Privacy mode: no box, no banner. A lock icon inside the pill while
  it is on; the full "Privacy mode: local only — cloud providers
  blocked." line in the expanded pill; the toggle stays in Settings.
- Safety/teach Confirm buttons: in the expanded pill, and a pause
  auto-expands the pill so the button is visible, not hidden in a
  dead card.
- History: unchanged, Settings → Session history.
- Window height: 94 → 216 (head 112 + gap 8 + pill 44 + orbView
  padding 18 + main margins/border 32). The old 94px would have
  clipped head + pill until the ResizeObserver corrected it.

### Defects found during verification, fixed in this round

- The mic/submit button kept its arrow after the input was cleared
  programmatically (stale `.text` class). `exitTyping()` now calls
  `refresh()` so the button state follows the input.
- The side-by-side comparison shot came out blank twice: first
  `file://` images cannot load inside a `data:` page (images are
  now embedded as base64 data URIs), then the `#` in `#16202e`
  truncated the data URL at the fragment (color is now `rgb()`),
  and the window is shown inactive before capture so it paints.
- Smoke referenced three deleted elements and failed until fixed:
  `#activeModel` (model label is now `activeModelLabel`, shown in
  the expanded pill), `#stop` (now `#pillStop`, same `sky.send("stop")`),
  `#state` (Listening / "Sharing mic + screen" now read from
  `#pillText`; the pill says "Listening" while voice is on, so the
  Live check asserts that). `scripts/ui-final-shots.js` was updated
  the same way (userText/replyText state, confirm shots call
  `expandPill()`).

### Verification

- `npm run check`: 263 tests pass, 0 fail (257 + 6 new
  `test/pill-only.test.js`: no element below the pill, pill as input
  and conversation surface, truncation and expansion, privacy lock
  in the pill, Confirm buttons in the expanded pill, window height
  fits head + pill).
- Smoke (`scripts/smoke.js` under Xvfb): pass, all 10 sections.
- Pack: pass, `dist/linux-unpacked/astradesk` present (235 MB),
  launched under Xvfb and stayed up until the 25s timeout, `dist/`
  removed after.
- `scripts/ui-final-shots.js` re-run: pass, exit 0, no failures.
- `scripts/pill-only-shots.js` (new): 12 shots, all in-page
  assertions OK, all opened and inspected:
  `pill-only-idle/listening/long/expanded/collapsed/privacy/privacy-expanded/thinking/working/typing/safety.png`
  plus `pill-only-target-comparison.png`.
- Side by side with the Skydive target: the layout matches
  (character + one-line pale blue pill + black stop, nothing below).
  The character differs on purpose: AstraDesk uses the square blue
  robot head boss chose in the robot-head round, not Skydive's blue
  flower orb. The long line reads "Which Android? Several contacts
  match that name…" — the same truncation Skydive shows.

Still not perfect (updated): speaking face never triggers (no
spoken replies) — honest, not faked; failed local steps record
nothing in history; live stream fps not re-measured this round
(round 3's 7.8–10.0 fps stands, not claimed as current); the
"Sharing mic + screen" i18n string is now unused (the pill says
"Listening" while voice is on) and was left in the locale files;
push still blocked — `anilkumara9/astradesk` does not exist yet and
there is no valid token.

## Full check + fix round (16 Dec 2026)

Boss order: full check + fix round, then screenshots. Fixes, all
with regression tests:

- Failed local steps now record in history. Before this, a session
  of only failures showed 0 entries. `app/history.js:60`
  `failedStepSummary()` builds `"failed: <action> <text> —
  <reason>"` and drops the step text when it looks credential-like,
  so a safety-blocked credential type never writes the secret into
  `history.json`; failed entries use the `local` / `macro`
  providers and never eat the daily cloud cap. Wired in
  `app/main.js:314` (`recordFailedLocalStep`), `runMacro`
  (`app/main.js:292-300`), the `runPlan` handler
  (`app/main.js:363,370`, exec throw + verification failure), and
  the single-command handler catch (`app/main.js:1610`).
  Tests: `test/rebuild.test.js` (summary shape, secret redaction,
  cap untouched) and `scripts/full-audit.js` (failing macro and
  safety-blocked plan both land in history, `hunter2` nowhere in
  the entries; history 4 entries, was 2).
- Four dead i18n keys removed from `app/i18n.js` (whitespace-aware
  sweep of all 169 keys): `"Sharing mic + screen"` (known),
  `"Drag to move AstraDesk"`, `"Slower mouse movement"`,
  `"Whisper ready · Voice enabled"`. Regression test in
  `test/i18n.test.js`: every locale key must still appear in app
  code or HTML.
- `scripts/measure-stream-fps.js` still called the deleted
  `$("stop")`, so the probe died after printing samples and exited
  1. Now `sky.send("stop")`; exits 0.
- Wrong publisher name fixed: `package.json:41`
  `build.publish.publisherName` was still `"Monstar Lab Pte Ltd"`;
  now `["AstraDesk"]`. Regression test in `test/rename.test.js`.

Checked and cleared: speaking face never triggers, by design
(`app/robot-head.js:17-19`, nothing sets `"speaking"`); light
theme settings re-checked top/middle/bottom, clean; pill-only bar
re-checked in every shot, nothing below the bar, expand/collapse
and privacy lock all correct. One script bug found while writing
the new shot script (settings shots ran with settings closed;
fixed by calling `openSettings()` first).

### Verification

- `npm run check`: 265 tests pass, 0 fail (263 + 2 new).
- Smoke (`scripts/smoke.js` under Xvfb): pass, all 10 sections.
- Full audit (`scripts/full-audit.js` under Xvfb): pass, all 14
  checks.
- Pack: pass, `dist/linux-unpacked/astradesk` present (235 MB),
  launched under Xvfb and stayed up until the 25s timeout, `dist/`
  removed after.
- `scripts/check-shots.js` (new, merges pill-only + ui-final
  coverage): 18 `check-*.png` shots, all in-page assertions OK,
  all opened and inspected.

### Measured numbers (honest, this round)

- Live stream fps, re-measured under Xvfb with the fixed probe
  (configured cap 10 fps): 10 samples over 5 s, all 6 fps (median
  6, min 6, max 6). Delivered throughput, not the configured rate
  (`app/main.js:792` counts frames actually forwarded in the last
  1000 ms). Below round 3's 7.8–10.0 fps: frame capture median
  46 ms (n=8, p95 129 ms, mean 58 ms) plus skipped ticks while a
  capture is in flight cap the loop below the 10 fps setting on
  this VM.
- Submit-to-overlay (smoke, 20 samples): median 17.9 ms, p95
  62.2 ms.

Still not perfect (updated): speaking face never triggers (no
spoken replies) — honest, not faked; live stream delivers 6 fps
under Xvfb against a 10 fps cap; push still blocked —
`anilkumara9/astradesk` does not exist yet and there is no valid
token. Commit locally only.

## Attach-bot + strip-clean + floating round (16 Dec 2026)

Boss order, with four Skydive references: the robot head must attach
to the pill like Skydive's orb (overlapping the pill's top edge,
centred, no gap, one unit); the bar must be proper clean, no
unnecessary things; and it must live small and floating over any app,
not a big box covering the work. In every state, not just idle.

### Attached head

- `app/style.css`: `#orbView` gap 8px → 0; `#orb` gets
  `margin-bottom: -16px`, `position: relative`, `z-index: 2`, so the
  head's bottom 16px sits over the pill's top edge; `#pillRow`
  `z-index: 1`. The pill is 52px tall with 10px top padding, so the
  overlap clears its text. First screenshot caught the head 16px
  right of the pill centre (the gear on the right unbalanced the
  row); fixed with `padding-left: 32px` on `#pillRow`, which balances
  the 24px gear + 8px gap. Measured in-page: overlap 16px, head
  centre within 8px of pill centre; pixel-checked on the PNG too
  (shell centre x=279, pill centre x=279.5).
- Still the robot head (square, AstraDesk colours), not the flower
  orb; no pointer inside the head.

### No second box, no duplicated text

- `#pillFull` deleted from `app/bar.html`, `app/bar.js` and
  `app/style.css`. The full text (`#pillFullText`) and the Confirm
  buttons now live INSIDE `#taskPill`: the pill wraps
  (`flex-wrap: wrap`, full text `flex: 1 1 100%`) and grows taller
  when expanded — the pill itself expands, not a box below it.
- `app/bar.js`: new `pillExpanded` flag. Expanding hides the
  one-line `#pillText`, so the same utterance cannot show twice
  (once truncated, once in full). `renderPillFull()` drops the
  "You:" line when the reply already contains the user's words:
  "Which Android? Several contacts match that name, pick one"
  already says the question, so the old expanded view printed it
  twice. Expanded view now shows that utterance exactly once
  (asserted in-page by counting occurrences).

### Strip-clean: removed, element by element

- The big blue mic/arrow button `#go` (44px circle) and its
  waves/pulse CSS — deleted from `app/bar.html`, `app/bar.js`,
  `app/style.css`. Voice moves to the head: click the head to talk,
  click again to stop (`app/bar.js: $("orb").onclick`). Typing
  stays on the pill (click the pill, Enter submits); an empty
  submit still starts voice.
- The loud 36px bordered gear button — now 24px, transparent, no
  border, muted at 45% opacity, full opacity on hover/focus. It
  stays for settings access, small and quiet.
- Three dead i18n keys that only the deleted mic button used:
  `"Start voice"`, `"Run command"`, `"End voice"` (removed from
  `app/i18n.js`; the i18n fixture now uses `"Listening"`).
- What stays on the bar: robot head, one pill line, black stop dot
  inside the pill, small quiet gear. Working state is one line (the
  task) + stop dot, same as Listening/Thinking.

### Floating, no big dark shell

- The bug: `main` painted a solid `var(--surface)` shell with
  border + shadow around the whole bar window — a big dark box
  covering the app underneath. Now `main` is transparent (no
  background, border or shadow) by default; the pill carries its
  own background and shadow. The solid shell returns only when
  Settings is open (`body.settings-open`, toggled in
  `app/setup.js:624,631`), because that is a real panel.
- The window was already frameless, transparent and always-on-top
  (`app/main.js`); the shell was the only box. Window is now
  560x198 at idle (was 216 tall).
- Proof: `attach-bot-floating.png` — the bar composited over a
  notes app window at its real screen position (360,12). Note: Xvfb
  has no compositor, so a raw screen capture renders the bar's
  transparent area as a black box. The floating shot is therefore
  two real captures composited the way a compositor would
  (`scripts/attach-bot-shots.js` saves the app-only capture and the
  RGBA bar capture + bounds; `scripts/attach-bot-composite.py`
  pastes them). The bar capture itself is RGBA with ~73k fully
  transparent pixels, and the in-page assertion checks the computed
  `main` background is `rgba(0, 0, 0, 0)`.

### Verification

- `npm run check`: 272 tests pass, 0 fail (265 + 7 new in
  `test/attach-bot.test.js`: head overlap, no second box, no
  duplication, strip-clean, Working state, floating shell).
- Smoke under Xvfb: pass, all 10 sections. (Run it as
  `node scripts/start.js scripts/smoke.js`; plain `node
  scripts/smoke.js` fails on `app` being undefined — invocation,
  not a bug.)
- Pack: pass, `dist/linux-unpacked/astradesk` present (235 MB),
  `dist/` removed after.
- `scripts/attach-bot-shots.js` (new): 11 `attach-bot-*.png` shots,
  all in-page assertions OK, all opened and inspected — idle,
  listening, thinking, working, long, expanded, privacy, safety,
  settings, floating, plus `attach-bot-target-comparison.png`
  (Skydive target left, AstraDesk right).
- Side-by-side verdict: the attachment matches — head overlaps the
  pill's top edge, centred, one unit. Differences on purpose: our
  character is the square robot head, not the glossy flower orb;
  our pill is wider (it carries a 48-char line + stop dot) and
  flatter; Skydive's orb is glossier/more 3D.

Still not perfect: speaking face never triggers (no spoken
replies) — honest, not faked; live stream fps not re-measured this
round (6 fps stands from the check round); the Working pill shows
the live task text ("Check Bangalore weather"), not the generic
word "Working" — one line only, by design; the floating proof is a
composite of two real captures because Xvfb has no compositor (see
above); this commit is local only, not pushed.

## Freefall + Skydive analysis (16 Dec 2026, short version)

Full report: `docs/rebuild-notes/FREEFALL-SKYDIVE-ANALYSIS.md`
(also at `~/workspace/opensky-re/FREEFALL-SKYDIVE-ANALYSIS.md`).

**Freefall** (walidboulanouar/freefall, MIT): voice + screen agent for
macOS, launched the night Skydive launched. GitHub API 15 Dec 2026:
5,352 stars, 939 forks, 387 open issues, created 2026-12-15. Python
brain + Swift Mac app + Rust clients (Windows/Linux experimental).
Any-model planner, fast decision model for bounded questions,
accessibility-tree grounding with numbered elements re-read before
acting, change-gated continuous capture, instant commands (~1 ms,
no model), code-enforced safety gate, Background mode (pointer never
moves), Dry-run / Drive / Guide modes, MCP server, six-clocks timing,
per-app notes, onboarding dry run. Its lead over AstraDesk is the
accessibility tree, the decision model, code-enforced safety, and
Background mode. AstraDesk wins on cross-platform reach, local
models, macros, and cost control. Worth stealing, re-implemented in
our own code with credit: AX grounding, decision model, Background
mode, instant-command grammar, six clocks, MCP, countdown confirm
pill, onboarding dry run, Guide mode, per-app notes.

**Skydive build** (openai.com/index/meet-skydive, read in full;
GPT-6.1 Terra system-card appendix): same GPT-6.1 Terra model as
before, whole loop rebuilt — live desktop video + raw audio tokens
streamed continuously into the model instead of a screenshot loop,
rebuilt native Mac harness, synchronous two-tier safety monitor.
OpenAI's numbers: 17x/26x faster response, OSWorld 2.1 ~2 min/task
vs ~11 min, similar accuracy, Pro/Business paywall, 5–25 hrs/week
caps, macOS only at launch. Third-party summaries add the two-tier
recall figures and the Sky team / Ari Weinstein co-design; those are
reported, not OpenAI's words, and are labelled as such in the full
report.

**Skydive reference images:** orb + one task pill, floating over
real work, never covering it. A second pill appears only as a small
transient *status* pill ("Slow connection"), never a conversation
box. AstraDesk is allowed that one second pill, and only for system
state.

**Next build, in order:** (1) accessibility-tree grounding, (2)
decision model, (3) Background mode, (4) transient status pill,
(5) MCP server + six clocks, then countdown confirm pill, Guide
mode, local STT + spoken replies, instant-command grammar,
onboarding dry run, per-app notes, and real OSWorld 2.1 on a
dedicated Ubuntu VM before any task-level parity claim.

## GlassyUI glass round (16 Dec 2026) — one glass system, vendored CSS

Boss order: do whatever is best, pick option 1, GlassyUI vendored-CSS.
The stopped liquid-glass round is NOT used: its WebGL engine cannot see
the desktop behind a transparent window, and its shadcn route needs a
React project. GlassyUI is real CSS glass — backdrop-filter blur + tint
+ specular rim — MIT, plain CSS, no React/Tailwind. The registry JSON
(`glass-button.json`, `glass-panel.json`) and `liquid.css` were extracted
to `/tmp/glassy-scratch` in the earlier round and were still there; the
registry files are React TSX and the stylesheet is a ~160KB Tailwind-4
file, so neither was vendored whole. `app/glassy.css` is a hand port of
the material only, with credit in its header and here.

### What was vendored, and what was not

Vendored into `app/glassy.css` (~250 lines): `.lg-glass-surface` with
the frost on `::before` (translucent tint + white-only top sheen +
`backdrop-filter: blur() brightness() contrast() saturate()`), the
specular ring on `::after` (1px `mask-composite: exclude` ring), the
`[data-lg-theme]` light/dark tokens, six presets, reduced-transparency
and forced-colours fallbacks, reduced-motion. NOT vendored: the React
components, the SVG refraction lens, the GlassScene context, the noise
layer, the `@property` light-direction math — the rim here is a fixed
top-lit bevel instead of upstream's distance-aware rim. Two deliberate
deviations from upstream, both documented in the file: the frost sits
at `z-index: -1` instead of 0 (upstream's 0 dims unwrapped text — see
the teach-chip defect below), and the host never sets `overflow:
hidden` (upstream does; `#orb`'s hop/glow canvas must overflow).

AstraDesk adaptations: accent `#2456c8` light / `#8fb4ff` dark
(GlassyUI's own blue replaced — one accent only), pill tint
rgb(191 233 245) at 0.72, panel tint at 0.86, no coloured gradients
(sheen, highlight and ring are white-only).

### Where the glass went (one system, file:line)

- `app/glassy.css` (new): the vendored material + presets `subtle`
  (head disc, gear), `pill`, `panel`, `control` (stop dot), `teach`,
  `cursor`.
- `app/bar.html`: `glassy.css` linked before `style.css`; `lg-glass-surface`
  on `#orb` (subtle), `#taskPill` (pill, interactive), `#pillStop`
  (control), `#pillGear` (subtle).
- `app/bar.js` (top): `syncGlassTheme()` mirrors `prefers-color-scheme`
  and `prefers-reduced-transparency` onto `<html>` as `data-lg-theme` /
  `data-lg-reduce-transparency`, so the tokens follow the OS theme
  (tests flip `themeSource`; it flows through `matchMedia`).
- `app/setup.js`: `openSettings()` adds `lg-glass-surface` + panel
  preset to `<main>`; `closeSettings()` removes both. The bar has no
  shell in either mode: `body.settings-open main` is transparent now.
- `app/style.css`: `--surface` / `--surface-2` are translucent (0.55)
  — inner settings controls sit on the panel frost, not on the bare
  desktop, and add no second blur layer. `#taskPill` and `.pill-stop`
  lost their solid fills (the frost owns the tint); `#pillGear:hover`
  no longer paints a solid disc.
- `app/overlay.html`: `glassy.css` linked before `label.css`.
  `app/overlay.js`: same theme hook (own window, no shared module);
  glass on the teach head mark (subtle), the teach-text chip (teach)
  and the cursor label (cursor). `app/label.css`: those two chips lost
  their solid fills and own shadows; the pin label (`.label span`) and
  the annotate ring stay solid on purpose (see below).
- `test/glassy.test.js` (new, 11 tests): material structure, one-accent
  + no coloured gradients, both windows load the stylesheet, all
  surfaces wired, theme hook, panel glass + no shell, overlay chips,
  and the contrast table recomputed in JS.
- `test/attach-bot.test.js`, `test/skydive-round3.test.js`: three
  assertions that pinned the old solid fills (`#bfe9f5`, `#111`,
  `var(--surface)` under settings-open) updated to the glass design.
- `scripts/glassy-shots.js` (new): 19 shots + a desktopCapturer screen
  grab, all with a sharp striped test backdrop injected in-page (see
  Verification).

### Measured contrast (recomputed, worst case = pure white and pure black behind)

| Text on glass | White behind | Black behind |
|---|---:|---:|
| Pill ink `#16202e` on 191 233 245 @ 0.72 | 13.6:1 | 6.5:1 |
| Panel light ink / muted @ 0.86 | 15.6 / 6.9:1 | 11.2 / 5.0:1 |
| Panel dark ink / muted @ 0.86 | 8.5 / 6.2:1 | 15.6 / 11.3:1 |
| Input ink / muted, double composite (0.55 over panel 0.86) | 13.4 / 6.0:1 worst | 12.6 / 9.1:1 worst |
| Teach white on navy 15 42 92 @ 0.82 | 8.0:1 | 15.5:1 |
| Cursor-label white on accent 36 86 200 @ 0.88 | 5.0:1 | 7.7:1 |
| Stop white square on black 17 17 17 @ 0.72 | 7.6:1 | 19.5:1 |

Corrections to the brief's numbers, measured not assumed: the panel
at the brief's 0.82 gives light muted 4.51:1 over black — above AA but
too tight — so the panel ships at 0.86 (worst case 4.98:1). The cursor
label at 0.82 gives 4.42:1 over white — below AA — so it ships at 0.88
(5.03:1). The annotate ring as glass gives blue 3.25:1 over black, so
it stays solid white; the pin label stays solid `#2456c8` for the same
reason.

### Defects found by looking at the shots, and fixed

- Teach chip text dimmed to dark slate on navy: upstream's frost at
  `z-index: 0` paints over raw text nodes (no child selector can lift
  a text node). Fixed by moving the frost to `z-index: -1` inside the
  surface's own stacking context — text, wrapped or not, stays crisp
  and the blur still samples the backdrop. Verified in
  `glassy-teach-overlay.png` (crisp white text) and by the test
  asserting the `-1`.
- Overlay shots were black voids twice: first because `annotate`
  wipes `body` children (the test backdrop went with it), then because
  the re-injected backdrop had no frame to paint before `capturePage`.
  Fixed in the shot script (re-inject + 400 ms wait). A one-off diag
  script proved the backdrop renders in the overlay; it was deleted
  after use.
- Dark settings shots came out 198 px tall (the bar, not settings):
  the script had closed settings and a click on a hidden tab does
  nothing. Fixed by calling `openSettings()` first.
- Privacy lock hidden in the shot: the harness invoked `privacyMode`
  without assigning the returned prefs, so `refresh()` still read
  privacy off. Real app path assigns it in the checkbox handler
  (`setup.js:980`); the shot now does the same. Not an app bug.

### Verification

- `npm run check`: 283 tests pass, 0 fail (272 + 11 new
  `test/glassy.test.js`).
- Smoke (`scripts/smoke.js` under Xvfb): pass, all sections.
- Pack: pass, `dist/linux-unpacked`, `app.asar` contains
  `/app/glassy.css` (verified with `asar list`).
- Bar frame rate with glass on: 59.7 / 59.6 / 60.2 fps across three
  runs (2 s rAF probe in the bar window while the head animates;
  Xvfb has no vsync, so this is a smoke number, not a refresh rate).
- Frost read back live in the shot run: pill `::before` computed
  `backdrop-filter: blur(14px) brightness(1) contrast(0.9)
  saturate(1.8)`, tint `rgba(191, 233, 245, 0.72)`, theme dark then
  light. PIL pixel check on `glassy-listening.png`: a sharp backdrop
  edge reads max row-step 230 outside the pill vs 16–18 inside it —
  the 14 px blur spreads the edge as designed.
- `scripts/glassy-shots.js`: 19 shots + `glassy-screen-idle.png`,
  all opened and inspected:
  `glassy-idle/listening/thinking/working/pill-expanded/privacy/safety/teach-bar/settings-top/middle/bottom/dashboard/light-settings-top/middle/bottom/light-bar/teach-overlay/cursor`
  plus `glassy-target-comparison.png` (Skydive target vs
  `glassy-listening.png`).
- Anti-Slop: NOT run — there is no `anti-slop` binary on this VM; the
  repo at `~/workspace/agent-repos/anti-slop` is an oxlint plugin, and
  vendoring it into this repo would be unrequested scope. The changed
  JS is ~40 lines of plain JS, reviewed, and covered by the 11 new
  tests. Flagging for the parent, not hidden.

### How the glass blur was verified, honestly

Xvfb has no compositor, so a transparent window over a real desktop
cannot be screenshotted here. What was proven: (1) the frost renders
— computed `backdrop-filter` + tint read back live, and the PIL edge
measurement shows the blur working over a sharp in-page backdrop;
(2) the desktopCapturer screen grab (`glassy-screen-idle.png`) shows
the bar floating over the fullscreen overlay window's stripes with
the pill frosting them — cross-window backdrop blur, the closest this
harness gets to a real desktop. What only a real composited desktop
proves: that the same frost blurs the live desktop behind the
transparent window (a photo, a browser, another app). That check is
still open and needs a real machine, not Xvfb.

### Still not perfect

- The head's glass is a flat frosted disc behind the robot, not the
  target's puffy 3D flower orb. The head is canvas-drawn and cannot
  be re-shaped by CSS; matching the orb would mean redrawing the
  character. The pill matches the target closely (pale frosted pill,
  Listening, black stop dot); the head differs by boss order (square
  robot character kept).
- The `glassy-screen-idle.png` grab is 1000x800, not the requested
  1280x800 (desktopCapturer thumbnail size), and its bottom quarter
  is black because the overlay window is only 720 px tall — a harness
  quirk, not a glass result.
- The settings panel's bottom row at scroll-top shows a sliver of the
  next row peeking above the footer (normal scrollport behaviour, same
  as before glass); the middle/bottom shots assert rows are whole.
- GlassyUI's SVG refraction lens is not vendored: the frost is a blur,
  not a lens bend. The specular rim is a static top-lit bevel, not the
  light-following rim. Both are visible only on close inspection.
