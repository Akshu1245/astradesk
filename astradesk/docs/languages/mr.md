[← भाषा](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · मराठी

[डाउनलोड](#download) · [झटपट सुरुवात](#quick-start) · [कनेक्शन आणि मॉडेल](#connections) · [आपल्या संगणकावर चालवा](#local) · [प्रतिसादाचा वेग](#latency) · [खर्च](#costs) · [स्रोत कोडवरून तयार करा](#build-from-source)

Opensky हे macOS, Windows आणि Linux डेस्कटॉपवर बोलून किंवा लिहून काम करण्यासाठीचे प्रायोगिक मुक्तस्रोत अ‍ॅप आहे. व्हिडिओ कॉलमध्ये “माइक बंद करण्याचे बटण दाखव” किंवा फोटो गॅलरीत “ज्यात अंगठ्या आहेत तो फोटो डाउनलोड कर” अशी विनंती करा. अ‍ॅप प्रोग्राम उघडते, क्लिक करते, मजकूर लिहिते आणि वेगवेगळ्या विंडोंमध्ये काम करते. [OpenAI Skydive](https://openai.com/index/meet-skydive/) च्या प्रात्यक्षिकाचा वेग पाहून सार्वजनिक API वापरून प्रतीक्षा किती कमी करता येते ते मी तपासले. Codex मधील [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) वापरून अ‍ॅप, चाचण्या आणि तिन्ही प्लॅटफॉर्मची पॅकेज बनवली. चालवताना तुम्ही मॉडेल निवडता.

<a id="download"></a>

## डाउनलोड

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** किंवा ट्रेमधून अपडेट तपासा. हवे असल्यास **Check GitHub daily for updates** चालू करा. Mac आणि Linux AppImage वर अ‍ॅपमधून अपडेट करता येते. `tar.gz` स्वतः अपडेट करा.

| OS | डाउनलोड | इंस्टॉल करा |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG उघडून Opensky **Applications** फोल्डरमध्ये ओढा. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | इंस्टॉलर चालवा. ZIP असल्यास संपूर्ण फोल्डर उघडून `Opensky.exe` चालवा. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage साठी `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [डेस्कटॉप साधने](../linux.md) इंस्टॉल करा, संग्रहातील फाइल काढा आणि `./opensky` चालवा. |

Mac आणि Windows डाउनलोडवर डिजिटल स्वाक्षरी आहे. Apple ने Mac अ‍ॅप आणि डिस्क इमेजचे नोटरीकरण केले आहे. Omarchy / Hyprland चा आधार प्रायोगिक आहे आणि एक सक्रिय डिस्प्ले लागतो. X11 साठी `xdotool` वापरले जाते.

## बोलून खरेदी

मी Opensky ला JB Hi-Fi वर गुलाबी Instax Mini 13 शोधायला, परीक्षणे उघडायला आणि कॅमेरा कार्टमध्ये ठेवायला सांगितले. खरेदी करण्यापूर्वी काम थांबले. उपशीर्षकांसह व्हिडिओ 33 सेकंदांचा आहे. Linux वर ChatGPT आणि GPT-6.3 Astra **Fast** वापरून प्रत्यक्ष कामाला 73 सेकंद लागले. व्हिडिओत मी प्रतीक्षा कमी केली आणि कृत्रिम आवाज व संगीत जोडले. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलून खरेदी](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![डेस्कटॉप प्रात्यक्षिक · 3 मिनिटे 40 सेकंद · 2048 → LibreOffice → Excalidraw → वॉलपेपर](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[डेस्कटॉप प्रात्यक्षिक · 3 मिनिटे 40 सेकंद · 2048 → LibreOffice → Excalidraw → वॉलपेपर](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## झटपट सुरुवात

खात्याशिवाय वापरून पाहण्यासाठी **Skip for now** निवडा. `label नमस्कार` लिहून <kbd>Enter</kbd> दाबा. स्क्रीनवर काही क्षण लेबल दिसेल.

1. बोलण्यासाठी किंवा स्क्रीनबद्दल विचारण्यासाठी **Connection** उघडा. Google AI Studio ची किल्ली असल्यास **Gemini 4 Live** प्रथम निवडले जाते. आधी सेट केलेली सेवा किंवा Codex मधील ChatGPT लॉगिनही ओळखले जाते. आवाजासाठी **Voice** किंवा **Live audio + video** शोधा.
2. **Continue → Check all permissions** निवडा. Mac वर **Accessibility** व **Screen Recording** परवानगी द्या आणि सांगितल्यास अ‍ॅप पुन्हा उघडा. Windows वर प्रशासकाच्या अधिकारांनी उघडलेल्या विंडो नियंत्रित करता येत नाहीत. Linux वर डेस्कटॉप साधने तपासली जातात. आवाजासाठी **Microphone** परवानगी द्या.
3. **Start listening** किंवा **Use text only** निवडा. मजकूर मॉडेलसाठी **Save changes** दाबा. इनपुटखाली मॉडेल दिसते, **Settings → Connection** मध्ये ते बदलता येते. <kbd>Ctrl</kbd> + <kbd>Space</kbd> दाबा किंवा ट्रेमधून **Show Opensky** निवडा. काम करताना बार बाजूला होतो. शॉर्टकट दुसरीकडे असेल तर **Preferences** पहा.

Mac वर **Settings → Permissions → Microphone → Allow** निवडा. आधी परवानगी नाकारली असल्यास macOS मधील **Privacy & Security → Microphone** मध्ये Opensky ला परवानगी द्या. नंतर अ‍ॅप पूर्ण बंद करून पुन्हा उघडा.

> [!IMPORTANT]
> बार किंवा ट्रेमधील **Stop** सत्र थांबवते. ग्लोबल शॉर्टकट चालत असल्यास <kbd>Esc</kbd> काम थांबवते, एका सेकंदात पुन्हा दाबल्यास बार लपतो. Hyprland मध्ये `opensky --stop` साठी <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> जोडता येतो. **Gemini Live आणि MiniCPM Live शांततेतही माइक आणि मुख्य स्क्रीन शेअर करतात.** MiniCPM याच संगणकावर प्रक्रिया करते. **Listen automatically on launch** चालू असल्यास उघडताच शेअरिंग सुरू होते. खासगी विंडो बंद करा व कृती पाहत राहा. झालेली कृती **Stop** ने मागे जात नाही.

[Opensky · Security](../../SECURITY.md)

### मराठीत वापर

**Settings → Connection → Language** उघडा. भाषा बदलण्यासाठी **Automatic** ठेवा किंवा छोट्या आज्ञा व उत्तरांसाठी मराठी निवडा. `खाली स्क्रोल करा` · `वर स्क्रोल करा` · `कॅल्क्युलेटर उघडा` · `ब्राउझर उघडा` लिहिल्यास आज्ञा स्थानिकरीत्या चालते. भाषा आणि अवघड विनंत्या मॉडेलवर अवलंबून आहेत.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रीनशॉट

macOS वरील स्क्रीनशॉट नमुना डेटा दाखवतात. परवानग्या सिस्टमनुसार बदलतात. कीबोर्ड शॉर्टकट, माउसचा वेग आणि तुमच्या सूचना **Preferences** मध्ये आहेत.

| झटपट सुरुवात | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## कनेक्शन आणि मॉडेल

| **Settings → Connection** | कनेक्शन आणि मॉडेल | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex मध्ये ChatGPT ने प्रवेश करा. बोलणे थांबल्यावर ऑडिओ आणि स्क्रीनशॉट पाठवले जातात. आवाजासाठी **Voice** मॉडेल घ्या. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | आवाज व स्क्रीन अपडेट स्ट्रीम होतात. सुरुवातीचे मॉडेल `gemini-4-live` आहे. फक्त मजकूर मोडमध्ये गरजेनुसार चित्र जाते. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | सुरुवातीला `gpt-realtime-2.1`, लहान आज्ञेसाठी mini वापरून पाहा. बोलायला सुरुवात केल्यावर चित्र जाते, थांबल्यावर स्क्रीन बदलली असल्यास पुन्हा जाते. ChatGPT पेक्षा स्वतंत्र बिल आहे. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | मजकूर आणि गरजेनुसार स्क्रीनशॉट पाठवते. सुरुवातीचे `google/gemini-4-neon-fast` जास्त दराचे आहे. चित्र व टूल कॉल घेणारे मॉडेल किंवा `provider/model` निवडा. Whisper आवाजाचा मजकूर याच संगणकावर बनवते, Vercel आणि मॉडेल सेवा मजकूर आणि चित्र घेतात. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | उपलब्ध असल्यास `google/gemini-4-neon` वापरते. चित्र व टूल कॉल घेणारे मॉडेल निवडा. आवाजासाठी **Voice** पहा. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT साठी **Sign in** किंवा `codex login` वापरा. Codex तयार राहतो. समर्थित मॉडेलवर **Fast** आणि **Ultrafast** आज्ञा संपण्यासाठीची शांतता 360 ms वरून 260 ms करतात आणि जास्त कोटा लागू शकतो. वाक्यात थांबत असाल तर **Use Codex settings** वापरा. विनंती अयशस्वी झाल्यावर API बिलिंग लागू होत नाही. सेटिंगमध्ये किल्ली द्या किंवा `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` किंवा `OPENAI_API_KEY` सेट करा. दोन्ही OpenRouter जोडण्या एक किल्ली वापरतात. सेवा बदलल्यावर स्वयंचलित ऐकणे बंद होते.

<a id="local"></a>

## आपल्या संगणकावर चालवा

- **Ollama.** Ollama सुरू करा, `ollama pull qwen3-vl:2b-instruct` चालवा आणि **Settings → Connection** मध्ये मॉडेल घ्या. पत्ता `127.0.0.1:11434` आहे. ऑफलाइन वापरासाठी क्लाउड सुविधा बंद करा.
- **MonstarX Studio.** Mac किंवा Windows वरील Studio मध्ये चित्र घेणारे मॉडेल लोड करा. नेटवर्क शेअरिंग बंद करून स्थानिक API `8080` पोर्टवर ठेवा. Opensky मध्ये **MonstarX Studio**, **Refresh**, मग सेव्ह करा. Studio 0.6.0 मध्ये चित्रांसाठी **Memory Saver** बंद करा.
- **Whisper.** खालील आज्ञांसाठी Node.js 22.18+ किंवा 24, CMake, C++ साधने, curl व tar लागतात. बहुभाषी `base` 148 MB आहे. सेटअपला `--small` जोडल्यास 488 MB येते. सर्व्हर सुरू करून **Refresh** दाबा आणि **Whisper ready** पहा. लिप्यंतरण अंगभूत आज्ञेशी जुळल्यास चित्र आणि व्हिजन मॉडेल वगळले जाते. Whisper चुकीचे ऐकू शकते, **Stop** दाबण्यासाठी तयार रहा.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** खालील आज्ञा Studio स्रोत फोल्डरमध्ये चालवा. मॉडेल सुमारे 6.8 GB आहे. **MiniCPM Live** निवडून स्क्रीनबद्दल मजकुरात उत्तर मिळवा. शांततेतही प्रत्येक सेकंदाला आवाज आणि एक JPEG स्थानिक सर्व्हरवर जातो. डेस्कटॉप चालवायला व्हिजन मॉडेल व Whisper निवडा. **Stop** सत्र बंद करते, `--memory-saver` असल्यास मॉडेल मुक्त होते. <kbd>Ctrl</kbd> + <kbd>C</kbd> ने सर्व्हर थांबवा.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## प्रतिसादाचा वेग

अ‍ॅप स्क्रीनशॉट कधी घेते, अनेक मॉडेलचे एकच चेकबॉक्स का चुकले आणि थेट आवाज व व्हिडिओ चाचणीत मला काय दिसले, हे मी लिहिले आहे. [तांत्रिक लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive कृती चालू असतानाही पाहते आणि ऐकते. संपूर्ण डेस्कटॉप सत्रासाठी OpenAI चा सार्वजनिक API मला सापडला नाही. Gemini Live कृतीदरम्यान माहिती घेते, व्हिडिओ मात्र सेकंदाला एक फ्रेमपर्यंत आहे. Opensky आधी अंगभूत आज्ञा पाहते आणि आवश्यकतेनुसार स्क्रीन कॅप्चर करते.

चाचणीत बोलताना निळा नमुना स्क्रीन लाल केला. आठही प्रयत्नांत लाल ओळखला. Gemini 4 Live आणि Gemini 3.8 Live जोडण्याचा मध्यक 0.83 व 3.47 सेकंद होता. बोलणे संपल्यापासून कृतीच्या विनंतीपर्यंत 1.31 व 1.16 सेकंद. कृत्रिम आवाज व प्रत्यक्ष API वापरले, मोजणी क्लिकच्या आधी थांबली.

48 GB M3 Max वर तयार Whisper ने स्क्रोलची विनंती 369 ms आणि पुन्हा 309 ms मध्ये केली, स्क्रीनशॉट वगळला. तक्त्यात मेमरीत चित्र असल्यापासून खूण तपासेपर्यंतचा मध्यक आणि सातपैकी बरोबर खुणा आहेत. चुकांचाही वेळ मोजला.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ने तयार मॉडेलच्या सहाही चाचण्यांत नवा रंग ओळखला. मजकूर उत्तराचा मध्यक 1.31 सेकंद होता. वेगळ्या चाचणीत **Memory Saver** मुळे मोजलेली कमाल मेमरी 11.47 वरून 9.89 GiB झाली.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## खर्च

Opensky मोफत आहे. अंगभूत आज्ञा आणि स्थानिक मॉडेलना API शुल्क नाही. ChatGPT मध्ये Codex कोटा वापरला जातो. USD अंदाज ताशी 6 सेकंदांच्या 30 आज्ञा, प्रत्येकाला एक कृती व पुढचे उत्तर आणि तीन आज्ञांमागे नवे सत्र यावर आहेत. Gemini Live मध्ये आज्ञा तेवढ्याच, शेअरिंगचा वेळ वेगळा आहे.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## अंगभूत आज्ञा

स्क्रीन किंवा माइक शेअर होत असल्यास आधी **Stop** दाबा. `open calculator`, `open files`, `open browser` उपलब्ध अ‍ॅप उघडतात. `scroll down`, `scroll up 400`, `scroll down a little` पॉइंटरखाली स्क्रोल करतात.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` वापरून पहा. `click` <kbd>Enter</kbd> ने पाठवा. `type Hello` सक्रिय अ‍ॅपमध्ये लिहिते. `press primary+a` Mac वर Command+A, Windows व Linux वर Ctrl+A पाठवते. `label Look here` तात्पुरते लेबल दाखवते.

`screenshot` क्लिपबोर्डमध्ये स्क्रीनचे चित्र ठेवते. `record 3` Movies किंवा Videos मध्ये विनाआवाज WebM जतन करते, 1–15 सेकंद निवडा. Apple Silicon Mac वर उघड्या बारमध्ये 20 वेळा `label` चालवल्यावर स्क्रीन रिफ्रेशपूर्वी मध्यक 7.7 ms आणि 95वा पर्सेंटाइल 10.1 ms आला.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## अडचणी सोडवा

क्लिक चुकत असल्यास रिकाम्या दस्तऐवजात स्केल आणि फोकस तपासा. Hyprland ला XWayland, `grim`, `wtype`, `wlrctl` लागतात. इतर Wayland डेस्कटॉपचे नियंत्रण अजून उपलब्ध नाही. Linux ट्रेसाठी स्थिती सूचना सेवा व किल्लीसाठी Secret Service किंवा KWallet लागते. मॉडेल यादी रिकामी असल्यास सर्व्हर सुरू करून **Refresh** करा. **Text only** दिसल्यास Whisper तपासा. Omarchy मध्ये थांबवण्याचा शॉर्टकट आधी तपासा आणि सामान्य वापरकर्ता म्हणून चालवा.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## स्रोत कोडवरून तयार करा

Node.js 24 आणि npm वापरा. Linux वर आधी [डेस्कटॉप साधने](../linux.md) बसवा.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` फॉरमॅट व ऑफलाइन चाचण्या, `npm run smoke` कृत्रिम स्क्रीनची स्वतंत्र ग्राफिकल चाचणी, `npm run pack` इंस्टॉलरशिवाय अ‍ॅप, `npm run dist` पॅकेज तयार करते. `npm run test:local -- ollama` स्थानिक मॉडेल आजमावते. `npm run test:gemini` प्रत्यक्ष API वापरते, शुल्क लागू शकते.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतंत्र प्रकल्प आहे. [MIT परवान्याने](../../LICENSE) वापर, बदल आणि फोर्क करता येतो. Opensky खाते किंवा खासगी सर्व्हर लागत नाही. बाह्य सेवा व मॉडेलना त्यांचे नियम आहेत. [चाचण्यांचे श्रेय](../../demo/README.md#credits).

© 2026 Saad Kamal
