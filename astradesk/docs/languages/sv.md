[← Språk](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · svenska

Styr datorn med rösten eller skriv kommandon. Opensky är ett experimentellt alternativ med öppen källkod, inspirerat av [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Be Opensky att visa var mikrofonen stängs av i ett videosamtal eller ladda ned bilden med ringarna. Appen kan öppna program, klicka, skriva och arbeta i olika fönster på macOS, Windows och Linux. Projektet började som ett försök att se om offentliga API:er kunde komma nära hastigheten i Skydive-demonstrationen. Appen, testerna och paketen byggdes med GPT-6.3 Astra i Codex. Du väljer vilken modell som hanterar dina förfrågningar. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Nedladdning och installation

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Bygg från källkoden](#build-from-source)

| Plattform | Ladda ner | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Öppna DMG-filen på Mac och dra Opensky till **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Kör `Setup.exe` i Windows. För den bärbara ZIP, ta ut hela mappen och starta `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — På Linux installerar du verktygen, packar upp arkivet och kör `./opensky`. [Linux-guide](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Sök efter uppdateringar i **Settings → Preferences → Check for Updates** eller från systemfältet. Du kan slå på en daglig kontroll på GitHub. Installation via appen fungerar på macOS och med Linux AppImage. Uppdatera `tar.gz` manuellt.

Nedladdningarna för macOS och Windows är signerade. Apple har notariserat både Mac-appen och skivavbilden. På Linux installerar du verktyget X11 nedan eller följer Omarchy-guiden för experimentellt stöd för Hyprland med en aktiv bildskärm. Andra Wayland-skrivare stöds inte. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demonstration

[![Opensky shopping via röst på Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

I demonstrationen hittar Opensky en rosa Instax Mini 13 hos JB Hi-Fi, öppnar en recension och lägger på begäran kameran i varukorgen. Inspelningen gjordes på Linux med ChatGPT och GPT-6.3 Astra i Fast-läge. Körningen tog 73 sekunder. Klippet på 33 sekunder har kortare pauser och har fått syntetisk berättarröst och musik. [Se med undertexter](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Andra demonstrationen · 3:40 · 2048 → LibreOffice → Excalidraw → skrivbordsbakgrund](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Andra demonstrationen · 3:40 · 2048 → LibreOffice → Excalidraw → skrivbordsbakgrund](https://anilkumara9.github.io/astradesk/#stargazing)

## Första starten

Prova utan konto. Välj **Skip for now**, skriv `label Hej` och tryck på <kbd>Enter</kbd>. Hälsningen visas kort.

1. **Connection** — Välj leverantör och modell vid installationen eller i **Settings**. Opensky kan känna igen en befintlig konfiguration eller en ChatGPT-inloggning via Codex. Utan tidigare konfiguration föreslår appen Gemini 4 Live först. För röststyrning, leta efter **Voice** eller **Live audio + video**.
2. **Continue → Check all permissions** — På Mac, tillåt **Accessibility** och **Screen Recording**. Öppna Opensky igen om systemet ber om det. Tillåt **Microphone** för tal. I Windows kan appen inte styra fönster med förhöjd behörighet. På Linux kontrollerar den de verktyg som behövs.
3. **Start listening** / **Use text only** — Välj röst eller text. Spara inställningarna för en textmodell med **Save changes**. Leverantör och modell visas under inmatningsfältet och kan ändras i **Settings → Connection**.

På Mac väljer du **Settings → Permissions → Microphone → Allow**. Om du tidigare nekade åtkomst ger du Opensky tillstånd i macOS-inställningarna under **Privacy & Security → Microphone**. Avsluta appen helt och öppna den igen.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Visa fältet med kortkommandot eller från systemfältet. Kommandofältet flyttas undan medan Opensky arbetar. Om kortkommandot redan används kan du ändra det i **Preferences**.

> [!IMPORTANT]
> **Stop** — Avsluta sessionen från kommandofältet eller menyn i systemfältet. Gemini Live och MiniCPM Live delar mikrofonljud och huvudskärmen även när du är tyst. MiniCPM bearbetar strömmen lokalt. **Listen automatically on launch** — När inställningen är på startar delningen så fort du öppnar Opensky. Stäng privata fönster och följ de åtgärder som utförs. [Privatliv och dataflöden](../../SECURITY.md)

<kbd>Esc</kbd> — Tryck en gång medan en uppgift pågår för att avbryta och igen inom en sekund för att dölja fältet. Använd reglerna och kortkommandona för det flytande fönstret i Omarchy-guiden. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Språk och lokala kommandon

**Settings → Connection → Language** — Välj ditt språk för korta röstkommandon och svar, eller använd automatisk upptäckt för att byta språk. **Automatic** · [Bygg från källkoden](#build-from-source) · [Språkval](../screenshots/languages.png)

Skriv in de här exemplen i kommandofältet för att köra dem utan en modell. `Rulla nedåt` · `Rulla uppåt` · `Öppna miniräknaren` · `Öppna webbläsaren`

Skriv ett kommando direkt i baren för att hoppa över modellen. Sluta live session först för att avsluta skärmen och mikrofon strömmar. För en första provning använd ett tomt dokument eller en rullbar sida.

| Typ | Resultatet |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Öppna en app som finns tillgänglig på skrivbordet. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rulla under pekaren. |
| `click` · `type Hello` | Klicka på pekaren eller skriv in den aktiva appen. Tryck Enter för att skicka in. |
| `press primary+a` · `select all` | Välj alla med Command+A på Mac eller Ctrl+A på Windows och Linux. |
| `next tab` · `zoom in` · `bold the selection` | Använd appens tangentbordskortvägar. |
| `open downloads` | **Downloads** |
| `label Hej` | Visa en tillfällig etikett. |
| `screenshot` · `record 3` | Ersätt klippbordet med ett skärmskärm eller spara en tyst WebM i mappen Filmer eller videor. Upptagningstjänst 1 till 15 sekunder. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Längre förfrågningar beror på modellen. För offline tal använd flerspråkig Whisper när det stöder språket. Whisper kan misslyckas och ett erkänt kommando kan agera omedelbart, så stanna vid tangentbordet. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Ange en begäran</td><td>Fråga högt.</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Välj en anslutning och modell</td><td>Kontrollera dator- och mikrofontillstånd</td></tr>
</table>

Dessa skärmbilder visar exempel på macOS. Tillståndskontrollen varierar beroende på operativsystem. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Välj en anslutning

**Settings → Connection** — Gemini Live är användbar när skärmen ändras medan du talar. Om Codex redan är inloggad på ChatGPT kan en röstmodell använda planen utan separata API-poäng. Välj ett lokalt alternativ efter att du har laddat ner modellen för att arbeta offline.

| Förbindelse | Hur det fungerar och vad du behöver |
| --- | --- |
| ChatGPT · Codex | Skicka en kort röstklipp och skärmskärm efter en paus. Logga in med ChatGPT och välj en talmodell. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Strömmar ljud och skärmbilder till Google. `gemini-4-live` · [Google Gemini API-nyckel](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Strömmar ljud och skärmbilder via OpenRouter. API-nyckeln måste ha tillgång till realtidsfunktionen (alfa). `google/gemini-3.8-live` · [OpenRouter API-nyckel](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Strömmar ljud och skickar en skärmskärm när tal börjar, plus en ny bild i slutet om skärmen ändras. Använd en OpenAI API-nyckel med realtidsanslutning. Detta faktureras separat från ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Skickar text och en skärmbild vid behov. Använd lokal Whisper för röstkommandon. Standardmodellen ligger i en högre prisklass. `google/gemini-4-neon-fast` · [Gateway API-nyckel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Skicka en textförfrågan eller röstklipp med ett skärmfoto. Välj en modell som stöder bilder och verktygsamtal, och kolla efter röstststöd innan du använder tal. `google/gemini-4-neon` · [Modellkatalog](https://openrouter.ai/models) |
| Ollama | Använder en installerad lokal vision modell. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Använder visionmodellen laddad i Studio-appen på den här datorn. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimentell lokal mikrofon och skärmström. Svar i text utan en andra modell eller API-nyckel. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky håller Codex redo mellan begäran. Med stödda modeller som GPT-6.3 Astra förkortar de snabbare inställningarna pausen som slutar ett kommando från 360 till 260 ms och kan använda mer av din tillåtelse. För längre pauser i meningar, använd standard Codex inställningar. En misslyckad begäran övergår inte till betald API-avgift. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Börja dela med mikrofonkontrollen. Stopp slutar båda strömmarna. Textläget skickar bilder på efterfrågan och svaren visas i baren.
- **OpenAI Realtime** — Välj eller ange en modell-ID. Den sparade modellen har företräde framför miljövariabeln. `OPENSKY_MODEL`
- **Vercel AI Gateway** — Klistra in API-nyckeln i **Settings → Connection** och välj en modell som stöder bilder och verktygsanrop. För tal, starta Whisper och välj **Refresh**. Ljudet stannar på datorn. Vercel och den valda leverantören får transkriptionen och skärmbilderna när modellen behövs. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Klistra in API-nyckeln i **Settings** eller ställ in miljövariabeln före start. Båda OpenRouter-alternativen använder samma nyckel. Ett leverantörsbyte stänger av automatisk lyssning. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Lokala modeller

Ladda ner modellfilerna först. Lokala tjänster körs separat från Opensky och kan fungera utan internet- eller API-avgifter efter installationen. Opensky ansluter till den lokala maskinen och byter inte till en molnleverantör om den lokala servern misslyckas. [Fullständig lokal installationsguide](../local.md)

- **Ollama** — Starta Ollama och stäng av molnfunktionerna. Ladda ned en modell som stöder bilder, välj den i **Settings → Connection → Ollama** och spara. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Läs in en modell som stöder bilder, exempelvis 4-bitars Qwen4 35B-A3B, i MonstarX Studio på Mac eller Windows. Låt nätverksdelningen vara avstängd. Välj **Refresh** i Opensky när du byter modell. Stäng av **Memory Saver** i Studio 0.6.0 för att använda bilder. `127.0.0.1:8080`
- **Whisper** — Kommandona nedan bygger whisper.cpp och laddar ned den flerspråkiga modellen `base` (148 MB). Modellen `small` tar 488 MB. Du behöver Node.js 22.18 eller senare, CMake, C++-verktyg, curl och tar. Servern har testats på Apple Silicon. Versionerna för Windows och Linux är experimentella. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Låt servern fortsätta köra. Välj Ollama, MonstarX Studio eller Vercel AI Gateway i **Settings → Connection** och välj **Refresh**. Kontrollera att **Whisper ready** visas. Tillåt mikrofonen och prova ett rullningskommando. Om transkriptionen matchar ett inbyggt kommando hoppar Opensky över skärmbilden och bildmodellen. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Kör kommandona nedan i den klonade Studio-katalogen. Modellfilerna tar omkring 6,8 GB. Välj **MiniCPM Live** och tryck på **Start listening**. Servern tar emot en sekund ljud och en JPEG-bild i taget, även under tystnad. Svaret visas som text. **Stop** stänger sessionen och frigör modellen ur minnet i **Memory Saver**. Stoppa servern i terminalen med <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Svarstider och arkitektur

Opensky hanterar lokala befäl direkt. För andra förfrågningar fångar den skärmen när den valda anslutningen behöver en bild. Ingeniörsartikeln förklarar skärmskärmbeslutet, varför flera modeller tycktes sakna samma checkbox och hur de levande ljud- och videotesterna kördes. [Inuti Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

På ett simulerat skrivbord ändrades bakgrunden från blå till röd mitt i röstklippet. Gemini Live svarade rött i alla åtta försök, fyra per modell. Tiderna är medianer från riktiga API-anrop med syntetiskt tal. Anslutningen upprättas en gång per session. Den andra tiden mäts från talets slut till första begäran om en åtgärd, före klick eller tangenttryckning.

| Live-modell | Anslutning på sekunder | Slut på tal till handling på några sekunder. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google begränsar videon i Gemini Live till en bildruta per sekund. I testerna kom den första åtgärdsbegäran efter att talet hade slutat. Skydive mäter från visning av ny information till klick, så tiderna är inte direkt jämförbara. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video gräns](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmetod och data](../latency.md)

Med Whisper redan inläst på en M3 Max med 48 GB minne tog rullningen 369 ms från talets slut till åtgärdsbegäran och 309 ms vid upprepning. Ingen skärmbild krävdes. I 20 försök med `label` på Apple Silicon och öppet kommandofält var medianen 7,7 ms och den 95:e percentilen 10,1 ms till överläggets uppdatering, före bildskärmens uppdatering.

I de nedanstående provningarna krävdes att synmodellerna pekade på sju kontroller. Timing börjar med bilden i minnet och slutar när Opensky kontrollerar det föreslagna märket. Även misslyckade försök räknas.

| Modell för syn | Median i sekunder | Märken inne i målet |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

I ett annat försök identifierade MiniCPM Live den nya färgen i alla sex körningar med modellen redan inläst. Medianen till textsvar var 1,31 s. I en separat session sänkte **Memory Saver** serverns högsta uppmätta minnesanvändning från 11,47 till 9,89 GiB. [Lokala modelltider och poäng](../latency.md#local-models) · [Rå resultat](../benchmarks/)

## Kostnader

Opensky är kostnadsfritt. Inbyggda kommandon och lokala modeller har inga API-avgifter. ChatGPT använder din Codex-kvot. Uppskattningarna i amerikanska dollar utgår från 30 röstkommandon på sex sekunder per timme, en åtgärd och en följdfråga per kommando och en ny session vart tredje kommando.

| Förbindelse | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuters delning per timme | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuters delning per timme | $3.08 | $15.39 | $24.63 |

Båda raderna för Gemini Live räknar med samma 30 kommandon. Kostnaden beror på hur länge du delar mikrofonen och skärmen mellan kommandona. [Priser och antaganden](../costs.md)

## Felsökning och integritet

- Om gänget inte öppnas, använd menyn i tallriken för att kontrollera tangentbordets genväg. Hyprland kan upptäcka standardnycklarna. Följ Omarchy- guiden och testa stoppskortvägen innan du delegerar skrivbordsaktioner. [Linux-guide](../linux.md)
- Om klick, skrivning eller fånga misslyckas, kontrollera behörigheter på macOS och de nödvändiga skrivbordsinstrumenten på Linux. Testa mot ett tomt dokument och kontrollera pekarjusteringen om du använder skärmskalering. På Linux kan Opensky märka pekar rörelse under en uppgift men kan inte på ett tillförlitligt sätt upptäcka när du börjar skriva.
- Om modellistan är tom, starta den lokala servern och välj **Refresh**. Om du ser **Text only**, kontrollera Whisper och mikrofonbehörigheten. För MiniCPM, frigör minne från andra stora modeller och vänta på den första inläsningen.
- Cloud-leverantörer kan ta emot skärmfångor, ljud eller transkriptioner, beroende på anslutningen. Lokala tjänster använder löpbackadresser. Andra programvara på datorn kan låtsas vara en lokal server, och en stoppad MiniCPM-process kan lämna tillfälliga mediafiler bakom sig. [Säkerhet och integritet](../../SECURITY.md)

<a name="build-from-source"></a>

## Bygg från källkoden

Använd Node.js 24 och npm. På Linux installerar du verktygen först. [Linux-guide](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Kommandot | Syftet |
| --- | --- |
| `npm run check` | Kontrollera formateringen och kör offline-testerna. |
| `npm run smoke` | Startar ett isolerat grafiskt test med syntetiska skärmdata och inga modellsamtal. |
| `npm run test:gemini` | Mät en Gemini Live-förfrågan med ett simulerat skrivbord. API-avgifter kan gälla. [Testinstruktioner](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testa en lokal modell mot bildskärm. [Lokala referensvärden](../latency.md#local-models) |
| `npm run pack` | Skapa och kontrollera en upppackad app för det nuvarande operativsystemet. |
| `npm run dist` | Bygg installerare och arkiv för målsystemet. |

När du rapporterar ett fel, inkludera ditt operativsystem, den ingång du försökte och vad som hände. Den bidragande guiden förklarar skrivbordsdrivarna, kommandoerkännandet, modellsessionerna och release-kontrollen. [Rapportera ett problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bidragsriktning](../../CONTRIBUTING.md)

## Licens

MIT-licensen ger dig rätt att använda, ändra och skapa egna versioner av Opensky. Du behöver inget Opensky-konto eller någon privat server. Tredjepartstjänster och modeller har egna villkor. [MIT](../../LICENSE) · [Referenspoäng](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
