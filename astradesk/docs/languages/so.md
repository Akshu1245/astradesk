[← Luqadaha](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Soomaali

Opensky waa barnaamij tijaabo ah oo koodhkiisu furan yahay, lagana soo dheegtay [OpenAI Skydive](https://openai.com/index/meet-skydive/). Kombiyuutarkaaga ku maamul cod ama qoraal.

Opensky wuxuu furi karaa barnaamijyo, gujin karaa badhamo, qoraalna geli karaa daaqadaha macOS, Windows iyo Linux. Wicitaan muuqaal ah ku dheh “I tus badhanka codka damiya”. Xawaaraha bandhigga Skydive ayaa dhaliyay tijaabadan lagu eegayo inta API-yada dadweynuhu u dhowaan karaan. Barnaamijka, tijaabooyinka iyo xidhmooyinka waxaa lagu sameeyay [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) gudaha Codex. Adiga ayaa dooranaya moodeelka.

## Soo dejiso

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| Nidaamka | Soo dejiso | Rakibidda |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Fur DMG, kadib Opensky u jiid galka **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Socodsii `Setup.exe`. Haddii aad ZIP adeegsato, soo saar galka oo dhan kadib fur `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Rakib [qalabka shaashadda](../linux.md), fur xidhmada, kadib socodsii `./opensky`. Si aad u socodsiiso AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Xidhmooyinka Mac iyo Windows waa la saxeexay. Apple waxay ansixisay barnaamijka Mac iyo sawirka diskiisa. X11 wuxuu adeegsadaa `xdotool`. Omarchy, ka eeg hagaha Hyprland sida loo sabbeeyo baarka loona dejiyo furayaasha gaagaaban. Taageerada Hyprland waa tijaabo oo waxay u baahan tahay hal shaashad oo shaqaynaysa.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Ka hubi cusboonaysiinta **Settings → Preferences → Check for Updates** ama saxanka nidaamka. Haddii aad rabto, shid **Check GitHub daily for updates**. Mac iyo Linux AppImage waxay cusboonaysiinta ka rakibi karaan barnaamijka gudihiisa. Xidhmada tar.gz gacanta ku cusboonaysii.

## Bilowga

1. Si aad u tijaabiso akoon la’aan, dooro **Skip for now**. Qor `label Salaan` oo riix <kbd>Enter</kbd>. “Salaan” ayaa soo muuqanaysa.
2. Cod iyo su’aalo ku saabsan shaashadda, fur **Settings → Connection**. Dooro moodeel ay ku qoran tahay **Voice** ama **Live audio + video**. Furaha Google AI Studio wuxuu bilaabaa Gemini 4 Live. Opensky sidoo kale wuxuu heli karaa adeeg hore loo dejiyay ama galitaanka ChatGPT ee Codex. Dooro **Continue → Check all permissions**. Mac-ga sii **Accessibility** iyo **Screen Recording**, oo dib u fur barnaamijka haddii lagu faro. Sii **Microphone** codka. Windows ma xakameeyo daaqadaha leh awood maamule. Linux wuxuu hubiyaa qalabka loo baahan yahay.
3. Dooro **Start listening** ama **Use text only**. Moodeel qoraal ah ku kaydi **Save changes**. Adeegga iyo moodeelka waxay ka muuqdaan hoosta goobta gelinta. Baarka ku fur <kbd>Ctrl</kbd> + <kbd>Space</kbd> ama **Show Opensky** ee saxanka nidaamka. Baarku wuu qarsoomaa inta hawshu socoto. Ka eeg **Preferences** haddii fure kale isku dhaco.

Mac-ga, dooro **Settings → Permissions → Microphone → Allow**. Haddii oggolaanshaha la diiday, Opensky u oggolow **Privacy & Security → Microphone** ee macOS, ka bax barnaamijka gabi ahaan oo dib u fur.

### Afkaaga isticmaal

Fur **Settings → Connection → Language**. **Automatic** ayaa afafka isu beddela, ama dooro Soomaali amarrada gaagaaban iyo jawaabaha. Qor `Hoos u rog` si aad hoos ugu rogto adigoon adeegsan moodeel. Su’aalaha adag waxay u baahan yihiin moodeel afka fahmaya.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## Amarrada gudaha

| Amar | Natiijo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Fur barnaamij la heli karo. |
| `scroll down` · `scroll up 400` | Rog bogga ku hoos jira fallaarta jiirka. |
| `click` | Guji meesha fallaartu taagan tahay. Ku dir Enter. |
| `type Hello` | Ku qor “Hello” daaqadda shaqaynaysa. |
| `press primary+a` | Dir Command+A Mac-ga ama Ctrl+A Windows iyo Linux. |
| `label Salaan` · `label Look here` | Shaashadda ku muuji qoraal ku meel gaar ah. |
| `screenshot` | Ku beddel waxa ku jira kilibboodhka sawirka shaashadda. |
| `record 3` | Ku kaydi WebM aan cod lahayn Movies ama Videos. Dooro 1–15 ilbiriqsi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dooro **Stop** baarka ama saxanka nidaamka si aad u joojiso gudbinta ka hor intaadan amar gudaha ah qorin. Hal riix oo <kbd>Esc</kbd> ah wuxuu joojiyaa hawsha haddii furaha guud shaqeeyo. Riixidda labaad ilbiriqsiga gudihiis waxay qarisaa baarka. Hyprland ku deji [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) ama socodsii `opensky --stop`. Gujin ama qoraal dhacay dib ugama noqdaan.

## Cod ku dukaamayso

Bandhiggu wuxuu tusayaa Opensky oo JB Hi-Fi ka helaya Instax Mini 13 casaan khafiif ah, furaya faallooyinka, dabadeedna ku daraya dambiisha marka la codsado. Tijaabada Linux, GPT-6.3 Astra iyo **Fast** waxay qaadatay 73 ilbiriqsi. Hakadyada waa la jaray, cod iyo muusigna waa lagu daray.

[![Cod ku dukaamayso · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**Cod ku dukaamayso · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → sawir cusub oo shaashadda ah](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → sawir cusub oo shaashadda ah**](https://anilkumara9.github.io/astradesk/#stargazing)

### Daaqadaha Opensky

| Amar | Voice |
| --- | --- |
| ![Amar](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## Dooro isku xidhka

| Isku xidhka | Sida uu u shaqeeyo |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | Dooro **Sign in** ama socodsii `codex login`. Marka aad hadalka hakiso wuxuu diraa qaybta codka iyo sawir. Moodeellada taageera **Fast** ama **Ultrafast** waxay hakadka dhammaadka ka dhigaan 260 ms halkii 360 ms, waxaana laga yaabaa inay isticmaalaan qoondo badan oo Codex ah. Codsi fashilmay iskii uguma wareego API lacag leh. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | Wuxuu gudbiyaa codka iyo shaashadda weyn inta lagu dhegaysanayo. Dooro `gemini-4-live` adigoo wata furaha Google ama `google/gemini-3.8-live` oo leh furaha OpenRouter iyo oggolaanshaha realtime (alfa). Qoraal keliya wuxuu diraa sawir marka loo baahdo. |
| OpenAI API · Realtime | Isticmaal fure OpenAI API oo Realtime loo fasaxay. Moodeelka caadiga ahi waa `gpt-realtime-2.1`. Amar gaaban u tijaabi nooca mini. Codka ayuu gudbiyaa, sawirna wuxuu diraa markaad hadalka bilowdo iyo haddii shaashaddu is beddesho inta aad hadlaysay. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | Geli furaha gateway oo dooro `google/gemini-4-neon-fast` ama moodeel sawir iyo qalab taageera. Waxaad gelin kartaa aqoonsi `provider/model`. Qiimaha Fast wuu ka sarreeyaa. Whisper ayaa codka gudaha ku qora, Vercel iyo bixiyaha moodeelkuna waxay helaan qoraalka iyo sawirrada loo baahan yahay. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `google/gemini-4-neon` ayaa bilow ah marka la heli karo. Dooro moodeel sawir iyo qalab taageera, ama **Voice** si cod gaaban loo diro. OpenRouter iyo bixiyaha moodeelku waxay helaan codsiga. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

Furayaasha geli **Settings → Connection** ama deji doorsoomaha ku habboon ka hor bilaabidda. Labada isku xidh ee OpenRouter isku fure ayay leeyihiin. Beddelashada adeeggu way damisaa dhegaysiga otomaatiga ah. [Ollama](https://ollama.com/download) ka dami adeegga daruurta, socodsii `ollama pull qwen3-vl:2b-instruct`, dooro **Ollama** iyo moodeelka ku jira `127.0.0.1:11434`. Mac ama Windows, [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ku shub moodeel sawir sida Qwen4, dami wadaagista shabakadda, API-ga gudaha ku hay `127.0.0.1:8080` oo **Refresh** ku dhufo Opensky.

## Moodeellada gudaha

Moodeellada la soo dejiyay waxay ku shaqayn karaan internet la’aan. Si aad cod ugu darto Ollama, Studio ama Vercel, ku rakib Whisper adigoo adeegsanaya koodhka Studio. Waxay u baahan tahay Node.js 22.18+ ama 24, CMake, qalabka C++, curl iyo tar. Rakibiddu waxay keenaysaa `base` afaf badan leh (148 MB). Ku dar `--small` haddii aad rabto moodeelka 488 MB. Seerfarka ha furnaado, riix **Refresh**, raadina **Whisper ready**. Amar gudaha ah oo si sax ah loo aqoonsaday uma baahna moodeel sawir. Afkaagu haddii aanu ku jirin Whisper, qor ama dooro moodeel cod oo fahma.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** wuxuu ku shaqeeyaa seerfarka gudaha ee MiniCPM-o 4.5 (qiyaastii 6.8 GB). Wuxuu helaa cod iyo sawir ilbiriqsi kasta xitaa adigoo aamusan, wuxuuna ku jawaabaa qoraal. Gujinta ama qoraalka codka ku samee moodeel sawir iyo Whisper. Amaradan ka socodsii galka Studio, dooro **MiniCPM Live** oo weydii midabka badhanka.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## Asturnaanta

Gemini Live iyo MiniCPM Live waxay wadaagaan makarafoonka iyo shaashadda weyn xilliga aamusnaanta. MiniCPM gudaha ayuu ku farsameeyaa xogta, faylal ku meel gaar ahna way hadhi karaan marka uu burburo. **Listen automatically on launch** wuxuu wadaagga bilaabaa marka Opensky furmo. Xidh daaqadaha gaarka ah oo la soco fal kasta. Moodeelku wuu khaldi karaa bartilmaameedka ama qoraalka bogga ayuu amar u qaadan karaa. Adeeg gudaha ahi si toos ah uguma wareego daruurta.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## Xawaaraha jawaabta

Tijaabo shaashad la matalay, midabka buluugga ah waxaa hadalka dhexdiisa loo rogay casaan. Siddeedda jawaaboodba casaan ayay sheegeen. Waqtiyada dhexe ee isku xidhka iyo hadalka dhammaadkiisa ilaa amarka koowaad waxay ahaayeen 0.83 iyo 1.31 s Gemini 4 Live, 3.47 iyo 1.16 s Gemini 3.8 Live ee OpenRouter. Gujinta lama tirin. Gemini Live wuxuu diraa ugu badnaan [hal sawir ilbiriqsigiiba](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Tijaabada [Skydive](https://learn.chatgpt.com/docs/features/skydive) waxay cabbirtaa aragtida isbeddelka ilaa gujinta.

M3 Max oo 48 GB RAM leh, Whisper oo diyaar ah wuxuu amarka rogista ku jawaabay 369 ms laga bilaabo codka ugu dambeeya. Ku celintu 309 ms ayay ahayd. Sawir looma baahnayn. `label` wuxuu 20 tijaabo ku qaatay waqti dhexe oo 7.7 ms iyadoo baarku furan yahay. Jadwalku wuxuu tirinayaa toddoba isku day moodeelkiiba laga bilaabo sawirka ku jira xusuusta ilaa hubinta calaamadda. MiniCPM wuxuu midabka cusub gartay lix jeer, jawaabtuna waxay qaadatay 1.31 s. Tijaabo kale Memory Saver wuxuu xusuusta ugu badan ka dhimay 11.47 ilaa 9.89 GiB.

| Moodeel sawir | Waqtiga dhexe | Calaamadaha saxda ah |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## Kharashyada

Opensky waa bilaash. Amarrada iyo moodeellada gudaha ma laha kharash API. ChatGPT wuxuu isticmaalaa qoondada Codex. Qiyaasta USD waa 30 amar oo midkiiba lix ilbiriqsi yahay saacaddii, hal fal iyo daba-gal amar kasta, iyo kalfadhi cusub saddexdii amarba. Labada saf ee Gemini Live waxay ku kala duwan yihiin muddada wadaagista iyadoo tirada amaradu isku mid tahay.

| Isku xidhka | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Xallinta ciladaha

Liiska moodeelladu haddii uu madhan yahay, bilow seerfarka oo riix **Refresh**. **Text only** haddii ay muuqato, hubi Whisper iyo **Microphone**. Mac-ga dib u fur kadib oggolaanshaha. Linux ka hubi qalabka shaashadda iyo saxanka nidaamka, una fur Secret Service ama KWallet kaydinta furaha. Jooji haddii gujintu meel khaldan ku dhacdo. MiniCPM haddii aanu furmin ka saar moodeellada kale ee waaweyn.

## Ka dhis koodhka isha

Isticmaal Node.js 24 iyo npm. Linux marka hore ku rakib [qalabka shaashadda](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` wuxuu tijaabiyaa qaabka iyo koodhka internet la’aan. `npm run smoke` waa tijaabo muuqaal oo gooni ah, `npm run test:local -- ollama` na wuxuu hubiyaa moodeelka gudaha. `npm run pack` iyo `npm run dist -- --publish never` waxay dhisaan xidhmooyinka. `npm run test:gemini` wuxuu yeelan karaa kharash API.

## Wax ku biirinta iyo shatiga

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky waa mashruuc madaxbannaan oo leh shatiga MIT. Waad adeegsan kartaa, beddeli kartaa, nuqulkaagana samayn kartaa. Akoon Opensky ama seerfar gaar ah looma baahna. Adeegyada iyo moodeellada kale waxay leeyihiin shuruudahooda. Xuquuqda daabacaadda 2026 Saad Kamal iyo wax ku biiriyeyaasha Opensky.
