[← Kasa ahorow](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Akan

[OpenAI Skydive](https://openai.com/index/meet-skydive/) kanyan Opensky, sɔhwɛ dwumadi a ne koodu da hɔ ma obiara. Fa nne anaa nkyerɛwee di kɔmputa so.

Wɔ macOS, Windows ne Linux so no, Opensky tumi bue dwumadi, mia bɔtn na ɛkyerɛw wɔ mfɛnsere mu. Sɛ wowɔ video frɛ mu a, ka sɛ “Kyerɛ me bɔtn a ɛdum nnyigyei no”. Skydive nhwɛso no ahoɔhare maa yɛsɔɔ ɔmanfo API ahorow hwɛe. Wɔde [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) wɔ Codex mu yɛɛ dwumadi, sɔhwɛ ne fael a wɔde hyehyɛ no. Wo ara na wopaw AI a wode bɛyɛ adwuma.

## Twe Opensky

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sistem | Twe Opensky | Hyehyɛ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Bue DMG na twe Opensky kɔ **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Bue `Setup.exe`. Sɛ wopaw ZIP a, yi folda no nyinaa fi mu na bue `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Hyehyɛ [kɔmputa nnwinnade](../linux.md), yi nkrataa a wɔamia no fi mu na bue `./opensky`. Sɛ wode AppImage di dwuma a (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Wɔde dijitaal nsaano nkyerɛwee ahyɛ Mac ne Windows fael no ase. Apple agye Mac dwumadi ne disk mfonini no atom. X11 de `xdotool` di dwuma. Wɔ Omarchy so, di Hyprland akwankyerɛ no akyi na ma adwumahyɛbea no ntena mfɛnsere no so na hyehyɛ akwan tiawa. Hyprland da so wɔ sɔhwɛ mu na ehia skrin baako a ɛreyɛ adwuma.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Fa **Settings → Preferences → Check for Updates** anaa sistem tray hwehwɛ nea wɔayɛ no foforo. Sɛ wopɛ a, paw **Check GitHub daily for updates**. Wubetumi ahyehyɛ foforo no wɔ Mac ne Linux AppImage dwumadi no mu. Sɛ wode tar.gz di dwuma a, yɛ no foforo wo nsa ano.

## Hyɛ ase

1. Wunni akawnt? Paw **Skip for now**. Kyerɛw `label Akwaaba` na mia <kbd>Enter</kbd>. “Akwaaba” bɛda adi.
2. Sɛ wopɛ sɛ wokasa anaa wubisa skrin no ho asɛm a, bue **Settings → Connection** na paw **Voice** anaa **Live audio + video**. Sɛ wowɔ Google AI Studio safoa a, Gemini 4 Live na ɛdi kan. Opensky tumi hu ChatGPT akawnt a wɔabue wɔ Codex mu nso. Paw **Continue → Check all permissions**. Wɔ Mac so, ma **Accessibility** ne **Screen Recording** kwan, na sɛ wobisa a, bue Opensky bio. Ma **Microphone** kwan ma nne. Windows ntumi nni mfɛnsere a admin tumi wom so. Linux hwɛ kɔmputa nnwinnade no.
3. Paw **Start listening** anaa **Use text only**. Sɛ ɛyɛ AI a ɛkenkan nkyerɛwee a, paw **Save changes**. Wubehu nea ɔde dwumadi no ma ne AI ko no wɔ baabi a wokyerɛw no ase. Fa <kbd>Ctrl</kbd> + <kbd>Space</kbd> anaa **Show Opensky** a ɛwɔ sistɛm no mu bue adwumahyɛbea no. Sɛ ɛreyɛ adwuma a, ɛhintaw. Hwɛ **Preferences** bere a ɔkwan tiawa no ne foforo hyia.

Wɔ Mac so, paw **Settings → Permissions → Microphone → Allow**. Sɛ wɔamma kwan a, ma Opensky kwan wɔ macOS **Privacy & Security → Microphone** mu, to no mu koraa na bue no bio.

### Fa wo kasa di dwuma

Bue **Settings → Connection → Language**. Paw **Automatic** na kasa nsesa anaa paw Akan. Fa AI a ɛte Twi sɔ `Dɛn na wuhu?` hwɛ. Ahyɛde a edidi so no tumi yɛ adwuma a AI nka ho.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Ahyɛde a ɛyɛ adwuma wɔ kɔmputa no so

| Ahyɛde | Nea ɛba |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ebue dwumadi a ɛwɔ kɔmputa no so. |
| `scroll down` · `scroll up 400` | Ɛpia krataafa no wɔ baabi a pointer no si. |
| `click` | Ɛmia baabi a pointer no si. Fa Enter mena. |
| `type Hello` | Ɛkyerɛw “Hello” wɔ dwumadi a ɛwɔ anim no mu. |
| `press primary+a` | Ɛde Command+A mena wɔ Mac so anaa Ctrl+A wɔ Windows ne Linux so. |
| `label Akwaaba` · `label Look here` | Ɛda nkyerɛwee bi adi bere tiaa bi. |
| `screenshot` | Ɛde skrin no mfonini si nea woakɔpi no ananmu. |
| `record 3` | Ɛkora WebM a nne nni mu wɔ Movies anaa Videos mu. Paw simasin 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Mia **Stop** wɔ adwumahyɛbea no anaa sistɛm tray mu ansa na woakyerɛw ahyɛde, sɛ wopɛ sɛ wugyae nkyɛmu a. <kbd>Esc</kbd> gyae adwuma sɛ ɔkwan tiawa no yɛ adwuma. Mia bio wɔ simasin baako mu na ɛde adwumahyɛbea no sie. Wɔ Hyprland so, hyehyɛ [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) anaa fa `opensky --stop`. Nea ayɛ dada no, Stop ntumi nsan mfa.

## Fa nne tɔ ade

Wɔ video no mu no, Opensky huu Instax Mini 13 a ne kɔla yɛ pink wɔ JB Hi-Fi. Ebuee adetɔfo nsɛm, na wɔsrɛɛ no no, ɛde mfiri no too kɛntɛn mu. GPT-6.3 Astra wɔ **Fast** mu wɔ Linux so gyee simasin 73. Wotwaa bere a wɔde twɛn no so na wɔde nne ne nnwom kaa ho.

[![Fa nne tɔ ade · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Fa nne tɔ ade · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → skrin akyigyina foforo](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → skrin akyigyina foforo**](https://anilkumara9.github.io/astradesk/#stargazing)

### Opensky mfɛnsere

| Ahyɛde | Voice |
| --- | --- |
| ![Ahyɛde](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Paw nkitahodi

| Nkitahodi | Sɛnea ɛyɛ adwuma |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Paw **Sign in** anaa fa `codex login`. Sɛ wugyae kasa kakra a, ɛmena nne no fã ne skrin mfonini. Wɔ AI a ɛgye tom mu no, **Fast** ne **Ultrafast** tew twɛn bere fi 360 kɔ 260 ms na ebetumi adi Codex kyɛfa no mu pii. Sɛ abisade bi antumi anyɛ a, ɛnsakra nkɔ API ka so. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Ɛmena nne ne skrin titiriw bere a ɛretie wo. Fa `gemini-4-live` ne Google safoa anaa `google/gemini-3.8-live` ne OpenRouter safoa a ɛwɔ realtime tumi (alpha) di dwuma. Sɛ ɛyɛ nkyerɛwee nko a, ɛmena mfonini bere a ehia. |
| OpenAI API · Realtime | Fa OpenAI API safoa foforo a ɛwɔ Realtime kwan. `gpt-realtime-2.1` na ɛdi kan. Sɔ mini hwɛ wɔ ahyɛde tiaa ho. Ɛmena mfonini bere a wufi ase kasa ne bere a skrin no sesa ansa na woagyae kasa. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Kyerɛw gateway safoa, na paw `google/gemini-4-neon-fast`, AI a egye mfonini ne nnwinnade, anaa `provider/model` ID. Fast bo yɛ den. Whisper dan nne nkyerɛwee wɔ wo kɔmputa no so. Vercel ne AI dwumadi no gye nkyerɛwee ne mfonini a ehia. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` na ɛdi kan sɛ ɛwɔ hɔ a. Paw AI a egye mfonini ne nnwinnade. **Voice** gye nne tiaa bi. OpenRouter ne nea ɔde AI no ma gye abisade. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Fa nsafoa no hyɛ **Settings → Connection** anaa hyɛ nsakrae a ɛsɛ ansa na woafi ase. OpenRouter akwan abien no de safoa baako di dwuma. Sɛ wosakra nea ɔde dwumadi no ma a, egyae tie a ɛyɛ ankasa. Dum cloud wɔ [Ollama](https://ollama.com/download), fa `ollama pull qwen3-vl:2b-instruct`, na paw AI wɔ `127.0.0.1:11434`. Wɔ [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) wɔ Mac anaa Windows so, bue AI a ɛte mfonini ase te sɛ Qwen4. Dum nkitahodi a wɔkyɛ, ma API no ntena `127.0.0.1:8080`, na mia **Refresh**.

## AI a ɛyɛ adwuma wɔ wo kɔmputa no so

Sɛ wotwe AI no wie a, akwannu a ɛwɔ kɔmputa no so no tumi yɛ adwuma a intanɛt nni hɔ. Fa Whisper a efi Studio koodu no mu ka Ollama, Studio anaa Vercel ho ma nne. Ehia Node.js 22.18+ anaa 24, CMake, C++, curl ne tar. Ɛtwe `base` a ɛte kasa pii (148 MB). Fa `--small` ka nhyehyɛe no ho ma 488 MB. Ma server no nkɔ so nyɛ adwuma, mia **Refresh**, na hwɛ **Whisper ready**. Ahyɛde a wohu no pɛpɛɛpɛ nhia mfonini AI. Whisper yi nni Akan koodu. Twerɛ anaa paw nne AI a ɛte wo kasa.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** de MiniCPM-o 4.5 a ɛwɔ kɔmputa no so (bɛyɛ 6.8 GB) di dwuma. Egye nne ne mfonini baako simasin biara, sɛ woyɛ dinn mpo, na ɛde nkyerɛwee bua. Sɛ wopɛ sɛ wode nne mia bɔtn anaa wokyerɛw a, fa mfonini AI ne Whisper. Fa ahyɛde a edidi so no di dwuma wɔ Studio folda mu.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Ankorankoro nsɛm

Gemini Live ne MiniCPM Live kyɛ maekrofon ne skrin titiriw no sɛ woyɛ dinn mpo. MiniCPM yɛ adwuma wɔ kɔmputa no so na sɛ egyae mpofirim a, ebetumi agyaw fael bere tiaa bi. **Listen automatically on launch** fi ase kyɛ bere a wubue no. To ankorankoro mfɛnsere mu, na hwɛ biribiara a ɛyɛ. AI betumi amia baabi a ɛmfata anaa afa krataafa nsɛm sɛ ahyɛde.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Mmuae no ahoɔhare

Wɔ sɔhwɛ mu no, akyi kɔla sesaa fii bruu kɔɔ kɔkɔɔ wɔ kasa no mfinimfini. Mmuae awotwe nyinaa kae sɛ kɔkɔɔ. Bere a ɛde hyehyɛ nkitahodi ne bere a efi kasa awiei kɔ abisade a edi kan no yɛ 0.83 ne 1.31 s ma Gemini 4 Live, ne 3.47 ne 1.16 s ma Gemini 3.8 Live wɔ OpenRouter. Wɔankan bɔtn a ɛmia no. Gemini tumi mena [mfonini baako simasin biara](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) sɔhwɛ no susuw bere a ɛde hu nsakrae na ɛmia bɔtn.

Wɔ M3 Max a ɛwɔ 48 GB so, Whisper a ayɛ krado no de ahyɛde a ɛpia krataafa no mena 369 ms wɔ nne a etwa to no akyi, na ɛyɛɛ 309 ms bere a wɔsan yɛe. Anhia mfonini. `label` sɔhwɛ 20 a adwumahyɛbea no abue no mfinimfini yɛ 7.7 ms. Tebea no kyerɛ sɔhwɛ ason wɔ AI biara ho, fi mfonini a ɛwɔ memory mu kosi sɛ wɔhwɛ agyiraehyɛde no. MiniCPM huu kɔla foforo no mprɛnsa abien nyinaa, 1.31 s wɔ mfinimfini. Wɔ sɔhwɛ foforo mu, Memory Saver tew memory a ɛdɔɔso sen biara fi 11.47 kɔ 9.89 GiB.

| AI a ɛte mfonini ase | Bere a ɛwɔ mfinimfini | Nsɛnkyerɛnne a eduu baabi a ɛsɛ |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Ɛka

Opensky yɛ kwa. Ahyɛde ne AI a ɛwɔ kɔmputa so no nni API ka. ChatGPT de Codex kyɛfa di dwuma. USD akontaa no gyina ahyɛde 30 a emu biara yɛ simasin asia wɔ dɔnhwerew mu, adwuma ne akyi asɛm baako wɔ ahyɛde biara ho, ne nhyiam foforo wɔ ahyɛde abiɛsa akyi. Bere a wɔkyɛ skrin no na ɛsono wɔ Gemini Live nkyerɛwde abien no mu.

| Nkitahodi | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Siesie ɔhaw

Sɛ AI ahorow biara nna adi a, hyɛ server no ase na mia **Refresh**. Sɛ wuhu **Text only** a, hwɛ Whisper ne maekrofon kwan. Wɔ Mac so bue bio bere a woama kwan no. Wɔ Linux so hwɛ nnwinnade ne sistɛm tray, na bue Secret Service anaa KWallet sɛ wopɛ sɛ wode safoa sie. Gyae sɛ ɛmia baabi a ɛmfata. Yi AI akɛse foforo fi memory mu sɛ MiniCPM mmue a.

## Fa koodu no yɛ Opensky

Fa Node.js 24 ne npm. Wɔ Linux so, di kan hyehyɛ [kɔmputa nnwinnade](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Fa `npm run check` sɔ koodu no hwɛ a intanɛt nni hɔ, `npm run smoke` sɔ skrin no hwɛ, ne `npm run test:local -- ollama` sɔ kɔmputa AI hwɛ. `npm run pack` ne `npm run dist -- --publish never` yɛ fael a wɔde hyehyɛ. `npm run test:gemini` betumi de API ka aba.

## Ntoboa ne tumi krataa

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky yɛ dwumadi a ɛde ne ho wɔ MIT tumi krataa ase. Wubetumi de adi dwuma, asesa anaa ayɛ wo de. Enhia Opensky akawnt anaa server a ɛyɛ kokoam. Nnwinnade ne AI a efi afoforo nkyɛn no wɔ wɔn ankasa nhyehyɛe. Hokwan 2026 Saad Kamal ne wɔn a wɔboa Opensky.
