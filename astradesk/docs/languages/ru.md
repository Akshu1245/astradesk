[← Языки](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Русский

[Скачать](#download) · [Быстрый старт](#quick-start) · [Подключения и модели](#connections) · [Запуск на своём компьютере](#local) · [Время отклика](#latency) · [Стоимость](#costs) · [Сборка из исходников](#build-from-source)

Opensky — экспериментальное приложение с открытым кодом для управления компьютером голосом или текстом в macOS, Windows и Linux. На видеозвонке попросите «Покажи кнопку выключения микрофона», а в галерее — «Скачай снимок с кольцами». Opensky открывает приложения, нажимает кнопки и вводит текст в разных окнах. Проект вдохновлён скоростью демонстрации [OpenAI Skydive](https://openai.com/index/meet-skydive/). Я хотел проверить, сколько времени займут похожие операции с общедоступными API. Приложение, тесты и пакеты для трёх платформ созданы с помощью [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) в Codex. Модель для работы выбираете вы.

<a id="download"></a>

## Скачать

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Проверяйте обновления в **Settings → Preferences → Check for Updates** или через значок в трее. При желании включите **Check GitHub daily for updates**. На Mac и в Linux AppImage обновления устанавливаются из приложения. Для `tar.gz` обновление выполняется вручную.

| OS | Скачать | Установка |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Откройте DMG и перетащите Opensky в **Applications**. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Запустите установщик. Если скачали ZIP, распакуйте всю папку и откройте `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Для AppImage выполните `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · Установите [утилиты для рабочего стола](../linux.md), распакуйте архив и запустите `./opensky`. |

Загрузки для Mac и Windows подписаны. Apple также нотариально заверила приложение и образ диска Mac. Поддержка Omarchy с Hyprland экспериментальная и рассчитана на один активный дисплей. В X11 используется `xdotool`.

## Покупки голосом

Я попросил Opensky найти розовый Instax Mini 13 на сайте JB Hi-Fi, открыть отзывы и положить камеру в корзину. На этом сеанс закончился. Ролик с субтитрами занимает 33 секунды. Сам сеанс на Linux с ChatGPT и GPT-6.3 Astra в режиме **Fast** длился 73 секунды. Я вырезал паузы и добавил в видео синтезированный голос и музыку. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Покупки голосом](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Демонстрация рабочего стола · 3 мин 40 с · 2048 → LibreOffice → Excalidraw → обои](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Демонстрация рабочего стола · 3 мин 40 с · 2048 → LibreOffice → Excalidraw → обои](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Быстрый старт

Для пробы без учётной записи выберите **Skip for now**, введите `label Привет` и нажмите <kbd>Enter</kbd>. На экране появится временная надпись.

1. Для голосового управления и вопросов об экране откройте **Connection** при настройке. Если есть ключ Google AI Studio, по умолчанию используется **Gemini 4 Live**. Opensky также находит настроенного поставщика или вход в ChatGPT через Codex. Для голоса ищите **Voice** или **Live audio + video**.
2. Выберите **Continue → Check all permissions**. На Mac разрешите **Accessibility** и **Screen Recording**, затем при необходимости перезапустите Opensky. В Windows окна с повышенными правами недоступны для управления. В Linux проверяется наличие утилит. Для голоса дайте доступ к **Microphone**.
3. Выберите **Start listening** или **Use text only**. Для текстовой модели нажмите **Save changes**. Поставщик и модель видны под полем ввода, их можно сменить в **Settings → Connection**. Нажмите <kbd>Ctrl</kbd> + <kbd>Space</kbd> или выберите **Show Opensky** в трее. Во время работы панель освобождает экран. Если сочетание занято, проверьте **Preferences**.

На Mac выберите **Settings → Permissions → Microphone → Allow**. Если доступ уже был отклонён, разрешите его для Opensky в настройках macOS в разделе **Privacy & Security → Microphone**, затем полностью закройте и снова откройте приложение.

> [!IMPORTANT]
> Кнопка **Stop** на панели или в трее завершает сеанс. При работающих глобальных сочетаниях <kbd>Esc</kbd> останавливает задачу, а повторное нажатие в течение секунды скрывает панель. В Hyprland назначьте `opensky --stop`, например на <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live и MiniCPM Live передают звук с микрофона и основной экран даже в тишине.** MiniCPM обрабатывает их на компьютере. Если включить **Listen automatically on launch**, передача начнётся при открытии приложения. Закройте личные окна и следите за действиями. Остановка не отменяет уже выполненный щелчок или нажатие клавиши.

[Opensky · Security](../../SECURITY.md)

### Язык команд

Откройте **Settings → Connection → Language**. Выберите **Automatic** для переключения языков или русский для коротких голосовых запросов и ответов. Наберите `Прокрути вниз` · `Прокрути вверх` · `Открой калькулятор` · `Открой браузер`, чтобы выполнить команды локально. Языки речи и сложных запросов зависят от модели.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Интерфейс

На снимках показаны данные примера в macOS. Проверки разрешений зависят от ОС. В **Preferences** можно задать сочетание клавиш, скорость указателя и свои инструкции.

| Быстрый старт | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Подключения и модели

| **Settings → Connection** | Подключения и модели | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Войдите в ChatGPT через Codex. Когда вы делаете паузу, передаются голосовой фрагмент и снимок экрана. Для речи выберите **Voice**. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Передаёт звук и обновления экрана. По умолчанию `gemini-4-live`. Ответы появляются в строке, а в текстовом режиме снимки отправляются по необходимости. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | По умолчанию `gpt-realtime-2.1`, для коротких команд можно попробовать mini. Снимок передаётся в начале речи и повторно, если экран изменился к концу фразы. Оплачивается отдельно от ChatGPT. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Отправляет текст и снимок по запросу. По умолчанию `google/gemini-4-neon-fast` стоит дороже. Выберите модель с поддержкой изображений и вызова инструментов или укажите `provider/model`. Whisper расшифровывает звук локально, Vercel и поставщик модели получают текст и снимки. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | По умолчанию `google/gemini-4-neon`, если модель доступна. Выберите поддержку изображений и инструментов. Для аудио нужна отметка **Voice**. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

Для ChatGPT выберите **Sign in** или выполните `codex login`. Opensky держит Codex наготове. На поддерживаемых моделях **Fast** и **Ultrafast** сокращают паузу окончания команды с 360 до 260 мс и могут быстрее расходовать лимит. Если делаете паузы внутри фраз, выберите **Use Codex settings**. Ошибка не переводит запрос на платный API. Введите ключ в настройках или задайте перед запуском `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` либо `OPENAI_API_KEY`. Оба подключения OpenRouter используют один ключ. Смена поставщика выключает автоматическое прослушивание.

<a id="local"></a>

## Запуск на своём компьютере

- **Ollama.** Запустите Ollama, выполните `ollama pull qwen3-vl:2b-instruct` и выберите модель в **Settings → Connection**. Адрес по умолчанию `127.0.0.1:11434`. Для автономной работы выключите облачные функции Ollama.
- **MonstarX Studio.** В Studio на Mac или Windows загрузите модель с поддержкой изображений, отключите сетевой доступ и оставьте локальный API на порту `8080`. В Opensky выберите **MonstarX Studio**, нажмите **Refresh** и сохраните настройки. В Studio 0.6.0 для работы с изображениями отключите **Memory Saver**.
- **Whisper.** Для команд ниже нужны Node.js 22.18+ или 24, CMake, инструменты C++, curl и tar. Многоязычная модель `base` занимает 148 МБ, параметр `--small` при установке скачивает модель на 488 МБ. Запустите сервер, нажмите **Refresh** и найдите **Whisper ready**. При совпадении расшифровки со встроенной командой не нужен снимок или вызов модели. Whisper может ослышаться, поэтому держите **Stop** под рукой.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** В каталоге исходников Studio выполните команды ниже. Размер модели около 6,8 ГБ. Выберите **MiniCPM Live**, чтобы спрашивать об экране и получать текстовые ответы. Каждую секунду локальный сервер получает звук и JPEG, включая паузы. Для управления рабочим столом используйте модель зрения с Whisper. **Stop** закрывает сеанс, а в режиме `--memory-saver` выгружает модель. Остановите сервер клавишами <kbd>Ctrl</kbd> + <kbd>C</kbd>.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Время отклика

Я написал, как приложение выбирает момент для снимка, почему сразу несколько моделей промахнулись по одному флажку и что показали испытания потокового звука и видео. [Техническая статья](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive наблюдает за экраном и слушает во время работы. Я не нашёл публичного API OpenAI для полноценного настольного сеанса. Gemini Live может обновлять звук и изображение во время действий, но видео ограничено одним кадром в секунду. Opensky сначала распознаёт встроенные команды, затем решает, потребуется ли снимок.

В тесте имитация рабочего стола менялась с синей на красную на середине фразы. Все восемь попыток дали красный цвет. Медиана соединения Gemini 4 Live и Gemini 3.8 Live составила 0,83 и 3,47 с, время от конца речи до запроса первого действия 1,31 и 1,16 с. Использовались синтезированный звук и настоящий API, отсчёт останавливался до клика или ввода, в отличие от теста Skydive.

На M3 Max с 48 ГБ прогретый Whisper выдал запрос прокрутки за 369 мс и за 309 мс при повторе, без снимка. В таблице медиана времени от изображения в памяти до проверки координат и число попаданий в семь элементов интерфейса. Промахи учитывались в замере.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live назвал новый цвет в шести из шести прогретых попыток. Медиана ответа текстом составила 1,31 с. В отдельном тесте **Memory Saver** снизил измеренный пик памяти сервера с 11,47 до 9,89 ГиБ.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Стоимость

Opensky бесплатен. Встроенные команды и локальные модели не требуют оплаты API. ChatGPT использует лимит Codex. Таблица в долларах США рассчитана на 30 шестисекундных голосовых команд в час, одно действие и продолжение на команду, новый сеанс каждые три команды. Две оценки Gemini Live различаются временем непрерывной передачи при одинаковом числе команд.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Встроенные команды

Если экран или микрофон ещё передаются, нажмите **Stop**. Наберите `open calculator`, `open files` или `open browser` для запуска доступных приложений. `scroll down`, `scroll up 400` и `scroll down a little` прокручивают область под указателем.

Попробуйте `next tab`, `zoom in`, `open downloads`, `select all` и `bold the selection`. Отправьте `click` клавишей <kbd>Enter</kbd> для щелчка под указателем. `type Hello` вводит текст в активное приложение. `press primary+a` соответствует Command+A на Mac или Ctrl+A в Windows и Linux. `label Look here` показывает временную метку.

`screenshot` заменяет содержимое буфера обмена снимком. `record 3` сохраняет WebM без звука в Movies или Videos, допустимо от 1 до 15 секунд. В 20 испытаниях `label` на Mac с Apple Silicon и открытой панелью медиана обновления слоя составила 7,7 мс, 95-й процентиль 10,1 мс. Обновление экрана не включено.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Решение проблем

Если щелчки смещены, проверьте масштаб и фокус на пустом документе. Для Hyprland нужны XWayland, `grim`, `wtype` и `wlrctl`. Управление другими окружениями Wayland пока недоступно. Для значка в трее Linux нужен хост уведомлений, а для сохранения ключа — Secret Service или KWallet. Если моделей нет в списке, запустите службу и нажмите **Refresh**. При **Text only** проверьте Whisper. В Omarchy заранее проверьте остановку и работайте от обычного пользователя.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Сборка из исходников

Нужны Node.js 24 и npm. В Linux сначала установите [утилиты рабочего стола](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` проверяет формат и запускает автономные тесты, `npm run smoke` открывает изолированный графический тест с имитацией экрана, `npm run pack` собирает приложение без установщика, `npm run dist` создаёт пакеты. `npm run test:local -- ollama` проверяет локальную модель. `npm run test:gemini` обращается к реальному API, возможна оплата.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky — независимый проект под [лицензией MIT](../../LICENSE). Разрешено использовать, изменять и создавать форки. Своя учётная запись Opensky и частный сервер не нужны. У сторонних моделей и сервисов свои условия. [Благодарности участникам тестирования](../../demo/README.md#credits).

© 2026 Saad Kamal
