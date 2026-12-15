[← Lipuo](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Sesotho

Opensky ke lenaneo la teko la khoutu e bulehileng le susumelitsoeng ke [OpenAI Skydive](https://openai.com/index/meet-skydive/). Laola k’homphieutha ka lentsoe kapa mongolo.

Opensky e bula mananeo, e tobetsa, e thaepa lifensetereng tsa macOS, Windows le Linux. Pitsong ea video e re “Mpontše konopo ea ho khutsisa”. Lebelo la pontšo ea Skydive le susumelitse teko ena ka li-API tsa sechaba. Lenaneo, liteko le liphutheloana li entsoe ho Codex ka [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Ikhethele moetso oo u o sebelisang.

## Khoasolla

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sistimi | Khoasolla | Ho kenya |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Bula DMG ’me u hulele Opensky ho **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Qala `Setup.exe`. Ha u sebelisa ZIP, ntša foldara kaofela ’me u bule `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Kenya [lisebelisoa tsa desktophong](../linux.md), ntša lifaele ’me u qale `./opensky`. Ho qala AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Liphutheloana tsa Mac le Windows li tekennoe. Apple e netefalitse lenaneo la Mac le setšoantšo sa diski. X11 e sebelisa `xdotool`. Ho Omarchy latela tataiso ea Hyprland bakeng sa bara e phaphametseng le likhaoletso. Hyprland ea lekoa ’me e hloka skrine se le seng se sebetsang.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Hlahloba lintlafatso ho **Settings → Preferences → Check for Updates** kapa tereing. Ha u batla, bulela **Check GitHub daily for updates**. Ho Mac le Linux AppImage, kenya lintlafatso ka har’a lenaneo. Ntlafatsa sephutheloana sa tar.gz ka letsoho.

## Qala ho sebelisa

1. Ntle le ak’haonte, khetha **Skip for now**, ngola `label Lumela` ebe u tobetsa <kbd>Enter</kbd>. “Lumela” e tla hlaha.
2. Bakeng sa lentsoe kapa lipotso tsa skrine, bula **Settings → Connection**. Khetha **Voice** kapa **Live audio + video**. Ka senotlolo sa Google AI Studio khetho ea pele ke Gemini 4 Live. Opensky e ka fumana le ho kena ha ChatGPT ka Codex. Khetha **Continue → Check all permissions**. Ho Mac lumella **Accessibility** le **Screen Recording** ’me u bule hape ha ho hlokahala. Lumella **Microphone** bakeng sa lentsoe. Windows ha e laole lifensetere tse nang le tumello ea motsamaisi. Linux e hlahloba lisebelisoa.
3. Khetha **Start listening** kapa **Use text only**. Bakeng sa mongolo khetha **Save changes**. Mofani le mohlala li hlaha ka tlaase ho sebaka sa ho kenya mongolo. Bula bara ka <kbd>Ctrl</kbd> + <kbd>Space</kbd> kapa **Show Opensky** tereing. Bara e ipata ha e sebetsa. Sheba **Preferences** bakeng sa tsela e khaoletsang.

Ho Mac khetha **Settings → Permissions → Microphone → Allow**. Ha tumello e hanetsoe, lumella Opensky ho **Privacy & Security → Microphone** ho macOS, koala lenaneo ka ho feletseng ’me u le qale hape.

### Sebelisa puo ea hao

Bula **Settings → Connection → Language**. Sebelisa **Automatic** ho fetola lipuo kapa khetha Sesotho bakeng sa litaelo tse khutšoanyane le likarabo. Ngola `Ho bonahala eng?` ka mohlala o utloisisang Sesotho. Litaelo tse ka tlase li sebetsa ntle le mohlala.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Litaelo tsa lehae

| Taelo | Sephetho |
| --- | --- |
| `open calculator` · `open files` · `open browser` | E bula lenaneo le fumanehang. |
| `scroll down` · `scroll up 400` | E tsamaisa leqephe tlas’a sesupa. |
| `click` | E tobetsa moo sesupa se leng teng. Romela ka Enter. |
| `type Hello` | E ngola “Hello” lenaneong le sebetsang. |
| `press primary+a` | E romela Command+A ho Mac kapa Ctrl+A ho Windows le Linux. |
| `label Lumela` · `label Look here` | E bontša letšoao la nakoana. |
| `screenshot` | E beha setšoantšo sa skrine sebakeng sa se neng se kopilitsoe. |
| `record 3` | E boloka WebM e khutsitseng ho Movies kapa Videos. Khetha metsotsoana e 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tobetsa **Stop** bareng kapa tereing ho emisa ho arolelana pele u thaepa. <kbd>Esc</kbd> e emisa mosebetsi haeba tsela e khaoletsang e sebetsa. Tobetsa hape ka motsotsoana ho pata bara. Ho Hyprland seta [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) kapa sebelisa `opensky --stop`. Liketso tse seng li entsoe li sala joalo.

## Reka ka lentsoe

Pontšong Opensky e fumane Instax Mini 13 e pinki ho JB Hi-Fi, ea bula maikutlo a bareki, ea kenya kh’amera ka kariking ha e kōptjoa. Teko ho Linux ka GPT-6.3 Astra le **Fast** e nkile metsotsoana e 73. Ho ema ho khutsufalitsoe, ho kentsoe lentsoe le ’mino.

[![Reka ka lentsoe · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Reka ka lentsoe · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → setšoantšo se secha sa bokamorao](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → setšoantšo se secha sa bokamorao**](https://anilkumara9.github.io/astradesk/#stargazing)

### Lifensetere tsa Opensky

| Taelo | Voice |
| --- | --- |
| ![Taelo](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Khetha khokahanyo

| Khokahanyo | Mokhoa le litlhoko |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Khetha **Sign in** kapa u sebelise `codex login`. Molumo le setšoantšo li romeloa ha u khefutsa. Ho mehlala e loketseng, **Fast** le **Ultrafast** li fokotsa khefu ho tloha ho 360 ho ea ho 260 ms ’me li ka sebelisa kabelo e khōloanyane ea Codex. Ho hlōleha ha ho fetole tefo ho API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | E romela maekrofono le skrine se seholo nakong ea ho mamela. Sebelisa `gemini-4-live` ka senotlolo sa Google kapa `google/gemini-3.8-live` ka senotlolo sa OpenRouter se nang le realtime (alpha). Ka mongolo litšoantšo li romeloa ha li hlokahala. |
| OpenAI API · Realtime | Sebelisa senotlolo se seng sa OpenAI API se nang le Realtime. Mohlala oa pele ke `gpt-realtime-2.1`. Leka mini bakeng sa litaelo tse khutšoanyane. Setšoantšo se romeloa qalong ea ho bua le hape haeba skrine se fetoha. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Kenya senotlolo sa gateway. Khetha `google/gemini-4-neon-fast` kapa mohlala oa litšoantšo le lisebelisoa, kapa ID ea `provider/model`. Fast e theko e phahameng. Whisper e fetola lentsoe hore e be mongolo k’homphieutheng. Vercel le mofani ba fumana mongolo le litšoantšo ha li hlokahala. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Khetho ea pele ke `google/gemini-4-neon` ha e le teng. Khetha mohlala o amohelang litšoantšo le lisebelisoa. **Voice** e amohela karolo ea molumo. OpenRouter le mofani ba fumana kopo. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Kenya linotlolo ho **Settings → Connection** kapa boleng bo loketseng pele u qala. Likhokahanyo tsa OpenRouter li arolelana senotlolo. Ho fetola mofani ho tima ho mamela ka boiketsetso. Tima leru ho [Ollama](https://ollama.com/download), sebelisa `ollama pull qwen3-vl:2b-instruct`, khetha mohlala ho `127.0.0.1:11434`. Ho [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ho Mac kapa Windows, kenya mohlala oa litšoantšo joaloka Qwen4, tima ho arolelana marang-rang, boloka API ho `127.0.0.1:8080`, tobetsa **Refresh**.

## Mehlala e sebetsang k’homphieutheng

Ka mor’a ho khoasolla mehlala, tse sebetsang k’homphieutheng li ka sebetsa ntle le inthanete. Bakeng sa lentsoe ho Ollama, Studio kapa Vercel sebelisa Whisper ho tsoa khoutung ea Studio. Ho hlokahala Node.js 22.18+ kapa 24, CMake, C++, curl le tar. Ho kenngoa `base` ea lipuo tse ngata (148 MB). Kenya `--small` ha u seta bakeng sa 488 MB. Siea seva se matha, tobetsa **Refresh** ’me u shebe **Whisper ready**. Taelo e tšoanang hantle e sebetsa ntle le mohlala oa litšoantšo. Ha puo e le sieo ho Whisper, thaepa kapa khetha mohlala o utloisisang puo eo.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** e sebelisa seva ea lehae ea MiniCPM-o 4.5 (hoo e ka bang 6.8 GB). E nka molumo le setšoantšo motsotsoana o mong le o mong leha u khutsitse. E araba ka mongolo. Ho tobetsa kapa ho thaepa ka lentsoe, sebelisa mohlala oa litšoantšo le Whisper. Sebelisa litaelo tse latelang ka har’a foldara ea Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Lekunutu

Gemini Live le MiniCPM Live li arolelana maekrofono le skrine se seholo leha u khutsitse. MiniCPM e sebetsa k’homphieutheng, ’me e ka siea lifaele tsa nakoana ha e senyeha. **Listen automatically on launch** e qala ho arolelana ha u bula. Koala lifensetere tsa lekunutu, u shebe mehato. Moetso o ka fosa sepheo kapa oa nka mongolo oa leqephe e le taelo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Lebelo la karabo

Tekong, bokamorao bo ile ba fetoha ho tloha boputsoa ho ea bofubelu nakong ea puo. Likarabo tse robeli li itse bofubelu. Ho hokela le ho fihla kopong ea pele ho tloha pheletsong ea puo ho nkile 0.83 le 1.31 s ho Gemini 4 Live, 3.47 le 1.16 s ho Gemini 3.8 Live ka OpenRouter. Ho tobetsa ha hoa baloa. Gemini e lekanyelitsoe ho [setšoantšo se le seng ka motsotsoana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Teko ea [Skydive](https://learn.chatgpt.com/docs/features/skydive) e lekanya ho bona phetoho le ho tobetsa.

Ho M3 Max ea 48 GB, Whisper e loketseng e kopile ho theosa leqephe ka mor’a 369 ms ho tloha molumong oa ho qetela, le 309 ms lekhetlong le latelang. Ha ho setšoantšo se hlokahalang. `label` e bile le 7.7 ms bohareng ba liteko tse 20. Tafole e akaretsa liteko tse supileng moetsong ka mong, ho tloha setšoantšong memoring ho isa netefatsong ea letšoao. MiniCPM e khethollotse ’mala o mocha litekong tse tšeletseng ho tse tšeletseng, bohareng ba 1.31 s. Tekong e ’ngoe Memory Saver e theotse memori e holimo ho tloha ho 11.47 ho ea ho 9.89 GiB.

| Moetso oa litšoantšo | Nako e bohareng | Matšoao a nepahetseng |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Litšenyehelo

Opensky ke mahala. Litaelo le mehlala ea lehae ha li lefelle API. ChatGPT e sebelisa kabelo ea Codex. Khakanyo ka USD e sebelisa litaelo tse 30 tsa metsotsoana e tšeletseng ka hora, ketso le tlhahlobo ka taelo le seboka se secha ka litaelo tse tharo. Mela ea Gemini Live e fapana ka nako ea ho arolelana.

| Khokahanyo | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ho rarolla mathata

Ha lenane le le feela, qala seva ebe u tobetsa **Refresh**. Ha ho hlaha **Text only**, hlahloba Whisper le tumello ea maekrofono. Ho Mac bula hape ka mor’a tumello. Linux hlahloba lisebelisoa le terei, ’me u bule Secret Service kapa KWallet ho boloka senotlolo. Emisa haeba ho tobetsa ho fosa. Ntša mehlala e meng e meholo memoring haeba MiniCPM e sa kene.

## Haha ka khoutu

Sebelisa Node.js 24 le npm. Ho Linux kenya [lisebelisoa tsa desktophong](../linux.md) pele.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebelisa `npm run check` bakeng sa liteko ntle le inthanete, `npm run smoke` bakeng sa teko ea skrine le `npm run test:local -- ollama` bakeng sa mohlala oa lehae. `npm run pack` le `npm run dist -- --publish never` li haha liphutheloana. `npm run test:gemini` e ka lefisa API.

## Tlatsetso le laesense

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ke projeke e ikemetseng tlas’a laesense ea MIT. U ka e sebelisa, oa e fetola kapa oa etsa kopi ea hao. Ha e hloke ak’haonte ea Opensky kapa seva ea poraefete. Litšebeletso le mehlala e meng li na le lipehelo tsa tsona. Tokelo ea khatiso 2026 Saad Kamal le batlatsetsi ba Opensky.
