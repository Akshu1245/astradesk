[← Àwọn èdè](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Yorùbá

Opensky jẹ́ ètò àdánwò olókóòdù ṣíṣí tó dá lórí èrò [OpenAI Skydive](https://openai.com/index/meet-skydive/). Darí kọ̀ǹpútà rẹ pẹ̀lú ohùn tàbí ọ̀rọ̀ kíkọ.

Opensky ń ṣí ètò, ó ń tẹ bọ́tìnì, ó sì ń kọ ọ̀rọ̀ nínú fèrèsé macOS, Windows àti Linux. Nígbà ìpè fídíò, sọ pé “Fi bọ́tìnì ìdákẹ́jẹ hàn mí”. Ìyára àpẹẹrẹ Skydive ló mú kí a dán ohun tí API gbogbo ènìyàn lè ṣe wò. A kọ ètò, ìdánwò àti àpò ìfisílẹ̀ pẹ̀lú [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) nínú Codex. Ìwọ ló yan àwòṣe.

## Ìgbàsílẹ̀

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Ètò kọ̀ǹpútà | Ìgbàsílẹ̀ | Fífi sí ẹ̀rọ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Ṣí DMG, fa Opensky sí **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Ṣí `Setup.exe`. Fún ZIP, tú gbogbo àpò fáìlì náà, ṣí `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Fi [irinṣẹ́ ojú iṣẹ́](../linux.md) sí ẹ̀rọ, tú àpò fáìlì, ṣiṣẹ́ `./opensky`. Láti ṣiṣẹ́ AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

A fọwọ́ sí àpò Mac àti Windows. Apple fìdí ètò Mac àti àwòrán disiki rẹ̀ múlẹ̀. X11 ń lo `xdotool`. Fún Omarchy, tẹ̀lé ìtọ́sọ́nà Hyprland fún igi tó máa dúró lókè àti àwọn abuja. Hyprland jẹ́ àdánwò, ó sì nílò ìbojú kan tó ń ṣiṣẹ́.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Ṣàyẹ̀wò àtúnṣe ní **Settings → Preferences → Check for Updates** tàbí ní àgbègbè àmì ètò. O lè tan **Check GitHub daily for updates** tí o bá fẹ́. Lórí Mac àti Linux AppImage, o lè fi àtúnṣe sí ẹ̀rọ láti inú ètò náà. Ṣe àtúnṣe àpò tar.gz fúnra rẹ.

## Bí a ṣe bẹ̀rẹ̀

1. Fún ìdánwò láìsí àkọọ́lẹ̀, yan **Skip for now**. Kọ `label Ẹ káàbọ̀`, tẹ <kbd>Enter</kbd>. Ìkíni náà yóò hàn.
2. Fún ohùn tàbí ìbéèrè nípa ìbojú, ṣí **Settings → Connection**. Yan àwòṣe tí ó ní **Voice** tàbí **Live audio + video**. Pẹ̀lú kọ́kọ́rọ́ Google AI Studio, Gemini 4 Live ni àkọ́kọ́. Opensky tún lè rí ìwọlé ChatGPT nínú Codex. Yan **Continue → Check all permissions**. Lórí Mac, fún **Accessibility** àti **Screen Recording** láṣẹ, ṣí Opensky padà tí a bá ní kí o ṣe bẹ́ẹ̀. Fún **Microphone** láṣẹ fún ohùn. Windows kò lè darí fèrèsé tí a ṣí bí alákóso. Linux máa ṣàyẹ̀wò irinṣẹ́ ojú iṣẹ́.
3. Yan **Start listening** tàbí **Use text only**. Fún àwòṣe ọ̀rọ̀ kíkọ, tẹ **Save changes**. Olùpèsè àti àwòṣe yóò hàn lábẹ́ ibi tí o ti ń kọ. Ṣí igi pẹ̀lú <kbd>Ctrl</kbd> + <kbd>Space</kbd> tàbí **Show Opensky** ní àgbègbè àmì ètò. Igi náà a fara pamọ́ nígbà iṣẹ́. Wo **Preferences** bí abuja bá bá ètò míì jà.

Lórí Mac, yan **Settings → Permissions → Microphone → Allow**. Bí a kò bá fún un láṣẹ, gba Opensky láàyè ní **Privacy & Security → Microphone** nínú macOS, jáde kúrò nínú ètò náà pátápátá, kí o sì ṣí i padà.

### Lo èdè rẹ

Ṣí **Settings → Connection → Language**. Yan **Automatic** fún yíyí èdè, tàbí yan Yorùbá fún àṣẹ ohùn kúkúrú àti ìdáhùn. Kọ `Yi lọ sí ìsàlẹ̀` láti yí ojú ìwé lọ láìlo àwòṣe. Ìbéèrè tó jinlẹ̀ nílò àwòṣe tó mọ Yorùbá.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Àṣẹ inú kọ̀ǹpútà

| Àṣẹ | Àbájáde |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ṣí ètò tó wà lórí ẹ̀rọ. |
| `scroll down` · `scroll up 400` | Yí ojú ìwé lọ lábẹ́ atọ́ka. |
| `click` | Tẹ ibi tí atọ́ka wà. Fi Enter ránṣẹ́. |
| `type Hello` | Kọ “Hello” nínú ètò tó ń ṣiṣẹ́. |
| `press primary+a` | Fi Command+A ránṣẹ́ lórí Mac tàbí Ctrl+A lórí Windows àti Linux. |
| `label Ẹ káàbọ̀` · `label Look here` | Fi àmì ìgbà díẹ̀ hàn. |
| `screenshot` | Fi àwòrán ìbojú rọ́pò ohun tí a ṣe ẹ̀dà rẹ̀. |
| `record 3` | Fi WebM tí kò ní ohùn pamọ́ sí Movies tàbí Videos. Yan ìṣẹ́jú àáyá 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tẹ **Stop** lórí igi tàbí ní àgbègbè àmì ètò láti parí pínpín kí o tó kọ àṣẹ. <kbd>Esc</kbd> dá iṣẹ́ dúró bí abuja bá ṣiṣẹ́. Tẹ̀ ẹ́ lẹ́ẹ̀kejì láàárín ìṣẹ́jú àáyá kan láti bo igi. Lórí Hyprland ṣètò [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) tàbí ṣiṣẹ́ `opensky --stop`. Ìṣe tó ti ṣẹlẹ̀ kò padà sẹ́yìn.

## Rírà pẹ̀lú ohùn

Nínú fídíò Opensky rí Instax Mini 13 aláwọ̀ pínkì ní JB Hi-Fi, ó ṣí àyẹ̀wò àwọn oníbàárà, ó sì fi kámẹ́rà sínú agbọ̀n nígbà tí a ní kó ṣe bẹ́ẹ̀. Ìdánwò Linux pẹ̀lú GPT-6.3 Astra àti **Fast** gba ìṣẹ́jú àáyá 73. A gé ìdúró kúrò, a fi ohùn ìtàn àti orin kún un.

[![Rírà pẹ̀lú ohùn · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Rírà pẹ̀lú ohùn · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → àwòrán ẹ̀yìn ojú iṣẹ́ tuntun](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → àwòrán ẹ̀yìn ojú iṣẹ́ tuntun**](https://anilkumara9.github.io/astradesk/#stargazing)

### Àwọn fèrèsé Opensky

| Àṣẹ | Voice |
| --- | --- |
| ![Àṣẹ](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Yan ìsopọ̀

| Ìsopọ̀ | Bí ó ṣe ń ṣiṣẹ́ |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Yan **Sign in** tàbí ṣiṣẹ́ `codex login`. Ó rán ohùn díẹ̀ àti àwòrán lẹ́yìn tí o sinmi. Lórí àwòṣe tó bá mu, **Fast** àti **Ultrafast** dín ìsinmi láti 360 sí 260 ms, wọ́n sì lè lo ìpín Codex tó pọ̀ sí i. Bí ìbéèrè bá kùnà, kò yí padà sí API tí a ń sanwó fún. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Ó ń rán ohùn àti ìbojú àkọ́kọ́ nígbà tó ń tẹ́tí sí ọ. Lo `gemini-4-live` pẹ̀lú kọ́kọ́rọ́ Google tàbí `google/gemini-3.8-live` pẹ̀lú kọ́kọ́rọ́ OpenRouter tó ní realtime (alpha). Fún ọ̀rọ̀ kíkọ nìkan, ó ń rán àwòrán nígbà tó bá yẹ. |
| OpenAI API · Realtime | Lo kọ́kọ́rọ́ OpenAI API ọ̀tọ̀ tó ní Realtime. Àkọ́kọ́ ni `gpt-realtime-2.1`. Dán mini wò fún àṣẹ kúkúrú. Ó ń rán àwòrán nígbà tí o bẹ̀rẹ̀ sí í sọ̀rọ̀ àti àwòrán míì bí ìbojú bá yí padà. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Fi kọ́kọ́rọ́ gateway sí i, yan `google/gemini-4-neon-fast`, àwòṣe àwòrán tó ń pe irinṣẹ́, tàbí ID `provider/model`. Iye Fast ga. Whisper ń yí ohùn padà sí ọ̀rọ̀ kíkọ nínú kọ̀ǹpútà rẹ. Vercel àti olùpèsè àwòṣe gba ọ̀rọ̀ àti àwòrán tó yẹ. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` ni àkọ́kọ́ bí ó bá wà. Yan àwòṣe tó gba àwòrán àti ìpè irinṣẹ́. **Voice** lè gba ohùn díẹ̀. OpenRouter àti olùpèsè àwòṣe gba ìbéèrè náà. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Fi kọ́kọ́rọ́ sí **Settings → Connection** tàbí ṣètò àwọn oníyípadà ṣáájú ìbẹ̀rẹ̀. Ìsopọ̀ OpenRouter méjèèjì ń lo kọ́kọ́rọ́ kan. Yíyí olùpèsè mú ìgbọ́ran aládàáṣiṣẹ́ dúró. Pa iṣẹ́ cloud ti [Ollama](https://ollama.com/download), ṣiṣẹ́ `ollama pull qwen3-vl:2b-instruct`, yan àwòṣe ní `127.0.0.1:11434`. Nínú [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) lórí Mac tàbí Windows, gbé àwòṣe àwòrán bí Qwen4 wọlé. Pa pínpín nẹ́tíwọ́kì, fi API sí `127.0.0.1:8080`, tẹ **Refresh**.

## Àwòṣe inú kọ̀ǹpútà

Lẹ́yìn ìgbàsílẹ̀ àwòṣe, wọ́n lè ṣiṣẹ́ láìsí ayélujára. Fún ohùn nínú Ollama, Studio tàbí Vercel, lo Whisper láti inú kóòdù Studio. Node.js 22.18+ tàbí 24, CMake, C++, curl àti tar ṣe pàtàkì. Ìfisílẹ̀ gba `base` èdè púpọ̀ (148 MB). Fi `--small` kún àṣẹ ìfisílẹ̀ fún 488 MB. Jẹ́ kí olupin ṣiṣẹ́, tẹ **Refresh**, wá **Whisper ready**. Àṣẹ inú kọ̀ǹpútà tí a mọ̀ dáadáa kò nílò àwòṣe àwòrán. Tí Whisper kò bá mọ èdè rẹ, kọ̀wé tàbí yan àwòṣe ohùn tó mọ̀ ọ́n.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** ń lo olupin MiniCPM-o 4.5 lórí kọ̀ǹpútà (nǹkan bí 6.8 GB). Ó ń gba ohùn àti àwòrán kan ní ìṣẹ́jú àáyá kọ̀ọ̀kan bí o tilẹ̀ dákẹ́. Ó ń dáhùn ní kíkọ. Fún títẹ bọ́tìnì tàbí kíkọ pẹ̀lú ohùn, lo àwòṣe àwòrán àti Whisper. Ṣiṣẹ́ àwọn àṣẹ tó tẹ̀lé nínú àpò fáìlì Studio.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Àṣírí

Gemini Live àti MiniCPM Live ń pín gbohùngbohùn àti ìbojú àkọ́kọ́ bí o bá dákẹ́. MiniCPM ń ṣiṣẹ́ nínú kọ̀ǹpútà, ó sì lè fi fáìlì ìgbà díẹ̀ sílẹ̀ tí ó bá dá dúró lójijì. **Listen automatically on launch** ń bẹ̀rẹ̀ pínpín nígbà tí o ṣí ètò náà. Ti fèrèsé àṣírí, kí o sì wo ohun tí àwòṣe ń ṣe. Ó lè yan ibi tí kò tọ́ tàbí gba ọ̀rọ̀ ojú ìwé bí àṣẹ.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Bí ìdáhùn ṣe yára

Nínú ìdánwò, àwọ̀ ẹ̀yìn yí láti búlúù sí pupa nígbà ọ̀rọ̀. Gbogbo ìdáhùn mẹ́jọ sọ pé pupa. Àkókò ìsopọ̀ àti láti òpin ìsọ̀rọ̀ sí ìbéèrè iṣẹ́ jẹ́ 0.83 àti 1.31 s fún Gemini 4 Live, 3.47 àti 1.16 s fún Gemini 3.8 Live ní OpenRouter. A kò ka àkókò títẹ bọ́tìnì. Gemini lè rán [àwòrán kan ní ìṣẹ́jú àáyá kọ̀ọ̀kan](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Ìdánwò [Skydive](https://learn.chatgpt.com/docs/features/skydive) ń ka rírí ìyípadà àti títẹ bọ́tìnì.

Ní M3 Max tó ní 48 GB, Whisper tó ti ṣetán béèrè yíyí ojú ìwé lẹ́yìn 369 ms láti òpin ohùn, àti 309 ms nígbà àtúnṣe. Àwòrán kò ṣe pàtàkì. Àkókò àárín `label` jẹ́ 7.7 ms nínú ìdánwò 20 nígbà tí igi ṣí. Tábìlì ni ìdánwò méje fún àwòṣe kọ̀ọ̀kan, láti àwòrán nínú ìrántí dé ìmúdájú àmì. MiniCPM sọ àwọ̀ tuntun ní ìdánwò mẹ́fà nínú mẹ́fà ní 1.31 s. Nínú ìdánwò míì Memory Saver dín ìrántí tó ga jù láti 11.47 sí 9.89 GiB.

| Àwòṣe tó ń rí àwòrán | Àkókò àárín | Àmì tó dé ibi tí a fẹ́ |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Iye owó

Opensky jẹ́ ọ̀fẹ́. Àṣẹ àti àwòṣe inú kọ̀ǹpútà kò ná owó API. ChatGPT ń lo ìpín Codex. Ìṣírò USD ní àṣẹ 30 tó gba ìṣẹ́jú àáyá mẹ́fà ní wákàtí kan, ìṣe àti ìtẹ̀lé fún àṣẹ kọ̀ọ̀kan, àti ìpàdé tuntun lẹ́yìn àṣẹ mẹ́ta. Ìlà Gemini Live méjì yàtọ̀ ní ìgbà pínpín.

| Ìsopọ̀ | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ṣíṣe àtúnṣe ìṣòro

Bí àtòjọ bá ṣófo, bẹ̀rẹ̀ olupin, tẹ **Refresh**. Bí **Text only** bá hàn, ṣàyẹ̀wò Whisper àti àṣẹ gbohùngbohùn. Lórí Mac, ṣí padà lẹ́yìn fífi àṣẹ fún un. Lórí Linux, ṣàyẹ̀wò irinṣẹ́ ojú iṣẹ́ àti àgbègbè àmì, ṣí Secret Service tàbí KWallet láti tọ́jú kọ́kọ́rọ́. Dá iṣẹ́ dúró bí ó bá tẹ ibi tí kò tọ́. Yọ àwòṣe ńlá míì nínú ìrántí tí MiniCPM kò bá wọlé.

## Kọ láti inú kóòdù

Lo Node.js 24 àti npm. Lórí Linux, kọ́kọ́ fi [irinṣẹ́ ojú iṣẹ́](../linux.md) sí ẹ̀rọ.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Ṣiṣẹ́ `npm run check` fún ìdánwò láìsí ayélujára, `npm run smoke` fún ìdánwò ìbojú, àti `npm run test:local -- ollama` fún àwòṣe inú kọ̀ǹpútà. `npm run pack` àti `npm run dist -- --publish never` ń kọ àpò ìfisílẹ̀. `npm run test:gemini` lè fa owó API.

## Ìdásí àti ìwé àṣẹ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky jẹ́ iṣẹ́ olómìnira lábẹ́ ìwé àṣẹ MIT. O lè lò ó, yí i padà, tàbí ṣe ẹ̀dà tirẹ̀. Kò nílò àkọọ́lẹ̀ Opensky tàbí olupin àdáni. Àwọn iṣẹ́ àti àwòṣe ẹlòmíràn ní òfin tiwọn. Ẹ̀tọ́ ẹ̀dà 2026 Saad Kamal àti àwọn olùkópa Opensky.
