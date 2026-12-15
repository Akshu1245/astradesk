[← Minɔkɔ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Lingála

Opensky ezali programɛ ya komeka oyo code na yango ezali polele, oyo euti na likanisi ya [OpenAI Skydive](https://openai.com/index/meet-skydive/). Tambwisá ordinatɛrɛ na koloba to kokoma.

Opensky efungolaka ba-aplikasyo, efinaka ba-butɔ mpe ekomaka na maninisa ya macOS, Windows mpe Linux. Na kobenga na video, lobá “Lakisá ngai butɔ ya kokanga mongongo”. Noki ya elakiseli ya Skydive etindaki komeka oyo ba-API ya bato nyonso ekoki kosala. Programɛ, bomeki mpe bapakɛ esalemaki na [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) na Codex. Poná modelɛ oyo okosalela.

## Kozwa Opensky

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sistɛmɛ | Kozwa Opensky | Kokɔtisa |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Fungolá DMG, bendá Opensky na **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Bandisá `Setup.exe`. Mpo na ZIP, bimisé dosye mobimba, fungolá `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Tyá [bisaleli ya biro](../linux.md), bimisé bafichye mpe bandisá `./opensky`. Mpo na kobandisa AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Bapakɛ ya Mac mpe Windows ezali na sinyatire. Apple endimi aplikasyo ya Mac na elilingi ya disiki. X11 esalelaka `xdotool`. Na Omarchy landá buku ya Hyprland mpo barre etikalaka likoló mpe mpo na banzela ya mokuse. Hyprland ezali na komeka mpe esɛngi ekran moko oyo ezali kosala.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Luká mbongwana na **Settings → Preferences → Check for Updates** to na esika ya bilembo ya sistɛmɛ. Soki olingi, pelisá **Check GitHub daily for updates**. Na Mac mpe Linux AppImage, okoki kotya mbongwana na kati ya programɛ. Bongisá pake tar.gz na mabɔkɔ.

## Kobanda kosalela

1. Mpo na komeka kozanga konti, poná **Skip for now**. Komá `label Mbote`, finá <kbd>Enter</kbd>. “Mbote” ekomonana.
2. Mpo na mongongo to mituna ya ekran, fungolá **Settings → Connection** mpe poná **Voice** to **Live audio + video**. Gemini 4 Live nde ya liboso soki ozali na fungola ya Google AI Studio. Opensky ekoki komona mpe bokɔti ya ChatGPT na Codex. Finá **Continue → Check all permissions**. Na Mac pesá **Accessibility** mpe **Screen Recording** nzela, fungolá lisusu soki esengami. Pesá **Microphone** nzela mpo na mongongo. Windows ekoki te kotambwisa maninisa ya mokambi. Linux etalaka bisaleli ya biro.
3. Poná **Start listening** to **Use text only**. Mpo na modelɛ ya makomi, finá **Save changes**. Mopesi ya mosala mpe modelɛ emonanaka na nse ya esika ya kokoma. Fungolá barre na <kbd>Ctrl</kbd> + <kbd>Space</kbd> to **Show Opensky** na esika ya bilembo ya sistɛmɛ. Barre ebombanaka ntango mosala ezali kosalema. Talá **Preferences** mpo na nzela ya mokuse.

Na Mac poná **Settings → Permissions → Microphone → Allow**. Soki ndingisa eboyami, pesá Opensky nzela na **Privacy & Security → Microphone** ya macOS, kangá aplikasyo mobimba mpe fungolá yango lisusu.

### Salelá monɔkɔ na yo

Fungolá **Settings → Connection → Language**. Tiká **Automatic** mpo na kobongola minɔkɔ, to poná Lingála. Meká `Nini ezali na écran?` na modelɛ oyo eyebi Lingála. Mitindo oyo elandi esalaka kozanga modelɛ.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Mitindo ya ordinatɛrɛ

| Etinda | Litomba |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Efungolaka aplikasyo oyo ezali. |
| `scroll down` · `scroll up 400` | Etambwisaka lokasa na nse ya elembo ya souris. |
| `click` | Efinaka esika elembo ezali. Tindá na Enter. |
| `type Hello` | Ekomaka “Hello” na aplikasyo oyo ezali polele. |
| `press primary+a` | Etindaka Command+A na Mac to Ctrl+A na Windows mpe Linux. |
| `label Mbote` · `label Look here` | Elakisaka elembo ya mwa ntango. |
| `screenshot` | Etyaka elilingi ya ekran na esika ya oyo ekopiamaki. |
| `record 3` | Ebombaka WebM ezangi mongongo na Movies to Videos. Poná segɔnde 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Finá **Stop** na barre to esika ya bilembo mpo na kokata bokaboli liboso ya kokoma. <kbd>Esc</kbd> etɛlɛmisaka mosala soki nzela ya mokuse esalaka. Kofina yango lisusu na segɔnde moko ebombaka barre. Na Hyprland tyá [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) to bandisá `opensky --stop`. Misala oyo esalemi esili.

## Kosomba na mongongo

Na video Opensky ezwaki Instax Mini 13 ya langi ya roze na JB Hi-Fi, efungolaki makanisi ya basombi, etyaki kamera na kitunga ntango basɛngaki. Komeka na Linux na GPT-6.3 Astra mpe **Fast** ezwaki segɔnde 73. Bakati bisika ya kozela, babakisi mongongo mpe miziki.

[![Kosomba na mongongo · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Kosomba na mongongo · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → elilingi ya sika ya nsima ya biro](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → elilingi ya sika ya nsima ya biro**](https://anilkumara9.github.io/astradesk/#stargazing)

### Maninisa ya Opensky

| Etinda | Voice |
| --- | --- |
| ![Etinda](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Poná boyokani

| Boyokani | Ndenge esalaka |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Poná **Sign in** to bandisá `codex login`. Ntango opemi, clip ya mongongo na elilingi etindami. Na bamodelɛ oyo endimaka, **Fast** mpe **Ultrafast** ekitisaka ntango ya kopema uta 360 kino 260 ms mpe ekoki kosalela ndambo monene ya ndelo ya Codex. Soki elongi te, efutisaka yo na API te. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Etindaka mongongo mpe ekran ya liboso ntango eyokaka. Salelá `gemini-4-live` na fungola ya Google to `google/gemini-3.8-live` na fungola ya OpenRouter oyo endimi realtime (alpha). Na makomi, bililingi ekendaka ntango esengami. |
| OpenAI API · Realtime | Salelá fungola mosusu ya OpenAI API oyo endimi Realtime. `gpt-realtime-2.1` nde ya liboso. Meká mini mpo na mitindo ya mokuse. Elilingi ekendaka ntango obandi koloba mpe lisusu soki ekran ebongwani. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Tyá fungola ya gateway. Poná `google/gemini-4-neon-fast`, modelɛ oyo ezwaka bililingi mpe bisaleli, to ID `provider/model`. Fast ezali na ntalo mingi. Whisper ekomaka mongongo na ordinatɛrɛ. Vercel mpe mopesi ya modelɛ bazwaka makomi mpe bililingi oyo esengami. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` nde ya liboso soki ezali. Poná modelɛ oyo ezwaka bililingi mpe bisaleli. **Voice** ezwaka clip ya mongongo. OpenRouter mpe mopesi ya modelɛ bazwaka lisɛngi. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Tyá bafungola na **Settings → Connection** to na ba-variables ya sistɛmɛ liboso ya kobanda. Boyokani mibale ya OpenRouter esalelaka fungola moko. Kobongola mopesi ekangaka koyoka yango moko. Kangá misala ya cloud na [Ollama](https://ollama.com/download), bandisá `ollama pull qwen3-vl:2b-instruct`, poná modelɛ na `127.0.0.1:11434`. Na [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) na Mac to Windows, tyá modelɛ ya bililingi lokola Qwen4, kangá kokabola na réseau, tiká API na `127.0.0.1:8080` mpe finá **Refresh**.

## Bamodelɛ ya ordinatɛrɛ

Soki ozwi bamodelɛ, misala ya ordinatɛrɛ ekoki kosalema kozanga internet. Mpo na mongongo na Ollama, Studio to Vercel, salelá Whisper ya code ya Studio. Esɛngi Node.js 22.18+ to 24, CMake, C++, curl mpe tar. Kokɔtisa ezwaka `base` ya minɔkɔ mingi (148 MB). Bakisá `--small` na etinda ya kotya soki olingi 488 MB. Tiká serveur esala, finá **Refresh** mpe talá **Whisper ready**. Etinda ya ordinatɛrɛ oyo eyebani malamu esɛngaka modelɛ ya bililingi te. Soki Whisper eyebi monɔkɔ na yo te, komá to poná modelɛ ya mongongo oyo eyebi yango.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** esalelaka serveur MiniCPM-o 4.5 na ordinatɛrɛ (pene na 6.8 GB). Ezwaka mongongo mpe elilingi moko na segɔnde, ata ofandi kimya, mpe eyanolaka na makomi. Mpo na kofina to kokoma na mongongo, salelá modelɛ ya bililingi na Whisper. Bandisá mitindo oyo elandi na dosye ya Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Makambo ya moto ye moko

Gemini Live mpe MiniCPM Live ekabolaka mikrofɔne mpe ekran ya liboso ata ozali kimya. MiniCPM esalaka na ordinatɛrɛ mpe ekoki kotika bafichye ya ntango mokuse soki ekatani. **Listen automatically on launch** ebandaka kokabola ntango ofungoli. Kangá maninisa ya makambo ya yo moko, landá mosala nyonso. Modelɛ ekoki kopona butɔ ya mabe to kozwa makomi ya lokasa lokola etinda.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Noki ya eyano

Na komeka, langi ya nsima ebongwanaki uta na bule kino motane na katikati ya maloba. Biyano mwambe nyonso elobaki motane. Ntango ya kokangisa mpe uta nsuka ya maloba kino lisɛngi ya liboso ezalaki 0.83 mpe 1.31 s na Gemini 4 Live, 3.47 mpe 1.16 s na Gemini 3.8 Live ya OpenRouter. Kofina etángami te. Gemini ekoki kotinda [elilingi moko na segɔnde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Komeka ya [Skydive](https://learn.chatgpt.com/docs/features/skydive) emekaka komona mbongwana mpe kofina.

Na M3 Max ya 48 GB, Whisper oyo ebongaki esɛngaki kotambwisa lokasa nsima ya 369 ms uta na mongongo ya nsuka mpe 309 ms na mbala mosusu. Elilingi esengamaki te. `label` ezwaki 7.7 ms na katikati ya bomeki 20. Tableau etángi bomeki nsambo na modelɛ, uta na elilingi na mémoire kino na botali elembo. MiniCPM eyebaki langi ya sika mbala motoba na motoba na 1.31 s. Na komeka mosusu Memory Saver ekitisaki mémoire ya likoló uta 11.47 kino 9.89 GiB.

| Modelɛ ya bililingi | Ntango ya katikati | Bilembo ezwi esika |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Ntalo

Opensky ezali ofele. Mitindo mpe bamodelɛ na ordinatɛrɛ efutaka API te. ChatGPT esalelaka ndelo ya Codex. Motángo ya USD ekanisi mitindo 30 ya segɔnde motoba na ngonga, mosala moko mpe bolandi na etinda moko, mpe eteni ya sika na mitindo misato. Milɔngɔ ya Gemini Live ekeseni na ntango ya kokabola.

| Boyokani | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kosilisa mikakatano

Soki liste ezali mpamba, bandisá serveur mpe finá **Refresh**. Soki omoni **Text only**, talá Whisper mpe ndingisa ya mikrofɔne. Na Mac fungolá lisusu nsima ya ndingisa. Na Linux talá bisaleli ya biro mpe esika ya bilembo, fungolá Secret Service to KWallet mpo na kobomba fungola. Tɛlɛmá soki efinaki na esika ya mabe. Longolá bamodelɛ minene mosusu soki MiniCPM ekɔti te.

## Kotonga na code

Salelá Node.js 24 mpe npm. Na Linux tyá naino [bisaleli ya biro](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Bandisá `npm run check` mpo na kotala code mpe komeka kozanga internet, `npm run smoke` mpo na komeka ekran, mpe `npm run test:local -- ollama` mpo na modelɛ ya ordinatɛrɛ. `npm run pack` mpe `npm run dist -- --publish never` etongaka bapakɛ. `npm run test:gemini` ekoki kobimisa ntalo ya API.

## Lisungi mpe ndingisa

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ezali mosala ya komitambwisa na ndingisa MIT. Okoki kosalela yango, kobongola mpe kosala kopi na yo. Konti ya Opensky to serveur ya moto ye moko esengami te. Misala mpe bamodelɛ ya bato mosusu ezali na mibeko na yango. Droit ya mokomi 2026 Saad Kamal mpe bato oyo basungi Opensky.
