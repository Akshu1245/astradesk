[← ભાષાઓ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · ગુજરાતી

[ડાઉનલોડ](#download) · [ઝડપી શરૂઆત](#quick-start) · [કનેક્શન અને મોડેલ](#connections) · [પોતાના કમ્પ્યુટર પર ચલાવો](#local) · [પ્રતિભાવની ઝડપ](#latency) · [ખર્ચ](#costs) · [સોર્સ કોડ પરથી બનાવો](#build-from-source)

Opensky એક પ્રાયોગિક ઓપન સોર્સ ઍપ છે. તે macOS, Windows અને Linux પર બોલીને કે લખીને ડેસ્કટોપ ચલાવે છે. વીડિયો કૉલમાં “મ્યૂટ બટન બતાવો” અથવા ગૅલરીમાં “જે ફોટામાં વીંટીઓ છે તે ડાઉનલોડ કરો” કહી જુઓ. તે ઍપ ખોલે, ક્લિક કરે, લખે અને અલગ વિન્ડોમાં કામ કરે છે. [OpenAI Skydive](https://openai.com/index/meet-skydive/) ના ડેમોની ઝડપ જોઈને મેં તપાસ્યું કે જાહેર API થી રાહ કેટલી ઘટાડી શકાય. Codex માં [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) વડે ઍપ, પરીક્ષણ અને ત્રણ પ્લૅટફૉર્મનાં પૅકેજ બનાવ્યાં. ચલાવતી વખતે મોડેલ તમે પસંદ કરો છો.

<a id="download"></a>

## ડાઉનલોડ

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** અથવા ટ્રેમાંથી અપડેટ તપાસો. ઇચ્છો તો **Check GitHub daily for updates** ચાલુ કરો. Mac અને Linux AppImage ઍપમાંથી અપડેટ થાય છે. `tar.gz` જાતે અપડેટ કરો.

| OS | ડાઉનલોડ | ઇન્સ્ટૉલેશન |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG ખોલો અને Opensky ને **Applications** ફોલ્ડરમાં ખેંચો. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ઇન્સ્ટૉલર ચલાવો. ZIP હોય તો આખું ફોલ્ડર કાઢીને `Opensky.exe` ચલાવો. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage ચલાવવા `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [ડેસ્કટોપ ટૂલ્સ](../linux.md) ઇન્સ્ટૉલ કરો, આર્કાઇવ ખોલો અને `./opensky` ચલાવો. |

Mac અને Windows ડાઉનલોડ ડિજિટલ રીતે સહી કરેલા છે. Apple એ Mac ઍપ અને ડિસ્ક ઇમેજ નોટરાઇઝ કર્યાં છે. Omarchy / Hyprland નો સપોર્ટ પ્રાયોગિક છે અને એક જ સક્રિય ડિસ્પ્લે જોઈએ. X11 માટે `xdotool` વપરાય છે.

## બોલીને ખરીદી

મેં JB Hi-Fi પર ગુલાબી Instax Mini 13 શોધવા, રિવ્યૂ ખોલવા અને કૅમેરો કાર્ટમાં મૂકવા કહ્યું. ખરીદી પહેલાં કામ અટક્યું. કૅપ્શનવાળો વીડિયો 33 સેકન્ડનો છે. Linux પર ChatGPT અને GPT-6.3 Astra **Fast** સાથે વાસ્તવિક કામ 73 સેકન્ડ ચાલ્યું. મેં વીડિયોમાં રાહ ઓછી કરી અને કૃત્રિમ અવાજ તથા સંગીત ઉમેર્યાં. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![બોલીને ખરીદી](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![ડેસ્કટોપ ડેમો · 3 મિનિટ 40 સેકન્ડ · 2048 → LibreOffice → Excalidraw → વૉલપેપર](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[ડેસ્કટોપ ડેમો · 3 મિનિટ 40 સેકન્ડ · 2048 → LibreOffice → Excalidraw → વૉલપેપર](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## ઝડપી શરૂઆત

ખાતા વિના અજમાવવા **Skip for now** પસંદ કરો. `label નમસ્તે` લખીને <kbd>Enter</kbd> દબાવો. સ્ક્રીન પર થોડી વાર લેબલ દેખાશે.

1. બોલીને સૂચના આપવા કે સ્ક્રીન વિશે પૂછવા **Connection** ખોલો. Google AI Studio કી હોય તો **Gemini 4 Live** પ્રારંભિક પસંદગી છે. ઍપ અગાઉ સેટ કરેલી સેવા અથવા Codex માં ChatGPT લૉગિન પણ શોધે છે. અવાજ માટે **Voice** અથવા **Live audio + video** જુઓ.
2. **Continue → Check all permissions** પસંદ કરો. Mac પર **Accessibility** અને **Screen Recording** મંજૂર કરો અને કહેવામાં આવે તો ઍપ ફરી ખોલો. Windows પર ઍડમિન હકવાળી વિન્ડો ચલાવી શકાતી નથી. Linux પર ડેસ્કટોપ ટૂલ્સ તપાસાય છે. અવાજ માટે **Microphone** મંજૂર કરો.
3. **Start listening** કે **Use text only** પસંદ કરો. ટેક્સ્ટ મોડેલ માટે **Save changes** કરો. મોડેલ ઇનપુટ નીચે દેખાય છે અને **Settings → Connection** માં બદલી શકાય છે. <kbd>Ctrl</kbd> + <kbd>Space</kbd> અથવા ટ્રેમાંથી **Show Opensky** પસંદ કરો. કામ વખતે બાર ખસી જાય છે. શૉર્ટકટ અથડાય તો **Preferences** જુઓ.

Mac પર **Settings → Permissions → Microphone → Allow** પસંદ કરો. પહેલાં પરવાનગી ન આપી હોય તો macOS ના **Privacy & Security → Microphone** માં Opensky ને પરવાનગી આપો. પછી ઍપ સંપૂર્ણ બંધ કરીને ફરી ખોલો.

> [!IMPORTANT]
> બાર અથવા ટ્રેમાં **Stop** સત્ર પૂરું કરે છે. ગ્લોબલ શૉર્ટકટ ચાલે તો <kbd>Esc</kbd> થી કામ રોકો, એક સેકન્ડમાં ફરી દબાવી બાર છુપાવો. Hyprland માં <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> માટે `opensky --stop` ગોઠવી શકો. **Gemini Live અને MiniCPM Live મૌન દરમિયાન પણ માઇક અને મુખ્ય સ્ક્રીન શેર કરે છે.** MiniCPM તમારા કમ્પ્યુટર પર પ્રક્રિયા કરે છે. **Listen automatically on launch** સક્રિય હોય તો ખોલતાં જ શેરિંગ શરૂ થાય છે. ખાનગી વિન્ડો બંધ રાખો અને કામ જુઓ. થયેલા ક્લિકને **Stop** પાછું ફેરવતું નથી.

[Opensky · Security](../../SECURITY.md)

### ગુજરાતીમાં વાપરો

**Settings → Connection → Language** ખોલો. ભાષા બદલવા **Automatic** રાખો અથવા ટૂંકા અવાજના આદેશો અને જવાબ માટે ગુજરાતી પસંદ કરો. `નીચે સ્ક્રોલ કરો` · `ઉપર સ્ક્રોલ કરો` · `કેલ્ક્યુલેટર ખોલો` · `બ્રાઉઝર ખોલો` લખવાથી આદેશ સ્થાનિક રીતે ચાલે છે. જટિલ વિનંતીઓ અને બોલીનો આધાર મોડેલ પર છે.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## સ્ક્રીનશૉટ

સ્ક્રીનશૉટ macOS પર નમૂનાના ડેટાથી લીધેલા છે. પરવાનગીની તપાસ સિસ્ટમ પ્રમાણે બદલાય છે. **Preferences** માં શૉર્ટકટ, માઉસની ઝડપ અને પોતાની સૂચના સેટ કરો.

| ઝડપી શરૂઆત | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## કનેક્શન અને મોડેલ

| **Settings → Connection** | કનેક્શન અને મોડેલ | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex માં ChatGPT વડે સાઇન ઇન કરો. બોલવાનું અટકે ત્યારે અવાજ અને સ્ક્રીનશૉટ જાય છે. અવાજ માટે **Voice** પસંદ કરો. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | અવાજ અને સ્ક્રીન અપડેટ સ્ટ્રીમ કરે છે. ડિફૉલ્ટ `gemini-4-live` છે. ફક્ત ટેક્સ્ટમાં જરૂર પડે ત્યારે છબી જાય છે. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ડિફૉલ્ટ `gpt-realtime-2.1` છે, નાના આદેશ માટે mini અજમાવો. બોલવાનું શરૂ થાય ત્યારે અને અટકતાં સ્ક્રીન બદલાઈ હોય તો નવી છબી જાય છે. ChatGPT થી અલગ બિલ છે. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | જરૂર પ્રમાણે ટેક્સ્ટ અને છબી મોકલે છે. `google/gemini-4-neon-fast` ડિફૉલ્ટ છે અને વધુ ખર્ચાળ છે. છબી અને ટૂલ કૉલ લેતું મોડેલ અથવા `provider/model` પસંદ કરો. Whisper અવાજ સ્થાનિક રીતે લખાણમાં ફેરવે છે; Vercel અને મોડેલ સેવા લખાણ અને છબી મેળવે છે. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | ઉપલબ્ધ હોય તો `google/gemini-4-neon` ડિફૉલ્ટ છે. છબી અને ટૂલ કૉલ્સવાળું મોડેલ લો. અવાજ માટે **Voice** જુઓ. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT માટે **Sign in** અથવા `codex login` કરો. Opensky Codex ને તૈયાર રાખે છે. યોગ્ય મોડેલમાં **Fast** અને **Ultrafast** આદેશ પૂરો થયો ગણવાનો વિરામ 360 થી 260 ms કરે છે, વધુ ક્વોટા લાગી શકે છે. વાક્ય વચ્ચે વિરામ માટે **Use Codex settings** રાખો. નિષ્ફળ વિનંતી પર API બિલિંગ ચાલુ થતું નથી. સેટિંગ્સમાં કી મૂકો અથવા ચાલુ કરતાં પહેલાં `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` કે `OPENAI_API_KEY` સેટ કરો. બંને OpenRouter કનેક્શન એક કી વાપરે છે. સેવા બદલતાં સ્વયં સાંભળવું બંધ થાય છે.

<a id="local"></a>

## પોતાના કમ્પ્યુટર પર ચલાવો

- **Ollama.** Ollama શરૂ કરી `ollama pull qwen3-vl:2b-instruct` ચલાવો અને **Settings → Connection** માં મોડેલ લો. સરનામું `127.0.0.1:11434` છે. ઑફલાઇન ઉપયોગ માટે Ollama ક્લાઉડ સુવિધા બંધ કરો.
- **MonstarX Studio.** Mac કે Windows માં Studio માં છબી લેતું મોડેલ લોડ કરો. નેટવર્ક શેરિંગ બંધ અને સ્થાનિક API પોર્ટ `8080` રાખો. Opensky માં **MonstarX Studio** પસંદ કરીને **Refresh** દબાવો અને સાચવો. Studio 0.6.0 માં છબી માટે **Memory Saver** બંધ કરો.
- **Whisper.** નીચેની કમાન્ડ માટે Node.js 22.18+ અથવા 24, CMake, C++ ટૂલ્સ, curl અને tar જોઈએ. બહુભાષી `base` 148 MB છે. સેટઅપમાં `--small` ઉમેરતાં 488 MB મોડેલ મળે છે. સર્વર ચલાવી **Refresh** કરીને **Whisper ready** જુઓ. લખાણ બિલ્ટ-ઇન આદેશ સાથે બરાબર મળે તો સ્ક્રીનશૉટ કે વિઝન મોડેલ જરૂરી નથી. Whisper ખોટું સાંભળીને આદેશ ચલાવી શકે, તેથી **Stop** માટે તૈયાર રહો.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** નીચેના આદેશ Studio ના સોર્સ ફોલ્ડરમાં ચલાવો. મોડેલ લગભગ 6.8 GB છે. **MiniCPM Live** પસંદ કરી સ્ક્રીન વિશે લખિત જવાબ મેળવો. મૌન હોય ત્યારે પણ સ્થાનિક સર્વરને સેકન્ડનો અવાજ અને એક JPEG મળે છે. ડેસ્કટોપની ક્રિયા માટે વિઝન મોડેલ અને Whisper લો. **Stop** સત્ર પૂરું કરે છે અને `--memory-saver` માં મોડેલ છોડે છે. <kbd>Ctrl</kbd> + <kbd>C</kbd> થી સર્વર રોકો.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## પ્રતિભાવની ઝડપ

ઍપ ક્યારે સ્ક્રીનશૉટ લે છે, કેટલાક મોડેલ એક જ ચેકબૉક્સ ચૂકી ગયા તેનું કારણ અને લાઇવ ઑડિયો-વીડિયોમાં શું જાણવા મળ્યું તે મેં લખ્યું છે. [ટેકનિકલ લેખ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive કામ કરતી વખતે જુએ અને સાંભળે છે. પૂર્ણ ડેસ્કટોપ સત્ર માટે OpenAI ની જાહેર API મને મળી નથી. Gemini Live ક્રિયા દરમિયાન અપડેટ મોકલે છે, પરંતુ વીડિયો એક સેકન્ડે એક ફ્રેમ સુધી છે. Opensky પહેલાં બિલ્ટ-ઇન આદેશ ચકાસે છે અને જરૂર હોય ત્યારે જ સ્ક્રીન કૅપ્ચર કરે છે.

બોલતાં નકલી ડેસ્કટોપ વાદળીમાંથી લાલ કર્યો. આઠેય વખત લાલ જવાબ મળ્યો. Gemini 4 Live અને Gemini 3.8 Live ની કનેક્શન મધ્યક 0.83 અને 3.47 સેકન્ડ, બોલવાનું પૂરું થાય ત્યાંથી ક્રિયાની વિનંતી સુધી 1.31 અને 1.16 સેકન્ડ. કૃત્રિમ અવાજ અને સાચી API હતી, સમય ક્લિક કે ટાઇપ પહેલાં અટકાવેલો.

48 GB M3 Max પર તૈયાર Whisper ને સ્ક્રોલ માટે 369 ms અને ફરી પ્રયત્નમાં 309 ms લાગ્યા, સ્ક્રીનશૉટ વગર. કોષ્ટકમાં છબી મેમરીમાં હોય ત્યારથી સ્થાનની ચકાસણી સુધીની મધ્યક અને સાતમાંથી યોગ્ય નિશાન છે. ખોટા પ્રયાસોનો સમય પણ ગણેલો.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live એ તૈયાર મોડેલ સાથે છ પ્રયત્નમાં નવો રંગ ઓળખ્યો. ટેક્સ્ટ જવાબની મધ્યક 1.31 સેકન્ડ. અલગ પરીક્ષણમાં **Memory Saver** થી માપેલી ટોચની મેમરી 11.47 થી 9.89 GiB થઈ.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ખર્ચ

Opensky મફત છે. બિલ્ટ-ઇન આદેશ અને સ્થાનિક મોડેલને API ફી નથી. ChatGPT Codex નો ક્વોટા વાપરે છે. USD અંદાજમાં દર કલાકે 6 સેકન્ડના 30 આદેશ, દરેકની એક ક્રિયા અને પછીનો જવાબ તથા દરેક ત્રણ પછી નવું સત્ર છે. Gemini Live માટે આદેશ સમાન છે, શેરિંગનો સમય જુદો છે.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## બિલ્ટ-ઇન આદેશો

સ્ક્રીન કે માઇક શેર થતું હોય તો પહેલાં **Stop** દબાવો. `open calculator`, `open files`, `open browser` ઉપલબ્ધ ઍપ ખોલે છે. `scroll down`, `scroll up 400`, `scroll down a little` પોઇન્ટર નીચે સ્ક્રોલ કરે છે.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` અજમાવો. `click` ને <kbd>Enter</kbd> થી મોકલો. `type Hello` સક્રિય ઍપમાં લખે છે. `press primary+a` Mac માં Command+A અને Windows કે Linux માં Ctrl+A છે. `label Look here` ક્ષણિક લેબલ બતાવે છે.

`screenshot` ક્લિપબોર્ડમાં સ્ક્રીનની છબી મૂકે છે. `record 3` Movies કે Videos માં અવાજ વગરનો WebM રાખે છે, 1–15 સેકન્ડ પસંદ કરી શકો. Apple Silicon Mac પર ખુલ્લા બારમાં 20 વાર `label` નું સ્ક્રીન રિફ્રેશ પહેલાંનું મધ્યક 7.7 ms, 95મું પર્સેન્ટાઇલ 10.1 ms હતું.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## સમસ્યા ઉકેલો

ક્લિક ખોટી જગ્યાએ જાય તો ખાલી દસ્તાવેજમાં સ્કેલિંગ અને ફોકસ તપાસો. Hyprland માટે XWayland, `grim`, `wtype`, `wlrctl` જોઈએ. બીજા Wayland ડેસ્કટોપ હજુ ચલાવી શકાતા નથી. Linux ટ્રે માટે સ્ટેટસ સેવા અને કી સાચવવા Secret Service કે KWallet જોઈએ. મોડેલ ન દેખાય તો સર્વર ચાલુ કરીને **Refresh** કરો. **Text only** દેખાય તો Whisper તપાસો. Omarchy માં રોકવાનો શૉર્ટકટ ચકાસો અને સામાન્ય વપરાશકર્તાથી ચલાવો.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## સોર્સ કોડ પરથી બનાવો

Node.js 24 અને npm લો. Linux પર પહેલાં [ડેસ્કટોપ ટૂલ્સ](../linux.md) ઇન્સ્ટૉલ કરો.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ફૉર્મેટ અને ઑફલાઇન પરીક્ષણ, `npm run smoke` કૃત્રિમ સ્ક્રીનથી અલગ ગ્રાફિકલ પરીક્ષણ, `npm run pack` ઇન્સ્ટૉલર વગર ઍપ, `npm run dist` પૅકેજ બનાવે છે. `npm run test:local -- ollama` સ્થાનિક મોડેલ ચકાસે છે. `npm run test:gemini` સાચી API નો ઉપયોગ કરે છે, ખર્ચ લાગી શકે.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky સ્વતંત્ર પ્રોજેક્ટ છે. [MIT લાઇસન્સ](../../LICENSE) હેઠળ વાપરો, બદલો કે ફોર્ક કરો. Opensky ખાતું કે ખાનગી સર્વર જરૂરી નથી. બહારની સેવા અને મોડેલને પોતાની શરતો છે. [પરીક્ષણના યોગદાનકર્તા](../../demo/README.md#credits).

© 2026 Saad Kamal
