# AstraDesk bar (Tauri 2)

The AstraDesk pill and robot head as the only window. The work is done by
`freefall-windows.exe`, which the bar starts once per request with
`--control-stdin`:

| Bar action | Engine |
|---|---|
| Type in the pill, Enter | `--text "<what you typed>"` |
| Press the head | `--listen --end-ms <setting>` |
| Press the head again | writes `done` (stop listening, act on what was heard) |
| Stop button | writes `stop` (same as Esc twice) |
| Close the bar | stdin closes, which stops the run |

Every run also gets `--mode dry-run|drive`, `--seconds 120` and `--juno`
(or `--start-brain` for the local brain), and `--quiet` when spoken replies
are off. The pill shows `Working…` or `Listening…` while the engine runs,
then the engine's last `say:` line, or its error.

Ctrl+Space shows or hides the bar. Settings (gear) has: mode, brain, speak,
end of speech. They are saved as `desk-settings.json` in the app's config
folder. Drive mode still needs the engine's one-time consent in a terminal:
`freefall-windows --mode drive`.

The engine is looked for beside the bar's exe, or at `FREEFALL_ENGINE`.

## Build

```
cargo install tauri-cli --version "^2" --locked   # once
cargo tauri build                                 # NSIS installer, WebView2 not bundled
```

Windows 11 has WebView2 built in, so the installer skips it.

## UI files

`ui/` holds copies of the AstraDesk bar from `astradesk/app` (MIT,
see `ui/ASTRADESK-LICENSE`): `bar.js`, `glassy.css` (GlassyUI, MIT),
`style.css`, `i18n.js`, `errors.js`, `robot-head.js` and
`robot-head-engine.js` (robot-heads 0.4.0, MIT). Changes from the
originals: `bar.js` no longer eats spaces typed in the command field.
`desk.js` replaces Electron's preload with the same `window.sky` API over
Tauri, and `desk-settings.js` replaces the old setup screens.
