[← Sprachen](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Deutsch

Mit Opensky steuerst du deinen Desktop per Sprache oder Text. Die experimentelle Open-Source-Alternative ist von [OpenAI Skydive](https://openai.com/index/meet-skydive/) inspiriert.

Bitte Opensky, dir im Videoanruf die Schaltfläche zum Stummschalten zu zeigen oder das Bild mit den Ringen herunterzuladen. Unter macOS, Windows und Linux kann die App Programme öffnen, klicken, tippen und zwischen Fenstern wechseln. Das Projekt entstand aus der Frage, wie nah öffentliche APIs an die Geschwindigkeit der Skydive-Demo herankommen. Die App, Tests und Installationspakete wurden mit [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex erstellt. Welches Modell deine Anfragen verarbeitet, entscheidest du selbst.

[Download](#install) · [Erste Schritte](#start) · [Lokale Befehle](#commands) · [Anbieter und Modelle](#models) · [Offline arbeiten](#local) · [Wie schnell reagiert Opensky?](#latency) · [Kosten](#cost) · [Aus dem Quellcode starten](#build-from-source)

<a id="install"></a>

## Download

macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| System | Download | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Ziehe Opensky auf dem Mac aus der DMG-Datei nach **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Starte unter Windows `Setup.exe`. Beim ZIP zuerst den ganzen Ordner entpacken und dann `Opensky.exe` öffnen. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** · `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage` · **tar.gz** · Unter Linux installierst du die Werkzeuge, entpackst das Archiv und startest `./opensky`. |

Wir haben die Downloads für Mac und Windows signiert. Apple hat die Mac-App und das Festplattenimage notarisiert. Für X11 brauchst du `xdotool`. Hyprland wird experimentell unterstützt und setzt einen einzigen aktiven Monitor voraus. [Omarchy / Hyprland](../linux.md)

Unter Windows, auf dem Mac und im Linux-AppImage findest du **Check for Updates** im Infobereich oder in **Settings → Preferences**. Auf Wunsch prüft Opensky GitHub täglich. Das tar.gz-Archiv aktualisierst du selbst.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Wähle auf dem Mac **Settings → Permissions → Microphone → Allow**. Falls du den Zugriff abgelehnt hast, aktiviere Opensky in **Privacy & Security → Microphone**. Beende und öffne die App erneut.

## Einkaufen per Sprache

In der Demo findet Opensky eine rosa Instax Mini 13 bei JB Hi-Fi, öffnet eine Rezension und legt die Kamera auf Nachfrage in den Warenkorb. Die Aufnahme entstand unter Linux mit ChatGPT und GPT-6.3 Astra im Modus Fast. Der Durchlauf dauerte 73 Sekunden. Im 33-Sekunden-Clip wurden Pausen herausgeschnitten und eine synthetische Sprecherstimme sowie Musik ergänzt.

[![Mit Untertiteln ansehen](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Mit Untertiteln ansehen · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="start"></a>

## Erste Schritte

Wähle zum Testen ohne Konto **Skip for now**, tippe `label Hallo` ein und drücke <kbd>Enter</kbd>. Der Gruß erscheint kurz.

1. **Settings → Connection**. Mit einem Schlüssel für Google AI Studio schlägt Opensky Gemini 4 Live vor. Auch eine bestehende ChatGPT-Anmeldung über Codex wird erkannt. Für Sprache achte auf **Voice** oder **Live audio + video**.
2. **Continue → Check all permissions**. Prüfe unter **Permissions** die Einträge **Desktop control** (auf dem Mac **Accessibility**) und **Screen capture**. **Microphone** brauchst du nur zur Sprachsteuerung. Cloud-Dienste können Bildschirminhalte und Ton empfangen. Starte die App auf dem Mac neu, wenn du dazu aufgefordert wirst. Windows sperrt den Zugriff auf Fenster mit Administratorrechten. Unter Linux prüft Opensky die installierten Werkzeuge.
3. **Start listening** / **Use text only**. Wähle Sprache oder Text. Bei Textmodellen klicke auf **Save changes**. Anbieter und Modell stehen unter dem Eingabefeld.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show Opensky** · **Preferences**. Öffne die Leiste per Tastenkürzel oder über das Symbol im Infobereich. Sie weicht während der Aktion aus. Dein Kürzel steht in den Einstellungen.

> [!IMPORTANT]
> **Stop** beendet die Sitzung. Wenn globale Tastenkürzel funktionieren, drücke innerhalb einer Sekunde zweimal <kbd>Esc</kbd>, um auch die Leiste auszublenden.
>
> Gemini Live und MiniCPM Live erhalten Ton und Hauptbildschirm auch in Sprechpausen. MiniCPM verarbeitet beides lokal. Bei **Listen automatically on launch** beginnt die Freigabe beim Start. Schließe vorher private Fenster. [SECURITY.md](../../SECURITY.md)

### Opensky auf Deutsch nutzen

Wähle unter **Settings → Connection → Language** Deutsch und probiere `Scroll nach unten`. Die Spracherkennung hängt vom Modell ab. Mit **Automatic** kannst du zwischen Sprachen wechseln. Für Offline-Spracherkennung brauchst du die mehrsprachige Version von Whisper. [Whisper](../benchmarks/whisper.md)

`Scrolle nach unten` · `Scrolle nach oben` · `Öffne den Taschenrechner` · `Öffne den Browser`

| Befehl | Spracheingabe |
| --- | --- |
| ![Befehl](../screenshots/command.png) | ![Spracheingabe](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Lokale Befehle

Beende laufende Freigaben mit **Stop**. Gib jeweils einen Befehl ein. Erkannte Befehle laufen lokal. Andere Anfragen können an den gewählten Anbieter gehen.

| Befehl | Ergebnis |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Öffnet Rechner, Dateimanager oder Browser. |
| `scroll down` · `scroll up 400` | Scrollt unter dem Mauszeiger. |
| `click` · `type Hello` | Klickt an der Mausposition oder schreibt „Hello“ ins aktive Fenster. |
| `press primary+a` | Markiert alles mit ⌘A oder Strg+A. |
| `label Look here` | Blendet kurz einen Hinweis ein. |
| `screenshot` | Ersetzt den Inhalt der Zwischenablage durch einen Screenshot. |
| `record 3` | Speichert ein stummes WebM in Videos oder Filme. Möglich sind 1 bis 15 Sekunden. |

Du kannst auch diese englischen Kurzbefehle nutzen. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="models"></a>

## Anbieter und Modelle

| **Settings → Connection** | Zugang und Modell | Funktionsweise |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Sendet nach der Sprechpause einen Audioclip und einen Screenshot. Nutzt das Kontingent deines ChatGPT-Abos. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Überträgt Ton und Bild. Im Textmodus nur Bilder bei Bedarf. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Benötigt Echtzeitzugriff (Alpha). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Audio und Screenshots beim Sprechen. Separate Abrechnung neben ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper verarbeitet Audio lokal. Nur bei Modellanfragen werden Transkript und Screenshot gesendet. Das Standardmodell ist teurer. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Wähle ein Modell mit Bild- und Werkzeugunterstützung. Für Ton achte auf **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Lokales Bildmodell, optional mit Whisper. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Verwendet das in Studio geladene Bildmodell. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Lokaler Ton und ein Bild pro Sekunde. Antwortet nur in Textform. |

**ChatGPT**. Bei GPT-6.3 Astra verkürzen **Fast** und **Ultrafast** die Wartezeit am Satzende von 360 auf 260 ms. Das kann mehr Kontingent kosten. Wenn du beim Sprechen Pausen machst, wähle **Use Codex settings**.

Trage den Schlüssel in **Settings** ein oder setze vor dem Start eine Umgebungsvariable. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Offline arbeiten

**Ollama**. Schalte die Cloud-Funktionen aus, starte Ollama und lade das Modell herunter. Wähle es dann in **Settings → Connection** aus.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Lade auf Mac oder Windows ein Bildmodell, schalte die Netzwerkfreigabe aus und klicke in Opensky auf **Refresh**. In Studio 0.6.0 musst du **Memory Saver** für Bilder ausschalten. Im aktuellen Quellcode unterstützt das 10-GB-Profil Bilder mit passenden Qwen4-Gewichten. 5 GB reichen nur für Text.

**Whisper**. Für das mehrsprachige Modell `base` (148 MB) brauchst du Node.js 24, CMake, C++-Werkzeuge, curl und tar. Ich habe die Studio-Skripte auf Apple Silicon getestet. Unter Windows und Linux sind sie experimentell.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Lass den Server laufen. Klicke auf **Refresh** und prüfe, ob **Whisper ready** erscheint. Erkennt Opensky einen lokalen Befehl, geht kein Screenshot ans Modell. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Starte MiniCPM-o 4.5 im Studio-Ordner ohne Whisper oder ein zweites Modell. Es beantwortet Fragen zum Bildschirm. Zum Klicken und Tippen per Sprache nutze ein Bildmodell mit Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Wie schnell reagiert Opensky?

Während einer synthetischen Sprachaufnahme wechselte ich den Hintergrund von Blau zu Rot. Alle acht echten API-Aufrufe erkannten Rot, vier pro Modell. Die zweite Zeit misst den Median vom Ende der Aufnahme bis zur ersten angeforderten Aktion, vor dem Klick.

| Gemini Live | Verbindung | Sprachende → Aktion |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Ich habe keine öffentliche OpenAI-API für die komplette Sitzung gefunden. Gemini Live empfängt auch während der Aktionen Ton und bis zu ein Bild pro Sekunde. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Mit geladenem Whisper dauerte „Scroll down“ auf meinem M3 Max mit 48 GB ab Sprachende 369 und beim zweiten Mal 309 ms, ohne Screenshot. Bei sieben Bedienelementen maß ich die Zeit vom Bild im Speicher bis zur geprüften Markierung, einschließlich Fehlversuchen.

| Modell | Median | Treffer |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Alle sechs Farbwechsel erkannt. Die Textantwort brauchte im Median 1,31 s. In einer anderen Sitzung senkte Memory Saver den Spitzenverbrauch von 11,47 auf 9,89 GiB.

[Architektur](https://saadkamal.github.io/opensky/inside-opensky/) · [Messmethode](../latency.md) · [Rohdaten](../benchmarks/)

<a id="cost"></a>

## Kosten

Opensky ist kostenlos. Lokale Befehle und Modelle verursachen keine API-Kosten. Ich rechne mit 30 Sprachbefehlen zu je sechs Sekunden pro Stunde, einer Aktion und einer Rückfrage pro Befehl und einer neuen Sitzung nach jeweils drei Befehlen.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Bei Gemini Live unterscheidet sich nur die Dauer der Bildschirm- und Mikrofonfreigabe. [Preise und Annahmen](../costs.md)

## Fehler beheben

- Fehlt die Leiste, nutze **Show Opensky** und prüfe das Kürzel. Unter Hyprland richte auch `opensky --stop` ein.
- Wenn Klicks fehlschlagen, teste ein normales Fenster und prüfe **Permissions**. Starte die Mac-App nach der Freigabe neu.
- Bei leerer Liste Server starten, Bildmodell laden und **Refresh** anklicken.
- Bei reiner Texteingabe prüfe Modell und **Microphone**. Für Deutsch brauchst du bei Whisper `base` statt `base.en`.

<a id="build-from-source"></a>

## Aus dem Quellcode starten

Nutze Node.js 24 und npm. Installiere unter Linux zuerst die Desktop-Werkzeuge.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Befehl | Ergebnis |
| --- | --- |
| `npm run check` | Prüft die Formatierung und führt Offline-Tests aus. |
| `npm run smoke` | Testet die Oberfläche mit synthetischen Daten. |
| `npm run test:gemini` | Misst die API-Latenz. Dabei können Kosten entstehen. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testet das Modell mit Beispielbildern. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Erstellen den entpackten Programmordner oder die Pakete zur Verteilung. |

## Mitmachen und Lizenz

Nenne bei Fehlern Betriebssystem, Befehl und Ergebnis. Entferne Schlüssel und persönliche Daten. [Fehler melden](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

Die MIT-Lizenz erlaubt dir, Opensky zu nutzen, anzupassen und als eigene Version weiterzugeben. Du brauchst kein Opensky-Konto. Für externe Dienste und Modelle gelten eigene Bedingungen. [MIT](../../LICENSE) · [Bildnachweise](../../demo/README.md#credits)
