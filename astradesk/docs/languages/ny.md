[← Zilankhulo](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Chichewa

Opensky ndi pulogalamu yoyesera ya khodi yotseguka yochokera ku lingaliro la [OpenAI Skydive](https://openai.com/index/meet-skydive/). Lamulirani kompyuta yanu polankhula kapena polemba.

Opensky imatsegula mapulogalamu, kudina ndi kulemba mu macOS, Windows ndi Linux. Pa foni ya vidiyo nenani “Ndisonyeze batani loletsa mawu”. Liwiro la chionetsero cha Skydive linalimbikitsa kuyesa zomwe ma API a anthu onse angathe. Pulogalamuyi, mayeso ndi mapaketi zinapangidwa mu Codex ndi [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Mumasankha mtundu womwe mukufuna.

## Tsitsani pulogalamu

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Makina | Tsitsani pulogalamu | Kuyika |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Tsegulani DMG ndi kukokera Opensky ku **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Yambitsani `Setup.exe`. Pa ZIP, tulutsani chikwatu chonse ndi kutsegula `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Ikani [zida za pa desiki](../linux.md), tulutsani mafayilo ndi kuyambitsa `./opensky`. Kuti muyambitse AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Mapaketi a Mac ndi Windows asainidwa. Apple yatsimikizira pulogalamu ya Mac ndi chithunzi cha disiki. X11 imagwiritsa ntchito `xdotool`. Pa Omarchy tsatirani kalozera wa Hyprland kuti bala iyandame ndi kukhazikitsa njira zachidule. Hyprland ikuyesedwa ndipo imafuna chophimba chimodzi chogwira ntchito.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Onani zosintha mu **Settings → Preferences → Check for Updates** kapena pa thireyi. Ngati mukufuna, yatsani **Check GitHub daily for updates**. Mac ndi Linux AppImage zingathe kuyika zosintha mkati mwa pulogalamuyo. Sinthani paketi ya tar.gz pamanja.

## Kuyamba kugwiritsa ntchito

1. Poyesa popanda akaunti, sankhani **Skip for now**. Lembani `label Moni` ndipo dinani <kbd>Enter</kbd>. “Moni” ioneka pa sikirini.
2. Kuti mulankhule kapena kufunsa za chophimba, tsegulani **Settings → Connection** ndipo sankhani **Voice** kapena **Live audio + video**. Ndi kiyi ya Google AI Studio, Gemini 4 Live imabwera poyamba. Opensky ikhoza kupeza kulowa kwa ChatGPT mu Codex. Dinani **Continue → Check all permissions**. Pa Mac lolani **Accessibility** ndi **Screen Recording**, kenako tsegulaninso mukafunsidwa. Lolani **Microphone** pa mawu. Windows siyilamulira mawindo okhala ndi ufulu wa woyang’anira. Linux imayang’ana zida.
3. Sankhani **Start listening** kapena **Use text only**. Pa mtundu wolemba, dinani **Save changes**. Wopereka ndi mtundu amaoneka pansi pa malo olembera. Tsegulani bala ndi <kbd>Ctrl</kbd> + <kbd>Space</kbd> kapena **Show Opensky** pa thireyi. Bala imabisika pogwira ntchito. Yang’anani **Preferences** ngati pali vuto ndi njira yachidule.

Pa Mac, sankhani **Settings → Permissions → Microphone → Allow**. Ngati chilolezo chakanidwa, lolani Opensky mu **Privacy & Security → Microphone** ya macOS, tulukani mu pulogalamuyi ndi kuitsegulanso.

### Gwiritsani ntchito chilankhulo chanu

Tsegulani **Settings → Connection → Language**. **Automatic** imasintha zilankhulo, kapena sankhani Chichewa. Yesani `Kodi pa sikirini pali chiyani?` ndi mtundu womva Chichewa. Malamulo ali pansipa amagwira ntchito popanda mtundu wa AI.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Malamulo a m’kompyuta

| Lamulo | Zotsatira |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Imatsegula pulogalamu yomwe ilipo. |
| `scroll down` · `scroll up 400` | Imasuntha pansi pa cholozera. |
| `click` | Imadina pomwe pali cholozera. Tumizani ndi Enter. |
| `type Hello` | Imalemba “Hello” mu pulogalamu yogwira. |
| `press primary+a` | Imatumiza Command+A pa Mac kapena Ctrl+A pa Windows ndi Linux. |
| `label Moni` · `label Look here` | Imaonetsa chizindikiro cha kanthawi. |
| `screenshot` | Imaika chithunzi cha chophimba m’malo mwa zomwe zili m’bolodi lokopera. |
| `record 3` | Imasunga WebM yopanda mawu mu Movies kapena Videos. Sankhani masekondi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dinani **Stop** pa bala kapena pa thireyi kutha kugawana musanalembe. <kbd>Esc</kbd> imayimitsa ntchito ngati njira yachidule ikugwira. Kuyidinanso mkati mwa sekondi kumabisa bala. Pa Hyprland ikani [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) kapena yendetsani `opensky --stop`. Zomwe zinachitika kale zimatsalabe.

## Kugula polankhula

Mu vidiyo Opensky inapeza Instax Mini 13 yapinki ku JB Hi-Fi, inatsegula ndemanga, kenako inaika kamera m’ngolo itapemphedwa. Mayeso pa Linux ndi GPT-6.3 Astra mu **Fast** anatenga masekondi 73. Nthawi yodikirira inadulidwa, ndipo mawu ofotokozera ndi nyimbo zinawonjezedwa.

[![Kugula polankhula · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Kugula polankhula · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → chithunzi chatsopano cha pa desiki](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → chithunzi chatsopano cha pa desiki**](https://anilkumara9.github.io/astradesk/#stargazing)

### Mawindo a Opensky

| Lamulo | Voice |
| --- | --- |
| ![Lamulo](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Sankhani kulumikiza

| Kulumikiza | Mmene zimagwirira ntchito |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Sankhani **Sign in** kapena yendetsani `codex login`. Mukapuma imatumiza kachigawo ka mawu ndi chithunzi. **Fast** ndi **Ultrafast** amachepetsa kupuma kuchokera pa 360 kufika pa 260 ms pa mitundu yogwirizana ndipo angagwiritse ntchito gawo lalikulu la Codex. Pempho likalephera silisintha kupita ku kulipira API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Imatumiza mawu ndi chophimba chachikulu pomvetsera. Gwiritsani ntchito `gemini-4-live` ndi kiyi ya Google kapena `google/gemini-3.8-live` ndi kiyi ya OpenRouter yololedwa realtime (alpha). Polemba zithunzi zimatumizidwa zikafunika. |
| OpenAI API · Realtime | Gwiritsani ntchito kiyi ina ya OpenAI API yokhala ndi Realtime. Chosankhidwa poyamba ndi `gpt-realtime-2.1`. Yesani mini pa malamulo achidule. Imatumiza chithunzi mukayamba kulankhula ndi china chophimba chikasinthidwa. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Ikani kiyi ya gateway ndi kusankha `google/gemini-4-neon-fast`, mtundu wovomereza zithunzi ndi zida, kapena ID ya `provider/model`. Fast ndi yokwera mtengo. Whisper imalemba mawu m’kompyuta. Vercel ndi wopereka mtundu amalandira mawu olembedwa ndi zithunzi zikafunika. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Choyamba ndi `google/gemini-4-neon` ngati ilipo. Sankhani mtundu wolandira zithunzi ndi zida. **Voice** imalandira kachigawo ka mawu. OpenRouter ndi wopereka mtundu amalandira pempho. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Ikani makiyi mu **Settings → Connection** kapena m’malo a pulogalamu musanayambe. Njira ziwiri za OpenRouter zimagawana kiyi. Kusintha wopereka kumazimitsa kumvetsera kokha. Zimitsani mtambo wa [Ollama](https://ollama.com/download), yendetsani `ollama pull qwen3-vl:2b-instruct` ndi kusankha mtundu pa `127.0.0.1:11434`. Mu [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) pa Mac kapena Windows, lowetsani mtundu wa zithunzi ngati Qwen4, zimitsani kugawana pa netiweki, siyani API pa `127.0.0.1:8080` ndi kudina **Refresh**.

## Mitundu yoyenda m’kompyuta

Mukatsitsa mitundu, njira za m’kompyuta zimagwira ntchito popanda intaneti. Mu Ollama, Studio kapena Vercel, ikani Whisper yochokera ku khodi ya Studio kuti mugwiritse ntchito mawu. Mufunika Node.js 22.18+ kapena 24, CMake, C++, curl ndi tar. Kuyika kumatsitsa `base` wa zilankhulo zambiri (148 MB). Onjezani `--small` pa kukhazikitsa kuti mupeze 488 MB. Siyani seva ikuyenda, dinani **Refresh** ndikuona **Whisper ready**. Lamulo lodziwika molondola limagwira ntchito popanda mtundu wa zithunzi. Ngati Whisper ilibe chilankhulo chanu, lembani kapena sankhani mtundu womva chilankhulocho.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** imagwiritsa ntchito MiniCPM-o 4.5 m’kompyuta (pafupifupi 6.8 GB). Imalandira mawu ndi chithunzi pa sekondi iliyonse ngakhale mutakhala chete. Imayankha ndi zolemba. Kuti mudine kapena kulemba ndi mawu, gwiritsani ntchito mtundu wa zithunzi ndi Whisper. Yendetsani malamulo otsatirawa m’chikwatu cha Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Zachinsinsi

Gemini Live ndi MiniCPM Live zimagawana maikolofoni ndi chophimba chachikulu ngakhale muli chete. MiniCPM imagwira m’kompyuta ndipo ingasiye mafayilo a kanthawi ikagwa. **Listen automatically on launch** imayamba kugawana mukatsegula. Tsekani mawindo achinsinsi ndipo yang’anirani zochita zake. Mtundu ungadina polakwika kapena kutenga mawu a pa tsamba ngati malamulo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Liwiro la mayankho

Mu mayeso maziko anasintha kuchokera kubuluu kupita ku wofiira mkati mwa mawu. Mayankho asanu ndi atatu anati wofiira. Kulumikiza ndiponso kuchokera pakutha kwa mawu mpaka pempho loyamba kunatenga 0.83 ndi 1.31 s pa Gemini 4 Live, 3.47 ndi 1.16 s pa Gemini 3.8 Live ya OpenRouter. Kudina sikunawerengedwe. Gemini imatumiza [chithunzi chimodzi pa sekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Mayeso a [Skydive](https://learn.chatgpt.com/docs/features/skydive) amawerenga kuona kusintha ndi kudina.

Pa M3 Max ya 48 GB, Whisper yokonzeka inapempha kusuntha pa 369 ms kuchokera ku mawu omaliza ndi 309 ms pobwereza. Sanafune chithunzi. Nthawi yapakati ya `label` pa mayeso 20 inali 7.7 ms. Tebulo lili ndi mayeso asanu ndi awiri pa mtundu, kuchokera ku chithunzi m’chikumbukiro mpaka kutsimikizira chizindikiro. MiniCPM inazindikira mtundu watsopano ka 6 pa 6, pakati pa 1.31 s. Pa mayeso ena Memory Saver inatsitsa kukumbukira kuchokera pa 11.47 kufika pa 9.89 GiB.

| Mtundu wa zithunzi | Nthawi yapakati | Zizindikiro zolondola |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Mtengo

Opensky ndi yaulere. Malamulo ndi mitundu ya m’kompyuta zilibe mtengo wa API. ChatGPT imagwiritsa ntchito gawo la Codex. Kuyerekezera kwa USD kuli ndi malamulo 30 a masekondi 6 mu ola, chochita ndi kutsatira pa lamulo, ndi gawo latsopano pa malamulo atatu. Mizere ya Gemini Live imasiyana ndi nthawi yogawana.

| Kulumikiza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kuthetsa mavuto

Mndandanda ukakhala wopanda kanthu, yambitsani seva ndi kudina **Refresh**. Mukaona **Text only**, yang’anani Whisper ndi chilolezo cha maikolofoni. Pa Mac tsegulaninso mutapereka chilolezo. Pa Linux yang’anani zida ndi thireyi ndipo tsegulani Secret Service kapena KWallet posunga kiyi. Imani ngati kudina kwayenda kolakwika. Chotsani mitundu ikuluikulu ngati MiniCPM siyiyamba.

## Mangani ndi khodi

Gwiritsani ntchito Node.js 24 ndi npm. Pa Linux yambani ndi [zida za pa desiki](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Yendetsani `npm run check` poyesa popanda intaneti, `npm run smoke` poyesa chophimba, ndi `npm run test:local -- ollama` poyesa mtundu wa m’kompyuta. `npm run pack` ndi `npm run dist -- --publish never` zimamanga mapaketi. `npm run test:gemini` ikhoza kulipiritsa API.

## Thandizo ndi layisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ndi ntchito yodziyimira yokha yokhala ndi layisensi ya MIT. Mungagwiritse ntchito, kusintha kapena kupanga kope lanu. Akaunti ya Opensky kapena seva yachinsinsi sifunika. Mitundu ndi mautumiki ena ali ndi malamulo awo. Ufulu wa olemba 2026 Saad Kamal ndi othandizira Opensky.
