[← ਭਾਸ਼ਾਵਾਂ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · ਪੰਜਾਬੀ

[ਡਾਊਨਲੋਡ](#download) · [ਛੇਤੀ ਸ਼ੁਰੂ ਕਰੋ](#quick-start) · [ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ](#connections) · [ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾਓ](#local) · [ਜਵਾਬ ਦੀ ਰਫ਼ਤਾਰ](#latency) · [ਖ਼ਰਚਾ](#costs) · [ਸਰੋਤ ਕੋਡ ਤੋਂ ਬਣਾਓ](#build-from-source)

Opensky ਇੱਕ ਪ੍ਰਯੋਗਾਤਮਕ ਖੁੱਲ੍ਹੇ ਸਰੋਤ ਵਾਲੀ ਐਪ ਹੈ। ਇਸ ਨਾਲ macOS, Windows ਤੇ Linux ਉੱਤੇ ਡੈਸਕਟਾਪ ਬੋਲ ਕੇ ਜਾਂ ਲਿਖ ਕੇ ਚਲਾਓ। ਵੀਡੀਓ ਕਾਲ ਵਿੱਚ “ਮਾਈਕ ਬੰਦ ਕਰਨ ਵਾਲਾ ਬਟਨ ਦਿਖਾਓ” ਕਹੋ ਜਾਂ ਗੈਲਰੀ ਵਿੱਚ “ਮੁੰਦਰੀਆਂ ਵਾਲੀ ਤਸਵੀਰ ਡਾਊਨਲੋਡ ਕਰੋ” ਕਹੋ। ਇਹ ਐਪਾਂ ਖੋਲ੍ਹਦੀ ਹੈ, ਕਲਿੱਕ ਕਰਦੀ ਹੈ, ਲਿਖਦੀ ਹੈ ਅਤੇ ਕਈ ਵਿੰਡੋ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹੈ। [OpenAI Skydive](https://openai.com/index/meet-skydive/) ਦੇ ਡੈਮੋ ਦੀ ਰਫ਼ਤਾਰ ਦੇਖ ਕੇ ਮੈਂ ਪਰਖਿਆ ਕਿ ਜਨਤਕ API ਨਾਲ ਉਡੀਕ ਕਿੰਨੀ ਘਟ ਸਕਦੀ ਹੈ। Codex ਵਿੱਚ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ਨਾਲ ਐਪ, ਟੈਸਟ ਅਤੇ ਤਿੰਨਾਂ ਪਲੇਟਫਾਰਮਾਂ ਦੇ ਪੈਕੇਜ ਬਣਾਏ। ਚਲਾਉਣ ਵੇਲੇ ਮਾਡਲ ਤੁਸੀਂ ਚੁਣਦੇ ਹੋ।

<a id="download"></a>

## ਡਾਊਨਲੋਡ

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** ਜਾਂ ਟਰੇ ਤੋਂ ਅੱਪਡੇਟ ਵੇਖੋ। ਚਾਹੋ ਤਾਂ **Check GitHub daily for updates** ਚਾਲੂ ਕਰੋ। Mac ਅਤੇ Linux AppImage ਵਿੱਚ ਐਪ ਅੰਦਰੋਂ ਅੱਪਡੇਟ ਲੱਗਦੇ ਹਨ। `tar.gz` ਨੂੰ ਹੱਥੀਂ ਅੱਪਡੇਟ ਕਰੋ।

| OS | ਡਾਊਨਲੋਡ | ਇੰਸਟਾਲ ਕਰੋ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG ਖੋਲ੍ਹ ਕੇ Opensky ਨੂੰ **Applications** ਫੋਲਡਰ ਵਿੱਚ ਖਿੱਚੋ। |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ਇੰਸਟਾਲਰ ਚਲਾਓ। ZIP ਹੋਵੇ ਤਾਂ ਪੂਰਾ ਫੋਲਡਰ ਕੱਢ ਕੇ `Opensky.exe` ਚਲਾਓ। |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage ਲਈ `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [ਡੈਸਕਟਾਪ ਟੂਲ](../linux.md) ਇੰਸਟਾਲ ਕਰੋ, ਆਰਕਾਈਵ ਕੱਢੋ ਅਤੇ `./opensky` ਚਲਾਓ। |

Mac ਅਤੇ Windows ਦੇ ਡਾਊਨਲੋਡ ਡਿਜ਼ਿਟਲ ਤੌਰ ਉੱਤੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਹੋਏ ਹਨ। Apple ਨੇ Mac ਐਪ ਅਤੇ ਡਿਸਕ ਇਮੇਜ ਨੂੰ ਨੋਟਰੀ ਪ੍ਰਮਾਣਿਤ ਕੀਤਾ ਹੈ। Omarchy / Hyprland ਦਾ ਸਮਰਥਨ ਪ੍ਰਯੋਗਾਤਮਕ ਹੈ ਅਤੇ ਇੱਕ ਸਰਗਰਮ ਡਿਸਪਲੇਅ ਚਾਹੀਦੀ ਹੈ। X11 ਵਿੱਚ `xdotool` ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।

## ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ

ਮੈਂ Opensky ਨੂੰ JB Hi-Fi ਉੱਤੇ ਗੁਲਾਬੀ Instax Mini 13 ਲੱਭਣ, ਸਮੀਖਿਆਵਾਂ ਖੋਲ੍ਹਣ ਅਤੇ ਕੈਮਰਾ ਕਾਰਟ ਵਿੱਚ ਪਾਉਣ ਲਈ ਕਿਹਾ। ਕੰਮ ਖ਼ਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਰੁਕਿਆ। ਕੈਪਸ਼ਨ ਵਾਲਾ ਵੀਡੀਓ 33 ਸਕਿੰਟ ਦਾ ਹੈ। Linux ਉੱਤੇ ChatGPT ਅਤੇ GPT-6.3 Astra **Fast** ਨਾਲ ਕੰਮ ਨੂੰ 73 ਸਕਿੰਟ ਲੱਗੇ। ਮੈਂ ਵੀਡੀਓ ਵਿੱਚ ਉਡੀਕ ਘਟਾਈ ਅਤੇ ਬਣਾਵਟੀ ਆਵਾਜ਼ ਤੇ ਸੰਗੀਤ ਜੋੜਿਆ। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![ਡੈਸਕਟਾਪ ਡੈਮੋ · 3 ਮਿੰਟ 40 ਸਕਿੰਟ · 2048 → LibreOffice → Excalidraw → ਵਾਲਪੇਪਰ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[ਡੈਸਕਟਾਪ ਡੈਮੋ · 3 ਮਿੰਟ 40 ਸਕਿੰਟ · 2048 → LibreOffice → Excalidraw → ਵਾਲਪੇਪਰ](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## ਛੇਤੀ ਸ਼ੁਰੂ ਕਰੋ

ਖਾਤੇ ਤੋਂ ਬਿਨਾਂ ਅਜ਼ਮਾਉਣ ਲਈ **Skip for now** ਚੁਣੋ, `label ਸਤ ਸ੍ਰੀ ਅਕਾਲ` ਲਿਖੋ ਅਤੇ <kbd>Enter</kbd> ਦਬਾਓ। ਸਕ੍ਰੀਨ ਉੱਤੇ ਲੇਬਲ ਥੋੜ੍ਹੀ ਦੇਰ ਦਿਖੇਗਾ।

1. ਬੋਲ ਕੇ ਜਾਂ ਸਕ੍ਰੀਨ ਬਾਰੇ ਪੁੱਛਣ ਲਈ **Connection** ਖੋਲ੍ਹੋ। Google AI Studio ਦੀ ਕੁੰਜੀ ਹੋਵੇ ਤਾਂ **Gemini 4 Live** ਪਹਿਲੀ ਚੋਣ ਹੈ। ਐਪ ਸੈੱਟ ਕੀਤੀ ਸੇਵਾ ਜਾਂ Codex ਵਿੱਚ ChatGPT ਦਾ ਲੌਗਇਨ ਵੀ ਲੱਭਦੀ ਹੈ। ਆਵਾਜ਼ ਲਈ **Voice** ਜਾਂ **Live audio + video** ਵਾਲਾ ਮਾਡਲ ਚੁਣੋ।
2. **Continue → Check all permissions** ਚੁਣੋ। Mac ਉੱਤੇ **Accessibility** ਅਤੇ **Screen Recording** ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ, ਕਿਹਾ ਜਾਵੇ ਤਾਂ ਐਪ ਫੇਰ ਖੋਲ੍ਹੋ। Windows ਵਿੱਚ ਪ੍ਰਬੰਧਕ ਅਧਿਕਾਰਾਂ ਨਾਲ ਚੱਲ ਰਹੀਆਂ ਵਿੰਡੋ ਕੰਟਰੋਲ ਨਹੀਂ ਹੁੰਦੀਆਂ। Linux ਵਿੱਚ ਡੈਸਕਟਾਪ ਟੂਲ ਜਾਂਚੇ ਜਾਂਦੇ ਹਨ। ਆਵਾਜ਼ ਲਈ **Microphone** ਮਨਜ਼ੂਰ ਕਰੋ।
3. **Start listening** ਜਾਂ **Use text only** ਚੁਣੋ। ਲਿਖਤ ਵਾਲੇ ਮਾਡਲ ਲਈ **Save changes** ਦਬਾਓ। ਇਨਪੁਟ ਹੇਠਾਂ ਮਾਡਲ ਦਿਖਦਾ ਹੈ, ਜੋ **Settings → Connection** ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। <kbd>Ctrl</kbd> + <kbd>Space</kbd> ਦਬਾਓ ਜਾਂ ਟਰੇ ਵਿੱਚ **Show Opensky** ਚੁਣੋ। ਕੰਮ ਵੇਲੇ ਬਾਰ ਪਾਸੇ ਹੋ ਜਾਂਦਾ ਹੈ। ਸ਼ਾਰਟਕੱਟ ਪਹਿਲਾਂ ਵਰਤਿਆ ਹੋਇਆ ਹੋਵੇ ਤਾਂ **Preferences** ਵੇਖੋ।

Mac ਉੱਤੇ **Settings → Permissions → Microphone → Allow** ਚੁਣੋ। ਇਜਾਜ਼ਤ ਪਹਿਲਾਂ ਰੱਦ ਕੀਤੀ ਹੋਵੇ ਤਾਂ macOS ਦੇ **Privacy & Security → Microphone** ਵਿੱਚ Opensky ਨੂੰ ਮਨਜ਼ੂਰੀ ਦਿਓ। ਐਪ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ ਕਰਕੇ ਫੇਰ ਖੋਲ੍ਹੋ।

> [!IMPORTANT]
> ਬਾਰ ਜਾਂ ਟਰੇ ਵਿੱਚ **Stop** ਸੈਸ਼ਨ ਮੁਕਾਉਂਦਾ ਹੈ। ਗਲੋਬਲ ਸ਼ਾਰਟਕੱਟ ਚੱਲਦਾ ਹੋਵੇ ਤਾਂ <kbd>Esc</kbd> ਕੰਮ ਰੋਕਦਾ ਹੈ, ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ ਫੇਰ ਦਬਾਉਣ ਨਾਲ ਬਾਰ ਲੁਕਦਾ ਹੈ। Hyprland ਵਿੱਚ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ਨਾਲ `opensky --stop` ਜੋੜ ਸਕਦੇ ਹੋ। **Gemini Live ਅਤੇ MiniCPM Live ਚੁੱਪ ਵੇਲੇ ਵੀ ਮਾਈਕ ਅਤੇ ਮੁੱਖ ਸਕ੍ਰੀਨ ਸਾਂਝੀ ਕਰਦੇ ਹਨ।** MiniCPM ਇਸੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਕੰਮ ਕਰਦਾ ਹੈ। **Listen automatically on launch** ਚਾਲੂ ਹੋਵੇ ਤਾਂ ਐਪ ਖੁੱਲ੍ਹਦੇ ਹੀ ਸਾਂਝਾ ਕਰਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਨਿੱਜੀ ਵਿੰਡੋ ਬੰਦ ਰੱਖੋ ਅਤੇ ਕੰਮ ਦੇਖੋ। **Stop** ਪਹਿਲਾਂ ਹੋ ਚੁੱਕੀ ਕਾਰਵਾਈ ਵਾਪਸ ਨਹੀਂ ਲੈਂਦਾ।

[Opensky · Security](../../SECURITY.md)

### ਪੰਜਾਬੀ ਵਰਤੋ

**Settings → Connection → Language** ਖੋਲ੍ਹੋ। ਭਾਸ਼ਾਵਾਂ ਬਦਲਣ ਲਈ **Automatic** ਰੱਖੋ ਜਾਂ ਛੋਟੀਆਂ ਬੋਲੀਆਂ ਕਮਾਂਡਾਂ ਤੇ ਜਵਾਬਾਂ ਲਈ ਪੰਜਾਬੀ ਚੁਣੋ। `ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ` · `ਉੱਪਰ ਸਕ੍ਰੋਲ ਕਰੋ` · `ਕੈਲਕੁਲੇਟਰ ਖੋਲ੍ਹੋ` · `ਬ੍ਰਾਊਜ਼ਰ ਖੋਲ੍ਹੋ` ਲਿਖ ਕੇ ਸਥਾਨਕ ਚਲਾਓ। ਆਵਾਜ਼ ਅਤੇ ਔਖੀਆਂ ਬੇਨਤੀਆਂ ਮਾਡਲ ਉੱਤੇ ਨਿਰਭਰ ਹਨ।

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ਸਕ੍ਰੀਨਸ਼ਾਟ

ਇਹ macOS ਦੇ ਨਮੂਨਾ ਡਾਟੇ ਵਾਲੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਹਨ। ਇਜਾਜ਼ਤਾਂ ਦੀ ਜਾਂਚ ਸਿਸਟਮ ਮੁਤਾਬਕ ਬਦਲਦੀ ਹੈ। **Preferences** ਵਿੱਚ ਸ਼ਾਰਟਕੱਟ, ਮਾਊਸ ਦੀ ਗਤੀ ਅਤੇ ਆਪਣੀਆਂ ਹਦਾਇਤਾਂ ਸੈੱਟ ਕਰੋ।

| ਛੇਤੀ ਸ਼ੁਰੂ ਕਰੋ | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ

| **Settings → Connection** | ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex ਵਿੱਚ ChatGPT ਨਾਲ ਦਾਖ਼ਲ ਹੋਵੋ। ਬੋਲਣ ਤੋਂ ਬਾਅਦ ਆਡੀਓ ਕਲਿੱਪ ਅਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਜਾਂਦੇ ਹਨ। ਆਵਾਜ਼ ਲਈ **Voice** ਮਾਡਲ ਚੁਣੋ। | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ਆਡੀਓ ਅਤੇ ਸਕ੍ਰੀਨ ਲਗਾਤਾਰ ਭੇਜਦਾ ਹੈ। ਡਿਫਾਲਟ `gemini-4-live` ਹੈ। ਲਿਖਤ ਮੋਡ ਵਿੱਚ ਲੋੜ ਪੈਣ ਉੱਤੇ ਤਸਵੀਰ ਜਾਂਦੀ ਹੈ। | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ਡਿਫਾਲਟ `gpt-realtime-2.1` ਹੈ। ਛੋਟੀਆਂ ਕਮਾਂਡਾਂ ਲਈ mini ਅਜ਼ਮਾਓ। ਬੋਲਣਾ ਸ਼ੁਰੂ ਕਰਨ ਵੇਲੇ ਅਤੇ ਰੁਕਣ ਤੱਕ ਸਕ੍ਰੀਨ ਬਦਲੀ ਹੋਵੇ ਤਾਂ ਫੇਰ ਤਸਵੀਰ ਭੇਜਦਾ ਹੈ। ChatGPT ਤੋਂ ਵੱਖਰਾ ਬਿੱਲ ਹੈ। | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | ਲਿਖਤੀ ਬੇਨਤੀ ਤੇ ਲੋੜੀਂਦਾ ਸਕ੍ਰੀਨਸ਼ਾਟ ਭੇਜਦਾ ਹੈ। ਡਿਫਾਲਟ `google/gemini-4-neon-fast` ਦੀ ਦਰ ਵੱਧ ਹੈ। ਤਸਵੀਰ ਅਤੇ ਟੂਲ ਕਾਲ ਵਾਲਾ ਮਾਡਲ ਚੁਣੋ ਜਾਂ `provider/model` ਦਿਓ। Whisper ਆਵਾਜ਼ ਦੀ ਲਿਖਤ ਕੰਪਿਊਟਰ ਉੱਤੇ ਬਣਾਉਂਦਾ ਹੈ। Vercel ਅਤੇ ਮਾਡਲ ਪ੍ਰਦਾਤੇ ਨੂੰ ਲਿਖਤ ਅਤੇ ਤਸਵੀਰ ਮਿਲਦੀਆਂ ਹਨ। | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | ਮਿਲੇ ਤਾਂ ਡਿਫਾਲਟ `google/gemini-4-neon` ਹੈ। ਤਸਵੀਰ ਅਤੇ ਟੂਲ ਵਾਲਾ ਮਾਡਲ ਚੁਣੋ। ਆਵਾਜ਼ ਲਈ **Voice** ਵੇਖੋ। | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT ਲਈ **Sign in** ਜਾਂ `codex login` ਕਰੋ। Opensky Codex ਨੂੰ ਤਿਆਰ ਰੱਖਦੀ ਹੈ। ਸਮਰਥਿਤ ਮਾਡਲਾਂ ਵਿੱਚ **Fast** ਅਤੇ **Ultrafast** ਕਮਾਂਡ ਮੁੱਕਣ ਦੀ ਚੁੱਪ 360 ਤੋਂ 260 ms ਕਰ ਦਿੰਦੇ ਹਨ ਅਤੇ ਵੱਧ ਕੋਟਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਵਾਕ ਵਿੱਚ ਰੁਕਦੇ ਹੋ ਤਾਂ **Use Codex settings** ਚੁਣੋ। ਬੇਨਤੀ ਫੇਲ ਹੋਵੇ ਤਾਂ API ਬਿੱਲ ਨਹੀਂ ਲੱਗਦਾ। ਸੈਟਿੰਗ ਵਿੱਚ ਕੁੰਜੀ ਪਾਓ ਜਾਂ ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` ਜਾਂ `OPENAI_API_KEY` ਲਗਾਓ। OpenRouter ਦੇ ਦੋਵੇਂ ਕਨੈਕਸ਼ਨਾਂ ਦੀ ਇੱਕ ਕੁੰਜੀ ਹੈ। ਪ੍ਰਦਾਤਾ ਬਦਲਣ ਨਾਲ ਆਪਣੇ ਆਪ ਸੁਣਨਾ ਬੰਦ ਹੁੰਦਾ ਹੈ।

<a id="local"></a>

## ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾਓ

- **Ollama.** Ollama ਚਾਲੂ ਕਰੋ ਅਤੇ `ollama pull qwen3-vl:2b-instruct` ਚਲਾ ਕੇ **Settings → Connection** ਵਿੱਚ ਮਾਡਲ ਚੁਣੋ। ਡਿਫਾਲਟ ਪਤਾ `127.0.0.1:11434` ਹੈ। ਆਫ਼ਲਾਈਨ ਵਰਤਣ ਲਈ Ollama ਦੀਆਂ ਕਲਾਊਡ ਸਹੂਲਤਾਂ ਬੰਦ ਕਰੋ।
- **MonstarX Studio.** Mac ਜਾਂ Windows ਦੇ Studio ਵਿੱਚ ਤਸਵੀਰ ਲੈਣ ਵਾਲਾ ਮਾਡਲ ਲੋਡ ਕਰੋ। ਨੈੱਟਵਰਕ ਸਾਂਝਾ ਕਰਨਾ ਬੰਦ ਕਰੋ ਤੇ ਪੋਰਟ `8080` ਉੱਤੇ ਸਥਾਨਕ API ਰੱਖੋ। Opensky ਵਿੱਚ **MonstarX Studio** ਚੁਣ ਕੇ **Refresh** ਕਰੋ ਅਤੇ ਸੰਭਾਲੋ। Studio 0.6.0 ਵਿੱਚ ਤਸਵੀਰਾਂ ਲਈ **Memory Saver** ਬੰਦ ਕਰੋ।
- **Whisper.** ਹੇਠਾਂ ਵਾਲੀਆਂ ਕਮਾਂਡਾਂ ਨੂੰ Node.js 22.18+ ਜਾਂ 24, CMake, C++ ਟੂਲ, curl ਤੇ tar ਚਾਹੀਦੇ ਹਨ। ਬਹੁਭਾਸ਼ੀ `base` 148 MB ਹੈ, ਸੈੱਟਅੱਪ ਵਿੱਚ `--small` ਨਾਲ 488 MB ਮਾਡਲ ਆਉਂਦਾ ਹੈ। ਸਰਵਰ ਚਾਲੂ ਕਰਕੇ **Refresh** ਦਬਾਓ ਅਤੇ **Whisper ready** ਵੇਖੋ। ਪਛਾਣੀ ਲਿਖਤ ਅੰਦਰੂਨੀ ਕਮਾਂਡ ਨਾਲ ਮੇਲ ਖਾਏ ਤਾਂ ਤਸਵੀਰ ਤੇ ਵਿਜ਼ਨ ਮਾਡਲ ਨਹੀਂ ਵਰਤੇ ਜਾਂਦੇ। Whisper ਗ਼ਲਤ ਸੁਣ ਸਕਦਾ ਹੈ, **Stop** ਲਈ ਤਿਆਰ ਰਹੋ।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** ਹੇਠਾਂ ਦੀਆਂ ਕਮਾਂਡਾਂ Studio ਦੇ ਸਰੋਤ ਫੋਲਡਰ ਵਿੱਚ ਚਲਾਓ। ਮਾਡਲ ਲਗਭਗ 6.8 GB ਹੈ। **MiniCPM Live** ਚੁਣ ਕੇ ਸਕ੍ਰੀਨ ਬਾਰੇ ਲਿਖਤੀ ਜਵਾਬ ਲਵੋ। ਚੁੱਪ ਵਿੱਚ ਵੀ ਹਰ ਸਕਿੰਟ ਸਥਾਨਕ ਸਰਵਰ ਉੱਤੇ ਆਡੀਓ ਅਤੇ JPEG ਜਾਂਦਾ ਹੈ। ਡੈਸਕਟਾਪ ਚਲਾਉਣ ਲਈ ਵਿਜ਼ਨ ਮਾਡਲ ਤੇ Whisper ਚੁਣੋ। **Stop** ਸੈਸ਼ਨ ਤੋੜਦਾ ਹੈ ਅਤੇ `--memory-saver` ਮਾਡਲ ਹਟਾਉਂਦਾ ਹੈ। ਸਰਵਰ <kbd>Ctrl</kbd> + <kbd>C</kbd> ਨਾਲ ਰੋਕੋ।

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## ਜਵਾਬ ਦੀ ਰਫ਼ਤਾਰ

ਮੈਂ ਲਿਖਿਆ ਹੈ ਕਿ ਐਪ ਸਕ੍ਰੀਨ ਦੀ ਤਸਵੀਰ ਕਦੋਂ ਲੈਂਦੀ ਹੈ, ਕਈ ਮਾਡਲਾਂ ਤੋਂ ਇੱਕੋ ਚੈੱਕਬਾਕਸ ਕਿਉਂ ਖੁੰਝਿਆ ਅਤੇ ਲਾਈਵ ਆਡੀਓ ਤੇ ਵੀਡੀਓ ਜਾਂਚਣ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਿਆ। [ਤਕਨੀਕੀ ਲੇਖ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ਕੰਮ ਵੇਲੇ ਵੀ ਦੇਖਦਾ ਤੇ ਸੁਣਦਾ ਹੈ। ਮੈਨੂੰ ਪੂਰੇ ਡੈਸਕਟਾਪ ਸੈਸ਼ਨ ਲਈ OpenAI ਦਾ ਜਨਤਕ API ਨਹੀਂ ਮਿਲਿਆ। Gemini Live ਕੰਮ ਦੌਰਾਨ ਅੱਪਡੇਟ ਲੈਂਦਾ ਹੈ ਪਰ ਵੀਡੀਓ ਇੱਕ ਫਰੇਮ ਪ੍ਰਤੀ ਸਕਿੰਟ ਤੱਕ ਹੈ। Opensky ਪਹਿਲਾਂ ਅੰਦਰੂਨੀ ਕਮਾਂਡ ਲੱਭਦੀ ਹੈ ਤੇ ਲੋੜ ਪਏ ਤਾਂ ਸਕ੍ਰੀਨ ਲੈਂਦੀ ਹੈ।

ਟੈਸਟ ਵਿੱਚ ਬੋਲਣ ਦੇ ਵਿਚਕਾਰ ਨਕਲੀ ਸਕ੍ਰੀਨ ਨੀਲੀ ਤੋਂ ਲਾਲ ਕੀਤੀ। ਅੱਠ ਵਾਰ ਲਾਲ ਪਛਾਣਿਆ ਗਿਆ। Gemini 4 Live ਅਤੇ Gemini 3.8 Live ਦੇ ਕਨੈਕਸ਼ਨ ਦੇ ਮੱਧਮਾਨ 0.83 ਅਤੇ 3.47 ਸਕਿੰਟ ਸਨ। ਆਵਾਜ਼ ਮੁੱਕਣ ਤੋਂ ਕੰਮ ਦੀ ਪਹਿਲੀ ਬੇਨਤੀ ਤੱਕ 1.31 ਅਤੇ 1.16 ਸਕਿੰਟ ਸਨ। ਬਣਾਵਟੀ ਆਵਾਜ਼ ਤੇ ਅਸਲ API ਵਰਤੇ, ਕਲਿੱਕ ਜਾਂ ਟਾਈਪ ਤੋਂ ਪਹਿਲਾਂ ਸਮਾਂ ਰੋਕਿਆ।

48 GB M3 Max ਉੱਤੇ ਤਿਆਰ Whisper ਦੀ ਸਕ੍ਰੋਲ ਬੇਨਤੀ 369 ms ਅਤੇ ਦੁਬਾਰਾ 309 ms ਵਿੱਚ ਆਈ, ਤਸਵੀਰ ਨਹੀਂ ਲਈ। ਸਾਰਣੀ ਵਿੱਚ ਮੈਮਰੀ ਵਿੱਚ ਪਈ ਤਸਵੀਰ ਤੋਂ ਥਾਂ ਜਾਂਚਣ ਤੱਕ ਦਾ ਮੱਧਮ ਸਮਾਂ ਅਤੇ ਸੱਤ ਵਿੱਚੋਂ ਸਹੀ ਨਿਸ਼ਾਨ ਹਨ। ਖੁੰਝੇ ਨਿਸ਼ਾਨਾਂ ਦਾ ਸਮਾਂ ਵੀ ਹੈ।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ਨੇ ਤਿਆਰ ਮਾਡਲ ਨਾਲ ਛੇ ਟੈਸਟਾਂ ਵਿੱਚ ਨਵਾਂ ਰੰਗ ਪਛਾਣਿਆ। ਲਿਖਤੀ ਜਵਾਬ ਦਾ ਮੱਧਮਾਨ 1.31 ਸਕਿੰਟ ਸੀ। ਵੱਖਰੀ ਜਾਂਚ ਵਿੱਚ **Memory Saver** ਨਾਲ ਮਾਪੀ ਵੱਧ ਤੋਂ ਵੱਧ ਮੈਮਰੀ 11.47 ਤੋਂ 9.89 GiB ਹੋਈ।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ਖ਼ਰਚਾ

Opensky ਮੁਫ਼ਤ ਹੈ। ਅੰਦਰੂਨੀ ਕਮਾਂਡਾਂ ਤੇ ਸਥਾਨਕ ਮਾਡਲਾਂ ਦੀ API ਫੀਸ ਨਹੀਂ ਹੈ। ChatGPT Codex ਕੋਟਾ ਵਰਤਦਾ ਹੈ। ਅਮਰੀਕੀ ਡਾਲਰ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਪ੍ਰਤੀ ਘੰਟਾ 6 ਸਕਿੰਟ ਦੀਆਂ 30 ਕਮਾਂਡਾਂ, ਪ੍ਰਤੀ ਕਮਾਂਡ ਇੱਕ ਕੰਮ ਤੇ ਅਗਲਾ ਜਵਾਬ, ਅਤੇ ਹਰ ਤਿੰਨ ਕਮਾਂਡਾਂ ਬਾਅਦ ਨਵਾਂ ਸੈਸ਼ਨ ਮੰਨਿਆ ਹੈ। Gemini Live ਦੀਆਂ ਦੋਵਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਕਮਾਂਡਾਂ ਇੱਕੋ ਗਿਣਤੀ ਦੀਆਂ ਹਨ, ਸਾਂਝਾ ਕਰਨ ਦਾ ਸਮਾਂ ਵੱਖਰਾ ਹੈ।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ਅੰਦਰੂਨੀ ਕਮਾਂਡਾਂ

ਸਕ੍ਰੀਨ ਜਾਂ ਮਾਈਕ ਸਾਂਝਾ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ **Stop** ਕਰੋ। `open calculator`, `open files`, `open browser` ਉਪਲਬਧ ਐਪ ਖੋਲ੍ਹਦੇ ਹਨ। `scroll down`, `scroll up 400`, `scroll down a little` ਪੁਆਇੰਟਰ ਦੇ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰਦੇ ਹਨ।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ਵੀ ਵਰਤੋ। `click` ਨੂੰ <kbd>Enter</kbd> ਨਾਲ ਭੇਜੋ। `type Hello` ਚੱਲ ਰਹੀ ਐਪ ਵਿੱਚ ਲਿਖਦਾ ਹੈ। `press primary+a` Mac ਉੱਤੇ Command+A ਅਤੇ Windows ਜਾਂ Linux ਉੱਤੇ Ctrl+A ਭੇਜਦਾ ਹੈ। `label Look here` ਥੋੜ੍ਹੀ ਦੇਰ ਲੇਬਲ ਦਿਖਾਉਂਦਾ ਹੈ।

`screenshot` ਕਲਿੱਪਬੋਰਡ ਨੂੰ ਸਕ੍ਰੀਨ ਦੀ ਤਸਵੀਰ ਨਾਲ ਬਦਲਦਾ ਹੈ। `record 3` Movies ਜਾਂ Videos ਵਿੱਚ ਬਿਨਾਂ ਆਵਾਜ਼ WebM ਸੰਭਾਲਦਾ ਹੈ, 1–15 ਸਕਿੰਟ ਚੁਣੋ। Apple Silicon Mac ਉੱਤੇ ਬਾਰ ਖੁੱਲ੍ਹੇ ਹੋਣ ਸਮੇਂ 20 ਵਾਰ `label` ਟੈਸਟ ਵਿੱਚ ਸਕ੍ਰੀਨ ਰਿਫਰੈਸ਼ ਤੋਂ ਪਹਿਲਾਂ ਮੱਧਮਾਨ 7.7 ms ਅਤੇ 95ਵਾਂ ਪਰਸੈਂਟਾਇਲ 10.1 ms ਸੀ।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## ਸਮੱਸਿਆ ਹੱਲ ਕਰੋ

ਗ਼ਲਤ ਥਾਂ ਕਲਿੱਕ ਹੋਵੇ ਤਾਂ ਖ਼ਾਲੀ ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਸਕੇਲ ਅਤੇ ਫੋਕਸ ਪਰਖੋ। Hyprland ਨੂੰ XWayland, `grim`, `wtype`, `wlrctl` ਚਾਹੀਦੇ ਹਨ। ਹੋਰ Wayland ਡੈਸਕਟਾਪ ਹਾਲੇ ਕੰਟਰੋਲ ਨਹੀਂ ਹੁੰਦੇ। Linux ਟਰੇ ਲਈ ਸਟੇਟਸ ਸੇਵਾ, ਕੁੰਜੀ ਲਈ Secret Service ਜਾਂ KWallet ਚਾਹੀਦੀ ਹੈ। ਮਾਡਲ ਸੂਚੀ ਖ਼ਾਲੀ ਹੋਵੇ ਤਾਂ ਸਰਵਰ ਚਾਲੂ ਕਰਕੇ **Refresh** ਕਰੋ। **Text only** ਹੋਵੇ ਤਾਂ Whisper ਜਾਂਚੋ। Omarchy ਵਿੱਚ ਰੋਕਣ ਦਾ ਸ਼ਾਰਟਕੱਟ ਪਹਿਲਾਂ ਪਰਖੋ ਅਤੇ ਆਮ ਵਰਤੋਂਕਾਰ ਨਾਲ ਚਲਾਓ।

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ਸਰੋਤ ਕੋਡ ਤੋਂ ਬਣਾਓ

Node.js 24 ਅਤੇ npm ਵਰਤੋ। Linux ਉੱਤੇ ਪਹਿਲਾਂ [ਡੈਸਕਟਾਪ ਟੂਲ](../linux.md) ਇੰਸਟਾਲ ਕਰੋ।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ਫਾਰਮੈਟ ਤੇ ਆਫ਼ਲਾਈਨ ਟੈਸਟ, `npm run smoke` ਨਕਲੀ ਸਕ੍ਰੀਨ ਨਾਲ ਵੱਖਰਾ ਗ੍ਰਾਫਿਕਲ ਟੈਸਟ, `npm run pack` ਇੰਸਟਾਲਰ ਬਿਨਾਂ ਐਪ, ਅਤੇ `npm run dist` ਪੈਕੇਜ ਬਣਾਉਂਦੇ ਹਨ। `npm run test:local -- ollama` ਸਥਾਨਕ ਮਾਡਲ ਜਾਂਚਦਾ ਹੈ। `npm run test:gemini` ਅਸਲ API ਵਰਤਦਾ ਹੈ, ਫੀਸ ਲੱਗ ਸਕਦੀ ਹੈ।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ਇੱਕ ਸੁਤੰਤਰ ਪ੍ਰਾਜੈਕਟ ਹੈ। [MIT ਲਾਇਸੈਂਸ](../../LICENSE) ਮੁਤਾਬਕ ਵਰਤੋ, ਬਦਲੋ ਅਤੇ ਫੋਰਕ ਕਰੋ। Opensky ਖਾਤਾ ਜਾਂ ਨਿੱਜੀ ਸਰਵਰ ਦੀ ਲੋੜ ਨਹੀਂ। ਦੂਜੇ ਮਾਡਲਾਂ ਤੇ ਸੇਵਾਵਾਂ ਦੀਆਂ ਆਪਣੀਆਂ ਸ਼ਰਤਾਂ ਹਨ। [ਟੈਸਟਾਂ ਦਾ ਸਿਹਰਾ](../../demo/README.md#credits)।

© 2026 Saad Kamal
