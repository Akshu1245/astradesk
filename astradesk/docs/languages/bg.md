[← Езици](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · български

С Opensky управлявате компютъра си с глас или текст. Това е експериментална алтернатива с отворен код, вдъхновена от [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Помолете Opensky да посочи бутона за заглушаване във видеоразговор или да изтегли снимката с пръстените. Приложението отваря програми, щраква, въвежда текст и работи с няколко прозореца на macOS, Windows и Linux. Проектът започна като опит да се доближи до скоростта на Skydive с публични API. Приложението, тестовете и пакетите са създадени с GPT-6.3 Astra в Codex. Вие избирате модела за своите заявки. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Изтегляне и инсталиране

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Компилиране от изходния код](#build-from-source)

| Платформа | Изтегляне | Инсталация |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | На Mac отворете DMG файла и плъзнете Opensky в **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | В Windows стартирайте `Setup.exe`. За портативния ZIP, извадете цялата папка и стартирайте `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Под Linux инсталирайте нужните инструменти, разархивирайте файла и изпълнете `./opensky`. [Линукс ръководство](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Проверете за обновявания от **Settings → Preferences → Check for Updates** или от менюто в системната област. Можете да включите ежедневна проверка в GitHub. Вграденото инсталиране работи на macOS и с Linux AppImage. За архив `tar.gz` обновете ръчно.

Инсталационните файлове за macOS и Windows са подписани. Apple извърши нотариална проверка на приложението за Mac и на образа на диска. На Linux инсталирайте инструмента X11 по-долу или следвайте ръководството Omarchy за експериментална поддръжка на Hyprland с един активен дисплей. Другите настолни компютри на Уейланд не се поддържат. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Демонстрация

[![Opensky пазаруване по глас на Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

В демонстрацията Opensky намира розов Instax Mini 13 в JB Hi-Fi, отваря отзив и добавя фотоапарата в количката при поискване. Записът е от Linux с ChatGPT и GPT-6.3 Astra в режим Fast. Изпълнението отне 73 секунди. В 33-секундния клип паузите са изрязани и са добавени синтезиран глас и музика. [Гледайте със субтитри](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Втора демонстрация · 3:40 · 2048 → LibreOffice → Excalidraw → тапет](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Втора демонстрация · 3:40 · 2048 → LibreOffice → Excalidraw → тапет](https://anilkumara9.github.io/astradesk/#stargazing)

## Първо стартиране

За проба без регистрация изберете **Skip for now**, въведете `label Здравей` и натиснете <kbd>Enter</kbd>. Ще видите кратък поздрав.

1. **Connection** — При настройката или в **Settings** изберете доставчик и модел. Opensky може да открие вече настроен доставчик или влизане в ChatGPT през Codex. Ако няма конфигурация, първото предложение е Gemini 4 Live. За глас търсете **Voice** или **Live audio + video**.
2. **Continue → Check all permissions** — На Mac разрешете **Accessibility** и **Screen Recording** и отворете приложението отново, ако системата го поиска. За говор разрешете **Microphone**. Windows блокира управлението на прозорци с администраторски права. Под Linux проверката обхваща нужните системни инструменти.
3. **Start listening** / **Use text only** — Изберете слушане или само текст. За текстов модел запазете настройките с **Save changes**. Доставчикът и моделът се виждат под полето за въвеждане и могат да се сменят от **Settings → Connection**.

На Mac изберете **Settings → Permissions → Microphone → Allow**. Ако сте отказали достъп, разрешете Opensky в **Privacy & Security → Microphone** в системните настройки на macOS. Затворете приложението напълно и го отворете отново.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Покажете лентата с клавишната комбинация или от системната област. Лентата се скрива, докато Opensky изпълнява задачата. При конфликт променете комбинацията в **Preferences**.

> [!IMPORTANT]
> **Stop** — Прекратете сесията от лентата или менюто в системната област. Gemini Live и MiniCPM Live споделят звука от микрофона и основния екран дори в тишина. MiniCPM обработва потока локално. **Listen automatically on launch** — Ако включите тази настройка, споделянето започва при отваряне на Opensky. Затворете личните прозорци и наблюдавайте действията. [Конфиденциалност и потоци от данни](../../SECURITY.md)

<kbd>Esc</kbd> — По време на задача натиснете веднъж, за да спрете. Натиснете отново до една секунда, за да скриете лентата. За Omarchy добавете плаващия прозорец и комбинациите от ръководството. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Език и локални команди

**Settings → Connection → Language** — Изберете езика си за кратки гласови команди и отговори или използвайте автоматично откриване, за да смените езика. **Automatic** · [Компилиране от изходния код](#build-from-source) · [Изборник на език](../screenshots/languages.png)

Въведете тези примери в лентата, за да ги изпълните без модел. `Превърти надолу` · `Превърти нагоре` · `Отвори калкулатора` · `Отвори браузъра`

Напишете заповед директно в лентата, за да пропуснете модела. Спрете всяка сесия, за да спрете екрана и микрофона. За първото изпитване използвайте празен документ или пренасяна страница.

| Тип | Резултат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Отворете приложение, което е на разположение на вашия десктоп. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Свъртете се под указателя. |
| `click` · `type Hello` | Кликнете върху указателя или въведете в активното приложение. Натиснете Enter, за да подадете. |
| `press primary+a` · `select all` | Изберете всички с команд+А на Mac или Ctrl+A на Windows и Linux. |
| `next tab` · `zoom in` · `bold the selection` | Използвайте клавиатурата на приложението. |
| `open downloads` | **Downloads** |
| `label Здравей` | Покажи ми временен етикет. |
| `screenshot` · `record 3` | Замените клипборда с екранна снимка или запазете мълчалива WebM в папката Филми или видеоклипове. Записване поддържа 1 до 15 секунди. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

По-дългите искания зависят от модела. За офлайн говор използвайте многоезичен Whisper, когато той поддържа езика. Whisper може да чуе погрешно речта и признатата команда може да действа незабавно, така че останете на клавиатурата. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Въведете искане</td><td>Попитай на глас.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Изберете връзка и модел</td><td>Проверете разрешенията за работен стол и микрофон</td></tr>
</table>

Тези скриншоти показват примерни данни за macOS. Проверките на разрешенията варират в зависимост от операционната система. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Избор на връзка

**Settings → Connection** — Gemini Live е полезен, когато екрана се променя, докато говориш. Ако Codex вече е регистриран в ChatGPT, гласният модел може да използва квотата на плана без отделни кредити за API. Изберете локален вариант, след като изтеглите модела, за да работите офлайн.

| Свързаност | Как работи и какво ти трябва |
| --- | --- |
| ChatGPT · Codex | Изпраща кратък гласен клип и снимка на екрана след пауза. Регистрирайте се с ChatGPT и изберете модел, който може да говори с глас. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Излъчва аудио и екранни актуализации с помощта на дефолтния модел по-долу. `gemini-4-live` · [Ключ към Google Gemini API](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Излъчва аудио и екранни актуализации чрез OpenRouter. Ключът се нуждае от достъп в реално време. `google/gemini-3.8-live` · [OpenRouter API ключ](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Излъчва аудио и изпраща снимка на екрана, когато започва речта, плюс нова снимка в края, ако се промени екранът. Използвайте OpenAI API ключ с достъп в реално време. Това се разплаща отделно от ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Изпраща текст и екранна снимка при нужда. За гласови команди използвайте локален Whisper. Моделът по подразбиране е от по-скъп тарифен план. `google/gemini-4-neon-fast` · [Ключ на API Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Изпраща текстово искане или гласови клипове с скриншот. Изберете модел, който поддържа изображения и инструментални обаждания, и проверете дали поддържате глас преди да използвате реч. `google/gemini-4-neon` · [Каталог на модели](https://openrouter.ai/models) |
| Ollama | Използва инсталиран модел за локално виждане. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Използва визуалния модел, зареден в приложението Studio на този компютър. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Експериментален локален микрофон и екран. Отговори в текст без втори модел или API ключ. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky държи Codex готов между молбите. С поддържани модели като GPT-6.3 Astra, по-бързите настройки съкратяват паузата, която завършва заповед от 360 до 260 ms и могат да използват повече от разрешението ви. За по-дълги паузи в изреченията използвайте дефолтните настройки на Codex. Провалил запитване не се превръща в платено разплащане на API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Започнете да споделяте с микрофона. Стоп завършва и двата поток. Текстовият режим изпраща изображения при поискване и отговорите се появяват в лентата.
- **OpenAI Realtime** — Изберете или въведете идентификационен модел. Запазеният модел има приоритет над променливата среда. `OPENSKY_MODEL`
- **Vercel AI Gateway** — В **Settings → Connection** поставете API ключа и изберете модел с поддръжка на изображения и извикване на инструменти. За глас стартирайте Whisper и натиснете **Refresh**. Звукът остава на компютъра, а Vercel и избраният доставчик получават транскрипта и екранните снимки, когато е нужен моделът. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Поставете API ключа в **Settings** или задайте съответната променлива преди стартиране. Двете връзки с OpenRouter използват един ключ. При смяна на доставчика автоматичното слушане се изключва. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Локални модели

Първо изтеглете файловете. Местните услуги работят отделно от Opensky и могат да работят без интернет или такси за API след настройка. Opensky се свързва с локалната машина и не се превключва към облачен доставчик, ако локалният сървър се проваля. [Пълен местен ръковод за настройки](../local.md)

- **Ollama** — Стартирайте Ollama и изключете облачните функции. Изтеглете модел, който приема изображения, изберете го в **Settings → Connection → Ollama** и запазете. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — На Mac или Windows заредете в MonstarX Studio модел за изображения като Qwen4 35B-A3B 4-bit. Оставете мрежовото споделяне изключено. Натиснете **Refresh** в Opensky при смяна на модела. В Studio 0.6.0 изключете **Memory Saver**, за да използвате изображения. `127.0.0.1:8080`
- **Whisper** — Командите по-долу изграждат whisper.cpp и изтеглят многоезичния модел `base` (148 MB). Вариантът `small` е 488 MB. Нужни са Node.js 22.18 или по-нов, CMake, C++ инструменти, curl и tar. Помощният сървър е тестван на Apple Silicon. Версиите за Windows и Linux са експериментални. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Оставете сървъра да работи. В **Settings → Connection** изберете Ollama, MonstarX Studio или Vercel AI Gateway и натиснете **Refresh**. Потърсете **Whisper ready**. Разрешете микрофона и пробвайте команда за превъртане. Ако транскриптът съвпадне с вградена команда, приложението не прави снимка и не извиква модела за изображения. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Изпълнете следващите команди от клонираното хранилище на Studio. Файловете на модела са около 6,8 GB. Изберете **MiniCPM Live** и натиснете **Start listening**. Сървърът получава по една секунда звук и един JPEG, включително в тишина. Отговорите са текстови. **Stop** прекратява сесията и освобождава модела в режим **Memory Saver**. Спрете сървъра в терминала с <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Латентност и архитектура

Opensky се занимава директно с местните команди. За други заявки той заснема екрана, когато избраната връзка се нуждае от изображение. Инженерната статия обяснява решението за екранно изображение, защо няколко модели изглежда са пропуснали една и съща кутия за проверка и как са били провеждани живите аудио и видео тестове. [Вътре на Opensky.](https://saadkamal.github.io/opensky/inside-opensky/)

В симулираната среда фонът се смени от син на червен по средата на гласовия запис. И в осемте опита двата модела Gemini Live отговориха „червено“, по четири опита на модел. Таблицата показва медиани от реални API заявки със синтезирана реч. Времето за свързване се измерва веднъж на сесия. Второто измерване завършва при заявката за действие, преди натискането на клавиш или щракването.

| Жив модел | Свързване за секунди | Краят на речта в действие за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

При Gemini Live Google допуска един кадър в секунда. В теста първата заявка за действие дойде след края на речта. Skydive измерва време от появата на нова информация до щракване, така че резултатите не са пряко съпоставими. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Видео лимит](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод на изпитване и данни](../latency.md)

При вече зареден Whisper на M3 Max с 48 GB памет командата за превъртане отне 369 ms от края на речта до заявката за действие и 309 ms при повторението. Нямаше екранна снимка. За `label` на Apple Silicon при отворена лента 20 опита дадоха медиана 7,7 ms и 95-и персентил 10,1 ms до обновяване на слоя, преди опресняване на дисплея.

Тестите по-долу изискват от моделите на зрението да насочват към седем контролни точки. Времето започва с изображението в паметта и завършва след като Opensky провери предложените знаци. В резултатите се включват и неточните попадения.

| Модел на видение | Медиан в секунди | Знаци вътре в целта |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

В отделен тест MiniCPM Live позна новия цвят при всичките шест опита със зареден модел. Медианата до текстов отговор беше 1,31 s. В друга сесия **Memory Saver** намали измерения пик на паметта на сървъра от 11,47 на 9,89 GiB. [Местни срокове и оценка на моделите](../latency.md#local-models) · [Резултати от суровините](../benchmarks/)

## Разходи

Opensky е безплатен. Локалните команди и модели нямат такса за API. ChatGPT използва квотата ви в Codex. Сметките в щатски долари приемат 30 шестсекундни гласови команди на час, едно действие и една последваща заявка на команда и нова сесия след всяка трета команда.

| Свързаност | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 минути споделяне на час | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 минути споделяне на час | $3.08 | $15.39 | $24.63 |

И двата реда за Gemini Live отчитат едни и същи 30 команди. Сметката се променя според времето, през което оставяте микрофона и екрана включени между командите. [Цени и допускания](../costs.md)

## Отстраняване на проблеми и поверителност

- Ако лентата не се отваря, използвайте менюто на плочката за проверка на клавиатурата. Hyprland може да задържи основните ключове. Следвайте ръководството Omarchy и изпробвайте прекратяването на спиране преди да делегирате действия на работното място. [Линукс ръководство](../linux.md)
- Ако кликване, вписване или улавяне се провалят, проверете разрешенията на macOS и необходимите настолни инструменти на Linux. Изпробвайте срещу празен документ и проверете подравняването на показателя, ако използвате скалиране на дисплея. На Linux, Opensky може да забележи движение на указателя по време на задачата, но не може да открие надеждно, когато започнете да пишете.
- Ако няма модели, стартирайте локалния сървър и натиснете **Refresh**. Ако виждате **Text only**, проверете Whisper и разрешението за микрофона. При MiniCPM освободете паметта от другите големи модели и изчакайте първоначалното зареждане.
- Облачните доставчици могат да получават екранни снимки, аудио или транскрипти в зависимост от връзката. Местните служби използват адреси с обратна връзка. Другия софтуер на компютъра може да се преструва на локален сървър, а спряният процес MiniCPM може да остави временни медийни файлове зад себе си. [Безопасност и поверителност](../../SECURITY.md)

<a name="build-from-source"></a>

## Компилиране от изходния код

Използвайте Node.js 24 и npm. На Linux, първо инсталирайте инструментите за работа. [Линукс ръководство](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Командиране | Целта |
| --- | --- |
| `npm run check` | Проверете форматирането и проверете тестовете offline. |
| `npm run smoke` | Започнете изолиран графичен тест с синтетични данни от екрана и без модели. |
| `npm run test:gemini` | Измерване на искане на Gemini Live с симулиран десктоп. Възможно е да се прилагат такси за API. [Инструкции за изпитване](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Изпробвайте местния модел с екранни снимки. [Местни референтни показатели](../latency.md#local-models) |
| `npm run pack` | Създайте и проверявайте непаковано приложение за текущата операционна система. |
| `npm run dist` | Създайте инсталатори и архиви за целевата система. |

Когато докладвате грешка, включете операционната си система, въвеждането, което сте опитали и какво се е случило. В ръководството, в което участват, се обясняват драйвърите на работното място, разпознаването на командите, моделните сесии и проверките на освобождаването. [Докладване на проблем](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Допълнителен ръковод](../../CONTRIBUTING.md)

## Лиценз

MIT разрешава използване, промени и създаване на собствени версии на Opensky. За приложението не е нужна регистрация в Opensky или частен сървър. Услугите и моделите на трети страни имат собствени условия. [MIT](../../LICENSE) · [Сравнителни кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
