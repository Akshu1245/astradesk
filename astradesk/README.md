# AstraDesk

**Control your desktop by voice or text on macOS, Windows and Linux. Open source, no account, no paywall, no weekly usage cap.**

AstraDesk is a rebuild of [saadkamal/opensky](https://github.com/saadkamal/opensky) v0.6.3 (MIT), renamed and rebuilt as AstraDesk. The upstream app is the base; this build fixes every known issue found in it and adds a layer of features on top: provider fallback, offline-first privacy mode, macros, dual-theme OCR grounding that refuses instead of guessing, a planner + verifier loop, a real-time safety guard, teach mode, a live screen stream, session history with a daily cloud-call cap, fuzzy local commands, task memory, a speed dashboard with measured local numbers, and a robot-head character as the visible agent. The full change log with verification evidence is in [REBUILD.md](REBUILD.md).

<p align="center">
  <a href="https://Akshu1245.github.io/astradesk/"><img src="docs/banner.png" width="100%" alt="AstraDesk — Your desktop, by voice or text."></a>
</p>

<p align="center">
  <a href="https://github.com/Akshu1245/astradesk/actions/workflows/ci.yml"><img alt="Build and test" src="https://github.com/Akshu1245/astradesk/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/Akshu1245/astradesk/releases"><img alt="GitHub release" src="https://img.shields.io/github/v/release/Akshu1245/astradesk?include_prereleases&amp;color=2768ed&amp;label=download"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1767d6"></a>
  <a href="docs/linux.md"><img alt="Omarchy setup" src="https://img.shields.io/badge/Omarchy-Hyprland-165d74"></a>
</p>

<p align="center">
  <a href="docs/languages/es.md">Español</a> ·
  <a href="docs/languages/fr.md">Français</a> ·
  <a href="docs/languages/de.md">Deutsch</a> ·
  <a href="docs/languages/pt-BR.md">Português</a> ·
  <a href="docs/languages/ar.md">العربية</a> ·
  <a href="docs/languages/sw.md">Kiswahili</a> ·
  <a href="docs/languages/hi.md">हिन्दी</a> ·
  <a href="docs/languages/bn.md">বাংলা</a> ·
  <a href="docs/languages/zh.md">简体中文</a> ·
  <a href="docs/languages/ja.md">日本語</a> ·
  <a href="docs/languages/ko.md">한국어</a> ·
  <a href="docs/languages/README.md"><strong>All languages →</strong></a>
</p>

<p align="center">
  <a href="#download">Download</a> ·
  <a href="#the-interface">Interface</a> ·
  <a href="#features">Features</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#choose-a-connection">Models</a> ·
  <a href="#what-does-it-cost">Costs</a> ·
  <a href="#build-from-source">Build from source</a> ·
  <a href="#honest-limits">Honest limits</a> ·
  <a href="docs/linux.md">Omarchy</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

## What it does

Ask by voice or text: **"Point to the mute button."** **"Download the one with the rings."** **"Open calculator, then scroll down."** AstraDesk opens apps, clicks, types, scrolls and works across windows. Built-in local commands run first, with no model call at all. Anything else goes to the model you picked, with a screenshot, and the model's actions run through a safety guard before they touch your desktop.

It is an Electron app (Electron 45.7.0), cross-platform, with no account and no private backend. Your settings, macros, history and task memory live in local files on your machine.

## The interface

The whole presence is small and floating: a square robot head attached to one pill, nothing below it.

- **Robot head.** The visible agent. Its LED face shows what AstraDesk is doing, driven only by real app state: idle, listening, thinking, searching, working, happy when a task finishes, error when one fails, sleeping while it waits for your confirmation. Click the head to talk, click again to stop.
- **One pill.** The conversation lives in the pill, one line: Listening, Thinking, or the current task, truncated with an ellipsis. Click the pill to expand it in place to the full text; click again to collapse. Typing happens inside the pill. A black stop dot sits inside the pill while work runs. Safety and teach confirmations appear in the expanded pill, and a pause auto-expands it so the Confirm button is never hidden.
- **Glass.** The head disc, pill, stop dot, settings panel, teach chip and cursor label share one vendored-CSS glass system: backdrop-filter blur, translucent tint, a specular rim, light and dark tokens that follow the OS theme, reduced-transparency and forced-colours fallbacks. One accent colour only, no coloured gradients.
- **Agent cursor.** While AstraDesk moves the pointer, a black pointer with a white outline rides on a mouse-transparent overlay, eased toward each target, with a label chip naming the next action ("Click Save") and a ripple on click. It hides when the action ends. Your own cursor stays usable when AstraDesk is idle.
- **Floating, clean.** The bar window is frameless, transparent and always on top. There is no dark shell box around it; the head and pill float over whatever app you are using. Settings is a panel you open on demand from the small gear beside the pill, never the main screen.
- **Teach mode and annotations.** Every click can be drawn as a numbered ring on the overlay with an explanation beside it. In teach mode the click waits for you to confirm in the pill before it lands.

## Features

### Models and routing

- **10 providers, including local models.** ChatGPT via Codex, Gemini Live (Google AI Studio and OpenRouter), OpenAI Realtime, OpenRouter API, Vercel AI Gateway, a custom OpenAI-compatible endpoint, and three local options: Ollama, MonstarX Studio and MiniCPM Live. See [Choose a connection](#choose-a-connection).
- **Strongest-model routing.** Local built-ins stay local; named controls go to grounding; everything else goes to the strongest configured provider (Codex GPT-6 family first, then Gemini Live, OpenRouter, Vercel, then Ollama local). You can pin a frontier model in Settings instead, and privacy mode forces local only.
- **Provider fallback chain.** If the primary provider fails, AstraDesk retries with the next configured provider and says so in the pill ("X failed, trying Y…"). ChatGPT subscription is never auto-tried, because it needs an interactive sign-in; it can only be primary.
- **Start-while-talking.** A partial transcript that is already a complete, safe local command ("open calculator", "scroll down") starts at once instead of waiting for you to finish speaking. Gated to open/scroll/label/screenshot only, never type, press or click early, and a step that already ran early never runs twice. It fires when a provider reports partial transcripts, for example local Whisper streaming.

### Privacy and cost control

- **Offline-first privacy mode.** One toggle. When it is on, every cloud provider is refused before any key, prompt, frame or audio can leave the machine, and the fallback chain is filtered to local providers only. Built-in commands and local models keep working. A lock icon in the pill shows it is on; there is no banner box.
- **Session history + daily cloud-call cap.** A local log (last 200 entries) with per-provider counts per day. Set a daily cap and cloud calls block once it is hit, with a plain message naming the count. Local commands, macros and local models never eat the cap. Failed steps are recorded too, with credential-looking text dropped so a blocked password type never lands in the history file.
- **Crash-safe state.** Macros, history and task memory write to a temp file and rename, so a crash mid-write cannot leave half-written JSON that loses everything on next launch.

### Grounding and planning

- **Dual-theme OCR grounding, refusal instead of guessing.** "Click Save" is grounded by OCR candidates scored against the focused window's geometry, reading both bright text on dark surfaces and dark text on light ones. No match, or an ambiguity it cannot resolve, means it stops and says it could not locate the control. It never guesses a pixel.
- **Re-verify before click.** When a batch labels a control and then clicks it, the click is re-checked against a fresh frame: small drift snaps to the new spot, a missing or jumped label aborts before clicking.
- **Planner + verifier loop.** A request splits into ordered steps; after each step the screen is re-read and the step is verified. A mismatch retries once, then aborts with a clear reason. Never a silent wrong click.
- **Task memory.** The last successful plan for a repeated request is remembered locally and replayed by "do that again" or the exact request. Failed plans are never remembered.
- **Parallel safe steps.** Scroll, label and screenshot steps can run in parallel (cap 3, results in order). Clicks, types and presses always run sequentially.
- **Fuzzy local commands.** Typos in built-in phrases are tolerated ("opne calculator", "scrol down") under strict gating: same word count, small edit distance per word, a clear margin over the runner-up. Never used for model output or transcripts.

### Safety

- **Real-time safety guard on every batch.** Before any tool batch runs, a guard blocks terminal access, credential-looking text, destructive shell commands, and send/purchase/delete/publish/commit steps until you confirm in the pill. The block is logged and counted. The head shows its sleeping face while it waits on you.
- **Model-based safety.** When a REST provider is available (OpenRouter, Vercel, custom) and the batch types, presses or opens, a terse classification call judges it first; unsafe blocks with the model's reason. No provider, an error, or a malformed verdict falls back to the rule-based guard. Pure scroll/label batches stay rules-only so no model round-trip slows a local scroll.
- **Interrupt priority.** You always win. Takeover is polled every 25 ms on Linux, and moving the mouse yourself pauses the agent. Mouse speed is a real setting: Slow, Normal, Fast.

### Live view, macros, dashboard

- **Live screen stream.** The model reads a continuous frame feed instead of one screenshot per round: only changed frames are forwarded, adaptive 1–10 fps. Honest numbers: 10 fps is a cap, not a guarantee. Measured under Xvfb on a loaded VM it delivered 6 fps against the 10 fps cap; earlier quieter runs reached 7.8–10.0 fps. It is a changed-frames feed, not streamed video.
- **Stream watchdog.** A stalled live stream restarts, 3 restarts max, then aborts with an honest reason. Frame capture retries once before counting as a stall.
- **Macros.** Named multi-step sequences stored locally (max 50 macros, 8 steps each). Steps are plain local-command lines parsed with the same matcher as typed commands, so a macro can only do what a typed command could. Bad lines are rejected at save with the offending line named.
- **Speed dashboard.** Settings → Speed shows real local numbers only: per-kind sample count, median and p95 (frame, OCR, action, provider round-trip, interrupt, overlay), tasks completed, safety blocks, routes taken. Missing samples render as "—", never as a made-up number.
- **Self-check.** Settings → System check reports what is actually available on your machine (desktop tools, Ollama, OCR, configured providers) at startup and on demand. No silent failure.

## Download

[Mac and Linux 0.6.2](https://github.com/Akshu1245/astradesk/releases/tag/v0.6.2) · [Mac and Linux SHA-256](https://github.com/Akshu1245/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Windows 0.6.3](https://github.com/Akshu1245/astradesk/releases/tag/v0.6.3) · [Windows SHA-256](https://github.com/Akshu1245/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Build from source](#build-from-source)

| Desktop               | Download                                                                                                                                                                                                                                   | First launch                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| macOS · Apple Silicon | [**Mac installer (.dmg)**](https://github.com/Akshu1245/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/Akshu1245/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip)       | Open the DMG and drag AstraDesk to Applications.                                                                           |
| Windows · x64         | [**Windows installer (.exe)**](https://github.com/Akshu1245/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/Akshu1245/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Run Setup. For the ZIP, extract the whole folder and open `AstraDesk.exe`.                                                 |
| Linux · x64           | [**AppImage**](https://github.com/Akshu1245/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/Akshu1245/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz)        | Install the [desktop tools](docs/linux.md) and make the AppImage executable. For tar.gz, extract it and run `./astradesk`. |

**Using voice on Mac?** Use the current Mac download. Open **Settings → Permissions → Microphone** and click **Allow**. If the button says **Settings**, enable AstraDesk in **Privacy & Security → Microphone**, then quit and reopen the app. Choose a model marked **Voice** or **Live audio + video** in **Connection**.

**Using Omarchy?** Follow the [Hyprland guide](docs/linux.md) to float the bar and bind shortcuts to show and stop it. Hyprland support is experimental and requires one active display. X11 uses `xdotool`.

### Updates

On Windows, Mac and Linux AppImage, choose **Check for Updates** from the tray or **Settings → Preferences**. AstraDesk asks before downloading and again before restarting. To hear about new releases automatically, turn on **Check GitHub daily for updates**. Keep the AppImage in a folder you can write to. The Linux archive and source builds open the release page for manual updates.

## Demos

Shopping by voice: find a pink Instax Mini 13, pull up the reviews, add it to the cart, stop there.

[![Watch the 33-second AstraDesk demo of shopping by voice on Linux](docs/demo/shopping-preview.jpg)](https://Akshu1245.github.io/astradesk/#demo)

[**Watch with captions · 33 seconds**](https://Akshu1245.github.io/astradesk/#demo) · [Download the MP4](https://Akshu1245.github.io/astradesk/demo/shopping.mp4)

From 2048 to a new wallpaper: hand over a game, put a screenshot beside a poem, plan a night of stargazing, pick a desktop background.

[![Play the 3 minute 40 second AstraDesk desktop demo on Linux](docs/demo/stargazing-preview.jpg)](https://Akshu1245.github.io/astradesk/#stargazing)

[**Watch with captions · 3 min 40 s**](https://Akshu1245.github.io/astradesk/#stargazing) · [MP4](https://Akshu1245.github.io/astradesk/demo/stargazing.mp4)

These demos are upstream recordings, edited with shortened waits and a voiceover. For unedited timings, see [the latency tests](docs/latency.md).

## Quick start

To try AstraDesk without an account or key, choose **Skip for now**, click the pill, type `label Hello` and press Enter. A label should appear on your screen. [More offline commands ↓](#local-commands)

For voice control or questions about your screen, open **Connection** during setup or in **Settings**.

1. **Pick a model.** AstraDesk starts with **Gemini 4 Live** if you have a Google AI Studio key. It can also pick up a configured provider or an existing ChatGPT sign-in through Codex. If it finds neither, setup offers Gemini 4 Live first. You can always switch providers, change the model or [run one locally](docs/local.md). For speech, look for **Voice** or **Live audio + video** next to the model.
2. Select **Continue → Check all permissions**. On Mac, allow Accessibility and Screen Recording, then reopen AstraDesk if prompted. On Windows, AstraDesk can't control elevated windows. On Linux, it checks for the required desktop tools. Allow microphone access for voice.
3. Choose **Start listening** or **Use text only**. Click the robot head to talk; click the pill to type. Change provider or model any time in **Settings → Connection**.

Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> or choose **Show AstraDesk** from the tray. Check **Preferences** for your shortcut if another app already uses it. The wake word is "Hey AstraDesk" ("Hey, Open Sky" still works as a legacy alias).

> [!IMPORTANT]
> Use the stop dot in the pill, or **Stop** in the tray, to end the session. **Gemini Live and MiniCPM Live share your mic and primary screen even when you're silent.** MiniCPM processes them locally. If you enable **Listen automatically on launch**, sharing starts as soon as you open AstraDesk. Close private windows and watch each action. [What leaves your computer?](SECURITY.md)

Where global shortcuts work, press <kbd>Esc</kbd> during a task to stop. Press it again within a second to hide the bar. On Hyprland, use the [stop shortcut](packaging/omarchy/astradesk.lua) or run `astradesk --stop`.

### Use your language

[Read AstraDesk's README in 74 languages](docs/languages/README.md). Each guide covers installation, permissions, choosing a model, local voice control, latency, costs and troubleshooting. Setting names stay in English so you can find them in the app.

Open **Settings → Connection → Language**. Leave it on **Automatic** to switch languages, or pick one for short voice commands and replies. Try typing `Desplázate hacia abajo`, `مرر للأسفل`, `Sogeza chini` or `向下滚动` in Automatic mode. All four scroll down locally. More complex requests depend on your model. For offline speech, use [multilingual Whisper](docs/local.md#add-voice-with-whisper).

## Inside AstraDesk

<table>
<tr><td width="50%"><img src="docs/screenshots/command.png" alt="Light command bar with a typed calendar request and active ChatGPT model"></td><td width="50%"><img src="docs/screenshots/listening.png" alt="Dark listening bar with a calendar answer, waveform and stop control"></td></tr>
<tr><td align="center">Type a request</td><td align="center">Ask out loud</td></tr>
<tr><td><img src="docs/screenshots/connect.png" alt="ChatGPT sign-in detected and voice-capable model selected"></td><td><img src="docs/screenshots/permissions.png" alt="Permissions checklist for desktop control, screen capture and microphone"></td></tr>
<tr><td align="center">Choose your connection and model</td><td align="center">Check permissions before listening</td></tr>
<tr><td><img src="docs/screenshots/gemini.png" alt="Google Gemini Live connection with the model and screen sharing notice"></td><td><img src="docs/screenshots/openrouter-neon.png" alt="OpenRouter API connection and model selector"></td></tr>
<tr><td align="center">Stream with Gemini Live</td><td align="center">Choose an OpenRouter model</td></tr>
<tr><td><img src="docs/screenshots/studio.png" alt="MonstarX Studio with its local Qwen4 model and Whisper ready"></td><td><img src="docs/screenshots/minicpm.png" alt="MiniCPM Live showing the local server and screen sharing notice"></td></tr>
<tr><td align="center">Use a model loaded in Studio</td><td align="center">Ask MiniCPM about your screen offline</td></tr>
</table>

These screenshots show AstraDesk on macOS with sample data. Permission checks vary by desktop.

## Choose a connection

In **Settings → Connection → Help me choose** you get a recommendation, or pick a provider below. Whichever you pick as primary, the fallback chain retries the others you have configured if it fails, and privacy mode restricts everything to the local rows.

| In Settings → Connection                                                                  | How it works                                                                                                                                                                                                             | What you need                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ChatGPT subscription · Codex                                                              | Sends a voice clip and screenshot after you pause. With [local Whisper](docs/local.md#using-whisper-with-a-chatgpt-subscription), simple navigation runs on your computer and other requests send text and a screenshot. | [Codex CLI](https://developers.openai.com/codex/cli/) signed in with ChatGPT. Choose a **Voice** model or enable **Use local Whisper for voice** in the [source build](#build-from-source). |
| Gemini Live · Google AI Studio                                                            | Streams audio and screen updates. Defaults to `gemini-4-live`.                                                                                                                                                           | [Google Gemini API key](https://aistudio.google.com/apikey)                                                                                                                                 |
| Gemini Live · OpenRouter                                                                  | Streams to `google/gemini-3.8-live`.                                                                                                                                                                                     | [OpenRouter key](https://openrouter.ai/settings/keys) with realtime access (alpha)                                                                                                          |
| OpenAI API · Realtime                                                                     | Streams audio and sends screenshots as you speak. Defaults to `gpt-realtime-2.1`.                                                                                                                                        | OpenAI API key with Realtime access. Billed separately from ChatGPT.                                                                                                                        |
| [OpenAI-compatible API](docs/screenshots/custom.png) · [source build](#build-from-source) | Sends text and screenshots to your own Chat Completions endpoint.                                                                                                                                                        | Base URL, a model ID with image and tool support, and a key if required. Add [local Whisper](docs/local.md#add-voice-with-whisper) for voice.                                               |
| Vercel AI Gateway                                                                         | Sends text and a screenshot on demand. Defaults to `google/gemini-4-neon-fast`.                                                                                                                                          | [AI Gateway key](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) and optional [local Whisper](docs/local.md#add-voice-with-whisper) for voice.                         |
| OpenRouter API                                                                            | Sends a prompt or voice clip with a screenshot. Defaults to `google/gemini-4-neon` when available.                                                                                                                       | [OpenRouter key](https://openrouter.ai/settings/keys) and a [model](https://openrouter.ai/models) that supports images and tools. Look for **Voice** for audio.                             |
| Ollama                                                                                    | Local commands and screen questions. Add Whisper for speech.                                                                                                                                                             | [Ollama](https://ollama.com/) with `qwen3-vl:2b-instruct` or another installed vision model.                                                                                                |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio)                           | Uses the vision model you've loaded in Studio. Add Whisper for speech.                                                                                                                                                   | The [local API](docs/local.md#monstarx-studio) on this computer.                                                                                                                            |
| MiniCPM Live · Experimental                                                               | Local audio and a screen image every second. Answers in text.                                                                                                                                                            | [Studio's MiniCPM server](docs/local.md#minicpm-live). No second model or API key.                                                                                                          |

<details>
<summary>Signing in, changing models and tuning voice speed</summary>

- **ChatGPT.** Select **Sign in** or run `codex login`. AstraDesk keeps Codex ready between requests. On supported models, choosing **Fast** or **Ultrafast** also shortens the pause that ends a command from 360 to 260 ms. Both can use more of your allowance. If you pause mid-sentence, stick with **Use Codex settings**. A failed request never switches you to API billing.
- **Gemini Live.** Click the head to start sharing. The stop dot ends both streams. In text-only mode, AstraDesk sends images on demand. Replies appear as text in the pill.
- **OpenAI Realtime.** Try GPT-Realtime-2.1 mini for short commands. AstraDesk uploads a screenshot when you start speaking and sends a fresh one if the screen has changed by the time you pause. Select a model or enter its ID. A saved choice overrides `ASTRADESK_MODEL`.
- **OpenAI-compatible API.** Open [Settings → Connection](docs/screenshots/custom.png) and enter the model ID your gateway uses. With `https://gateway.example.com/v1` as the base URL, AstraDesk sends requests to `/v1/chat/completions`. For a server on this computer, you can use an address like `http://127.0.0.1:8080/v1`. Leave the key blank for a server that accepts anonymous requests. For voice, start [local Whisper](docs/local.md#add-voice-with-whisper) and click **Refresh**. [What the server receives and how to set an environment key](SECURITY.md#custom-gateways).
- **Vercel AI Gateway.** In **Settings → Connection**, choose **Vercel AI Gateway**, paste your gateway key and [pick a model](docs/screenshots/vercel.png). The default is Gemini 4 Neon Fast. It uses a higher-priced tier. For continuous voice and video, use **Gemini Live · Google AI Studio** with a Google key. The list shows models that advertise image input and tool calls. You can also enter a custom `provider/model` ID. For voice, start [Whisper](docs/local.md#add-voice-with-whisper) and click **Refresh**. Audio stays on your computer. Vercel and the model provider receive the transcript and screen images when you need the model.
- **API keys.** Paste your key in Settings or set `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` or `OPENAI_API_KEY` before launch. Both OpenRouter options share one key. Switching providers turns off automatic listening until you enable it again. Environment variables use the `ASTRADESK_` prefix; the old `OPENSKY_` prefix still works as a deprecated fallback.
- **Ollama.** Start Ollama, run `ollama pull qwen3-vl:2b-instruct` and select the model in Settings. AstraDesk connects to `127.0.0.1:11434`. Disable Ollama's cloud features for offline use.

</details>

## What does it cost?

AstraDesk is free. Built-in commands and [local models](docs/local.md) have no API fees. ChatGPT uses your Codex allowance. The daily cloud-call cap is yours to set (0 = no limit); there is no weekly cap imposed by the app.

For paid APIs, assuming 30 six-second voice commands per hour, one action and a follow-up per command, and a new session every three commands:

| Connection                               | 1 hour | 5 hours | 8 hours |
| ---------------------------------------- | -----: | ------: | ------: |
| OpenAI · GPT-Realtime-2.1 mini           |  $0.22 |   $1.10 |   $1.76 |
| OpenAI · GPT-Realtime-2.1                |  $1.33 |   $6.63 |  $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast   |  $0.92 |   $4.58 |   $7.34 |
| OpenRouter · Gemini 4 Neon               |  $0.55 |   $2.76 |   $4.41 |
| Gemini Live · 10 min of sharing per hour |  $0.63 |   $3.15 |   $5.04 |
| Gemini Live · 60 min of sharing per hour |  $3.08 |  $15.39 |  $24.63 |

Both Gemini Live estimates cover the same 30 commands. The difference is how long you leave sharing on between requests. [See the rates and adjust the estimate for your own use](docs/costs.md). All amounts are in USD.

## Local commands

Type one command at a time in the pill to skip the model entirely. If you're already sharing your screen or mic, press the stop dot first to end that stream. Typos are tolerated under strict fuzzy matching.

Try `open downloads`, `next tab`, `zoom in`, `double click` and `bold the selection`. For a follow-up, enter `scroll down a bit`, then `a little more` within 15 seconds. With local Whisper, the same shortcuts work by voice with Ollama, MonstarX Studio, Vercel AI Gateway and OpenAI-compatible APIs.

[Browse the local commands and see what stays on your computer →](docs/commands.md)

| Type this                                         | What happens                                                 |
| ------------------------------------------------- | ------------------------------------------------------------ |
| `open calculator` · `open files` · `open browser` | Open an app. The available apps depend on your desktop.      |
| `scroll down` · `scroll up 400`                   | Scroll under the pointer.                                    |
| `click`                                           | Click at the pointer. Submit with Enter.                     |
| `type Hello`                                      | Type `Hello` into the active app.                            |
| `press primary+a`                                 | Send Command+A on Mac or Ctrl+A on Windows and Linux.        |
| `label Look here`                                 | Show a temporary label on the screen.                        |
| `screenshot`                                      | Copy the screen to the clipboard, replacing its contents.    |
| `record 3`                                        | Save a silent WebM in Movies or Videos. Choose 1–15 seconds. |

## Build from source

Use Node.js 22.13 or newer and npm. On Linux, install the [desktop tools](docs/linux.md) first. `node_modules/` is not in the repo; `npm install` restores it.

```sh
git clone https://github.com/Akshu1245/astradesk.git
cd astradesk
npm install
npm start
```

| Command                        | Purpose                                                                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                | Check formatting and run the offline tests. **283 tests pass, 0 fail** as last verified.                                                |
| `npm run smoke`                | Launch an isolated graphical test with synthetic screen data.                                                                           |
| `npm run pack`                 | Build and inspect an unpacked app for this OS.                                                                                          |
| `npm run dist`                 | Build installers and archives for your platform.                                                                                        |
| `npm run audit:deps`           | [Check dependencies](SECURITY.md#dependency-checks) for known vulnerabilities and verify registry signatures. Requires internet access. |
| `npm run test:scroll`          | Time a spoken scroll in an isolated window with [local Whisper](docs/fast-voice.md#run-the-test).                                       |
| `npm run test:gemini`          | Time a [Gemini Live request](docs/latency.md#run-it-yourself) with a simulated desktop. API charges may apply.                          |
| `npm run test:local -- ollama` | [Test a local model](docs/latency.md#local-models) on the sample screenshots.                                                           |

If you try AstraDesk on a new desktop, reports of which shortcuts worked and whether the clicks landed where you expected are welcome. [Report a bug](https://github.com/Akshu1245/astradesk/issues/new?template=bug.yml) or [find your way around the code](CONTRIBUTING.md).

## Verification

What backs the claims above, all reproducible from this repo:

- `npm run check`: **283 tests pass, 0 fail**, including rename, pill-only, attach-bot, glass, grounding, router, safety, planner, robot-head and UI-audit tests.
- `npm run smoke` under Xvfb: pass, all sections. Warm submit-to-overlay median measured in the tens of milliseconds; the cold first dispatch dominates the p95.
- `npm run pack`: pass, unpacked `astradesk` binary produced and launched headless.
- A 12-task local proxy benchmark (real desktop tasks in the live app, timed on the real dispatch path, no mocks) passes 12/12. That is a local proxy, **not OSWorld**, and the numbers are not OSWorld scores.
- Screenshots of every UI state are taken from the real app under Xvfb with in-page assertions, then inspected. The glass frost was proven by pixels in-page: a sharp backdrop edge softens inside the pill exactly as the 14 px blur specifies.

Full detail, round by round, with the numbers as measured: [REBUILD.md](REBUILD.md). Rebuild notes, the reverse-engineering report and the Freefall/Skydive analysis are in `docs/rebuild-notes/`.

## Honest limits

Stated plainly, so nothing here overclaims:

- **Model intelligence is bounded by the provider you pick.** AstraDesk wins on platform (macOS + Windows + Linux), price (free, no weekly cap), provider choice and local-first privacy. It does not claim frontier-model parity with any hosted product, and there is no "super AGI" claim anywhere in this repo.
- **No accessibility-tree grounding yet.** Grounding is OCR plus focused-window geometry. The accessibility tree query reports unavailable instead of faking nodes. That is the biggest remaining gap.
- **Live view is a changed-frames feed, not streamed video.** Adaptive 1–10 fps cap; measured 6 fps under Xvfb on a loaded VM, 7.8–10.0 fps on quieter runs. Each capture costs a full screenshot round-trip.
- **OSWorld was not run.** It needs a dedicated Ubuntu VM plus provider keys. The 12-task local proxy is not OSWorld and no task-level parity is claimed.
- **The speaking face never triggers.** The robot head has a speaking state defined, but AstraDesk has no spoken replies, so the face is never faked.
- **Glass blur is proven in-page under Xvfb only.** The frost renders and blurs a sharp in-page backdrop, and a screen grab shows the pill frosting another window's stripes. That the same frost blurs the live desktop behind the transparent window needs a real composited desktop (macOS/Windows) to prove; that check is still open.
- **Safety is pattern-based plus an optional model classifier**, not intent-based. Model safety only runs for REST providers on type/press/open batches; local batches are rules-only.
- **Provider fallback catches thrown errors**, not every async failure path. Start-while-talking only fires when a provider reports partial transcripts.
- **Offline phrasebook:** 6 languages localise every allow-listed app; the other 61 still localise calculator/browser only, until a native-speaker form exists.
- **Hyprland typing signal:** no unprivileged key-state signal exists there; X11 uses a real `xinput` query, Hyprland falls back to a best-effort XWayland query.

## Credits

- **Upstream:** [saadkamal/opensky](https://github.com/saadkamal/opensky) v0.6.3 by Saad Kamal, MIT. AstraDesk is a rebuild of it; the desktop drivers, provider clients and much of the base app are upstream work. [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) is also upstream.
- **Robot head:** [robot-heads](https://github.com/fayazara/robot-heads) by Fayaz Ahmed, MIT. The framework-free drawing engine is vendored as plain JS in `app/robot-head-engine.js` with licence and credit in its header, because AstraDesk is vanilla Electron with no React or bundler.
- **Glass:** [GlassyUI](https://glassyui.com) material, MIT, hand-ported as vendored CSS in `app/glassy.css` with credit in its header. The React components and SVG refraction lens were not vendored.
- **Thinking dots:** the blink/glance behaviour is adapted from dots-10 (Shadcn Space) as plain CSS/JS, credited in [REBUILD.md](REBUILD.md).

## License

AstraDesk is an independent project. You can use, change and fork the app under the [MIT license](LICENSE). The desktop drivers, tests and artwork are here too. You don't need an AstraDesk account or a private backend. Third-party tools, models and hosted services have their own terms. [Benchmark credits](demo/README.md#credits).

Copyright 2026 Saad Kamal and AstraDesk contributors.
