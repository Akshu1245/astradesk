[← भाषाहरू](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · नेपाली

[डाउनलोड](#download) · [छिटो सुरु गर्नुहोस्](#quick-start) · [जडान र मोडेल छान्नुहोस्](#connections) · [आफ्नै कम्प्युटरमा चलाउनुहोस्](#local) · [प्रतिक्रिया कति छिटो आउँछ](#latency) · [लागत](#costs) · [स्रोत कोडबाट बनाउनुहोस्](#build-from-source)

Opensky macOS, Windows र Linux मा बोलेर वा लेखेर डेस्कटप चलाउने प्रयोगात्मक खुला स्रोत एप हो। भिडियो कलमा “माइक बन्द गर्ने बटन देखाऊ” वा ग्यालरीमा “औँठी भएको फोटो डाउनलोड गर” भन्नुहोस्। यसले एप खोल्न, क्लिक गर्न, टाइप गर्न र एकभन्दा बढी विन्डोमा काम गर्न सक्छ। [OpenAI Skydive](https://openai.com/index/meet-skydive/) को प्रदर्शन कति छिटो थियो भन्ने देखेर मैले सार्वजनिक API बाट प्रतीक्षा कति घटाउन सकिन्छ भनेर जाँचेँ। Codex मा [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) प्रयोग गरेर एप, परीक्षण र तीनै प्लेटफर्मका प्याकेज बनाएँ। चलाउँदा मोडेल तपाईंले छान्नुहुन्छ।

<a id="download"></a>

## डाउनलोड

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** वा ट्रेबाट नयाँ संस्करण जाँच्नुहोस्। चाहेमा **Check GitHub daily for updates** चालू गर्नुहोस्। Mac र Linux AppImage मा एपबाटै अद्यावधिक गर्न सकिन्छ। `tar.gz` आफैँ अद्यावधिक गर्नुहोस्।

| OS | डाउनलोड | स्थापना |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG खोल्नुहोस् र Opensky लाई **Applications** फोल्डरमा तान्नुहोस्। |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | इन्स्टलर चलाउनुहोस्। ZIP भए पूरै फोल्डर निकालेर `Opensky.exe` खोल्नुहोस्। |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage का लागि `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [डेस्कटप उपकरण](../linux.md) स्थापना गरी आर्काइभ निकाल्नुहोस् र `./opensky` चलाउनुहोस्। |

Mac र Windows का डाउनलोड डिजिटल हस्ताक्षर गरिएका छन्। Apple ले Mac एप र डिस्क इमेज नोटराइज पनि गरेको छ। Omarchy / Hyprland को समर्थन प्रयोगात्मक छ र एउटा सक्रिय स्क्रिन चाहिन्छ। X11 मा `xdotool` प्रयोग हुन्छ।

## बोलेर किनमेल

मैले JB Hi-Fi मा गुलाबी Instax Mini 13 खोज्न, समीक्षा खोल्न र क्यामेरा कार्टमा राख्न भनेँ। काम खरिद गर्नुअघि रोकियो। क्याप्सन भएको भिडियो 33 सेकेन्डको छ। Linux मा ChatGPT र GPT-6.3 Astra **Fast** प्रयोग गर्दा 73 सेकेन्ड लाग्यो। भिडियोमा प्रतीक्षा घटाएर कृत्रिम आवाज र सङ्गीत थपेको छु। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलेर किनमेल](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![डेस्कटप प्रदर्शन · 3 मिनेट 40 सेकेन्ड · 2048 → LibreOffice → Excalidraw → पृष्ठभूमि](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[डेस्कटप प्रदर्शन · 3 मिनेट 40 सेकेन्ड · 2048 → LibreOffice → Excalidraw → पृष्ठभूमि](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## छिटो सुरु गर्नुहोस्

खाता नबनाई जाँच्न **Skip for now** छान्नुहोस्। `label नमस्ते` लेखेर <kbd>Enter</kbd> थिच्नुहोस्। स्क्रिनमा केहीबेर लेबल देखिन्छ।

1. बोलेर चलाउन वा स्क्रिनबारे सोध्न **Connection** खोल्नुहोस्। Google AI Studio को कुञ्जी छ भने **Gemini 4 Live** पहिलो विकल्प हुन्छ। पहिले सेट गरेको सेवा वा Codex मा ChatGPT लगइन पनि पत्ता लगाउँछ। आवाजका लागि **Voice** वा **Live audio + video** छान्नुहोस्।
2. **Continue → Check all permissions** छान्नुहोस्। Mac मा **Accessibility** र **Screen Recording** अनुमति दिनुहोस्, भनिएमा एप फेरि खोल्नुहोस्। Windows मा प्रशासकको अधिकारमा चलेका विन्डो नियन्त्रण गर्न सकिँदैन। Linux मा डेस्कटप उपकरण जाँचिन्छन्। आवाजका लागि **Microphone** अनुमति दिनुहोस्।
3. **Start listening** वा **Use text only** छान्नुहोस्। पाठ मोडेलका लागि **Save changes** छान्नुहोस्। इनपुटको तल मोडेल देखिन्छ र **Settings → Connection** बाट बदल्न सकिन्छ। <kbd>Ctrl</kbd> + <kbd>Space</kbd> थिच्नुहोस् वा ट्रेमा **Show Opensky** खोल्नुहोस्। काम गर्दा बार हट्छ। अर्को एपसँग सर्टकट जुधे **Preferences** हेर्नुहोस्।

Mac मा **Settings → Permissions → Microphone → Allow** छान्नुहोस्। पहिले अनुमति अस्वीकार गर्नुभएको छ भने macOS को **Privacy & Security → Microphone** मा Opensky लाई अनुमति दिनुहोस्। त्यसपछि एप पूरै बन्द गरी फेरि खोल्नुहोस्।

> [!IMPORTANT]
> बार वा ट्रेको **Stop** ले सत्र अन्त्य गर्छ। ग्लोबल सर्टकट चलेमा <kbd>Esc</kbd> ले काम रोक्नुहोस्, एक सेकेन्डभित्र फेरि थिचे बार लुक्छ। Hyprland मा <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> मा `opensky --stop` राख्न सक्नुहुन्छ। **Gemini Live र MiniCPM Live ले नबोल्दा पनि माइक र मुख्य स्क्रिन साझा गर्छन्।** MiniCPM ले यही कम्प्युटरमा प्रशोधन गर्छ। **Listen automatically on launch** चालू भए एप खुल्नेबित्तिकै साझेदारी सुरु हुन्छ। निजी विन्डो बन्द गरेर काम हेर्नुहोस्। **Stop** ले भइसकेको क्लिक वा टाइप उल्टाउँदैन।

[Opensky · Security](../../SECURITY.md)

### नेपालीमा चलाउनुहोस्

**Settings → Connection → Language** खोल्नुहोस्। भाषा फेर्न **Automatic** राख्नुहोस् वा छोटा आदेश र जवाफका लागि नेपाली छान्नुहोस्। `तल स्क्रोल गर्नुहोस्` · `माथि स्क्रोल गर्नुहोस्` · `क्याल्कुलेटर खोल्नुहोस्` · `ब्राउजर खोल्नुहोस्` टाइप गर्दा स्थानीय रूपमा चल्छ। जटिल अनुरोध र बोली मोडेलमा निर्भर छन्।

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रिनका तस्बिर

यी macOS मा नमुना तथ्याङ्कका तस्बिर हुन्। अनुमति जाँच प्रणालीअनुसार फरक हुन्छ। **Preferences** बाट सर्टकट, माउसको गति र आफ्ना निर्देशन मिलाउनुहोस्।

| छिटो सुरु गर्नुहोस् | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## जडान र मोडेल छान्नुहोस्

| **Settings → Connection** | जडान र मोडेल छान्नुहोस् | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex मा ChatGPT बाट लगइन गर्नुहोस्। बोली रोकिएपछि आवाजको क्लिप र स्क्रिनसट जान्छ। आवाजका लागि **Voice** चाहिन्छ। | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | आवाज र स्क्रिन अपडेट पठाउँछ। डिफल्ट `gemini-4-live` छ। पाठ मात्रको मोडमा आवश्यक पर्दा तस्बिर पठाउँछ। | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | डिफल्ट `gpt-realtime-2.1` हो। छोटो आदेशमा mini चलाउन सकिन्छ। बोल्न थालेपछि र रोकिँदा स्क्रिन फेरिएको भए तस्बिर जान्छ। बिल ChatGPT बाट छुट्टै हुन्छ। | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | पाठ र आवश्यक स्क्रिनसट पठाउँछ। डिफल्ट `google/gemini-4-neon-fast` महँगो योजनामा छ। तस्बिर र टुल कल लिने मोडेल छान्नुहोस् वा `provider/model` लेख्नुहोस्। Whisper ले आवाज यही कम्प्युटरमा लेख्छ, Vercel र मोडेल प्रदायकलाई पाठ र तस्बिर जान्छ। | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | उपलब्ध भए `google/gemini-4-neon` डिफल्ट हो। तस्बिर र टुल कल लिने मोडेल छान्नुहोस्। आवाजका लागि **Voice** हेर्नुहोस्। | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT का लागि **Sign in** वा `codex login` चलाउनुहोस्। Opensky ले Codex तयार राख्छ। समर्थन भएका मोडेलमा **Fast** र **Ultrafast** ले आदेश सकिएको ठान्ने मौन अवधि 360 बाट 260 ms गर्छन् र थप कोटा लाग्न सक्छ। बीचमा रोकिएर बोल्ने भए **Use Codex settings** रोज्नुहोस्। अनुरोध असफल भए सशुल्क API मा बदलिँदैन। सेटिङमा कुञ्जी दिनुहोस् वा एप खोल्नुअघि `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` वा `OPENAI_API_KEY` सेट गर्नुहोस्। दुवै OpenRouter जडानको एउटै कुञ्जी हो। प्रदायक फेर्दा स्वतः सुन्ने विकल्प बन्द हुन्छ।

<a id="local"></a>

## आफ्नै कम्प्युटरमा चलाउनुहोस्

- **Ollama.** Ollama सुरु गरी `ollama pull qwen3-vl:2b-instruct` चलाउनुहोस्, अनि **Settings → Connection** मा मोडेल छान्नुहोस्। डिफल्ट `127.0.0.1:11434` हो। अफलाइन चलाउन Ollama का क्लाउड सुविधा बन्द गर्नुहोस्।
- **MonstarX Studio.** Mac वा Windows मा Studio खोलेर तस्बिर बुझ्ने मोडेल लोड गर्नुहोस्। नेटवर्क साझेदारी बन्द राखी स्थानीय API `8080` मा चलाउनुहोस्। Opensky मा **MonstarX Studio** छान्नुहोस्, **Refresh** थिच्नुहोस् र बचत गर्नुहोस्। Studio 0.6.0 मा तस्बिरका लागि **Memory Saver** बन्द गर्नुहोस्।
- **Whisper.** तलका आदेशका लागि Node.js 22.18+ वा 24, CMake, C++ उपकरण, curl र tar चाहिन्छ। बहुभाषी `base` मोडेल 148 MB हो। सेटअपमा `--small` थपे 488 MB मोडेल आउँछ। सर्भर चलाएर **Refresh** थिच्नुहोस् र **Whisper ready** हेर्नुहोस्। आवाजको पाठ अन्तर्निर्मित आदेशसँग ठ्याक्कै मिले स्क्रिनसट र दृश्य मोडेल चल्दैन। Whisper ले गलत सुन्न सक्छ, **Stop** थिच्न तयार रहनुहोस्।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio को स्रोत फोल्डरमा तलका आदेश चलाउनुहोस्। मोडेल करिब 6.8 GB छ। **MiniCPM Live** छानेर स्क्रिनबारे सोध्नुहोस् र लेखिएको जवाफ पाउनुहोस्। मौन हुँदा पनि हरेक सेकेन्ड अडियो र JPEG स्थानीय सर्भरमा जान्छ। डेस्कटप चलाउन दृश्य मोडेल र Whisper रोज्नुहोस्। **Stop** ले सत्र बन्द गर्छ र `--memory-saver` भए मोडेल हटाउँछ। सर्भर <kbd>Ctrl</kbd> + <kbd>C</kbd> बाट रोक्नुहोस्।

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## प्रतिक्रिया कति छिटो आउँछ

एपले स्क्रिन कहिले खिच्छ, किन धेरै मोडेलले एउटै चेकबक्स छुटाए र लाइभ अडियो तथा भिडियो जाँचबाट के थाहा पाएँ भन्ने लेखेको छु। [प्राविधिक लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ले काम गर्ने बेला पनि हेर्छ र सुन्छ। पूर्ण डेस्कटप सत्रका लागि OpenAI को सार्वजनिक API मैले फेला पारिनँ। Gemini Live ले काम हुँदा अद्यावधिक पठाउँछ, तर भिडियो प्रति सेकेन्ड एक फ्रेमसम्म छ। Opensky ले पहिले अन्तर्निर्मित आदेश खोज्छ र आवश्यक परे स्क्रिन खिच्छ।

परीक्षणमा बोल्दै गर्दा नक्कली स्क्रिन नीलोबाट रातो बनाइयो। आठै पटक रातो चिनियो। Gemini 4 Live र Gemini 3.8 Live को जडान मध्यक 0.83 र 3.47 सेकेन्ड, बोलीको अन्त्यबाट पहिलो कामको अनुरोधसम्म 1.31 र 1.16 सेकेन्ड। कृत्रिम आवाज र वास्तविक API प्रयोग गरियो, क्लिक वा टाइप हुनुअघि समय रोकियो।

48 GB को M3 Max मा तयार Whisper ले स्क्रोलको अनुरोध 369 ms र दोहोर्‍याउँदा 309 ms मा दियो, स्क्रिन खिचिएन। तालिकामा तस्बिर मेमोरीमा हुँदादेखि स्थान जाँच हुँदासम्मको मध्यक र सातमध्ये सही लक्ष्य देखाइएको छ। गलत प्रयासको समय पनि समावेश छ।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live तयार भएको छवटै प्रयासमा नयाँ रङ भेटियो। लिखित जवाफको मध्यक 1.31 सेकेन्ड थियो। फरक परीक्षणमा **Memory Saver** ले मापन गरिएको अधिकतम मेमोरी 11.47 बाट 9.89 GiB मा घटायो।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## लागत

Opensky निःशुल्क छ। अन्तर्निर्मित आदेश र स्थानीय मोडेलमा API शुल्क छैन। ChatGPT ले Codex को कोटा चलाउँछ। USD अनुमानमा घण्टामा 6 सेकेन्डका 30 आदेश, प्रत्येकमा एउटा काम र त्यसपछिको जवाफ, अनि तीन आदेशपछि नयाँ सत्र मानिएको छ। Gemini Live मा आदेश सङ्ख्या उही छ, साझा गर्ने समय फरक छ।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## अन्तर्निर्मित आदेश

स्क्रिन वा माइक साझा भइरहेको छ भने पहिले **Stop** थिच्नुहोस्। `open calculator`, `open files`, `open browser` ले उपलब्ध एप खोल्छन्। `scroll down`, `scroll up 400`, `scroll down a little` ले सूचक मुनि सार्छन्।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` चलाएर हेर्नुहोस्। `click` लाई <kbd>Enter</kbd> बाट पठाउनुहोस्। `type Hello` सक्रिय एपमा लेख्छ। `press primary+a` Mac मा Command+A र Windows वा Linux मा Ctrl+A हो। `label Look here` ले केहीबेर लेबल देखाउँछ।

`screenshot` ले क्लिपबोर्डलाई स्क्रिनको चित्रले बदल्छ। `record 3` ले Movies वा Videos मा आवाजबिनाको WebM राख्छ, अवधि 1–15 सेकेन्ड। Apple Silicon मा बार खोलेर 20 पटक `label` गर्दा स्क्रिन रिफ्रेसअघि मध्यक 7.7 ms र 95औँ पर्सेन्टाइल 10.1 ms थियो।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## समस्या समाधान

क्लिक गलत ठाउँमा परे खाली फाइलमा स्केल र फोकस जाँच्नुहोस्। Hyprland मा XWayland, `grim`, `wtype`, `wlrctl` चाहिन्छ। अन्य Wayland डेस्कटपको नियन्त्रण उपलब्ध छैन। Linux ट्रेलाई स्थिति सूचना सेवा र कुञ्जी बचत गर्न Secret Service वा KWallet चाहिन्छ। मोडेल सूची खाली भए सर्भर सुरु गरी **Refresh** गर्नुहोस्। **Text only** देखिए Whisper जाँच्नुहोस्। Omarchy मा रोक्ने सर्टकट पहिल्यै जाँच्नुहोस् र सामान्य प्रयोगकर्ताबाट चलाउनुहोस्।

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## स्रोत कोडबाट बनाउनुहोस्

Node.js 24 र npm चलाउनुहोस्। Linux मा पहिले [डेस्कटप उपकरण](../linux.md) स्थापना गर्नुहोस्।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ढाँचा र अफलाइन परीक्षण, `npm run smoke` कृत्रिम स्क्रिनको छुट्टै ग्राफिकल परीक्षण, `npm run pack` इन्स्टलरबिनाको एप, `npm run dist` प्याकेज बनाउने आदेश हो। `npm run test:local -- ollama` ले स्थानीय मोडेल जाँच्छ। `npm run test:gemini` ले वास्तविक API चलाउँछ, शुल्क लाग्न सक्छ।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतन्त्र परियोजना हो। [MIT इजाजतपत्र](../../LICENSE) अनुसार चलाउन, बदल्न र फोर्क गर्न सकिन्छ। Opensky खाता वा निजी सर्भर चाहिँदैन। बाहिरी सेवा र मोडेलका आफ्नै सर्त छन्। [परीक्षणका श्रेय](../../demo/README.md#credits)।

© 2026 Saad Kamal
