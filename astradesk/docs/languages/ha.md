[← Harsuna](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Hausa

Opensky manhajar gwaji ce mai buɗaɗɗen lambar tushe, bisa ra’ayin [OpenAI Skydive](https://openai.com/index/meet-skydive/). Sarrafa kwamfutarka da murya ko rubutu.

Opensky yana buɗe manhaja, danna maɓalli da rubutu a macOS, Windows da Linux. A kiran bidiyo ka ce “Nuna min maɓallin kashe sauti”. Saurin bidiyon Skydive ya sa aka gwada ko API na jama’a zai iya kusantar sa. An yi manhajar, gwaje-gwaje da fakitoci da [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) a Codex. Kai ne za ka zaɓi samfurin da zai yi aiki.

## Sauke manhajar

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Tsari | Sauke manhajar | Shigarwa |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Buɗe DMG ka ja Opensky zuwa **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Gudanar da `Setup.exe`. Idan ZIP ne, cire dukan babban fayil ɗin ka buɗe `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Shigar da [kayan aikin tebur](../linux.md), cire fayilolin sannan ka gudanar da `./opensky`. Don gudanar da AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

An sa hannu na dijital a fakitin Mac da Windows. Apple ta tabbatar da manhajar Mac da hoton faifai. X11 yana amfani da `xdotool`. A Omarchy, jagorar Hyprland tana nuna maɓallan gajeriyar hanya da sandar da ke shawagi. Tallafin Hyprland na gwaji ne kuma sai da allo ɗaya mai aiki.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Duba sabuntawa a **Settings → Preferences → Check for Updates** ko daga tire. Idan kana so, kunna **Check GitHub daily for updates**. A Mac da Linux AppImage ana iya shigar da sabuntawa daga manhajar. Sabunta fakitin tar.gz da hannu.

## Fara amfani

1. Don gwadawa ba tare da asusu ba, zaɓi **Skip for now**. Rubuta `label Sannu`, danna <kbd>Enter</kbd>. “Sannu” zai bayyana.
2. Don murya ko tambayar abin da ke allo, buɗe **Settings → Connection** ka zaɓi **Voice** ko **Live audio + video**. Da maɓallin Google AI Studio, Gemini 4 Live ce zaɓin farko. Manhajar na iya gano haɗin da aka adana ko shigar ChatGPT ta Codex. Zaɓi **Continue → Check all permissions**. A Mac ba **Accessibility** da **Screen Recording** izini, ka sake buɗewa idan an ce. Ba **Microphone** izini don murya. A Windows ba a sarrafa tagogin da ke da izinin mai gudanarwa. A Linux ana duba kayan aiki.
3. Zaɓi **Start listening** ko **Use text only**. Idan samfurin rubutu ne, danna **Save changes**. Za ka ga mai samarwa da samfurin a ƙarƙashin wurin rubutu. Buɗe sandar da <kbd>Ctrl</kbd> + <kbd>Space</kbd> ko **Show Opensky** a tire. Sandar tana ɓoyewa yayin aiki. Duba **Preferences** idan wata manhaja ta riga ta yi amfani da gajeriyar hanya.

A Mac, zaɓi **Settings → Permissions → Microphone → Allow**. Idan an hana izini, ba Opensky izini a **Privacy & Security → Microphone** na macOS, ka rufe manhajar gaba ɗaya ka sake buɗe ta.

### Yi amfani da harshenka

Buɗe **Settings → Connection → Language**. Bar **Automatic** don sauya harshe ko zaɓi Hausa don gajerun umarnin murya da amsoshi. Gwada `Gungura ƙasa` don gungurawa ba tare da AI ba. Dogayen buƙatu na bukatar samfurin da ke fahimtar Hausa.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Umarnin cikin kwamfuta

| Umarni | Sakamako |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Buɗe manhajar da ke akwai. |
| `scroll down` · `scroll up 400` | Gungura a ƙarƙashin alamar linzamin kwamfuta. |
| `click` | Danna inda alamar take. Aika da Enter. |
| `type Hello` | Rubuta “Hello” a manhajar da ke aiki. |
| `press primary+a` | Aika Command+A a Mac ko Ctrl+A a Windows da Linux. |
| `label Sannu` · `label Look here` | Nuna rubutun wucin gadi. |
| `screenshot` | Maye gurbin abin da ke allo na kwafi da hoton allo. |
| `record 3` | Ajiye WebM marar sauti a Movies ko Videos. Zaɓi daƙiƙa 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Danna **Stop** a sanda ko tire don yanke watsa kafin ka rubuta umarni. Idan gajeriyar hanya tana aiki <kbd>Esc</kbd> yana tsayar da aiki, idan ka sake dannawa cikin daƙiƙa ɗaya yana ɓoye sandar. A Hyprland saita [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) ko gudanar da `opensky --stop`. Dannawa ko rubutun da aka riga aka yi suna nan.

## Sayayya da murya

A bidiyon Opensky ya samo kyamarar Instax Mini 13 mai ruwan hoda a JB Hi-Fi, ya buɗe sharhi, ya saka ta cikin kwando bisa umarni. Gwajin Linux da GPT-6.3 Astra a **Fast** ya ɗauki daƙiƙa 73. An rage tazara kuma an ƙara murya da kiɗa.

[![Sayayya da murya · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Sayayya da murya · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → sabon bangon tebur](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → sabon bangon tebur**](https://anilkumara9.github.io/astradesk/#stargazing)

### Tagogin Opensky

| Umarni | Voice |
| --- | --- |
| ![Umarni](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Zaɓi haɗi

| Haɗi | Yadda yake aiki |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Zaɓi **Sign in** ko gudanar da `codex login`. Bayan ka ɗan dakata, yana aika ɓangaren murya da hoton allo. **Fast** da **Ultrafast** suna rage tazarar ƙare magana daga 360 zuwa 260 ms a samfuran da suka dace kuma suna iya cin kaso mai yawa na Codex. Gazawar buƙata ba ta canza biyan kuɗi zuwa API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Yana tura murya da babban allo yayin sauraro. Yi amfani da `gemini-4-live` da maɓallin Google ko `google/gemini-3.8-live` da maɓallin OpenRouter mai izinin realtime (alfa). A yanayin rubutu yana aika hoto idan an buƙata. |
| OpenAI API · Realtime | Sai da maɓallin OpenAI API na daban mai izinin Realtime. `gpt-realtime-2.1` shi ne zaɓin farko. Gwada mini ga gajerun umarni. Yana aika sauti da hoto lokacin da ka fara magana, da wani hoto idan allo ya canza kafin ka dakata. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Saka maɓallin gateway sannan zaɓi `google/gemini-4-neon-fast`, samfurin da ke karɓar hoto da kiran kayan aiki, ko ID na `provider/model`. Fast ya fi tsada. Whisper yana canza murya zuwa rubutu a kwamfutarka. Vercel da mai samar da samfurin suna karɓar rubutu da hotunan da ake bukata. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` shi ne zaɓin farko idan akwai. Zaɓi samfurin da ke karɓar hotuna da kayan aiki. Samfurin da ke da **Voice** yana karɓar gajeren sauti. OpenRouter da mai samar da samfurin suna karɓar buƙatar. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Saka maɓalli a **Settings → Connection** ko sa canjin muhalli da ya dace kafin ka fara. Haɗin OpenRouter biyu suna amfani da maɓalli ɗaya. Canza mai samarwa yana kashe sauraro ta atomatik. Shigar da [Ollama](https://ollama.com/download), kashe aikin gajimare, gudanar da `ollama pull qwen3-vl:2b-instruct` sannan zaɓi samfurin a `127.0.0.1:11434`. A [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) a Mac ko Windows, loda samfurin gani kamar Qwen4, kashe raba na hanyar sadarwa, bar API a `127.0.0.1:8080` kuma danna **Refresh**.

## Samfuran cikin kwamfuta

Bayan an sauke samfura, za su iya aiki ba intanet. Don murya da Ollama, Studio ko Vercel, kafa Whisper daga lambar Studio. Ana bukatar Node.js 22.18+ ko 24, CMake, C++, curl da tar. Shigarwar tana kawo `base` na harsuna da yawa (148 MB). Ƙara `--small` a umarnin shigarwa don samfurin 488 MB. Bar sabar tana aiki, danna **Refresh**, duba **Whisper ready**. Umarnin cikin kwamfuta da aka gane daidai ba ya kiran samfurin gani. Idan Whisper bai san harshenka ba, rubuta ko zaɓi samfurin murya da ya san shi.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** yana amfani da MiniCPM-o 4.5 a kwamfutarka, kimanin 6.8 GB. Yana karɓar sauti da hoto ɗaya duk daƙiƙa har a shiru. Yana amsawa da rubutu. Don danna ko rubutawa da murya, zaɓi samfurin gani da Whisper. Gudanar da umarnin da ke ƙasa a babban fayil na Studio, zaɓi **MiniCPM Live** kuma tambayi launin maɓalli.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Sirri

Gemini Live da MiniCPM Live suna raba makirufo da babban allo ko da ka yi shiru. MiniCPM yana aiki a kwamfutar, kuma fayilolin wucin gadi na iya ragewa idan sabar ta faɗi. **Listen automatically on launch** yana fara rabawa lokacin buɗe manhajar. Rufe tagogi masu sirri, ka lura da kowane mataki. Samfuri na iya zaɓar inda bai dace ba ko ɗaukar rubutun shafi a matsayin umarni. Aikin cikin kwamfuta ba ya komawa gajimare da kansa.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Saurin amsawa

A gwajin tebur na kwaikwayo an canza bango daga shuɗi zuwa ja a tsakiyar magana. Amsoshi takwas sun ce ja. Matsakaicin haɗi da lokaci daga ƙarshen magana zuwa neman aikin farko su ne 0.83 da 1.31 s na Gemini 4 Live, 3.47 da 1.16 s na Gemini 3.8 Live a OpenRouter. Ba a auna dannawa ba. Gemini Live yana da iyakar [hoto ɗaya a daƙiƙa](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Gwajin [Skydive](https://learn.chatgpt.com/docs/features/skydive) ya auna ganin canji da dannawa.

A M3 Max mai 48 GB, Whisper da ya riga ya shirya ya aika umarnin gungurawa 369 ms bayan ƙarshen murya, ko 309 ms a maimaitawa. Ba a ɗauki hoto ba. Tsakiyar gwaje-gwajen `label` 20 da sanda a buɗe ita ce 7.7 ms. Teburin ya ƙunshi yunƙuri bakwai ga kowane samfurin, daga hoto a ƙwaƙwalwa zuwa duba alama. MiniCPM ya gano sabon launi sau shida cikin shida a 1.31 s. A wani gwaji Memory Saver ya rage ƙwaƙwalwar da aka fi amfani da ita daga 11.47 zuwa 9.89 GiB.

| Samfurin gani | Matsakaicin lokaci | Alamun da suka dace |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Kuɗi

Opensky kyauta ne. Umarnin cikin kwamfuta da samfuran gida ba su da kuɗin API. ChatGPT yana cin kaso na Codex. Ƙiyasin USD ya ɗauki umarni 30 na daƙiƙa shida a awa, aiki ɗaya da bibiya a kowane umarni da sabon zama bayan umarni uku. Lokacin raba allo ya bambanta a layukan Gemini Live biyu.

| Haɗi | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Magance matsala

Idan babu samfuri, fara sabar ka danna **Refresh**. Idan ka ga **Text only**, duba Whisper da izinin makirufo. A Mac sake buɗe bayan izini. A Linux duba kayan aiki da tire. Buɗe Secret Service ko KWallet don ajiye maɓalli. Tsaya idan dannawa ta kauce. Rage sauran manyan samfura idan MiniCPM bai lodo ba.

## Gina daga lambar tushe

Yi amfani da Node.js 24 da npm. A Linux fara da [kayan aikin tebur](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Yi `npm run check` don duba tsari da gwajin ba intanet, `npm run smoke` don gwajin allo da `npm run test:local -- ollama` don samfurin ciki. `npm run pack` da `npm run dist -- --publish never` suna gina fakiti. `npm run test:gemini` na iya jawo kuɗin API.

## Gudummawa da lasisi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky aikin zaman kansa ne ƙarƙashin lasisin MIT. Za ka iya amfani da shi, gyara shi ko yin naka kwafin. Babu buƙatar asusun Opensky ko sabar sirri. Sauran ayyuka da samfura suna da sharuddan kansu. Haƙƙin mallaka 2026 Saad Kamal da masu ba Opensky gudummawa.
