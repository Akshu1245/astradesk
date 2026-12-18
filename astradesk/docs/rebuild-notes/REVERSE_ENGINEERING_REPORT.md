# OpenSky — reverse engineering report (rebuild)

## What it is
OpenSky v0.6.3 (MIT, github.com/saadkamal/opensky) is an Electron desktop
app that controls the computer by voice or text. A small bar window takes
a command, sends it to a provider (ChatGPT subscription via Codex, OpenAI
Realtime, Gemini Live, OpenRouter, Vercel AI Gateway, a custom
OpenAI-compatible gateway, or local Ollama / MonstarX Studio / MiniCPM),
and the provider returns `desktop` tool calls — move, click, scroll,
press, type, label, record — executed by a platform driver. A local fast
path handles built-in commands ("open calculator", "scroll down", "press
primary+t", "type …", "label …", "screenshot", "record 3") without any
provider. Screen frames come from the renderer's display capture, or
`grim`/`hyprctl` on Hyprland. Labels are found on screen with a local
tesseract-wasm OCR worker. Keys are stored encrypted via Electron
`safeStorage`; nothing in the rebuild sends data anywhere new.

## Inventory (rebuilt tree, `rebuilt/`)
- `app/main.js` — Electron main process: windows, tray, IPC, `act()`
  step executor, provider wiring, recording.
- `app/commands.js` — local command parsing + `validate()` for tool calls.
- `app/linux.js` / `app/native.js` — Linux (Hyprland/X11) and macOS/Windows
  input drivers. `app/input-guard.js` — takeover detection.
- `app/providers.js` — provider keys, models, config save.
  `app/realtime.js`, `app/gemini.js`, `app/local-vision.js`,
  `app/minicpm.js`, `app/openrouter.js`, `app/vercel.js`, `app/codex.js`,
  `app/chat-completions.js` — provider clients.
- `app/pointing.js`, `app/label-worker.js` — OCR label finding.
  `app/languages.js`, `app/phrases.json`, `app/i18n.js` — localised
  offline commands and UI strings.
- `app/bar.html`, `app/bar.js`, `app/setup.js`, `app/setup-guide.js`,
  `app/style.css`, `app/preload.js`, `app/overlay.*` — bar UI and settings.
- `app/speech.js`, `app/audio.js`, `app/local-services.js`,
  `app/updates.js`, `app/visibility.js`, `app/permissions.js`,
  `app/gateway-url.js`, `app/gemini-wire.js` — supporting pieces.
- New in the rebuild: `app/keys.js`, `app/apps.js`, `app/errors.js`,
  `app/fuzzy.js`, `app/macros.js`, `app/history.js`, `app/fallback.js`,
  `app/privacy.js`; `scripts/rebuild-screenshots.js`;
  `test/rebuild.test.js`, `test/label-worker.test.js`,
  `test/fixtures/label-dark.*`, `test/fixtures/label-light.*`.

## Fixes (detail in `rebuilt/REBUILD.md`)
a. Linux `typing()` is a real X11 `xinput` query now (Hyprland limit
documented). b. Linux/Windows `click()` uses its coordinates. c.
`validate()` checks chord syntax and rejects bare clicks; local "click"
resolves to the live cursor first. d. Unique record filenames. e.
`mods.reverse()` copy. f. `openProgram()` never throws TypeError.
g. One app-launch table (`apps.js`) and one chord parser (`keys.js`).
h. One error-prefix helper (`errors.js`). i. `#settings` merged (590px
wins). j. Offline open-forms for all allow-listed apps in en/de/fr/es/pt/it.
k. OCR binarisation handles dark-on-light as well as white-on-dark.

## New features
Provider fallback chain with bar status; privacy mode (local-only toggle
blocking all cloud providers); named multi-step macros stored locally;
dual-theme OCR plus re-verify-before-click; local session history with a
daily cloud-call cap; typo-tolerant fuzzy matching for built-in commands.

## Verification
- `npm run check`: exit 0, 140 tests pass, 0 fail.
- `npm run smoke` under Xvfb (`ELECTRON_DISABLE_SANDBOX=1`, root): exit 0.
- `npm run pack`: exit 0; packed binary launched headless under Xvfb and
  stayed up 20s. `dist/` removed after verification (gitignored).
- Real screenshots of the bar, settings and new UI inspected visually
  under `../verification/screenshots/`; two layout defects found that way
  were fixed and re-shot.
- Logs: `../verification/check.log`, `smoke.log`, `pack.log`,
  `packed-launch.log`, `screenshots.log`, `rebuild-screenshots.log`.

## Push-ready state for anilkumara9/opensky
- `rebuilt/` is a clean copy of the v0.6.3 source plus the changes above;
  no git repo was initialised, nothing was pushed, no token was used.
- `node_modules/` is installed and gitignored; `dist/` was removed.
- `verification/` (logs + screenshots) sits outside `rebuilt/` at
  `../verification/` so it is not part of the pushed tree.
- Known limits are listed at the end of `REBUILD.md` (Hyprland typing,
  fallback trigger scope, re-verify scope, 61 languages still
  calculator/browser-only offline).
