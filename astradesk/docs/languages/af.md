[← Tale](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Afrikaans

Opensky is ’n eksperimentele oopbron-alternatief vir [OpenAI Skydive](https://openai.com/index/meet-skydive/). Beheer jou rekenaar met jou stem of tik ’n opdrag.

Op macOS, Windows en Linux kan Opensky programme oopmaak, oor vensters heen klik en teks invoer. Vra byvoorbeeld “Wys vir my waar die dempknoppie is”. Die spoed van die Skydive-demo het dié proefprojek geïnspireer. As ’n mens die knoppie self vinniger kan vind, is dit makliker om die muis te gebruik. Opensky toets hoe naby openbare API’s kan kom. Die app, toetse en bouwe is met [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex gemaak. Die model wat jy gebruik, kies jy self.

## Aflaaie

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Bedryfstelsel | Aflaaie | Installasie |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Maak die DMG oop en sleep Opensky na **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Voer `Setup.exe` uit. Pak die hele gids uit as jy die ZIP kies en open dan `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Installeer die [lessenaargereedskap](../linux.md), pak die argief uit en voer `./opensky` uit. Vir die AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Die Mac- en Windows-aflaaie is onderteken. Apple het die Mac-app en die skyfbeeld genotariseer. Vir X11 is `xdotool` nodig. Volg die Hyprland-gids om die balk op Omarchy te laat sweef en kortpaaie te stel. Hyprland-ondersteuning is eksperimenteel en vereis een aktiewe skerm.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Soek opdaterings met **Settings → Preferences → Check for Updates** of die stelselarea, of aktiveer **Check GitHub daily for updates**. Jy kan die opdatering vanuit die app op Mac en Linux AppImage installeer. Werk ’n tar.gz-installasie met die hand by.

## Begin met Opensky

1. Probeer sonder ’n rekening. Kies **Skip for now**, tik `label Hallo` en druk <kbd>Enter</kbd>. “Hallo” verskyn.
2. Open **Settings → Connection** vir stem of vrae oor jou skerm. Kies ’n model met **Voice** of **Live audio + video**. Met ’n Google AI Studio-sleutel is Gemini 4 Live die verstek. Opensky kan ook ’n bestaande verbinding of Codex-aanmelding vind. Kies **Continue → Check all permissions**. Gun **Accessibility** en **Screen Recording** op ’n Mac en heropen Opensky as dit vra. Laat **Microphone** toe vir stem. Windows kan net vensters met dieselfde of laer regte beheer. Linux kyk of die nodige lessenaargereedskap beskikbaar is.
3. Kies **Start listening**, **Use text only** of **Save changes** vir ’n teksmodel. Onder die invoerveld staan die aktiewe verskaffer en model. Open dit met <kbd>Ctrl</kbd> + <kbd>Space</kbd> of **Show Opensky** in die stelselarea. Die balk verdwyn terwyl dit werk. Kyk in **Preferences** as die kortpad bots.

Op Mac, kies **Settings → Permissions → Microphone → Allow**. As toestemming geweier is, laat Opensky toe onder **Privacy & Security → Microphone** in macOS, sluit dit heeltemal af en open dit weer.

### Gebruik jou taal

Open **Settings → Connection → Language**. Kies **Automatic** om tale af te wissel of kies Afrikaans vir kort stemopdragte en antwoorde. Tik `Blaai af` om plaaslik af te blaai. Vir vollediger vrae het jy ’n model nodig wat jou taal verstaan.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Tik plaaslike opdragte

| Opdrag | Wat gebeur |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Open ’n beskikbare toepassing. |
| `scroll down` · `scroll up 400` | Blaai onder die muiswyser. |
| `click` | Klik op die plek van die muiswyser. Dien in met Enter. |
| `type Hello` | Tik “Hello” in die aktiewe venster. |
| `press primary+a` | Stuur Command+A op Mac of Ctrl+A op Windows en Linux. |
| `label Hallo` · `label Look here` | Vertoon ’n tydelike etiket. |
| `screenshot` | Vervang die knipbord met ’n skermskoot. |
| `record 3` | Stoor ’n stil WebM in Movies of Videos. Kies 1–15 sekondes. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kies **Stop** in die balk of stelselarea voordat jy plaaslike opdragte gebruik en enige stroom wil afsluit. **Esc** stop ’n taak as stelselwye kortpaaie werk. ’n Tweede druk binne ’n sekonde versteek die balk. Op Hyprland, stel [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) in of voer `opensky --stop` uit. Reeds uitgevoerde klikke en tikwerk bly van krag.

## Koop met jou stem

In die video kry Opensky ’n pienk Instax Mini 13 by JB Hi-Fi. Op versoek maak dit die resensies oop en voeg dit die kamera by die mandjie. Die demonstrasie op Linux met GPT-6.3 Astra in **Fast**-modus het 73 sekondes geduur. Pouses is uitgeknip en stemvertelling en musiek is bygevoeg.

[![Koop met jou stem · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Koop met jou stem · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → nuwe werkskermagtergrond](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → nuwe werkskermagtergrond**](https://anilkumara9.github.io/astradesk/#stargazing)

### Vensters in Opensky

| Opdrag | Voice |
| --- | --- |
| ![Opdrag](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Kies ’n verbinding

| Verbinding | Werking en vereistes |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Kies **Sign in** of voer `codex login` uit. Na ’n pouse stuur dit die stemgreep en skermskoot. Op ondersteunde modelle verkort **Fast** en **Ultrafast** die eindpouse van 360 tot 260 ms en kan dit meer van jou Codex-kwota gebruik. By ’n fout skakel dit nooit vanself oor na API-fakturering nie. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Stroom die mikrofoon en primêre skerm terwyl jy luister. Kies `gemini-4-live` met jou Google-sleutel of `google/gemini-3.8-live` met ’n OpenRouter-sleutel en toegang tot realtime (alfa). In teksmodus word beelde op aanvraag gestuur. |
| OpenAI API · Realtime | Gebruik ’n afsonderlike OpenAI API-sleutel met Realtime-toegang. Die verstek is `gpt-realtime-2.1`. Die mini-model is ’n alternatiewe keuse. Dit stroom klank en stuur ’n skermskoot wanneer jy begin praat en weer wanneer die skerm verander het. ’n Gestoorde model kry voorkeur bo `OPENSKY_MODEL`. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Plak die gateway-sleutel en kies `google/gemini-4-neon-fast`, ’n beeldmodel met gereedskapondersteuning of jou eie `provider/model`-ID. Die Fast-tarief is hoër. Vir stem gebruik dit plaaslike Whisper. Vercel en die modelverskaffer ontvang teks en beelde op aanvraag. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | Kies ’n model wat beelde en gereedskap ondersteun. Die verstek is `google/gemini-4-neon` wanneer beskikbaar. Modelle met **Voice** kan ’n klankgreep ontvang. OpenRouter en die modelverskaffer ontvang die versoekdata. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Plak sleutels in **Settings → Connection** of stel die toepaslike omgewingsveranderlike voor jy die app begin. Albei OpenRouter-verbindings gebruik dieselfde sleutel. ’n Verandering van verskaffer skakel outomatiese luister af. Vir Ollama installeer [Ollama](https://ollama.com/download), deaktiveer sy wolkfunksies en voer `ollama pull qwen3-vl:2b-instruct` uit. Kies **Ollama** by `127.0.0.1:11434` en stoor die beeldmodel. Vir [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) op Mac of Windows, laai ’n beeldmodel soos Qwen4, skakel netwerkdeling af, hou die plaaslike API by `127.0.0.1:8080` en klik **Refresh** in Opensky.

## Gebruik plaaslike modelle

Na die modelaflaaie kan die plaaslike roetes vanlyn werk. Vir stem met Ollama, Studio of Vercel, benodig die Studio-hulpprogram Node.js 22.18+ of 24, CMake, ’n C++-gereedskapsketting, curl en tar. Die onderstaande opstelling bou whisper.cpp en laai `base` (148 MB, meertalig) af. Kies `--small` voor jy die bediener begin as jy die model van 488 MB wil gebruik. Laat Whisper loop, klik **Refresh** en soek **Whisper ready**. ’n Herkende ingeboude opdrag slaan die beeldmodel oor. Waar Whisper nie jou gekose taal ken nie, tik of kies ’n versoenbare stemmodel.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** gebruik die plaaslike MiniCPM-o 4.5-bediener. Die model lê omtrent 6.8 GB op skyf. Dit ontvang elke sekonde ’n skermbeeld en klank, ook in stiltes, en antwoord met teks. Vir klikke of tik op grond van jou stem, kies ’n beeldmodel en Whisper. Begin die bediener met dié opdragte in die Studio-gids, kies **MiniCPM Live** en toets met “Watter kleur is die knoppie nou?”.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Deel jou skerm en mikrofoon

Gemini Live en MiniCPM Live deel die mikrofoon en primêre skerm selfs wanneer jy stil is. MiniCPM verwerk dit plaaslik en kan tydelike medialêers agterlaat wanneer dit ineenstort. **Listen automatically on launch** begin deel sodra jy die app open. Hou private vensters toe en let op elke handeling. Modelle kan verkeerde teikens kies of teks op ’n webblad as instruksies lees. Gebruik slegs vertroude plaaslike bedieners. Daar is geen outomatiese oorskakeling na die wolk nie. Skermskote vervang die knipbord. Plaaslike opnames kan deur rugsteun- of sinkroniseringsdiens gekopieer word.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Hoe vinnig reageer Opensky?

Gemini Live het in ’n gesimuleerde lessenaartoets blou na rooi tydens spraak sien verander. Al agt antwoorde was rooi. Die mediaantye vir verbinding en van die einde van spraak tot die eerste aksieversoek was onderskeidelik 0.83 en 1.31 s vir Gemini 4 Live via Google en 3.47 en 1.16 s vir Gemini 3.8 Live via OpenRouter. Die toets tel die klik self nie in nie. Gemini stuur hoogstens [een videoraam per sekonde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) kyk en luister tydens handelinge. Sy maatstaf tel die tyd om veranderinge te sien en te klik. Die maatstawwe kan nie regstreeks vergelyk word nie.

Op ’n M3 Max met 48 GB geheue het “Scroll down” 369 ms geneem van die laaste spraakklank tot die rolversoek, en 309 ms met die tweede poging. Die opgewarmde Whisper het die skermskoot oorgeslaan. `label` het in 20 lopies met die balk oop ’n mediaan van 7.7 ms en 95ste persentiel van 10.1 ms voor skermverversing gehad. Die tabel wys sewe pogings per beeldmodel, van die beeld in geheue tot die kontrole van die merk. MiniCPM het die nuwe kleur van ’n sirkel ses uit ses keer benoem teen ’n mediaan van 1.31 s. In ’n aparte toets het Memory Saver die gemete piek van 11.47 na 9.89 GiB verlaag.

| Beeldmodel | Mediaan | Merke binne die beheer |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Koste

Opensky is gratis en plaaslike modelle en ingeboude opdragte kos geen API-geld nie. ChatGPT gebruik jou Codex-kwota. Die skatting is in USD vir 30 stemopdragte van ses sekondes per uur, een aksie plus opvolg per opdrag en ’n nuwe sessie elke drie opdragte. Die twee Gemini Live-rye bevat dieselfde aantal opdragte. Die delingstyd tussen opdragte verskil. Werklike koste hang van gebruik, model en sessiegeskiedenis af.

| Verbinding | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Probleemoplossing

Leë modellys? Start die plaaslike bediener en klik **Refresh**. By **Text only**, kyk of Whisper loop en of **Microphone** toegelaat word. Heropen die app ná Mac-toestemming. Gebruik ’n gewone venster op Windows, en op Linux die gereedskap vir jou skermomgewing. Stop ’n taak as ’n klik verkeerd land. Maak geheue vry as MiniCPM nie laai nie. Vir die Linux-stelselarea is ’n statuskennisgewinggasheer nodig. Ontsluit Secret Service of KWallet om sleutels te stoor.

## Bou uit bronkode

Installeer Node.js 24 en npm. Berei eers die [Linux-lessenaar](../linux.md) voor as dit van toepassing is.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Voer `npm run check` uit vir formatering en vanlyn toetse, `npm run smoke` vir ’n geïsoleerde grafiese toets en `npm run test:local -- ollama` vir ’n plaaslike model. `npm run pack` maak ’n uitgepakte app. `npm run dist -- --publish never` bou installeerders op die teikenplatform. `npm run test:gemini` kan API-koste meebring.

## Bydraes en lisensie

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky is ’n onafhanklike projek onder die MIT-lisensie. Jy kan dit gebruik, verander en vurk. Jy het geen Opensky-rekening of private bediener nodig nie. Derdeparty-modelle en -dienste het hul eie bepalings. Kopiereg 2026 Saad Kamal en Opensky-bydraers.
