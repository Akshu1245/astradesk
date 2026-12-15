[← Làkk yi](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Wolof

Opensky ab porogaraamu nattu la bu kóodam ubbeeku, jóge ci xalaatu [OpenAI Skydive](https://openai.com/index/meet-skydive/). Jiiteel sa ordinatër ci wax walla bind.

Ci macOS, Windows ak Linux, Opensky mën na ubbi porogaraam, bës butoŋ, te bind ci palanteer yi. Ci woo ci wideo, waxal “Won ma butoŋ buy dindi baat bi”. Gaawaayu misaalu Skydive moo tax ñu seet li API yu ñépp mën a jot mën a def. Defar nañu porogaraam bi, nattu yi ak pake yi ci Codex ak [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Yaa di tànn model bi.

## Yebbil Opensky

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sistem | Yebbil Opensky | Samp |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Ubbil DMG te diri Opensky ci **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Tambalil `Setup.exe`. Soo tànnee ZIP, génnel dosiye bi bépp te ubbi `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Sampal [jumtukaayi biro bi](../linux.md), génne dencukaay yi te tambali `./opensky`. Ngir tàmbali AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Ñu xaatim nañu pake Mac ak Windows yi. Apple nangu na porogaraamu Mac ak nataalu disk bi. X11 dafay jëfandikoo `xdotool`. Ci Omarchy toppal tegtalu Hyprland ngir barr bi toog ci kaw te nga tëral gàttal yi. Hyprland mi ngi ci nattu te soxla na benn seetu buy dox.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Seetal yeesal yi ci **Settings → Preferences → Check for Updates** walla ci bérabu màndarga sistem bi. Soo ko bëggee, taalal **Check GitHub daily for updates**. Ci Mac ak Linux AppImage, mën nga samp yeesal ci biir porogaraam bi. Yeesalal pake tar.gz ci sa loxo.

## Tàmbali liggéey

1. Soo amul kont, tànnal **Skip for now**. Bindal `label Salaam`, bës <kbd>Enter</kbd>. Nuyoo bi dina feeñ.
2. Ngir wax walla laaj lu jëm ci seetu bi, ubbil **Settings → Connection** te tànn **Voice** walla **Live audio + video**. Gemini 4 Live moo jiitu boo amee caabi Google AI Studio. Opensky mën na gis sa dugg ChatGPT ci Codex. Tànnal **Continue → Check all permissions**. Ci Mac may **Accessibility** ak **Screen Recording**, ubbiwaat su ko laajee. Mayal **Microphone** ngir wax. Windows mënta jiite palanteer yu am sañ-sañu admin. Linux dina seet jumtukaayi biro bi.
3. Tànnal **Start listening** walla **Use text only**. Ngir model bu bind, tànnal **Save changes**. Joxekat ak model bi dañuy feeñ ci suufu bérabu bind bi. Ubbil barr bi ak <kbd>Ctrl</kbd> + <kbd>Space</kbd> walla **Show Opensky** ci bérabu màndarga sistem bi. Barr bi dafay nëbbu buy liggéey. Seetal **Preferences** su gàttal yi daje.

Ci Mac, tànnal **Settings → Permissions → Microphone → Allow**. Bu ñu ko teree, may Opensky sañ-sañ ci **Privacy & Security → Microphone** ci macOS. Tëjal porogaraam bi ba noppi ubbiwaat ko.

### Jëfandikool sa làkk

Ubbil **Settings → Connection → Language**. Tànnal **Automatic** ngir soppi làkk walla tànn Wolof. Jéemal `Looy gis?` ak model bu dégg Wolof. Ndigeel yi ci suuf dañuy dox te soxlawuñu model.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Ndigeel yi dox ci ordinatër bi

| Ndigeel | Li muy def |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ubbil porogaraam bu am. |
| `scroll down` · `scroll up 400` | Yëngalal xët wi ci suufu màndarga souris bi. |
| `click` | Bës ci bérabu màndarga bi. Yónnee ak Enter. |
| `type Hello` | Bind “Hello” ci porogaraam buy dox. |
| `press primary+a` | Yónnee Command+A ci Mac walla Ctrl+A ci Windows ak Linux. |
| `label Salaam` · `label Look here` | Wone benn màndarga bu yàggul. |
| `screenshot` | Weccil li nga duppi ak nataalu seetu bi. |
| `record 3` | Denc WebM bu amul baat ci Movies walla Videos. Tànnal 1–15 saa. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Bësal **Stop** ci barr bi walla ci bérabu màndarga yi ngir taxawal séddoo laata ngay bind. <kbd>Esc</kbd> dafay taxawal liggéey su gàttal bi doxee. Bës ko beneen yoon ci benn saa ngir nëbb barr bi. Ci Hyprland, tëral [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) walla tambali `opensky --stop`. Li mu jëf ba noppi du dellu ginnaaw.

## Jënd ak sa baat

Ci wideo bi Opensky gis na Instax Mini 13 bu roos ci JB Hi-Fi, ubbi xalaati jëfandikukat yi, teg kamera bi ci pañe bi ba ñu ko ko waxee. Nattu bi ci Linux ak GPT-6.3 Astra ak **Fast** jël na 73 saa. Ñu wàññi négandiku yi, dolli leeral ak misik.

[![Jënd ak sa baat · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Jënd ak sa baat · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → nataalu biro bu bees](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → nataalu biro bu bees**](https://anilkumara9.github.io/astradesk/#stargazing)

### Palanteeri Opensky

| Ndigeel | Voice |
| --- | --- |
| ![Ndigeel](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Tànnal jokkoo

| Jokkoo | Naka lay doxe |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Tànnal **Sign in** walla tambali `codex login`. Boo noppee wax, dina yónnee dogu baat ak nataal. Ci model yi nangu, **Fast** ak **Ultrafast** wàññi nañu négandiku 360 ba 260 ms te mën nañu jël sa cér ci Codex gën a bari. Su laaj bi antuwul du dem ci peyu API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Dina yónnee baat ak seetu bu njëkk bi bu lay déglu. Jëfandikool `gemini-4-live` ak caabi Google walla `google/gemini-3.8-live` ak caabi OpenRouter bu am sañ-sañu realtime (alpha). Ci bind kese, nataal yi deñuy dem bu soxla amee. |
| OpenAI API · Realtime | Jëfandikool caabi OpenAI API bu am Realtime. `gpt-realtime-2.1` moo jiitu. Jéemal mini ngir ndigeel yu gàtt. Nataal dina dem boo tàmbalee wax, te dina dem beneen bu seetu bi soppeekoo. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Dugal caabi gateway, tànnal `google/gemini-4-neon-fast`, model buy nangu nataal ak jumtukaay, walla ID `provider/model`. Fast dafa gën a seer. Whisper dafay bind baat bi ci sa ordinatër. Vercel ak joxekatu model bi dañuy jot mbind mi ak nataal yi ñu soxla. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` moo jiitu bu amee. Tànnal model buy nangu nataal ak jumtukaay. **Voice** dina nangu dogu baat. OpenRouter ak joxekat bi dinañu jot laaj bi. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Dugal caabi yi ci **Settings → Connection** walla ci variable yi laata ngay tàmbali. Ñaari jokkooy OpenRouter dañuy bokk benn caabi. Soppiku joxekat dina tax déglu gu otomatik taxaw. Tëjal cloud bi ci [Ollama](https://ollama.com/download), tambali `ollama pull qwen3-vl:2b-instruct`, tànnal model bi ci `127.0.0.1:11434`. Ci [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ci Mac walla Windows, yebal model bu xam nataal ni Qwen4. Tëjal séddoo ci reso bi, bàyyil API ci `127.0.0.1:8080` te bës **Refresh**.

## Model yi dox ci ordinatër bi

Bu nga yebbee model yi, mën nañu dox te internet amul. Ngir baat ci Ollama, Studio walla Vercel, jëfandikool Whisper bu nekk ci kóodu Studio. Soxla nga Node.js 22.18+ walla 24, CMake, C++, curl ak tar. Samp bi dafay yebbi `base` bu am làkk yu bari (148 MB). Dollil `--small` ci samp bi ngir model bu 488 MB. Bàyyil server bi mu dox, bës **Refresh** te seet **Whisper ready**. Ndigeel bu am ci ordinatër bi bu ñu xamee bu wóor du laaj modelu nataal. Whisper bii amul kóodu Wolof. Bindal walla tànn modelu baat bu dégg Wolof.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** dafay jëfandikoo server MiniCPM-o 4.5 ci ordinatër bi (lu tollu ci 6.8 GB). Dafay jot baat ak benn nataal saa su nekk doonte nga noppi, te dafay tontu ci mbind. Ngir bës walla bind ak baat, jëfandikool modelu nataal ak Whisper. Tambalil ndigeel yii ci dosiye Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Sutura

Gemini Live ak MiniCPM Live dañuy séddoo mikrofóŋ ak seetu bu njëkk bi doonte nga noppi. MiniCPM dafay liggéey ci ordinatër bi, te mën na bàyyi dencukaay yu ñu def ngir ab diir su daggee. **Listen automatically on launch** dina séddoo boo ubbee porogaraam bi. Tëjal palanteeri sutura te seet bépp jëf. Model bi mën na tànn bérab bu baaxul walla jàpp mbindu xët wi ni ndigeel.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Gaawaayu tontu

Ci nattu bi, melo bi soppeeku na ci baxa ba xonq ci diggu wax ji. Juróom ñetti tontu yi ñépp wax nañu xonq. Diiru jokkoo ak li dale ci jeexitu wax ji ba ci laaj jëf bu njëkk 0.83 ak 1.31 s ci Gemini 4 Live, 3.47 ak 1.16 s ci Gemini 3.8 Live bu OpenRouter. Ñu nattul diiru bës bi. Gemini mën na yónnee [benn nataal ci saa su nekk](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Nattu [Skydive](https://learn.chatgpt.com/docs/features/skydive) dafay natt gis soppiku ak bës.

Ci M3 Max bu am 48 GB, Whisper bu waaj na laaj yëngal xët wi 369 ms gannaaw baat bu mujj bi, 309 ms bi ñu ko defaatee. Soxlawul nataal. `label` am na diiru digg bu 7.7 ms ci 20 nattu. Tablo bi lim na juróom ñaari jéem ci model bu nekk, dale ci nataal ci memwaar ba ci seet màndarga. MiniCPM xam na melo mu bees juróom benni yoon ci juróom benn, 1.31 s ci digg. Ci beneen nattu Memory Saver wàññi na memwaar bu ëpp 11.47 ba 9.89 GiB.

| Model buy xam nataal | Diiru digg | Màndarga yu dal ci bérab bi |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Njëg

Opensky amul pey. Ndigeel ak model yi dox ci ordinatër bi amuñu peyu API. ChatGPT dafay jëfandikoo sa cér ci Codex. Njëgu USD yi dañuy lim 30 ndigeel yu 6 saa ci waxtu, benn jëf ak toppandoo ci ndigeel bu nekk, ak jokkoo bu bees ci ñetti ndigeel. Layi Gemini Live yi wuute nañu ci diiru séddoo.

| Jokkoo | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Saafara jafe-jafe

Su limu model yi neen, tambalil server bi te bës **Refresh**. Boo gisee **Text only**, seetal Whisper ak sañ-sañu mikrofóŋ. Ci Mac ubbiwaatal gannaaw sañ-sañ yi. Ci Linux seetal jumtukaayi biro bi ak bérabu màndarga yi, te ubbi Secret Service walla KWallet ngir denc caabi. Taxawal boo bësee bérab bu baaxul. Génnel model yu mag yi ci memwaar su MiniCPM mënta dox.

## Defar Opensky ak kóod bi

Jëfandikool Node.js 24 ak npm. Ci Linux sampal [jumtukaayi biro bi](../linux.md) ba noppi.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Tambalil `npm run check` ngir nattu yu soxlawul internet, `npm run smoke` ngir nattu seetu bi, ak `npm run test:local -- ollama` ngir model ci ordinatër bi. `npm run pack` ak `npm run dist -- --publish never` dañuy defar pake yi. `npm run test:gemini` mën na indi peyu API.

## Wall ak sañ-sañ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky liggéey bu moom boppam la ci sañ-sañu MIT. Mën nga ko jëfandikoo, soppi walla am sa royu bopp. Soxlawul kont Opensky walla server bu sutura. Model ak sarwiisi ñeneen am nañu seen sàrt. Sañ-sañu bind 2026 Saad Kamal ak ñi jàppale ci Opensky.
