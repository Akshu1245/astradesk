[← ಭಾಷೆಗಳು](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · ಕನ್ನಡ

[ಡೌನ್‌ಲೋಡ್](#download) · [ತ್ವರಿತ ಆರಂಭ](#quick-start) · [ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ](#connections) · [ಸ್ವಂತ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಿ](#local) · [ಪ್ರತಿಕ್ರಿಯೆಯ ವೇಗ](#latency) · [ವೆಚ್ಚ](#costs) · [ಮೂಲ ಕೋಡ್‌ನಿಂದ ನಿರ್ಮಿಸಿ](#build-from-source)

Opensky ಎನ್ನುವುದು macOS, Windows ಮತ್ತು Linux ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ಮಾತು ಅಥವಾ ಬರಹದಿಂದ ನಿಯಂತ್ರಿಸುವ ಪ್ರಯೋಗಾತ್ಮಕ ಮುಕ್ತ ಮೂಲದ ಆ್ಯಪ್. ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ “ಮೈಕ್ ನಿಲ್ಲಿಸುವ ಗುಂಡಿಯನ್ನು ತೋರಿಸು” ಅಥವಾ ಚಿತ್ರಸಂಗ್ರಹದಲ್ಲಿ “ಉಂಗುರವಿರುವ ಚಿತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡು” ಎಂದು ಹೇಳಿ ನೋಡಿ. ಇದು ಆ್ಯಪ್‌ಗಳನ್ನು ತೆರೆಯುತ್ತದೆ, ಕ್ಲಿಕ್ ಮಾಡುತ್ತದೆ, ಟೈಪ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಹಲವು ಕಿಟಕಿಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. [OpenAI Skydive](https://openai.com/index/meet-skydive/) ಪ್ರದರ್ಶನದ ವೇಗವನ್ನು ನೋಡಿ ಸಾರ್ವಜನಿಕ API ಮೂಲಕ ಎಷ್ಟು ಕಾಯುವಿಕೆ ಕಡಿಮೆ ಮಾಡಬಹುದು ಎಂದು ಪರೀಕ್ಷಿಸಿದೆ. Codex ನಲ್ಲಿ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ಬಳಸಿ ಆ್ಯಪ್, ಪರೀಕ್ಷೆಗಳು, ಮೂರು ವೇದಿಕೆಗಳಿಗೆ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ತಯಾರಿಸಿದೆ. ಬಳಸುವಾಗ ಮಾದರಿಯನ್ನು ನೀವೇ ಆರಿಸಿ.

<a id="download"></a>

## ಡೌನ್‌ಲೋಡ್

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** ಅಥವಾ ಟ್ರೇ ಮೂಲಕ ನವೀಕರಣ ಪರಿಶೀಲಿಸಿ. ಬೇಕಿದ್ದರೆ **Check GitHub daily for updates** ಆನ್ ಮಾಡಿ. Mac ಮತ್ತು Linux AppImage ಅನ್ನು ಆ್ಯಪ್‌ನಲ್ಲೇ ನವೀಕರಿಸಬಹುದು. `tar.gz` ಅನ್ನು ಕೈಯಾರೆ ನವೀಕರಿಸಿ.

| OS | ಡೌನ್‌ಲೋಡ್ | ಸ್ಥಾಪನೆ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG ತೆರೆದು Opensky ಅನ್ನು **Applications** ಫೋಲ್ಡರ್‌ಗೆ ಎಳೆಯಿರಿ. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ಸ್ಥಾಪಕವನ್ನು ಚಲಾಯಿಸಿ. ZIP ಆಗಿದ್ದರೆ ಪೂರ್ತಿ ಫೋಲ್ಡರ್ ಹೊರತೆಗೆದು `Opensky.exe` ತೆರೆಯಿರಿ. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage ಗಾಗಿ `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [ಡೆಸ್ಕ್‌ಟಾಪ್ ಉಪಕರಣಗಳನ್ನು](../linux.md) ಸ್ಥಾಪಿಸಿ, ಆರ್ಕೈವ್ ಬಿಚ್ಚಿ `./opensky` ಚಲಾಯಿಸಿ. |

Mac ಮತ್ತು Windows ಡೌನ್‌ಲೋಡ್‌ಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸಹಿ ಇದೆ. Mac ಆ್ಯಪ್ ಮತ್ತು ಡಿಸ್ಕ್ ಇಮೇಜ್ ಅನ್ನು Apple ನೋಟರೈಸ್ ಮಾಡಿದೆ. Omarchy / Hyprland ಬೆಂಬಲ ಪ್ರಯೋಗಾತ್ಮಕ, ಒಂದೇ ಸಕ್ರಿಯ ಪ್ರದರ್ಶಕ ಬೇಕು. X11 ಗೆ `xdotool` ಬಳಕೆಯಾಗುತ್ತದೆ.

## ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ

JB Hi-Fi ನಲ್ಲಿ ಗುಲಾಬಿ Instax Mini 13 ಹುಡುಕಲು, ವಿಮರ್ಶೆ ತೆರೆಯಲು ಮತ್ತು ಕ್ಯಾಮೆರಾವನ್ನು ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲು ಕೇಳಿದೆ. ಖರೀದಿ ಮಾಡುವ ಮೊದಲೇ ಕೆಲಸ ನಿಂತಿತು. ಶೀರ್ಷಿಕೆಗಳಿರುವ ವೀಡಿಯೊ 33 ಸೆಕೆಂಡುಗಳು. Linux ನಲ್ಲಿ ChatGPT ಮತ್ತು GPT-6.3 Astra **Fast** ಬಳಸಿ ನಿಜವಾದ ಕೆಲಸಕ್ಕೆ 73 ಸೆಕೆಂಡುಗಳು ಬೇಕಾಯಿತು. ವೀಡಿಯೊದ ಕಾಯುವಿಕೆ ಕಡಿಮೆ ಮಾಡಿ ಕೃತಕ ಧ್ವನಿ ಮತ್ತು ಸಂಗೀತ ಸೇರಿಸಿದೆ. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![ಡೆಸ್ಕ್‌ಟಾಪ್ ಡೆಮೊ · 3 ನಿಮಿಷ 40 ಸೆಕೆಂಡು · 2048 → LibreOffice → Excalidraw → ಹಿನ್ನೆಲೆ ಚಿತ್ರ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[ಡೆಸ್ಕ್‌ಟಾಪ್ ಡೆಮೊ · 3 ನಿಮಿಷ 40 ಸೆಕೆಂಡು · 2048 → LibreOffice → Excalidraw → ಹಿನ್ನೆಲೆ ಚಿತ್ರ](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## ತ್ವರಿತ ಆರಂಭ

ಖಾತೆಯಿಲ್ಲದೆ ಪರೀಕ್ಷಿಸಲು **Skip for now** ಆರಿಸಿ. `label ನಮಸ್ಕಾರ` ಟೈಪ್ ಮಾಡಿ <kbd>Enter</kbd> ಒತ್ತಿ. ತೆರೆಯಲ್ಲಿ ತಾತ್ಕಾಲಿಕ ಲೇಬಲ್ ಕಾಣುತ್ತದೆ.

1. ಮಾತಿನ ಆಜ್ಞೆ ಅಥವಾ ತೆರೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗೆ **Connection** ತೆರೆಯಿರಿ. Google AI Studio ಕೀ ಇದ್ದರೆ **Gemini 4 Live** ಮೊದಲ ಆಯ್ಕೆ. ಹಿಂದೆ ಹೊಂದಿಸಿದ ಸೇವೆ ಅಥವಾ Codex ನ ChatGPT ಲಾಗಿನ್ ಕೂಡ ಪತ್ತೆಯಾಗುತ್ತದೆ. ಧ್ವನಿಗೆ **Voice** ಅಥವಾ **Live audio + video** ಇರುವ ಮಾದರಿ ಆರಿಸಿ.
2. **Continue → Check all permissions** ಆರಿಸಿ. Mac ನಲ್ಲಿ **Accessibility** ಮತ್ತು **Screen Recording** ಅನುಮತಿಸಿ, ಕೇಳಿದರೆ ಆ್ಯಪ್ ಮತ್ತೆ ತೆರೆಯಿರಿ. Windows ನಲ್ಲಿ ನಿರ್ವಾಹಕ ಅನುಮತಿಯಲ್ಲಿ ನಡೆಯುವ ಕಿಟಕಿಗಳನ್ನು ನಿಯಂತ್ರಿಸಲಾಗದು. Linux ನಲ್ಲಿ ಡೆಸ್ಕ್‌ಟಾಪ್ ಉಪಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಧ್ವನಿಗೆ **Microphone** ಅನುಮತಿ ಕೊಡಿ.
3. **Start listening** ಅಥವಾ **Use text only** ಆರಿಸಿ. ಪಠ್ಯ ಮಾದರಿಗೆ **Save changes** ಒತ್ತಿ. ನಮೂದು ಜಾಗದ ಕೆಳಗೆ ಮಾದರಿ ಕಾಣುತ್ತದೆ, **Settings → Connection** ಮೂಲಕ ಬದಲಿಸಿ. <kbd>Ctrl</kbd> + <kbd>Space</kbd> ಒತ್ತಿ ಅಥವಾ ಟ್ರೇಯಲ್ಲಿ **Show Opensky** ಆರಿಸಿ. ಕೆಲಸ ನಡೆಯುವಾಗ ಪಟ್ಟಿ ಪಕ್ಕಕ್ಕೆ ಸರಿಯುತ್ತದೆ. ಕೀಲಿಯ ಸಂಘರ್ಷವಿದ್ದರೆ **Preferences** ನೋಡಿ.

Mac ನಲ್ಲಿ **Settings → Permissions → Microphone → Allow** ಆರಿಸಿ. ಮೊದಲು ಅನುಮತಿ ನಿರಾಕರಿಸಿದ್ದರೆ macOS ನ **Privacy & Security → Microphone** ನಲ್ಲಿ Opensky ಗೆ ಅನುಮತಿಸಿ. ಆ್ಯಪ್ ಸಂಪೂರ್ಣ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ.

> [!IMPORTANT]
> ಪಟ್ಟಿ ಅಥವಾ ಟ್ರೇಯಲ್ಲಿ **Stop** ಅಧಿವೇಶನ ಮುಗಿಸುತ್ತದೆ. ಜಾಗತಿಕ ಶಾರ್ಟ್‌ಕಟ್ ಇದ್ದರೆ <kbd>Esc</kbd> ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತದೆ, ಒಂದು ಸೆಕೆಂಡಿನೊಳಗೆ ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿದರೆ ಪಟ್ಟಿ ಮರೆವಾಗುತ್ತದೆ. Hyprland ನಲ್ಲಿ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ಗೆ `opensky --stop` ಜೋಡಿಸಬಹುದು. **Gemini Live ಮತ್ತು MiniCPM Live ಮೌನದಲ್ಲಿಯೂ ಮೈಕ್ ಮತ್ತು ಮುಖ್ಯ ತೆರೆಯನ್ನು ಹಂಚುತ್ತವೆ.** MiniCPM ಇದೇ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಸಂಸ್ಕರಿಸುತ್ತದೆ. **Listen automatically on launch** ಸಕ್ರಿಯವಿದ್ದರೆ ಆ್ಯಪ್ ತೆರೆದ ತಕ್ಷಣ ಹಂಚಿಕೆ ಶುರುವಾಗುತ್ತದೆ. ಖಾಸಗಿ ಕಿಟಕಿಗಳನ್ನು ಮುಚ್ಚಿ ಪ್ರತಿ ಕ್ರಿಯೆ ಗಮನಿಸಿ. ಈಗಾಗಲೇ ಆದ ಕ್ರಿಯೆಯನ್ನು **Stop** ಹಿಂದಕ್ಕೆ ತರುವುದಿಲ್ಲ.

[Opensky · Security](../../SECURITY.md)

### ಕನ್ನಡದಲ್ಲಿ ಬಳಕೆ

**Settings → Connection → Language** ತೆರೆಯಿರಿ. ಭಾಷೆ ಬದಲಾಯಿಸುತ್ತಿದ್ದರೆ **Automatic** ಇರಲಿ ಅಥವಾ ಚಿಕ್ಕ ಮಾತಿನ ಆದೇಶ ಮತ್ತು ಉತ್ತರಗಳಿಗೆ ಕನ್ನಡ ಆರಿಸಿ. `ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ` · `ಮೇಲೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ` · `ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ` · `ಬ್ರೌಸರ್ ತೆರೆಯಿರಿ` ಟೈಪ್ ಮಾಡಿದರೆ ಸ್ಥಳೀಯವಾಗಿ ನಡೆಯುತ್ತವೆ. ಸಂಕೀರ್ಣ ವಿನಂತಿ ಮತ್ತು ಮಾತನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಮಾದರಿಯ ಮೇಲೆ ಅವಲಂಬಿತ.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ತೆರೆಚಿತ್ರಗಳು

ತೆರೆಚಿತ್ರಗಳಲ್ಲಿ macOS ಮತ್ತು ಉದಾಹರಣೆಯ ಮಾಹಿತಿ ಇದೆ. ಅನುಮತಿ ಪರಿಶೀಲನೆ ವ್ಯವಸ್ಥೆಯ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ. ಶಾರ್ಟ್‌ಕಟ್, ಮೌಸ್ ವೇಗ ಮತ್ತು ಸ್ವಂತ ಸೂಚನೆಗಳನ್ನು **Preferences** ನಲ್ಲಿ ಬದಲಿಸಿ.

| ತ್ವರಿತ ಆರಂಭ | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ

| **Settings → Connection** | ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex ನಲ್ಲಿ ChatGPT ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ. ಮಾತು ನಿಂತಾಗ ಧ್ವನಿ ತುಣುಕು ಮತ್ತು ತೆರೆಚಿತ್ರ ಕಳಿಸುತ್ತದೆ. ಧ್ವನಿಗೆ **Voice** ಮಾದರಿ ಆರಿಸಿ. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ಆಡಿಯೊ ಮತ್ತು ತೆರೆ ನವೀಕರಣಗಳನ್ನು ನಿರಂತರ ಕಳಿಸುತ್ತದೆ. ಪೂರ್ವನಿಯೋಜಿತ `gemini-4-live`. ಪಠ್ಯ ಮೋಡ್‌ನಲ್ಲಿ ಅಗತ್ಯವಾದಾಗ ಚಿತ್ರ ಕಳಿಸುತ್ತದೆ. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ಪೂರ್ವನಿಯೋಜಿತ `gpt-realtime-2.1`, ಚಿಕ್ಕ ಆದೇಶಗಳಿಗೆ mini ಪ್ರಯತ್ನಿಸಿ. ಮಾತು ಆರಂಭಿಸಿದಾಗ ಚಿತ್ರ ಕಳಿಸುತ್ತದೆ, ನಿಂತಾಗ ತೆರೆ ಬದಲಾಗಿದ್ದರೆ ಮತ್ತೆ ಕಳಿಸುತ್ತದೆ. ChatGPT ಯಿಂದ ಪ್ರತ್ಯೇಕ ಬಿಲ್. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | ಪಠ್ಯ ಮತ್ತು ಅಗತ್ಯದ ತೆರೆಚಿತ್ರ ಕಳಿಸುತ್ತದೆ. ಪೂರ್ವನಿಯೋಜಿತ `google/gemini-4-neon-fast` ಹೆಚ್ಚಿನ ದರದ್ದು. ಚಿತ್ರ ಹಾಗೂ ಟೂಲ್ ಕರೆ ಬೆಂಬಲಿಸುವ ಮಾದರಿ ಅಥವಾ `provider/model` ಆರಿಸಿ. Whisper ಧ್ವನಿಯನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಬರಹಕ್ಕೆ ಪರಿವರ್ತಿಸುತ್ತದೆ. Vercel ಮತ್ತು ಮಾದರಿ ಒದಗಿಸುವವರಿಗೆ ಬರಹ, ತೆರೆಚಿತ್ರ ಹೋಗುತ್ತದೆ. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | ಲಭ್ಯವಿದ್ದರೆ ಪೂರ್ವನಿಯೋಜಿತ `google/gemini-4-neon`. ಚಿತ್ರ, ಟೂಲ್ ಕರೆಗಳನ್ನು ಬೆಂಬಲಿಸುವ ಮಾದರಿ ಆರಿಸಿ. ಧ್ವನಿಗೆ **Voice** ನೋಡಿ. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

**Sign in** ಅಥವಾ `codex login` ಮೂಲಕ ChatGPT ಪ್ರವೇಶಿಸಿ. Opensky Codex ಅನ್ನು ಸಿದ್ಧವಾಗಿಡುತ್ತದೆ. ಬೆಂಬಲಿತ ಮಾದರಿಗಳಲ್ಲಿ **Fast** ಮತ್ತು **Ultrafast** ಆದೇಶ ಮುಗಿಯುವ ಮೌನವನ್ನು 360 ರಿಂದ 260 ms ಗೆ ಇಳಿಸುತ್ತವೆ, ಹೆಚ್ಚು ಕೋಟಾ ಬೇಕಾಗಬಹುದು. ವಾಕ್ಯದ ಮಧ್ಯೆ ನಿಲ್ಲಿಸುವುದಾದರೆ **Use Codex settings** ಆರಿಸಿ. ವಿನಂತಿ ವಿಫಲವಾದರೆ API ಶುಲ್ಕಕ್ಕೆ ಬದಲಾಗುವುದಿಲ್ಲ. ಕೀಯನ್ನು ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ ಅಥವಾ ತೆರೆಯುವ ಮೊದಲು `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY` ಹೊಂದಿಸಿ. ಎರಡೂ OpenRouter ಸಂಪರ್ಕಗಳಿಗೆ ಒಂದೇ ಕೀ. ಸೇವೆ ಬದಲಿಸಿದಾಗ ಸ್ವಯಂಚಾಲಿತ ಆಲಿಕೆ ನಿಲ್ಲುತ್ತದೆ.

<a id="local"></a>

## ಸ್ವಂತ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಿ

- **Ollama.** Ollama ಆರಂಭಿಸಿ, `ollama pull qwen3-vl:2b-instruct` ಚಲಾಯಿಸಿ, **Settings → Connection** ನಲ್ಲಿ ಮಾದರಿ ಆರಿಸಿ. ಪೂರ್ವನಿಯೋಜಿತ ವಿಳಾಸ `127.0.0.1:11434`. ಆಫ್‌ಲೈನ್‌ಗೆ Ollama ಕ್ಲೌಡ್ ಸೌಲಭ್ಯ ನಿಲ್ಲಿಸಿ.
- **MonstarX Studio.** Mac ಅಥವಾ Windows Studio ನಲ್ಲಿ ಚಿತ್ರ ಸ್ವೀಕರಿಸುವ ಮಾದರಿಯನ್ನು ಲೋಡ್ ಮಾಡಿ. ನೆಟ್‌ವರ್ಕ್ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಿ ಸ್ಥಳೀಯ API ಪೋರ್ಟ್ `8080` ಇಡಿ. Opensky ಯಲ್ಲಿ **MonstarX Studio** ಆರಿಸಿ, **Refresh** ಒತ್ತಿ ಉಳಿಸಿ. Studio 0.6.0 ನಲ್ಲಿ ಚಿತ್ರಕ್ಕೆ **Memory Saver** ನಿಲ್ಲಿಸಿ.
- **Whisper.** ಕೆಳಗಿನ ಆದೇಶಗಳಿಗೆ Node.js 22.18+ ಅಥವಾ 24, CMake, C++ ಉಪಕರಣ, curl ಮತ್ತು tar ಬೇಕು. ಬಹುಭಾಷಾ `base` ಮಾದರಿ 148 MB. ಸೆಟಪ್‌ಗೆ `--small` ಸೇರಿಸಿದರೆ 488 MB ಮಾದರಿ ಸಿಗುತ್ತದೆ. ಸರ್ವರ್ ಚಲಾಯಿಸಿ **Refresh** ಒತ್ತಿ **Whisper ready** ಪರೀಕ್ಷಿಸಿ. ಪಠ್ಯ ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶಕ್ಕೆ ಹೊಂದಿದರೆ ತೆರೆಚಿತ್ರ ಹಾಗೂ ದೃಶ್ಯ ಮಾದರಿ ಬಿಟ್ಟುಬಿಡುತ್ತದೆ. Whisper ತಪ್ಪಾಗಿ ಕೇಳಬಹುದು, **Stop** ಒತ್ತಲು ಸಿದ್ಧವಿರಿ.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio ಮೂಲ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕೆಳಗಿನ ಆದೇಶ ಚಲಾಯಿಸಿ. ಮಾದರಿ ಸುಮಾರು 6.8 GB. **MiniCPM Live** ಆರಿಸಿ ತೆರೆಯ ಬಗ್ಗೆ ಪಠ್ಯ ಉತ್ತರ ಪಡೆಯಿರಿ. ಮೌನದಲ್ಲೂ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಧ್ವನಿ ಮತ್ತು JPEG ಸ್ಥಳೀಯ ಸರ್ವರ್‌ಗೆ ಹೋಗುತ್ತವೆ. ಡೆಸ್ಕ್‌ಟಾಪ್ ಕೆಲಸಕ್ಕೆ ದೃಶ್ಯ ಮಾದರಿ ಮತ್ತು Whisper ಬಳಸಿ. **Stop** ಅಧಿವೇಶನ ಮುಗಿಸುತ್ತದೆ, `--memory-saver` ಇದ್ದರೆ ಮಾದರಿಯನ್ನು ಮೆಮೊರಿಯಿಂದ ತೆಗೆಯುತ್ತದೆ. <kbd>Ctrl</kbd> + <kbd>C</kbd> ಮೂಲಕ ಸರ್ವರ್ ನಿಲ್ಲಿಸಿ.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## ಪ್ರತಿಕ್ರಿಯೆಯ ವೇಗ

ಆ್ಯಪ್ ಯಾವಾಗ ತೆರೆಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ, ಹಲವು ಮಾದರಿಗಳು ಒಂದೇ ಚೆಕ್‌ಬಾಕ್ಸ್ ಅನ್ನು ಏಕೆ ತಪ್ಪಿಸಿದವು, ನೇರ ಆಡಿಯೊ ಮತ್ತು ವೀಡಿಯೊ ಪರೀಕ್ಷೆಯಿಂದ ಏನು ತಿಳಿಯಿತು ಎಂಬುದನ್ನು ಬರೆದಿದ್ದೇನೆ. [ತಾಂತ್ರಿಕ ಲೇಖನ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ಕ್ರಿಯೆ ನಡೆಸುತ್ತಲೇ ನೋಡುತ್ತದೆ ಮತ್ತು ಕೇಳುತ್ತದೆ. ಪೂರ್ಣ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಧಿವೇಶನಕ್ಕೆ OpenAI ಯ ಸಾರ್ವಜನಿಕ API ಸಿಗಲಿಲ್ಲ. Gemini Live ಕೆಲಸ ಮಾಡುವಾಗ ನವೀಕರಣ ಪಡೆಯುತ್ತದೆ, ಆದರೆ ವೀಡಿಯೊ ಸೆಕೆಂಡಿಗೆ ಒಂದು ಚೌಕಟ್ಟು ಮಾತ್ರ. Opensky ಮೊದಲು ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶ ಹುಡುಕುತ್ತದೆ, ಅಗತ್ಯವಿದ್ದರೆ ತೆರೆಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ.

ಮಾತಿನ ಮಧ್ಯೆ ಕೃತಕ ತೆರೆಯನ್ನು ನೀಲಿಯಿಂದ ಕೆಂಪಿಗೆ ಬದಲಿಸಿದೆ. ಎಂಟು ಪ್ರಯತ್ನಗಳಲ್ಲೂ ಕೆಂಪು ಎಂದವು. Gemini 4 Live ಮತ್ತು Gemini 3.8 Live ಸಂಪರ್ಕ ಮಧ್ಯಕ 0.83 ಮತ್ತು 3.47 ಸೆಕೆಂಡು, ಮಾತು ಮುಗಿದ ನಂತರ ಮೊದಲ ಕ್ರಿಯೆ ವಿನಂತಿ 1.31 ಮತ್ತು 1.16 ಸೆಕೆಂಡು. ಕೃತಕ ಧ್ವನಿ ಮತ್ತು ನಿಜವಾದ API ಬಳಸಿದೆ. ಕ್ಲಿಕ್ ಮತ್ತು ಟೈಪಿಂಗ್‌ಗೆ ಮೊದಲೇ ಸಮಯ ನಿಲ್ಲಿಸಿದೆ.

48 GB M3 Max ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದ್ದ Whisper ಗೆ ಸ್ಕ್ರಾಲ್ ವಿನಂತಿ 369 ms, ಪುನರಾವರ್ತಿಸಿದಾಗ 309 ms ಬೇಕಾಯಿತು, ತೆರೆಚಿತ್ರ ತೆಗೆದಿಲ್ಲ. ಚಿತ್ರ ಮೆಮೊರಿಯಲ್ಲಿದ್ದಾಗಿನಿಂದ ಸ್ಥಳ ಪರಿಶೀಲನೆವರೆಗಿನ ಮಧ್ಯಕ ಮತ್ತು ಏಳು ಗುರಿಗಳಲ್ಲಿ ಸರಿಯಾದವುಗಳನ್ನು ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ. ತಪ್ಪಿದ ಪ್ರಯತ್ನಗಳನ್ನೂ ಎಣಿಸಲಾಗಿದೆ.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ಸಿದ್ಧವಾಗಿದ್ದ ಆರು ಪರೀಕ್ಷೆಯಲ್ಲೂ ಹೊಸ ಬಣ್ಣ ಹೇಳಿತು. ಪಠ್ಯ ಉತ್ತರದ ಮಧ್ಯಕ 1.31 ಸೆಕೆಂಡು. ಬೇರೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ **Memory Saver** ಅಳೆಯಲಾದ ಗರಿಷ್ಠ ಮೆಮೊರಿಯನ್ನು 11.47 ರಿಂದ 9.89 GiB ಗೆ ಇಳಿಸಿತು.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ವೆಚ್ಚ

Opensky ಉಚಿತ. ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶ ಮತ್ತು ಸ್ಥಳೀಯ ಮಾದರಿಗಳಿಗೆ API ಶುಲ್ಕವಿಲ್ಲ. ChatGPT Codex ಕೋಟಾ ಬಳಸುತ್ತದೆ. USD ಅಂದಾಜು ಗಂಟೆಗೆ 6 ಸೆಕೆಂಡಿನ 30 ಆದೇಶ, ಪ್ರತಿಯೊಂದಕ್ಕೆ ಒಂದು ಕ್ರಿಯೆ ಮತ್ತು ಮುಂದಿನ ಉತ್ತರ, ಪ್ರತಿ ಮೂರು ಆದೇಶದ ನಂತರ ಹೊಸ ಅಧಿವೇಶನ ಎಂದು ಹಿಡಿದಿದೆ. Gemini Live ಎರಡರಲ್ಲೂ ಸಮಾನ ಆದೇಶ ಸಂಖ್ಯೆ, ಹಂಚಿಕೆ ಸಮಯ ಬೇರೆ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶಗಳು

ತೆರೆ ಅಥವಾ ಮೈಕ್ ಹಂಚಿಕೆ ಇದ್ದರೆ ಮೊದಲು **Stop** ಒತ್ತಿ. `open calculator`, `open files`, `open browser` ಲಭ್ಯವಿರುವ ಆ್ಯಪ್ ತೆರೆಯುತ್ತವೆ. `scroll down`, `scroll up 400`, `scroll down a little` ಸೂಚಕದ ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡುತ್ತವೆ.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ಪ್ರಯತ್ನಿಸಿ. `click` ಅನ್ನು <kbd>Enter</kbd> ಮೂಲಕ ಕಳಿಸಿ. `type Hello` ಸಕ್ರಿಯ ಆ್ಯಪ್‌ನಲ್ಲಿ ಬರೆಯುತ್ತದೆ. `press primary+a` Mac ನಲ್ಲಿ Command+A, Windows ಮತ್ತು Linux ನಲ್ಲಿ Ctrl+A ಕಳಿಸುತ್ತದೆ. `label Look here` ತಾತ್ಕಾಲಿಕ ಲೇಬಲ್ ಕೊಡುತ್ತದೆ.

`screenshot` ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಅನ್ನು ತೆರೆಚಿತ್ರದಿಂದ ಬದಲಾಯಿಸುತ್ತದೆ. `record 3` Movies ಅಥವಾ Videos ನಲ್ಲಿ ಧ್ವನಿಯಿಲ್ಲದ WebM ಉಳಿಸುತ್ತದೆ, 1–15 ಸೆಕೆಂಡು ಆರಿಸಿ. Apple Silicon Mac ನಲ್ಲಿ ಪಟ್ಟಿ ತೆರೆದಿರುವಾಗ 20 ಬಾರಿ `label` ಪ್ರಯೋಗದಲ್ಲಿ ತೆರೆ ರಿಫ್ರೆಶ್ ಮುಂಚೆ ಮಧ್ಯಕ 7.7 ms, 95ನೇ ಪರ್ಸೆಂಟೈಲ್ 10.1 ms ಆಗಿತ್ತು.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## ಸಮಸ್ಯೆ ಪರಿಹಾರ

ಕ್ಲಿಕ್ ತಪ್ಪಿದರೆ ಖಾಲಿ ದಾಖಲೆ ತೆರೆದು ಸ್ಕೇಲ್ ಮತ್ತು ಫೋಕಸ್ ಪರೀಕ್ಷಿಸಿ. Hyprland ಗೆ XWayland, `grim`, `wtype`, `wlrctl` ಬೇಕು. ಇತರ Wayland ಪರಿಸರಗಳನ್ನು ಇನ್ನೂ ನಿಯಂತ್ರಿಸಲಾಗದು. Linux ಟ್ರೇಗೆ ಸ್ಥಿತಿ ಸೂಚನಾ ಸೇವೆ, ಕೀ ಉಳಿಸಲು Secret Service ಅಥವಾ KWallet ಬೇಕು. ಮಾದರಿ ಪಟ್ಟಿ ಖಾಲಿಯಾದರೆ ಸರ್ವರ್ ಆರಂಭಿಸಿ **Refresh** ಒತ್ತಿ. **Text only** ಕಂಡರೆ Whisper ಪರಿಶೀಲಿಸಿ. Omarchy ನಲ್ಲಿ ಮೊದಲು ನಿಲ್ಲಿಸುವ ಶಾರ್ಟ್‌ಕಟ್ ಪರೀಕ್ಷಿಸಿ, ಸಾಮಾನ್ಯ ಬಳಕೆದಾರನಾಗಿ ಚಲಾಯಿಸಿ.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ಮೂಲ ಕೋಡ್‌ನಿಂದ ನಿರ್ಮಿಸಿ

Node.js 24 ಮತ್ತು npm ಬಳಸಿ. Linux ನಲ್ಲಿ ಮೊದಲು [ಡೆಸ್ಕ್‌ಟಾಪ್ ಉಪಕರಣ](../linux.md) ಸ್ಥಾಪಿಸಿ.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ಸ್ವರೂಪ ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪರೀಕ್ಷೆ, `npm run smoke` ಕೃತಕ ತೆರೆಯ ಪ್ರತ್ಯೇಕ ಗ್ರಾಫಿಕಲ್ ಪರೀಕ್ಷೆ, `npm run pack` ಸ್ಥಾಪಕವಿಲ್ಲದ ಆ್ಯಪ್, `npm run dist` ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಮಾಡುತ್ತವೆ. `npm run test:local -- ollama` ಸ್ಥಳೀಯ ಮಾದರಿ ಪರೀಕ್ಷಿಸುತ್ತದೆ. `npm run test:gemini` ನಿಜವಾದ API ಬಳಸುತ್ತದೆ, ಶುಲ್ಕ ಬರಬಹುದು.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ಸ್ವತಂತ್ರ ಯೋಜನೆ. [MIT ಪರವಾನಗಿ](../../LICENSE) ಅಡಿಯಲ್ಲಿ ಬಳಸಲು, ಬದಲಾಯಿಸಲು, ಫೋರ್ಕ್ ಮಾಡಲು ಅವಕಾಶವಿದೆ. Opensky ಖಾತೆ ಅಥವಾ ಖಾಸಗಿ ಸರ್ವರ್ ಬೇಡ. ಹೊರಗಿನ ಸೇವೆ ಮತ್ತು ಮಾದರಿಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ನಿಯಮಗಳಿವೆ. [ಪರೀಕ್ಷಾ ಕೊಡುಗೆಗಳು](../../demo/README.md#credits).

© 2026 Saad Kamal
