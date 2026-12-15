[← Afaanota](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Afaan Oromoo

Opensky sagantaa yaalii koodiin isaa banaa ta’ee fi yaada [OpenAI Skydive](https://openai.com/index/meet-skydive/) irraa maddeedha. Sagaleedhaan ykn barreessuun kompiitara keessan to’adhaa.

Opensky macOS, Windows fi Linux irratti sagantaalee bana, cuqaasa, foddaawwan keessattis barreessa. Waamicha viidiyoo irratti “Qabduu sagalee cufu na agarsiisi” jedhaa. Saffisni agarsiisa Skydive API uummataaf banaa ta’een itti dhiyaachuun ni danda’amaa kan jedhu qorachuuf kakaase. Sagantaan, yaalii fi paakeejjiin Codex keessatti [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dhaan hojjetaman. Moodeela ofii keessanii filadhaa.

## Buufadhaa

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sirna | Buufadhaa | Fe’uu |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG banaatii Opensky gara **Applications** harkisaa. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | `Setup.exe` kaasaa. ZIP yoo filattan, galmee guutuu baasuun `Opensky.exe` banaa. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | [Meeshaalee deeskitooppii](../linux.md) fe’aa, faayila hiikaatii `./opensky` kaasaa. AppImage kaasuuf (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Paakeejjiin Mac fi Windows mallatteeffaman. Apple sagantaa Mac fi fakkii diskii mirkaneesse. X11 `xdotool` fayyadama. Omarchy irratti qajeelfama Hyprland hordofaa, barruu ol kaasuuf fi furtuu gabaabaa qindeessuuf. Deeggarsi Hyprland yaalii irra jira, iskiriinii hojii irra jiru tokko barbaada.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Haaromsa **Settings → Preferences → Check for Updates** ykn bakka mallattoolee sirnaa keessaa ilaalaa. Yoo barbaaddan **Check GitHub daily for updates** banaa. Mac fi Linux AppImage haaromsa keessaa fe’uu danda’u. Paakeejjii tar.gz harkaan haaromsaa.

## Jalqaba itti fayyadamaa

1. Herrega malee yaaluuf **Skip for now** filadhaa. `label Akkam` barreessaatii <kbd>Enter</kbd> tuqaa. “Akkam” iskiriinii irratti mul’ata.
2. Sagaleedhaan ajajuuf ykn waa’ee iskiriinii gaafachuuf **Settings → Connection** banaatii moodeela **Voice** ykn **Live audio + video** filadhaa. Furtuu Google AI Studio waliin Gemini 4 Live filannoo jalqabaa dha. Opensky seensa ChatGPT kan Codex beekuu danda’a. **Continue → Check all permissions** filadhaa. Mac irratti **Accessibility** fi **Screen Recording** hayyamaa, yoo gaafatamtan deebisaa banaa. Sagaleef **Microphone** hayyamaa. Windows foddaawwan hayyama bulchaa qaban hin to’atu. Linux meeshaalee deeskitooppii sakatta’a.
3. **Start listening** ykn **Use text only** filadhaa. Moodeela barreeffamaaf **Save changes** tuqaa. Dhiyeessaa fi moodeelli bakka galmee jala mul’atu. <kbd>Ctrl</kbd> + <kbd>Space</kbd> ykn **Show Opensky** fayyadamuun barruu banaa. Hojii irratti barruun ni dhokata. Yoo furtuun gabaabaan walitti bu’e **Preferences** ilaalaa.

Mac irratti **Settings → Permissions → Microphone → Allow** filadhaa. Hayyamni yoo didame, macOS keessatti **Privacy & Security → Microphone** jalatti Opensky hayyamaa. Sagantaa guutummaatti cufaa deebisaa banaa.

### Afaan keessan fayyadamaa

**Settings → Connection → Language** banaa. Afaan jijjiiruuf **Automatic** filadhaa ykn Afaan Oromoo filadhaa. Moodeela Afaan Oromoo hubatuun `Iskiriinii irratti maaltu mul’ata?` yaalaa. Ajajoonni armaan gadii moodeela malee hojjetu.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Ajajoota kompiitaraa

| Ajaja | Bu’aa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Sagantaa jiru bana. |
| `scroll down` · `scroll up 400` | Bakka xiyyi jiru irratti iskiriinii siqsa. |
| `click` | Bakka xiyyi jiru cuqaasa. Enter tuquun ergaa. |
| `type Hello` | Sagantaa hojii irra jiru keessatti “Hello” barreessa. |
| `press primary+a` | Mac irratti Command+A, Windows fi Linux irratti Ctrl+A erga. |
| `label Akkam` · `label Look here` | Barreeffama yeroo gabaabaa agarsiisa. |
| `screenshot` | Qabiyyee kilipboordii fakkii iskiriiniitiin bakka buusa. |
| `record 3` | WebM sagalee hin qabne Movies ykn Videos keessatti ol kaa’a. Sekondii 1–15 filadhaa. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Qoodinsa dhaabuuf barruu ykn bakka mallattoolee sirnaa keessaa **Stop** tuqaa. Furtuun gabaabaan yoo hojjete, <kbd>Esc</kbd> hojii dhaaba. Sekondii tokko keessatti irra deebi’anii tuquun barruu dhoksa. Hyprland irratti [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) qindeessaa ykn `opensky --stop` kaasaa. Gocha raawwatame duubatti hin deebisu.

## Sagaleedhaan bituu

Agarsiisa keessatti Opensky Instax Mini 13 halluu roosii JB Hi-Fi irraa argate, yaada bittootaa bane, gaafatamnaan gara saanduqa bittaatti dabale. Yaaliin Linux irratti GPT-6.3 Astra fi **Fast** waliin sekondii 73 fudhate. Yeroon eegumsaa gabaabbate, ibsi sagalee fi muuziqaan itti dabalaman.

[![Sagaleedhaan bituu · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Sagaleedhaan bituu · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → fakkii duubbee deeskitooppii haaraa](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → fakkii duubbee deeskitooppii haaraa**](https://anilkumara9.github.io/astradesk/#stargazing)

### Foddaawwan Opensky

| Ajaja | Voice |
| --- | --- |
| ![Ajaja](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Walqunnamtii filadhaa

| Walqunnamtii | Hojii fi wanta barbaachisu |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** filadhaa ykn `codex login` kaasaa. Sagalee fi fakkii erga yeroo gabaabaa callistanii booda erga. Moodeela deeggaru irratti **Fast** fi **Ultrafast** yeroo eegumsaa 360 irraa 260 ms godhu, qooda Codex dabalataa fayyadamuu danda’u. Gaaffiin kufe kaffaltii APItti ofumaan hin ce’u. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Yeroo dhaggeeffatu sagalee fi iskiriinii jalqabaa erga. `gemini-4-live` furtuu Google waliin ykn `google/gemini-3.8-live` furtuu OpenRouter hayyama realtime (alpha) waliin fayyadamaa. Barreeffama qofaan fakkiin yeroo barbaachisu ergamee deema. |
| OpenAI API · Realtime | Furtuu OpenAI API addaa kan Realtime hayyamame fayyadamaa. Filannoon jalqabaa `gpt-realtime-2.1` dha. Ajaja gabaabaaf mini yaalaa. Yeroo dubbachuu jalqabdan fakkii erga, iskiriiniin yoo jijjiirame kan biraa erga. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Furtuu gateway galchaa, `google/gemini-4-neon-fast`, moodeela fakkii fi meeshaa fudhatu, ykn ID `provider/model` filadhaa. Fast gatii olaanaa qaba. Whisper sagalee kompiitara irratti barreessa. Vercel fi dhiyeessaan moodeelaa barreeffama fi fakkii barbaachisu argatu. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Yoo jiraate `google/gemini-4-neon` jalqabatti filata. Moodeela fakkii fi meeshaalee fudhatu filadhaa. **Voice** kutaa sagalee fudhata. OpenRouter fi dhiyeessaan moodeelaa gaaffii argatu. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Furtuu **Settings → Connection** keessatti galchaa ykn dura jijjiiramaa sirnaa fayyadamaa. Walqunnamtiin OpenRouter lamaan furtuu tokko fayyadamu. Dhiyeessaa jijjiiruun dhaggeeffannaa ofumaan cufa. [Ollama](https://ollama.com/download) irratti duumessa cufaa, `ollama pull qwen3-vl:2b-instruct` kaasaa, moodeela `127.0.0.1:11434` irratti filadhaa. [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) Mac ykn Windows irratti Qwen4 fakkaatu fe’aa, qoodinsa neetworkii cufaa, API `127.0.0.1:8080` irratti dhiisaa, **Refresh** tuqaa.

## Moodeelota kompiitaraa

Moodeelota buufattanii booda interneetii malee ni hojjetu. Ollama, Studio ykn Vercel irratti sagaleef Whisper koodii Studio keessaa fayyadamaa. Node.js 22.18+ ykn 24, CMake, C++, curl fi tar barbaachisu. Fe’iinsi `base` afaanota hedduu qabu (148 MB) buusa. 488 MB filachuuf fe’iinsa irratti `--small` dabalaa. Sarvarii banaa dhiisaa, **Refresh** tuquun **Whisper ready** mirkaneeffadhaa. Ajajni gabaabaan sirriitti beekame moodeela fakkii hin waamu. Whisper afaan keessan yoo hin qabne, barreessaa ykn moodeela sagalee afaanicha hubatu filadhaa.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** sarvarii MiniCPM-o 4.5 kompiitara keessan irratti fayyadama (gara 6.8 GB). Callistanii illee sekondii tokkoon tokkoon sagalee fi fakkii fudhata, barreeffamaan deebisa. Sagaleedhaan cuqaasuu fi barreessuuf moodeela fakkii fi Whisper fayyadamaa. Ajajoota itti aanan galmee Studio keessaa kaasaa.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Iccitii

Gemini Live fi MiniCPM Live callistanii illee maayikiroofonii fi iskiriinii jalqabaa qoodu. MiniCPM kompiitara keessa hojjeta, yeroo addaan citu faayila yeroodhaa dhiisuu danda’a. **Listen automatically on launch** yeroo banaa qoodinsa jalqaba. Foddaawwan iccitii cufaa, gocha hunda ilaalaa. Moodeelli bakka dogoggoraa filachuu ykn barruu fuulaa akka ajajaatti dubbisuu danda’a.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Saffisa deebii

Yaalii iskiriinii keessatti yeroo dubbii gidduutti duubni cuquliisa irraa gara diimaa jijjiirame. Deebiin saddeettanuu diimaa jedhan. Yeroon walqunnamtii fi xumura dubbii irraa hanga gaaffii gochaatti Gemini 4 Live irratti 0.83 fi 1.31 s, Gemini 3.8 Live OpenRouter irratti 3.47 fi 1.16 s ture. Cuqaasni hin lakkaa’amne. Gemini [sekondiitti fakkii tokko](https://aistudio.google.com/docs/live-api/capabilities#sending-video) erga. Yaaliin [Skydive](https://learn.chatgpt.com/docs/features/skydive) jijjiirama arguu fi cuqaasuu safara.

M3 Max 48 GB irratti Whisper qophaa’e sagalee dhumaa irraa hanga ajaja siqsuutti 369 ms, irra deebi’uun 309 ms fudhate. Fakkiin hin barbaachisne. Yaalii `label` 20 keessatti giddu galeessi 7.7 ms ture. Gabateen moodeela tokkoof yaalii torba, fakkii yaadannoo keessaa hanga mallattoo mirkaneessuutti qabata. MiniCPM yaalii ja’a keessaa ja’aan halluu haaraa adda baase, giddu galeessaan 1.31 s. Yaalii biraa keessatti Memory Saver faayidaa yaadannoo 11.47 irraa 9.89 GiBtti gadi buuse.

| Moodeela fakkii | Yeroo giddu galeessaa | Mallattoo sirrii |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Baasii

Opensky bilisa. Ajajootaa fi moodeelota kompiitaraa irratti kaffaltiin API hin jiru. ChatGPT qooda Codex fayyadama. Tilmaamni USD sa’atti ajaja 30 kan sekondii ja’aa, ajajatti gocha fi hordoffii tokko, ajaja sadiitti yeroo hojii haaraa lakkaa’a. Sararoonni Gemini Live yeroo itti qoodan irratti garaagarummaa qabu.

| Walqunnamtii | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Rakkoo furuu

Tarreen duwwaa yoo ta’e sarvarii kaasaa **Refresh** tuqaa. **Text only** yoo mul’ate Whisper fi hayyama maayikiroofonii mirkaneeffadhaa. Mac irratti hayyama booda deebisaa banaa. Linux irratti meeshaalee fi bakka mallattoolee ilaalaa, furtuu ol kaa’uuf Secret Service ykn KWallet banaa. Cuqaasni yoo dogoggore dhaabaa. MiniCPM yoo hin fe’amne moodeelota gurguddoo biroo yaadannoo keessaa baasaa.

## Koodii madda irraa ijaaruu

Node.js 24 fi npm fayyadamaa. Linux irratti dura [meeshaalee deeskitooppii](../linux.md) fe’aa.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Qorannoo interneetii malee fi bifa koodiif `npm run check`, yaalii iskiriiniif `npm run smoke`, moodeela kompiitaraaf `npm run test:local -- ollama` fayyadamaa. `npm run pack` fi `npm run dist -- --publish never` paakeejjii ijaaru. `npm run test:gemini` baasii API fiduu danda’a.

## Gumaacha fi hayyama

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky pirojektii mataa isaa hayyama MIT jalatti jiru. Fayyadamuu, jijjiiruu ykn koppii keessan tolchuu dandeessu. Herregni Opensky ykn sarvariin dhuunfaa hin barbaachisu. Tajaajiltoonni fi moodeelonni biroon seera mataa isaanii qabu. Mirga garagalchuu 2026 Saad Kamal fi gumaachitoota Opensky.
