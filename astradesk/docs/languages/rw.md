[← Indimi](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Ikinyarwanda

Opensky ni porogaramu y’igerageza ifite kode ifunguye, yahumetswe na [OpenAI Skydive](https://openai.com/index/meet-skydive/). Ushobora kuyobora mudasobwa yawe uvuga cyangwa wandika amabwiriza.

Opensky ifungura porogaramu, igakanda kandi ikandika mu madirishya ya macOS, Windows na Linux. Mu kiganiro cya videwo, vuga uti “Nyereka buto yo kuzimya ijwi”. Umuvuduko wa Skydive watumye tugerageza ubushobozi bwa API rusange. Porogaramu, ibizamini n’amapaki byakozwe muri Codex na [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Wihitiramo moderi.

## Kumanura

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sisitemu | Kumanura | Gushyiramo |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Fungura DMG ukurure Opensky uyishyire muri **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Koresha `Setup.exe`. Kuri ZIP, pakurura ububiko bwose ukore `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Shyiramo [ibikoresho bya mudasobwa](../linux.md), upakurure dosiye ukore `./opensky`. Gutangira AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Amadosiye ya Mac na Windows yashyizweho umukono wa mudasobwa. Apple yemeje porogaramu ya Mac n’ishusho ya disiki. X11 ikoresha `xdotool`. Kuri Omarchy kurikiza amabwiriza ya Hyprland kugira ngo umurongo ugume hejuru kandi ushyireho amahinanzira. Hyprland iracyageragezwa kandi ikenera ekara imwe ikora.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Reba ivugurura muri **Settings → Preferences → Check for Updates** cyangwa mu gace ka sisitemu. Niba ubishaka, shyiraho **Check GitHub daily for updates**. Mac na Linux AppImage bishobora gushyiramo ivugurura muri porogaramu. Vugurura pake ya tar.gz ubwawe.

## Gutangiza

1. Kugira ngo uyigerageze nta konti, hitamo **Skip for now**. Andika `label Muraho` ukande <kbd>Enter</kbd>. “Muraho” iragaragara kuri ekara.
2. Ku ijwi cyangwa ibibazo ku ekara, fungura **Settings → Connection**, uhitemo **Voice** cyangwa **Live audio + video**. Gemini 4 Live ni yo ibanza ku rufunguzo rwa Google AI Studio. Opensky ishobora kubona konti ya ChatGPT yinjiye muri Codex. Hitamo **Continue → Check all permissions**. Muri Mac emerera **Accessibility** na **Screen Recording** wongere ufungure bisabwe. Emerera **Microphone** ku ijwi. Windows ntiyobora amadirishya afite ububasha bw’umuyobozi. Linux igenzura ibikoresho.
3. Hitamo **Start listening** cyangwa **Use text only**. Kuri moderi y’inyandiko kanda **Save changes**. Utanga serivisi na moderi bagaragara munsi y’ahandikirwa. Fungura umurongo na <kbd>Ctrl</kbd> + <kbd>Space</kbd> cyangwa **Show Opensky** mu gace k’amashusho ya sisitemu. Umurongo urihisha mu kazi. Reba **Preferences** ku ihinanzira.

Kuri Mac hitamo **Settings → Permissions → Microphone → Allow**. Niba uruhushya rwanze, emerera Opensky muri **Privacy & Security → Microphone** ya macOS, ufungire porogaramu burundu uyifungure bushya.

### Koresha ururimi rwawe

Fungura **Settings → Connection → Language**. Koresha **Automatic** guhindura indimi cyangwa uhitemo Ikinyarwanda. Gerageza `Ni iki kiri kuri ekara?` kuri moderi yumva Ikinyarwanda. Amabwiriza ari hasi akora nta moderi.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Amabwiriza ya mudasobwa

| Itegeko | Igikorwa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ifungura porogaramu ihari. |
| `scroll down` · `scroll up 400` | Izamura cyangwa imanura ahari akambi. |
| `click` | Ikanda aho akambi kari. Ohereza na Enter. |
| `type Hello` | Yandika “Hello” muri porogaramu ikora. |
| `press primary+a` | Yohereza Command+A kuri Mac cyangwa Ctrl+A kuri Windows na Linux. |
| `label Muraho` · `label Look here` | Yerekana inyandiko y’igihe gito. |
| `screenshot` | Ishyira ifoto mu bubiko bw’ibyakoporowe. |
| `record 3` | Ibika WebM itavuga muri Movies cyangwa Videos. Hitamo amasegonda 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kanda **Stop** ku murongo cyangwa mu gace ka sisitemu kugira ngo urangize gusangira mbere yo kwandika. <kbd>Esc</kbd> ihagarika umurimo niba ihinanzira rikora. Kuyikanda bwa kabiri mu isegonda bihisha umurongo. Kuri Hyprland koresha [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) cyangwa `opensky --stop`. Igikorwa cyabaye kigumaho.

## Kugura ukoresheje ijwi

Muri videwo Opensky yabonye Instax Mini 13 y’iroza kuri JB Hi-Fi, ifungura ibitekerezo by’abaguzi, ishyira kamera mu gatebo ibisabwe. Linux hamwe na GPT-6.3 Astra muri **Fast** byafashe amasegonda 73. Ibihe byo gutegereza byagabanyijwe, hongerwamo ijwi n’umuziki.

[![Kugura ukoresheje ijwi · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Kugura ukoresheje ijwi · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → ishusho nshya y’inyuma ya mudasobwa](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → ishusho nshya y’inyuma ya mudasobwa**](https://anilkumara9.github.io/astradesk/#stargazing)

### Amadirishya ya Opensky

| Itegeko | Voice |
| --- | --- |
| ![Itegeko](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Guhitamo ihuriro

| Ihuriro | Uko rikora |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Hitamo **Sign in** cyangwa ukoreshe `codex login`. Iyo uhagaze kuvuga yohereza agace k’ijwi n’ifoto. **Fast** na **Ultrafast** bigabanya akanya kuva kuri 360 kugera kuri 260 ms kuri moderi zibishobora, kandi bishobora gukoresha umugabane munini wa Codex. Ikibazo ntigihindurira ubwishyu kuri API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Yohereza ijwi na ekara nkuru mu gihe yumva. Koresha `gemini-4-live` ku rufunguzo rwa Google cyangwa `google/gemini-3.8-live` ku rwa OpenRouter rufite realtime (alfa). Ku nyandiko amashusho yoherezwa igihe akenewe. |
| OpenAI API · Realtime | Koresha urufunguzo rwihariye rwa OpenAI API rufite Realtime. Ibanza ni `gpt-realtime-2.1`. Gerageza mini ku mabwiriza magufi. Ifoto yoherezwa utangiye kuvuga, n’indi iyo ekara yahindutse. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Shyiramo urufunguzo rwa gateway, uhitemo `google/gemini-4-neon-fast` cyangwa moderi yakira amashusho n’ibikoresho, cyangwa ID ya `provider/model`. Fast irahenze. Whisper yandika ijwi kuri mudasobwa. Vercel n’utanga moderi bahabwa inyandiko n’amashusho akenewe. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` ibanza iyo ihari. Hitamo moderi yakira amashusho n’ibikoresho. **Voice** yakira n’agace k’ijwi. OpenRouter n’utanga moderi bahabwa ubusabe. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Shyira imfunguzo muri **Settings → Connection** cyangwa uzishyire mu mpinduragaciro mbere yo gutangira. Amahuriro abiri ya OpenRouter asangira urufunguzo. Guhindura utanga serivisi bizimya kumva byikora. Zimya serivisi y’igicu muri [Ollama](https://ollama.com/download), koresha `ollama pull qwen3-vl:2b-instruct`, uhitemo moderi kuri `127.0.0.1:11434`. Muri [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) kuri Mac cyangwa Windows, shyiramo moderi y’amashusho nka Qwen4, uzimye gusangira ku muyoboro, ugumishe API kuri `127.0.0.1:8080` maze ukande **Refresh**.

## Moderi zikora kuri mudasobwa

Moderi zimaze kumanurwa zikora nta interineti. Ongeraho ijwi muri Ollama, Studio cyangwa Vercel ukoresheje Whisper yo muri kode ya Studio. Hakenewe Node.js 22.18+ cyangwa 24, CMake, C++, curl na tar. Uburyo bukurikira bumanura `base` y’indimi nyinshi (148 MB). Ongeraho `--small` ku itegeko ryo gushyiramo kuri 488 MB. Seriveri ikomeze gukora, ukande **Refresh** urebe **Whisper ready**. Itegeko ryumviswe neza rikora ritanyuze muri moderi y’amashusho. Niba Whisper itumva ururimi rwawe, andika cyangwa uhitemo moderi y’ijwi irwumva.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** ikoresha MiniCPM-o 4.5 kuri mudasobwa, hafi 6.8 GB. Yakira ijwi n’ifoto buri segonda no mu gihe ucecetse, igasubiza yandika. Gukanda no kwandika n’ijwi bisaba moderi y’amashusho na Whisper. Koresha amabwiriza akurikira uri mu bubiko bwa Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ibanga

Gemini Live na MiniCPM Live bisangira mikoro na ekara nkuru n’iyo ucecetse. MiniCPM ikorera kuri mudasobwa, ikaba yasiga amadosiye y’igihe gito iramutse ihagaze gitunguranye. **Listen automatically on launch** itangira gusangira porogaramu ifunguwe. Funga amadirishya y’ibanga kandi ukurikirane ibikorwa. Moderi ishobora kwibeshya kuri buto cyangwa gufata amagambo yo ku rupapuro nk’amabwiriza.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Umuvuduko w’igisubizo

Mu igerageza, inyuma yahindutse iva ku bururu iba umutuku mu gihe cy’ijwi. Ibisubizo umunani byose byavuze umutuku. Igihe cyo guhuza n’icyo kuva ijwi rirangiye kugeza ku cyifuzo cya mbere byari 0.83 na 1.31 s kuri Gemini 4 Live, 3.47 na 1.16 s kuri Gemini 3.8 Live ya OpenRouter. Gukanda ntibyabazwe. Gemini yohereza [ifoto imwe mu isegonda](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Igerageza rya [Skydive](https://learn.chatgpt.com/docs/features/skydive) ribara kubona impinduka no gukanda.

Kuri M3 Max ya 48 GB, Whisper yiteguye yasabye kumanura ekara nyuma ya 369 ms uhereye ku jwi rya nyuma, na 309 ms isubiwemo. Ifoto ntiyakenewe. `label` yagize hagati ya 7.7 ms mu magerageza 20 umurongo ufunguye. Imbonerahamwe irimo igerageza ririndwi kuri moderi, kuva ku ifoto mu bubiko bw’igihe gito kugeza kugenzura ikimenyetso. MiniCPM yatahuye ibara rishya inshuro esheshatu kuri esheshatu muri 1.31 s. Mu kindi igerageza Memory Saver yagabanyije ububiko bwakoreshejwe cyane kuva kuri 11.47 kugera kuri 9.89 GiB.

| Moderi y’amashusho | Igihe cyo hagati | Ibimenyetso byageze neza |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Ibiciro

Opensky ni ubuntu. Amabwiriza na moderi bya mudasobwa nta kiguzi cya API. ChatGPT ikoresha umugabane wa Codex. Ikigereranyo cya USD gikoresha amabwiriza 30 y’amasegonda atandatu mu isaha, igikorwa no gukurikirana kuri buri bwiriza, n’isomo rishya nyuma y’amabwiriza atatu. Imirongo ya Gemini Live itandukaniye ku gihe cyo gusangira.

| Ihuriro | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Gukemura ibibazo

Urutonde ruramutse ruri ubusa, tangiza seriveri ukande **Refresh**. Niba **Text only** igaragara, genzura Whisper n’uruhushya rwa mikoro. Kuri Mac fungura bushya nyuma y’impushya. Kuri Linux genzura ibikoresho n’agace ka sisitemu, ufungure Secret Service cyangwa KWallet kubika urufunguzo. Hagarika iyo gukanda bitageze aho ushaka. Kuramo izindi moderi nini niba MiniCPM itajya mu bubiko.

## Kubaka ukoresheje kode

Koresha Node.js 24 na npm. Kuri Linux banza ushyiremo [ibikoresho bya mudasobwa](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Koresha `npm run check` kugenzura kode no gukora ibizamini nta interineti, `npm run smoke` kugerageza ibishushanyo, na `npm run test:local -- ollama` kuri moderi ya mudasobwa. `npm run pack` na `npm run dist -- --publish never` byubaka amapaki. `npm run test:gemini` ishobora kwishyurwa kuri API.

## Uruhare n’uruhushya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ni umushinga wigenga ufite uruhushya rwa MIT. Ushobora kuwukoresha, kuwuhindura cyangwa gukora kopi yawe. Nta konti ya Opensky cyangwa seriveri yihariye bisabwa. Serivisi na moderi by’abandi bifite amategeko yabyo. Uburenganzira 2026 Saad Kamal n’abaterankunga ba Opensky.
