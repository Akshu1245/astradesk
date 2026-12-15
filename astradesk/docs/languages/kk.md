[← Тілдер](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Қазақ тілі

[Жүктеп алу](#download) · [Жылдам бастау](#quick-start) · [Қосылым мен модельді таңдау](#connections) · [Жергілікті іске қосу](#local) · [Жауап беру жылдамдығы](#latency) · [Құны](#costs) · [Бастапқы кодтан жинау](#build-from-source)

Opensky — macOS, Windows және Linux жұмыс үстелін дауыспен не мәтінмен басқаратын тәжірибелік ашық кодты қолданба. Бейнеқоңырауда «Микрофонды өшіру түймесін көрсет» деп сұраңыз. Галереяда «Сақиналары бар суретті жүктеп ал» деп көріңіз. Opensky қолданбаларды ашады, тінтуірмен шертеді және әртүрлі терезеге мәтін енгізеді. Жобаға [OpenAI Skydive](https://openai.com/index/meet-skydive/) көрсетілімінің жылдамдығы түрткі болды. Мен ашық API арқылы күту уақытын қаншалықты азайтуға болатынын сынадым. Бағдарлама, сынақтар және үш платформаға арналған пакеттер Codex ішіндегі [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) көмегімен жасалды. Қолданбада модельді өзіңіз таңдайсыз.

<a id="download"></a>

## Жүктеп алу

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Жаңартуды **Settings → Preferences → Check for Updates** немесе жүйелік науа арқылы тексеріңіз. Қаласаңыз, **Check GitHub daily for updates** опциясын қосыңыз. Mac пен Linux AppImage жаңартуларды қолданба ішінен орнатады. `tar.gz` нұсқасын қолмен жаңартыңыз.

| OS | Жүктеп алу | Орнату |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG файлын ашып, Opensky қолданбасын **Applications** бумасына сүйреңіз. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Орнатқышты іске қосыңыз. ZIP қолдансаңыз, буманы түгел ашып, `Opensky.exe` файлын іске қосыңыз. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage үшін `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [Жұмыс үстелі құралдарын](../linux.md) орнатып, архивті ашыңыз да `./opensky` іске қосыңыз. |

Mac пен Windows файлдарына цифрлық қолтаңба қойылған. Apple Mac қолданбасы мен диск кескінін нотариаттық тексеруден өткізген. Omarchy / Hyprland қолдауы тәжірибелік және бір белсенді дисплейді қажет етеді. X11 үшін `xdotool` керек.

## Дауыспен сатып алу

Opensky-ден JB Hi-Fi сайтынан қызғылт Instax Mini 13 іздеуді, пікірлерді ашуды және камераны себетке салуды сұрадым. Сеанс сол жерде аяқталды. Субтитрі бар бейне 33 секунд. Linux жүйесінде ChatGPT пен GPT-6.3 Astra **Fast** арқылы орындалған әрекет 73 секундқа созылды. Бейнеде үзілістерді қысқартып, синтезделген дауыс пен музыка қостым. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Дауыспен сатып алу](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Десктоп көрсетілімі · 3 минут 40 секунд · 2048 → LibreOffice → Excalidraw → тұсқағаз](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Десктоп көрсетілімі · 3 минут 40 секунд · 2048 → LibreOffice → Excalidraw → тұсқағаз](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Жылдам бастау

Тіркелгісіз тексеру үшін **Skip for now** таңдаңыз, `label Сәлем` енгізіп, <kbd>Enter</kbd> басыңыз. Экранда уақытша белгі шығады.

1. Дауыспен басқару немесе экран жайында сұрау үшін **Connection** ашыңыз. Google AI Studio кілті болса, әдепкі модель — **Gemini 4 Live**. Opensky бапталған қызметті немесе Codex ішіндегі ChatGPT сеансын да анықтайды. Дауысты пайдалану үшін **Voice** не **Live audio + video** белгісін іздеңіз.
2. **Continue → Check all permissions** таңдаңыз. Mac жүйесінде **Accessibility** және **Screen Recording** рұқсаттарын беріп, қажет болса, қолданбаны қайта ашыңыз. Windows жүйесінде әкімші құқығымен ашылған терезелерді басқару мүмкін емес. Linux керек құралдарды тексереді. Дауыс үшін **Microphone** рұқсатын беріңіз.
3. **Start listening** не **Use text only** таңдаңыз. Мәтіндік модель үшін **Save changes** басыңыз. Модель атауы енгізу өрісінің төменгі жағында көрінеді, оны **Settings → Connection** ішінде өзгертуге болады. <kbd>Ctrl</kbd> + <kbd>Space</kbd> немесе жүйелік науадағы **Show Opensky** пәрмені жолақты көрсетеді. Әрекет кезінде жолақ экранға бөгет жасамайды. Перне тіркесімі қабаттасса, **Preferences** ашыңыз.

Mac жүйесінде **Settings → Permissions → Microphone → Allow** таңдаңыз. Рұқсат берілмеген болса, macOS жүйесіндегі **Privacy & Security → Microphone** бөлімінде Opensky-ге рұқсат беріңіз де, қолданбадан толық шығып, қайта ашыңыз.

> [!IMPORTANT]
> Сеансты жолақтағы не науадағы **Stop** арқылы аяқтаңыз. Жалпы перне тіркесімі істесе, <kbd>Esc</kbd> тапсырманы тоқтатады, бір секунд ішінде қайталап басу жолақты жасырады. Hyprland жүйесінде <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> пернелеріне `opensky --stop` тағайындауға болады. **Gemini Live және MiniCPM Live тіпті үнсіз кезде микрофон мен негізгі экранды бөліседі.** MiniCPM деректі осы компьютерде өңдейді. **Listen automatically on launch** қолданба ашылғанда бөлісуді бастайды. Жеке терезелерді жауып, әрекеттерді бақылаңыз. **Stop** орындалып қойған әрекетті кері қайтармайды.

[Opensky · Security](../../SECURITY.md)

### Қазақша пайдалану

**Settings → Connection → Language** ашыңыз. Тіл ауыстырсаңыз **Automatic** қалдырыңыз немесе қысқа дауыстық пәрмен мен жауап үшін қазақ тілін таңдаңыз. `Төмен айналдыр` · `Жоғары айналдыр` · `Калькуляторды аш` · `Браузерді аш` терсеңіз, пәрмен жергілікті орындалады. Күрделі сұраулар мен дауыс тілдері модельге байланысты.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Интерфейс

Суреттерде macOS және мысал деректер көрсетілген. Рұқсат тексерістері жүйеге байланысты. **Preferences** бөлімінде пернелерді, тінтуір жылдамдығын және қосымша нұсқауларды баптауға болады.

| Жылдам бастау | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Қосылым мен модельді таңдау

| **Settings → Connection** | Қосылым мен модельді таңдау | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex ішінде ChatGPT тіркелгісіне кіріңіз. Пауза кезінде дыбыс үзіндісі мен экран кескіні жіберіледі. Дауыс үшін **Voice** белгісі керек. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Аудио мен экран үздіксіз жіберіледі. Әдепкі модель — `gemini-4-live`. Мәтін режимінде кескін қажет кезде жіберіледі. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Әдепкі модель — `gpt-realtime-2.1`. Қысқа пәрмендерге mini нұсқасын көріңіз. Сөйлей бастағанда экран кескіні жіберіледі, кідіргенде экран өзгерген болса, жаңа кескін жіберіледі. ChatGPT-тен бөлек есептеледі. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Қажет кезде мәтін мен экран кескінін жібереді. Әдепкі `google/gemini-4-neon-fast` тарифі жоғарырақ. Кескін мен құралдарды қолдайтын модельді таңдаңыз немесе `provider/model` енгізіңіз. Whisper дыбысты осы компьютерде мәтінге айналдырады, Vercel мен модель қызметі мәтін мен кескінді алады. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Қолжетімді болса `google/gemini-4-neon` таңдалады. Модель кескін мен құралдарды қолдауы қажет. Дауыс үшін **Voice** белгісін қараңыз. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT үшін **Sign in** таңдаңыз немесе `codex login` орындаңыз. Opensky Codex-ті дайын күйде ұстайды. Қолдау бар модельдерде **Fast** және **Ultrafast** сөйлеудің аяқталуын анықтайтын кідірісті 360-тан 260 мс-қа қысқартады және лимитті көбірек жұмсауы мүмкін. Сөйлем ортасында жиі тоқтасаңыз, **Use Codex settings** қолданыңыз. Қате болса, ақылы API-ге ауыспайды. Кілтті баптауға енгізіңіз немесе қолданба ашылмай тұрып `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY` айнымалысын орнатыңыз. OpenRouter қосылымдарының кілті ортақ. Қызметті ауыстыру автоматты тыңдауды өшіреді.

<a id="local"></a>

## Жергілікті іске қосу

- **Ollama.** Ollama іске қосып, `ollama pull qwen3-vl:2b-instruct` пәрменін орындаңыз, содан кейін **Settings → Connection** ішінде модельді таңдаңыз. Әдепкі мекенжай `127.0.0.1:11434`. Офлайн режимге Ollama бұлт функцияларын өшіріңіз.
- **MonstarX Studio.** Mac не Windows жүйесіндегі Studio-да кескін қабылдайтын модельді жүктеңіз, желіге бөлісуді өшіріп, жергілікті API `8080` портын қалдырыңыз. Opensky ішінен **MonstarX Studio** таңдап, **Refresh** басып, сақтаңыз. Studio 0.6.0 кескіндер үшін **Memory Saver** өшіруді қажет етеді.
- **Whisper.** Төмендегі пәрмендерге Node.js 22.18+ немесе 24, CMake, C++ құралдары, curl және tar керек. Көптілді `base` моделі 148 МБ. Орнатуға `--small` қосқанда 488 МБ модель жүктеледі. Серверді іске қосып, **Refresh** басып, **Whisper ready** белгісін тексеріңіз. Дауыс мәтіні кіріктірілген пәрменге дәл келсе, экран кескіні мен көру моделі қолданылмайды. Қате танылған пәрмен іске қосылуы мүмкін, **Stop** басуға дайын болыңыз.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Келесі пәрмендерді Studio кодының бумасында орындаңыз. Модель шамамен 6,8 ГБ. Opensky-де **MiniCPM Live** таңдасаңыз, өзгеріп тұрған экран туралы мәтіндік жауап аласыз. Әр секундта дыбыс пен JPEG жергілікті серверге жіберіледі, үнсіздік те кіреді. Әрекет жасауға көру моделі мен Whisper таңдаңыз. **Stop** сеансты аяқтайды, `--memory-saver` қосылғанда модельді босатады. Серверді <kbd>Ctrl</kbd> + <kbd>C</kbd> арқылы тоқтатыңыз.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Жауап беру жылдамдығы

Қолданба экранды қашан түсіретінін, бірнеше модельдің неге бір құсбелгіні өткізіп алғанын және тікелей дыбыс пен бейне сынағынан не байқағанымды жаздым. [Техникалық мақала](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive әрекет кезінде де көріп, естіп отырады. Толық жұмыс үстелі сеансына арналған ашық OpenAI API таппадым. Gemini Live жаңартуларды әрекет кезінде алады, бейне секундына бір кадрмен шектелген. Opensky алдымен кіріктірілген пәрмендерді тексеріп, керек кезде экранды түсіреді.

Сынақта экран дауыс ортасында көктен қызылға өзгерді. Сегіз сынақтың бәрінде қызыл анықталды. Gemini 4 Live және Gemini 3.8 Live қосылуының медианасы 0,83 және 3,47 с, сөз аяқталғаннан әрекет сұрауына дейін 1,31 және 1,16 с болды. Синтезделген дауыс және нақты API қолданылды, уақыт шерту не перне басудан бұрын тоқтатылды.

48 ГБ M3 Max жүйесінде дайын Whisper айналдыруды 369 мс, қайталағанда 309 мс ішінде жіберді. Экран түсірілмеді. Кестеде кескін жадта тұрған сәттен сұралған орын тексерілгенге дейінгі медиана және жеті нысананың қаншасына тигені берілген. Қате көрсетілгендер де есептелді.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live дайын тұрған алты сынақта жаңа түсті дұрыс тауып, мәтін жауабының медианасы 1,31 с болды. Бөлек сынақта **Memory Saver** өлшенген жад максимумын 11,47-ден 9,89 GiB-қа түсірді.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Құны

Opensky тегін. Кіріктірілген пәрмендер мен жергілікті модельдерге API ақысы жоқ. ChatGPT Codex лимитін пайдаланады. АҚШ долларымен есептеу сағатына 6 секундтан 30 дауыстық пәрменді, әр пәрменге бір әрекет және жалғастыруды, әр үш пәрменнен кейін жаңа сеансты болжайды. Gemini Live пәрмендерінің саны бірдей, бөлісу уақыты әртүрлі.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Кіріктірілген пәрмендер

Экран не микрофон бөлісіліп жатса, алдымен **Stop** басыңыз. `open calculator`, `open files`, `open browser` қолжетімді қолданбаларды ашады. `scroll down`, `scroll up 400`, `scroll down a little` меңзер астын айналдырады.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` пәрмендерін де сынаңыз. `click` пәрменін <kbd>Enter</kbd> арқылы жіберіп, меңзер тұсын шертіңіз. `type Hello` белсенді терезеге мәтін енгізеді. `press primary+a` Mac-та Command+A, Windows пен Linux-та Ctrl+A жібереді. `label Look here` уақытша белгі көрсетеді.

`screenshot` алмасу буферін экран кескінімен ауыстырады. `record 3` Movies не Videos ішінде үнсіз WebM сақтайды, 1–15 секунд таңдауға болады. Apple Silicon Mac-та ашық жолақпен `label` пәрменінің 20 сынағында қабат жаңаруының медианасы 7,7 мс, 95-процентилі 10,1 мс болды. Экранның жаңару уақыты есептелмеді.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Ақауларды жою

Шерту нысанаға тимесе, бос құжатта масштаб пен фокусты тексеріңіз. Hyprland үшін XWayland, `grim`, `wtype`, `wlrctl` қажет. Басқа Wayland орталарын басқару әзірге қолжетімсіз. Linux жүйесінде науа белгішесіне күй хабарландыру қызметі, кілт сақтауға Secret Service не KWallet керек. Модельдер тізімі бос болса, серверді қосып **Refresh** басыңыз. **Text only** болса, Whisper тексеріңіз. Omarchy тоқтату пернесін алдын ала сынап, қолданбаны қарапайым пайдаланушымен қосыңыз.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Бастапқы кодтан жинау

Node.js 24 және npm қолданыңыз. Linux үшін алдымен [жұмыс үстелі құралдарын](../linux.md) орнатыңыз.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` пішім мен офлайн сынақтарды тексереді, `npm run smoke` жасанды экранмен оқшауланған графикалық сынақ жүргізеді, `npm run pack` орнатқышсыз қолданба жинайды, `npm run dist` дестелерді жасайды. `npm run test:local -- ollama` жергілікті модельді сынайды. `npm run test:gemini` нақты API-ге қосылады, ақы алынуы мүмкін.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky — тәуелсіз жоба. [MIT лицензиясы](../../LICENSE) бойынша пайдалануға, өзгертуге және тармақ жасауға болады. Opensky тіркелгісі не жеке сервер қажет емес. Сыртқы қызметтер мен модельдердің өз шарттары бар. [Сынаққа үлес қосқандар](../../demo/README.md#credits).

© 2026 Saad Kamal
