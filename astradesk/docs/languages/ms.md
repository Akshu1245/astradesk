[← Bahasa](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Bahasa Melayu

[Muat turun](#download) · [Permulaan pantas](#quick-start) · [Pilih sambungan dan model](#connections) · [Jalankan secara setempat](#local) · [Kelajuan tindak balas](#latency) · [Kos penggunaan](#costs) · [Bina daripada kod sumber](#build-from-source)

Opensky ialah aplikasi sumber terbuka eksperimen untuk mengawal meja kerja macOS, Windows dan Linux dengan suara atau teks. Minta “Tunjukkan butang senyap” semasa panggilan video atau “Muat turun gambar yang ada cincin” ketika melayari galeri. Opensky boleh membuka aplikasi, mengklik, menaip dan bekerja merentas tetingkap. Projek ini mendapat ilham daripada kelajuan demo [OpenAI Skydive](https://openai.com/index/meet-skydive/) dan menguji apa yang boleh dicapai dengan API awam. Aplikasi, ujian dan pakej tiga platform dibangunkan dengan [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dalam Codex. Anda memilih model ketika menggunakannya.

<a id="download"></a>

## Muat turun

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Semak melalui **Settings → Preferences → Check for Updates** atau dulang sistem. Jika mahu, hidupkan **Check GitHub daily for updates**. Pasang kemas kini dalam aplikasi pada Mac dan Linux AppImage. Kemas kini `tar.gz` secara manual.

| OS | Muat turun | Pemasangan |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Buka DMG dan seret Opensky ke folder **Applications**. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Jalankan pemasang. Jika menggunakan ZIP, ekstrak seluruh folder lalu buka `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Untuk AppImage `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · Pasang [alatan meja kerja](../linux.md), ekstrak arkib dan jalankan `./opensky`. |

Pakej Mac dan Windows telah ditandatangani. Apple juga mengesahkan aplikasi dan imej cakera Mac melalui proses notari. Sokongan Omarchy / Hyprland masih dalam percubaan dan memerlukan satu paparan aktif. X11 menggunakan `xdotool`.

## Membeli-belah dengan suara

Saya meminta Opensky mencari Instax Mini 13 merah jambu di JB Hi-Fi, membuka ulasan dan memasukkan kamera itu ke troli sebelum berhenti. Video bersari kata sepanjang 33 saat. Percubaan sebenar pada Linux menggunakan ChatGPT dan GPT-6.3 Astra **Fast** mengambil masa 73 saat. Saya memendekkan jeda dan menambah alih suara sintetik serta muzik. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Membeli-belah dengan suara](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Demo meja kerja · 3 minit 40 saat · 2048 → LibreOffice → Excalidraw → latar belakang](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Demo meja kerja · 3 minit 40 saat · 2048 → LibreOffice → Excalidraw → latar belakang](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Permulaan pantas

Untuk mencuba tanpa akaun, pilih **Skip for now**, taip `label Helo` dan tekan <kbd>Enter</kbd>. Label muncul seketika pada skrin.

1. Untuk menggunakan suara atau bertanya tentang skrin, buka **Connection**. Kunci Google AI Studio menjadikan **Gemini 4 Live** pilihan awal. Opensky juga mengesan perkhidmatan yang telah disediakan atau log masuk ChatGPT dalam Codex. Cari model dengan **Voice** atau **Live audio + video** jika mahu bercakap.
2. Pilih **Continue → Check all permissions**. Pada Mac berikan kebenaran **Accessibility** dan **Screen Recording** dan buka semula aplikasi jika diminta. Windows tidak dapat mengawal tetingkap yang menggunakan keistimewaan pentadbir. Linux menyemak alatan meja kerja. Benarkan **Microphone** untuk suara.
3. Pilih **Start listening** atau **Use text only**. Gunakan **Save changes** untuk model teks. Nama model tertera di bawah ruang input dan boleh ditukar di **Settings → Connection**. Tekan <kbd>Ctrl</kbd> + <kbd>Space</kbd> atau pilih **Show Opensky** di dulang sistem. Bar beralih semasa aplikasi bertindak. Jika kekunci pintasan bertindih, semak **Preferences**.

Pada Mac, pilih **Settings → Permissions → Microphone → Allow**. Jika akses pernah ditolak, benarkan Opensky di **Privacy & Security → Microphone** dalam tetapan macOS, kemudian keluar sepenuhnya daripada aplikasi dan bukanya semula.

> [!IMPORTANT]
> Pilih **Stop** pada bar atau dulang untuk tamatkan sesi. Jika pintasan global berfungsi, tekan <kbd>Esc</kbd> untuk berhenti dan sekali lagi dalam satu saat untuk menyembunyikan bar. Pada Hyprland, tetapkan `opensky --stop`, misalnya pada <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live dan MiniCPM Live berkongsi mikrofon dan paparan utama walaupun semasa senyap.** MiniCPM memproses data pada komputer ini. **Listen automatically on launch** memulakan perkongsian sebaik aplikasi dibuka. Tutup tetingkap peribadi dan pantau tindakan. Tindakan yang sudah berlaku tidak boleh diundur dengan **Stop**.

[Opensky · Security](../../SECURITY.md)

### Guna bahasa anda

Buka **Settings → Connection → Language**. Pilih **Automatic** untuk bertukar bahasa atau Bahasa Melayu untuk arahan suara ringkas dan jawapan. Taip `Tatal ke bawah` · `Tatal ke atas` · `Buka kalkulator` · `Buka pelayar` untuk melaksanakan arahan setempat. Permintaan rumit dan pengecaman pertuturan bergantung pada model.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Paparan Opensky

Imej menunjukkan macOS dengan data contoh. Semakan kebenaran berbeza mengikut platform. **Preferences** mengandungi tetapan kekunci pintasan, kelajuan tetikus dan arahan tersuai.

| Permulaan pantas | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Pilih sambungan dan model

| **Settings → Connection** | Pilih sambungan dan model | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Log masuk ke ChatGPT dalam Codex. Klip suara dan tangkapan skrin dihantar semasa anda berhenti bercakap. Pilih model **Voice**. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Menstrim audio dan kemas kini skrin, dengan `gemini-4-live` sebagai lalai. Mode teks menghantar imej apabila diperlukan. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Model lalai `gpt-realtime-2.1`; cuba versi mini untuk arahan ringkas. Tangkapan skrin dihantar apabila mula bercakap dan sekali lagi jika skrin berubah. Bilnya berasingan daripada ChatGPT. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Menghantar teks dan tangkapan skrin atas permintaan. Model lalai `google/gemini-4-neon-fast` menggunakan kadar lebih tinggi. Pilih model yang menyokong imej dan alat atau masukkan `provider/model`. Whisper menyalin suara pada komputer ini; Vercel dan penyedia model menerima teks dan imej. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Menggunakan `google/gemini-4-neon` jika tersedia. Pilih model yang menyokong imej dan fungsi alat. Untuk suara, cari **Voice**. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

Untuk ChatGPT pilih **Sign in** atau jalankan `codex login`. Opensky memastikan Codex sedia. Pada model yang menyokongnya, **Fast** dan **Ultrafast** memendekkan jeda untuk menamatkan arahan dari 360 ms kepada 260 ms dan boleh menggunakan kuota lebih banyak. Pilih **Use Codex settings** jika kerap berhenti di tengah ayat. Permintaan gagal tidak beralih ke pengebilan API. Tampal kunci dalam tetapan atau tetapkan `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, atau `OPENAI_API_KEY` sebelum buka aplikasi. Kedua-dua sambungan OpenRouter menggunakan kunci sama. Pertukaran penyedia mematikan pendengaran automatik.

<a id="local"></a>

## Jalankan secara setempat

- **Ollama.** Mulakan Ollama dan jalankan `ollama pull qwen3-vl:2b-instruct`. Pilih model di **Settings → Connection**. Alamat lalai `127.0.0.1:11434`. Matikan ciri awan Ollama untuk kegunaan luar talian.
- **MonstarX Studio.** Muatkan model yang menerima gambar dalam Studio di Mac atau Windows. Matikan perkongsian rangkaian dan guna API setempat pada port `8080`. Pilih **MonstarX Studio** di Opensky, klik **Refresh** dan simpan. Studio 0.6.0 perlu mematikan **Memory Saver** untuk menerima imej.
- **Whisper.** Arahan ini memerlukan Node.js 22.18+ atau 24, CMake, peralatan C++, curl dan tar. Model `base` berbilang bahasa bersaiz 148 MB. Tambah `--small` pada persediaan untuk model 488 MB. Mula pelayan dan klik **Refresh**, kemudian pastikan ada **Whisper ready**. Padanan tepat dengan arahan terbina dalam tidak perlu gambar atau model visual. Whisper boleh tersalah dengar, jadi bersedia menekan **Stop**.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Jalankan arahan berikut dalam folder sumber Studio. Model berjumlah kira-kira 6.8 GB. Pilih **MiniCPM Live** dan tanya tentang skrin untuk mendapatkan jawapan teks. Satu saat audio dan satu JPEG dihantar ke pelayan setempat, walaupun senyap. Untuk mengawal meja kerja gunakan model visual bersama Whisper. **Stop** menamatkan sesi dan melepaskan model dalam mod `--memory-saver`. Tekan <kbd>Ctrl</kbd> + <kbd>C</kbd> untuk menutup pelayan.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Kelajuan tindak balas

Saya menulis tentang cara aplikasi memilih masa untuk mengambil tangkapan skrin, sebab beberapa model terlepas kotak semak yang sama dan hasil ujian audio serta video langsung. [Catatan teknikal](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive terus melihat dan mendengar semasa bertindak. Saya tidak menemui API awam OpenAI untuk sesi meja kerja penuh. Gemini Live menerima kemas kini semasa tindakan, pada had satu bingkai sesaat. Opensky menyemak arahan terbina dalam dahulu dan mengambil tangkapan skrin apabila perlu.

Dalam ujian, skrin simulasi berubah daripada biru kepada merah semasa klip suara. Kedua-dua model memilih merah dalam kesemua lapan percubaan. Median sambungan Gemini 4 Live dan Gemini 3.8 Live ialah 0.83 dan 3.47 saat. Median dari akhir ucapan hingga permintaan tindakan ialah 1.31 dan 1.16 saat. Ujian menggunakan audio sintetik dan API sebenar, dan masa dihentikan sebelum klik atau ketukan kekunci.

Di M3 Max dengan RAM 48 GB, Whisper yang sudah sedia menghasilkan permintaan tatal dalam 369 ms, dan dalam 309 ms apabila diulang, tanpa tangkapan skrin. Jadual menunjukkan median dari imej sedia dalam memori hingga kedudukan disahkan serta bilangan sasaran tepat daripada tujuh. Percubaan tersasar diambil kira.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live menamakan warna baharu dalam kesemua enam percubaan dengan model sedia, dengan median teks 1.31 saat. Dalam sesi berasingan **Memory Saver** mengurangkan memori puncak yang disampel daripada 11.47 kepada 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Kos penggunaan

Opensky percuma. Model setempat dan arahan terbina dalam tiada yuran API. ChatGPT menggunakan kuota Codex. Anggaran dalam USD menggunakan 30 arahan suara 6 saat sejam, satu tindakan dan satu susulan bagi setiap arahan serta sesi baharu setiap tiga arahan. Kedua-dua anggaran Gemini Live menggunakan bilangan arahan sama dan tempoh perkongsian berbeza.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Arahan terbina dalam

Jika masih berkongsi skrin atau mikrofon, tekan **Stop** dahulu. Taip `open calculator`, `open files` atau `open browser` untuk membuka aplikasi yang tersedia. `scroll down`, `scroll up 400` dan `scroll down a little` menatal di bawah penuding.

Cuba juga `next tab`, `zoom in`, `open downloads`, `select all` dan `bold the selection`. Hantar `click` dengan <kbd>Enter</kbd> untuk mengklik pada penuding. `type Hello` menaip dalam aplikasi aktif. `press primary+a` menghantar Command+A pada Mac atau Ctrl+A pada Windows dan Linux. `label Look here` menunjukkan label sementara.

`screenshot` menggantikan kandungan papan klip dengan imej skrin. `record 3` menyimpan WebM tanpa bunyi di Movies atau Videos dan boleh merakam 1–15 saat. Dalam 20 ujian `label` pada Apple Silicon dengan bar terbuka, median masa kemas kini tindihan 7.7 ms dan persentil ke-95 10.1 ms, sebelum skrin disegarkan.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Penyelesaian masalah

Uji kedudukan klik dan skala pada dokumen kosong. Hyprland menggunakan XWayland, `grim`, `wtype` dan `wlrctl`. Meja kerja Wayland lain belum disokong. Linux memerlukan hos pemberitahuan status untuk ikon dulang serta Secret Service atau KWallet untuk menyimpan kunci. Senarai model kosong? Mulakan pelayan dan klik **Refresh**. Jika **Text only** muncul, semak Whisper. Pada Omarchy, uji pintasan henti dahulu dan jalankan sebagai pengguna biasa.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Bina daripada kod sumber

Gunakan Node.js 24 dan npm. Pada Linux, pasang [alatan meja kerja](../linux.md) dahulu.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` menyemak format dan menjalankan ujian luar talian, `npm run smoke` menguji grafik dengan skrin sintetik dalam profil terasing, `npm run pack` membina aplikasi tanpa pemasang, dan `npm run dist` membina pakej. `npm run test:local -- ollama` menguji model setempat. `npm run test:gemini` memanggil API sebenar yang mungkin mengenakan caj.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ialah projek bebas yang boleh digunakan, diubah suai atau dicabang mengikut [lesen MIT](../../LICENSE). Akaun Opensky dan pelayan persendirian tidak diperlukan. Model serta perkhidmatan pihak ketiga mempunyai syarat sendiri. [Penghargaan ujian](../../demo/README.md#credits).

© 2026 Saad Kamal
