[← Мови](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · українська

Керуйте комп’ютером голосом або текстовими командами. Opensky — експериментальна альтернатива з відкритим кодом, натхненна проєктом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Попросіть Opensky показати кнопку вимкнення мікрофона у відеодзвінку або завантажити зображення з каблучками. У macOS, Windows і Linux програма може відкривати застосунки, клацати, вводити текст і працювати з різними вікнами. Проєкт почався зі спроби з’ясувати, наскільки публічні API можуть наблизитися до швидкості демонстрації Skydive. Застосунок, тести й пакети зібрані за допомогою GPT-6.3 Astra у Codex. Модель для виконання запитів вибираєте ви. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Завантаження й установлення

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Збирання з вихідного коду](#build-from-source)

| Платформа | Завантаження | Інсталяція |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | На Mac відкрийте файл DMG і перетягніть Opensky до папки **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | У Windows запустіть `Setup.exe`. Для портативного ZIP витягнути всю папку і запустити `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — У Linux установіть потрібні інструменти, розпакуйте архів і виконайте `./opensky`. [Руководство Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Перевірте оновлення через **Settings → Preferences → Check for Updates** або меню в області сповіщень. Можна ввімкнути щоденну перевірку в GitHub. Встановлення із застосунку працює на macOS і в Linux із пакетом AppImage. Архів `tar.gz` оновлюйте вручну.

Файли для macOS і Windows мають цифровий підпис. Apple перевірила програму для Mac та образ диска через свою службу нотаризації. На Linux встановити інструмент X11 нижче або слідувати керівництву Omarchy для експериментальної підтримки Hyprland з одним активним дисплеєм. Інші настільні комп'ютери Вейленду не підтримуються. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Демонстрація

[![Opensky покупки голосом на Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

У демонстрації Opensky знаходить рожевий Instax Mini 13 у магазині JB Hi-Fi, відкриває відгук і на прохання додає камеру до кошика. Відео записано в Linux із ChatGPT та GPT-6.3 Astra в режимі Fast. Виконання тривало 73 секунди. У 33-секундному ролику паузи вирізано й додано синтезований голос і музику. [Дивитися із субтитрами](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Друге демо · 3:40 · 2048 → LibreOffice → Excalidraw → шпалери](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Друге демо · 3:40 · 2048 → LibreOffice → Excalidraw → шпалери](https://anilkumara9.github.io/astradesk/#stargazing)

## Перший запуск

Щоб спробувати без облікового запису, виберіть **Skip for now**, введіть `label Привіт` і натисніть <kbd>Enter</kbd>. З’явиться привітання.

1. **Connection** — Виберіть постачальника й модель під час налаштування або в **Settings**. Opensky може знайти наявну конфігурацію або вхід до ChatGPT через Codex. Якщо конфігурації немає, першою пропонується Gemini 4 Live. Для голосу шукайте **Voice** або **Live audio + video**.
2. **Continue → Check all permissions** — На Mac надайте дозволи **Accessibility** і **Screen Recording**. Якщо система попросить, відкрийте Opensky знову. Для голосу дозвольте **Microphone**. У Windows застосунок не керує вікнами з підвищеними правами. У Linux він перевіряє наявність потрібних інструментів.
3. **Start listening** / **Use text only** — Виберіть голос або текст. Для текстової моделі збережіть налаштування через **Save changes**. Постачальника й модель показано під полем введення, їх можна змінити в **Settings → Connection**.

На Mac виберіть **Settings → Permissions → Microphone → Allow**. Якщо ви раніше відхилили запит, дозвольте Opensky використовувати мікрофон у системних параметрах macOS **Privacy & Security → Microphone**. Повністю закрийте програму й відкрийте її знову.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Відкрийте панель сполученням клавіш або з меню області сповіщень. Під час роботи Opensky панель прибирається з екрана. Якщо сполучення вже зайняте, змініть його в **Preferences**.

> [!IMPORTANT]
> **Stop** — Завершіть сеанс із панелі або меню в області сповіщень. Gemini Live та MiniCPM Live передають звук мікрофона й зображення основного екрана навіть у тиші. MiniCPM обробляє потік локально. **Listen automatically on launch** — Коли цей параметр увімкнений, передавання починається одразу після запуску Opensky. Закрийте приватні вікна й стежте за діями. [Конфиденциальність та потоки даних](../../SECURITY.md)

<kbd>Esc</kbd> — Під час завдання натисніть один раз для зупинки, а потім ще раз протягом секунди, щоб приховати панель. Для Omarchy скористайтеся правилами плаваючого вікна й сполученнями клавіш із посібника. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Мова та локальні команди

**Settings → Connection → Language** — Виберіть свою мову для коротких голосових команд і відповідей або використовуйте автоматичне виявлення для обміну мовами. **Automatic** · [Збирання з вихідного коду](#build-from-source) · [Вибір мови](../screenshots/languages.png)

Введіть ці приклади в панель, щоб виконати команди без моделі. `Прокрути вниз` · `Прокрути вгору` · `Відкрий калькулятор` · `Відкрий браузер`

Запишіть команду прямо в панель, щоб пропустити модель. Перш за все зупиніть будь-яку живу сесію, щоб припинити трансляцію екрану і мікрофона. Для першого випробування використовуйте порожній документ або переміщаючу сторінку.

| Тип | Результат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Відкрийте додаток, доступний на робочому столі. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Прокрутіть під показником. |
| `click` · `type Hello` | Націсніть на показник або введіть в активне додаток. Натисніть Enter, щоб подати. |
| `press primary+a` · `select all` | Виберіть все за допомогою команди + А на Mac або Ctrl + A на Windows і Linux. |
| `next tab` · `zoom in` · `bold the selection` | Використовуйте клавіатурні скорочення в додатку. |
| `open downloads` | **Downloads** |
| `label Привіт` | Покажіть тимчасову етикетку. |
| `screenshot` · `record 3` | Замінюйте кліпборд скриншотом або збережте мовчазну WebM в папці Фільми або відео. Запис підтримує від 1 до 15 секунд. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Більш довгі запити залежать від моделі. Для офлайн-мовлення використовуйте багатомовний Whisper, коли він підтримує мову. Шіпот може неправильно почути мову і визнана команда може діяти відразу, тому залишайтеся на клавіаторії. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Введіть запит</td><td>Запитай гостро.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Виберіть зв'язок і модель</td><td>Перевірте дозвіли для робочого столу та мікрофона</td></tr>
</table>

Ці скриншоти показують прикладні дані на macOS. Перевірки дозволів варіюються за операційною системою. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Вибір підключення

**Settings → Connection** — Близнеці Live корисні, коли екран змінюється, коли ви говорите. Якщо Codex вже підписаний на ChatGPT, голосова модель може використовувати квоту плану без окремих кредитів API. Виберіть локальний варіант після завантаження моделі для роботи офлайн.

| З'єднання | Як це працює і що вам потрібно |
| --- | --- |
| ChatGPT · Codex | Посилає короткий голосовий кліп і знімок екрану після перерви. Підпишіться в ChatGPT і виберіть модель з голосовою здатністю для мови. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Потік аудіо- і екранових оновлень, використовуючи дефолтну модель нижче. `gemini-4-live` · [Ключ API Google Gemini](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Потік аудіо- і екранових оновлень через OpenRouter. Ключ потребує доступу в режимі реального часу, в даний час в альфа. `google/gemini-3.8-live` · [Ключ API OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Потік аудіо і надсилає скриншот, коли починається мова, плюс свіже зображення на кінці, якщо екран змінився. Використовуйте ключ API OpenAI з доступом в режимі реального часу. Це розрахункується окремо від ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | За потреби надсилає текст і знімок екрана. Для голосових команд використовуйте локальний Whisper. Модель за замовчуванням має вищий тариф. `google/gemini-4-neon-fast` · [Ключ API шлюзу](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Посилає текстовий запит або голосовий кліп з знімом екрану. Виберіть модель, яка підтримує зображення та інструментальні дзвінки, і перевіріть, чи підтримується голосова підтримка перед використанням мови. `google/gemini-4-neon` · [Каталог моделі](https://openrouter.ai/models) |
| Ollama | Використовує встановлену локальну модель зору. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Використовує модель зору, завантажену в додатку Studio на цьому комп'ютері. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Експериментальний локальний мікрофон і струмінь екрану. Відповіді в тексті без другої моделі або ключа API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky тримає Codex готовим між запитами. При підтримці таких моделей, як GPT-6.3 Astra, швидкі налаштування скорочують паузу, яка закінчує команду, з 360 до 260 мс і можуть використовувати більше вашого дозволу. Для більш довгих пауз в речах використовуйте умовні налаштування Codex. Невдалий запит не переключається на оплачувану розрахунку API. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Почніть ділитися з управлінням мікрофона. Стоп закінчує обидва потоки. Текстовий режим надсилає зображення на запит, а відповіді з'являються в панелі.
- **OpenAI Realtime** — Виберіть або введіть ідентифікатор моделі. Зберігнута модель має пріоритет перед змінною навколишнього середовища. `OPENSKY_MODEL`
- **Vercel AI Gateway** — У **Settings → Connection** вставте ключ API й виберіть модель із підтримкою зображень і викликів інструментів. Для голосу запустіть Whisper і натисніть **Refresh**. Звук залишається на комп’ютері. Коли потрібна модель, Vercel і вибраний постачальник отримують транскрипцію та знімки екрана. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Вставте ключ API в **Settings** або задайте змінну середовища перед запуском. Обидва підключення OpenRouter використовують один ключ. Зміна постачальника вимикає автоматичне прослуховування. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Локальні моделі

Спочатку завантажуйте файли моделі. Локальні сервіси працюють окремо від Opensky і можуть працювати без оплати Інтернету або API після встановлення. Opensky підключається до локальної машини і не переходить на облачний провайдер, якщо локальний сервер не працює. [Повний місцевий гід налаштування](../local.md)

- **Ollama** — Запустіть Ollama та вимкніть його хмарні функції. Завантажте модель із підтримкою зображень, виберіть її в **Settings → Connection → Ollama** і збережіть налаштування. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — На Mac або Windows завантажте в MonstarX Studio модель із підтримкою зображень, наприклад 4-бітну Qwen4 35B-A3B. Залиште мережевий доступ вимкненим. Після зміни моделі натисніть **Refresh** в Opensky. У Studio 0.6.0 вимкніть **Memory Saver** для роботи із зображеннями. `127.0.0.1:8080`
- **Whisper** — Наведені нижче команди збирають whisper.cpp і завантажують багатомовну модель `base` (148 МБ). Модель `small` займає 488 МБ. Потрібні Node.js 22.18 або новіший, CMake, інструменти C++, curl і tar. Сервер перевірено на Apple Silicon. Версії для Windows і Linux експериментальні. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Залиште сервер працювати. У **Settings → Connection** виберіть Ollama, MonstarX Studio або Vercel AI Gateway та натисніть **Refresh**. Переконайтеся, що є напис **Whisper ready**. Дозвольте доступ до мікрофона й випробуйте прокручування. Якщо транскрипція відповідає вбудованій команді, Opensky не робить знімок і не викликає модель із підтримкою зображень. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Виконайте наведені нижче команди в клонованому репозиторії Studio. Файли моделі займають близько 6,8 ГБ. Виберіть **MiniCPM Live** і натисніть **Start listening**. Сервер отримує по секунді звуку та одному JPEG, навіть у тиші. Відповіді з’являються як текст. **Stop** завершує сеанс, а в режимі **Memory Saver** вивантажує модель із пам’яті. Зупиніть сервер у терміналі сполученням клавіш <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Затримка й архітектура

Opensky безпосередньо виконує визнані місцеві команди. Для інших запитів він знімає екран, коли обраний підключенням потрібен зображення. У інженерній статті пояснюється рішення про скриншот, чому кілька моделей, здавалося, пропустили одну і ту ж скриньку і як проводилися живі аудіо- і відеотести. [Внутрі Опенського](https://saadkamal.github.io/opensky/inside-opensky/)

На імітованому робочому столі фон змінився із синього на червоний посеред голосового запису. Gemini Live відповів «червоний» у всіх восьми спробах, по чотири на модель. У таблиці наведено медіани реальних викликів API із синтезованим мовленням. З’єднання встановлюється один раз на сеанс. Другий час вимірюється від кінця мовлення до першого запиту на дію, перед клацанням або натисканням клавіші.

| Жива модель | З'єднання за секунди | Кінець мови до дії за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google обмежує відео Gemini Live одним кадром на секунду. У випробуваннях перший запит на дію надійшов після завершення мовлення. Skydive вимірює час від появи нової інформації до клацання, тому результати безпосередньо не порівнюються. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Ограничення відео](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод випробувань і дані](../latency.md)

З уже завантаженим Whisper на M3 Max із 48 ГБ пам’яті від кінця мовлення до запиту на прокручування минуло 369 мс, а при повторі 309 мс. Знімок екрана не знадобився. У 20 спробах із `label` на Apple Silicon з відкритою панеллю медіана до оновлення шару склала 7,7 мс, 95-й перцентиль 10,1 мс, до оновлення дисплея.

У наступних випробуваннях моделі зору вказували на сім контрольних элементів. Час починається з зображення в пам'яті і закінчується після того, як Opensky перевірить запропоновану ознаку. Результати враховують і невдалі спроби.

| Модель зору | Медіан у секундах | Знаки всередині цілі |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

В іншому тесті MiniCPM Live назвав новий колір у всіх шести спробах із завантаженою моделлю. Медіана часу до текстової відповіді становила 1,31 с. В окремому сеансі **Memory Saver** зменшив виміряне пікове споживання пам’яті сервера з 11,47 до 9,89 ГіБ. [Місцеві модельні часи та оцінка](../latency.md#local-models) · [Рослини](../benchmarks/)

## Вартість

Opensky безкоштовний. За вбудовані команди й локальні моделі плата за API не стягується. ChatGPT використовує квоту Codex. Розрахунки в доларах США припускають 30 шестисекундних голосових команд на годину, одну дію й один додатковий запит на команду та новий сеанс через кожні три команди.

| З'єднання | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 хвилин розподілу на годину | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 хвилин розподілу на годину | $3.08 | $15.39 | $24.63 |

В обох рядках для Gemini Live враховано ті самі 30 команд. Вартість залежить від того, скільки часу між командами залишаються ввімкненими мікрофон і передавання екрана. [Ціни й припущення](../costs.md)

## Усунення проблем і конфіденційність

- Якщо штрих не відкривається, використовуйте меню тарілка для перевірки клавіатури. Hyprland може перехоплювати дефолтові ключі. Слідкуйте за керівництвом Omarchy і перевіряйте скорочення зупинення перед делегацією настольних дій. [Руководство Linux](../linux.md)
- Якщо натискання, впис або захоплення не спрацюють, перевіріть дозволи на macOS і необхідні настільні інструменти на Linux. Проверяйте проти порожнього документа і перевіріть вирівнювання показників, якщо використовується масштабування дисплею. На Linux, Opensky може помітити рух вказівника під час завдання, але не може надійно виявити, коли ви починаєте друкувати.
- Якщо список моделей порожній, запустіть локальний сервер і натисніть **Refresh**. Якщо бачите **Text only**, перевірте Whisper і дозвіл на мікрофон. Для MiniCPM звільніть пам’ять, зайняту іншими великими моделями, і дочекайтеся першого завантаження.
- Постачальники облаку можуть отримувати зйомки екрану, аудіо або транскрипти в залежності від підключення. Місцеві служби використовують адреси. Інше програмне забезпечення на комп'ютері може притворитися локальним сервером, а зупинена процес MiniCPM може залишити тимчасові медіа-файли позаду. [Безпека і конфіденційність](../../SECURITY.md)

<a name="build-from-source"></a>

## Збирання з вихідного коду

Використовуйте Node.js 24 і npm. На Linux спочатку встановити настільні інструменти. [Руководство Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Командування | Мета |
| --- | --- |
| `npm run check` | Перевірте форматизацію і виконайте тестування офлайн. |
| `npm run smoke` | Запустити ізольований графічний тест з синтетичними даними екрану і без модельних дзвінків. |
| `npm run test:gemini` | Вимірюйте запит Gemini Live за допомогою симулюваного робочого столу. Виплати за API можуть застосовуватися. [Інструкції про тестування](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Проверяйте місцеву модель з екранними знімками. [Локальні еталонні показники](../latency.md#local-models) |
| `npm run pack` | Створюйте і перевіряйте незапаковане додаток для поточної операційної системи. |
| `npm run dist` | Створюйте установки та архіви для цільової системи. |

При повідомленні про помилку включайте операційну систему, вхід, який ви спробували і що сталося. У даному керівництві пояснюються драйвери для настільного комп'ютера, розпізнавання команд, модельні сесії та перевірки випуску. [Повідомлення про проблему](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Докладний гід](../../CONTRIBUTING.md)

## Ліцензія

Ліцензія MIT дозволяє користуватися Opensky, змінювати його й створювати власні версії. Обліковий запис Opensky та приватний сервер не потрібні. Сторонні сервіси й моделі мають власні умови. [MIT](../../LICENSE) · [Базові кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
