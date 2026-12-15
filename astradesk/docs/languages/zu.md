[← Izilimi](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · isiZulu

I-Opensky iwuhlelo lokuhlola olunekhodi evulekile. Umqondo walo ususelwa ku-[OpenAI Skydive](https://openai.com/index/meet-skydive/) futhi lukuvumela ukuba ulawule ikhompyutha yakho ngezwi noma ngokuthayipha imiyalo.

I-Opensky ivula izinhlelo, ichofoze futhi ithayiphe kumawindi e-macOS, Windows kanye ne-Linux. Ocingweni lwevidiyo zama ukuthi “Ngibonise inkinobho yokuthulisa”. Ijubane lombukiso we-Skydive liphefumulele ukuhlola ukuthi ama-API avulekile angasondela kangakanani. Uhlelo, izivivinyo namaphakheji kwakhiwe nge-[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ku-Codex. Uzikhethela imodeli.

## Ukulanda

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Uhlelo | Ukulanda | Ukufaka |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Vula i-DMG bese uhudulela i-Opensky ku-**Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Qalisa i-`Setup.exe`. Nge-ZIP, khipha yonke ifolda bese uvula i-`Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Faka [amathuluzi edeskithophu](../linux.md), khipha amafayela bese usebenzisa `./opensky`. Ukuqalisa i-AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Amaphakheji e-Mac ne-Windows asayiniwe. I-Apple iqinisekise uhlelo lwe-Mac nesithombe sediski. I-X11 isebenzisa `xdotool`. Ku-Omarchy, landela umhlahlandlela we-Hyprland ukuze ibha intante futhi usethe izinqamuleli. Ukwesekwa kwe-Hyprland kusekuhlolweni futhi kudinga isikrini esisodwa esisebenzayo.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Hlola izibuyekezo ku-**Settings → Preferences → Check for Updates** noma kuthreyi. Ungavula **Check GitHub daily for updates** uma uthanda. Ku-Mac naku-Linux AppImage ungafaka isibuyekezo ngaphakathi kohlelo. Buyekeza iphakheji ye-tar.gz ngesandla.

## Ukuqalisa

1. Ukuze uzame ngaphandle kwe-akhawunti, khetha u-**Skip for now**. Thayipha `label Sawubona` bese ucindezela u-<kbd>Enter</kbd>. Kuzovela igama elithi “Sawubona” esikrinini.
2. Ngezwi noma ngemibuzo ngesikrini, vula **Settings → Connection**. Khetha **Voice** noma **Live audio + video**. I-Gemini 4 Live iyimodeli yokuqala ngokhiye we-Google AI Studio. Uhlelo lungathola uxhumano olukhona noma ukungena kwe-ChatGPT nge-Codex. Khetha **Continue → Check all permissions**. Ku-Mac vumela **Accessibility** ne-**Screen Recording**, uvule futhi uma ucelwa. Vumela **Microphone** ngezwi. I-Windows ayilawuli amawindi anemvume yomphathi. Ku-Linux kuhlolwa amathuluzi edeskithophu.
3. Khetha **Start listening** noma **Use text only**. Kumodeli yombhalo cindezela **Save changes**. Umhlinzeki nemodeli kubonakala ngezansi kokufakwayo. Vula ibha ngo-<kbd>Ctrl</kbd> + <kbd>Space</kbd> noma **Show Opensky** kuthreyi. Ibha iyazifihla uma isebenza. Hlola **Preferences** uma isinqamuleli singasebenzi.

Ku-Mac khetha **Settings → Permissions → Microphone → Allow**. Uma imvume yenqatshiwe, vumela i-Opensky ku-**Privacy & Security → Microphone** ku-macOS, uphume ngokuphelele ohlelweni bese uluvula futhi.

### Sebenzisa ulimi lwakho

Vula **Settings → Connection → Language**. Shiya **Automatic** uma ushintsha izilimi noma ukhethe isiZulu ngemiyalo emifushane nezimpendulo. Thayipha `Skrolela phansi` ukuze uskrole ngaphandle kwemodeli. Imibuzo eyinkimbinkimbi idinga imodeli eqonda isiZulu.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Imiyalo yasendaweni

| Umyalo | Umphumela |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ivula uhlelo olutholakalayo. |
| `scroll down` · `scroll up 400` | Iskrola ngaphansi kwesikhombi. |
| `click` | Ichofoza endaweni yesikhombi. Thumela ngo-Enter. |
| `type Hello` | Ithayipha “Hello” kuhlelo olusebenzayo. |
| `press primary+a` | Ithumela Command+A ku-Mac noma Ctrl+A ku-Windows ne-Linux. |
| `label Sawubona` · `label Look here` | Ibonisa ilebula lesikhashana. |
| `screenshot` | Ifaka isithombe sesikrini endaweni yokuqukethwe ebhodini lokunamathisela. |
| `record 3` | Ilondoloza i-WebM ethule ku-Movies noma ku-Videos. Khetha imizuzwana engu-1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cindezela **Stop** kubha noma kuthreyi ukuze uqede ukusakaza ngaphambi kokuthayipha. <kbd>Esc</kbd> imisa umsebenzi uma isinqamuleli sisebenza. Ukuchofoza futhi phakathi komzuzwana kufihla ibha. Ku-Hyprland setha [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) noma sebenzisa `opensky --stop`. Izinyathelo esezenzekile azibuyiselwa emuva.

## Ukuthenga ngezwi

Embukisweni i-Opensky ithole ikhamera ephinki i-Instax Mini 13 e-JB Hi-Fi, yavula izibuyekezo, yayifaka kubhasikidi lapho icelwa. Umsebenzi we-Linux nge-GPT-6.3 Astra nange-**Fast** uthathe imizuzwana engu-73. Izikhawu zisikiwe, kwafakwa ukulandisa nomculo.

[![Ukuthenga ngezwi · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Ukuthenga ngezwi · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → isithombe sangemuva esisha](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → isithombe sangemuva esisha**](https://anilkumara9.github.io/astradesk/#stargazing)

### Amawindi e-Opensky

| Umyalo | Voice |
| --- | --- |
| ![Umyalo](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Khetha uxhumano

| Uxhumano | Ukusebenza nezidingo |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Khetha **Sign in** noma usebenzise `codex login`. Ithumela amazwi nesithombe uma uyeka ukukhuluma. Kumamodeli asekelwayo **Fast** no-**Ultrafast** kunciphisa ikhefu lisuke ku-360 liye ku-260 ms futhi kungase kusebenzise ingxenye enkulu ye-Codex. Ukwehluleka akudluleli ekukhokhisweni nge-API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Ithumela izwi nesikrini esikhulu ngesikhathi sokulalela. Sebenzisa `gemini-4-live` ngokhiye we-Google noma `google/gemini-3.8-live` ngokhiye we-OpenRouter onokufinyelela kwe-realtime (alpha). Kumodi yombhalo ithumela izithombe uma zidingeka. |
| OpenAI API · Realtime | Sebenzisa ukhiye we-OpenAI API ohlukile onokufinyelela kwe-Realtime. Okuzenzakalelayo yi-`gpt-realtime-2.1`. Zama i-mini ngemiyalo emifushane. Ithumela isithombe ekuqaleni kwenkulumo futhi uma isikrini siguquka ngaphambi kokuma. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Faka ukhiye we-gateway. Khetha `google/gemini-4-neon-fast`, imodeli esekela izithombe namathuluzi, noma i-ID yakho ethi `provider/model`. I-Fast ibiza ngaphezulu. I-Whisper ibhala izwi endaweni yakho. I-Vercel nomhlinzeki wemodeli bathola umbhalo nezithombe ezidingekayo. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Ukhetho lokuqala ngu-`google/gemini-4-neon` uma ekhona. Khetha imodeli esekela izithombe namathuluzi. I-**Voice** yamukela iziqephu zezwi. I-OpenRouter nomhlinzeki bathola isicelo. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Faka okhiye ku-**Settings → Connection** noma usethe amanani endawo ngaphambi kokuqala. Izindlela ezimbili ze-OpenRouter zisebenzisa ukhiye owodwa. Ukushintsha umhlinzeki kucisha ukulalela okuzenzakalelayo. Cisha ifu ku-[Ollama](https://ollama.com/download), sebenzisa `ollama pull qwen3-vl:2b-instruct` bese ukhetha imodeli ku-`127.0.0.1:11434`. Ku-[MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ku-Mac noma ku-Windows, layisha imodeli yezithombe njenge-Qwen4, cisha ukwabelana ngenethiwekhi, shiya i-API ku-`127.0.0.1:8080` bese ucindezela **Refresh**.

## Amamodeli asekhompyutheni

Ngemva kokulanda amamodeli, izindlela zasendaweni zisebenza ngaphandle kwe-inthanethi. Ukufaka izwi ku-Ollama, Studio noma Vercel, sebenzisa i-Whisper evela emthonjeni we-Studio. Kudingeka i-Node.js 22.18+ noma 24, CMake, C++, curl ne-tar. Ukusetha kulanda i-`base` yezilimi eziningi (148 MB). Engeza `--small` ekusetheni ukuze uthole imodeli engu-488 MB. Shiya iseva ivuliwe, cindezela **Refresh** ubheke **Whisper ready**. Umyalo oqashelwe ngokuqondile awudingi imodeli yezithombe. Uma ulimi lungatholakali ku-Whisper, thayipha noma ukhethe imodeli yezwi eluqondayo.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

I-**MiniCPM Live** isebenzisa i-MiniCPM-o 4.5 yasendaweni ecishe ibe ngu-6.8 GB. Ithola izwi nesithombe njalo ngomzuzwana nalapho uthule, bese iphendula ngombhalo. Ukuze uchofoze noma uthayiphe ngezwi, sebenzisa imodeli yezithombe ne-Whisper. Qalisa imiyalo elandelayo kufolda ye-Studio bese ubuza ngombala wenkinobho nge-**MiniCPM Live**.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ubumfihlo

I-Gemini Live ne-MiniCPM Live zabelana ngemakrofoni nesikrini esikhulu noma uthule. I-MiniCPM isebenza kukhompyutha yakho, futhi ingashiya amafayela esikhashana uma iphahlazeka. **Listen automatically on launch** iqala ukwabelana ngokushesha. Vala amawindi ayimfihlo uqaphe zonke izinyathelo. Imodeli ingaphambuka noma ibheke umbhalo wekhasi njengomyalo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Ijubane lokuphendula

Esikrinini sokuhlola isizinda sashintsha sisuka koluhlaza okwesibhakabhaka saba bomvu phakathi nenkulumo. Izimpendulo eziyisishiyagalombili zathi kubomvu. Ukuxhuma kanye nesikhathi kusukela ekupheleni kwenkulumo kuya esicelweni kwakungu-0.83 no-1.31 s ku-Gemini 4 Live, no-3.47 no-1.16 s ku-Gemini 3.8 Live nge-OpenRouter. Ukuchofoza akubalwanga. I-Gemini ibekelwe [isithombe esisodwa ngomzuzwana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Ukuhlolwa kwe-[Skydive](https://learn.chatgpt.com/docs/features/skydive) kubala ukubona ushintsho nokuchofoza.

Ku-M3 Max eno-48 GB, i-Whisper elungele ukusebenza icele ukuskrola ngemva kuka-369 ms kusukela ekugcineni kwenkulumo, no-309 ms lapho kuphindwa. Isithombe asidingekanga. U-`label` ube nesikhathi esimaphakathi esingu-7.7 ms ezivivinyweni ezingu-20 ibha ivuliwe. Ithebula linemizamo eyisikhombisa ngemodeli, kusukela esithombeni esisememorini kuya ekuqinisekiseni uphawu. I-MiniCPM ibone umbala omusha ezivivinyweni eziyisithupha ngesikhathi esimaphakathi esingu-1.31 s. I-Memory Saver yehlise inkumbulo ephakeme isuka ku-11.47 yaya ku-9.89 GiB kwesinye isivivinyo.

| Imodeli yezithombe | Isikhathi esimaphakathi | Izimpawu ezifike endaweni |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Izindleko

I-Opensky imahhala. Imiyalo namamodeli asendaweni awakhokhisi i-API. I-ChatGPT isebenzisa isabelo se-Codex. Isilinganiso se-USD sisebenzisa imiyalo engama-30 yemizuzwana eyisithupha ngehora, isinyathelo nokulandela ngomyalelo kanye neseshini entsha ngemiyalo emithathu. Imigqa emibili ye-Gemini Live yehluka ngesikhathi sokwabelana.

| Uxhumano | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ukuxazulula izinkinga

Uma uhlu lungenalutho, qalisa iseva ucindezele **Refresh**. Uma ubona **Text only**, hlola i-Whisper nemvume yemakrofoni. Ku-Mac vula futhi ngemva kwemvume. Ku-Linux hlola amathuluzi edeskithophu nethreyi, uvule i-Secret Service noma i-KWallet ukuze ulondoloze ukhiye. Misa uma ukuchofoza kuphambuka. Khipha amamodeli amakhulu kumemori uma i-MiniCPM ingalayishi.

## Yakha ngekhodi yomthombo

Sebenzisa i-Node.js 24 ne-npm. Ku-Linux faka [amathuluzi edeskithophu](../linux.md) kuqala.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebenzisa `npm run check` ukuhlola ukufometha nokusebenza ngaphandle kwe-inthanethi, `npm run smoke` ukuhlola isikrini, no-`npm run test:local -- ollama` ukuhlola imodeli yasendaweni. `npm run pack` no-`npm run dist -- --publish never` kwakha amaphakheji. `npm run test:gemini` ingabiza imali ye-API.

## Umnikelo nelayisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

I-Opensky yiphrojekthi ezimele enelayisensi ye-MIT. Ungayisebenzisa, uyiguqule noma wenze ikhophi yakho. Ayidingi i-akhawunti ye-Opensky noma iseva yangasese. Amamodeli namasevisi ezinkampani zangaphandle anemibandela yawo. Ilungelo lokushicilela 2026 Saad Kamal nabanikeli be-Opensky.
