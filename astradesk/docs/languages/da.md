[← Sprog](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · dansk

Styr computeren med stemmen eller tekst. Opensky er et eksperimentelt open source-alternativ inspireret af [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Bed Opensky om at pege på mikrofonknappen i et videoopkald eller hente billedet med ringene. Det kan åbne programmer, klikke, skrive og arbejde på tværs af vinduer på macOS, Windows og Linux. Projektet begyndte som et forsøg på at se, om offentlige API’er kunne komme tæt på Skydive i hastighed. Appen, testene og pakkerne blev lavet med GPT-6.3 Astra i Codex. Du vælger selv modellen. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Download og installation

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Byg fra kildekoden](#build-from-source)

| Platformen | Download | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Åbn DMG-filen på Mac, og træk Opensky til **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Kør `Setup.exe` på Windows. For den bærbare ZIP, udvælg hele mappen og starte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — På Linux skal du installere værktøjerne, pakke arkivet ud og køre `./opensky`. [Linux-vejledning](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Se efter opdateringer i **Settings → Preferences → Check for Updates** eller fra systembakken. Du kan slå et dagligt tjek på GitHub til. Appen kan installere opdateringen på macOS og med Linux AppImage. Opdater `tar.gz` manuelt.

Installationsfilerne til macOS og Windows er signeret. Apple har notariseret både Mac-appen og diskbilledet. På Linux skal du installere X11-værktøjet nedenfor eller følge Omarchy-guiden for eksperimentel Hyprland-støtte med en aktiv skærm. Andre Wayland desktops er ikke understøttet. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstration

[![Opensky indkøb via voice på Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

I demonstrationen finder Opensky et lyserødt Instax Mini 13 hos JB Hi-Fi, åbner en anmeldelse og lægger kameraet i kurven efter anmodning. Optagelsen blev lavet på Linux med ChatGPT og GPT-6.3 Astra i tilstanden Fast. Kørslen tog 73 sekunder. Klippet på 33 sekunder er klippet for pauser og har fået syntetisk speak og musik. [Se med undertekster](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Anden demonstration · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbaggrund](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Anden demonstration · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbaggrund](https://anilkumara9.github.io/astradesk/#stargazing)

## Første start

Prøv uden en konto. Vælg **Skip for now**, skriv `label Hej`, og tryk på <kbd>Enter</kbd>. Hilsenen vises kort.

1. **Connection** — Vælg udbyder og model under opsætningen eller i **Settings**. Opensky kan finde en eksisterende udbyderkonfiguration eller et ChatGPT-login via Codex. Uden en konfiguration foreslår den først Gemini 4 Live. Til talestyring skal du se efter **Voice** eller **Live audio + video**.
2. **Continue → Check all permissions** — På Mac skal du give adgang til **Accessibility** og **Screen Recording**. Genåbn Opensky, hvis systemet beder dig om det. Giv adgang til **Microphone** til tale. På Windows kan appen ikke styre vinduer med forhøjede rettigheder. På Linux tjekker den de nødvendige værktøjer.
3. **Start listening** / **Use text only** — Vælg stemme eller tekst. Gem indstillingerne for en tekstmodel med **Save changes**. Udbyderen og modellen vises under inputfeltet og kan skiftes under **Settings → Connection**.

På Mac skal du vælge **Settings → Permissions → Microphone → Allow**. Hvis du afviste adgangen, skal du tillade Opensky i macOS-indstillingerne under **Privacy & Security → Microphone**. Luk derefter appen helt, og åbn den igen.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Vis linjen med genvejen eller menuen i systembakken. Linjen flytter sig, mens Opensky arbejder. Skift genvejen i **Preferences**, hvis den allerede er i brug.

> [!IMPORTANT]
> **Stop** — Afslut sessionen fra linjen eller menuen i systembakken. Gemini Live og MiniCPM Live deler lyd fra mikrofonen og din primære skærm, også når du er stille. MiniCPM behandler strømmen lokalt. **Listen automatically on launch** — Aktivér denne indstilling for at starte delingen, så snart Opensky åbner. Luk private vinduer, og hold øje med handlingerne. [Privatlivets fred og datastrømme](../../SECURITY.md)

<kbd>Esc</kbd> — Tryk én gang under en opgave for at stoppe den og igen inden for et sekund for at skjule linjen. Følg vejledningen til svævende vindue og genveje på Omarchy. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Sprog og lokale kommandoer

**Settings → Connection → Language** — Vælg dit sprog til korte stemmebestillinger og svar, eller brug automatisk opdagelse til at skifte sprog. **Automatic** · [Byg fra kildekoden](#build-from-source) · [Sprogvalg](../screenshots/languages.png)

Skriv de følgende eksempler i linjen for at køre dem uden en model. `Rul ned` · `Rul op` · `Åbn lommeregneren` · `Åbn browseren`

Skriv en kommando direkte ind i baren for at hoppe over modellen. Stop enhver live session først for at afslutte skærmen og mikrofon strømmene. Ved den første prøve skal der anvendes et tomt dokument eller en rullet side.

| Typ | Resultatet |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Åbn en app, der er tilgængelig på dit skrivebord. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rul ned under pointeren. |
| `click` · `type Hello` | Klik på pointeren eller skriv ind i den aktive app. Tryk på Enter for at indsende. |
| `press primary+a` · `select all` | Vælg alt med Command+A på Mac eller Ctrl+A på Windows og Linux. |
| `next tab` · `zoom in` · `bold the selection` | Brug appens tastaturforkortninger. |
| `open downloads` | **Downloads** |
| `label Hej` | Vis et midlertidigt mærke. |
| `screenshot` · `record 3` | Udskift klippbordet med et skærmbillede eller gem en stille WebM i mappen Filmer eller videoer. Optagelsen går fra 1 til 15 sekunder. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Længere anmodninger afhænger af modellen. For offline tale brug flersproget Whisper, når det understøtter sproget. Hvis man hvisker, kan man mislyde tale, og hvis man genkender en kommando, kan den handle øjeblikkeligt. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Indtast en anmodning</td><td>Spørg højt</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Vælg forbindelse og model</td><td>Tjek desktop- og mikrofontilladelser</td></tr>
</table>

Disse screenshots viser eksempel data på macOS. Tilladelseskontrol varierer efter operativsystem. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Vælg en forbindelse

**Settings → Connection** — Gemini Live er nyttigt, når skærmen ændrer sig, mens du taler. Hvis Codex allerede er logget ind på ChatGPT, kan en stemmemodel bruge planen uden separate API-kreditter. Vælg et lokalt alternativ efter download af modellen til at arbejde offline.

| Forbindelse | Hvordan det fungerer og hvad du har brug for |
| --- | --- |
| ChatGPT · Codex | Sender en kort stemme clip og screenshot efter en pause. Tilmeld dig med ChatGPT og vælg en tale-modell. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Strømme lyd- og skærmopdateringer ved hjælp af standardmodellen nedenfor. `gemini-4-live` · [Google Gemini API nøgle](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Strømmer lyd- og skærmopdateringer via OpenRouter. Nøglen har brug for adgang i realtid. `google/gemini-3.8-live` · [OpenRouter API nøgle](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Strømmer lyd og sender et skærmbillede, når tale starter, plus et nyt billede i slutningen, hvis skærmen ændres. Brug en OpenAI API-nøgle med adgang i realtid. Dette faktureres separat fra ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Sender tekst og et skærmbillede efter behov. Brug lokal Whisper til talekommandoer. Standardmodellen ligger i en dyrere prisklasse. `google/gemini-4-neon-fast` · [Gateway API-nøgle](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Sender en tekstforespørgsel eller en stemmeafsnit med et skærmbillede. Vælg en model, der understøtter billeder og værktøjsopkald, og tjek om der er taleunderstøttelse før du bruger tale. `google/gemini-4-neon` · [Modellkatalog](https://openrouter.ai/models) |
| Ollama | Brug en installeret lokal vision model. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Bruger visionmodellen indlæst i Studio-appen på denne computer. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentel lokal mikrofon og skærmstrøm. Svar i tekst uden anden model eller API-nøgle. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky holder Codex klar mellem anmodninger. Med understøttede modeller som GPT-6.3 Astra, de hurtigere indstillinger forkorte pausen, der slutter en kommando fra 360 til 260 ms og kan bruge mere af din tilladelse. For længere pauser i sætninger, brug standard Codex indstillinger. En mislykkede anmodning skifter ikke til betalt API-afregning. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Start med at dele med mikrofonen. Stop ender begge strømme. Teksttilstanden sender billeder på efterspørgsel, og svarene vises i baren.
- **OpenAI Realtime** — Vælg eller indtast en model-id. Den gemte model har prioritet over miljøvariablen. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Indsæt API-nøglen i **Settings → Connection**, og vælg en model med billedinput og værktøjskald. Start Whisper og vælg **Refresh** til talestyring. Lyden bliver på computeren. Vercel og modeludbyderen modtager transskriptionen og skærmbillederne, når der er brug for modellen. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Indsæt API-nøglen i **Settings** eller sæt miljøvariablen før start. De to OpenRouter-valg bruger samme nøgle. Automatisk lytning slås fra, når du skifter udbyder. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokale modeller

Download modelfilerne først. Lokale tjenester kører separat fra Opensky og kan fungere uden internet- eller API-gebyrer efter indstillingen. Opensky tilslutter sig den lokale maskine og skifter ikke til en cloud-udbyder, hvis den lokale server fejler. [Fuld lokal indstillingsanvisning](../local.md)

- **Ollama** — Start Ollama og slå cloudfunktionerne fra. Hent en model med billedunderstøttelse, vælg den i **Settings → Connection → Ollama**, og gem ændringerne. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Indlæs en billedmodel som Qwen4 35B-A3B i 4 bit i MonstarX Studio på Mac eller Windows. Lad netværksdeling være slået fra. Vælg **Refresh** i Opensky efter hvert modelskift. I Studio 0.6.0 skal du slå **Memory Saver** fra for at bruge billeder. `127.0.0.1:8080`
- **Whisper** — Kommandoerne nedenfor bygger whisper.cpp og henter den flersprogede model `base` (148 MB). Modellen `small` fylder 488 MB. Du skal bruge Node.js 22.18 eller nyere, CMake, C++-værktøjer, curl og tar. Serveren er testet på Apple Silicon. Builds til Windows og Linux er eksperimentelle. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Lad serveren køre. Vælg Ollama, MonstarX Studio eller Vercel AI Gateway under **Settings → Connection**, og vælg **Refresh**. Se efter **Whisper ready**. Tillad mikrofonen og prøv en rullekommando. Matcher transskriptionen en indbygget kommando, springer Opensky skærmbilledet og billedmodellen over. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Kør kommandoerne nedenfor fra den klonede kopi af Studio. Modelfilerne fylder cirka 6,8 GB. Vælg **MiniCPM Live** og tryk på **Start listening**. Serveren får ét sekunds lyd og ét JPEG-billede ad gangen, også i stilhed. Svaret kommer som tekst. **Stop** lukker sessionen og fjerner modellen fra hukommelsen i **Memory Saver**. Stop serveren i terminalen med <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Svartider og arkitektur

Opensky håndterer anerkendte lokale kommandoer direkte. For andre anmodninger optager den skærmen, når den valgte forbindelse har brug for et billede. Den tekniske artikel forklarer screenshot-beslutningen, hvorfor flere modeller syntes at gå glip af den samme kontrolkasse og hvordan live-audio- og videotests blev udført. [Indeni Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

På et simuleret skrivebord skiftede baggrunden fra blå til rød midt i taleklippet. Gemini Live svarede rød i alle otte forsøg, fire pr. model. Tabellen viser medianerne fra rigtige API-kald med syntetisk tale. Forbindelsen oprettes én gang pr. session. Den anden tid går fra talens slutning til første handlingsanmodning, før et klik eller tastetryk.

| Livmodell | Forbindelse i sekunder | Slut på tale til handling på få sekunder. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google begrænser video i Gemini Live til ét billede i sekundet. I forsøgene kom første handlingsanmodning efter talens slutning. Skydive måler tiden fra ny information vises til et klik, så tallene kan ikke sammenlignes direkte. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video begrænsning](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmetode og data](../latency.md)

Med Whisper allerede indlæst på en M3 Max med 48 GB hukommelse tog en rullekommando 369 ms fra talens slutning til handlingsanmodningen og 309 ms ved gentagelse. Der blev ikke taget et skærmbillede. Ved 20 kørsler af `label` med åben linje på Apple Silicon var medianen 7,7 ms og 95-percentilen 10,1 ms frem til opdatering af overlejringen, før skærmens opdatering.

I de følgende tests blev der anmodet om, at synsmodellerne pegede på syv kontroller. Timing begynder med billedet i hukommelse og slutter efter Opensky tjekker det foreslåede mærke. Også fejlskuddene tæller med.

| Vision model | Median i sekunder | Marker inde i målet |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

I et andet forsøg identificerede MiniCPM Live den nye farve i alle seks kørsler med en indlæst model. Medianen til et tekstsvar var 1,31 s. I en anden session sænkede **Memory Saver** serverens højeste målte hukommelsesforbrug fra 11,47 til 9,89 GiB. [Lokale modeltidspunkter og score](../latency.md#local-models) · [Rå resultater](../benchmarks/)

## Omkostninger

Opensky er gratis. Indbyggede kommandoer og lokale modeller koster ikke noget i API-gebyrer. ChatGPT bruger din Codex-kvote. Estimaterne i USD forudsætter 30 stemmekommandoer på seks sekunder i timen, én handling og én opfølgning pr. kommando samt en ny session efter hver tredje kommando.

| Forbindelse | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutters deling pr. time | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutters deling pr. time | $3.08 | $15.39 | $24.63 |

Begge rækker for Gemini Live regner med de samme 30 kommandoer. Beløbet afhænger af, hvor længe mikrofon og skærm deles mellem kommandoerne. [Priser og forudsætninger](../costs.md)

## Fejlfinding og privatliv

- Hvis stangen ikke åbnes, skal du bruge tray-menyen til at kontrollere tastaturen. Hyprland kan opfange standardnøglerne. Følg Omarchy- vejledningen og prøv stop- genvej før du delegerer skrivebordsaktioner. [Linux-vejledning](../linux.md)
- Hvis klikker, skriver eller indfanger ikke lykkes, skal du tjekke tilladelser på macOS og de nødvendige desktopværktøjer på Linux. Testen mod et tomt dokument og tjek pointerjusteringen, hvis der anvendes skærmskalare. På Linux kan Opensky bemærke pointerbevægelse under en opgave, men kan ikke pålideligt opdage, når du begynder at skrive.
- Hvis modellisten er tom, skal du starte den lokale server og vælge **Refresh**. Hvis du ser **Text only**, så tjek Whisper og mikrofonadgangen. Hvis MiniCPM ikke kan indlæses, fjern andre store modeller fra hukommelsen og vent på den første indlæsning.
- Cloududbydere kan modtage skærmoptagelser, lydoptagelser eller transkriptioner afhængigt af forbindelsen. Lokale tjenester bruger loopback-adresser. Andre software på computeren kan udgøre en lokal server, og en standset MiniCPM proces kan efterlade midlertidige mediefiler bag sig. [Sikkerhed og privatliv](../../SECURITY.md)

<a name="build-from-source"></a>

## Byg fra kildekoden

Brug Node.js 24 og npm. På Linux skal du først installere værktøjerne. [Linux-vejledning](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Kommando | Formålet |
| --- | --- |
| `npm run check` | Kontroller formateringen og køre offline-testene. |
| `npm run smoke` | Start en isoleret grafisk test med syntetiske skærmdata og ingen modelopkald. |
| `npm run test:gemini` | Mål en Gemini Live-ansøgning med et simuleret skrivebord. API-gebyrer kan være gældende. [Testanvisninger](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Test en lokal model mod screenshots. [Lokale benchmarks](../latency.md#local-models) |
| `npm run pack` | Bygg og inspicér en upakket app til det nuværende operativsystem. |
| `npm run dist` | Bygg installerere og arkiver til målsystemet. |

Når du rapporterer en fejl, skal du inkludere dit operativsystem, den indgang du prøvede og hvad der skete. Den bidragende vejledning forklarer skrivebordsdrivere, kommandoanvisning, modelsessioner og release-kontroller. [Rapportere et problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Medvirkende vejledning](../../CONTRIBUTING.md)

## Licens

MIT-licensen giver ret til at bruge, ændre og lave egne versioner af Opensky. Du behøver hverken en Opensky-konto eller en privat server. Tredjepartsmodeller og -tjenester har deres egne vilkår. [MIT](../../LICENSE) · [Benchmark-kreditter](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
