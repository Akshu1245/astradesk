[← ቋንቋዎች](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · አማርኛ

Opensky ከ[OpenAI Skydive](https://openai.com/index/meet-skydive/) ሐሳብ በመነሳት የተሠራ ክፍት ምንጭ ያለው የሙከራ ፕሮግራም ነው። በድምፅ ወይም በጽሑፍ ትዕዛዝ በመስጠት ኮምፒውተርዎን ማንቀሳቀስ ይችላሉ።

Opensky በmacOS፣ Windows እና Linux ላይ መተግበሪያ ይከፍታል፣ አዝራሮችን ይጫናል፣ በመስኮቶችም ይጽፋል። በቪዲዮ ጥሪ ላይ «ድምፅ ማጥፊያውን አሳየኝ» ይበሉ። የSkydive ማሳያ ፍጥነት በሕዝብ API ምን ያህል መቅረብ እንደሚቻል ለመሞከር አነሳስቷል። ፕሮግራሙ፣ ፈተናዎቹና ጥቅሎቹ በCodex ውስጥ በ[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ተገንብተዋል። የሚጠቀሙትን ሞዴል እርስዎ ይመርጣሉ።

## ማውረድ

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| ስርዓት | ማውረድ | መጫን |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG ይክፈቱና Openskyን ወደ **Applications** ይጎትቱ። |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | `Setup.exe` ያስኪዱ። ZIP ከመረጡ ሙሉ ማኅደሩን ፈትተው `Opensky.exe` ይክፈቱ። |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | [የዴስክቶፕ መሣሪያዎችን](../linux.md) ይጫኑ፣ ፋይሉን ይፍቱና `./opensky` ያስኪዱ። ለAppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

የMac እና Windows ጥቅሎች በዲጂታል ተፈርመዋል። Apple የMac ፕሮግራሙንና የዲስክ ምስሉን አረጋግጧል። X11 ላይ `xdotool` ያስፈልጋል። Omarchy ላይ ተንሳፋፊ አሞሌና አቋራጮችን ለማዘጋጀት የHyprland መመሪያውን ይከተሉ። ይህ ድጋፍ የሙከራ ደረጃ ሲሆን አንድ ንቁ ማሳያ ይጠይቃል።

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

ዝማኔዎችን በ**Settings → Preferences → Check for Updates** ወይም በስርዓት ትሪው ይፈትሹ። ከፈለጉ **Check GitHub daily for updates** ያብሩ። Mac እና Linux AppImage ዝማኔውን ከፕሮግራሙ ይጭናሉ። የtar.gz ጥቅልን በእጅ ያዘምኑ።

## የመጀመሪያ ማዋቀር

1. ያለ መለያ ለመሞከር **Skip for now** ይምረጡ። `label ሰላም` ጽፈው <kbd>Enter</kbd> ይጫኑ። «ሰላም» የሚል ጽሑፍ በማያ ገጹ ላይ ይታያል።
2. ለድምፅና ለማያ ገጽ ጥያቄ **Settings → Connection** ይክፈቱ። **Voice** ወይም **Live audio + video** ያለውን ሞዴል ይምረጡ። Google AI Studio ቁልፍ ካለ Gemini 4 Live የመጀመሪያ ምርጫ ነው። ነባር ግንኙነት ወይም የCodex ChatGPT መግቢያ ሊገኝ ይችላል። **Continue → Check all permissions** ይጫኑ። በMac **Accessibility** እና **Screen Recording** ይፍቀዱና ካስፈለገ ዳግም ይክፈቱ። ለድምፅ **Microphone** ይፍቀዱ። Windows ላይ በአስተዳዳሪ ፈቃድ የተከፈቱ መስኮቶች አይቆጣጠሩም። Linux የዴስክቶፕ መሣሪያዎችን ይፈትሻል።
3. **Start listening** ወይም **Use text only** ይምረጡ። ለጽሑፍ ሞዴል **Save changes** ይጫኑ። አገልግሎቱና ሞዴሉ ከግቤት ሳጥኑ በታች ይታያሉ። አሞሌውን በ<kbd>Ctrl</kbd> + <kbd>Space</kbd> ወይም በስርዓት ትሪው **Show Opensky** ይክፈቱ። በሥራ ላይ ይደበቃል። አቋራጩ ከተያዘ **Preferences** ይመልከቱ።

በMac ላይ **Settings → Permissions → Microphone → Allow** ይምረጡ። ፈቃድ ከተከለከለ በmacOS **Privacy & Security → Microphone** ውስጥ Openskyን ይፍቀዱ፣ ከዚያ ፕሮግራሙን ሙሉ በሙሉ ዘግተው ደግመው ይክፈቱ።

### የእርስዎን ቋንቋ ይጠቀሙ

**Settings → Connection → Language** ይክፈቱ። ቋንቋ ለመቀየር **Automatic**፣ ለአጭር ትዕዛዝና ምላሽ አማርኛ ይምረጡ። `ወደ ታች ሸብልል` ያለ ሞዴል ይሸብልላል። ረዘም ያለ ጥያቄ አማርኛ የሚረዳ ሞዴል ይፈልጋል።

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## የአካባቢ ትዕዛዞች

| ትዕዛዝ | ውጤት |
| --- | --- |
| `open calculator` · `open files` · `open browser` | የሚገኝ መተግበሪያ ይከፍታል። |
| `scroll down` · `scroll up 400` | ከጠቋሚው በታች ይሸብልላል። |
| `click` | ጠቋሚው ያለበትን ይጫናል። Enter ተጠቅመው ይላኩ። |
| `type Hello` | በንቁው ፕሮግራም «Hello» ይጽፋል። |
| `press primary+a` | Mac ላይ Command+A፣ Windows እና Linux ላይ Ctrl+A ይልካል። |
| `label ሰላም` · `label Look here` | ለጊዜው ጽሑፍ ያሳያል። |
| `screenshot` | በቅንጥብ ሰሌዳው ላይ የማያ ገጽ ምስል ይተካል። |
| `record 3` | ድምፅ የሌለው WebM በMovies ወይም Videos ይቆጥባል። 1–15 ሰከንድ ይምረጡ። |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

ከመጻፍዎ በፊት ልቀት ለማቆም ከአሞሌው ወይም ከትሪው **Stop** ይጫኑ። <kbd>Esc</kbd> አቋራጭ ከሠራ ሥራውን ያቆማል፣ በሰከንድ ውስጥ ዳግም መጫን አሞሌውን ይደብቃል። Hyprland ላይ [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) ያዋቅሩ ወይም `opensky --stop` ያስኪዱ። የተፈጸመ ጠቅታ ወይም ጽሑፍ በዚህ አይመለስም።

## በድምፅ መግዛት

በማሳያው Opensky በJB Hi-Fi ሮዝ Instax Mini 13 አግኝቶ የገዢዎችን አስተያየት ከፈተ፣ ሲጠየቅም ካሜራውን ወደ ቅርጫት ጨመረ። በLinux ላይ በGPT-6.3 Astra እና **Fast** ሙከራው 73 ሰከንድ ወሰደ። የቪዲዮው እረፍቶች ተቆርጠዋል፣ ትረካና ሙዚቃ ተጨምሯል።

[![በድምፅ መግዛት · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**በድምፅ መግዛት · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → አዲስ የዴስክቶፕ ዳራ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → አዲስ የዴስክቶፕ ዳራ**](https://anilkumara9.github.io/astradesk/#stargazing)

### የOpensky መስኮቶች

| ትዕዛዝ | Voice |
| --- | --- |
| ![ትዕዛዝ](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## ግንኙነት መምረጥ

| ግንኙነት | አጠቃቀምና መስፈርት |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** ይምረጡ ወይም `codex login` ያስኪዱ። ከቆሙ በኋላ ድምፅና ምስል ይላካሉ። **Fast** እና **Ultrafast** በሚደግፉ ሞዴሎች የቆይታ ገደቡን ከ360 ወደ 260 ms ያሳጥራሉ። ተጨማሪ የCodex ድርሻ ሊጠቀሙ ይችላሉ። ስህተት ሲኖር ወደ ክፍያ API በራሱ አይቀየርም። |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | ሲያዳምጥ ድምፅና ዋናውን ማያ ይልካል። በGoogle ቁልፍ `gemini-4-live`፣ በOpenRouter realtime መዳረሻ (አልፋ) `google/gemini-3.8-live` ይጠቀሙ። በጽሑፍ ሁነታ ምስል ሲያስፈልግ ይላካል። |
| OpenAI API · Realtime | የተለየ የOpenAI API ቁልፍ ከRealtime መዳረሻ ጋር ይጠቀሙ። ነባሪው `gpt-realtime-2.1` ነው። ለአጭር ትዕዛዞች mini ይሞክሩ። ሲጀምሩ እና ማያው ከተለወጠ የማያ ገጽ ምስል ከድምፅ ጋር ይላካል። |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | የgateway ቁልፍ ያስገቡ። `google/gemini-4-neon-fast` ወይም ምስልና የመሣሪያ ጥሪ የሚደግፍ ሞዴል ይምረጡ። `provider/model` መለያ ማስገባት ይቻላል። Fast ከፍ ያለ ዋጋ አለው። Whisper ድምፅን በኮምፒውተሩ ይጽፋል። ጽሑፍና ምስል ወደ Vercel እና ሞዴል አቅራቢው ይላካሉ። |
| [OpenRouter API](https://openrouter.ai/settings/keys) | ከተገኘ `google/gemini-4-neon` ነባሪ ነው። ምስልና መሣሪያ የሚደግፍ ሞዴል ይምረጡ። **Voice** ያለው የድምፅ ቅንጣት ይቀበላል። ጥያቄውን OpenRouter እና የሞዴል አቅራቢው ይቀበላሉ። |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

ቁልፎችን በ**Settings → Connection** ወይም ከመነሳቱ በፊት በአካባቢ ተለዋዋጮች ያስገቡ። ሁለቱ OpenRouter አንድ ቁልፍ ይጋራሉ። አቅራቢ ሲለወጥ ራስሰር ማዳመጥ ይጠፋል። [Ollama](https://ollama.com/download) ጫኑ፣ የደመና ባህሪያቱን ያጥፉ፣ `ollama pull qwen3-vl:2b-instruct` ያስኪዱና **Ollama** ላይ `127.0.0.1:11434` ሞዴሉን ይምረጡ። Mac ወይም Windows ላይ [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) ውስጥ Qwen4 የመሰለ ሞዴል ይጫኑ፣ የኔትወርክ መጋራት ያጥፉና `127.0.0.1:8080` በሚገኝበት API **Refresh** ይጫኑ።

## በኮምፒውተርዎ ላይ ሞዴል ማስኬድ

ሞዴሎችን ካወረዱ በኋላ ያለ ኢንተርኔት ይሠራሉ። ከOllama፣ Studio ወይም Vercel ጋር ድምፅ ለመጨመር ከStudio ምንጭ Whisper ያስኪዱ። Node.js 22.18+ ወይም 24፣ CMake፣ C++፣ curl እና tar ያስፈልጋሉ። መጫኛው ባለብዙ ቋንቋ `base` (148 MB) ያወርዳል። 488 MB ሞዴል ለማግኘት `--small` ይጨምሩ። አገልጋዩን ክፍት ያድርጉ፣ **Refresh** ይጫኑና **Whisper ready** ይፈልጉ። በትክክል የታወቀ የአካባቢ ትዕዛዝ የምስል ሞዴልን አይጠራም።

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** በኮምፒውተርዎ ላይ MiniCPM-o 4.5 ያስኬዳል። ሞዴሉ ወደ 6.8 GB ነው። ጸጥታ ሳለም በሰከንድ አንድ ምስልና ድምፅ ይቀበላል፣ በጽሑፍም ይመልሳል። በድምፅ ለመጫንና ለመጻፍ የምስል ሞዴል ከWhisper ጋር ይምረጡ። በStudio ማኅደር ከታች ያሉትን ያስኪዱና የአዝራር ቀለም ይጠይቁ።

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## ግላዊነት

Gemini Live እና MiniCPM Live ጸጥ ሲሉም ድምፅና ዋና ማያ ያጋራሉ። MiniCPM በዚሁ ኮምፒውተር ያከናውናል። ሲቋረጥ ጊዜያዊ ፋይሎች ሊቀሩ ይችላሉ። **Listen automatically on launch** ሲከፈት ወዲያው መጋራት ይጀምራል። የግል መስኮቶችን ይዝጉና እርምጃዎችን ይመልከቱ። ሞዴል የተሳሳተ መስኮት ሊመርጥ ወይም የገጽ ጽሑፍን ትዕዛዝ ሊመስለው ይችላል።

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## የምላሽ ፍጥነት

በሙከራ ማያ ገጽ ንግግር መካከል ቀለሙ ከሰማያዊ ወደ ቀይ ተለወጠ። ስምንቱም ምላሾች ቀይ አሉ። መካከለኛው የግንኙነት እና ከድምፅ መጨረሻ እስከ እርምጃ ጥያቄ ጊዜ በGemini 4 Live 0.83 እና 1.31 s፣ በOpenRouter Gemini 3.8 Live 3.47 እና 1.16 s ነበር። ጠቅታው አልተቆጠረም። Gemini Live [በሰከንድ አንድ ምስል](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ይልካል። [Skydive](https://learn.chatgpt.com/docs/features/skydive) ሙከራ ለውጥን ከማየት እስከ ጠቅታ ይለካል።

48 GB ባለው M3 Max ላይ ዝግጁ Whisper ከመጨረሻ ድምፅ እስከ ማሸብለል 369 ms፣ ሲደገም 309 ms ወሰደ። ምስል አላስፈለገም። ክፍት አሞሌ ላይ የ20 `label` ሙከራዎች መካከለኛ 7.7 ms ነበር። ሰንጠረዡ ለእያንዳንዱ ሞዴል ሰባት ሙከራዎችን ከምስል እስከ ምልክት ፍተሻ ይቆጥራል። MiniCPM አዲሱን ቀለም 6/6 ጊዜ በ1.31 s መካከለኛ ጊዜ ተናገረ። ሌላ ሙከራ Memory Saver የማስታወሻ ጫፍን ከ11.47 ወደ 9.89 GiB ቀንሷል።

| የምስል ሞዴል | መካከለኛ ጊዜ | ትክክለኛ ምልክቶች |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## ወጪ

Opensky ነፃ ነው። የአካባቢ ትዕዛዝና ሞዴል የAPI ክፍያ የላቸውም። ChatGPT የCodex ድርሻን ይጠቀማል። ግምቱ በUSD ሲሆን በሰዓት 30 ባለ6 ሰከንድ ትዕዛዝ፣ በትዕዛዝ አንድ እርምጃና ክትትል፣ በሦስት ትዕዛዝ አዲስ ክፍለ ጊዜ ይቆጥራል። የGemini Live ረድፎች መጋራት በቆየበት ጊዜ ይለያሉ።

| ግንኙነት | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## ችግር መፍታት

የሞዴል ዝርዝር ባዶ ከሆነ አገልጋዩን ያስነሱና **Refresh** ይጫኑ። **Text only** ከታየ Whisper እና የማይክ ፈቃድ ይፈትሹ። Mac ላይ ፈቃድ ከሰጡ በኋላ ዳግም ይክፈቱ። Linux ላይ መሣሪያዎችን ይፈትሹ እና ቁልፍ ለመቆጠብ Secret Service ወይም KWallet ይክፈቱ። ጠቅታ ከተሳሳተ ያቁሙ። MiniCPM ካልተጫነ ሌሎች ትልልቅ ሞዴሎችን ያስወግዱ።

## ከምንጭ ኮድ መገንባት

Node.js 24 እና npm ይጠቀሙ። በLinux በቅድሚያ [የዴስክቶፕ መሣሪያዎችን](../linux.md) ይጫኑ።

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

ለቅርጸትና ከመስመር ውጭ ፍተሻ `npm run check`፣ ለግራፊክስ `npm run smoke`፣ ለአካባቢ ሞዴል `npm run test:local -- ollama` ያስኪዱ። `npm run pack` እና `npm run dist -- --publish never` ጥቅሎችን ይገነባሉ። `npm run test:gemini` የAPI ወጪ ሊኖረው ይችላል።

## አስተዋጽኦ እና ፈቃድ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky በMIT ፈቃድ ያለ ገለልተኛ ፕሮጀክት ነው። መጠቀም፣ መለወጥና ቅጂ መፍጠር ይችላሉ። የOpensky መለያ ወይም የግል አገልጋይ አያስፈልግም። የሌሎች ሞዴሎችና አገልግሎቶች የራሳቸው ውሎች አሏቸው። የቅጂ መብት 2026 Saad Kamal እና የOpensky አስተዋጽኦ አድራጊዎች።
