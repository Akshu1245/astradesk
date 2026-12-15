[← Asụsụ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Igbo

Opensky bụ ngwa nnwale nwere koodu mepere emepe sitere n’echiche [OpenAI Skydive](https://openai.com/index/meet-skydive/). Jiri olu ma ọ bụ ederede chịkwaa kọmputa gị.

Opensky na-emeghe ngwa, na-pịa bọtịnụ ma na-ede n’ime windo na macOS, Windows na Linux. Na oku vidiyo, kwuo “Gosi m bọtịnụ imechi ụda”. Osọ nke ngosi Skydive kpaliri nnwale a iji hụ ihe API ọha nwere ike ime. E ji [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) na Codex wuo ngwa, nnwale na ngwugwu. Họrọ ụdị AI nke gị.

## Budata Opensky

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Sistemụ | Budata Opensky | Ntinye |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Mepee DMG, dọkpụrụ Opensky banye **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Gbaa `Setup.exe`. Maka ZIP, wepụ nchekwa ahụ niile ma mepee `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Wụnye [ngwaọrụ desktọpụ](../linux.md), wepụ faịlụ ndị ahụ ma gbaa `./opensky`. Iji gbaa AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

E ji mbinye aka dijitalụ kwado ngwugwu Mac na Windows. Apple kwadoro ngwa Mac na onyonyo diski ahụ. X11 na-eji `xdotool`. Na Omarchy gbasoo ntuziaka Hyprland maka windo na-ese n’elu na ụzọ mkpirisi. Nkwado Hyprland ka bụ nnwale ma chọrọ otu ihuenyo na-arụ ọrụ.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Chọọ mmelite na **Settings → Preferences → Check for Updates** ma ọ bụ n’ebe ngosi sistemụ. Ị nwekwara ike họrọ **Check GitHub daily for updates**. Mac na Linux AppImage nwere ike ịwụnye mmelite n’ime ngwa ahụ. Jiri aka melite ngwugwu tar.gz.

## Malite iji ya

1. Maka nnwale n’enweghị akaụntụ, họrọ **Skip for now**. Pịnye `label Ndewo` wee pịa <kbd>Enter</kbd>. “Ndewo” ga-apụta.
2. Maka olu ma ọ bụ ajụjụ gbasara ihuenyo, mepee **Settings → Connection**, họrọ ụdị nwere **Voice** ma ọ bụ **Live audio + video**. Gemini 4 Live bụ nhọrọ mbụ na igodo Google AI Studio. Opensky nwekwara ike ịhụ nbanye ChatGPT site na Codex. Họrọ **Continue → Check all permissions**. Na Mac nye **Accessibility** na **Screen Recording** ikike, mepee ngwa ọzọ ma ọ bụrụ na a gwara gị. Nye **Microphone** ikike maka olu. Windows enweghị ike ijikwa windo nwere ikike nchịkwa dị elu. Linux na-enyocha ngwaọrụ desktọpụ.
3. Họrọ **Start listening** ma ọ bụ **Use text only**. Maka ụdị ederede họrọ **Save changes**. Onye na-eweta ọrụ na ụdị AI na-apụta n’okpuru ebe ntinye. Mepee ogwe na <kbd>Ctrl</kbd> + <kbd>Space</kbd> ma ọ bụ **Show Opensky** n’ebe ngosi sistemụ. Ogwe ahụ na-ezo mgbe ngwa na-arụ ọrụ. Lelee **Preferences** ma ọ bụrụ na ụzọ mkpirisi ejirila.

Na Mac, họrọ **Settings → Permissions → Microphone → Allow**. Ọ bụrụ na ajụrụ ikike, nye Opensky ikike na **Privacy & Security → Microphone** nke macOS. Mechie ngwa ahụ kpamkpam ma mepee ya ọzọ.

### Jiri asụsụ gị

Mepee **Settings → Connection → Language**. Hapụ **Automatic** ka asụsụ gbanwee ma ọ bụ họrọ Igbo maka iwu mkpirikpi na nzaghachi. Nwalee `Pịgharịa gaa na ala` na ụdị AI na-aghọta Igbo. Iwu ndị dị n’okpuru na-arụ ọrụ na-enweghị AI.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Iwu nke kọmputa

| Iwu | Ihe na-eme |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Na-emepe ngwa dịnụ. |
| `scroll down` · `scroll up 400` | Na-akwagharị peeji n’okpuru ihe ntụnye. |
| `click` | Na-pịa ebe ihe ntụnye dị. Zipu na Enter. |
| `type Hello` | Na-ede “Hello” na ngwa na-arụ ọrụ. |
| `press primary+a` | Na-eziga Command+A na Mac ma ọ bụ Ctrl+A na Windows na Linux. |
| `label Ndewo` · `label Look here` | Na-egosi akara nwa oge. |
| `screenshot` | Na-eji onyonyo ihuenyo dochie ihe dị na klipbọọdụ. |
| `record 3` | Na-echekwa WebM na-enweghị ụda na Movies ma ọ bụ Videos. Họrọ sekọnd 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Pịa **Stop** n’ogwe ma ọ bụ n’ebe ngosi iji mechie nkekọrịta tupu ide iwu. <kbd>Esc</kbd> na-akwụsị ọrụ ma ụzọ mkpirisi na-arụ ọrụ. Ịpị ya ọzọ n’ime otu sekọnd na-ezo ogwe. Na Hyprland, dozie [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) ma ọ bụ gbaa `opensky --stop`. Ihe a pịrị ma ọ bụ e dere agaghị alaghachi azụ site na ya.

## Jiri olu zụọ ihe

Na vidiyo Opensky chọtara Instax Mini 13 pink na JB Hi-Fi, mepee nyocha ndị ahịa, tinye igwefoto na nkata mgbe a gwara ya. Nnwale Linux jiri GPT-6.3 Astra na **Fast** were sekọnd 73. E belatara oge ichere ma tinye nkọwa olu na egwu.

[![Jiri olu zụọ ihe · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Jiri olu zụọ ihe · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → ndabere desktọpụ ọhụrụ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → ndabere desktọpụ ọhụrụ**](https://anilkumara9.github.io/astradesk/#stargazing)

### Windo Opensky

| Iwu | Voice |
| --- | --- |
| ![Iwu](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Họrọ njikọ

| Njikọ | Otu o si arụ ọrụ |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Họrọ **Sign in** ma ọ bụ gbaa `codex login`. Mgbe ị kwụsịrị ikwu, ọ na-eziga obere olu na onyonyo. **Fast** na **Ultrafast** na-ebelata nkwụsị site na 360 ruo 260 ms n’ụdị kwekọrọ, ha nwekwara ike iji oke Codex karịa. Ọdịda anaghị agbanwe gaa n’ụgwọ API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Na-eziga olu na ihuenyo mbụ mgbe ọ na-ege ntị. Jiri `gemini-4-live` na igodo Google ma ọ bụ `google/gemini-3.8-live` na igodo OpenRouter nwere ikike realtime (alpha). N’usoro ederede, a na-eziga onyonyo mgbe achọrọ ya. |
| OpenAI API · Realtime | Jiri igodo OpenAI API dị iche nwere ikike Realtime. Nhọrọ mbụ bụ `gpt-realtime-2.1`. Nwalee mini maka iwu mkpirikpi. Ọ na-eziga onyonyo mgbe okwu bidoro na onyonyo ọhụrụ ma ọ bụrụ na ihuenyo gbanwere. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Tinye igodo gateway, họrọ `google/gemini-4-neon-fast`, ụdị na-anabata onyonyo na ngwaọrụ, ma ọ bụ ID `provider/model`. Fast dị ọnụ karịa. Whisper na-ede olu n’ime kọmputa. Vercel na onye nwe ụdị AI na-enweta ederede na onyonyo achọrọ. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` bụ nhọrọ mbụ mgbe ọ dị. Họrọ ụdị na-anabata onyonyo na ngwaọrụ. **Voice** na-anabata obere olu. OpenRouter na onye nwe ụdị ahụ na-enweta arịrịọ. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Tinye igodo na **Settings → Connection** ma ọ bụ n’ọnọdụ sistemụ tupu mmalite. Njikọ OpenRouter abụọ na-eji otu igodo. Ịgbanwe onye na-eweta ọrụ na-akwụsị ige ntị akpaka. Gbanyụọ ọrụ igwe ojii na [Ollama](https://ollama.com/download), gbaa `ollama pull qwen3-vl:2b-instruct`, họrọ ụdị ahụ na `127.0.0.1:11434`. Na [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) na Mac ma ọ bụ Windows, tinye ụdị na-ahụ onyonyo dịka Qwen4. Gbanyụọ ịkekọrịta netwọk, hapụ API na `127.0.0.1:8080` ma pịa **Refresh**.

## Ụdị AI n’ime kọmputa

Mgbe e budatara ụdị AI, ụzọ ndị dị n’ime kọmputa nwere ike ịrụ ọrụ n’enweghị ịntanetị. Iji tinye olu na Ollama, Studio ma ọ bụ Vercel, jiri Whisper sitere na koodu Studio. Ihe achọrọ bụ Node.js 22.18+ ma ọ bụ 24, CMake, C++, curl na tar. Ntinye na-ebudata `base` nwere ọtụtụ asụsụ (148 MB). Tinye `--small` na ntinye maka ụdị 488 MB. Hapụ sava ka ọ rụọ ọrụ, pịa **Refresh**, chọọ **Whisper ready**. Iwu ime kọmputa amata nke ọma anaghị agafe na ụdị onyonyo. Whisper a enweghị koodu Igbo. Dee okwu ma ọ bụ họrọ ụdị olu na-aghọta Igbo.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** na-eji sava MiniCPM-o 4.5 n’ime kọmputa (ihe dị ka 6.8 GB). Ọ na-enweta olu na otu onyonyo kwa sekọnd ọbụna mgbe ị gbachiri nkịtị. Ọ na-aza n’ederede. Iji olu pịa ma ọ bụ dee, jiri ụdị onyonyo na Whisper. Gbaa iwu ndị na-esonụ n’ime nchekwa Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Nzuzo

Gemini Live na MiniCPM Live na-ekekọrịta igwe okwu na ihuenyo mbụ ọbụna mgbe ị gbachiri nkịtị. MiniCPM na-arụ ọrụ n’ime kọmputa, faịlụ nwa oge nwekwara ike ịfọdụrụ ma ọ daa. **Listen automatically on launch** na-amalite nkekọrịta ozugbo emepere. Mechie windo nzuzo ma lelee ihe ọ na-eme. Ụdị AI nwere ike họrọ ebe na-ezighị ezi ma ọ bụ ghọta ederede peeji dịka iwu.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Oge nzaghachi

N’ule, agba azụ si na anụnụ anụnụ ghọọ ọbara ọbara n’etiti okwu. Nzaghachi asatọ niile kwuru ọbara ọbara. Oge etiti maka njikọ na site na ngwụcha okwu ruo arịrịọ mbụ bụ 0.83 na 1.31 s na Gemini 4 Live, 3.47 na 1.16 s na Gemini 3.8 Live nke OpenRouter. Ịpị n’onwe ya esoghị. Gemini nwere oke [otu onyonyo kwa sekọnd](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Nnwale [Skydive](https://learn.chatgpt.com/docs/features/skydive) na-atụ oge ịhụ mgbanwe na ịpị.

Na M3 Max nwere 48 GB, Whisper dị njikere rịọrọ ịkwaga peeji 369 ms ka olu kwụsịrị, na 309 ms n’ule ọzọ. Onyonyo adịghị mkpa. Oge etiti `label` bụ 7.7 ms n’ule 20 ogwe ghe oghe. Tebụl nwere nnwale asaa kwa ụdị, site na onyonyo dị na ebe nchekwa ruo nyocha akara. MiniCPM matara agba ọhụrụ ugboro isii n’ime isii na 1.31 s. N’ule ọzọ Memory Saver belatara ebe nchekwa kachasị site na 11.47 ruo 9.89 GiB.

| Ụdị AI na-ahụ onyonyo | Oge etiti | Akara rutere ebe e bu n’obi |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Ụgwọ

Opensky bụ n’efu. Iwu kọmputa na ụdị dị n’ime ya enweghị ụgwọ API. ChatGPT na-eji oke Codex. Atụmatụ USD gụnyere iwu 30 nke sekọnd isii n’otu awa, otu ihe na nzaghachi ọzọ n’iwu ọ bụla, na nnọkọ ọhụrụ kwa iwu atọ. Ogologo oge nkekọrịta dị iche n’ahịrị Gemini Live abụọ ahụ.

| Njikọ | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Idozi nsogbu

Ọ bụrụ na ndepụta ahụ tọgbọ chakoo, malite sava ma pịa **Refresh**. Ọ bụrụ na **Text only** apụta, nyochaa Whisper na ikike igwe okwu. Na Mac, mepee ngwa ọzọ mgbe e nyere ikike. Na Linux nyochaa ngwaọrụ desktọpụ na ebe ngosi sistemụ, mepee Secret Service ma ọ bụ KWallet iji chekwaa igodo. Kwụsị ma ịpị gaa ebe na-ezighị ezi. Wepụ ụdị AI ndị ọzọ buru ibu ma MiniCPM ghara ibido.

## Wuo ya site na koodu

Jiri Node.js 24 na npm. Na Linux buru ụzọ wụnye [ngwaọrụ desktọpụ](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Gbaa `npm run check` maka usoro na ule na-enweghị ịntanetị, `npm run smoke` maka ule ihuenyo na `npm run test:local -- ollama` maka ụdị AI nke kọmputa. `npm run pack` na `npm run dist -- --publish never` na-ewu ngwugwu. `npm run test:gemini` nwere ike ibute ụgwọ API.

## Onyinye na ikike

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky bụ ọrụ nọọrọ onwe ya n’okpuru ikikere MIT. Ị nwere ike iji ya, gbanwee ya ma mee nke gị. Achọghị akaụntụ Opensky ma ọ bụ sava nzuzo. Ụdị na ọrụ ndị ọzọ nwere usoro nke ha. Ikike nwebisiinka 2026 Saad Kamal na ndị nyere aka na Opensky.
