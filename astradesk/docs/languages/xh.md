[← Iilwimi](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · isiXhosa

I-Opensky yinkqubo yovavanyo enekhowudi evulelekileyo, esekelwe kwingcamango ye-[OpenAI Skydive](https://openai.com/index/meet-skydive/). Ungalawula ikhompyutha yakho ngelizwi okanye ngokuchwetheza imiyalelo.

I-Opensky ivula iinkqubo, icofe, ize ichwetheze kwiifestile ze-macOS, Windows neLinux. Kwifowuni yevidiyo, yithi “Ndibonise iqhosha lokucima isandi”. Isantya somboniso weSkydive saphefumlela uvavanyo lwee-API ezivulelekileyo. Inkqubo, iimvavanyo neepakethe zenziwe nge-[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) kwi-Codex. Ukhetha eyakho imodeli.

## Khuphela

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Inkqubo | Khuphela | Ufakelo |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Vula i-DMG, utsalele i-Opensky kwifolda ethi **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Qalisa i-`Setup.exe`. Ukuba ukhethe i-ZIP, khupha yonke ifolda uze uvule i-`Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Faka [izixhobo zedesktop](../linux.md), khupha iifayile uze usebenzise `./opensky`. Ukuqalisa i-AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Iipakethe zeMac neWindows zisayiniwe. I-Apple iqinisekise usetyenziso lweMac nomfanekiso wediski. I-X11 isebenzisa `xdotool`. Kwi-Omarchy landela isikhokelo seHyprland sokwenza ibha idade nokuseta iindlela ezimfutshane. Inkxaso yeHyprland iyavavanywa kwaye ifuna isikrini esinye esisebenzayo.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Jonga uhlaziyo ku-**Settings → Preferences → Check for Updates** okanye kwitreyi. Ungavula **Check GitHub daily for updates** ukuba uyafuna. IMac neLinux AppImage zinokufakela uhlaziyo ngaphakathi kwinkqubo. Hlaziya iphakheji ye-tar.gz ngesandla.

## Qalisa ukusebenzisa

1. Ukuze uzame ngaphandle kweakhawunti, khetha u-**Skip for now**. Chwetheza `label Molo` uze ucofe u-<kbd>Enter</kbd>. Kuza kuvela u“Molo” esikrinini.
2. Vula **Settings → Connection** ngelizwi okanye imibuzo ngesikrini. Khetha imodeli ene-**Voice** okanye **Live audio + video**. I-Gemini 4 Live lukhetho lokuqala ngeqhosha leGoogle AI Studio. I-Opensky inokufumana uqhagamshelo olusele lukhona okanye iChatGPT ngeCodex. Khetha **Continue → Check all permissions**. KwiMac vumela **Accessibility** ne-**Screen Recording** uze uvule kwakhona xa uceliwe. Vumela **Microphone** ngelizwi. I-Windows ayilawuli iifestile ezinamalungelo omlawuli. I-Linux ijonga izixhobo zedesktop.
3. Khetha **Start listening** okanye **Use text only**. Kwimodeli yombhalo khetha **Save changes**. Umboneleli nemodeli zibonakala ngaphantsi kwendawo yokungenisa. Vula ibha ngo-<kbd>Ctrl</kbd> + <kbd>Space</kbd> okanye **Show Opensky** kwitreyi. Ibha iyazifihla xa isebenza. Jonga **Preferences** xa indlela emfutshane ingasebenzi.

Kwi-Mac khetha **Settings → Permissions → Microphone → Allow**. Ukuba imvume yaliwe, vumela i-Opensky ku-**Privacy & Security → Microphone** kwi-macOS, uvale inkqubo ngokupheleleyo uze uyivule kwakhona.

### Sebenzisa ulwimi lwakho

Vula **Settings → Connection → Language**. Shiya **Automatic** xa utshintsha iilwimi okanye khetha isiXhosa kwimiyalelo emifutshane neempendulo. Chwetheza `Skrolela ezantsi` ukuskrola ngaphandle kwemodeli. Imibuzo enzima ifuna imodeli eqonda isiXhosa.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Imiyalelo yasekhompyutheni

| Umyalelo | Isiphumo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ivula usetyenziso olukhoyo. |
| `scroll down` · `scroll up 400` | Iskrola ngaphantsi kwesalathisi. |
| `click` | Icofa kwisalathisi. Thumela ngo-Enter. |
| `type Hello` | Ichwetheza “Hello” kwinkqubo esebenzayo. |
| `press primary+a` | Ithumela Command+A kwiMac okanye Ctrl+A kwiWindows neLinux. |
| `label Molo` · `label Look here` | Ibonisa ileyibhile yethutyana. |
| `screenshot` | Ibeka umfanekiso wesikrini endaweni yombhalo webhodi eqhotyoshwayo. |
| `record 3` | Igcina i-WebM ethe cwaka kwiMovies okanye Videos. Khetha imizuzwana eyi-1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cofa **Stop** ebharini okanye kwitreyi ukuvala umsinga ngaphambi kokuchwetheza umyalelo wasekhompyutheni. <kbd>Esc</kbd> imisa umsebenzi xa isinqumli sisebenza. Ukuyicofa kwakhona ngomzuzwana omnye kufihla ibha. KwiHyprland seta [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) okanye sebenzisa `opensky --stop`. Ukucofa okanye ukubhala osekwenzekile kuhlala kunjalo.

## Thenga ngelizwi

Kumboniso iOpensky yafumana i-Instax Mini 13 epinki kwi-JB Hi-Fi, yavula uphononongo, yafaka ikhamera kwibhaskithi xa iceliwe. Umsebenzi weLinux nge-GPT-6.3 Astra ne-**Fast** uthathe imizuzwana engama-73. Ukulinda kusikiwe, kongezwa ilizwi nomculo.

[![Thenga ngelizwi · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Thenga ngelizwi · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → umfanekiso omtsha wedesktop](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → umfanekiso omtsha wedesktop**](https://anilkumara9.github.io/astradesk/#stargazing)

### Iifestile zeOpensky

| Umyalelo | Voice |
| --- | --- |
| ![Umyalelo](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Khetha uqhagamshelwano

| Uqhagamshelwano | Indlela esebenza ngayo |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Khetha **Sign in** okanye sebenzisa `codex login`. Ithumela isiqwengana selizwi nomfanekiso xa unqumama. Kwiimodeli ezixhaswayo **Fast** ne-**Ultrafast** zinciphisa unqumamo ukusuka ku-360 ukuya ku-260 ms kwaye zinokusebenzisa isabelo esingaphezulu seCodex. Ukusilela akutshintshi ngokuzenzekelayo kwintlawulo ye-API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Ithumela ilizwi nesikrini esiphambili xa imamele. Sebenzisa `gemini-4-live` ngesitshixo seGoogle okanye `google/gemini-3.8-live` ngesitshixo seOpenRouter esinofikelelo lwe-realtime (alpha). Kwimo yombhalo ithumela imifanekiso xa ifuneka. |
| OpenAI API · Realtime | Sebenzisa isitshixo esahlukileyo se-OpenAI API esinofikelelo lwe-Realtime. Ukhetho lokuqala yi-`gpt-realtime-2.1`. Zama i-mini kwimiyalelo emifutshane. Ithumela umfanekiso xa uqala ukuthetha nowutsha xa isikrini sitshintshile. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Faka isitshixo se-gateway uze ukhethe `google/gemini-4-neon-fast`, imodeli yemifanekiso nezixhobo okanye i-ID `provider/model`. I-Fast inexabiso eliphezulu. I-Whisper ibhala ilizwi kwikhompyutha yakho. IVercel nomboneleli wemodeli bafumana umbhalo nemifanekiso efunekayo. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Ikhetha `google/gemini-4-neon` xa ikhona. Khetha imodeli eyamkela imifanekiso nezixhobo. **Voice** iyakwazi ukwamkela isiqwengana selizwi. I-OpenRouter nomboneleli bafumana isicelo. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Faka izitshixo ku-**Settings → Connection** okanye usebenzise izinto eziguquguqukayo zemeko yenkqubo. Iindlela ezimbini ze-OpenRouter zabelana ngesitshixo. Ukutshintsha umboneleli kuvala ukuzimamela. Cima ilifu le-[Ollama](https://ollama.com/download), sebenzisa `ollama pull qwen3-vl:2b-instruct` uze ukhethe imodeli e-`127.0.0.1:11434`. Kwi-[MonstarX Studio](https://github.com/saadkamal/monstarx-studio) kwiMac okanye Windows, layisha imodeli yemifanekiso njengeQwen4, cima ukwabelana ngenethiwekhi, shiya i-API ku-`127.0.0.1:8080` uze ucofe **Refresh**.

## Iimodeli zasekhompyutheni

Emva kokukhuphela iimodeli, iindlela zasekhompyutheni zisebenza ngaphandle kwe-intanethi. Ukongeza ilizwi kwiOllama, Studio okanye Vercel, sebenzisa iWhisper evela kwiStudio. Kufuneka iNode.js 22.18+ okanye 24, CMake, C++, curl ne-tar. Ifakela u-`base` oneelwimi ezininzi (148 MB). Yongeza `--small` kufakelo ukuze ufumane imodeli ye-488 MB. Shiya iseva ivuliwe uze ucofe **Refresh** ufumane **Whisper ready**. Umyalelo owaziwayo uya ngqo kwikhompyutha. Ukuba ulwimi lwakho alukho kwiWhisper, chwetheza okanye khetha imodeli yelizwi eliqondayo.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

I-**MiniCPM Live** isebenzisa iMiniCPM-o 4.5 kwikhompyutha yakho. Imodeli imalunga ne-6.8 GB. Ifumana ilizwi nomfanekiso qho ngomzuzwana nokuba uthe cwaka, ize iphendule ngombhalo. Ukucofa nokuchwetheza ngelizwi kufuna imodeli yemifanekiso neWhisper. Sebenzisa imiyalelo elandelayo kwifolda yeStudio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ubumfihlo

IGemini Live neMiniCPM Live zabelana ngemayikhrofoni nesikrini esiphambili nasekuthuleni. IMiniCPM yenza oku kwikhompyutha yakho kwaye inokushiya iifayile zethutyana xa iye yaphazamiseka. **Listen automatically on launch** iqala ukwabelana xa uvula. Vala iifestile zabucala uze ujonge amanyathelo. Imodeli inokukhetha iqhosha elingelilo okanye ithathe umbhalo wephepha njengomyalelo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Isantya sokuphendula

Kwisikrini sovavanyo umbala watshintsha ukusuka koluhlaza okwesibhakabhaka ukuya kobomvu ngexesha lentetho. Zonke iimpendulo ezisibhozo zathi ubomvu. Uqhagamshelo nexesha ukusuka ekupheleni kwentetho kude kube sisicelo sokuqala zathatha 0.83 no-1.31 s kwiGemini 4 Live kunye no-3.47 no-1.16 s kwiGemini 3.8 Live ngeOpenRouter. Ukucofa akubalwa. IGemini ithumela [isakhelo esinye ngomzuzwana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Uvavanyo lwe[Skydive](https://learn.chatgpt.com/docs/features/skydive) lubala ukubona utshintsho nokucofa.

KwiM3 Max ene-48 GB, iWhisper esele ilungile icele ukuskrola emva kwe-369 ms ukusuka kwisandi sokugqibela, emva kwe-309 ms kuphinda. Umfanekiso awufunekanga. `label` ithathe i-7.7 ms embindini weemvavanyo ezingama-20 ibha ivuliwe. Itheyibhile ibala imizamo esixhenxe ngemodeli, ukusuka kumfanekiso kwimemori ukuya kujongo lophawu. IMiniCPM ichonge umbala omtsha izihlandlo ezintandathu kwezintandathu kwi-1.31 s. IMemory Saver yehlise eyona memori isetyenzisiweyo isuka kwi-11.47 isiya kwi-9.89 GiB kolunye uvavanyo.

| Imodeli yemifanekiso | Ixesha eliphakathi | Amanqaku akwindawo efanelekileyo |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Iindleko

I-Opensky isimahla. Imiyalelo neemodeli zasekhompyutheni azinantlawulo ye-API. IChatGPT isebenzisa isabelo seCodex. Uqikelelo lwe-USD lusebenzisa imiyalelo engama-30 yemizuzwana emithandathu ngeyure, inyathelo nokulandelela ngomyalelo, neseshoni entsha emva kwemiyalelo emithathu. Imiqolo emibini yeGemini Live yahluke ngexesha lokwabelana.

| Uqhagamshelwano | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Sombulula iingxaki

Ukuba uluhlu alunanto, qalisa iseva ucofe **Refresh**. Xa ubona **Text only**, jonga iWhisper nemvume yemayikhrofoni. Vula kwakhona kwiMac emva kweemvume. KwiLinux jonga izixhobo zedesktop netreyi, uvule iSecret Service okanye KWallet ukugcina isitshixo. Yima xa ucofo luphosile. Khupha ezinye iimodeli ezinkulu kwimemori xa iMiniCPM ingalayishi.

## Yakha ngekhowudi yemvelaphi

Sebenzisa iNode.js 24 ne-npm. KwiLinux faka [izixhobo zedesktop](../linux.md) kuqala.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebenzisa `npm run check` kwifomathi neemvavanyo zangaphandle kwe-intanethi, `npm run smoke` kuvavanyo lwesikrini, `npm run test:local -- ollama` kwimodeli yasekhaya. `npm run pack` ne-`npm run dist -- --publish never` zakha iipakethe. `npm run test:gemini` ingabiza imali ye-API.

## Igalelo nelayisenisi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

I-Opensky yiprojekthi ezimeleyo enelayisenisi ye-MIT. Ungayisebenzisa, uyitshintshe, wenze ikopi yakho. Akukho akhawunti yeOpensky okanye iseva yabucala efunekayo. Iinkonzo zangaphandle zinemigaqo yazo. Ilungelo lokushicilela 2026 Saad Kamal nabaxhasi beOpensky.
