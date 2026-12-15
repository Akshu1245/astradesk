[← Idiomas](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Español

Controla el escritorio por voz o por escrito. Opensky es una alternativa experimental de código abierto inspirada en [OpenAI Skydive](https://openai.com/index/meet-skydive/).

Pídele a Opensky que te señale el botón para silenciarte en una videollamada o que descargue la imagen con los anillos. Puede abrir aplicaciones, hacer clic, escribir y trabajar en varias ventanas de macOS, Windows y Linux. El proyecto nació para comprobar cuánto podían acercarse las API públicas a la velocidad de la demostración de Skydive. La aplicación, las pruebas y los paquetes se crearon con [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) en Codex. Tú eliges el modelo que procesa tus peticiones.

[Descargar](#install) · [Primeros pasos](#start) · [Comandos locales](#commands) · [Conexiones y modelos](#models) · [Cómo trabajar sin conexión](#local) · [¿Cuánto tarda en responder?](#latency) · [Costes](#cost) · [Ejecutar desde el código fuente](#build-from-source)

<a id="install"></a>

## Descargar

macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistema | Descargar | Instalación |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | En Mac, arrastra Opensky del DMG a **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | En Windows, ejecuta `Setup.exe`. Si usas el ZIP, extrae la carpeta completa antes de abrir `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | **AppImage** · `chmod +x AstraDesk-0.6.2-linux-x64.AppImage` → `./AstraDesk-0.6.2-linux-x64.AppImage` · **tar.gz** · En Linux, instala las herramientas, descomprime el archivo y ejecuta `./opensky`. |

Hemos firmado las descargas para Mac y Windows. Apple ha notarizado la aplicación para Mac y la imagen de disco. Para X11 instala `xdotool`. El soporte experimental de Hyprland requiere una sola pantalla activa. [Omarchy / Hyprland](../linux.md)

En Windows, Mac y la AppImage de Linux, elige **Check for Updates** en la bandeja o en **Settings → Preferences**. Puedes activar las comprobaciones diarias en GitHub. El archivo tar.gz se actualiza a mano.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

En Mac abre **Settings → Permissions → Microphone** y pulsa **Allow**. Si ya denegaste el permiso, activa Opensky en **Privacy & Security → Microphone**, sal de la aplicación y vuelve a abrirla.

## De compras por voz

En la demostración, Opensky encuentra una Instax Mini 13 rosa en JB Hi-Fi, abre una reseña y añade la cámara al carrito cuando se lo piden. La grabación se hizo en Linux con ChatGPT y GPT-6.3 Astra en modo Fast. La ejecución duró 73 segundos. En el vídeo de 33 segundos se recortaron las pausas y se añadieron una voz generada y música.

[![Ver con subtítulos](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Ver con subtítulos · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="start"></a>

## Primeros pasos

Sin cuenta, elige **Skip for now**, escribe `label Hola` y pulsa <kbd>Enter</kbd>. Verás el saludo.

1. **Settings → Connection**. Con una clave de Google AI Studio, Opensky propone Gemini 4 Live. También detecta una sesión de ChatGPT en Codex. Para hablar, busca **Voice** o **Live audio + video**.
2. **Continue → Check all permissions**. En **Permissions**, revisa **Desktop control** (**Accessibility** en Mac) y **Screen capture**. **Microphone** es opcional. Los servicios en la nube pueden recibir capturas de pantalla y audio. Reinicia la aplicación en Mac si se te pide. Windows impide controlar ventanas con privilegios de administrador. Linux comprueba las herramientas instaladas.
3. **Start listening** / **Use text only**. Elige voz o texto. Para modelos de texto pulsa **Save changes**. El proveedor y el modelo aparecen debajo del campo de entrada.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Show Opensky** · **Preferences**. Abre la barra con el atajo o desde la bandeja del sistema. La barra se aparta durante la tarea. Puedes cambiar el atajo en las preferencias.

> [!IMPORTANT]
> **Stop** termina la sesión. Con atajos globales, dos pulsaciones de <kbd>Esc</kbd> en un segundo también ocultan la barra.
>
> Gemini Live y MiniCPM Live reciben el audio y la pantalla principal incluso durante los silencios. MiniCPM procesa los datos en tu equipo. Con **Listen automatically on launch** se empieza a compartir al abrir la aplicación. Cierra las ventanas privadas. [SECURITY.md](../../SECURITY.md)

### Usar Opensky en español

En **Settings → Connection → Language**, elige español y prueba `Desplázate hacia abajo`. El reconocimiento de voz depende del modelo. Usa **Automatic** para cambiar de idioma. Para hablar sin conexión, instala la versión multilingüe de Whisper. [Whisper](../benchmarks/whisper.md)

`Desplázate hacia abajo` · `Desplázate hacia arriba` · `Abre la calculadora` · `Abre el navegador`

| Comando | Por voz |
| --- | --- |
| ![Comando](../screenshots/command.png) | ![Por voz](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Language](../screenshots/languages.png) · [Preferences](../screenshots/preferences.png) · [Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png)

<a id="commands"></a>

## Comandos locales

Pulsa **Stop** para cerrar cualquier sesión en directo. Escribe un comando a la vez para evitar una consulta al modelo. Si no coincide, el proveedor configurado puede recibir la solicitud.

| Comando | Resultado |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abre la calculadora, el gestor de archivos o el navegador. |
| `scroll down` · `scroll up 400` | Desplaza el contenido bajo el puntero. |
| `click` · `type Hello` | Hace clic donde está el puntero o escribe «Hello» en la ventana activa. |
| `press primary+a` | Selecciona todo con ⌘A o Ctrl+A. |
| `label Look here` | Muestra una etiqueta unos segundos. |
| `screenshot` | Reemplaza el contenido del portapapeles con una captura. |
| `record 3` | Guarda un WebM sin audio en Vídeos o Películas. Admite de 1 a 15 segundos. |

Prueba estos atajos en inglés. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="models"></a>

## Conexiones y modelos

| **Settings → Connection** | Acceso y modelo | Funcionamiento |
| --- | --- | --- |
| ChatGPT · Codex | [Codex CLI](https://developers.openai.com/codex/cli/) · `codex login` | Tras una pausa, envía la grabación y una captura. Usa la cuota de tu plan de ChatGPT. |
| Gemini Live · Google AI Studio | [Google AI Studio](https://aistudio.google.com/apikey) · `gemini-4-live` | Transmite audio e imágenes. En modo texto solo envía imágenes cuando hacen falta. |
| Gemini Live · OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-3.8-live` | Requiere acceso en tiempo real (alfa). |
| OpenAI API · Realtime | [OpenAI](https://platform.openai.com/api-keys) · `gpt-realtime-2.1` | Audio en directo y capturas al hablar. Se factura aparte de ChatGPT. |
| Vercel AI Gateway | [Vercel](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) · `google/gemini-4-neon-fast` | El audio se procesa con Whisper. Si hace falta el modelo, salen la transcripción y la captura. La tarifa del modelo predeterminado es más alta. |
| OpenRouter API | [OpenRouter](https://openrouter.ai/settings/keys) · `google/gemini-4-neon` | Elige un modelo compatible con imágenes y herramientas. Para audio busca **Voice**. |
| [Ollama](https://ollama.com/download) | `127.0.0.1:11434` | Modelo visual local y Whisper opcional. |
| [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) | `127.0.0.1:8080` | Usa el modelo visual cargado en Studio. |
| [MiniCPM Live](../local.md#minicpm-live) | `127.0.0.1:9060` | Audio local y una imagen por segundo. Solo responde por escrito. |

**ChatGPT**. En GPT-6.3 Astra, **Fast** y **Ultrafast** acortan la pausa final de 360 a 260 ms y pueden consumir más cuota. Si haces pausas al hablar, prueba **Use Codex settings**.

Guarda la clave en **Settings** o usa una variable de entorno antes de iniciar la aplicación. `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `OPENAI_API_KEY`.

<a id="local"></a>

## Cómo trabajar sin conexión

**Ollama**. Desactiva las funciones en la nube, inicia Ollama y descarga el modelo. Elígelo después en **Settings → Connection**.

```sh
ollama pull qwen3-vl:2b-instruct
```

**MonstarX Studio**. En Mac o Windows, carga un modelo visual, desactiva el uso compartido en red y pulsa **Refresh** en Opensky. En Studio 0.6.0 desactiva **Memory Saver** para imágenes. El perfil de 10 GB del código actual permite usar imágenes con pesos compatibles de Qwen4. El de 5 GB solo admite texto.

**Whisper**. Para usar el modelo multilingüe `base` (148 MB) necesitas Node.js 24, CMake, herramientas de C++, curl y tar. Probé los asistentes de Studio en Apple Silicon. En Windows y Linux son experimentales.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Deja el servidor en marcha. Pulsa **Refresh** y busca **Whisper ready**. Si se reconoce un comando local, se ejecuta sin enviar la pantalla al modelo. [Whisper](../local.md#add-voice-with-whisper)

**MiniCPM Live**. Desde la carpeta de Studio puedes ejecutar MiniCPM-o 4.5 sin Whisper ni otro modelo. Responde preguntas sobre la pantalla. Para hacer clic o escribir por voz usa un modelo visual con Whisper.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [MiniCPM Live](../local.md#minicpm-live)

<a id="latency"></a>

## ¿Cuánto tarda en responder?

Cambié el fondo de azul a rojo a mitad de una petición de voz sintética. En los ocho intentos con las API reales, cuatro por modelo, Gemini vio el rojo. La segunda medida es la mediana desde el fin del audio hasta la primera solicitud de acción, antes del clic.

| Gemini Live | Conexión | Fin de voz → acción |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · No encontré una API pública de OpenAI que reproduzca la sesión completa. Gemini Live permite seguir enviando audio e imágenes durante la acción, con un máximo de un fotograma por segundo. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

En un M3 Max de 48 GB, con Whisper ya cargado, «Scroll down» tardó 369 ms y al repetirlo 309 ms desde el final de la voz, sin captura. Después pedí señalar siete controles. Medí desde la imagen en memoria hasta la validación de la marca e incluí los fallos.

| Modelo | Mediana | Aciertos |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Detectó el cambio de color en seis de seis pruebas, con una mediana de 1.31 s hasta el texto. En otra sesión, Memory Saver bajó el pico de memoria de 11.47 a 9.89 GiB.

[Arquitectura](https://saadkamal.github.io/opensky/inside-opensky/) · [Método](../latency.md) · [Datos](../benchmarks/)

<a id="cost"></a>

## Costes

La aplicación es gratuita. Los comandos y modelos locales no consumen créditos API. Para las API de pago calculé 30 órdenes de seis segundos por hora, una acción y un seguimiento por orden, y una sesión nueva cada tres órdenes.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

En las dos filas de Gemini Live solo cambia el tiempo que compartes la pantalla y el micrófono. [Ver tarifas y supuestos](../costs.md)

## Solución de problemas

- Si la barra no aparece, usa **Show Opensky** y comprueba el atajo. En Hyprland configura también `opensky --stop`.
- Si un clic falla, prueba en una ventana normal y revisa **Permissions**. En Mac vuelve a abrir la aplicación tras conceder acceso.
- Si faltan modelos, inicia el servidor, carga un modelo visual y pulsa **Refresh**.
- Si solo ves texto, comprueba que el modelo acepta voz y revisa **Microphone**. En Whisper usa `base` en vez de `base.en` para hablar en español.

<a id="build-from-source"></a>

## Ejecutar desde el código fuente

Usa Node.js 24 y npm. En Linux instala primero las herramientas del escritorio.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Resultado |
| --- | --- |
| `npm run check` | Comprueba el formato y ejecuta las pruebas sin conexión. |
| `npm run smoke` | Prueba la interfaz con datos sintéticos. |
| `npm run test:gemini` | Mide la respuesta de la API. Puede generar cargos. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Prueba el modelo con capturas de ejemplo. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Generan la aplicación sin empaquetar o los archivos para distribuir. |

## Contribuir y licencia

Si encuentras un error, indica el sistema operativo, el comando y el resultado. Quita las claves y los datos personales. [Informar de un error](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

Puedes usar, modificar y distribuir tu propia versión de Opensky bajo la licencia MIT. No necesitas cuenta de Opensky. Los servicios y modelos externos tienen sus propias condiciones. [MIT](../../LICENSE) · [Créditos](../../demo/README.md#credits)
