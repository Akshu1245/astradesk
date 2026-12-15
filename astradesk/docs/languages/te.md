[← భాషలు](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · తెలుగు

[డౌన్‌లోడ్](#download) · [త్వరగా ప్రారంభించండి](#quick-start) · [కనెక్షన్, మోడల్ ఎంచుకోండి](#connections) · [మీ కంప్యూటర్‌లోనే నడపండి](#local) · [స్పందన వేగం](#latency) · [ఖర్చు](#costs) · [సోర్స్ నుంచి నిర్మించండి](#build-from-source)

Opensky అనేది macOS, Windows, Linux డెస్క్‌టాప్‌ను మాట్లాడి లేదా టైప్ చేసి నియంత్రించే ప్రయోగాత్మక ఓపెన్ సోర్స్ యాప్. వీడియో కాల్‌లో “మైక్ ఆపే బటన్ చూపించు” అనండి లేదా గ్యాలరీలో “ఉంగరాలు ఉన్న ఫొటోను డౌన్‌లోడ్ చేయి” అనండి. ఇది యాప్‌లు తెరుస్తుంది, క్లిక్ చేస్తుంది, టైప్ చేస్తుంది, వేర్వేరు విండోలలో పని చేస్తుంది. [OpenAI Skydive](https://openai.com/index/meet-skydive/) డెమో వేగం చూసి పబ్లిక్ APIతో ఎంత వేగంగా పని చేయవచ్చో పరీక్షించాను. Codexలో [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)తో యాప్, పరీక్షలు, మూడు ప్లాట్‌ఫారంల ప్యాకేజీలు తయారుచేశాను. వాడేటప్పుడు మోడల్‌ను మీరే ఎంచుకోవచ్చు.

<a id="download"></a>

## డౌన్‌లోడ్

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** లేదా ట్రే ద్వారా అప్‌డేట్‌లు చూడండి. కావాలంటే **Check GitHub daily for updates** ఆన్ చేయండి. Mac, Linux AppImageలో యాప్ నుంచే ఇన్‌స్టాల్ చేయవచ్చు. `tar.gz`ను చేతితో అప్‌డేట్ చేయండి.

| OS | డౌన్‌లోడ్ | ఇన్‌స్టాల్ చేయండి |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG తెరిచి Openskyని **Applications** ఫోల్డర్‌లోకి లాగండి. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ఇన్‌స్టాలర్ నడపండి. ZIP అయితే ఫోల్డర్ మొత్తాన్ని బయటకు తీసి `Opensky.exe` తెరవండి. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage కోసం `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [డెస్క్‌టాప్ సాధనాలు](../linux.md) ఇన్‌స్టాల్ చేసి, ఆర్కైవ్‌ను విడదీసి `./opensky` నడపండి. |

Mac, Windows డౌన్‌లోడ్‌లకు డిజిటల్ సంతకం ఉంది. Mac యాప్, డిస్క్ ఇమేజ్‌ను Apple నోటరైజ్ చేసింది. Omarchy / Hyprland మద్దతు ప్రయోగాత్మకం, ఒకే డిస్‌ప్లే క్రియాశీలంగా ఉండాలి. X11 కోసం `xdotool` వాడుతుంది.

## మాట్లాడి కొనుగోలు

JB Hi-Fiలో గులాబీ Instax Mini 13 కెమెరా వెతికి, సమీక్షలు తెరిచి, కార్ట్‌లో పెట్టమని అడిగాను. కొనుగోలు ముందు పని ఆగింది. క్యాప్షన్లతో డెమో 33 సెకన్లు. Linuxలో ChatGPT, GPT-6.3 Astra **Fast**తో అసలు పని 73 సెకన్లు పట్టింది. వీడియోలో నిరీక్షణ కుదించి, కృత్రిమ వ్యాఖ్యానం, సంగీతం జోడించాను. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![మాట్లాడి కొనుగోలు](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![డెస్క్‌టాప్ డెమో · 3 నిమిషాల 40 సెకన్లు · 2048 → LibreOffice → Excalidraw → వాల్‌పేపర్](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[డెస్క్‌టాప్ డెమో · 3 నిమిషాల 40 సెకన్లు · 2048 → LibreOffice → Excalidraw → వాల్‌పేపర్](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## త్వరగా ప్రారంభించండి

ఖాతా లేకుండా ప్రయత్నించడానికి **Skip for now** ఎంచుకోండి. `label నమస్కారం` టైప్ చేసి <kbd>Enter</kbd> నొక్కండి. తెరపై తాత్కాలిక లేబుల్ కనిపిస్తుంది.

1. మాట్లాడటానికి లేదా తెరపై విషయాలు అడగడానికి **Connection** తెరవండి. Google AI Studio కీ ఉంటే **Gemini 4 Live** మొదటి ఎంపిక. ముందే అమర్చిన సేవ, Codexలో ChatGPT లాగిన్ కూడా గుర్తిస్తుంది. మాటల కోసం **Voice** లేదా **Live audio + video** ఉన్న మోడల్ ఎంచుకోండి.
2. **Continue → Check all permissions** ఎంచుకోండి. Macలో **Accessibility**, **Screen Recording** అనుమతించి, కోరితే యాప్ మళ్లీ తెరవండి. Windowsలో అడ్మిన్ హక్కులతో నడిచే విండోలను నియంత్రించలేదు. Linuxలో డెస్క్‌టాప్ సాధనాలను తనిఖీ చేస్తుంది. మాటల కోసం **Microphone** అనుమతించండి.
3. **Start listening** లేదా **Use text only** ఎంచుకోండి. టెక్స్ట్ మోడల్‌కు **Save changes** నొక్కండి. ఇన్‌పుట్ కింద మోడల్ కనిపిస్తుంది, **Settings → Connection**లో మార్చవచ్చు. <kbd>Ctrl</kbd> + <kbd>Space</kbd> నొక్కండి లేదా ట్రేలో **Show Opensky** ఎంచుకోండి. పని జరుగుతున్నప్పుడు బార్ పక్కకు వెళ్తుంది. షార్ట్‌కట్ సమస్య ఉంటే **Preferences** చూడండి.

Macలో **Settings → Permissions → Microphone → Allow** ఎంచుకోండి. ఇంతకు ముందు అనుమతి నిరాకరించి ఉంటే macOSలో **Privacy & Security → Microphone**లో Openskyకి అనుమతి ఇవ్వండి. యాప్ పూర్తిగా మూసి మళ్లీ తెరవండి.

> [!IMPORTANT]
> బార్ లేదా ట్రేలో **Stop** సెషన్ ముగిస్తుంది. గ్లోబల్ షార్ట్‌కట్ ఉన్నప్పుడు <kbd>Esc</kbd> పని ఆపుతుంది, ఒక సెకనులో మళ్లీ నొక్కితే బార్ దాగుతుంది. Hyprlandలో <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>కు `opensky --stop` కేటాయించవచ్చు. **Gemini Live, MiniCPM Live మీరు మౌనంగా ఉన్నా మైక్, ప్రధాన తెరను పంచుతాయి.** MiniCPM ఇదే కంప్యూటర్‌లో ప్రాసెస్ చేస్తుంది. **Listen automatically on launch** ఆన్‌లో ఉంటే యాప్ తెరవగానే షేరింగ్ మొదలవుతుంది. ప్రైవేట్ విండోలు మూసి పనిని గమనించండి. **Stop** ఇప్పటికే జరిగిన చర్యను వెనక్కి తీసుకోదు.

[Opensky · Security](../../SECURITY.md)

### తెలుగులో వాడండి

**Settings → Connection → Language** తెరవండి. భాషలు మారితే **Automatic** ఉంచండి లేదా చిన్న మాట ఆదేశాలకు, జవాబులకు తెలుగు ఎంచుకోండి. `కిందికి స్క్రోల్ చేయి` · `పైకి స్క్రోల్ చేయి` · `కాలిక్యులేటర్ తెరువు` · `బ్రౌజర్ తెరువు` టైప్ చేస్తే స్థానికంగా నడుస్తాయి. క్లిష్టమైన అభ్యర్థనలు, మాట్లాడే భాష మోడల్‌పై ఆధారపడతాయి.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## తెర చిత్రాలు

తెర చిత్రాలు macOSలో నమూనా డేటాతో తీసినవి. అనుమతి తనిఖీలు సిస్టమ్‌ను బట్టి మారతాయి. షార్ట్‌కట్, మౌస్ వేగం, మీ సూచనలను **Preferences**లో మార్చవచ్చు.

| త్వరగా ప్రారంభించండి | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## కనెక్షన్, మోడల్ ఎంచుకోండి

| **Settings → Connection** | కనెక్షన్, మోడల్ ఎంచుకోండి | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codexలో ChatGPTతో సైన్ ఇన్ చేయండి. మాట్లాడటం ఆగిన తరువాత ఆడియో క్లిప్, తెర చిత్రం వెళ్తాయి. మాటల కోసం **Voice** మోడల్ తీసుకోండి. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | ఆడియో, తెర మార్పులను స్ట్రీమ్ చేస్తుంది. డిఫాల్ట్ `gemini-4-live`. టెక్స్ట్ మోడ్‌లో అవసరమైనప్పుడు చిత్రం పంపుతుంది. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | డిఫాల్ట్ `gpt-realtime-2.1`; చిన్న ఆదేశాలకు mini ప్రయత్నించండి. మాట మొదలయ్యాక, ఆగేటప్పటికి తెర మారితే మళ్లీ చిత్రం పంపుతుంది. ChatGPTకి వేరుగా బిల్లు వస్తుంది. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | టెక్స్ట్, అవసరమైన తెర చిత్రాన్ని పంపుతుంది. డిఫాల్ట్ `google/gemini-4-neon-fast` ధర ఎక్కువ. చిత్రాలు, టూల్ కాల్స్ తీసుకునే మోడల్ లేదా `provider/model` ఎంచుకోండి. Whisper మాటను ఈ కంప్యూటర్‌లోనే టెక్స్ట్ చేస్తుంది, Vercel, మోడల్ ప్రదాతకు టెక్స్ట్, చిత్రాలు అందుతాయి. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | అందుబాటులో ఉంటే డిఫాల్ట్ `google/gemini-4-neon`. చిత్రాలు, టూల్ కాల్స్ తీసుకునే మోడల్ ఎంచుకోండి. ఆడియో కోసం **Voice** చూడండి. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT కోసం **Sign in** లేదా `codex login` చేయండి. Opensky Codexని సిద్ధంగా ఉంచుతుంది. మద్దతున్న మోడళ్లలో **Fast**, **Ultrafast** ఆదేశం ముగింపు విరామాన్ని 360 నుంచి 260 msకు తగ్గిస్తాయి, ఎక్కువ కోటా వాడవచ్చు. వాక్యం మధ్య ఆగితే **Use Codex settings** ఉంచండి. అభ్యర్థన విఫలమైతే API బిల్లింగ్‌కు మారదు. కీని సెట్టింగుల్లో ఇవ్వండి లేదా తెరవకముందు `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY` అమర్చండి. OpenRouter కనెక్షన్లు ఒకే కీ వాడతాయి. ప్రదాతను మార్చితే ఆటోమేటిక్ లిజనింగ్ ఆగుతుంది.

<a id="local"></a>

## మీ కంప్యూటర్‌లోనే నడపండి

- **Ollama.** Ollama ప్రారంభించి `ollama pull qwen3-vl:2b-instruct` నడపండి. **Settings → Connection**లో మోడల్ ఎంచుకోండి. డిఫాల్ట్ చిరునామా `127.0.0.1:11434`. ఆఫ్‌లైన్ వాడకానికి Ollama క్లౌడ్ ఫీచర్లు ఆపండి.
- **MonstarX Studio.** Mac లేదా Windowsలో Studioకి చిత్రాలు తీసుకునే మోడల్ లోడ్ చేయండి. నెట్‌వర్క్ షేరింగ్ ఆపి, స్థానిక API పోర్ట్ `8080` ఉంచండి. Openskyలో **MonstarX Studio** ఎంచుకుని **Refresh** చేసి సేవ్ చేయండి. Studio 0.6.0లో చిత్రాలకు **Memory Saver** ఆపండి.
- **Whisper.** కింద ఆదేశాలకు Node.js 22.18+ లేదా 24, CMake, C++ సాధనాలు, curl, tar కావాలి. బహుభాషా `base` 148 MB. సెటప్‌కు `--small` కలిపితే 488 MB మోడల్ తీసుకుంటుంది. సర్వర్ నడిపి **Refresh** నొక్కి **Whisper ready** ఉందో చూడండి. మాట నుంచి వచ్చిన టెక్స్ట్ అంతర్నిర్మిత ఆదేశానికి సరిపోతే తెర చిత్రం, విజన్ మోడల్ అవసరం లేదు. Whisper తప్పుగా వినొచ్చు, **Stop** నొక్కడానికి సిద్ధంగా ఉండండి.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** కింది ఆదేశాలు Studio సోర్స్ ఫోల్డర్‌లో నడపండి. మోడల్ దాదాపు 6.8 GB. తెర గురించి టెక్స్ట్ జవాబు కోసం **MiniCPM Live** ఎంచుకోండి. మౌనంలో కూడా ప్రతి సెకనుకు ఆడియో, ఒక JPEG స్థానిక సర్వర్‌కు వెళ్తాయి. డెస్క్‌టాప్ పని కోసం విజన్ మోడల్, Whisper వాడండి. **Stop** సెషన్ మూసి, `--memory-saver`లో మోడల్‌ను మెమరీ నుంచి తొలగిస్తుంది. సర్వర్‌ను <kbd>Ctrl</kbd> + <kbd>C</kbd>తో ఆపండి.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## స్పందన వేగం

యాప్ ఎప్పుడు తెర చిత్రాన్ని తీస్తుంది, కొన్ని మోడళ్లు ఒకే చెక్‌బాక్స్‌ను ఎందుకు తప్పించాయి, ప్రత్యక్ష ఆడియో, వీడియో పరీక్షల్లో ఏం తెలిసిందో రాశాను. [సాంకేతిక వ్యాసం](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive పని చేస్తూనే తెరను చూసి, మాట వింటుంది. పూర్తి డెస్క్‌టాప్ సెషన్ కోసం OpenAI పబ్లిక్ API నాకు దొరకలేదు. Gemini Live పని మధ్యలో తెర మార్పులు తీసుకుంటుంది, వీడియో సెకనుకు ఒక ఫ్రేమ్ పరిమితి. Opensky మొదట అంతర్నిర్మిత ఆదేశం చూస్తుంది, అవసరమైతే తెరను చిత్రిస్తుంది.

మాట మధ్యలో నకిలీ తెరను నీలం నుంచి ఎరుపుకు మార్చాను. ఎనిమిది ప్రయత్నాల్లో ఎరుపు గుర్తించింది. Gemini 4 Live, Gemini 3.8 Live కనెక్షన్ మధ్య విలువలు 0.83, 3.47 సెకన్లు; మాట ముగింపు నుంచి మొదటి పని అభ్యర్థన వరకు 1.31, 1.16 సెకన్లు. కృత్రిమ మాట, నిజమైన API వాడాం. క్లిక్ లేదా టైపింగ్‌కు ముందే సమయం ఆపాం.

48 GB M3 Maxలో సిద్ధమైన Whisper స్క్రోల్ అభ్యర్థన 369 msలో, మళ్లీ 309 msలో ఇచ్చింది. తెర చిత్రం తీయలేదు. చిత్రం మెమరీలో ఉన్నప్పటి నుంచి స్థానం నిర్ధారణ వరకు మధ్య విలువ, ఏడింటిలో సరిగ్గా చూపినవి పట్టికలో ఉన్నాయి. తప్పిన ప్రయత్నాల సమయమూ ఉంది.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live సిద్ధంగా ఉన్న ఆరు పరీక్షల్లో కొత్త రంగు చెప్పింది. టెక్స్ట్ జవాబు మధ్య విలువ 1.31 సెకన్లు. వేరే పరీక్షలో **Memory Saver** కొలిచిన గరిష్ఠ మెమరీని 11.47 నుంచి 9.89 GiBకు తగ్గించింది.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ఖర్చు

Opensky ఉచితం. అంతర్నిర్మిత ఆదేశాలకు, స్థానిక మోడళ్లకు API ఫీజు లేదు. ChatGPT Codex కోటా వాడుతుంది. USD అంచనాలో గంటకు 6 సెకన్ల 30 ఆదేశాలు, ఒక్కోదానికి ఒక పని, తదుపరి జవాబు, ప్రతి మూడు ఆదేశాలకు కొత్త సెషన్. Gemini Liveలో ఆదేశాల సంఖ్య ఒకటే, షేరింగ్ సమయం వేరు.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## అంతర్నిర్మిత ఆదేశాలు

తెర, మైక్ షేరింగ్ ఉంటే ముందుగా **Stop** నొక్కండి. `open calculator`, `open files`, `open browser` అందుబాటులో ఉన్న యాప్‌లు తెరుస్తాయి. `scroll down`, `scroll up 400`, `scroll down a little` పాయింటర్ కింద స్క్రోల్ చేస్తాయి.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ప్రయత్నించండి. `click`ని <kbd>Enter</kbd>తో పంపండి. `type Hello` క్రియాశీల యాప్‌లో టైప్ చేస్తుంది. `press primary+a` Macలో Command+A, Windows, Linuxలో Ctrl+A పంపుతుంది. `label Look here` తాత్కాలిక లేబుల్ చూపుతుంది.

`screenshot` క్లిప్‌బోర్డ్‌ను తెర చిత్రంతో మారుస్తుంది. `record 3` Movies లేదా Videosలో శబ్దం లేని WebM సేవ్ చేస్తుంది, 1–15 సెకన్లు ఎంచుకోవచ్చు. Apple Silicon Macలో బార్ తెరిచి 20 సార్లు `label` పరీక్షలో తెర రిఫ్రెష్‌కు ముందు మధ్య విలువ 7.7 ms, 95వ పర్సంటైల్ 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## సమస్యల పరిష్కారం

క్లిక్ తప్పితే ఖాళీ డాక్యుమెంట్‌లో స్కేలింగ్, ఫోకస్ తనిఖీ చేయండి. Hyprlandకు XWayland, `grim`, `wtype`, `wlrctl` అవసరం. ఇతర Wayland డెస్క్‌టాప్‌ల నియంత్రణ ఇంకా లేదు. Linux ట్రేకు స్టేటస్ సేవ, కీ సేవ్ చేయడానికి Secret Service లేదా KWallet కావాలి. మోడళ్లు కనబడకపోతే సర్వర్ నడిపి **Refresh** నొక్కండి. **Text only** కనిపిస్తే Whisper చూడండి. Omarchyలో ఆపే షార్ట్‌కట్ ముందే పరీక్షించి, సాధారణ యూజర్‌గా నడపండి.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## సోర్స్ నుంచి నిర్మించండి

Node.js 24, npm వాడండి. Linuxలో ముందుగా [డెస్క్‌టాప్ సాధనాలు](../linux.md) ఇన్‌స్టాల్ చేయండి.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ఫార్మాట్, ఆఫ్‌లైన్ పరీక్షలు, `npm run smoke` నకిలీ తెరతో వేరుగా గ్రాఫికల్ పరీక్ష, `npm run pack` ఇన్‌స్టాలర్ లేని యాప్, `npm run dist` ప్యాకేజీలు చేస్తాయి. `npm run test:local -- ollama` స్థానిక మోడల్ పరీక్ష. `npm run test:gemini` నిజమైన API వాడుతుంది, చార్జీలు రావచ్చు.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky స్వతంత్ర ప్రాజెక్ట్. [MIT లైసెన్స్](../../LICENSE) కింద వాడవచ్చు, మార్చవచ్చు, ఫోర్క్ చేయవచ్చు. Opensky ఖాతా, ప్రైవేట్ సర్వర్ అవసరం లేదు. ఇతర మోడళ్లకు, సేవలకు వారి నిబంధనలు వర్తిస్తాయి. [పరీక్షలకు కృతజ్ఞతలు](../../demo/README.md#credits).

© 2026 Saad Kamal
