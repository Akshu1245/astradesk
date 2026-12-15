[← Fiteny](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Malagasy

Rindranasa andrana manana kaody misokatra ny Opensky, nalaina hevitra tamin’ny [OpenAI Skydive](https://openai.com/index/meet-skydive/). Baikoy amin’ny feo na soratra ny solosainao.

Manokatra rindranasa, manindry bokotra ary manoratra amin’ny macOS, Windows sy Linux ny Opensky. Mandritra ny antso an-tsary dia teneno hoe “Tondroy ny bokotra fampanginana”. Ny hafaingan’ny fampisehoana Skydive no nanosika hitsapa ny API ampahibemaso. Ny rindranasa, fitsapana sy fonosana dia natao tamin’ny [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) tao amin’ny Codex. Ianao no mifidy ny modely ampiasaina.

## Fampidinana

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Rafitra | Fampidinana | Fametrahana |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Sokafy ny DMG ary tariho mankany amin’ny **Applications** ny Opensky. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Alefaso `Setup.exe`. Raha ZIP no ampiasaina, vahao ny lahatahiry manontolo ary sokafy `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Apetraho ny [fitaovana ho an’ny birao](../linux.md), vahao ny tahiry ary alefaso `./opensky`. Raha hampandeha ny AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Voasonia ny fonosana Mac sy Windows. Nohamarinin’i Apple ny rindranasa Mac sy ny sarin’ny kapila. Ny X11 mampiasa `xdotool`. Ho an’ny Omarchy, araho ny torolalana Hyprland hampitsingevana ny bara sy hametrahana hitsin-dàlana. Andrana ny fanohanana Hyprland ary mitaky seho iray miasa.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Jereo ny fanavaozana amin’ny **Settings → Preferences → Check for Updates** na eo amin’ny faritra fampandrenesana. Alefaso **Check GitHub daily for updates** raha tianao. Azo apetraka ao amin’ny rindranasa ny fanavaozana amin’ny Mac sy Linux AppImage. Havaozy an-tanana ny fonosana tar.gz.

## Fanombohana

1. Raha hanandrana tsy misy kaonty, fidio **Skip for now**. Soraty `label Salama`, tsindrio <kbd>Enter</kbd>. Hiseho ny “Salama”.
2. Ho an’ny feo na fanontaniana momba ny seho, sokafy **Settings → Connection** ary fidio **Voice** na **Live audio + video**. Gemini 4 Live no safidy voalohany amin’ny lakilen’ny Google AI Studio. Mety hahita fidirana ChatGPT ao amin’ny Codex koa i Opensky. Fidio **Continue → Check all permissions**. Amin’ny Mac, omeo **Accessibility** sy **Screen Recording**, sokafy indray raha asaina. Avelao **Microphone** ho an’ny feo. Tsy voafehy amin’ny Windows ny varavarankely manana fahefana ambony. Hamarinin’ny Linux ny fitaovan’ny birao.
3. Fidio **Start listening** na **Use text only**. Ho an’ny modely an-tsoratra fidio **Save changes**. Miseho ambanin’ny saha fanoratana ny mpamatsy sy ny modely. Sokafy amin’ny <kbd>Ctrl</kbd> + <kbd>Space</kbd> na **Show Opensky** eo amin’ny faritra fampandrenesana ny bara. Miafina izy rehefa miasa. Jereo **Preferences** raha misy hitsin-dàlana mifanindry.

Amin’ny Mac, fidio **Settings → Permissions → Microphone → Allow**. Raha nolavina ny alalana, avelao i Opensky ao amin’ny **Privacy & Security → Microphone** an’ny macOS, akatona tanteraka izy ary sokafy indray.

### Ampiasao ny fiteninao

Sokafy **Settings → Connection → Language**. Ampiasao **Automatic** hiovaova fiteny na fidio Malagasy. Andramo `Ahodino midina` amin’ny modely mahazo teny Malagasy. Miasa samirery ireo baiko eto ambany.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Baiko mandeha eo an-toerana

| Baiko | Vokany |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Manokatra rindranasa misy. |
| `scroll down` · `scroll up 400` | Mampikorisa ny eo ambanin’ny fanondro. |
| `click` | Manindry eo amin’ny fanondro. Alefaso amin’ny Enter. |
| `type Hello` | Manoratra “Hello” amin’ny rindranasa miasa. |
| `press primary+a` | Mandefa Command+A amin’ny Mac na Ctrl+A amin’ny Windows sy Linux. |
| `label Salama` · `label Look here` | Maneho marika vetivety. |
| `screenshot` | Manolo ny tabilao fitadidiana amin’ny sary nalaina. |
| `record 3` | Mitahiry WebM tsy misy feo ao amin’ny Movies na Videos. Fidio 1–15 segondra. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tsindrio **Stop** eo amin’ny bara na faritry ny fampandrenesana hampitsahatra fizarana. <kbd>Esc</kbd> mampijanona asa raha mandeha ny hitsin-dàlana. Tsindrio indray ao anatin’ny segondra iray hanafina ny bara. Ao amin’ny Hyprland, ataovy [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) na alefaso `opensky --stop`. Tsy miverina ny asa efa vita.

## Miantsena amin’ny feo

Tao amin’ny lahatsary, nahita Instax Mini 13 mavokely tao amin’ny JB Hi-Fi i Opensky, nanokatra hevitra avy amin’ny mpividy, ary nampiditra azy tao anaty harona rehefa nangatahina. Naharitra 73 segondra ny fitsapana Linux tamin’ny GPT-6.3 Astra sy **Fast**. Nofohezina ny fiandrasana ary nampiana feo sy mozika.

[![Miantsena amin’ny feo · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Miantsena amin’ny feo · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → sary afara vaovao](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → sary afara vaovao**](https://anilkumara9.github.io/astradesk/#stargazing)

### Ny varavarankelin’i Opensky

| Baiko | Voice |
| --- | --- |
| ![Baiko](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Fifidianana fifandraisana

| Fifandraisana | Fomba fiasa sy fepetra |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Fidio **Sign in** na alefaso `codex login`. Rehefa miato ianao dia mandefa ampahan-peo sy sary. Ny **Fast** sy **Ultrafast** mampihena ny fiatoana amin’ny 360 ho 260 ms amin’ny modely manohana azy ary mety hampiasa ampahany betsaka kokoa amin’ny anjara Codex. Tsy mifindra ho azy amin’ny API misy sarany ny fangatahana tsy nahomby. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Mandefa feo sy ny seho voalohany mandritra ny fihainoana. Ampiasao `gemini-4-live` amin’ny lakilen’i Google na `google/gemini-3.8-live` amin’ny lakilen’i OpenRouter afaka mampiasa realtime (alpha). Raha soratra ihany, mandefa sary rehefa ilaina. |
| OpenAI API · Realtime | Ampiasao lakile OpenAI API manokana manana fidirana Realtime. `gpt-realtime-2.1` no safidy voalohany. Andramo mini amin’ny baiko fohy. Mandefa sary rehefa manomboka miteny ianao, ary sary vaovao raha miova ny seho alohan’ny fiatoana. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Ampidiro ny lakilen’ny gateway ary fidio `google/gemini-4-neon-fast`, modely mandray sary sy antso fitaovana, na ID `provider/model`. Ambony kokoa ny sarany Fast. Mamoaka soratra eo amin’ny solosaina i Whisper. Vercel sy ny mpamatsy modely no mandray ny soratra sy ny sary ilaina. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` no modely voalohany raha misy. Fidio izay mandray sary sy fitaovana. Ny **Voice** mandray ampahan-peo. OpenRouter sy ny mpamatsy no mahazo ny fangatahana. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Ampidiro ao amin’ny **Settings → Connection** ny lakile na ampiasao ny toetra miova amin’ny tontolo alohan’ny fanombohana. Mitovy lakile ireo fifandraisana OpenRouter roa. Mamono fihainoana mandeha ho azy ny fanovana mpamatsy. Vonoy ny fampiasana rahona ao amin’ny [Ollama](https://ollama.com/download), alefaso `ollama pull qwen3-vl:2b-instruct`, fidio ny modely ao amin’ny `127.0.0.1:11434`. Ao amin’ny [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) amin’ny Mac na Windows, ampidiro modely mahita sary toy ny Qwen4. Vonoy ny fizarana tambajotra, avelao ny API eo amin’ny `127.0.0.1:8080` ary tsindrio **Refresh**.

## Modely eo amin’ny solosaina

Rehefa azo ireo modely dia miasa tsy misy aterineto. Ho an’ny feo ao amin’ny Ollama, Studio na Vercel, ampiasao ny Whisper avy amin’ny kaody Studio. Ilaina Node.js 22.18+ na 24, CMake, C++, curl sy tar. Alaina ny `base` amin’ny fiteny maro (148 MB). Ampio `--small` amin’ny fametrahana ho an’ny modely 488 MB. Avelao mandeha ny lohamilina, tsindrio **Refresh** ary jereo **Whisper ready**. Miasa tsy mandefa sary ny baiko eo an-toerana fantatra tsara. Raha tsy mahazo ny fiteninao i Whisper, manorata na fidio modely mahay azy.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** mampiasa MiniCPM-o 4.5 eo an-toerana (eo amin’ny 6.8 GB). Mandray feo sy sary isaky ny segondra na mangina aza ianao, ary mamaly an-tsoratra. Ho an’ny fanindriana sy fanoratana amin’ny feo dia ampiasao modely mahita sary sy Whisper. Alefaso ao amin’ny lahatahiry Studio ireto baiko manaraka ireto.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Tsiambaratelo

Mizara mikrô sy seho voalohany i Gemini Live sy MiniCPM Live na mangina aza ianao. Eo amin’ny solosaina no iasan’i MiniCPM, ary mety hisy rakitra vonjimaika raha tapaka tampoka. **Listen automatically on launch** manomboka mizara raha vao misokatra. Akatona ny varavarankely manokana ary araho maso ny asa. Mety hisafidy bokotra diso ny modely na handray soratra anaty pejy ho baiko.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Hafainganam-pamaliana

Nandritra ny fitsapana niova avy amin’ny manga ho mena ny ambadika rehefa niteny. Valiny valo samy nilaza hoe mena. Ny fotoana fampifandraisana sy avy amin’ny faran’ny feo ka hatramin’ny fangatahana voalohany dia 0.83 sy 1.31 s ho an’ny Gemini 4 Live, 3.47 sy 1.16 s ho an’ny Gemini 3.8 Live tamin’ny OpenRouter. Tsy tafiditra ny fanindriana. Iray [isaky ny segondra](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ny sary azon’i Gemini alefa. Ny [Skydive](https://learn.chatgpt.com/docs/features/skydive) mandrefy ny fahitana fiovana sy ny fanindriana.

Tamin’ny M3 Max misy 48 GB, nangataka fampikorisana tao anatin’ny 369 ms avy amin’ny feo farany ny Whisper vonona, sy 309 ms tamin’ny famerenana. Tsy nilaina ny sary. 7.7 ms ny afovoan’ny fitsapana `label` 20. Tafiditra ao amin’ny tabilao ny andrana fito isaky ny modely, manomboka amin’ny sary ao amin’ny fitadidiana ka hatramin’ny fanamarinana ny marika. Nahita loko vaovao inenina tamin’ny enina ny MiniCPM, tamin’ny 1.31 s afovoany. Tamin’ny andrana hafa, nidina avy amin’ny 11.47 ho 9.89 GiB ny tampon’ny fitadidiana tamin’ny Memory Saver.

| Modely mahita sary | Fotoana afovoany | Marika tao amin’ny tanjona |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Sarany

Maimaim-poana ny Opensky. Tsy misy sarany API ny baiko sy modely eo an-toerana. Mampiasa ny anjara Codex ny ChatGPT. Ny tombana USD dia baiko 30 maharitra enina segondra isan’ora, hetsika sy fanarahana isaky ny baiko, ary fivoriana vaovao isaky ny baiko telo. Ny faharetan’ny fizarana no maha samy hafa ireo andalana Gemini Live.

| Fifandraisana | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Famahana olana

Raha foana ny lisitra, alefaso ny lohamilina ary tsindrio **Refresh**. Raha **Text only** no hita, jereo Whisper sy ny fahazoan’ny mikrô miasa. Amin’ny Mac sokafy indray rehefa avy nanome alalana. Amin’ny Linux jereo ireo fitaovana sy ny faritra fampandrenesana, sokafy Secret Service na KWallet hitahirizana lakile. Atsaharo raha diso toerana ny fanindriana. Esory ny modely lehibe hafa raha tsy miditra i MiniCPM.

## Fananganana avy amin’ny kaody

Ampiasao Node.js 24 sy npm. Amin’ny Linux apetraho aloha ireo [fitaovana ho an’ny birao](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Ampiasao `npm run check` amin’ny endriky ny kaody sy fitsapana tsy mila aterineto, `npm run smoke` amin’ny fitsapana an-tsary, ary `npm run test:local -- ollama` amin’ny modely eo an-toerana. `npm run pack` sy `npm run dist -- --publish never` mamorona fonosana. Mety handoa API ny `npm run test:gemini`.

## Fandraisana anjara sy fahazoan-dalana

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Tetikasa mahaleo tena manana fahazoan-dalana MIT i Opensky. Azonao ampiasaina, ovana na anaovana dika manokana. Tsy ilaina ny kaonty Opensky na mpizara manokana. Manana fitsipika manokana ny tolotra sy modely avy amin’ny hafa. Zon’ny mpamorona 2026 Saad Kamal sy ny mpandray anjara amin’i Opensky.
