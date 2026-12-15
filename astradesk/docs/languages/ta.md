[← மொழிகள்](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · தமிழ்

[பதிவிறக்கம்](#download) · [விரைவாகத் தொடங்குங்கள்](#quick-start) · [இணைப்பும் மாதிரியும்](#connections) · [உங்கள் கணினியிலேயே இயக்குதல்](#local) · [பதில் வேகம்](#latency) · [செலவு](#costs) · [மூலக் குறியீட்டிலிருந்து உருவாக்குதல்](#build-from-source)

Opensky என்பது macOS, Windows, Linux கணினிகளைப் பேச்சு அல்லது எழுத்து மூலம் இயக்க உதவும் சோதனைநிலைத் திறந்த மூலச் செயலி. காணொளி அழைப்பில் “ஒலியை நிறுத்தும் பொத்தானைக் காட்டு” என்றும், படத்தொகுப்பில் “வளையங்கள் உள்ள படத்தைப் பதிவிறக்கு” என்றும் சொல்லிப் பாருங்கள். இது செயலிகளைத் திறக்கும், கிளிக் செய்யும், தட்டச்சு செய்யும், பல சாளரங்களில் வேலை செய்யும். [OpenAI Skydive](https://openai.com/index/meet-skydive/) செயல்விளக்கத்தின் வேகம் பொதுவில் கிடைக்கும் API மூலம் காத்திருப்பைக் குறைக்க முடியுமா எனச் சோதிக்கத் தூண்டியது. Codex இல் [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) உதவியுடன் செயலி, சோதனைகள், மூன்று தளங்களுக்கான நிறுவிகளை உருவாக்கினேன். இயக்கும்போது மாதிரியை நீங்கள் தேர்வு செய்யலாம்.

<a id="download"></a>

## பதிவிறக்கம்

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** அல்லது கணினித் தட்டு மூலம் புதுப்பிப்பைச் சரிபார்க்கவும். வேண்டுமானால் **Check GitHub daily for updates** இயக்கவும். Mac மற்றும் Linux AppImage ஐச் செயலியிலேயே புதுப்பிக்கலாம். `tar.gz` ஐக் கைமுறையாகப் புதுப்பிக்கவும்.

| OS | பதிவிறக்கம் | நிறுவுதல் |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG கோப்பைத் திறந்து Opensky ஐ **Applications** கோப்புறைக்கு இழுக்கவும். |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | நிறுவியை இயக்கவும். ZIP என்றால் முழுக் கோப்புறையையும் பிரித்த பின் `Opensky.exe` இயக்கவும். |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage இயக்க `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [டெஸ்க்டாப் கருவிகளை](../linux.md) நிறுவி, கோப்புகளைப் பிரித்து `./opensky` இயக்கவும். |

Mac மற்றும் Windows கோப்புகள் மின்னணுக் கையொப்பம் பெற்றவை. Mac செயலியையும் வட்டு படிமத்தையும் Apple சான்றளித்துள்ளது. Omarchy / Hyprland ஆதரவு சோதனை நிலையில் உள்ளது. ஒரே ஒரு திரை இயங்க வேண்டும். X11 இல் `xdotool` பயன்படுகிறது.

## குரல் மூலம் பொருள் வாங்குதல்

JB Hi-Fi தளத்தில் இளஞ்சிவப்பு Instax Mini 13 கேமராவைத் தேடவும், மதிப்புரைகளைத் திறக்கவும், அதை வண்டியில் சேர்க்கவும் சொன்னேன். வாங்குவதற்கு முன் நின்றது. வசன வரிகள் உள்ள காணொளி 33 வினாடிகள். Linux இல் ChatGPT மற்றும் GPT-6.3 Astra **Fast** மூலம் நடந்த வேலை 73 வினாடிகள். காத்திருந்த பகுதிகளைக் குறைத்து, செயற்கைக் குரலும் இசையும் சேர்த்தேன். [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![குரல் மூலம் பொருள் வாங்குதல்](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![டெஸ்க்டாப் செயல்விளக்கம் · 3 நிமிடம் 40 வினாடிகள் · 2048 → LibreOffice → Excalidraw → பின்னணிப் படம்](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[டெஸ்க்டாப் செயல்விளக்கம் · 3 நிமிடம் 40 வினாடிகள் · 2048 → LibreOffice → Excalidraw → பின்னணிப் படம்](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## விரைவாகத் தொடங்குங்கள்

கணக்கு இல்லாமல் முயற்சிக்க **Skip for now** தேர்ந்தெடுத்து `label வணக்கம்` எனத் தட்டச்சிட்டு <kbd>Enter</kbd> அழுத்தவும். திரையில் சிறிது நேரம் ஒரு குறியீடு தோன்றும்.

1. பேச அல்லது திரையைப் பற்றிக் கேட்க **Connection** திறக்கவும். Google AI Studio விசை இருந்தால் முதலில் **Gemini 4 Live** கிடைக்கும். ஏற்கெனவே அமைத்த சேவை அல்லது Codex இல் ChatGPT உள்நுழைவையும் செயலி கண்டுபிடிக்கும். குரலுக்கு **Voice** அல்லது **Live audio + video** உள்ள மாதிரி வேண்டும்.
2. **Continue → Check all permissions** தேர்வு செய்யவும். Mac இல் **Accessibility**, **Screen Recording** அனுமதித்து, கேட்டால் செயலியை மீண்டும் திறக்கவும். Windows இல் நிர்வாகி அனுமதியுடன் இயங்கும் சாளரங்களைக் கட்டுப்படுத்த இயலாது. Linux இல் டெஸ்க்டாப் கருவிகள் சரிபார்க்கப்படும். குரலுக்கு **Microphone** அனுமதி கொடுக்கவும்.
3. **Start listening** அல்லது **Use text only** தேர்வு செய்யவும். எழுத்து மாதிரியில் **Save changes** அழுத்தவும். மாதிரி உள்ளீட்டுக் கட்டத்துக்குக் கீழே தெரியும், அதை **Settings → Connection** இல் மாற்றலாம். <kbd>Ctrl</kbd> + <kbd>Space</kbd> அழுத்தவும் அல்லது கணினித் தட்டில் **Show Opensky** தேர்வு செய்யவும். செயல்படும்போது பட்டை விலகும். குறுக்குவிசை வேறு செயலியில் இருந்தால் **Preferences** பார்க்கவும்.

Mac இல் **Settings → Permissions → Microphone → Allow** தேர்வு செய்யவும். முன்னர் அனுமதி மறுக்கப்பட்டிருந்தால் macOS இன் **Privacy & Security → Microphone** பகுதியில் Opensky ஐ அனுமதிக்கவும். பிறகு செயலியை முழுமையாக மூடித் திறக்கவும்.

> [!IMPORTANT]
> பட்டை அல்லது கணினித் தட்டில் **Stop** அமர்வை முடிக்கும். கணினி முழுவதும் குறுக்குவிசை இயங்கினால் <kbd>Esc</kbd> வேலை நிறுத்தும், ஒரு வினாடிக்குள் மீண்டும் அழுத்தினால் பட்டை மறையும். Hyprland இல் <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> உடன் `opensky --stop` இணைக்கலாம். **பேசாத நேரத்திலும் Gemini Live மற்றும் MiniCPM Live மைக்ரோஃபோனையும் முதன்மைத் திரையையும் பகிரும்.** MiniCPM இதே கணினியில் செயலாக்கும். **Listen automatically on launch** இருந்தால் செயலியைத் திறந்ததுமே பகிர்வு தொடங்கும். தனிப்பட்ட சாளரங்களை மூடி ஒவ்வொரு செயலையும் கவனிக்கவும். ஏற்கெனவே நடந்த செயலை **Stop** திரும்பப் பெறாது.

[Opensky · Security](../../SECURITY.md)

### தமிழில் பயன்படுத்துதல்

**Settings → Connection → Language** திறக்கவும். மொழி மாறினால் **Automatic** வைக்கவும் அல்லது சிறிய குரல் கட்டளைகளுக்கும் பதில்களுக்கும் தமிழ் தேர்வு செய்யவும். `கீழே உருட்டு` · `மேலே உருட்டு` · `கணிப்பானைத் திற` · `உலாவியைத் திற` தட்டச்சிட்டால் கணினியிலேயே நடக்கும். சிக்கலான கோரிக்கையும் குரலும் மாதிரியைப் பொறுத்தது.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## திரைப் படங்கள்

macOS படங்களில் மாதிரித் தரவு உள்ளது. அனுமதிச் சரிபார்ப்பு முறை தளத்திற்கு மாறும். குறுக்குவிசை, சுட்டியின் வேகம், தனிப்பட்ட அறிவுறுத்தல்களை **Preferences** இல் அமைக்கவும்.

| விரைவாகத் தொடங்குங்கள் | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## இணைப்பும் மாதிரியும்

| **Settings → Connection** | இணைப்பும் மாதிரியும் | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex இல் ChatGPT கணக்கில் நுழையவும். பேச்சு இடைநின்றதும் குரல் பகுதியும் திரைப் படமும் அனுப்பப்படும். குரலுக்கு **Voice** மாதிரி தேர்வு செய்யவும். | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ஒலியையும் திரை மாற்றங்களையும் தொடர்ந்து அனுப்பும். இயல்புநிலை `gemini-4-live`. எழுத்து மட்டும் என்றால் தேவைக்குப் படம் அனுப்பும். | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | இயல்புநிலை `gpt-realtime-2.1`. சிறிய கட்டளைகளுக்கு mini முயற்சிக்கவும். பேசத் தொடங்கும்போது படமும், நின்றதும் திரை மாறியிருந்தால் புதுப் படமும் அனுப்பும். கட்டணம் ChatGPT இலிருந்து தனி. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | உரை மற்றும் தேவைப்படும் திரைப் படத்தை அனுப்பும். இயல்புநிலை `google/gemini-4-neon-fast` அதிகக் கட்டணமுடையது. படத்தையும் கருவி அழைப்புகளையும் ஏற்கும் மாதிரி அல்லது `provider/model` பயன்படுத்தவும். Whisper கணினியிலேயே குரலை எழுத்தாக்கும்; அந்த உரையும் படமும் Vercel, மாதிரி வழங்குநருக்குச் செல்லும். | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | கிடைத்தால் இயல்புநிலை `google/gemini-4-neon`. படம் மற்றும் கருவி அழைப்புகளை ஆதரிக்கும் மாதிரியைத் தேர்வு செய்யவும். குரலுக்கு **Voice** பார்க்கவும். | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT க்கு **Sign in** அல்லது `codex login` பயன்படுத்தவும். Opensky Codex ஐத் தயாராக வைக்கும். ஆதரிக்கும் மாதிரிகளில் **Fast**, **Ultrafast** கட்டளை முடியும் இடைவெளியை 360 இலிருந்து 260 ms ஆகக் குறைக்கும், அதிக ஒதுக்கீடு தேவைப்படலாம். வாக்கியத்தின் நடுவில் நிறுத்தினால் **Use Codex settings** வைக்கவும். தோல்வியான கோரிக்கை API கட்டணத்திற்கு மாறாது. அமைப்பில் விசையை இடவும் அல்லது திறக்குமுன் `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY` அமைக்கவும். OpenRouter இரண்டு இணைப்புகளுக்கும் ஒரே விசை. சேவையை மாற்றும்போது தானாகக் கேட்பது நிற்கும்.

<a id="local"></a>

## உங்கள் கணினியிலேயே இயக்குதல்

- **Ollama.** Ollama தொடங்கி `ollama pull qwen3-vl:2b-instruct` இயக்கி, **Settings → Connection** இல் மாதிரியைத் தேர்வு செய்யவும். இயல்புநிலை முகவரி `127.0.0.1:11434`. இணைப்பில்லாமல் பயன்படுத்த Ollama கிளவுட் அம்சங்களை நிறுத்தவும்.
- **MonstarX Studio.** Mac அல்லது Windows இல் Studio வில் படம் ஏற்கும் மாதிரியை ஏற்றவும். பிணையப் பகிர்வை நிறுத்தி உள்ளூர் API யை `8080` இல் வைக்கவும். Opensky இல் **MonstarX Studio**, **Refresh** தேர்ந்தெடுத்து சேமிக்கவும். Studio 0.6.0 இல் படங்களைப் படிக்க **Memory Saver** நிறுத்தவும்.
- **Whisper.** கீழுள்ள கட்டளைகளுக்கு Node.js 22.18+ அல்லது 24, CMake, C++ கருவிகள், curl, tar தேவை. பன்மொழி `base` 148 MB. நிறுவும்போது `--small` சேர்த்தால் 488 MB மாதிரி வரும். சேவையகத்தை இயக்கி **Refresh** அழுத்தி **Whisper ready** பார்க்கவும். உரை உள்ளமைக்கப்பட்ட கட்டளையோடு பொருந்தினால் படமும் பார்வை மாதிரியும் தேவையில்லை. Whisper தவறாகக் கேட்கலாம், **Stop** அழுத்தத் தயாராக இருங்கள்.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio மூலக் கோப்புறையில் கீழுள்ள கட்டளைகளை இயக்கவும். மாதிரி சுமார் 6.8 GB. **MiniCPM Live** தேர்வு செய்து திரையைப் பற்றிக் கேட்டு எழுத்துப் பதில் பெறலாம். அமைதியிலும் ஒவ்வொரு வினாடிக்கும் ஒலியும் ஒரு JPEG உம் உள்ளூர் சேவையகத்திற்குச் செல்கிறது. டெஸ்க்டாப் இயக்க பார்வை மாதிரியுடன் Whisper பயன்படுத்தவும். **Stop** அமர்வை நிறுத்தும், `--memory-saver` பயன்படுத்தினால் மாதிரி நினைவகத்திலிருந்து விடுவிக்கப்படும். சேவையகத்தை <kbd>Ctrl</kbd> + <kbd>C</kbd> மூலம் நிறுத்தவும்.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## பதில் வேகம்

செயலி எப்போது திரையைப் படம் எடுக்கிறது, பல மாதிரிகள் ஏன் ஒரே தேர்வுப்பெட்டியைத் தவறவிட்டன, நேரலை ஒலி மற்றும் காணொளிச் சோதனையில் என்ன தெரிந்தது என்பவற்றை எழுதியுள்ளேன். [தொழில்நுட்பக் கட்டுரை](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive வேலை செய்யும் போதே பார்க்கும், கேட்கும். முழு டெஸ்க்டாப் அமர்வுக்கான பொதுவான OpenAI API எனக்குக் கிடைக்கவில்லை. Gemini Live செயல் நடக்கும்போதே புதுப்பிக்கும், ஆனால் காணொளி ஒரு வினாடிக்கு ஒரு சட்டகம். Opensky முதலில் உள்ளமைக்கப்பட்ட கட்டளைகளைப் பார்க்கிறது, தேவைக்கேற்ப திரையைப் படம் எடுக்கிறது.

பேச்சின் நடுவே போலித் திரையை நீலத்திலிருந்து சிவப்பாக மாற்றினேன். எட்டு முயற்சியிலும் சிவப்பு எனத் தெரிவித்தது. Gemini 4 Live, Gemini 3.8 Live இணைப்பு நடுநிலை 0.83, 3.47 வினாடிகள். பேச்சு முடிவிலிருந்து முதல் செயல் கோரிக்கை 1.31, 1.16 வினாடிகள். செயற்கைக் குரலும் உண்மை API யும் பயன்படுத்தப்பட்டன. கிளிக் அல்லது தட்டச்சு முன்பே அளவீடு முடிந்தது.

48 GB M3 Max இல் தயாராக இருந்த Whisper க்கு உருட்டுதல் கோரிக்கை 369 ms, மீண்டும் 309 ms ஆனது. திரைப் படம் எடுக்கவில்லை. அட்டவணை படத்தை நினைவகத்தில் வைத்தது முதல் இடத்தை உறுதிசெய்யும் வரை நடுநிலை நேரத்தையும் ஏழில் சரியான இடங்களையும் காட்டுகிறது. தவறிய முயற்சிகளும் கணக்கில் உள்ளன.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live தயார் நிலையில் ஆறு சோதனைகளிலும் புதிய நிறத்தைக் கண்டது. உரைப் பதிலின் நடுநிலை 1.31 வினாடி. தனிச் சோதனையில் **Memory Saver** அளந்த அதிகபட்ச நினைவகத்தை 11.47 இலிருந்து 9.89 GiB ஆகக் குறைத்தது.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## செலவு

Opensky இலவசம். உள்ளமைக்கப்பட்ட கட்டளைகள், உள்ளூர் மாதிரிகளுக்கு API கட்டணம் இல்லை. ChatGPT Codex ஒதுக்கீட்டைப் பயன்படுத்துகிறது. USD செலவு மதிப்பீடு ஒரு மணி நேரத்திற்கு 6 வினாடி வீதம் 30 கட்டளைகள், ஒவ்வொன்றுக்கும் ஒரு செயலும் தொடர் பதிலும், மூன்று கட்டளைக்கு ஒரு புதிய அமர்வு என்று கணக்கிடப்பட்டது. Gemini Live இரு கணக்கிலும் கட்டளைகள் ஒரே எண்ணிக்கை, பகிர்வு நேரம் வேறு.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## உள்ளமைக்கப்பட்ட கட்டளைகள்

ஒலி அல்லது திரை பகிர்ந்தால் முதலில் **Stop** அழுத்தவும். `open calculator`, `open files`, `open browser` கிடைக்கும் செயலிகளைத் திறக்கும். `scroll down`, `scroll up 400`, `scroll down a little` சுட்டியின் கீழ் உருட்டும்.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` முயலவும். `click` ஐ <kbd>Enter</kbd> மூலம் அனுப்பவும். `type Hello` செயலில் உள்ள செயலியில் எழுதும். `press primary+a` Mac இல் Command+A, Windows மற்றும் Linux இல் Ctrl+A அனுப்பும். `label Look here` தற்காலிக அடையாளத்தைக் காட்டும்.

`screenshot` கிளிப்போர்டை திரைப் படத்தால் மாற்றும். `record 3` Movies அல்லது Videos இல் ஒலியில்லா WebM சேமிக்கும், 1–15 வினாடி தேர்வு செய்யவும். Apple Silicon Mac இல் பட்டையைத் திறந்து 20 முறை `label` ஓட்டியதில் திரை புதுப்பிப்பதற்கு முன் நடுநிலை 7.7 ms, 95 ஆம் சதமானம் 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## சிக்கல் தீர்வு

கிளிக் இடம் தவறினால் வெற்று ஆவணத்தில் காட்சி அளவையும் செயல் சாளரத்தையும் பார்க்கவும். Hyprland க்கு XWayland, `grim`, `wtype`, `wlrctl` தேவை. பிற Wayland டெஸ்க்டாப்பைக் கட்டுப்படுத்த முடியாது. Linux தட்டுக்கு நிலை அறிவிப்புச் சேவையும் விசை சேமிக்க Secret Service அல்லது KWallet உம் தேவை. மாதிரிப் பட்டியல் வெறுமையாக இருந்தால் சேவையகத்தைத் தொடங்கி **Refresh** அழுத்தவும். **Text only** வந்தால் Whisper பார்க்கவும். Omarchy நிறுத்தும் குறுக்குவிசையைச் சோதித்து வழக்கமான பயனராக இயக்கவும்.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## மூலக் குறியீட்டிலிருந்து உருவாக்குதல்

Node.js 24 மற்றும் npm தேவை. Linux இல் முதலில் [டெஸ்க்டாப் கருவிகளை](../linux.md) நிறுவவும்.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` வடிவமும் இணையமில்லா சோதனைகளும், `npm run smoke` போலித் திரையுடன் தனிக் காட்சி சோதனை, `npm run pack` நிறுவியில்லாத செயலி, `npm run dist` நிறுவும் தொகுப்புகள். `npm run test:local -- ollama` உள்ளூர் மாதிரியைச் சோதிக்கும். `npm run test:gemini` உண்மை API பயன்படுத்தும், கட்டணம் வரலாம்.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky தனித்த திட்டம். [MIT உரிமத்தின்](../../LICENSE) கீழ் பயன்படுத்தலாம், மாற்றலாம், கிளை உருவாக்கலாம். Opensky கணக்கோ தனிச் சேவையகமோ தேவையில்லை. மூன்றாம் தரப்புச் சேவைகளுக்கும் மாதிரிகளுக்கும் தனி விதிகள் உண்டு. [சோதனைகளுக்குப் பங்களித்தவர்கள்](../../demo/README.md#credits).

© 2026 Saad Kamal
