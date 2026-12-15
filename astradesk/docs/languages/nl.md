[← Talen](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · Nederlands

Bedien je computer met je stem of getypte opdrachten. Opensky is een experimenteel opensource-alternatief, geïnspireerd op [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Vraag Opensky om de knop voor het dempen van je microfoon in een videogesprek aan te wijzen of de afbeelding met de ringen te downloaden. De app kan programma’s openen, klikken, typen en in meerdere vensters werken op macOS, Windows en Linux. Het project begon als een experiment om te zien hoe dicht openbare API’s bij de snelheid van de Skydive-demo konden komen. De app, tests en pakketten zijn gemaakt met GPT-6.3 Astra in Codex. Je kiest zelf welk model je verzoeken verwerkt. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Downloaden en installeren

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Bouwen vanuit de broncode](#build-from-source)

| Plattform | Download | Installatie |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Sleep op de Mac Opensky vanuit het DMG-bestand naar **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Start onder Windows `Setup.exe`. Voor de draagbare ZIP, haal de hele map uit en start `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Installeer onder Linux de hulpmiddelen, pak het archief uit en voer `./opensky` uit. [Linux gids](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Controleer op updates via **Settings → Preferences → Check for Updates** of in het systeemvak. Je kunt een dagelijkse controle op GitHub inschakelen. Updates installeren vanuit de app werkt op macOS en met de Linux-AppImage. Werk de `tar.gz` handmatig bij.

De downloads voor macOS en Windows zijn digitaal ondertekend. Apple heeft de Mac-app en de schijfkopie genotariseerd. Installeer op Linux het onderstaande X11-instrument of volg de Omarchy-gids voor experimentele Hyprland-ondersteuning met één actief display. Andere Wayland desktops worden niet ondersteund. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstratie

[![Opensky winkelen via stem op Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

In de demo vindt Opensky een roze Instax Mini 13 bij JB Hi-Fi, opent het een recensie en voegt het de camera op verzoek toe aan het winkelmandje. De opname is gemaakt op Linux met ChatGPT en GPT-6.3 Astra in de stand Fast. De uitvoering duurde 73 seconden. In het filmpje van 33 seconden zijn pauzes weggeknipt en een synthetische voice-over en muziek toegevoegd. [Bekijk met ondertiteling](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Tweede demonstratie · 3:40 · 2048 → LibreOffice → Excalidraw → bureaubladachtergrond](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Tweede demonstratie · 3:40 · 2048 → LibreOffice → Excalidraw → bureaubladachtergrond](https://anilkumara9.github.io/astradesk/#stargazing)

## Eerste keer starten

Kies zonder account **Skip for now**, typ `label Hallo` en druk op <kbd>Enter</kbd>. De begroeting verschijnt kort.

1. **Connection** — Kies een aanbieder en model tijdens het instellen of in **Settings**. Opensky herkent een bestaande configuratie of aanmelding bij ChatGPT via Codex. Zonder configuratie stelt de app eerst Gemini 4 Live voor. Zoek voor spraak naar **Voice** of **Live audio + video**.
2. **Continue → Check all permissions** — Geef op de Mac toestemming voor **Accessibility** en **Screen Recording**. Open Opensky opnieuw als daarom wordt gevraagd. Sta **Microphone** toe voor spraak. Op Windows bestuurt de app geen vensters met verhoogde rechten. Op Linux controleert hij de nodige hulpmiddelen.
3. **Start listening** / **Use text only** — Kies spraak of tekst. Sla de instellingen van een tekstmodel op met **Save changes**. De aanbieder en het model staan onder het invoerveld en zijn te wijzigen in **Settings → Connection**.

Kies op de Mac **Settings → Permissions → Microphone → Allow**. Als je de toegang eerder hebt geweigerd, geef Opensky toestemming in de macOS-instellingen onder **Privacy & Security → Microphone**. Sluit de app helemaal af en open hem opnieuw.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Open de balk met de sneltoets of het systeemvakmenu. Tijdens het werk gaat de balk uit de weg. Pas de sneltoets in **Preferences** aan als deze al in gebruik is.

> [!IMPORTANT]
> **Stop** — Beëindig de sessie vanuit de balk of het systeemvak. Gemini Live en MiniCPM Live delen het microfoongeluid en het hoofdscherm ook als je niets zegt. MiniCPM verwerkt de stream lokaal. **Listen automatically on launch** — Met deze instelling begint het delen zodra je Opensky opent. Sluit privévensters en houd de acties in de gaten. [Privacy en gegevensstromen](../../SECURITY.md)

<kbd>Esc</kbd> — Druk tijdens een taak eenmaal om te stoppen en binnen één seconde nogmaals om de balk te verbergen. Gebruik op Omarchy de regels voor het zwevende venster en sneltoetsen uit de handleiding. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Taal en lokale opdrachten

**Settings → Connection → Language** — Kies je taal voor korte stemopdrachten en antwoorden, of gebruik automatische detectie om van taal te wisselen. **Automatic** · [Bouwen vanuit de broncode](#build-from-source) · [Taalverkiezer](../screenshots/languages.png)

Typ deze voorbeelden in de balk om ze zonder model uit te voeren. `Scroll omlaag` · `Scroll omhoog` · `Open de rekenmachine` · `Open de browser`

Typ een commando rechtstreeks in de balk om het model te overslaan. Stop elke live sessie eerst om het scherm en de microfoon stroom te beëindigen. Voor de eerste test moet een lege document of een doordrolbare pagina worden gebruikt.

| Type | Resultaat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Open een app die beschikbaar is op je desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scroll onder de aanwijzer. |
| `click` · `type Hello` | Klik op de aanwijzer of tik in de actieve app. Druk op Enter om in te dienen. |
| `press primary+a` · `select all` | Selecteer alles met Command+A op Mac of Ctrl+A op Windows en Linux. |
| `next tab` · `zoom in` · `bold the selection` | Gebruik de toetsenbordverkorten van de app. |
| `open downloads` | **Downloads** |
| `label Hallo` | Toon een tijdelijk label. |
| `screenshot` · `record 3` | Vervang het clipboard met een screenshot, of bewaar een stille WebM in de map Movies of Videos. Opname ondersteunt 1 tot 15 seconden. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Langere aanvragen zijn afhankelijk van het model. Voor offline spraak gebruik multilingual Whisper wanneer het de taal ondersteunt. Whisper kan spraak verkeerd horen en een erkende opdracht kan onmiddellijk handelen, dus blijf bij het toetsenbord. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Typ een verzoek in</td><td>Vraag hardop.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Kies een verbinding en model</td><td>Controleer de toestemmingen voor desktop en microfoon</td></tr>
</table>

Deze screenshots tonen voorbeeldgegevens op macOS. Toestemmingscontroles variëren per besturingssysteem. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Verbinding kiezen

**Settings → Connection** — Gemini Live is nuttig als het scherm verandert terwijl je spreekt. Als Codex al is aangemeld bij ChatGPT, kan een stemmodel de vergoeding van het plan zonder afzonderlijke API-credits gebruiken. Kies een lokale optie na het downloaden van het model om offline te werken.

| Verbinding | Hoe het werkt en wat je nodig hebt |
| --- | --- |
| ChatGPT · Codex | Stuurt een korte spraak clip en screenshot na een pauze. Meld je aan bij ChatGPT en kies een spraakmodel. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Stuurt live geluid en schermbeelden naar Google. `gemini-4-live` · [Google Gemini API-sleutel](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Deelt geluid en schermbeelden via OpenRouter. Je sleutel moet toegang hebben tot de realtime-API (alfa). `google/gemini-3.8-live` · [OpenRouter API-sleutel](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Stuurt live geluid en bij het begin van je zin een schermafbeelding. Als het scherm verandert, volgt aan het eind een tweede afbeelding. Je hebt een OpenAI API-sleutel met Realtime-toegang nodig. De kosten staan los van je ChatGPT-abonnement. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Verstuurt zo nodig tekst en een schermafbeelding. Gebruik lokale Whisper voor spraakopdrachten. Het standaardmodel valt in een hogere prijsklasse. `google/gemini-4-neon-fast` · [Gateway API-sleutel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Stuurt een tekstverzoek of een spraakclip met een screenshot. Kies een model dat beelden en tool calls ondersteunt, en controleer voor spraakondersteuning voordat je spraak gebruikt. `google/gemini-4-neon` · [Modelcatalogus](https://openrouter.ai/models) |
| Ollama | Gebruik een geïnstalleerd lokaal visiemodel. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Gebruikt het visiemodel geladen in de Studio-app op deze computer. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimentele lokale microfoon en scherm stroom. Antwoorden in tekst zonder tweede model of API-sleutel. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky houdt de Codex klaar tussen verzoeken. Met ondersteunde modellen zoals GPT-6.3 Astra verkort de snellere instellingen de pauze die een opdracht eindigt van 360 tot 260 ms en kan u meer van uw allocation gebruiken. Voor langere pauzes in zinnen, gebruik de standaard-Codex-instellingen. Een mislukte aanvraag gaat niet over op betaalde API-facturatie. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Begin met delen met de microfoon. Stop eindigt beide stromen. De tekstmodus stuurt op aanvraag afbeeldingen en de antwoorden verschijnen in de balk.
- **OpenAI Realtime** — Kies of invoer een ID-model. Het opgeslagen model heeft voorrang boven de omgevingsvariabele. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Plak de API-sleutel in **Settings → Connection** en kies een model met beeldinvoer en ondersteuning voor toolaanroepen. Start Whisper en kies **Refresh** voor spraak. Audio blijft op je computer. Vercel en de modelaanbieder ontvangen het transcript en schermafbeeldingen wanneer het model nodig is. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Plak de API-sleutel in **Settings** of stel de omgevingsvariabele in vóór het starten. Beide OpenRouter-opties gebruiken dezelfde sleutel. Wisselen van aanbieder schakelt automatisch luisteren uit. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokale modellen

Download eerst de modelbestanden. Lokale diensten lopen afzonderlijk van Opensky en kunnen na opstelling zonder internet- of API-kosten werken. Opensky verbindt zich met de lokale machine en gaat niet over op een cloudprovider als de lokale server faalt. [Volledige lokale installatie gids](../local.md)

- **Ollama** — Start Ollama en schakel de cloudfuncties uit. Download een model dat afbeeldingen accepteert, selecteer het in **Settings → Connection → Ollama** en sla de instellingen op. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Laad op de Mac of Windows een beeldmodel zoals Qwen4 35B-A3B in 4 bits in MonstarX Studio. Laat delen via het netwerk uitgeschakeld. Kies **Refresh** in Opensky na een modelwissel. Zet in Studio 0.6.0 **Memory Saver** uit om afbeeldingen te gebruiken. `127.0.0.1:8080`
- **Whisper** — De opdrachten hieronder bouwen whisper.cpp en downloaden het meertalige model `base` (148 MB). Het model `small` is 488 MB groot. Je hebt Node.js 22.18 of nieuwer, CMake, C++-gereedschap, curl en tar nodig. De server is getest op Apple Silicon. De versies voor Windows en Linux zijn experimenteel. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Laat de server draaien. Kies Ollama, MonstarX Studio of Vercel AI Gateway in **Settings → Connection** en klik op **Refresh**. Controleer of **Whisper ready** verschijnt. Geef toegang tot de microfoon en probeer een scrolopdracht. Als het transcript overeenkomt met een ingebouwde opdracht, slaat Opensky de schermafbeelding en het beeldmodel over. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Voer de volgende opdrachten uit in de gekloonde Studio-repository. De modelbestanden zijn samen ongeveer 6,8 GB. Kies **MiniCPM Live** en klik op **Start listening**. De server ontvangt telkens één seconde audio en één JPEG, ook tijdens stilte. Het antwoord verschijnt als tekst. **Stop** beëindigt de sessie en haalt het model uit het geheugen in **Memory Saver**. Stop de server in de terminal met <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Vertraging en architectuur

Opensky behandelt erkende lokale commando's rechtstreeks. Voor andere verzoeken neemt het het scherm vast wanneer de gekozen verbinding een afbeelding nodig heeft. Het ingenieursartikel legt de screenshot-beslissing uit, waarom verschillende modellen dezelfde checkbox bleken te missen en hoe de live audio- en video-tests werden uitgevoerd. [Binnen opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Op een gesimuleerd bureaublad veranderde de achtergrond halverwege de spraakopname van blauw naar rood. Gemini Live antwoordde in alle acht pogingen rood, vier per model. De tabel geeft de medianen van echte API-aanroepen met synthetische spraak. De verbinding wordt eenmaal per sessie opgebouwd. De tweede meting loopt van het einde van de spraak tot het eerste actieverzoek, vóór een klik of toetsaanslag.

| Live-model | Verbinding in seconden | Eind van spraak tot actie in seconden |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google beperkt Gemini Live-video tot één beeld per seconde. In deze tests kwam het eerste actieverzoek na het einde van de spraak. Skydive meet vanaf het zien van nieuwe informatie tot een klik. De uitkomsten zijn dus niet rechtstreeks vergelijkbaar. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video-limiet](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmethode en gegevens](../latency.md)

Met Whisper al geladen op een M3 Max met 48 GB geheugen duurde de scrolopdracht 369 ms van het einde van de spraak tot het actieverzoek en 309 ms bij herhaling. Een schermafbeelding was niet nodig. In 20 tests met `label` op Apple Silicon en een geopende balk waren de mediaan en het 95e percentiel 7,7 en 10,1 ms tot het bijwerken van de overlay, vóór het verversen van het scherm.

De onderstaande tests vroegen visie-modellen om naar zeven controles te wijzen. De timing begint met het beeld in het geheugen en eindigt nadat Opensky het voorgestelde teken heeft gecontroleerd. Ook mislukte pogingen tellen mee.

| Visie-model | Median in seconden | Marken binnen het doelwit |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

In een andere test herkende MiniCPM Live de nieuwe kleur in alle zes pogingen met een geladen model. De mediaan tot het tekstantwoord was 1,31 s. In een aparte sessie daalde het gemeten piekgeheugen van de server met **Memory Saver** van 11,47 naar 9,89 GiB. [Lokale tijdstippen en scoren van modellen](../latency.md#local-models) · [Ruwe resultaten](../benchmarks/)

## Kosten

Opensky is gratis. Ingebouwde opdrachten en lokale modellen hebben geen API-kosten. ChatGPT gebruikt je Codex-tegoed. De schattingen zijn in Amerikaanse dollars en gaan uit van 30 gesproken opdrachten van zes seconden per uur, één actie en één vervolgverzoek per opdracht, en een nieuwe sessie na drie opdrachten.

| Verbinding | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuten delen per uur | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuten delen per uur | $3.08 | $15.39 | $24.63 |

De twee rijen voor Gemini Live gaan uit van dezelfde 30 opdrachten. De kosten hangen af van hoe lang je microfoon en scherm tussen opdrachten blijft delen. [Prijzen en aannames](../costs.md)

## Problemen oplossen en privacy

- Als de balk niet opent, gebruik dan het menu in de bak om de toetsenbordverwijdering te controleren. Hyprland kan de standaard sleutels onderscheppen. Volg de Omarchy-gids en test de stop-verkorte weg voordat u desktopacties overlegt. [Linux gids](../linux.md)
- Als klikken, typen of vastleggen mislukken, controleer je toestemming op macOS en de benodigde desktoptools op Linux. Testen tegen een leeg document en controleer de aanpassing van de aanwijzers als er gebruik wordt gemaakt van display scaling. Op Linux kan Opensky tijdens een taak de pointerbeweging detecteren, maar kan het niet betrouwbaar detecteren wanneer je begint te typen.
- Is de lijst met modellen leeg, start dan de lokale server en kies **Refresh**. Zie je **Text only**, controleer dan Whisper en de microfoontoestemming. Maak voor MiniCPM geheugen vrij door andere grote modellen af te sluiten en wacht tot het model is geladen.
- Cloudproviders kunnen schermopnamen, audio of transcripties ontvangen, afhankelijk van de verbinding. Lokale diensten gebruiken loopback adressen. Andere software op de computer kan zich voordoen als een lokale server, en een gestopt MiniCPM-proces kan tijdelijke mediabestanden achterlaten. [Veiligheid en privacy](../../SECURITY.md)

<a name="build-from-source"></a>

## Bouwen vanuit de broncode

Gebruik Node.js 24 en npm. Installeer eerst de desktop tools op Linux. [Linux gids](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Commando . | Doel |
| --- | --- |
| `npm run check` | Controleer de formatering en voer de offline tests uit. |
| `npm run smoke` | Start een geïsoleerde grafische test met synthetische schermgegevens en geen modeloproepen. |
| `npm run test:gemini` | Meet een Gemini Live-verzoek met een gesimuleerde desktop. Er kunnen API-heffingen gelden. [Testinstructies](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Test een lokaal model tegen screenshots. [Plaatselijke benchmarks](../latency.md#local-models) |
| `npm run pack` | Bouw en inspecteer een ongepakte app voor het huidige besturingssysteem. |
| `npm run dist` | bouwen van installateurs en archieven voor het doel systeem. |

Bij het melden van een fout, omvatten uw besturingssysteem, de input die u hebt geprobeerd en wat er gebeurd is. De bijdragende handleiding legt de desktop-drivers, commandoherkenning, modelsessies en release-controles uit. [Een probleem melden](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bijkomende gids](../../CONTRIBUTING.md)

## Licentie

De MIT-licentie staat toe Opensky te gebruiken, te wijzigen en eigen versies te maken. Een Opensky-account of privéserver is niet nodig. Diensten en modellen van derden hebben eigen voorwaarden. [MIT](../../LICENSE) · [Referentiekredieten](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
