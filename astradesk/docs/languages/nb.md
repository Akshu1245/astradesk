[← Språk](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · norsk bokmål

Styr datamaskinen med stemmen eller skriv kommandoer. Opensky er et eksperimentelt alternativ med åpen kildekode, inspirert av [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Be Opensky om å vise deg dempeknappen i en videosamtale eller laste ned bildet med ringene. Appen kan åpne programmer, klikke, skrive og jobbe på tvers av vinduer på macOS, Windows og Linux. Prosjektet startet som et forsøk på å se om offentlige API-er kunne nærme seg hastigheten til Skydive-demoen. Appen, testene og pakkene ble laget med GPT-6.3 Astra i Codex. Du velger modellen som behandler forespørslene dine. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Nedlasting og installasjon

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Bygg fra kildekoden](#build-from-source)

| Platformen | Last ned | Installering |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Åpne DMG-filen på Mac og dra Opensky til **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Kjør `Setup.exe` på Windows. For den bærbare ZIP, trekke ut hele mappen og starte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — På Linux må du installere verktøyene, pakke ut arkivet og kjøre `./opensky`. [Linux-guide](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Se etter oppdateringer i **Settings → Preferences → Check for Updates** eller i systemstatusfeltet. Du kan slå på en daglig sjekk mot GitHub. Appen kan installere oppdateringen på macOS og når du bruker AppImage på Linux. Oppdater `tar.gz` manuelt.

Nedlastingene for macOS og Windows er digitalt signert. Apple har notarisert både Mac-appen og diskbildet. På Linux, installere X11-verktøyet nedenfor eller følg Omarchy-guiden for eksperimentell Hyprland-støtte med en aktiv skjerm. Andre Wayland skrivebord er ikke støttet. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstrasjon

[![Opensky shopping av røst på Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

I demonstrasjonen finner Opensky et rosa Instax Mini 13 hos JB Hi-Fi, åpner en anmeldelse og legger kameraet i handlekurven når det blir bedt om det. Opptaket ble gjort på Linux med ChatGPT og GPT-6.3 Astra i Fast-modus. Kjøringen tok 73 sekunder. Klippet på 33 sekunder har klippet bort pauser og fått syntetisk fortellerstemme og musikk. [Se med undertekster](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Andre demonstrasjon · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbakgrunn](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Andre demonstrasjon · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbakgrunn](https://anilkumara9.github.io/astradesk/#stargazing)

## Første oppstart

Prøv uten konto. Velg **Skip for now**, skriv `label Hei` og trykk på <kbd>Enter</kbd>. Hilsenen vises kort.

1. **Connection** — Velg leverandør og modell under oppsettet eller i **Settings**. Opensky kan finne en leverandør du allerede har konfigurert, eller en ChatGPT-innlogging via Codex. Uten oppsett kommer Gemini 4 Live først. Se etter **Voice** eller **Live audio + video** til talestyring.
2. **Continue → Check all permissions** — På Mac gir du tilgang til **Accessibility** og **Screen Recording** og åpner Opensky på nytt hvis systemet ber om det. Tillat **Microphone** til tale. På Windows kan appen ikke styre vinduer med utvidede rettigheter. På Linux sjekker den skrivebordsverktøyene.
3. **Start listening** / **Use text only** — Velg tale eller tekst. Lagre innstillingene for en tekstmodell med **Save changes**. Leverandør og modell vises under inndatafeltet og kan endres i **Settings → Connection**.

På Mac velger du **Settings → Permissions → Microphone → Allow**. Hvis du avslo tilgangen, tillater du Opensky i macOS-innstillingene under **Privacy & Security → Microphone**. Avslutt appen helt og åpne den igjen.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Vis linjen med hurtigtasten eller fra systemstatusfeltet. Linjen flytter seg mens Opensky jobber. Hvis tasten er i bruk, endrer du den i **Preferences**.

> [!IMPORTANT]
> **Stop** — Avslutt økten fra linjen eller menyen i systemstatusfeltet. Gemini Live og MiniCPM Live deler mikrofonlyd og hovedskjermen selv når du er stille. MiniCPM behandler strømmen lokalt. **Listen automatically on launch** — Med denne innstillingen starter delingen med en gang du åpner Opensky. Lukk private vinduer og følg med på handlingene. [Personvern og datastrømme](../../SECURITY.md)

<kbd>Esc</kbd> — Trykk én gang under en oppgave for å stoppe og igjen innen et sekund for å skjule linjen. På Omarchy bruker du reglene for flytende vindu og hurtigtastene fra veiledningen. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Språk og lokale kommandoer

**Settings → Connection → Language** — Velg språket ditt for korte røstkommandoer og svar, eller bruk automatisk oppdagelse for å skifte språk. **Automatic** · [Bygg fra kildekoden](#build-from-source) · [Språkvalg](../screenshots/languages.png)

Skriv disse eksemplene i linjen for å kjøre dem uten en modell. `Rull ned` · `Rull opp` · `Åpne kalkulatoren` · `Åpne nettleseren`

Skriv en kommando direkte i baren for å hoppe over modellen. Stopp alle live sesjoner først for å avslutte skjermen og mikrofonstrømmene. For en første test skal du bruke et tomt dokument eller en rullesidig side.

| Type | Resultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Åpne en app tilgjengelig på skrivebordet ditt. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rull under pekeren. |
| `click` · `type Hello` | Klikk på pekeren eller skriv inn i den aktive appen. Trykk Enter for å sende inn. |
| `press primary+a` · `select all` | Velg alt med Command+A på Mac eller Ctrl+A på Windows og Linux. |
| `next tab` · `zoom in` · `bold the selection` | Bruk appens tastatur snarveier. |
| `open downloads` | **Downloads** |
| `label Hei` | Vis et midlertidig etikett. |
| `screenshot` · `record 3` | Skift ut klippbordet med et skjermbild, eller lagre et stille WebM i mappen Filmer eller videoer. Opptak støtter 1 til 15 sekunder. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Langere forespørsler avhenger av modellen. For offline tale bruk flerspråklig Whisper når den støtter språket. Whisper kan mislytte tale og en gjenkjennet kommando kan handle umiddelbart, så hold deg ved tastaturet. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Skriv inn en forespørsel</td><td>Spør høyt</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Velg en forbindelse og modell</td><td>Sjekk skrivebord- og mikrofontillatelser</td></tr>
</table>

Disse skjermbildene viser eksempel data på macOS. Tillatelseskontroll varierer etter operativsystem. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Velg en tilkobling

**Settings → Connection** — Gemini Live er nyttig når skjermen endres mens du snakker. Hvis Codex allerede er logget inn på ChatGPT, kan en stemmemodell bruke planens tilskudd uten separate API-poeng. Velg et lokalt alternativ etter å ha lastet ned modellen for å jobbe offline.

| Forbindelse | Hvordan det fungerer og hva du trenger |
| --- | --- |
| ChatGPT · Codex | Sender en kort stemme klippe og skjermbild etter en pause. Logg inn med ChatGPT og velg en stemme-kapabelt modell for tale. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Strømmer lyd- og skjermoppdateringer ved hjelp av standardmodellen nedenfor. `gemini-4-live` · [Google Gemini API-nøkkel](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Strømmer lyd- og skjermoppdateringer via OpenRouter. Nøkkelen trenger tilgang i sanntid, for tiden i alfa. `google/gemini-3.8-live` · [OpenRouter API-nøkkel](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Strømmer lyd og sender et skjermbild når talen starter, pluss et nytt bilde i slutten hvis skjermen endres. Bruk en OpenAI API nøkkel med Realtime tilgang. Dette faktureres separat fra ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Sender tekst og et skjermbilde ved behov. Bruk lokal Whisper til talekommandoer. Standardmodellen ligger i en dyrere prisklasse. `google/gemini-4-neon-fast` · [Gateway API-nøkkel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Sender en tekstforespørsel eller stemmevideo med et skjermbild. Velg en modell som støtter bilder og verktøy ringer, og sjekk for stemme støtte før du bruker tale. `google/gemini-4-neon` · [Modellkatalog](https://openrouter.ai/models) |
| Ollama | Bruker en installert lokal visjonsmodell. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Bruker visjonsmodellen lastet i Studio-appen på denne datamaskinen. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Eksperimentell lokal mikrofon og skjermstrøm. Svar i tekst uten en annen modell eller API-nøkkel. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky holder Codex klar mellom forespørsler. Med støttet modeller som GPT-6.3 Astra, kortere innstillinger forkorte pausen som slutter en kommando fra 360 til 260 ms og kan bruke mer av tillatelsen din. For lengre pauser i setninger, bruk standard Codex-innstillingene. En mislyktes forespørsel overgår ikke til betalt API fakturering. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Start å dele med mikrofonkontrollen. Stopp slutter begge strømmene. Tekstmodus sender bilder på forespørsel, og svarene vises i baren.
- **OpenAI Realtime** — Velg eller skriv inn en modell-ID. Den lagrede modellen har prioritet over miljøvariablen. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Lim inn API-nøkkelen i **Settings → Connection** og velg en modell med bildestøtte og verktøykall. Start Whisper og velg **Refresh** til tale. Lyden blir på maskinen. Når modellen trengs, får Vercel og den valgte leverandøren transkripsjonen og skjermbildene. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Lim inn API-nøkkelen i **Settings**, eller sett miljøvariabelen før oppstart. Begge OpenRouter-valgene bruker samme nøkkel. Leverandørbytte slår av automatisk lytting. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokale modeller

Last ned modellfilene først. Lokale tjenester kjører separat fra Opensky og kan fungere uten internett- eller API-gebyrer etter innstilling. Opensky kobles til den lokale maskinen og skifter ikke til en skyleverandør hvis den lokale serveren svikter. [Fulle lokale installasjonsguide](../local.md)

- **Ollama** — Start Ollama og slå av skyfunksjonene. Last ned en modell som støtter bilder, velg den i **Settings → Connection → Ollama** og lagre. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Last inn en bildemodell som Qwen4 35B-A3B 4-bit i MonstarX Studio på Mac eller Windows. La nettverksdeling være av. Etter modellbytte velger du **Refresh** i Opensky. I Studio 0.6.0 må du slå av **Memory Saver** for å bruke bilder. `127.0.0.1:8080`
- **Whisper** — Kommandoene nedenfor bygger whisper.cpp og laster ned den flerspråklige modellen `base` (148 MB). Modellen `small` tar 488 MB. Du trenger Node.js 22.18 eller nyere, CMake, C++-verktøy, curl og tar. Serveren er testet på Apple Silicon. Byggene for Windows og Linux er eksperimentelle. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

La serveren kjøre. Velg Ollama, MonstarX Studio eller Vercel AI Gateway i **Settings → Connection** og trykk **Refresh**. Vent på **Whisper ready**. Gi tilgang til mikrofonen og prøv en rullekommando. Treffer transkripsjonen en innebygd kommando, hopper Opensky over skjermbildet og bildemodellen. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Kjør kommandoene nedenfor i den klonede Studio-katalogen. Modellfilene tar omtrent 6,8 GB. Velg **MiniCPM Live**, og trykk **Start listening**. Serveren får ett sekund lyd og ett JPEG-bilde av gangen, også når du ikke snakker. Svarene vises som tekst. **Stop** lukker økten og frigjør modellen i **Memory Saver**. Stopp serveren i terminalen med <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Forsinkelse og arkitektur

Opensky håndterer anerkjente lokale kommandoer direkte. For andre forespørsler tar den skjermen når den valgte tilkoblingen trenger et bilde. Ingeniørartikkelen forklarer skjermbildsbeslutningen, hvorfor flere modeller syntes å gå glipp av den samme sjekkboksen og hvordan live lyd- og video tester ble kjørt. [Innenfor Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

På et simulert skrivebord skiftet bakgrunnen fra blå til rød midt i taleklippet. Gemini Live svarte rødt i alle åtte forsøkene, fire per modell. Tallene er medianer fra ekte API-kall med syntetisk tale. Tilkoblingen gjøres én gang per økt. Den andre tiden går fra slutten av talen til første handlingsforespørsel, før klikk eller tastetrykk.

| Livmodell | Forbindelse i sekunder | Slutning på tale til handling i sekunder |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google begrenser Gemini Live-video til ett bilde per sekund. I testene kom første handlingsforespørsel etter at talen sluttet. Skydive måler perioden fra ny informasjon vises til klikk, så tidene kan ikke sammenlignes direkte. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video begrensning](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmetode og data](../latency.md)

Med Whisper allerede lastet på en M3 Max med 48 GB minne tok rullekommandoen 369 ms fra slutten av talen til handlingsforespørselen, og 309 ms ved gjentakelse. Ingen skjermbilder trengtes. I 20 forsøk med `label` på Apple Silicon og åpen linje var medianen 7,7 ms og 95-persentilen 10,1 ms frem til oppdatering av overlegget, før skjermoppdateringen.

Testene nedenfor krevde at visjonsmodeller pekte på syv kontroller. Timing begynner med bildet i minnet og slutter etter at Opensky sjekker det foreslåtte merke. Også bomskudd regnes med.

| Visjonsmodell | Median i sekunder | Merker inne i målet |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

I et annet forsøk fant MiniCPM Live den nye fargen i alle seks forsøk med modellen allerede lastet inn. Medianen frem til tekstsvar var 1,31 s. I en egen økt gikk det høyeste målte minneforbruket til serveren ned fra 11,47 til 9,89 GiB med **Memory Saver**. [Lokal modelltid og poengføring](../latency.md#local-models) · [Rå resultater](../benchmarks/)

## Kostnader

Opensky er gratis. Innebygde kommandoer og lokale modeller har ingen API-gebyrer. ChatGPT bruker Codex-kvoten. Anslagene i amerikanske dollar forutsetter 30 stemmekommandoer på seks sekunder per time, én handling og én oppfølging per kommando, og en ny økt etter hver tredje kommando.

| Forbindelse | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutter deling i timen | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutter med deling i timen | $3.08 | $15.39 | $24.63 |

Begge radene for Gemini Live regner med de samme 30 kommandoene. Kostnaden avhenger av hvor lenge mikrofonen og skjermen deles mellom kommandoene. [Priser og forutsetninger](../costs.md)

## Feilsøking og personvern

- Hvis baren ikke åpnes, kan du sjekke tastaturforkortingen ved å bruke menyen på tallerkenen. Hyprland kan avbryte standardnøklene. Følg Omarchy- guiden og prøv stoppskjortveien før du delegerer skrivebordsaktioner. [Linux-guide](../linux.md)
- Hvis klikk, skrive eller fange feil, sjekk tillatelser på macOS og de nødvendige skrivebord verktøy på Linux. Test mot et tomt dokument og sjekk pointerjustering hvis du bruker skjerm skalering. På Linux kan Opensky merke pointerbevegelse under en oppgave, men kan ikke pålitelig oppdage når du begynner å skrive.
- Hvis modellisten er tom, start den lokale serveren og velg **Refresh**. Hvis du ser **Text only**, sjekk Whisper og mikrofontilgangen. For MiniCPM, fjern andre store modeller fra minnet og vent på første innlasting.
- Cloud-leverandører kan motta skjermbilder, lyd eller transkripsjoner, avhengig av tilkoblingen. Lokale tjenester bruker loopback adresser. Andre programvare på datamaskinen kan etterligne en lokal server, og en stoppet MiniCPM-prosess kan etterlate midlertidige mediefiler bak seg. [Sikkerhet og privatliv](../../SECURITY.md)

<a name="build-from-source"></a>

## Bygg fra kildekoden

Bruk Node.js 24 og npm. På Linux, installere skrivebordet verktøy først. [Linux-guide](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Kommando | Formål |
| --- | --- |
| `npm run check` | Sjekk formatering og kjøre offline tester. |
| `npm run smoke` | Start en isolert grafisk test med syntetiske skjermdata og ingen modellopptak. |
| `npm run test:gemini` | Måle en Gemini Live forespørsel med et simulert skrivebord. API-gebyrer kan gjelde. [Testinstruksjoner](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Tester en lokal modell mot prøve skjermbilder. [Lokale referansepoeng](../latency.md#local-models) |
| `npm run pack` | Bygg og inspiserer en upakket app for det nåværende operativsystemet. |
| `npm run dist` | Bygg installerere og arkiver for målsystemet. |

Når du rapporterer en feil, inkluder operativsystemet ditt, inngangen du prøvde og hva som skjedde. Den bidragende guiden forklarer skrivebordsdrivere, kommando gjenkjenning, modell sesjoner og frigjøring kontroller. [Rapportere et problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bidrager guide](../../CONTRIBUTING.md)

## Lisens

MIT-lisensen tillater bruk, endring og egne varianter av Opensky. Du trenger verken en Opensky-konto eller en privat server. Tredjepartstjenester og -modeller har egne vilkår. [MIT](../../LICENSE) · [Benchmark-kreditter](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
