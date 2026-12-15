[← Idiomes](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · català

Controla l’escriptori amb la veu o per escrit. L’Opensky és una alternativa experimental de codi obert inspirada en [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Demana a l’Opensky que assenyali el botó per silenciar el micròfon en una videotrucada o que baixi la foto amb els anells. Pot obrir aplicacions, fer clic, escriure i treballar amb diverses finestres a macOS, Windows i Linux. El projecte va néixer per comprovar fins a quin punt les API públiques podien acostar-se a la velocitat de Skydive. L’aplicació, les proves i els paquets es van fer amb GPT-6.3 Astra al Codex. Tu tries el model que processa les teves peticions. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Baixada i instal·lació

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Compilació des del codi font](#build-from-source)

| Plataforma | Descargar | Installació |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Al Mac, arrossega l’Opensky del DMG a **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Al Windows, executa `Setup.exe`. Per a la ZIP portàtil, extraure tota la carpeta i iniciar `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Al Linux, instal·la les eines, descomprimeix l’arxiu i executa `./opensky`. [Guia Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Comprova si hi ha actualitzacions a **Settings → Preferences → Check for Updates** o des de la safata del sistema. Pots activar una comprovació diària a GitHub. L’aplicació pot instal·lar l’actualització a macOS i amb l’AppImage de Linux. Si fas servir el `tar.gz`, actualitza’l manualment.

Els fitxers per a macOS i Windows estan signats. Apple ha validat l’aplicació per a Mac i la imatge de disc mitjançant el seu servei de notarització. En Linux, instal·lar l'eina X11 a continuació o seguir la guia Omarchy per suport experimental Hyprland amb una pantalla activa. Els altres ordinadors de Wayland no tenen suport. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Demostració

[![Opensky compra per veu en Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

A la demostració, l’Opensky troba una Instax Mini 13 rosa a JB Hi-Fi, obre una ressenya i afegeix la càmera al carretó quan li ho demanen. La gravació es va fer a Linux amb ChatGPT i GPT-6.3 Astra en mode Fast. L’execució va durar 73 segons. El vídeo de 33 segons retalla les pauses i hi afegeix veu generada i música. [Mira el vídeo amb subtítols](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Segona demostració · 3:40 · 2048 → LibreOffice → Excalidraw → fons d’escriptori](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Segona demostració · 3:40 · 2048 → LibreOffice → Excalidraw → fons d’escriptori](https://anilkumara9.github.io/astradesk/#stargazing)

## Primera execució

Sense compte, tria **Skip for now**, escriu `label Hola` i prem <kbd>Enter</kbd>. Veuràs la salutació.

1. **Connection** — Tria un proveïdor i un model durant la configuració o a **Settings**. L’Opensky pot detectar un proveïdor configurat o una sessió de ChatGPT a través del Codex. Si no hi ha cap configuració, proposa primer Gemini 4 Live. Per parlar, cerca **Voice** o **Live audio + video**.
2. **Continue → Check all permissions** — Al Mac, permet **Accessibility** i **Screen Recording**. Torna a obrir l’Opensky si el sistema t’ho demana. Per parlar, permet **Microphone**. Al Windows, l’Opensky no pot controlar finestres amb privilegis elevats. Al Linux, comprova les eines del sistema.
3. **Start listening** / **Use text only** — Tria entre veu i text. Per a un model de text, desa la configuració amb **Save changes**. El proveïdor i el model apareixen sota el camp d’entrada i es poden canviar a **Settings → Connection**.

Al Mac, ves a **Settings → Permissions → Microphone → Allow**. Si has denegat l’accés, autoritza l’Opensky a **Privacy & Security → Microphone** a la configuració del macOS. Tanca l’aplicació del tot i torna-la a obrir.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Mostra la barra amb la drecera o des de la safata del sistema. La barra s’aparta mentre l’Opensky treballa. Si hi ha conflictes, canvia la drecera a **Preferences**.

> [!IMPORTANT]
> **Stop** — Acaba la sessió des de la barra o la safata del sistema. Gemini Live i MiniCPM Live comparteixen l’àudio del micròfon i la pantalla principal fins i tot quan calles. MiniCPM processa el flux localment. **Listen automatically on launch** — Si actives aquesta opció, la compartició comença tan bon punt obres l’Opensky. Tanca les finestres privades i vigila les accions. [Privacitat i fluxos de dades](../../SECURITY.md)

<kbd>Esc</kbd> — Durant una tasca, prem una vegada per aturar-la i torna a prémer abans que passi un segon per amagar la barra. A Omarchy, afegeix les regles i dreceres flotants de la guia. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Idioma i ordres locals

**Settings → Connection → Language** — Seleccioneu la vostra llengua per a comandes i respostes de veu curtes, o utilitzeu la detecció automàtica per canviar de llengües. **Automatic** · [Compilació des del codi font](#build-from-source) · [Selector de llengües](../screenshots/languages.png)

Escriu aquests exemples a la barra per executar-los sense cap model. `Desplaça’t cap avall` · `Desplaça’t cap amunt` · `Obre la calculadora` · `Obre el navegador`

Escriure un comandament directament a la barra per saltar el model. Determina qualsevol sessió en directe primer per acabar amb la pantalla i els flux de micròfon. Per a una primera prova utilitzeu un document en blanc o una pàgina desplaçable.

| Tipos | Resultats |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abrir una aplicació disponible en el seu escritori. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rolla sota el puntador. |
| `click` · `type Hello` | Clica en el puntador o escriu a l'aplicació activa. Presi Enter per enviar. |
| `press primary+a` · `select all` | Seleccioneu tots amb Command+A en Mac o Ctrl+A en Windows i Linux. |
| `next tab` · `zoom in` · `bold the selection` | Utilitzeu els atacs de teclat de l'aplicació. |
| `open downloads` | **Downloads** |
| `label Hola` | Mostre una etiqueta temporal. |
| `screenshot` · `record 3` | Remplaceu el clipboard amb una captura d'ecran, o guardar un WebM silenciós en la carpeta Pel·lícules o Vídeos. L'enregistrament suporta 1 a 15 segons. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Les sol·licituds més llargues depenen del model. Per al discurs offline utilitzeu Whisper multilingüe quan supporta el llenguatge. El murmur pot entendre mal el discurs i un comandament reconegut pot actuar immediatament, així que mantingueu-vos al teclat. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Escriure una petició</td><td>Pregunteu en veu alta</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Escollir una connexió i model</td><td>Vegeu els permisos de desktop i micròfon</td></tr>
</table>

Aquestes captures de pantalla mostren dades d'exemples en macOS. Els controls d'autoritats varien segons el sistema operatiu. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Tria de la connexió

**Settings → Connection** — Gemini Live és útil quan la pantalla canvia mentre parles. Si el Codex ja està signat a ChatGPT, un model de veu pot utilitzar la dotació del pla sense crèdits d'API separats. Seleccioneu una opció local després de descarregar el model per treballar fora de línia.

| Conexió | Com funciona i què necessites |
| --- | --- |
| ChatGPT · Codex | Envia un curt clip de veu i captura d'ecran després d'una pausa. Inscriure-se amb ChatGPT i escollir un model de veu per al discurs. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Transmiteu actualitzacions d'àudio i pantalla utilitzant el model predeterminat a continuació. `gemini-4-live` · [Google Gemini API clau](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Transmiteu actualitzacions d'àudio i pantalla a través d'OpenRouter. La clau necessita accés en temps real, actualment en alfa. `google/gemini-3.8-live` · [clau OpenRouter API](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Transmet audio i envia una captura d'ecran quan comença el discurs, més una imatge fresca al final si la pantalla es canvia. Utilitzar una clau OpenAI API amb accés en temps real. Això es factura separat del ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Envia text i una captura de pantalla quan cal. Per a les ordres de veu, fes servir Whisper en local. El model predeterminat té una tarifa més alta. `google/gemini-4-neon-fast` · [Talla API de porta](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Envia una petició de text o clip de veu amb una captura d'ecran. Seleccioneu un model que supporteixi imatges i trucaments d'eines, i verifiqui el suport de veu abans d'utilitzar la veu. `google/gemini-4-neon` · [Catàleg del model](https://openrouter.ai/models) |
| Ollama | Utilitza un model de visió local instal·lat. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Utilitza el model de visió carregat en l'aplicació Studio en aquest ordinador. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Experimental micròfon local i flux de pantalla. Les respostes en text sense un segon model o clau API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky manté el Codex preparat entre les peticions. Amb els models suportats com GPT-6.3 Astra, les configuracions més ràpides acorten la pausa que acaba un comandament de 360 a 260 ms i poden utilitzar més de la seva permís. Per a pausas més llargues dins de frases, utilitzeu la configuració predefinida del Codex. Una sol·licitud fallida no passa a facturació de l'API pagada. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Comença a compartir amb el control del micròfon. La parada acaba ambdues corrents. El mode text envia imatges a la demanda i les respostes apareixen a la barra.
- **OpenAI Realtime** — Seleccionar o introduir una identificació de model. El model guardat té prioritat sobre la variable de l'entorn. `OPENSKY_MODEL`
- **Vercel AI Gateway** — A **Settings → Connection**, enganxa la clau d’API i tria un model que accepti imatges i crides a eines. Per parlar, inicia Whisper i prem **Refresh**. L’àudio es queda a l’ordinador. Si cal fer servir el model, el Vercel i el proveïdor reben la transcripció i les captures. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Enganxa la clau a **Settings** o defineix la variable d’entorn abans d’engegar l’Opensky. Les dues opcions d’OpenRouter comparteixen clau. Quan canvies de proveïdor, s’atura l’escolta automàtica. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Models locals

Descarrega els arxius del model primer. Els serveis locals funcionen separatment d'Opensky i poden funcionar sense internet o taxes d'API després de la configuració. Opensky es connecta a la màquina local i no passa a un proveïdor de nube si el servidor local falla. [Guia de configuració local completa](../local.md)

- **Ollama** — Inicia Ollama i desactiva les funcions al núvol. Baixa un model que accepti imatges, tria’l a **Settings → Connection → Ollama** i desa els canvis. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Al Mac o al Windows, carrega a MonstarX Studio un model que accepti imatges, com Qwen4 35B-A3B de 4 bits. Deixa desactivada la compartició per xarxa. Prem **Refresh** a l’Opensky quan canviïs de model. A Studio 0.6.0, desactiva **Memory Saver** per enviar-hi imatges. `127.0.0.1:8080`
- **Whisper** — Les ordres següents compilen whisper.cpp i baixen el model multilingüe `base` (148 MB). El model `small` ocupa 488 MB. Cal Node.js 22.18 o posterior, CMake, eines de C++, curl i tar. El servidor s’ha provat amb Apple Silicon. Les compilacions per a Windows i Linux són experimentals. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Deixa el servidor engegat. A **Settings → Connection**, tria Ollama, MonstarX Studio o Vercel AI Gateway i prem **Refresh**. Busca **Whisper ready**. Dona permís per al micròfon i prova una ordre de desplaçament. Si la transcripció coincideix amb una ordre integrada, l’Opensky l’executa sense captura ni model d’imatge. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Executa aquestes ordres des del repositori de Studio que has clonat. Els fitxers del model ocupen uns 6,8 GB. Tria **MiniCPM Live** i prem **Start listening**. El servidor rep un segon d’àudio i un JPEG cada vegada, també quan calles. Respon per escrit. **Stop** tanca la sessió i, amb **Memory Saver**, allibera el model de la memòria. Atura el servidor al terminal amb <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Latència i arquitectura

Opensky gestiona els comandos locals reconeguts directament. Per a altres sol·licituds captura l'ecran quan la connexió escollida necessita una imatge. L'article d'enginyeria explica la decisió de captura de pantalla, per què diversos models semblen no tenir la mateixa caixa de verificació i com es van executar les proves d'àudio i vídeo en directe. [Dins d'Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

En un escriptori simulat, el fons va passar de blau a vermell a mitja gravació de veu. Gemini Live va respondre «vermell» en els vuit intents, quatre per model. La taula mostra les medianes de crides reals a l’API amb veu sintètica. La connexió s’estableix una vegada per sessió. El segon temps va del final de la veu fins a la primera petició d’acció, abans del clic o de la pulsació.

| Modell en directe | Conexió en segons | Fin de la paraula a l'acció en segons |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limita el vídeo de Gemini Live a un fotograma per segon. En aquestes proves, la primera petició d’acció va arribar després que s’acabés la veu. Skydive mesura el temps entre l’aparició d’informació nova i el clic, així que les xifres no són directament comparables. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Límit de vídeo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Mètode i dades de prova](../latency.md)

Amb Whisper ja carregat en un M3 Max amb 48 GB de memòria, una ordre de desplaçament va trigar 369 ms des del final de la veu fins a la petició d’acció, i 309 ms en repetir-la. Cap dels dos intents va necessitar una captura. A Apple Silicon, amb la barra oberta, 20 execucions de `label` van donar una mediana de 7,7 ms i un percentil 95 de 10,1 ms fins a actualitzar la superposició, abans que es refresqués la pantalla.

Les proves següents van demanar que els models de visió apunten a set controls. El timing comença amb l'imatge en memòria i acaba després que Opensky verifiqui la marca proposada. El recompte també inclou els intents fallits.

| Modèl de visió | Mediana en segons | Marques dins de l'objectiu |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

En una altra prova, MiniCPM Live va identificar el color nou en sis intents amb el model carregat. La mediana de resposta en text va ser d’1,31 s. En una sessió diferent, **Memory Saver** va reduir el pic mostrejat de memòria del servidor d’11,47 a 9,89 GiB. [Temps i puntuació dels models locals](../latency.md#local-models) · [Resultats greus](../benchmarks/)

## Costos

L’Opensky és gratuït. Les ordres integrades i els models locals no tenen tarifes d’API. El ChatGPT consumeix la quota del Codex. Les estimacions en dòlars dels EUA parteixen de 30 ordres de veu de sis segons cada hora, una acció i una petició de seguiment per ordre, i una sessió nova cada tres ordres.

| Conexió | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuts de compartir per hora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuts de compartir per hora | $3.08 | $15.39 | $24.63 |

Les dues files de Gemini Live compten les mateixes 30 ordres. El cost depèn del temps que continues compartint el micròfon i la pantalla entre ordres. [Preus i hipòtesis](../costs.md)

## Resolució de problemes i privadesa

- Si la barra no s'obre, utilitzeu el menú de la bandeja per comprovar el curtmetratge del teclat. Hyprland pot interceptar les claus predeterminades. Seguir la guia Omarchy i provar el atalcament d'arribada abans de delegar les accions de l'ordinador. [Guia Linux](../linux.md)
- Si els clics, la mecanografia o la captura fallen, verifiqui els permisos en macOS i les eines de escritori necessàries en Linux. Testeu contra un document en blanc i comproveu l'allineament del puntador si utilitzeu l'escalada de la pantalla. En Linux, Opensky pot notar el moviment del puntador durant una tasca, però no pot detectar de forma fiable quan comença a escriure.
- Si no hi ha models a la llista, inicia el servidor local i prem **Refresh**. Si veus **Text only**, comprova el Whisper i el permís del micròfon. Amb MiniCPM, allibera la memòria ocupada per altres models grans i dona temps a la càrrega inicial.
- Els proveïdors de nube poden rebre captures d'ecran, audio o transcripcions, depenent de la connexió. Els serveis locals utilitzen adreces loopback. Un altre programari de l'ordinador podria imitar un servidor local, i un procés de MiniCPM aturat pot deixar dossiers mediàtics temporals. [Seguretat i privacitat](../../SECURITY.md)

<a name="build-from-source"></a>

## Compilació des del codi font

Utilitza Node.js 24 i npm. En Linux, instal·lar les eines de escritori primer. [Guia Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comandament | Propòsit |
| --- | --- |
| `npm run check` | Vegeu el formatament i executar les proves offline. |
| `npm run smoke` | Lançar una prova gràfica aïllada amb dades de pantalla sintètiques i cap trucament de model. |
| `npm run test:gemini` | Mesurar una sol·licitud Gemini Live amb un desktop simulada. Es poden aplicar càrrecs d'API. [Instruccions d'anàlisi](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testeu un model local contra captures d'ecran de mostra. [Valores de referència locals](../latency.md#local-models) |
| `npm run pack` | Construir i inspeccionar una aplicació desempaquetada per al sistema operatiu actual. |
| `npm run dist` | Construir instal·ladores i arxius per al sistema objectiu. |

Quan informeu un error, inclure el vostre sistema operatiu, la entrada que heu intentat i el que va passar. La guia de contribució explica els controladors de taula, el reconeixement de comandos, les sessions de model i els controls de sortida. [Informar un problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guia de contribució](../../CONTRIBUTING.md)

## Llicència

La llicència MIT et permet utilitzar l’Opensky, modificar-lo i crear-ne variants. L’aplicació funciona sense un compte d’Opensky ni un servidor privat. Els serveis i models de tercers tenen condicions pròpies. [MIT](../../LICENSE) · [Crédits de referència](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
