[← Mga wika](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Filipino

[I-download](#download) · [Pagsisimula](#quick-start) · [Piliin ang koneksyon at modelo](#connections) · [Patakbuhin sa sariling computer](#local) · [Bilis ng pagtugon](#latency) · [Gastos](#costs) · [I-build mula sa source](#build-from-source)

Ang Opensky ay eksperimental na open-source app para kontrolin ang desktop sa macOS, Windows at Linux gamit ang boses o teksto. Sa video call, subukang sabihin “Ituro ang mute button.” Sa gallery, “I-download ang larawang may mga singsing.” Nakapagbubukas ito ng app, nakakapag-click at type kahit magkaibang window ang gamit. Hango ito sa bilis ng demo ng [OpenAI Skydive](https://openai.com/index/meet-skydive/) at ginawa para subukan kung gaano kabilis ang tugon gamit ang mga pampublikong API. Ginamit ang [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) sa Codex para sa app, mga test at package para sa tatlong platform. Ikaw ang pipili ng modelong gagamitin.

<a id="download"></a>

## I-download

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Gamitin ang **Settings → Preferences → Check for Updates** o ang system tray. Opsyonal ang **Check GitHub daily for updates**. Puwedeng mag-update sa loob ng app sa Mac at Linux AppImage. Manu-manong i-update ang `tar.gz`.

| OS | I-download | Pag-install |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Buksan ang DMG at i-drag ang Opensky sa **Applications**. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Patakbuhin ang installer. Kung ZIP ang gamit, i-extract ang buong folder at buksan ang `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Para sa AppImage `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · I-install ang [desktop tools](../linux.md), i-extract ang archive at patakbuhin ang `./opensky`. |

May digital signature ang mga download para sa Mac at Windows. Na-notaryo rin ng Apple ang Mac app at disk image. Eksperimental ang Omarchy / Hyprland at kailangan ng iisang aktibong display. Gumagamit ang X11 ng `xdotool`.

## Pamimili gamit ang boses

Hiniling ko sa Opensky na hanapin ang pink na Instax Mini 13 sa JB Hi-Fi, buksan ang mga review, at ilagay ang camera sa cart bago huminto. May caption ang 33 segundong video. Tumagal ng 73 segundo ang aktuwal na gawain sa Linux gamit ang ChatGPT at GPT-6.3 Astra **Fast**. Pinaikli ko ang mga paghihintay at nilagyan ng sintetikong voiceover at musika. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Pamimili gamit ang boses](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Demo sa desktop · 3 minuto 40 segundo · 2048 → LibreOffice → Excalidraw → wallpaper](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Demo sa desktop · 3 minuto 40 segundo · 2048 → LibreOffice → Excalidraw → wallpaper](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Pagsisimula

Subukan nang walang account. Piliin ang **Skip for now**, i-type ang `label Kumusta`, at pindutin ang <kbd>Enter</kbd>. May lalabas na pansamantalang label sa screen.

1. Para magsalita o magtanong tungkol sa screen, buksan ang **Connection**. Kung may Google AI Studio key, unang gagamitin ang **Gemini 4 Live**. Matutukoy rin ang provider na na-configure na o ang ChatGPT login sa Codex. Para sa boses, hanapin ang modelong may **Voice** o **Live audio + video**.
2. Piliin ang **Continue → Check all permissions**. Sa Mac, payagan ang **Accessibility** at **Screen Recording** at buksang muli ang app kung kailangan. Sa Windows, hindi nito makokontrol ang mga window na tumatakbo bilang administrator. Sa Linux, sinusuri ang desktop tools. Payagan ang **Microphone** para sa boses.
3. Piliin ang **Start listening** o **Use text only**. Para sa text model piliin ang **Save changes**. Nasa ilalim ng input ang modelo at mababago ito sa **Settings → Connection**. Pindutin ang <kbd>Ctrl</kbd> + <kbd>Space</kbd> o piliin ang **Show Opensky** sa system tray. Tumatabi ang bar habang kumikilos ang Opensky. Tingnan ang **Preferences** kung may kaparehong shortcut.

Sa Mac, piliin ang **Settings → Permissions → Microphone → Allow**. Kung tinanggihan ang access, payagan ang Opensky sa **Privacy & Security → Microphone** ng macOS, saka isara nang tuluyan at buksang muli ang app.

> [!IMPORTANT]
> Piliin ang **Stop** sa bar o tray para tapusin ang session. Kung gumagana ang global shortcut, pindutin ang <kbd>Esc</kbd> para ihinto ang gawain at ulitin sa loob ng isang segundo para itago ang bar. Sa Hyprland, gamitin ang `opensky --stop` o italaga ito sa <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Patuloy na ibinabahagi ng Gemini Live at MiniCPM Live ang mikropono at pangunahing screen kahit tahimik.** Lokal ang proseso ng MiniCPM. Kapag naka-on ang **Listen automatically on launch**, magsisimula agad ang pagbabahagi sa pagbukas. Isara ang mga pribadong window at bantayan ang mga aksyon. Hindi binabawi ng **Stop** ang click o input na naisagawa na.

[Opensky · Security](../../SECURITY.md)

### Gamitin ang sariling wika

Buksan ang **Settings → Connection → Language**. Piliin ang **Automatic** kung nagpapalit-palit ng wika, o Filipino para sa maiikling utos at tugon. I-type ang `Mag-scroll pababa` · `Mag-scroll pataas` · `Buksan ang calculator` · `Buksan ang browser` para patakbuhin ito nang lokal. Nakadepende sa modelo ang mas kumplikadong utos at pagsasalita.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Mga screenshot

Galing sa macOS ang mga screenshot at halimbawa lang ang data. Iba-iba ang pagsuri ng permiso sa bawat desktop. Sa **Preferences** puwedeng baguhin ang shortcut, bilis ng mouse, at mga sariling tagubilin.

| Pagsisimula | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Piliin ang koneksyon at modelo

| **Settings → Connection** | Piliin ang koneksyon at modelo | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Mag-sign in sa Codex gamit ang ChatGPT. Ipinapadala ang voice clip at screenshot sa paghinto ng pagsasalita. Pumili ng modelong **Voice**. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Ini-stream ang audio at pagbabago sa screen. Default ang `gemini-4-live`. Nagpapadala lang ng larawan kapag kailangan sa text-only mode. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Default ang `gpt-realtime-2.1`. Para sa maiikling utos, subukan ang mini. May screenshot sa pagsisimula ng pagsasalita at panibago kung nagbago ang screen nang huminto ka. Hiwalay ang singil sa ChatGPT. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Nagpapadala ng text at screenshot kung kailangan. Mas mataas ang presyo ng default na `google/gemini-4-neon-fast`. Pumili ng modelong tumatanggap ng larawan at tool calls o maglagay ng `provider/model`. Lokal ang transcription ng Whisper. Natatanggap ng Vercel at model provider ang text at screenshot. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Default ang `google/gemini-4-neon` kung available. Pumili ng modelong sumusuporta sa larawan at tool calls. Hanapin ang **Voice** para sa audio. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

Para sa ChatGPT, piliin ang **Sign in** o gamitin ang `codex login`. Nananatiling handa ang Codex. Sa mga suportadong modelo, pinaiikli ng **Fast** at **Ultrafast** ang paghintong nagtatapos sa utos mula 360 ms hanggang 260 ms, at mas maraming quota ang maaaring magamit. Piliin ang **Use Codex settings** kung humihinto ka habang nagsasalita. Kapag nabigo ang request, hindi lilipat sa API billing. Ilagay ang key sa settings o itakda ang `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` o `OPENAI_API_KEY` bago magbukas. Iisang key ang gamit ng dalawang koneksyong OpenRouter. Kapag lumipat ng provider, naka-off muna ang awtomatikong pakikinig.

<a id="local"></a>

## Patakbuhin sa sariling computer

- **Ollama.** Buksan ang Ollama, patakbuhin ang `ollama pull qwen3-vl:2b-instruct`, at piliin ang modelo sa **Settings → Connection**. Default ang `127.0.0.1:11434`. I-off ang cloud features ng Ollama para gumana nang offline.
- **MonstarX Studio.** Mag-load ng modelong tumatanggap ng larawan sa Studio sa Mac o Windows, i-off ang network sharing at gamitin ang lokal na API sa port `8080`. Sa Opensky, piliin ang **MonstarX Studio**, pindutin ang **Refresh**, at i-save. Sa Studio 0.6.0, i-off ang **Memory Saver** para sa mga larawan.
- **Whisper.** Kailangan ng Node.js 22.18+ o 24, CMake, C++ toolchain, curl at tar ang mga utos sa ibaba. Ang multilingual `base` ay 148 MB; idagdag ang `--small` sa setup para sa 488 MB na modelo. Patakbuhin ang server, piliin ang **Refresh**, at hanapin ang **Whisper ready**. Kapag eksaktong tumugma ang transcript sa built-in na utos, walang screenshot o tawag sa vision model. Puwedeng mamali ang pagkakarinig ng Whisper, kaya panatilihing abot ang **Stop**.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Gamitin ang sumusunod sa source folder ng Studio. Mga 6.8 GB ang model files. Piliin ang **MiniCPM Live** para magtanong tungkol sa screen at makatanggap ng text na sagot. Isang segundo ng audio at isang JPEG ang ipinapadala sa lokal na server kahit tahimik. Para kumilos sa desktop, gumamit ng vision model at Whisper. Isinasara ng **Stop** ang session at inaalis ang modelo sa memory kapag may `--memory-saver`. Ihinto ang server gamit ang <kbd>Ctrl</kbd> + <kbd>C</kbd>.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Bilis ng pagtugon

Isinulat ko kung kailan kumukuha ng screenshot ang app, kung bakit sabay-sabay na mintis sa isang checkbox ang ilang modelo, at kung ano ang nakita ko sa live na audio at video. [Artikulo tungkol sa app](https://saadkamal.github.io/opensky/inside-opensky/)

Nakikinig at tumitingin ang Skydive habang kumikilos. Wala akong nahanap na pampublikong OpenAI API para sa buong desktop session. Patuloy na nakakatanggap ng updates ang Gemini Live, hanggang isang frame bawat segundo. Tinitingnan muna ng Opensky kung built-in ang utos at saka kumukuha ng screenshot kung kailangan.

Sa test, nagbago mula asul hanggang pula ang simulated na screen sa gitna ng pagsasalita. Pula ang sagot sa lahat ng walong run. Ang median ng pagkonekta ng Gemini 4 Live at Gemini 3.8 Live ay 0.83 at 3.47 segundo. Mula matapos ang boses hanggang unang action request, 1.31 at 1.16 segundo. Gumamit ng sintetikong boses at totoong API. Huminto ang timer bago mag-click o mag-type.

Sa 48 GB M3 Max, umabot ng 369 ms at 309 ms sa pag-ulit ang scroll request gamit ang handa nang Whisper at walang screenshot. Nasa table ang median mula sa imaheng nasa memory hanggang sa pag-verify ng lokasyon sa pitong control, pati ang bilang ng tama. Kasama sa oras ang sumablay na pagtatangka.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

Tama ang bagong kulay sa lahat ng anim na warm trial ng MiniCPM Live, na may 1.31 segundong median na text reply. Sa hiwalay na test, ibinaba ng **Memory Saver** ang nasukat na pinakamataas na memory mula 11.47 GiB sa 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Gastos

Libre ang Opensky. Walang bayad sa API ang mga built-in na utos at lokal na modelo. Ginagamit ng ChatGPT ang limit ng Codex. Ang tantiyang USD ay para sa 30 utos na tig-6 segundo kada oras, isang aksyon at follow-up bawat utos, at bagong session kada tatlong utos. Pareho ang bilang ng utos sa dalawang tantiya ng Gemini Live at magkaiba ang tagal ng pagbabahagi.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Mga built-in na utos

Pindutin muna ang **Stop** kung naka-share pa ang screen o mikropono. I-type ang `open calculator`, `open files`, o `open browser` para buksan ang available na app. Ang `scroll down`, `scroll up 400`, at `scroll down a little` ay nag-i-scroll sa may pointer.

Subukan din ang `next tab`, `zoom in`, `open downloads`, `select all`, at `bold the selection`. Isumite ang `click` gamit ang <kbd>Enter</kbd> para mag-click sa pointer. Nagta-type ang `type Hello` sa aktibong app. Ang `press primary+a` ay Command+A sa Mac o Ctrl+A sa Windows at Linux. May pansamantalang label ang `label Look here`.

Pinapalitan ng `screenshot` ng larawan ang laman ng clipboard. Nagsa-save ang `record 3` ng tahimik na WebM sa Movies o Videos. Puwedeng 1–15 segundo. Sa 20 pagsubok gamit ang `label` sa Apple Silicon Mac na bukas na ang bar, 7.7 ms ang median at 10.1 ms ang ika-95 percentile bago mag-refresh ang screen.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Kapag may problema

Subukan ang focus at display scaling sa isang blangkong dokumento kung mali ang click. Umaasa ang Hyprland sa XWayland, `grim`, `wtype`, at `wlrctl`. Hindi pa kontrolado ang ibang Wayland desktop. Sa Linux, kailangan ng status notifier para sa tray, at Secret Service o KWallet para makapag-save ng key. Kung walang modelo, simulan ang lokal na server at pindutin ang **Refresh**. Sa **Text only**, suriin ang Whisper. Subukan muna ang stop shortcut sa Omarchy at tumakbo bilang regular na user.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## I-build mula sa source

Gamitin ang Node.js 24 at npm. Sa Linux, i-install muna ang [desktop tools](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Ang `npm run check` ay para sa format at offline tests, ang `npm run smoke` sa hiwalay na graphical test na may sintetikong screen, ang `npm run pack` sa app na wala pang installer, at ang `npm run dist` sa mga installer at archive. Sinusubok ng `npm run test:local -- ollama` ang lokal na modelo. Ang `npm run test:gemini` ay tumatawag ng totoong API at maaaring maningil.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Independiyenteng proyekto ang Opensky. Puwede itong gamitin, baguhin, at i-fork sa ilalim ng [MIT license](../../LICENSE). Walang kailangang Opensky account o pribadong backend. May sariling terms ang mga modelo at serbisyo ng ibang partido. [Mga kredito sa benchmark](../../demo/README.md#credits).

© 2026 Saad Kamal
