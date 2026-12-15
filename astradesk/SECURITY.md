# Security and privacy

[Report a vulnerability privately on GitHub](https://github.com/anilkumara9/astradesk/security/advisories/new). Include the version, your desktop setup, steps to reproduce the problem with sample data and the likely impact. Keep keys, recordings, personal screenshots and exploit details out of public issues. Security fixes target the latest release.

## Before you let AstraDesk act

AstraDesk can click and type in apps with your desktop permissions. A model can misread a request, pick the wrong window or follow malicious instructions on a page. AstraDesk asks models to confirm sensitive actions, but the operating system doesn’t enforce that request. Keep private windows closed, watch each action and use a separate desktop with sample data when testing.

**Press Stop in the bar or tray to end the session.** You can use the tray even when the bar is hidden. Stop cancels pending work. It can’t undo a click or keystroke that already reached an app. On Omarchy, set up the [stop shortcut](docs/linux.md) before testing.

## What leaves your computer?

| Connection | What gets sent and where |
| --- | --- |
| Built-in commands | No model call. Screenshots replace the clipboard contents. Recordings go to local files. Clipboard managers and sync services may keep copies. Stop any live session first if you want to end sharing. |
| Ollama or MonstarX Studio | Text and screenshots go to the selected local vision server. For speech, Whisper receives command audio on this computer. An exact built-in transcript runs locally without a vision call. Whisper can mishear commands. |
| MiniCPM Live | While listening, one second of audio and a screen image at a time go to Studio’s local MiniCPM server. Replies are text only. The server writes temporary media on disk. A crash or forced exit may leave files behind. |
| ChatGPT via Codex | By default, prompts, selected screenshots and voice clips go to ChatGPT through a local Codex process. With [local Whisper](docs/local.md#using-whisper-with-a-chatgpt-subscription) enabled, microphone audio stays on this computer. Exact navigation shortcuts can run locally. Other spoken requests send the transcript and a screenshot to ChatGPT. If Whisper fails, voice stops. AstraDesk uses a temporary thread with a desktop tool. Codex manages sign-in and may keep local logs or apply its own policies. |
| OpenAI Realtime | OpenAI receives microphone audio while AstraDesk is listening, plus prompts and selected screen images. |
| [OpenAI-compatible API](#custom-gateways) | The server you choose receives your prompt or transcript, custom instructions, recent conversation, tool results and current screenshots. Whisper processes microphone audio locally. Exact built-in commands bypass the server. |
| Vercel AI Gateway | The model list comes from Vercel’s public catalog without credentials. Whisper transcribes speech on this computer. For model requests, Vercel and the selected upstream provider receive your text, recent conversation, tool results and a current screenshot. Exact built-in commands bypass the gateway. |
| OpenRouter API | OpenRouter and the providers it routes to receive text, screenshots and any voice clips. AstraDesk uses OpenRouter’s public catalog to list models. |
| Gemini Live · Google AI Studio | Google receives your microphone audio and updates from your primary screen throughout a listening session. |
| Gemini Live · OpenRouter | OpenRouter and Google receive the same kinds of audio and screen updates. |

### Custom gateways

Only connect to a server you trust to see your screen and suggest desktop actions. Use HTTPS for remote servers. HTTP works on `localhost`, `127.0.0.1` and `[::1]`. AstraDesk rejects redirects, credentials in the URL, query strings and fragments. The URL is stored in plain text, so keep secrets out of the path too.

Enter an optional bearer key in **Settings → Connection** or set both `ASTRADESK_CUSTOM_BASE_URL` and `ASTRADESK_CUSTOM_API_KEY` before starting AstraDesk. The environment key takes precedence only at the matching API root. AstraDesk never borrows a key from another provider. Changing the host, port, scheme or path clears the previous saved key and turns off automatic listening. A trailing slash makes no difference.

### Local connections

Use [trusted local servers](docs/local.md). Disable Ollama cloud features and Studio network sharing for offline use. AstraDesk restricts these requests to IPv4 loopback, rejects redirects and checks model metadata. The checks can catch a wrong server or model. They can’t authenticate another program running under your account. Keep other users and untrusted software away from the ports. The initial model and server downloads require internet access.

### While Gemini Live is listening

**Sharing continues through silence.** A private notification or someone talking nearby can become part of the session. AstraDesk samples your primary screen at up to one frame per second and sends extra images with typed commands and the results of actions. In text-only mode, it sends images on demand.

For a request such as “point to the pause button”, AstraDesk can check for an exact English text match in a frame it has already shared. The text reader runs locally with bundled files. A match can reposition a visual label. It cannot trigger a click. Treat the marker as a suggestion, especially on a changing screen.

Opening Settings or pressing **Stop** ends sharing. The Google connection keeps its session resumption handle in memory. Read [Google’s data-use terms](https://ai.google.dev/gemini-api/terms) before sharing sensitive content, especially on the free tier.

### When AstraDesk starts

**Listen automatically on launch** is optional. If you turn it on, the microphone starts when AstraDesk opens. With Gemini Live or MiniCPM Live, screen sharing starts too. Turn it off under **Settings → Permissions** to prevent this on the next launch. Switching providers clears the option by default.

## Dependency checks

Run `npm ci` and `npm run audit:deps` from a clean checkout. [CI](.github/workflows/ci.yml) runs the same checks on macOS, Windows and Linux for pull requests and pushes to `main`. It checks the package registry and SHA-512 integrity fields in the lockfile, inspects installed dependencies, runs [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/) including build tools and verifies registry signatures and available attestations. A moderate or higher advisory fails the check. Use `npm audit --omit=dev` to see production packages separately. Electron itself is a development dependency, so check both.

AstraDesk uses NSIS and ZIP for Windows. The packaging tool also declares a peer for Squirrel.Windows, which brings in an older copy of [glob](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g). The project [npm configuration](.npmrc) disables automatic peer installation. `npm ls --all` reports that missing Squirrel peer. The [dependency check](scripts/check-dependencies.js) allows that specific omission and fails on other dependency problems. The [packaging check](scripts/verify-package.js) also rejects build tools such as `glob` in the desktop app.

These checks cover known npm advisories and package integrity. They cannot establish that all code is safe. They do not audit external model servers, downloaded weights or services you connect to AstraDesk.

## Update checks

**Check for Updates** asks GitHub for public releases. The request contains no commands, settings, API keys, screenshots or audio. GitHub receives your IP address. If you opt into daily checks, AstraDesk also checks shortly after launch and every 24 hours while running.

AstraDesk asks before downloading a package and before restarting. The updater checks the file against the SHA-512 digest in the release metadata. Mac updates also require a valid app signature. The Linux AppImage and its digest come from the same GitHub release, so this check alone cannot protect against a compromised release account.

## Where keys and settings live

- AstraDesk ships without provider keys. It encrypts saved keys with Electron’s `safeStorage`. On Linux, it won’t save a key if the only available backend is `basic_text`. You can also use [environment variables](README.md#choose-a-connection).
- Both OpenRouter connections use the same key. Removing it affects both. Vercel AI Gateway, Google and OpenAI each have their own key.
- AstraDesk stores custom instructions and connection preferences in plain text in Electron’s user data directory. Keep secrets out of custom instructions.

## Linux permissions

On Hyprland, `grim` can capture a display without a portal prompt. Input tools run as the current user. Never start AstraDesk as root or disable the Chromium sandbox to fix a launch failure.

See the [MIT license](LICENSE) for warranty terms.
