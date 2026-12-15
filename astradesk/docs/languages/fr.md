[← Langues](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Français

Pilotez votre ordinateur à la voix ou au clavier. Opensky est une alternative expérimentale open source inspirée d’[OpenAI Skydive](https://openai.com/index/meet-skydive/).

Demandez à Opensky de vous montrer le bouton de coupure du micro lors d’un appel vidéo ou de télécharger l’image avec les anneaux. Sous macOS, Windows et Linux, il peut ouvrir des applications, cliquer, saisir du texte et passer d’une fenêtre à l’autre. Le projet a commencé par une expérience pour voir si des API publiques pouvaient approcher la vitesse de la démonstration de Skydive. L’application, les tests et les paquets ont été réalisés avec [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dans Codex. Vous choisissez le modèle qui traite vos demandes.

[Téléchargement](#install) · [Premiers pas](#start) · [Commandes locales](#commands) · [Connexions et modèles](#models) · [Utilisation hors ligne](#local) · [Temps de réponse](#latency) · [Coûts](#cost) · [Lancer depuis les sources](#build-from-source)

<a id="install"></a>

## Téléchargement

macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Système | Téléchargement | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Sur Mac, glissez Opensky du DMG vers **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Sous Windows, lancez `Setup.exe`. Si vous choisissez le ZIP, extrayez tout le dossier avant d’ouvrir `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** · `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage` · **tar.gz** · Sous Linux, installez les outils, décompressez l’archive et lancez `./opensky`. |

Nous avons signé les fichiers pour Mac et Windows. Apple a notarié l’application Mac et l’image disque. Sous X11, installez `xdotool`. La prise en charge expérimentale de Hyprland exige un seul écran actif. [Omarchy / Hyprland](../linux.md)

Sous Windows, sur Mac et avec l’AppImage Linux, choisissez **Check for Updates** dans la zone de notification ou dans **Settings → Preferences**. La vérification quotidienne sur GitHub est facultative. Mettez à jour le fichier tar.gz manuellement.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Sur Mac, ouvrez **Settings → Permissions → Microphone** et cliquez sur **Allow**. Si vous avez refusé l’accès, activez Opensky dans **Privacy & Security → Microphone**, quittez l’application et relancez-la.

## Faire ses achats à la voix

Dans la démonstration, Opensky trouve un Instax Mini 13 rose chez JB Hi-Fi, ouvre un avis et ajoute l’appareil photo au panier sur demande. La vidéo a été enregistrée sous Linux avec ChatGPT et GPT-6.3 Astra en mode Fast. L’exécution a duré 73 secondes. Le montage de 33 secondes coupe les pauses et ajoute une voix de synthèse et de la musique.

[![Regarder avec les sous-titres](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Regarder avec les sous-titres · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="start"></a>

## Premiers pas

Sans compte, choisissez **Skip for now**, tapez `label Bonjour` et appuyez sur <kbd>Enter</kbd>. Le message s’affiche.

1. **Settings → Connection**. Avec une clé Google AI Studio, Opensky propose Gemini 4 Live. Il reconnaît aussi votre session ChatGPT dans Codex. Pour parler, cherchez **Voice** ou **Live audio + video**.
2. **Continue → Check all permissions**. Dans **Permissions**, vérifiez **Desktop control** (**Accessibility** sur Mac) et **Screen capture**. **Microphone** est facultatif. Les services cloud peuvent recevoir des captures d’écran et du son. Sur Mac, relancez l’application si nécessaire. Sous Windows, les fenêtres lancées en tant qu’administrateur sont inaccessibles. Sous Linux, Opensky vérifie les outils installés.
3. **Start listening** / **Use text only**. Choisissez la voix ou le texte. Pour un modèle texte, cliquez sur **Save changes**. Le fournisseur et le modèle s’affichent sous le champ de saisie.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show Opensky** · **Preferences**. Utilisez le raccourci ou l’icône de la zone de notification. La barre s’écarte pendant l’action. Vérifiez le raccourci dans les préférences.

> [!IMPORTANT]
> **Stop** termine la session. Avec les raccourcis globaux, deux pressions sur <kbd>Esc</kbd> en une seconde masquent aussi la barre.
>
> Gemini Live et MiniCPM Live reçoivent le son et l’écran principal même pendant les silences. MiniCPM les traite sur place. Avec **Listen automatically on launch**, le partage commence au lancement. Fermez vos fenêtres privées. [SECURITY.md](../../SECURITY.md)

### Utiliser Opensky en français

Dans **Settings → Connection → Language**, choisissez le français et essayez `Fais défiler vers le bas`. La reconnaissance vocale dépend du modèle. Laissez **Automatic** pour alterner entre plusieurs langues. Hors ligne, installez la version multilingue de Whisper. [Whisper](../benchmarks/whisper.md)

`Défile vers le bas` · `Défile vers le haut` · `Ouvre la calculatrice` · `Ouvre le navigateur`

| Commande | À la voix |
| --- | --- |
| ![Commande](../screenshots/command.png) | ![À la voix](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Commandes locales

Cliquez sur **Stop** pour terminer le partage en direct. Saisissez une commande à la fois. Une demande non reconnue peut être transmise au fournisseur choisi.

| Commande | Résultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ouvre la calculatrice, le gestionnaire de fichiers ou le navigateur. |
| `scroll down` · `scroll up 400` | Fait défiler le contenu sous le pointeur. |
| `click` · `type Hello` | Clique à l’emplacement du pointeur ou écrit « Hello » dans la fenêtre active. |
| `press primary+a` | Sélectionne tout avec ⌘A ou Ctrl+A. |
| `label Look here` | Affiche une étiquette quelques secondes. |
| `screenshot` | Remplace le contenu du presse-papiers par une capture d’écran. |
| `record 3` | Enregistre une vidéo WebM sans son dans Vidéos ou Films, de 1 à 15 secondes. |

Essayez aussi ces commandes en anglais. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="models"></a>

## Connexions et modèles

| **Settings → Connection** | Accès et modèle | Fonctionnement |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | À la pause, envoie le court extrait audio et une capture. Utilise le quota de votre forfait ChatGPT. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Transmet le son et l’image. En mode texte, les images sont envoyées à la demande. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Nécessite l’accès temps réel (alpha). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Audio en continu et captures pendant la parole. Facturation distincte de ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | Whisper traite l’audio localement. Si le modèle est sollicité, il reçoit la transcription et la capture. Le modèle par défaut coûte plus cher. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Choisissez un modèle acceptant images et outils. Cherchez **Voice** pour le son. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Modèle visuel local, Whisper en option. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Utilise le modèle visuel chargé dans Studio. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Audio local et une image par seconde. Réponses écrites uniquement. |

**ChatGPT**. Avec GPT-6.3 Astra, **Fast** et **Ultrafast** réduisent la pause de fin de phrase de 360 à 260 ms et peuvent consommer plus de quota. Si vous faites des pauses, essayez **Use Codex settings**.

Saisissez la clé dans **Settings** ou définissez une variable d’environnement avant le lancement. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Utilisation hors ligne

**Ollama**. Désactivez les fonctions cloud, lancez Ollama et téléchargez le modèle. Sélectionnez-le ensuite dans **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. Sur Mac ou Windows, chargez un modèle visuel, désactivez le partage réseau puis cliquez sur **Refresh** dans Opensky. Avec Studio 0.6.0, désactivez **Memory Saver** pour les images. Les sources récentes proposent un profil de 10 Go compatible avec certaines versions de Qwen4. Le profil de 5 Go est réservé au texte.

**Whisper**. Pour le modèle multilingue `base` (148 Mo), prévoyez Node.js 24, CMake, les outils C++, curl et tar. J’ai testé ces scripts de Studio sur Apple Silicon. Sous Windows et Linux ils restent expérimentaux.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Laissez le serveur actif. Cliquez sur **Refresh** et vérifiez que **Whisper ready** apparaît. Une commande locale reconnue s’exécute sans envoyer l’écran au modèle. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Depuis le dossier Studio, lancez MiniCPM-o 4.5 sans Whisper ni autre modèle. Il répond aux questions sur l’écran. Pour cliquer ou écrire à la voix, choisissez un modèle visuel avec Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## Temps de réponse

Pendant une demande en voix de synthèse, j’ai changé le fond bleu en rouge. Les huit appels réels aux API, quatre par modèle, ont identifié le rouge. Le second délai médian va de la fin de la voix à la demande d’action, avant le clic.

| Gemini Live | Connexion | Fin de la voix → action |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Je n’ai pas trouvé d’API publique d’OpenAI reproduisant la session complète. Gemini Live accepte le son et les images pendant les actions, à raison d’une image par seconde au maximum. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Sur mon M3 Max de 48 Go avec Whisper déjà chargé, « Scroll down » a pris 369 puis 309 ms après la fin de la voix, sans capture. Pour sept commandes à repérer, j’ai mesuré le délai entre l’image en mémoire et la validation du point, erreurs comprises.

| Modèle | Médiane | Points corrects |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Le modèle a identifié le changement de couleur six fois sur six. La réponse écrite a pris 1,31 s en médiane. Dans une autre session, Memory Saver a réduit le pic de 11,47 à 9,89 Gio.

[Architecture](https://saadkamal.github.io/opensky/inside-opensky/) · [Méthode](../latency.md) · [Données](../benchmarks/)

<a id="cost"></a>

## Coûts

L’application est gratuite. Les commandes et modèles locaux ne consomment pas de crédits API. J’ai compté 30 demandes de six secondes par heure, une action et un suivi par demande, puis une nouvelle session toutes les trois demandes.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Les deux lignes Gemini Live diffèrent uniquement par la durée du partage du son et de l’écran. [Tarifs et hypothèses](../costs.md)

## Dépannage

- Si la barre reste invisible, utilisez **Show Opensky** et vérifiez le raccourci. Sous Hyprland, configurez aussi `opensky --stop`.
- Si les clics échouent, essayez une fenêtre ordinaire et vérifiez **Permissions**. Sur Mac, relancez l’application après autorisation.
- Si la liste est vide, démarrez le serveur, chargez un modèle visuel et cliquez sur **Refresh**.
- Si seul le texte fonctionne, vérifiez le modèle et **Microphone**. Pour le français, choisissez `base` plutôt que `base.en` dans Whisper.

<a id="build-from-source"></a>

## Lancer depuis les sources

Utilisez Node.js 24 et npm. Sous Linux, installez d’abord les outils du bureau.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Commande | Résultat |
| --- | --- |
| `npm run check` | Vérifie le formatage et lance les tests hors ligne. |
| `npm run smoke` | Teste l’interface avec des données simulées. |
| `npm run test:gemini` | Mesure la latence de l’API. Des frais peuvent s’appliquer. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Teste le modèle sur des captures d’exemple. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Créent l’application décompressée ou les fichiers à distribuer. |

## Contributions et licence

Pour signaler un problème, indiquez le système, la commande et le résultat. Retirez vos clés et données personnelles. [Signaler un problème](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

La licence MIT permet d’utiliser, de modifier et de diffuser votre version d’Opensky. Aucun compte Opensky n’est requis. Les services et modèles tiers ont leurs propres conditions. [MIT](../../LICENSE) · [Crédits](../../demo/README.md#credits)
