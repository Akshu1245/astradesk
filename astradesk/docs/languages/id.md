[← Bahasa](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Bahasa Indonesia

[Unduh](#download) · [Mulai cepat](#quick-start) · [Pilih koneksi dan model](#connections) · [Jalankan secara lokal](#local) · [Kecepatan respons](#latency) · [Biaya](#costs) · [Bangun dari kode sumber](#build-from-source)

Opensky adalah aplikasi sumber terbuka eksperimental untuk mengendalikan desktop macOS, Windows, dan Linux dengan suara atau teks. Coba “Tunjukkan tombol bisukan” saat rapat video atau “Unduh foto yang ada cincinnya” di galeri. Opensky dapat membuka aplikasi, mengeklik, mengetik, dan berpindah jendela. Proyek ini terinspirasi oleh kecepatan demo [OpenAI Skydive](https://openai.com/index/meet-skydive/) dan menguji sejauh mana API publik bisa mendekati pengalaman itu. Aplikasi, pengujian, dan paket tiga platform dibuat dengan [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) di Codex. Anda memilih model saat menjalankannya.

<a id="download"></a>

## Unduh

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Periksa melalui **Settings → Preferences → Check for Updates** atau baki sistem. **Check GitHub daily for updates** bersifat opsional. Pembaruan bisa dipasang dari aplikasi di Mac dan Linux AppImage. Perbarui `tar.gz` secara manual.

| OS | Unduh | Pemasangan |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Buka DMG dan seret Opensky ke **Applications**. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Jalankan pemasang. Untuk ZIP, ekstrak seluruh folder dan jalankan `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Untuk AppImage `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · Pasang [alat desktop](../linux.md), ekstrak arsip, lalu jalankan `./opensky`. |

Paket Mac dan Windows sudah ditandatangani. Apple juga menotariskan aplikasi dan citra disk Mac. Omarchy dengan Hyprland masih eksperimental dan perlu satu layar aktif. X11 memakai `xdotool`.

## Belanja dengan suara

Saya meminta Opensky mencari Instax Mini 13 merah muda di JB Hi-Fi, membuka ulasan, lalu menambahkannya ke keranjang. Sesi berhenti sebelum pembelian. Video berteks berdurasi 33 detik. Pengujian di Linux dengan ChatGPT dan GPT-6.3 Astra **Fast** berjalan 73 detik. Saya memotong jeda serta menambahkan narasi sintetis dan musik. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Belanja dengan suara](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Demo desktop · 3 menit 40 detik · 2048 → LibreOffice → Excalidraw → latar belakang](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Demo desktop · 3 menit 40 detik · 2048 → LibreOffice → Excalidraw → latar belakang](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Mulai cepat

Untuk mencoba tanpa akun, pilih **Skip for now**, ketik `label Halo`, lalu tekan <kbd>Enter</kbd>. Label akan muncul sebentar.

1. Untuk berbicara atau menanyakan isi layar, buka **Connection**. Jika ada kunci Google AI Studio, **Gemini 4 Live** menjadi pilihan awal. Opensky juga mendeteksi layanan yang sudah diatur atau sesi ChatGPT di Codex. Untuk suara, cari **Voice** atau **Live audio + video**.
2. Pilih **Continue → Check all permissions**. Di Mac, izinkan **Accessibility** dan **Screen Recording**, lalu buka ulang saat diminta. Windows tidak dapat mengendalikan jendela yang berjalan dengan hak administrator. Di Linux, aplikasi memeriksa alat desktop. Suara memerlukan izin **Microphone**.
3. Pilih **Start listening** atau **Use text only**. Untuk model teks, pilih **Save changes**. Model ditampilkan di bawah kolom input dan dapat diganti di **Settings → Connection**. Tekan <kbd>Ctrl</kbd> + <kbd>Space</kbd> atau pilih **Show Opensky** dari baki sistem. Bilah menyingkir saat aplikasi beraksi. Lihat **Preferences** untuk mengganti pintasan.

Di Mac, pilih **Settings → Permissions → Microphone → Allow**. Jika akses pernah ditolak, izinkan Opensky di **Privacy & Security → Microphone** pada pengaturan macOS, lalu keluar dari aplikasi dan buka kembali.

> [!IMPORTANT]
> Pilih **Stop** di bilah atau baki sistem untuk mengakhiri sesi. Jika pintasan global berfungsi, <kbd>Esc</kbd> menghentikan tugas dan tekanan kedua dalam satu detik menyembunyikan bilah. Di Hyprland, gunakan `opensky --stop`, misalnya lewat <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live dan MiniCPM Live terus berbagi mikrofon dan layar utama saat Anda diam.** MiniCPM memprosesnya di komputer ini. **Listen automatically on launch** mulai berbagi saat aplikasi dibuka. Tutup jendela pribadi dan awasi tindakan. **Stop** hanya membatalkan pekerjaan yang belum dijalankan.

[Opensky · Security](../../SECURITY.md)

### Gunakan bahasa Anda

Buka **Settings → Connection → Language**. Pilih **Automatic** untuk berganti bahasa atau bahasa Indonesia untuk perintah suara pendek dan jawaban. Ketik `Gulir ke bawah` · `Gulir ke atas` · `Buka kalkulator` · `Buka peramban` untuk menjalankan perintah lokal. Permintaan rumit dan dukungan suara bergantung pada model.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Tampilan Opensky

Gambar menggunakan data contoh di macOS. Pemeriksaan izin berbeda menurut sistem. **Preferences** memuat pintasan, kecepatan tetikus, dan instruksi khusus.

| Mulai cepat | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Pilih koneksi dan model

| **Settings → Connection** | Pilih koneksi dan model | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Masuk dengan ChatGPT di Codex. Potongan suara dan tangkapan layar dikirim saat Anda berhenti berbicara. Pilih model **Voice**. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Mengalirkan audio dan pembaruan layar. Model awal `gemini-4-live`. Pada mode teks, gambar dikirim saat diperlukan. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Model awal `gpt-realtime-2.1`, dengan mini untuk perintah pendek. Tangkapan layar dikirim saat mulai bicara dan dikirim ulang jika berubah setelah jeda. Tagihan terpisah dari ChatGPT. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Mengirim teks dan gambar sesuai kebutuhan, dengan `google/gemini-4-neon-fast` sebagai model awal bertarif lebih tinggi. Pilih dukungan gambar dan alat atau masukkan `provider/model`. Whisper memproses suara secara lokal, Vercel dan penyedia model menerima transkrip dan tangkapan layar. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Model awal `google/gemini-4-neon` jika tersedia. Pilih model yang mendukung gambar dan alat. Cari **Voice** untuk audio. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

Untuk ChatGPT, pilih **Sign in** atau jalankan `codex login`. Codex tetap siaga. Pada model yang mendukungnya, **Fast** dan **Ultrafast** memendekkan jeda pengakhiran perintah dari 360 ms menjadi 260 ms, dengan potensi penggunaan kuota lebih tinggi. Pilih **Use Codex settings** jika sering jeda di tengah kalimat. Kegagalan tidak beralih ke tagihan API. Masukkan kunci di pengaturan atau atur `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, atau `OPENAI_API_KEY` sebelum membuka aplikasi. Dua mode OpenRouter berbagi kunci. Pergantian penyedia mematikan pendengaran otomatis.

<a id="local"></a>

## Jalankan secara lokal

- **Ollama.** Jalankan Ollama dan `ollama pull qwen3-vl:2b-instruct`, lalu pilih model di **Settings → Connection**. Alamat lokalnya `127.0.0.1:11434`. Nonaktifkan fitur awan Ollama untuk penggunaan luring.
- **MonstarX Studio.** Muat model dengan dukungan gambar di Studio untuk Mac atau Windows. Matikan berbagi lewat jaringan dan gunakan API lokal pada port `8080`. Pilih **MonstarX Studio**, klik **Refresh**, dan simpan. Di Studio 0.6.0, matikan **Memory Saver** untuk gambar.
- **Whisper.** Perintah berikut memerlukan Node.js 22.18+ atau 24, CMake, perangkat C++, curl, dan tar. Model multibahasa `base` berukuran 148 MB. Tambahkan `--small` pada setup untuk model 488 MB. Jalankan layanan, klik **Refresh**, dan periksa **Whisper ready**. Transkrip yang tepat cocok dengan perintah bawaan berjalan tanpa gambar dan model visi. Tetap siap menekan **Stop** karena Whisper dapat salah dengar.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Jalankan perintah ini dari folder sumber Studio. Modelnya sekitar 6.8 GB. Pilih **MiniCPM Live** untuk bertanya tentang layar dan mendapatkan balasan teks. Satu detik audio dan satu JPEG masuk ke server lokal setiap kali, termasuk saat hening. Gunakan model visi dan Whisper untuk tindakan. **Stop** menutup sesi dan melepas model dengan `--memory-saver`. Hentikan server dengan <kbd>Ctrl</kbd> + <kbd>C</kbd>.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Kecepatan respons

Saya menulis tentang kapan aplikasi mengambil tangkapan layar, mengapa beberapa model melewatkan kotak centang yang sama, dan apa yang saya pelajari dari pengujian audio dan video langsung. [Artikel teknis](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive terus melihat dan mendengar ketika bertindak. Saya tidak menemukan API publik OpenAI untuk sesi desktop lengkap saat membuat proyek ini. Gemini Live tetap menerima pembaruan saat bertindak, dengan batas satu bingkai per detik. Opensky memeriksa perintah bawaan dahulu dan menangkap layar sesuai kebutuhan.

Dalam pengujian layar simulasi berubah dari biru ke merah di tengah ucapan. Kedelapan percobaan memilih merah. Median sambung Gemini 4 Live dan Gemini 3.8 Live masing-masing 0.83 dan 3.47 dtk, sementara median akhir ucapan hingga permintaan tindakan 1.31 dan 1.16 dtk. Pengujian memakai audio sintetis dan API nyata, diukur sebelum klik atau penekanan tombol.

Di M3 Max 48 GB, setelah Whisper siap, perintah menggulir perlu 369 ms dan 309 ms pada pengulangan, tanpa tangkapan layar. Tabel membandingkan median dari gambar di memori sampai verifikasi posisi pada tujuh kontrol. Percobaan yang meleset ikut dihitung.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live mengenali warna baru dalam enam percobaan dengan model sudah siap. Median jawaban teks 1.31 dtk. Dalam pengujian terpisah, **Memory Saver** mengurangi puncak memori terukur dari 11.47 ke 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Biaya

Opensky gratis. Model lokal dan perintah bawaan tidak dikenai biaya API. ChatGPT memakai kuota Codex. Tabel dalam USD mengasumsikan 30 perintah 6 detik per jam, satu tindakan dan satu tindak lanjut per perintah, serta sesi baru setiap tiga perintah. Dua skenario Gemini Live memiliki jumlah perintah sama dan lama berbagi berbeda.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Perintah bawaan

Tekan **Stop** dahulu jika mikrofon atau layar masih dibagikan. Ketik `open calculator`, `open files`, atau `open browser` untuk membuka aplikasi yang tersedia. `scroll down`, `scroll up 400`, dan `scroll down a little` menggulir di bawah penunjuk.

Coba `next tab`, `zoom in`, `open downloads`, `select all`, atau `bold the selection`. Kirim `click` dengan <kbd>Enter</kbd> untuk mengeklik di lokasi penunjuk. `type Hello` mengetik di aplikasi aktif, `press primary+a` menekan Command+A di Mac atau Ctrl+A di Windows dan Linux, dan `label Look here` menampilkan label sementara.

`screenshot` mengganti isi papan klip dengan gambar layar. `record 3` menyimpan WebM senyap di Movies atau Videos, dengan pilihan durasi 1–15 detik. Dari 20 kali `label` pada Apple Silicon dengan bilah terbuka, median pembaruan label 7.7 ms dan persentil ke-95 10.1 ms, sebelum penyegaran layar.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Pemecahan masalah

Uji posisi klik dan skala layar pada dokumen kosong. Hyprland memakai XWayland, `grim`, `wtype`, dan `wlrctl`. Desktop Wayland lain belum dapat dikendalikan. Di Linux, ikon baki perlu layanan status dan penyimpanan kunci perlu Secret Service atau KWallet. Daftar model kosong? Jalankan server, lalu **Refresh**. Jika muncul **Text only**, periksa Whisper. Uji pintasan berhenti Omarchy dan jalankan sebagai pengguna biasa.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Bangun dari kode sumber

Pakai Node.js 24 dan npm. Di Linux pasang [alat desktop](../linux.md) dulu.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` memeriksa format dan tes luring, `npm run smoke` menjalankan tes grafis terisolasi dengan layar sintetis, `npm run pack` membangun aplikasi tanpa pemasang, dan `npm run dist` membuat paket. `npm run test:local -- ollama` menguji model lokal. `npm run test:gemini` memakai API nyata yang mungkin dikenai biaya.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky adalah proyek independen dengan [lisensi MIT](../../LICENSE). Anda boleh menggunakan, mengubah, dan membuat fork tanpa akun Opensky atau backend privat. Model dan layanan pihak ketiga memiliki ketentuan masing-masing. [Kredit pengujian](../../demo/README.md#credits).

© 2026 Saad Kamal
