[← Lingue](README.md) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../banner.png" width="100%" alt="Opensky"></a>
</p>

# Opensky · italiano

Controlla il computer a voce o per iscritto. Opensky è un’alternativa sperimentale open source ispirata a [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Chiedi a Opensky di indicarti il pulsante per disattivare il microfono durante una videochiamata o di scaricare l’immagine con gli anelli. Su macOS, Windows e Linux può aprire applicazioni, fare clic, digitare e lavorare in più finestre. Il progetto è nato per capire quanto le API pubbliche potessero avvicinarsi alla velocità della dimostrazione di Skydive. L’app, i test e i pacchetti sono stati realizzati con GPT-6.3 Astra in Codex. Scegli tu quale modello elabora le tue richieste. [OpenAI Skydive](https://openai.com/index/meet-skydive/) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

## Download e installazione

**macOS / Linux** · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

**Windows** · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Compilazione da codice sorgente](#build-from-source)

| Piattaforma | Scarica | Installazione |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Su Mac, trascina Opensky dal DMG in **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Su Windows, avvia `Setup.exe`. Per il ZIP portatile, estrarre l'intera cartella e avviare `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** — `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** — Su Linux, installa gli strumenti necessari, estrai l’archivio ed esegui `./opensky`. [Guida Linux](../linux.md) |

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Controlla gli aggiornamenti in **Settings → Preferences → Check for Updates** o dall’area di notifica. Puoi attivare un controllo giornaliero su GitHub. L’app installa gli aggiornamenti su macOS e con AppImage su Linux. Aggiorna manualmente il pacchetto `tar.gz`.

I file per macOS e Windows sono firmati digitalmente. Apple ha autenticato l’app per Mac e l’immagine disco tramite il servizio di notarizzazione. Su Linux, installare lo strumento X11 di seguito o seguire la guida Omarchy per il supporto sperimentale Hyprland con un display attivo. Gli altri desktop di Wayland non sono supportati. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

## Dimostrazione

[![Opensky shopping per voce su Linux](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

Nella dimostrazione, Opensky trova una Instax Mini 13 rosa su JB Hi-Fi, apre una recensione e aggiunge la macchina fotografica al carrello quando gli viene chiesto. La registrazione è stata fatta su Linux con ChatGPT e GPT-6.3 Astra in modalità Fast. L’esecuzione è durata 73 secondi. Nel video di 33 secondi sono state tagliate le pause e aggiunti una voce sintetica e un accompagnamento musicale. [Guarda con i sottotitoli](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Seconda dimostrazione · 3:40 · 2048 → LibreOffice → Excalidraw → sfondo](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Seconda dimostrazione · 3:40 · 2048 → LibreOffice → Excalidraw → sfondo](https://anilkumara9.github.io/astradesk/#stargazing)

## Primo avvio

Per provare senza account, scegli **Skip for now**, scrivi `label Ciao` e premi <kbd>Enter</kbd>. Vedrai il saluto.

1. **Connection** — Scegli il fornitore e il modello durante la configurazione o da **Settings**. Opensky può rilevare una configurazione esistente o l’accesso a ChatGPT tramite Codex. In assenza di configurazione propone Gemini 4 Live per primo. Per parlare cerca **Voice** o **Live audio + video**.
2. **Continue → Check all permissions** — Su Mac, consenti **Accessibility** e **Screen Recording**. Riapri Opensky se richiesto. Per parlare, autorizza **Microphone**. Su Windows, Opensky non controlla le finestre con privilegi elevati. Su Linux verifica gli strumenti necessari.
3. **Start listening** / **Use text only** — Scegli la voce o il testo. Per un modello di testo, salva con **Save changes**. Il fornitore e il modello compaiono sotto il campo di inserimento e si cambiano in **Settings → Connection**.

Su Mac, scegli **Settings → Permissions → Microphone → Allow**. Se hai negato l’accesso, abilita Opensky in **Privacy & Security → Microphone** nelle impostazioni di macOS. Esci completamente dall’app e riaprila.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> / **Show Opensky** — Mostra la barra con la scorciatoia o dal menu dell’area di notifica. La barra si sposta mentre Opensky lavora. In caso di conflitto, cambia la scorciatoia in **Preferences**.

> [!IMPORTANT]
> **Stop** — Termina la sessione dalla barra o dal menu nell’area di notifica. Gemini Live e MiniCPM Live condividono l’audio del microfono e lo schermo principale anche quando taci. MiniCPM elabora il flusso in locale. **Listen automatically on launch** — Con questa impostazione attiva, la condivisione inizia appena apri Opensky. Chiudi le finestre con informazioni riservate e segui le azioni. [Privacy e flussi di dati](../../SECURITY.md)

<kbd>Esc</kbd> — Premi una volta per interrompere l’attività e di nuovo entro un secondo per nascondere la barra. Su Omarchy, applica le regole per la finestra flottante e le scorciatoie della guida. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/astradesk.lua)

### Lingua e comandi locali

**Settings → Connection → Language** — Scegli la tua lingua per i brevi comandi vocali e le risposte, o usa il rilevamento automatico per cambiare lingua. **Automatic** · [Compilazione da codice sorgente](#build-from-source) · [Selezionatore linguistico](../screenshots/languages.png)

Scrivi questi esempi nella barra per eseguirli senza usare il modello. `Scorri giù` · `Scorri in alto` · `Apri la calcolatrice` · `Apri il browser`

Scrivi un comando direttamente nella barra per saltare il modello. Fermi prima ogni sessione dal vivo per porre fine allo schermo e al microfono. Per la prima prova utilizzare un documento in bianco o una pagina scorrevole.

| Tipo | Risultato |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Aprire un'app disponibile sul desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scorrete sotto il puntatore. |
| `click` · `type Hello` | Fare clic sul puntatore o digitare nell'app attiva. Premere Enter per inviare. |
| `press primary+a` · `select all` | Selezionare tutti con Command+A su Mac o Ctrl+A su Windows e Linux. |
| `next tab` · `zoom in` · `bold the selection` | Usa le scorciatoie della tastiera dell'app. |
| `open downloads` | **Downloads** |
| `label Ciao` | Mostrate un'etichetta temporanea. |
| `screenshot` · `record 3` | Sostituire il clipboard con uno screenshot, o salvare un WebM silenzioso nella cartella film o video. La registrazione supporta da 1 a 15 secondi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Le richieste più lunghe dipendono dal modello. Per il discorso offline utilizzare Whisper multilingue quando supporta la lingua. Il sussurro può sentire male il discorso e un comando riconosciuto può agire immediatamente, quindi rimani alla tastiera. [Whisper](../benchmarks/whisper.md)

<table>
<tr><td width="50%"><img src="../screenshots/command.png" alt="Opensky · command"></td><td width="50%"><img src="../screenshots/listening.png" alt="Opensky · listening"></td></tr>
<tr><td>Inserire una richiesta</td><td>Chiedi ad alta voce</td></tr>
<tr><td><img src="../screenshots/connect.png" alt="Opensky · Connection"></td><td><img src="../screenshots/permissions.png" alt="Opensky · Permissions"></td></tr>
<tr><td>Scegli connessione e modello</td><td>Controllare le autorizzazioni del desktop e del microfono</td></tr>
</table>

Questi screenshot mostrano esempi di dati su macOS. I controlli delle autorizzazioni variano a seconda del sistema operativo. [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

## Scelta della connessione

**Settings → Connection** — Gemini Live è utile quando lo schermo cambia mentre parli. Se Codex è già iscritto a ChatGPT, un modello vocale può utilizzare l'allocazione del piano senza crediti API separati. Scegli un'opzione locale dopo aver scaricato il modello per lavorare offline.

| Connessione | Come funziona e cosa ti serve |
| --- | --- |
| ChatGPT · Codex | Invia un breve clip vocale e uno screenshot dopo una pausa. Iscriviti con ChatGPT e scegli un modello vocale per il discorso. [Codex CLI](https://developers.openai.com/codex/cli/) · **Sign in** / `codex login` |
| Gemini Live · Google AI Studio | Trasmette aggiornamenti audio e schermo utilizzando il modello predefinito di seguito. `gemini-4-live` · [Google Gemini chiave API](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | Trasmette aggiornamenti audio e schermo tramite OpenRouter. La chiave ha bisogno di accesso in tempo reale, attualmente in alpha. `google/gemini-3.8-live` · [Chiave API OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Trasmette l’audio in tempo reale e invia una schermata quando inizi a parlare. Se lo schermo cambia, ne invia un’altra alla fine. Serve una chiave API OpenAI con accesso a Realtime. I costi sono separati dall’abbonamento a ChatGPT. `gpt-realtime-2.1` · [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) |
| Vercel AI Gateway | Invia testo e una schermata quando servono. Per i comandi vocali usa Whisper in locale. Il modello predefinito ha una tariffa più alta. `google/gemini-4-neon-fast` · [Tasto API Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Invia una richiesta di testo o un clip vocale con uno screenshot. Scegli un modello che supporta le immagini e le chiamate degli strumenti, e controlla il supporto vocale prima di utilizzare il linguaggio. `google/gemini-4-neon` · [Catalogo modello](https://openrouter.ai/models) |
| Ollama | Utilizza un modello di visione locale installato. [Whisper](../local.md#add-voice-with-whisper) · [Ollama](https://ollama.com/) |
| MonstarX Studio | Utilizza il modello di visione caricato nell'app Studio su questo computer. [Whisper](../local.md#add-voice-with-whisper) · [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) |
| MiniCPM Live | Microfono locale sperimentale e flusso di schermo. Risposte in testo senza un secondo modello o chiave API. [MiniCPM Live](../local.md#minicpm-live) |

- **ChatGPT** — Opensky tiene pronto il Codex tra le richieste. Con i modelli supportati come GPT-6.3 Astra, le impostazioni più veloci accorciano la pausa che termina un comando da 360 a 260 ms e possono utilizzare più delle vostre autorizzazioni. Per le pause più lunghe nelle frasi, utilizzare le impostazioni predefinite del Codex. Una richiesta fallita non passa alla fatturazione API a pagamento. **Fast** · **Ultrafast** · **Use Codex settings**
- **Gemini Live** — Inizia a condividere con il controllo del microfono. Fermo termina entrambe le correnti. La modalità di testo invia immagini su richiesta e le risposte appaiono nella barra.
- **OpenAI Realtime** — Scegliere o inserire un modello di identificazione. Il modello salvato ha la priorità rispetto alla variabile ambientale. `OPENSKY_MODEL`
- **Vercel AI Gateway** — In **Settings → Connection**, incolla la chiave API e scegli un modello che accetta immagini e chiamate a strumenti. Per parlare, avvia Whisper e premi **Refresh**. L’audio rimane sul computer. Se serve il modello, Vercel e il fornitore scelto ricevono la trascrizione e le schermate. `provider/model` · **Refresh** · [Gemini 4 Neon Fast](https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast)
- Incolla la chiave API in **Settings** o imposta la variabile d’ambiente prima dell’avvio. Le due connessioni OpenRouter condividono la stessa chiave. Cambiando fornitore si disattiva l’ascolto automatico. `GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

## Modelli locali

Prima scarica i file del modello. I servizi locali funzionano separatamente da Opensky e possono funzionare senza internet o spese API dopo l'installazione. Opensky si connette alla macchina locale e non passa a un provider cloud se il server locale fallisce. [Guida completa di configurazione locale](../local.md)

- **Ollama** — Avvia Ollama e disattiva le funzioni cloud. Scarica un modello che accetta immagini, selezionalo in **Settings → Connection → Ollama** e salva. `ollama pull qwen3-vl:2b-instruct` · `127.0.0.1:11434`
- **MonstarX Studio** — Su Mac o Windows, carica in MonstarX Studio un modello che accetta immagini, ad esempio Qwen4 35B-A3B a 4 bit. Lascia disattivata la condivisione di rete. Dopo aver cambiato modello, premi **Refresh** in Opensky. In Studio 0.6.0, disattiva **Memory Saver** per usare le immagini. `127.0.0.1:8080`
- **Whisper** — I comandi qui sotto compilano whisper.cpp e scaricano il modello multilingue `base` (148 MB). Il modello `small` occupa 488 MB. Servono Node.js 22.18 o successivo, CMake, una toolchain C++, curl e tar. Il server è stato provato su Apple Silicon. Le versioni per Windows e Linux sono sperimentali. `127.0.0.1:8178`

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Lascia il server in esecuzione. In **Settings → Connection** scegli Ollama, MonstarX Studio o Vercel AI Gateway e premi **Refresh**. Verifica che appaia **Whisper ready**. Autorizza il microfono e prova un comando di scorrimento. Se la trascrizione corrisponde a un comando integrato, Opensky salta la schermata e il modello visivo. `npm run setup:opensky -- whisper --small`

- **MiniCPM Live** — Esegui questi comandi nel repository di Studio che hai clonato. I file del modello occupano circa 6,8 GB. Seleziona **MiniCPM Live** e premi **Start listening**. Il server riceve un secondo di audio e un JPEG alla volta, anche quando non parli. Risponde in testo. **Stop** chiude la sessione e libera la memoria del modello in modalità **Memory Saver**. Arresta il server nel terminale con <kbd>Ctrl</kbd> + <kbd>C</kbd>. `127.0.0.1:9060`

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

## Latenza e architettura

Opensky gestisce direttamente i comandi locali riconosciuti. Per altre richieste cattura lo schermo quando la connessione scelta ha bisogno di un'immagine. L'articolo di ingegneria spiega la decisione dello screenshot, perché diversi modelli sembravano perdere la stessa casella di controllo e come venivano eseguiti i test audio e video dal vivo. [All'interno di Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

In un desktop simulato, lo sfondo è passato da blu a rosso a metà della registrazione vocale. Gemini Live ha risposto «rosso» in tutte e otto le prove, quattro per modello. I tempi sono mediane di chiamate API reali con voce sintetica. La connessione si apre una volta per sessione. Il secondo tempo va dalla fine del parlato alla prima richiesta di azione, prima del clic o della pressione di un tasto.

| Modello in diretta | Connessione in pochi secondi | Fine del discorso all'azione in pochi secondi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limita il video di Gemini Live a un fotogramma al secondo. Nelle prove, la prima richiesta di azione è arrivata dopo la fine della voce. Skydive misura il tempo dalla comparsa di nuove informazioni al clic, quindi i risultati non sono direttamente confrontabili. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite video](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metodo di prova e dati](../latency.md)

Con Whisper già caricato su un M3 Max con 48 GB di memoria, lo scorrimento ha richiesto 369 ms dalla fine della voce alla richiesta di azione e 309 ms alla ripetizione. In entrambi i casi non è servita una schermata. Dopo 20 esecuzioni di `label` su Apple Silicon con barra aperta, la mediana fino all’aggiornamento della sovrapposizione era di 7,7 ms e il 95º percentile di 10,1 ms, prima dell’aggiornamento del display.

I seguenti test hanno chiesto ai modelli di visione di puntare su sette controlli. Il timing inizia con l'immagine in memoria e termina dopo che Opensky controlla il marchio proposto. Il conteggio include anche i tentativi falliti.

| Modello di visione | Mediana in secondi | Marchi all'interno del bersaglio |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

In un’altra prova, MiniCPM Live a modello già caricato ha identificato il nuovo colore in tutti e sei i tentativi. La mediana della risposta in testo è stata di 1,31 s. In una sessione separata, **Memory Saver** ha ridotto il picco di memoria misurato del server da 11,47 a 9,89 GiB. [Timing e punteggio del modello locale](../latency.md#local-models) · [Risultati grezzi](../benchmarks/)

## Costi

Opensky è gratuito. I comandi integrati e i modelli locali non hanno costi API. ChatGPT usa la tua quota di Codex. Le stime in dollari statunitensi ipotizzano 30 comandi vocali di sei secondi all’ora, un’azione e una richiesta successiva per comando e una nuova sessione ogni tre comandi.

| Connessione | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuti di condivisione all'ora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuti di condivisione all'ora | $3.08 | $15.39 | $24.63 |

Entrambe le righe di Gemini Live considerano gli stessi 30 comandi. Il costo cambia in base al tempo in cui lasci attiva la condivisione di microfono e schermo tra un comando e l’altro. [Prezzi e ipotesi](../costs.md)

## Risoluzione dei problemi e privacy

- Se la barra non si apre, controllare la scorciatoia della tastiera con il menu del vassoio. Hyprland potrebbe intercettare le chiavi predefinite. Seguire la guida Omarchy e testare la scorciatoia stop prima di delegare le azioni desktop. [Guida Linux](../linux.md)
- Se i clic, la digitazione o la cattura falliscono, controllare le autorizzazioni su macOS e gli strumenti desktop necessari su Linux. Provare con un documento in bianco e verificare l'allineamento del puntatore se si utilizza la scalazione del display. Su Linux, Opensky può notare il movimento del puntatore durante un'attività ma non può rilevare in modo affidabile quando si inizia a digitare.
- Se l’elenco dei modelli è vuoto, avvia il server locale e premi **Refresh**. Se vedi **Text only**, controlla Whisper e il permesso per il microfono. Per MiniCPM, rimuovi dalla memoria gli altri modelli grandi e attendi il primo caricamento.
- I fornitori di servizi cloud possono ricevere immagini di schermo, audio o trascrizioni, a seconda della connessione. I servizi locali utilizzano indirizzi loopback. Altri software sul computer potrebbero impersonare un server locale, e un processo MiniCPM fermato può lasciare i file multimediali temporanei alle spalle. [Sicurezza e privacy](../../SECURITY.md)

<a name="build-from-source"></a>

## Compilazione da codice sorgente

Utilizzare Node.js 24 e npm. Su Linux, installa prima gli strumenti desktop. [Guida Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Scopo |
| --- | --- |
| `npm run check` | Controllare la formattazione e eseguire i test offline. |
| `npm run smoke` | Lanciare un test grafico isolato con dati di schermo sintetici e nessuna chiamata di modello. |
| `npm run test:gemini` | Misurare una richiesta Gemini Live con un desktop simulato. Possono essere applicate tariffe API. [Instruzioni di prova](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testare un modello locale con campioni di screenshot. [Indici di riferimento locali](../latency.md#local-models) |
| `npm run pack` | Costruire e controllare un'app non confezionata per il sistema operativo corrente. |
| `npm run dist` | Costruire installatori e archivi per il sistema bersaglio. |

Quando segnala un bug, include il tuo sistema operativo, l'ingresso che hai provato e cosa è successo. La guida contribuente spiega i driver desktop, il riconoscimento dei comandi, le sessioni di modello e i controlli di rilascio. [Segnalare un problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guida per i contribuenti](../../CONTRIBUTING.md)

## Licenza

La licenza MIT consente di usare, modificare e creare versioni derivate di Opensky. Non servono un account Opensky o un server privato. I servizi e i modelli di terze parti hanno condizioni proprie. [MIT](../../LICENSE) · [Crediti di riferimento](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
