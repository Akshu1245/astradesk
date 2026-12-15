[← Valodas](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Latviešu

Vadiet datoru ar balsi vai rakstiskām komandām. Opensky ir eksperimentāla atvērtā pirmkoda alternatīva, kas tapusi, iedvesmojoties no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Palūdziet Opensky parādīt videozvana mikrofona izslēgšanas pogu vai lejupielādēt attēlu ar gredzeniem. macOS, Windows un Linux vidē programma var atvērt lietotnes, klikšķināt, rakstīt un darboties vairākos logos. Projekts sākās kā mēģinājums noskaidrot, cik tuvu Skydive demonstrācijas ātrumam var pietuvoties ar publiskām API. Lietotne, testi un pakotnes veidotas programmā Codex ar [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra). Modeli saviem pieprasījumiem izvēlaties pats.

[Lejupielāde](#install) · [Pirmie soļi](#start) · [Vietējās komandas](#commands) · [Savienojumi un modeļi](#models) · [Darbs bezsaistē](#local) · [Cik ātri reaģē Opensky?](#latency) · [Izmaksas](#cost) · [Palaišana no pirmkoda](#build-from-source)

<a id="install"></a>

## Lejupielāde

macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistēma | Lejupielāde | Instalēšana |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Mac datorā atveriet DMG failu un ievelciet Opensky mapē **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Windows vidē palaidiet `Setup.exe`. Ja izmantojat ZIP, izpakojiet visu mapi un palaidiet `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** · `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage` · **tar.gz** · Linux vidē instalējiet nepieciešamos rīkus, izpakojiet arhīvu un palaidiet `./opensky`. |

Mac un Windows lejupielādes ir digitāli parakstītas. Apple ir pārbaudījis un apstiprinājis Mac lietotni un diska attēlu. X11 vidē instalējiet `xdotool`. Eksperimentālajam Hyprland atbalstam nepieciešams tikai viens aktīvs ekrāns. [Omarchy / Hyprland](../linux.md)

Windows, Mac un Linux AppImage versijā izvēlieties **Check for Updates** sistēmas teknē vai sadaļā **Settings → Preferences**. Pēc izvēles pārbaudi GitHub var veikt ik dienu. Arhīvs tar.gz jāatjaunina manuāli.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Mac datorā izvēlieties **Settings → Permissions → Microphone → Allow**. Ja iepriekš atteicāt piekļuvi, ieslēdziet Opensky sadaļā **Privacy & Security → Microphone**, aizveriet un atkal atveriet lietotni.

## Iepirkšanās ar balss komandām

Demonstrācijā Opensky atrod rozā Instax Mini 13 veikalā JB Hi-Fi, atver atsauksmi un pēc lūguma ieliek kameru grozā. Ieraksts veikts Linux vidē, izmantojot ChatGPT un GPT-6.3 Astra režīmā Fast. Darbības aizņēma 73 sekundes. 33 sekunžu klipā izgrieztas pauzes un pievienots sintezēts balss komentārs un mūzika.

[![Skatīties ar subtitriem](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Skatīties ar subtitriem · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="start"></a>

## Pirmie soļi

Lai izmēģinātu bez konta, izvēlieties **Skip for now**, ierakstiet `label Sveiki` un nospiediet <kbd>Enter</kbd>. Ekrānā īslaicīgi parādīsies sveiciens.

1. **Settings → Connection**. Ja ir Google AI Studio atslēga, pirmā izvēle ir Gemini 4 Live. Opensky atpazīst arī ChatGPT sesiju programmā Codex. Balss vadībai meklējiet **Voice** vai **Live audio + video**.
2. **Continue → Check all permissions**. Sadaļā **Permissions** pārbaudiet atļaujas **Desktop control** (Mac datorā **Accessibility**) un **Screen capture**. Atļauja **Microphone** vajadzīga tikai balss komandām. Mākoņpakalpojumu sniedzēji var saņemt ekrānuzņēmumus un mikrofona skaņu. Mac datorā pēc pieprasījuma palaidiet lietotni atkārtoti. Windows vidē nevar vadīt logus ar administratora tiesībām. Linux vidē Opensky pārbauda nepieciešamos rīkus.
3. **Start listening** / **Use text only**. Izvēlieties balsi vai tekstu. Teksta modelim nospiediet **Save changes**. Pakalpojuma sniedzējs un modelis redzami zem ievades lauka.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show Opensky** · **Preferences**. Atveriet joslu ar īsinājumtaustiņiem vai sistēmas teknē. Darbības laikā josla paiet malā. Pārbaudiet īsinājumtaustiņus iestatījumos.

> [!IMPORTANT]
> Poga **Stop** beidz sesiju. Ja darbojas globālie īsinājumtaustiņi, divreiz nospiežot <kbd>Esc</kbd> vienas sekundes laikā, paslēpsiet arī joslu.
>
> Gemini Live un MiniCPM Live saņem mikrofona skaņu un galvenā ekrāna attēlu arī klusumā. MiniCPM tos apstrādā lokāli. Ar **Listen automatically on launch** kopīgošana sākas, atverot lietotni. Aizveriet privātos logus. [SECURITY.md](../../SECURITY.md)

### Opensky latviešu valodā

Sadaļā **Settings → Connection → Language** izvēlieties latviešu valodu un izmēģiniet komandu `Ritini uz leju`. Runas atpazīšana ir atkarīga no modeļa. Valodu maiņai lietojiet **Automatic**. Runas atpazīšanai bezsaistē instalējiet Whisper daudzvalodu versiju. [Whisper](../benchmarks/whisper.md)

`Ritini uz leju` · `Ritini uz augšu` · `Atver kalkulatoru` · `Atver pārlūku`

| Komanda | Balss vadība |
| --- | --- |
| ![Komanda](../screenshots/command.png) | ![Balss vadība](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Vietējās komandas

Vispirms pārtrauciet kopīgošanu ar **Stop**. Ievadiet pa vienai komandai. Atpazītās komandas izpilda lokāli, citas var pārsūtīt izvēlētajam pakalpojuma sniedzējam.

| Komanda | Rezultāts |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Atver kalkulatoru, failu pārvaldnieku vai pārlūku. |
| `scroll down` · `scroll up 400` | Ritina saturu zem peles rādītāja. |
| `click` · `type Hello` | Noklikšķina rādītāja vietā vai aktīvajā logā ieraksta “Hello”. |
| `press primary+a` | Atlasa visu ar ⌘A vai Ctrl+A. |
| `label Look here` | Īslaicīgi parāda uzrakstu. |
| `screenshot` | Aizstāj starpliktuves saturu ar ekrānuzņēmumu. |
| `record 3` | Saglabā 1–15 sekunžu WebM video bez skaņas mapē Videos vai Movies. |

Izmēģiniet arī šīs komandas angļu valodā. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="models"></a>

## Savienojumi un modeļi

| **Settings → Connection** | Piekļuve un modelis | Darbība |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Pēc pauzes nosūta audio fragmentu un ekrānuzņēmumu. Izmanto ChatGPT abonementa limitu. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Pārraida audio un attēlus. Teksta režīmā attēlus nosūta pēc vajadzības. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Nepieciešama reāllaika piekļuve (alfa). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Runas laikā pārraida skaņu un ekrānuzņēmumus. Maksa ir atsevišķa no ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper apstrādā skaņu lokāli. Ja vajadzīgs modelis, nosūta atšifrējumu un ekrānuzņēmumu. Noklusējuma modelis ir dārgāks. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Izvēlieties modeli ar attēlu un rīku atbalstu. Skaņai meklējiet **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Lokāls attēlu modelis, pēc izvēles ar Whisper. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Izmanto Studio ielādēto attēlu modeli. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Lokāla skaņa un viens kadrs sekundē. Atbild tikai rakstiski. |

**ChatGPT**. GPT-6.3 Astra režīmos **Fast** un **Ultrafast** pauze komandas beigās samazinās no 360 līdz 260 ms. Tas var patērēt vairāk abonementa resursu. Ja runājat ar pauzēm, izvēlieties **Use Codex settings**.

Ievadiet atslēgu sadaļā **Settings** vai pirms palaišanas iestatiet vides mainīgo. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Darbs bezsaistē

**Ollama**. Izslēdziet mākoņa funkcijas, palaidiet Ollama un lejupielādējiet modeli. Tad izvēlieties to sadaļā **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Mac vai Windows vidē ielādējiet attēlu modeli, izslēdziet kopīgošanu tīklā un Opensky nospiediet **Refresh**. Studio 0.6.0 attēliem izslēdziet **Memory Saver**. Jaunākā pirmkoda 10 GB profils atbalsta attēlus ar saderīgiem Qwen4 svariem. 5 GB profils ir tikai tekstam.

**Whisper**. Daudzvalodu modelim `base` (148 MB) vajag Node.js 24, CMake, C++ rīkus, curl un tar. Studio skriptus pārbaudīju Apple Silicon datorā. Windows un Linux atbalsts ir eksperimentāls.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Atstājiet serveri ieslēgtu. Nospiediet **Refresh** un pārbaudiet, vai redzams **Whisper ready**. Atpazīstot vietēju komandu, ekrānuzņēmums modelim netiek sūtīts. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Studio mapē palaidiet MiniCPM-o 4.5 bez Whisper un otra modeļa. Tas atbild uz jautājumiem par ekrānu. Lai ar balsi klikšķinātu vai rakstītu, izvēlieties attēlu modeli ar Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Cik ātri reaģē Opensky?

Sintētiskas balss komandas laikā nomainīju zilo fonu pret sarkanu. Visos astoņos API izmēģinājumos, pa četriem katram modelim, tika atpazīta sarkanā krāsa. Otrais laiks ir mediāna no runas beigām līdz pirmajam darbības pieprasījumam pirms klikšķa.

| Gemini Live | Savienojums | Runas beigas → darbība |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Neatradu publisku OpenAI API visai šai sesijai. Gemini Live darbību laikā saņem skaņu un ne vairāk par vienu kadru sekundē. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

M3 Max datorā ar 48 GB atmiņas un ielādētu Whisper no komandas “Scroll down” beigām līdz ritināšanas pieprasījumam pagāja 369 ms, otrajā reizē 309 ms. Ekrānuzņēmums nebija vajadzīgs. Septiņu vadīklu testā mērīju laiku no attēla atmiņā līdz atzīmes pārbaudei, ieskaitot kļūdas.

| Modelis | Mediāna | Trāpījumi |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Atpazina visas sešas krāsas maiņas. Teksta atbildes mediāna bija 1,31 s. Citā sesijā Memory Saver samazināja atmiņas patēriņa maksimumu no 11,47 līdz 9,89 GiB.

[Arhitektūra](https://saadkamal.github.io/opensky/inside-opensky/) · [Metodika](../latency.md) · [Dati](../benchmarks/)

<a id="cost"></a>

## Izmaksas

Lietotne ir bezmaksas. Vietējām komandām un modeļiem nav API maksas. Aprēķinā izmantoju 30 komandas stundā pa sešām sekundēm, vienu darbību un papildu pieprasījumu katrai komandai un jaunu sesiju ik pēc trim komandām.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Abās Gemini Live rindās atšķiras tikai ekrāna un mikrofona kopīgošanas ilgums. [Tarifi un pieņēmumi](../costs.md)

## Problēmu novēršana

- Ja josla nav redzama, izvēlieties **Show Opensky** un pārbaudiet saīsni. Hyprland vidē iestatiet arī `opensky --stop`.
- Ja klikšķi nedarbojas, izmēģiniet parastu logu un pārbaudiet **Permissions**. Mac datorā pēc atļaujas piešķiršanas palaidiet lietotni no jauna.
- Ja saraksts ir tukšs, palaidiet serveri, ielādējiet attēlu modeli un nospiediet **Refresh**.
- Ja darbojas tikai teksts, pārbaudiet modeļa valodu atbalstu un **Microphone**. Latviešu valodai izmantojiet Whisper modeli `base`, nevis `base.en`.

<a id="build-from-source"></a>

## Palaišana no pirmkoda

Izmantojiet Node.js 24 un npm. Linux vidē vispirms instalējiet darbvirsmas rīkus.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Rezultāts |
| --- | --- |
| `npm run check` | Pārbauda formatējumu un veic lokālos testus. |
| `npm run smoke` | Testē saskarni ar simulētiem datiem. |
| `npm run test:gemini` | Mēra API aizkavi. Var tikt piemērota maksa. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testē modeli ar ekrānuzņēmumu paraugiem. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Izveido lietotnes mapi vai izplatīšanai paredzētās pakotnes. |

## Ieguldījums un licence

Ziņojot par kļūdu, norādiet operētājsistēmu, komandu un rezultātu. Izdzēsiet atslēgas un personas datus. [Ziņot par kļūdu](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

MIT licence ļauj lietot, mainīt un izplatīt savu Opensky versiju. Opensky konts nav nepieciešams. Ārējiem pakalpojumiem un modeļiem ir savi noteikumi. [MIT](../../LICENSE) · [Autori](../../demo/README.md#credits)
