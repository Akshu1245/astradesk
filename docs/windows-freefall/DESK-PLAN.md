# AstraDesk bar + Freefall engine: one product (read on Dec 18, 2026)

Result: AstraDesk is a small always-on-top bar, but its engine is weaker than Freefall's on Windows (OCR + screenshots, no UI Automation). Freefall's Windows client has no window at all; the "big screens" are Freefall's macOS app. So: AstraDesk's bar on top as the only thing you see, Freefall's exe underneath as the only engine, Juno as the brain through the patch 5 relay. Drop AstraDesk's own engine, voice and providers.

## 1. AstraDesk, as read in Akshu1245/freefall-desk (astradesk/, c52af13)
- Pure Electron JS, 11,508 lines in app/. No Go code (the Go + Electron project is icodehq/opensky, a different one).
- UI: one bar window 560 x 216 px, frameless, transparent, always on top ("floating"), no taskbar entry, centred near the top of the screen (main.js:1672, BAR_WIDTH 560). A second full-screen window is a click-through overlay that draws the agent's cursor. Ctrl+Space (or Alt+Space) toggles the bar; there is a tray icon. You click the robot head to talk or type in the pill.
- Clicks and keys: koffi FFI to user32 SendInput / mouse_event (native.js). Real.
- Reads the screen: desktopCapturer screenshot + tesseract-wasm OCR (grounding.js). Real.
- Accessibility tree: stub. a11y.js says "no UIA use on Windows", queryAccessibilityTree always reports unavailable.
- Voice: mic in the renderer (getUserMedia), 20 ms PCM sent to a realtime cloud provider (Gemini Live, OpenAI Realtime) or to a local whisper-server on 127.0.0.1:8178. No on-device STT inside the app.
- Brains: 10 providers, all cloud APIs or local servers (Ollama 11434, MiniCPM 9060, whisper 8178), plus a custom OpenAI-compatible endpoint.
- Our Dec 16 cloud rerun: 11 of 12 tasks really done, against 12 of 12 claimed.

## 2. Freefall's Windows client (freefall/, patches 1 to 9)
- A console program (freefall-windows.exe). It opens no window of its own; the only CreateWindowEx is in the test fixture. It prints lines like "say: ..." and "listening ...".
- It already runs headless if started with no console (CREATE_NO_WINDOW). A release build can also set windows_subsystem = "windows".
- Engine: WGC capture, UIA cached subtree, SendInput, WASAPI mic + Silero + sherpa-onnx streaming STT + Kokoro/SAPI voice, Python brain on ws://127.0.0.1:8799, Juno through the localhost relay (patch 5).
- The large windows people see are Freefall's macOS Swift app (freefall/app), which does not run on Windows.

## 3. Where they fight if both run
- Two engines driving one mouse and keyboard (AstraDesk SendInput vs Freefall SendInput).
- Two mics (renderer getUserMedia vs WASAPI) and two voices.
- Two brains (AstraDesk providers vs Freefall brain + Juno).
- Two global hotkeys, two safety gates, two histories.
Only one of each can stay.

## 4. One product
Processes: astradesk.exe (Electron, UI only) starts freefall-windows.exe hidden and the brain (--start-brain), then talks to the engine over one local WebSocket.

Link: ws://127.0.0.1:8798/v1/ui, loopback only, random token per launch passed to the child in an environment variable, first message must carry it.

Bar to engine:
- ui.hello {token}
- ui.request {text}
- ui.listen.start / ui.listen.stop
- ui.stop (Esc and the bar's stop button)
- ui.confirm.reply {id, yes}

Engine to bar:
- ui.state {idle | listening | thinking | acting | speaking}
- ui.transcript {text, final}
- ui.say {text}
- ui.step {text, n, of}
- ui.cursor {x, y} (for the overlay)
- ui.confirm.request {id, text}
- ui.done {ok, summary} / ui.error {text}

Keep from AstraDesk: bar.html, bar.js (UI parts), robot head, overlay cursor, styles, tray, hotkey, settings shell, i18n.
Drop from AstraDesk: native.js, grounding.js and OCR, a11y.js, planner.js, early.js, providers and every provider file, speech.js, realtime.js, audio capture, local-services.js, macros and fuzzy commands (Freefall's instant.py and routines replace them).
Keep from Freefall: everything in the Windows client and brain. Add only the UI socket.

Update after the size check (section 6): with Tauri 2, these same ui.* messages become Tauri commands and events inside one exe, so no socket or token is needed. The message list above stays the contract.

## 5. Size, memory and startup: Electron vs Tauri 2 vs native (checked Dec 18)
Source: Elanis/web-to-desktop-framework-comparison, empty app, Windows x64, release builds. One machine, and likely an older Tauri version, so treat as [Likely], not final.

| | Electron | Tauri (WebView2) |
|---|---|---|
| Build size | about 374 MB | about 3 MB |
| Memory, main + child processes | about 282 MB | about 313 MB |
| Memory, drop in free system memory | about 84 MB | about 181 MB |
| Start time | about 193 ms | about 658 ms |

What this means:
- Tauri wins on size only: about 370 MB less on disk and in the installer. [Likely]
- Tauri does not save memory on Windows in this test, and starts slower. WebView2 is a full Chromium under the hood. [Likely]
- A native Win32 bar inside the Rust exe would cut both size and memory (my guess: under 20 MB RAM, not measured), but the AstraDesk UI (glassy CSS, robot head) would have to be redrawn by hand. [Uncertain on effort: 3 to 5 days]
- Start time matters little: the bar starts once at sign-in and stays running.

## 6. Patch 15: AstraDesk bar on Tauri 2 (plan, not built; numbered 15 because 13 and 14 are now the token budget and idle-count patches)
Port size check: the bar is plain HTML/JS (bar.html 464 lines, bar.js 678, glassy.css 223), not React. Every Electron call goes through one object, window.sky in preload.js. So the port is small.

What the bar itself calls (counted in bar.js): send stop, warm, result, resize, latency, hide, command, audio; on ui; invoke voice and three more. setup.js holds 28 more invokes, nearly all for AstraDesk's own engine (models, OCR, macros, teach mode, daily cap). Those are dropped, as section 4 already says.

Shape:
1. One exe. The Tauri app's Rust side links the Freefall Windows client crate directly, so the bar talks to the engine in-process through Tauri commands and events. No WebSocket between bar and engine is needed.
2. window.sky becomes a shim of about 60 lines over Tauri invoke and listen, so bar.js barely changes.
3. Window: 560x216, frameless, transparent, always on top, skip taskbar, Ctrl+Space through the global-shortcut plugin.
4. Settings page cut to what Freefall uses: brain (Juno relay on or off), microphone, speak on or off, end-of-speech wait, models folder status.
5. Dropped from AstraDesk: Electron, electron-updater, koffi, tesseract and tesseract-wasm, its engine, OCR, voice and provider code.

The size problem the port does not fix: the MSI also ships a standalone CPython for Freefall's brain. That is likely the biggest item left. [Likely, not measured] Shrinking it means either a smaller Python bundle or moving the brain loop into Rust, which is a large job. Speech models already download on first run (get-models.ps1), not in the installer.

Effort: 1 to 2 days to build, about 45 min laptop test. [Uncertain]
Acceptance:
- Installer and installed app size measured on the laptop and written down next to Electron's.
- Idle memory of the bar measured after 5 minutes in Task Manager (all its processes), not guessed.
- Ctrl+Space shows the bar; typing "open calculator" runs through the Freefall engine; Stop halts it within 200 ms.
- No AstraDesk engine code left in the build.

## Recommendation
Build patch 15 on Tauri 2 for the size win and the single exe, reusing the bar's UI. Do not expect it to save RAM on Windows. If the laptop shows the bar's memory is a problem, a native bar is the fallback.

## Effect on patches 10 to 12
None of the three changes; they live in the brain and the Windows client. The join adds patch 15 (Tauri 2 bar linked to the Freefall engine in one exe).
