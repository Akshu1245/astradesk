[← Језици](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · српски

Управљај рачунаром гласом или писаним командама. Opensky је експериментална алтернатива отвореног кода инспирисана пројектом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Замоли Opensky да ти на видео-позиву покаже дугме за искључивање микрофона или преузме слику с прстеновима. На macOS-у, Windows-у и Linux-у отвара апликације, кликће, куца и ради у више прозора. Пројекат је почео као оглед да се провери колико јавни API-ји могу да се приближе брзини Skydive демонстрације. Апликација, тестови и пакети направљени су уз GPT-6.3 Astra у Codex-у. Сам бираш модел који обрађује твоје захтеве. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Преузимање и инсталација

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Компајлирање из изворног кода](#build-from-source)

| Платформа | Преузмите | Инсталација |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | На Mac рачунару превуци Opensky из DMG датотеке у фасциклу **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | На Windows-у покрени `Setup.exe`. За преносиви ZIP, извадите целу фасцину и покренуте `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — На Linux-у инсталирај потребне алате, распакуј архиву и покрени `./opensky`. [Линукс водич](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Провери ажурирања у **Settings → Preferences → Check for Updates** или менију на системској траци. Можеш да укључиш дневну проверу на GitHub-у. Инсталирање из апликације ради на macOS-у и уз AppImage на Linux-у. Архиву `tar.gz` ажурирај ручно.

Датотеке за macOS и Windows имају дигитални потпис. Apple је проверио апликацију за Mac и слику диска путем своје услуге нотаризације. На Линуксу, инсталирајте инструмент X11 испод или пратите Omarchy водич за експерименталну подршку Хипраланд са једном активним дисплејем. Други Вејландски радници нису подржани. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Демонстрација

[![Opensky купује гласним путем на Линуксу](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

На демонстрацији Opensky проналази розе Instax Mini 13 у продавници JB Hi-Fi, отвара рецензију и на захтев додаје фотоапарат у корпу. Снимак је настао на Linux-у користећи ChatGPT и GPT-6.3 Astra у режиму Fast. Извршавање је трајало 73 секунде. У снимку од 33 секунде скраћене су паузе и додати су синтетички глас и музика. [Погледај са титловима](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Друга демонстрација · 3:40 · 2048 → LibreOffice → Excalidraw → позадина](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Друга демонстрација · 3:40 · 2048 → LibreOffice → Excalidraw → позадина](https://anilkumara9.github.io/astradesk/#stargazing)

## Прво покретање

За пробу без налога изабери **Skip for now**, унеси `label Здраво` и притисни <kbd>Enter</kbd>. Видећеш поздрав.

1. **Connection** — Изабери пружаоца услуге и модел при подешавању или у **Settings**. Opensky може да пронађе постојећу конфигурацију или пријаву у ChatGPT преко Codex-а. Без конфигурације прво нуди Gemini 4 Live. За говор потражи **Voice** или **Live audio + video**.
2. **Continue → Check all permissions** — На Mac-у дозволи **Accessibility** и **Screen Recording**. Поново отвори Opensky ако систем то затражи. За говор дозволи **Microphone**. На Windows-у апликација не може да управља прозорима са повишеним овлашћењима. На Linux-у проверава потребне алате.
3. **Start listening** / **Use text only** — Изабери глас или текст. За текстуални модел сачувај подешавања преко **Save changes**. Пружалац услуге и модел приказани су испод поља за унос и мењају се у **Settings → Connection**.

На Mac-у отвори **Settings → Permissions → Microphone → Allow**. Ако си одбио приступ, дозволи Opensky у подешавањима macOS-а, у **Privacy & Security → Microphone**. Потпуно затвори апликацију и покрени је поново.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Прикажи траку преко пречице или менија на системској траци. Трака се склања док Opensky ради. Ако пречицу користи друга апликација, промени је у **Preferences**.

> [!IMPORTANT]
> **Stop** — Заврши сесију на траци или у менију на системској траци. Gemini Live и MiniCPM Live деле звук микрофона и слику главног екрана чак и док ћутиш. MiniCPM обрађује пренос локално. **Listen automatically on launch** — Уз ову поставку дељење почиње чим отвориш Opensky. Затвори прозоре с приватним садржајем и прати радње. [Конфиденциалност и потоци података](../../SECURITY.md)

<kbd>Esc</kbd> — Током задатка притисни једном за заустављање и још једном у року од једне секунде да сакријеш траку. За Omarchy користи правила за плутајући прозор и пречице из водича. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Језик и локалне команде

**Settings → Connection → Language** — Изаберите свој језик за кратке гласне команде и одговоре, или користите аутоматски детектор за мењање језика. **Automatic** · [Компајлирање из изворног кода](#build-from-source) · [Избор језика](../screenshots/languages.png)

Унеси ове примере у траку да их извршиш без модела. `Помери се надоле` · `Помери се нагоре` · `Отвори калкулатор` · `Отвори прегледач`

Упишите команду директно у бар да бисте пропустили модел. Престани са било којим живом сесијом да завршиш емисије екрана и микрофана. За први тест користите празну документацију или преварујућу страницу.

| Тип | Резултат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Отвори апликацију доступну на рачунарском рачунару. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Прокрути испод указателя. |
| `click` · `type Hello` | Кликните на показивач или внесете у активну апликацију. Натисни Enter да бисте послали. |
| `press primary+a` · `select all` | Изаберите све са командом+А на Маку или КТРЛ+А на Виндовсу и Линуксу. |
| `next tab` · `zoom in` · `bold the selection` | Користите скорце клавиатуре апликације. |
| `open downloads` | **Downloads** |
| `label Здраво` | Покажите привремену ознаку. |
| `screenshot` · `record 3` | Замените клипборд са снимком екрана, или спасите тихо ВебМ у папку Филм или видео. Запис подржава 1 до 15 секунди. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Дужи захтеви зависе од модела. За офлајн говор користите вишејезични Виспер када подржава језик. Шепње може погрешно чути говор и препозната команда може одмах да делује, тако да останете на клавиатури. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Уписати захтев</td><td>Питајте јако.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Изаберете повезаност и модел</td><td>Проверите дозволе за рачун и микрофон</td></tr>
</table>

Ови скриншотови приказују примерне податке о macOS-у. Проверка дозвола варира у зависности од оперативног система. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Избор везе

**Settings → Connection** — Gemini Live је користан када се екран мења док говорите. Ако је Codex већ пријављен на ChatGPT, гласни модел може користити квоту плана без одвојених кредита API-а. Изаберите локалну опцију након преузимања модела за рад офлајн.

| Спрема | Како то ради и шта ти је потребно |
| --- | --- |
| ChatGPT · Codex | Пошаље кратку гласову клип и скриншот након паузе. Упишите се са ChatGPT-ом и одаберете модел који може да говори. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Струј аудио и екрана ажурирања користећи дефолт модел испод. `gemini-4-live` · [Google Gemini API кључ](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Преводи аудио и екранске ажурирања кроз OpenRouter. Кључ треба приступ у реалном времену, тренутно у алфа. `google/gemini-3.8-live` · [OpenRouter API кључ](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Струми аудио и шаље скриншот када се говор почиње, плус свежа слика на крају ако се екран промени. Користите OpenAI API кључ са приступам у реалном времену. Ово се рачуна одвојено од ChatGPT-а. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | По потреби шаље текст и снимак екрана. За гласовне команде користи локални Whisper. Подразумевани модел има вишу цену. `google/gemini-4-neon-fast` · [Кључ API портала](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Пошаље текстово захтев или гласни клип са снимком екрана. Изаберите модел који подржава слике и инструменталне позиве, и проверите да ли подржава глас пре употребе говора. `google/gemini-4-neon` · [Каталог модела](https://openrouter.ai/models) |
| Ollama | Користи инсталиран локални модел видјења. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Користи модел визије нагруђен у студиј апликацији на овом рачунару. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Експериментални локални микрофон и струја екрана. Одговори у тексту без другог модела или API кључа. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky чува Codex спреман између захтева. Са подржаним моделама као што је ГПТ-6.3 Астра, брже подешавања сусу паузу која завршава команду од 360 до 260 мс и могу користити више од вашег дозволе. За дуже паузе у реченицама, користите подешавање кодес. Непоспјешно захтев не прелази на платну АПИ фактуризацију. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Почни да делиш са микрофоном. Стоп завршава оба струја. Текстови режим šalје слике на захтев, а одговори се појављују у траци.
- **OpenAI Realtime** — Изаберете или унесете идентификатор образа. Сачувани модел има приоритет над променљивом средине. `OPENSKY_MODEL`
- **Vercel AI Gateway** — У **Settings → Connection** унеси API кључ и изабери модел који прихвата слике и подржава позиве алата. За говор покрени Whisper и кликни **Refresh**. Звук остаје на рачунару. Кад је потребан модел, Vercel и изабрани пружалац добијају препис и снимке екрана. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Налепи API кључ у **Settings** или постави променљиву окружења пре покретања. Обе опције OpenRouter користе исти кључ. Промена пружаоца услуге искључује аутоматско слушање. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Локални модели

Преузмите датотеке модели. Локалне услуге се покрећу одвојено од Опенскија и могу радити без интернета или API таксама након постављања. Opensky се повезује са локалном машином и не прелази на облачни провајдер ако локални сервер не успе. [Попуна локална водица за подешавање](../local.md)

- **Ollama** — Покрени Ollama и искључи функције у облаку. Преузми модел који прима слике, изабери га у **Settings → Connection → Ollama** и сачувај подешавања. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — На Mac-у или Windows-у учитај у MonstarX Studio модел који прима слике, нпр. 4-битни Qwen4 35B-A3B. Остави дељење преко мреже искључено. После промене модела кликни **Refresh** у Opensky-ју. У Студију 0.6.0 искључи **Memory Saver** за рад са сликама. `127.0.0.1:8080`
- **Whisper** — Команде испод компајлирају whisper.cpp и преузимају вишејезични модел `base` (148 MB). Модел `small` заузима 488 MB. Потребни су Node.js 22.18 или новији, CMake, C++ алати, curl и tar. Сервер је испробан на Apple Silicon-у. Верзије за Windows и Linux су експерименталне. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Остави сервер покренут. У **Settings → Connection** изабери Ollama, MonstarX Studio или Vercel AI Gateway и кликни **Refresh**. Провери да ли пише **Whisper ready**. Дозволи микрофон и испробај команду за померање. Ако се препис подудара са уграђеном командом, Opensky прескаче снимак екрана и визуелни модел. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Покрени команде испод у клонираном репозиторијуму Студија. Датотеке модела заузимају око 6,8 GB. Изабери **MiniCPM Live** и кликни **Start listening**. Сервер прима по једну секунду звука и један JPEG, чак и током тишине. Одговор стиже као текст. **Stop** завршава сесију и ослобађа модел из меморије у режиму **Memory Saver**. Заустави сервер у терминалу пречицом <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Кашњење и архитектура

Opensky директно управља локалним командама. За друге захтеве он снима екран када је изабраним повезивањем потребна слика. Инжењерски чланак објашњава одлуку о скриншоту, зашто је неколико модела изгледало да недостаје иста кутија за проверење и како су се радили живо аудио и видео тестови. [У Опенскију](https://saadkamal.github.io/opensky/inside-opensky/)

На симулираној радној површини позадина је прешла из плаве у црвену на половини гласовног снимка. Gemini Live је одговорио „црвена” у свих осам покушаја, четири по моделу. Вредности су медијане стварних API позива са синтетичким говором. Веза се успоставља једном по сесији. Друго време се мери од краја говора до првог захтева за радњу, пре клика или притиска тастера.

| Жив модел | Спрема у секунди | Крај речи у акцију за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ограничава видео Gemini Live на једну сличицу у секунди. У тесту је први захтев за радњу стигао по завршетку говора. Skydive мери време од приказа нове информације до клика, па резултати нису непосредно упоредиви. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Лимит видеа](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод тестирања и подаци](../latency.md)

Са већ учитаним Whisper-ом на M3 Max-у са 48 GB меморије, од краја говора до захтева за померање прошло је 369 ms, а у поновљеном покушају 309 ms. Снимци екрана нису коришћени. У 20 покушаја са `label` на Apple Silicon-у и отвореном траком медијана је била 7,7 ms, а 95. перцентил 10,1 ms до освежавања слоја, пре освежавања екрана.

Следећи тестови су захтевали од модела видјења да указују на седам контрола. Време почиње са сликом у меморији и завршава се након што Opensky провери предложен знак. У резултате улазе и неуспешни покушаји.

| Модел видјења | Медијан у секундама | Знаци унутар циљева |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

У другом тесту MiniCPM Live је препознао нову боју у свих шест покушаја са учитаним моделом. Медијана до текстуалног одговора била је 1,31 s. У одвојеној сесији **Memory Saver** је смањио највећу измерену потрошњу меморије сервера са 11,47 на 9,89 GiB. [Локални часови и резултат модела](../latency.md#local-models) · [Рави резултати](../benchmarks/)

## Трошкови

Opensky је бесплатан. Уграђене команде и локални модели немају API трошкове. ChatGPT користи квоту за Codex. Процене у америчким доларима полазе од 30 гласовних команди од шест секунди на сат, једне радње и накнадног захтева по команди и нове сесије након сваке три команде.

| Спрема | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 минута дељења на сат | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 минута дељења на сат | $3.08 | $15.39 | $24.63 |

Оба реда за Gemini Live рачунају истих 30 команди. Цена зависи од тога колико дуго између команди оставиш укључено дељење микрофона и екрана. [Цене и претпоставке](../costs.md)

## Решавање проблема и приватност

- Ако се лента не отвара, користите мени на талину да бисте проверили прескок клавиатуре. Хиперланд може прихватити дефолтне кључеве. Следите Omarchy водич и тестирајте прекид за заустављање пре делегације десктоп акција. [Линукс водич](../linux.md)
- Ако не успете да кликнете, да пишете или да улазите, проверите дозволе на макосу и потребним настолним алатима на Линуксу. Проба против празног документа и проверите упоређивање указателя ако користите скалирање дисплеја. На Линуксу, Opensky може приметити покрет указника током задатка, али не може поуздано открити када почнете да пишете.
- Ако је листа празна, покрени локални сервер и кликни **Refresh**. Ако видиш **Text only**, провери Whisper и дозволу за микрофон. За MiniCPM ослободи меморију коју заузимају други велики модели и сачекај прво учитавање.
- Доставници облака могу добити снимке екрана, аудио или транскрипте, у зависности од везе. Локалне службе користе адресе за повратак. Други софтвер на рачунару може се претставити локалним сервером, а заустављен процес МиниЦПМ може оставити привремени медијски датотеке иза себе. [Безбедност и приватност](../../SECURITY.md)

<a name="build-from-source"></a>

## Компајлирање из изворног кода

Користите Node.js 24 и npm. На Линуксу, прво инсталирајте рачунске алате. [Линукс водич](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Команда | Циљ |
| --- | --- |
| `npm run check` | Проверите форматирање и покренуте офлајн тестове. |
| `npm run smoke` | Покушајте изолован графички тест са синтетичним екраном података и без модела позива. |
| `npm run test:gemini` | Измери захтев за Живот Близаца са симулисаним радним стопом. Могу се примене трошкове за API-а. [Упутства за тестирање](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Пробајте локални модел против скриншота узорка. [Локални референтни показатели](../latency.md#local-models) |
| `npm run pack` | Изградите и прегледајте непаковану апликацију за тренутни оперативни систем. |
| `npm run dist` | Изградите инсталатере и архиве за циљни систем. |

Када пријавите грешку, укључите свој оперативни систем, улаз који сте покушали и шта се догодило. У водич који доприноси објашњава драйвере за десктоп, препознавање команда, сесије модели и провере пуштања. [Извести проблем](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Улогајући водич](../../CONTRIBUTING.md)

## Лиценца

MIT лиценца дозвољава коришћење, измену и израду сопствених верзија Opensky-ја. Нису потребни налог за Opensky ни приватни сервер. Услуге и модели трећих страна имају сопствене услове. [MIT](../../LICENSE) · [Промерни кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
