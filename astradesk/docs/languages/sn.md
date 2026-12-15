[← Mitauro](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · chiShona

Opensky chirongwa chekuyedza chine kodhi yakavhurika, chakabva papfungwa ye-[OpenAI Skydive](https://openai.com/index/meet-skydive/). Unogona kudzora kombiyuta yako nekutaura kana kunyora mirayiro.

Opensky inovhura zvirongwa, inodzvanya uye inonyora mumahwindo e macOS, Windows neLinux. Parunhare rwevhidhiyo iti “Ndiratidze bhatani rekunyaradza inzwi”. Kukurumidza kweSkydive kwakafuridzira kuyedza maAPI eruzhinji. Chirongwa, miedzo nemapakeji zvakagadzirwa muCodex ne [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Unosarudza modhi yaunoda.

## Dhaunirodha

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sisitimu | Dhaunirodha | Kuisa |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Vhura DMG wokwevera Opensky mu **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Mhanyisa `Setup.exe`. PaZIP buritsa forodha yose wovhura `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Isa [maturusi edesktop](../linux.md), buritsa mafaira womhanyisa `./opensky`. Kumhanyisa AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Mapakeji eMac neWindows ane siginicha yedhijitari. Apple yakasimbisa app yeMac nemufananidzo wedhisiki. X11 inoshandisa `xdotool`. PaOmarchy tevera gwara reHyprland kuti bha riyangarare uye uise mapfupiso. Kutsigirwa kweHyprland ndekwekuedza uye kunoda chidzitiro chimwe chinoshanda.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Tarisa zvitsva mu **Settings → Preferences → Check for Updates** kana mutireyi. Kana uchida, batidza **Check GitHub daily for updates**. PaMac neLinux AppImage unogona kuisa zvitsva uri muchirongwa. Gadziridza tar.gz nemaoko.

## Kutanga kushandisa

1. Kuyedza usina akaundi, sarudza **Skip for now**. Nyora `label Mhoro` wodzvanya <kbd>Enter</kbd>. “Mhoro” ichaonekwa pachidzitiro.
2. Kuti utaure kana kubvunza nezvechidzitiro, vhura **Settings → Connection** wosarudza **Voice** kana **Live audio + video**. Nekiyi yeGoogle AI Studio sarudzo yokutanga iGemini 4 Live. Opensky inogona kuona kupinda muChatGPT kweCodex. Sarudza **Continue → Check all permissions**. PaMac bvumira **Accessibility** ne **Screen Recording** wovhurazve pazvinodiwa. Bvumira **Microphone** yezwi. Windows haigoni kudzora hwindo rine mvumo yakakwirira. Linux inoongorora maturusi.
3. Sarudza **Start listening** kana **Use text only**. Pamodhi yemashoko dzvanya **Save changes**. Mupi nemodhi zvinoonekwa pasi pekunyora. Vhura bha ne <kbd>Ctrl</kbd> + <kbd>Space</kbd> kana **Show Opensky** mutireyi. Rinovanda parinoshanda. Tarisa **Preferences** kana chidimburiso chichishandiswa neimwe app.

PaMac, sarudza **Settings → Permissions → Microphone → Allow**. Kana mvumo yarambwa, bvumira Opensky mu **Privacy & Security → Microphone** ye macOS, vhara chirongwa chose wochivhurazve.

### Shandisa mutauro wako

Vhura **Settings → Connection → Language**. Shandisa **Automatic** kuchinja mitauro kana sarudza chiShona. Kuti uedze modhi inonzwisisa chiShona, nyora `Chii chiri pachidzitiro?`. Mirayiro iri pasi inoshanda pasina modhi.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Mirayiro yemukombiyuta

| Murayiro | Zvinoitika |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Inovhura app iripo. |
| `scroll down` · `scroll up 400` | Inofambisa peji pasi pechinongedzo. |
| `click` | Inodzvanya pane chinongedzo. Tumira neEnter. |
| `type Hello` | Inonyora “Hello” muapp iri kushanda. |
| `press primary+a` | Inotumira Command+A paMac kana Ctrl+A paWindows neLinux. |
| `label Mhoro` · `label Look here` | Inoratidza chinyorwa chenguva pfupi. |
| `screenshot` | Inotsiva zviri muclipboard nemufananidzo wechidzitiro. |
| `record 3` | Inochengeta WebM isina ruzha muMovies kana Videos. Sarudza masekonzi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dzvanya **Stop** mubha kana mutireyi kuti upedze kugovera usati wanyora murayiro. <kbd>Esc</kbd> inomisa basa kana chidimburiso chichishanda. Kudzvanya kechipiri musekondi imwe kunovanza bha. PaHyprland ronga [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) kana mhanyisa `opensky --stop`. Zvakatotumirwa zvinoramba zviripo.

## Kutenga nezwi

Muvhidhiyo Opensky yakatsvaga Instax Mini 13 yepingi paJB Hi-Fi, ikavhura ongororo, ikawedzera kamera mudengu payakakumbirwa. Muedzo weLinux neGPT-6.3 Astra mu **Fast** wakatora masekonzi 73. Kumirira kwakapfupiswa uye kwakawedzerwa rondedzero nemimhanzi.

[![Kutenga nezwi · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Kutenga nezwi · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → mufananidzo mutsva wedesktop](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → mufananidzo mutsva wedesktop**](https://anilkumara9.github.io/astradesk/#stargazing)

### Mahwindo eOpensky

| Murayiro | Voice |
| --- | --- |
| ![Murayiro](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Sarudza chinobatanidza

| Chinobatanidza | Mashandiro nezvinodiwa |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Sarudza **Sign in** kana shandisa `codex login`. Painzwa wambomira, inotumira chikamu chezwi nemufananidzo. Pamodhi dzinozvitsigira **Fast** ne **Ultrafast** zvinoderedza zororo kubva pa360 kusvika pa260 ms uye zvinogona kushandisa mugove mukuru weCodex. Kukundikana hakuchinjiri kubhadhara API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Inotumira inzwi nechidzitiro chikuru pakuteerera. Shandisa `gemini-4-live` nekiyi yeGoogle, kana `google/gemini-3.8-live` nekiyi yeOpenRouter ine realtime (alpha). Pakushandisa mashoko chete mifananidzo inotumirwa painodiwa. |
| OpenAI API · Realtime | Shandisa kiyi yakasiyana yeOpenAI API ine Realtime. Sarudzo yokutanga i `gpt-realtime-2.1`. Edza mini pamirayiro mipfupi. Mufananidzo unotumirwa kana wotanga kutaura uye zvakare kana chidzitiro chachinja. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Isa kiyi yegateway, sarudza `google/gemini-4-neon-fast`, modhi ine mifananidzo nematurusi, kana ID ye `provider/model`. Fast inodhura. Whisper inonyora inzwi mukombiyuta. Vercel nemupi wemodhi vanogamuchira mashoko nemifananidzo inodiwa. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Kana iripo inotanga ne `google/gemini-4-neon`. Sarudza modhi inogamuchira mifananidzo nematurusi. **Voice** inogamuchira chidimbu chezwi. OpenRouter nemupi vanogamuchira chikumbiro. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Isa makiyi mu **Settings → Connection** kana muenvironment usati watanga. Sarudzo mbiri dzeOpenRouter dzine kiyi imwe. Kuchinja mupi kunodzima kuteerera otomatiki. Dzima sevhisi yegore ye [Ollama](https://ollama.com/download), mhanyisa `ollama pull qwen3-vl:2b-instruct`, sarudza modhi pa `127.0.0.1:11434`. Pa [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) muMac kana Windows, isa modhi yemifananidzo yakaita seQwen4, dzima kugovera padandemutande, shandisa API pa `127.0.0.1:8080` wodzvanya **Refresh**.

## Modhi dzemukombiyuta

Kana modhi dzatorwa, dzinogona kushanda pasina indaneti. Wedzera izwi muOllama, Studio kana Vercel neWhisper yemukodhi yeStudio. Unoda Node.js 22.18+ kana 24, CMake, C++, curl netar. Kuisa kunotora `base` yemitauro yakawanda (148 MB). Isa `--small` pakumisikidza kuti uwane 488 MB. Siya sevha ichishanda, dzvanya **Refresh**, tarisa **Whisper ready**. Murayiro unonyatsozivikanwa unopfuura nemukombiyuta pasina modhi yemifananidzo. Kana mutauro usipo muWhisper, nyora kana sarudza modhi yezwi inoiziva.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** inoshandisa MiniCPM-o 4.5 yemukombiyuta (inenge 6.8 GB). Inogamuchira mufananidzo nenzwi kwesekondi yoga yoga, kunyange mukunyarara, ichipindura nemashoko. Kudzvanya nekunyora nezwi zvinoda modhi yemifananidzo neWhisper. Mhanyisa mirayiro iyi muforodha yeStudio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Zvakavanzika

Gemini Live neMiniCPM Live zvinogovera maikorofoni nechidzitiro chikuru kunyange wakanyarara. MiniCPM inoshanda mukombiyuta uye inogona kusiya mafaira enguva pfupi kana yakundikana. **Listen automatically on launch** inotanga kugovera paunovhura. Vhara mahwindo ane zvakavanzika uye tarisa zviito. Modhi inogona kusarudza bhatani risiri iro kana kufunga kuti zvinyorwa zvepeji mirayiro.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Kukurumidza kupindura

Muyedzo, mavara akachinja kubva kubhuruu kuenda kutsvuku pakati pekutaura. Mhinduro sere dzakati tsvuku. Kubatana uye kubva pakuguma kwezwi kusvika pakukumbira chiito zvakatora 0.83 ne1.31 s muGemini 4 Live, 3.47 ne1.16 s muGemini 3.8 Live yeOpenRouter. Kudzvanya hakuna kuverengwa. Gemini inotumira [mufananidzo mumwe pasekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Muyedzo we [Skydive](https://learn.chatgpt.com/docs/features/skydive) unoverenga kuona shanduko nekudzvanya.

PaM3 Max ine 48 GB, Whisper yakagadzirira yakakumbira kufambisa peji pa369 ms kubva pakupedzisira kwezwi, ne309 ms pakudzokorora. Haina kuda mufananidzo. `label` yakatora 7.7 ms pakati pemiedzo 20 bha rakavhurika. Tafura ine miyedzo minomwe pamodhi kubva pamufananidzo mundangariro kusvika pakutarisa chiratidzo. MiniCPM yakaziva ruvara rutsva mumiedzo mitanhatu pane mitanhatu pa1.31 s. Memory Saver yakadzikisa ndangariro kubva pa11.47 kusvika 9.89 GiB mune mumwe muedzo.

| Modhi yemifananidzo | Nguva yepakati | Zviratidzo zvarova chinangwa |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Mari

Opensky ndeyemahara. Mirayiro nemodhi dzemukombiyuta hazvina muripo weAPI. ChatGPT inoshandisa mugove weCodex. Fungidziro yeUSD inoti mirayiro 30 ine masekonzi matanhatu paawa, chiito nekutevera pamurayiro, nechikamu chitsva pamirayiro mitatu. Mitsara miviri yeGemini Live inosiyana nenguva yokugovera.

| Chinobatanidza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kugadzirisa matambudziko

Kana mazita asipo, tanga sevha wodzvanya **Refresh**. Pa **Text only** tarisa Whisper nemvumo yemaikorofoni. PaMac vhurazve mushure memvumo. PaLinux tarisa maturusi netireyi, vhura Secret Service kana KWallet kuti uchengete makiyi. Mira kana kudzvanya kwarova pasiri ipo. Bvisa mamwe mamodhi makuru kana MiniCPM isingatutumi.

## Kuvaka nekodhi

Shandisa Node.js 24 nenpm. PaLinux tanga ne [maturusi edesktop](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Shandisa `npm run check` kuongorora fomati nemiedzo isina indaneti, `npm run smoke` pamuedzo wechidzitiro uye `npm run test:local -- ollama` pamodhi yemukombiyuta. `npm run pack` ne `npm run dist -- --publish never` zvinovaka mapakeji. `npm run test:gemini` inogona kubhadharisa API.

## Mupiro nerezinesi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ipurojekiti yakazvimirira ine rezinesi reMIT. Unogona kuishandisa, kuichinja kana kuita kopi yako. Hapadiwi akaundi yeOpensky kana sevha yakavanzika. Mamwe mamodhi nemasevhisi ane mitemo yawo. Kodzero dzekutsikisa 2026 Saad Kamal nevabatsiri veOpensky.
