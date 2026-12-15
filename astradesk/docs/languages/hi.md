[← भाषाएँ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · हिन्दी

[डाउनलोड](#download) · [पहली बार इस्तेमाल](#quick-start) · [कनेक्शन और मॉडल](#connections) · [अपने कंप्यूटर पर चलाएँ](#local) · [जवाब मिलने की गति](#latency) · [खर्च](#costs) · [सोर्स कोड से बनाएँ](#build-from-source)

Opensky एक प्रयोगात्मक ओपन सोर्स ऐप है। macOS, Windows और Linux के डेस्कटॉप को बोलकर या लिखकर चलाएँ। वीडियो कॉल में कहें “म्यूट करने वाला बटन दिखाओ” या गैलरी में “जिस तस्वीर में छल्ले हैं, उसे डाउनलोड करो।” ऐप प्रोग्राम खोलता है, माउस क्लिक और टाइप करता है और अलग-अलग विंडो में काम कर सकता है। [OpenAI Skydive](https://openai.com/index/meet-skydive/) के डेमो की गति देखकर मैंने परखा कि सार्वजनिक API से प्रतीक्षा कितनी घट सकती है। Codex में [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) की मदद से ऐप, टेस्ट और तीनों प्लेटफ़ॉर्म के पैकेज बनाए। ऐप चलाते समय मॉडल आप चुनते हैं।

<a id="download"></a>

## डाउनलोड

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** या ट्रे से अपडेट देखें। चाहें तो **Check GitHub daily for updates** चालू करें। Mac और Linux AppImage पर ऐप से इंस्टॉल करें। `tar.gz` को मैन्युअल रूप से अपडेट करें।

| OS | डाउनलोड | इंस्टॉल करें |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG खोलें और Opensky को **Applications** फ़ोल्डर में खींचें। |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | इंस्टॉलर चलाएँ। ZIP के लिए पूरा फ़ोल्डर निकालकर `Opensky.exe` चलाएँ। |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage के लिए `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [डेस्कटॉप टूल](../linux.md) इंस्टॉल करें। आर्काइव निकालकर `./opensky` चलाएँ। |

Mac और Windows डाउनलोड डिजिटल रूप से हस्ताक्षरित हैं। Apple ने Mac ऐप और डिस्क इमेज का नोटरीकरण किया है। Omarchy / Hyprland का समर्थन प्रयोगात्मक है और एक सक्रिय डिस्प्ले चाहिए। X11 में `xdotool` इस्तेमाल होता है।

## बोलकर खरीदारी

मैंने JB Hi-Fi पर गुलाबी Instax Mini 13 ढूँढने, उसकी समीक्षाएँ खोलने और कैमरा कार्ट में डालने को कहा। खरीदारी करने से पहले काम रुक गया। कैप्शन वाला डेमो 33 सेकंड का है। Linux पर ChatGPT और GPT-6.3 Astra **Fast** के साथ वास्तविक काम में 73 सेकंड लगे। वीडियो में मैंने इंतज़ार घटाया और कृत्रिम आवाज़ व संगीत जोड़ा। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलकर खरीदारी](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![डेस्कटॉप डेमो · 3 मिनट 40 सेकंड · 2048 → LibreOffice → Excalidraw → वॉलपेपर](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[डेस्कटॉप डेमो · 3 मिनट 40 सेकंड · 2048 → LibreOffice → Excalidraw → वॉलपेपर](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## पहली बार इस्तेमाल

बिना खाते के आज़माने के लिए **Skip for now** चुनें। `label नमस्ते` लिखकर <kbd>Enter</kbd> दबाएँ। स्क्रीन पर थोड़ी देर के लिए एक लेबल दिखेगा।

1. आवाज़ या स्क्रीन के बारे में सवालों के लिए **Connection** खोलें। Google AI Studio की कुंजी होने पर शुरुआत **Gemini 4 Live** से होती है। ऐप मौजूदा सेवा और Codex में ChatGPT का लॉगिन भी पहचानता है। आवाज़ के लिए **Voice** या **Live audio + video** वाला मॉडल चुनें।
2. **Continue → Check all permissions** चुनें। Mac पर **Accessibility** व **Screen Recording** की अनुमति दें और कहे जाने पर ऐप फिर खोलें। Windows में प्रशासक के अधिकारों वाली विंडो नियंत्रित नहीं होती। Linux में डेस्कटॉप टूल की जाँच होती है। बोलने के लिए **Microphone** की अनुमति दें।
3. **Start listening** या **Use text only** चुनें। टेक्स्ट मॉडल में **Save changes** चुनें। इनपुट के नीचे मॉडल दिखता है, जिसे **Settings → Connection** में बदल सकते हैं। बार खोलने के लिए <kbd>Ctrl</kbd> + <kbd>Space</kbd> या ट्रे में **Show Opensky** चुनें। काम के समय बार हट जाता है। शॉर्टकट टकराए तो **Preferences** देखें।

Mac पर **Settings → Permissions → Microphone → Allow** चुनें। पहले अनुमति अस्वीकार की हो तो macOS के **Privacy & Security → Microphone** में Opensky को अनुमति दें। फिर ऐप पूरी तरह बंद करके दोबारा चलाएँ।

> [!IMPORTANT]
> बार या ट्रे में **Stop** से सत्र समाप्त करें। वैश्विक शॉर्टकट चलने पर <kbd>Esc</kbd> से काम रोकें और एक सेकंड में फिर दबाकर बार छिपाएँ। Hyprland में `opensky --stop` को <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> से बाँध सकते हैं। **Gemini Live और MiniCPM Live चुप रहने पर भी माइक और मुख्य स्क्रीन साझा करते हैं।** MiniCPM इसी कंप्यूटर पर काम करता है। **Listen automatically on launch** चालू होने पर ऐप खोलते ही साझाकरण शुरू होता है। निजी विंडो बंद रखें और हर क्रिया देखें। पहले से हुए क्लिक या टाइप **Stop** से वापस नहीं होते।

[Opensky · Security](../../SECURITY.md)

### हिन्दी में इस्तेमाल

**Settings → Connection → Language** खोलें। भाषाएँ बदलते हों तो **Automatic** रखें या छोटे वॉइस कमांड और उत्तर के लिए हिन्दी चुनें। `नीचे स्क्रॉल करें` · `ऊपर स्क्रॉल करो` · `कैलकुलेटर खोलो` · `ब्राउज़र खोलो` लिखें, ऐप उन्हें स्थानीय रूप से चलाता है। जटिल अनुरोध और आवाज़ का समर्थन मॉडल पर निर्भर है।

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रीनशॉट

स्क्रीनशॉट macOS पर नमूना डेटा से लिए हैं। अनुमतियों की जाँच सिस्टम के अनुसार बदलती है। शॉर्टकट, माउस की गति और अपने निर्देश **Preferences** में सेट करें।

| पहली बार इस्तेमाल | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## कनेक्शन और मॉडल

| **Settings → Connection** | कनेक्शन और मॉडल | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex में ChatGPT से लॉगिन करें। बोलकर रुकने पर ऑडियो क्लिप और स्क्रीनशॉट भेजे जाते हैं। आवाज़ के लिए **Voice** चुनें। | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ऑडियो और स्क्रीन अपडेट स्ट्रीम करता है। डिफ़ॉल्ट `gemini-4-live` है। टेक्स्ट मोड में ज़रूरत पर तस्वीर भेजी जाती है। | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | डिफ़ॉल्ट `gpt-realtime-2.1` है। छोटे कमांड के लिए mini आज़माएँ। बोलने की शुरुआत में स्क्रीनशॉट जाता है और रुकने पर स्क्रीन बदली हो तो नया जाता है। बिल ChatGPT से अलग है। | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | ज़रूरत पर टेक्स्ट और स्क्रीनशॉट भेजता है। डिफ़ॉल्ट `google/gemini-4-neon-fast` की दर अधिक है। तस्वीर और टूल कॉल वाला मॉडल चुनें या `provider/model` दें। Whisper आवाज़ को इसी कंप्यूटर पर टेक्स्ट बनाता है। Vercel और मॉडल प्रदाता को टेक्स्ट व तस्वीरें मिलती हैं। | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | उपलब्ध होने पर डिफ़ॉल्ट `google/gemini-4-neon` है। तस्वीर और टूल कॉल वाला मॉडल चुनें। आवाज़ के लिए **Voice** देखें। | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT के लिए **Sign in** या `codex login` इस्तेमाल करें। Opensky Codex को तैयार रखता है। समर्थित मॉडल में **Fast** और **Ultrafast** बोलना खत्म मानने की अवधि 360 से 260 ms करते हैं और ज़्यादा कोटा ले सकते हैं। बीच में रुककर बोलने पर **Use Codex settings** चुनें। अनुरोध विफल होने पर API बिलिंग नहीं लगती। सेटिंग में कुंजी डालें या शुरू करने से पहले `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, या `OPENAI_API_KEY` सेट करें। दोनों OpenRouter विकल्प एक कुंजी लेते हैं। प्रदाता बदलने पर अपने-आप सुनना बंद होता है।

<a id="local"></a>

## अपने कंप्यूटर पर चलाएँ

- **Ollama.** Ollama शुरू करके `ollama pull qwen3-vl:2b-instruct` चलाएँ और **Settings → Connection** में मॉडल चुनें। डिफ़ॉल्ट पता `127.0.0.1:11434` है। ऑफ़लाइन इस्तेमाल से पहले Ollama की क्लाउड सुविधाएँ बंद करें।
- **MonstarX Studio.** Mac या Windows पर Studio में तस्वीर लेने वाला मॉडल लोड करें। नेटवर्क शेयरिंग बंद रखें और `8080` पोर्ट का स्थानीय API रखें। Opensky में **MonstarX Studio** चुनकर **Refresh** करें और सहेजें। Studio 0.6.0 में तस्वीर के लिए **Memory Saver** बंद करें।
- **Whisper.** नीचे के कमांड को Node.js 22.18+ या 24, CMake, C++ टूल, curl और tar चाहिए। बहुभाषी `base` मॉडल 148 MB है। सेटअप में `--small` जोड़ने पर 488 MB मॉडल मिलता है। सर्वर शुरू कर **Refresh** दबाएँ और **Whisper ready** देखें। पहचान का टेक्स्ट अंतर्निर्मित कमांड से मेल खाए तो स्क्रीनशॉट और विज़न मॉडल की ज़रूरत नहीं। Whisper सुनने में गलती कर सकता है, इसलिए **Stop** के लिए तैयार रहें।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** नीचे के कमांड Studio के सोर्स फ़ोल्डर में चलाएँ। मॉडल लगभग 6.8 GB का है। स्क्रीन के बारे में लिखित उत्तर के लिए **MiniCPM Live** चुनें। चुप्पी में भी हर सेकंड एक ऑडियो हिस्सा और JPEG स्थानीय सर्वर को जाता है। डेस्कटॉप चलाने के लिए विज़न मॉडल व Whisper चुनें। **Stop** सत्र बंद करता है और `--memory-saver` में मॉडल को हटाता है। सर्वर <kbd>Ctrl</kbd> + <kbd>C</kbd> से रोकें।

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## जवाब मिलने की गति

मैंने लिखा है कि ऐप स्क्रीनशॉट कब लेता है, कई मॉडल एक ही चेकबॉक्स क्यों चूके और लाइव ऑडियो व वीडियो की जाँच में क्या पता चला। [तकनीकी लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive काम करते समय भी स्क्रीन और आवाज़ देखता-सुनता है। मुझे पूरे डेस्कटॉप सत्र के लिए OpenAI का सार्वजनिक API नहीं मिला। Gemini Live काम के दौरान अपडेट लेता है, लेकिन वीडियो एक फ़्रेम प्रति सेकंड तक है। Opensky पहले अंतर्निर्मित कमांड पहचानता है और ज़रूरत पर तस्वीर लेता है।

परीक्षण में बोलते समय नकली स्क्रीन नीली से लाल हुई। आठों कोशिश में मॉडल ने लाल बताया। Gemini 4 Live और Gemini 3.8 Live का कनेक्शन माध्यक 0.83 और 3.47 सेकंड था। आवाज़ खत्म होने से क्रिया अनुरोध तक 1.31 और 1.16 सेकंड लगे। कृत्रिम आवाज़ और असली API इस्तेमाल हुए, समय क्लिक या टाइप होने से पहले तक का है।

48 GB वाले M3 Max पर तैयार Whisper ने स्क्रॉल का अनुरोध 369 ms और दोबारा 309 ms में किया, स्क्रीनशॉट नहीं लिया। तालिका तस्वीर मेमोरी में होने से जगह की पुष्टि तक का माध्यक और सात में सही निशानों की संख्या दिखाती है। गलत कोशिशों का समय भी शामिल है।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ने तैयार मॉडल के साथ छहों कोशिशों में नया रंग बताया। टेक्स्ट उत्तर का माध्यक 1.31 सेकंड था। अलग परीक्षण में **Memory Saver** से मापा गया सबसे अधिक सर्वर मेमोरी उपयोग 11.47 से 9.89 GiB हुआ।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## खर्च

Opensky मुफ़्त है। अंतर्निर्मित कमांड और स्थानीय मॉडलों का API शुल्क नहीं है। ChatGPT में Codex का कोटा लगता है। अमेरिकी डॉलर के अनुमान में हर घंटे 6 सेकंड के 30 वॉइस कमांड, हर कमांड पर एक क्रिया और अगला उत्तर, और हर तीन कमांड पर नया सत्र माना गया है। Gemini Live की दोनों पंक्तियों में कमांड उतने ही हैं और साझाकरण का समय अलग है।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## पहले से उपलब्ध कमांड

माइक या स्क्रीन साझा हो रही है तो पहले **Stop** दबाएँ। `open calculator`, `open files`, `open browser` उपलब्ध ऐप खोलते हैं। `scroll down`, `scroll up 400`, `scroll down a little` पॉइंटर के नीचे स्क्रॉल करते हैं।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` भी आज़माएँ। `click` को <kbd>Enter</kbd> से भेजें। `type Hello` सक्रिय ऐप में लिखता है। `press primary+a` Mac पर Command+A और Windows या Linux पर Ctrl+A है। `label Look here` एक अस्थायी लेबल लगाता है।

`screenshot` स्क्रीन की तस्वीर क्लिपबोर्ड में रखता है और पुरानी सामग्री हट जाती है। `record 3` Movies या Videos में बिना आवाज़ WebM सहेजता है, अवधि 1–15 सेकंड रखें। Apple Silicon Mac पर खुले बार में 20 बार `label` की जाँच में स्क्रीन रीफ़्रेश से पहले लेबल अपडेट का माध्यक 7.7 ms, 95वाँ पर्सेंटाइल 10.1 ms था।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## समस्या का समाधान

क्लिक गलत जगह जाए तो खाली दस्तावेज़ में स्केलिंग व फ़ोकस जाँचें। Hyprland में XWayland, `grim`, `wtype`, `wlrctl` चाहिए। दूसरे Wayland डेस्कटॉप अभी नियंत्रित नहीं हो सकते। Linux में ट्रे के लिए स्टेटस सेवा और कुंजी सहेजने के लिए Secret Service या KWallet चाहिए। मॉडल सूची खाली हो तो सर्वर चलाकर **Refresh** करें। **Text only** दिखे तो Whisper जाँचें। Omarchy में रोकने वाला शॉर्टकट पहले परखें और सामान्य यूज़र से चलाएँ।

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## सोर्स कोड से बनाएँ

Node.js 24 और npm लें। Linux में पहले [डेस्कटॉप टूल](../linux.md) लगाएँ।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` फ़ॉर्मैट और ऑफ़लाइन टेस्ट चलाता है, `npm run smoke` कृत्रिम स्क्रीन का अलग ग्राफ़िकल टेस्ट शुरू करता है, `npm run pack` बिना इंस्टॉलर का ऐप बनाता है, `npm run dist` पैकेज बनाता है। `npm run test:local -- ollama` स्थानीय मॉडल का टेस्ट है। `npm run test:gemini` असली API चलाता है, शुल्क लग सकता है।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतंत्र प्रोजेक्ट है। [MIT लाइसेंस](../../LICENSE) के तहत इस्तेमाल, बदलाव और फ़ोर्क कर सकते हैं। Opensky खाता या निजी बैकएंड नहीं चाहिए। बाहरी मॉडल और सेवाओं की अपनी शर्तें हैं। [परीक्षण का श्रेय](../../demo/README.md#credits)।

© 2026 Saad Kamal
