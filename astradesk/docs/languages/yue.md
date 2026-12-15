[← 語言一覽](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · 粵語

[下載](#download) · [快速上手](#quick-start) · [揀連線同模型](#connections) · [喺自己部機度行](#local) · [反應有幾快](#latency) · [費用](#costs) · [用原始碼建置](#build-from-source)

Opensky 係個實驗性開源應用程式，可以用把聲或者打字操作 macOS、Windows 同 Linux 嘅桌面。開緊視像會議搵唔到掣？試吓講「指畀我睇靜音掣喺邊」。睇緊相簿就可以叫佢「下載有圓環嗰張」。佢可以開程式、撳掣、打字，亦可以跨視窗做嘢。[OpenAI Skydive](https://openai.com/index/meet-skydive/) 示範嘅反應速度啟發咗呢個實驗，想睇吓公開 API 可以做到幾快。我用 Codex 嘅 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 寫應用程式、做測試、縮短等候時間同砌好三個平台嘅安裝檔。用嗰陣由你自己揀模型。

<a id="download"></a>

## 下載

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

去 **Settings → Preferences → Check for Updates** 或者系統匣睇有冇更新。想每日去 GitHub 查，可以開 **Check GitHub daily for updates**。Mac 同 Linux AppImage 可以喺應用程式直接更新，`tar.gz` 就要自己更新。

| OS | 下載 | 安裝 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | 打開 DMG，將 Opensky 拖入「應用程式」（**Applications**）。 |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | 執行安裝程式。用 ZIP 嘅話就解壓成個資料夾，再開 `Opensky.exe`。 |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | 用 AppImage 就行 `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · 裝好[桌面工具](../linux.md)，解壓後喺個資料夾入面執行 `./opensky`。 |

Mac 同 Windows 嘅下載檔都有簽署。Apple 已經公證 Mac 應用程式同磁碟映像檔。Omarchy / Hyprland 仲係實驗功能，要得一個啟用咗嘅螢幕。X11 用 `xdotool`。

## 用把聲買嘢

我叫 Opensky 喺 JB Hi-Fi 搵粉紅色 Instax Mini 13、打開評價，再將部相機放入購物車，去到落單前就停咗。有字幕嘅示範片長 33 秒。實際喺 Linux 用 ChatGPT 同 GPT-6.3 Astra **Fast** 做嗰次用咗 73 秒。我剪走咗等候，仲加咗合成旁白同音樂。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![用把聲買嘢](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![桌面示範 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 桌布](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[桌面示範 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 桌布](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## 快速上手

想唔開帳戶試吓，可以揀 **Skip for now**，打 `label 你好` 再撳 <kbd>Enter</kbd>，畫面會短暫顯示個標籤。

1. 想用把聲指揮，或者問畫面上有乜，就去設定入面嘅 **Connection**。有 Google AI Studio 密鑰就預設用 **Gemini 4 Live**。應用程式亦會睇吓有冇設定好其他供應商，或者 Codex 有冇登入 ChatGPT。揀語音模型嗰陣睇有冇 **Voice** 或 **Live audio + video**。
2. 揀 **Continue → Check all permissions**。Mac 要畀 **Accessibility** 同 **Screen Recording** 權限，有提示就重新開 Opensky。Windows 控制唔到用提升權限開嘅視窗。Linux 會檢查所需嘅桌面工具。用把聲要開 **Microphone**。
3. 揀 **Start listening** 或 **Use text only**，文字模型就揀 **Save changes**。輸入欄下面會顯示模型，可以去 **Settings → Connection** 改。撳 <kbd>Ctrl</kbd> + <kbd>Space</kbd>，或者喺系統匣揀 **Show Opensky**。做緊嘢嗰陣指令列會讓開。如果撞咗快捷鍵，就睇 **Preferences**。

喺 Mac 度揀 **Settings → Permissions → Microphone → Allow**。如果之前拒絕過，就去 macOS 嘅 **Privacy & Security → Microphone** 畀 Opensky 權限，再完全退出應用程式同重新打開。

> [!IMPORTANT]
> 喺指令列或系統匣撳 **Stop** 完結連線。全域快捷鍵用到嘅話，撳 <kbd>Esc</kbd> 停低，1 秒內再撳一次收埋指令列。Hyprland 可以用 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> 行 `opensky --stop`。**Gemini Live 同 MiniCPM Live 就算冇人講嘢，都會共享咪高峰同主畫面。** MiniCPM 喺本機處理。開咗 **Listen automatically on launch** 就會一開應用程式開始共享。關埋有私人資料嘅視窗，睇住佢做。已經撳咗嘅掣或者打咗嘅字唔會因為停止而還原。

[Opensky · Security](../../SECURITY.md)

### 用廣東話

去 **Settings → Connection → Language** 揀廣東話做短語音指令同答覆，用 **Automatic** 就可以轉嚟轉去。打入 `向下碌` · `向上碌` · `打開計數機` · `打開瀏覽器` 就唔使叫模型做。語音同複雜問題要睇個模型識唔識。本機 Whisper 冇廣東話語言代碼，揀廣東話時可以打字，或者用支援廣東話嘅語音供應商。

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 介面睇真啲

圖中係 macOS 同範例資料。唔同系統會有唔同嘅權限檢查。去 **Preferences** 可以改快捷鍵、滑鼠速度同自訂指示。

| 快速上手 | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## 揀連線同模型

| **Settings → Connection** | 揀連線同模型 | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | 用 Codex 登入 ChatGPT。你停一停之後先上傳音訊片段同截圖，語音要揀 **Voice**。 | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | 預設 `gemini-4-live`，一路上傳把聲同畫面更新，文字答覆會喺指令列出現。純文字模式有需要先傳畫面。 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | 預設 `gpt-realtime-2.1`，短指令都可以試 mini。你開始講嗰陣傳一張圖，停口時畫面有變就再傳。費用同 ChatGPT 分開。 | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | 傳送文字同有需要嘅截圖。預設係收費較高嘅 `google/gemini-4-neon-fast`，可以揀支援圖片同工具呼叫嘅模型或輸入 `provider/model`。Whisper 喺本機轉錄把聲，文字同截圖會傳畀 Vercel 同模型供應商。 | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | 有得用嘅話預設係 `google/gemini-4-neon`。揀支援圖片同工具嘅模型。用語音要睇有冇 **Voice**。 | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

可以揀 **Sign in** 或行 `codex login`。Opensky 會保持 Codex 就緒。有支援嘅模型用 **Fast** 或 **Ultrafast**，判斷你講完嘅停頓由 360 ms 減到 260 ms，亦可能用多啲額度。成日講到一半停低嘅話，可用 **Use Codex settings**。請求失敗唔會轉做 API 收費。密鑰可以填喺設定，或者開之前設 `GEMINI_API_KEY`、`OPENROUTER_API_KEY`、`AI_GATEWAY_API_KEY` 或 `OPENAI_API_KEY`。兩個 OpenRouter 模式共用密鑰；轉供應商會關咗自動聆聽。

<a id="local"></a>

## 喺自己部機度行

- **Ollama.** 開 Ollama，行 `ollama pull qwen3-vl:2b-instruct`，再喺 **Settings → Connection** 揀模型。預設連 `127.0.0.1:11434`。要離線就關咗 Ollama 嘅雲端功能。
- **MonstarX Studio.** 喺 Mac 或 Windows 嘅 Studio 載入支援圖片嘅模型，關咗網絡共享，用連接埠 `8080` 嘅本機 API。跟住喺 Opensky 揀 **MonstarX Studio**，撳 **Refresh** 同儲存。Studio 0.6.0 要關咗 **Memory Saver** 先睇到圖片。
- **Whisper.** 下面嘅指令需要 Node.js 22.18+ 或 24、CMake、C++ 工具鏈、curl 同 tar。會下載 148 MB 嘅多語言 `base`，設定時加 `--small` 就下載 488 MB 嘅模型。開咗伺服器之後撳 **Refresh**，睇有冇 **Whisper ready**。聽寫文字啱啱好係內置指令，就唔使截圖同叫視覺模型。Whisper 有時會聽錯就即刻做咗，試嗰陣要預備撳 **Stop**。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** 喺 Studio 原始碼資料夾執行下面嘅指令，模型大約 6.8 GB。喺 Opensky 揀 **MiniCPM Live** 再問畫面，而佢會用文字答。一秒一段音訊加一張 JPEG 會傳畀本機伺服器，靜咗都照傳。想聲控桌面就用視覺模型加 Whisper。**Stop** 可以截斷連線，用 `--memory-saver` 仲會釋放模型。終端機撳 <kbd>Ctrl</kbd> + <kbd>C</kbd> 停伺服器。

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## 反應有幾快

我寫低咗個程式點決定幾時截圖、點解幾個模型都指錯同一個核取方塊，同埋我試直播聲畫學到啲乜。[技術文章](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive 做緊嘢都可以一邊聽同睇，我當時搵唔到 OpenAI 有畀成套桌面功能用嘅公開 API。Gemini Live 做緊都可以繼續串流，但影片每秒最多一格，新畫面可能差唔多一秒先到。Opensky 先比對內置指令，有需要先截圖。

將模擬畫面喺講緊嗰陣由藍轉紅，兩個模型各試四次，八次都答紅色。Gemini 4 Live（Google）嘅連線時間中位數係 0.83 秒，最後一個音到有動作請求係 1.31 秒；Gemini 3.8 Live（OpenRouter）係 3.47 秒同 1.16 秒。用合成聲同真 API，喺點擊前停錶，同 Skydive 計點擊嘅方法唔同。

48 GB M3 Max 上預先載好 Whisper，「scroll down」由講完到發出請求用咗 369 ms，重試係 309 ms，兩次都冇截圖。下面係用七個介面控件試指位嘅中位數同命中數。圖已經喺記憶體先開始計，到檢查完位置停錶，指錯嘅都有計。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 預先載好後六次都答中咗新顏色，出文字嘅中位數係 1.31 秒。另一次量度，Studio 嘅 **Memory Saver** 將伺服器嘅取樣記憶體峰值由 11.47 GiB 減到 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 費用

Opensky 免費。內置指令同本機模型冇 API 費，ChatGPT 會用 Codex 額度。下面係美元估算，每小時 30 條、每條 6 秒嘅語音指令，各有一個動作同一次後續答覆，每三條開過個連線。Gemini Live 兩行嘅指令數一樣，收費差別係共享咗幾耐。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## 內置指令

共享緊嗰陣先撳 **Stop**。`open calculator`、`open files`、`open browser` 會開桌面上對應嘅程式。`scroll down`、`scroll up 400`、`scroll down a little` 會碌滑鼠指住嗰度。

可以試埋 `next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection`。`click` 用 <kbd>Enter</kbd> 送出，就會撳指標嗰度。`type Hello` 喺用緊嘅程式打字。`press primary+a` 即係 Mac 嘅 Command+A 或 Windows 同 Linux 嘅 Ctrl+A。`label Look here` 會短暫顯示標籤。

`screenshot` 將畫面放入剪貼簿，覆蓋原有內容。`record 3` 喺 Movies 或 Videos 儲存無聲 WebM，長度可填 1 至 15 秒。喺 Apple Silicon Mac 開住指令列試 20 次 `label`，由送出到更新疊層嘅中位數係 7.7 ms，第 95 百分位係 10.1 ms。未計螢幕重新整理。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 有問題點算

如果撳錯位置，用空白文件試吓焦點同縮放。Hyprland 要有 XWayland、`grim`、`wtype`、`wlrctl`，其他 Wayland 桌面暫時控制唔到。Linux 系統匣要有狀態通知服務，儲密鑰要解鎖 Secret Service 或 KWallet。模型清單係空嘅就開本機服務再撳 **Refresh**，見到 **Text only** 就檢查 Whisper。Omarchy 要試好停止快捷鍵，用一般用戶身份行。

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 用原始碼建置

用 Node.js 24 同 npm。Linux 先裝[桌面工具](../linux.md)。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` 檢查格式同執行離線測試，`npm run smoke` 用模擬畫面做獨立圖形測試。`npm run pack` 建置未封裝嘅程式，`npm run dist` 整安裝檔。`npm run test:local -- ollama` 試本機視覺模型。`npm run test:gemini` 會用真 API，可能收費。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky 係獨立項目，可以跟 [MIT 授權條款](../../LICENSE)使用、修改或者開分支。唔需要 Opensky 帳戶或者私人後端。其他服務同模型有自己嘅條款。[基準測試致謝](../../demo/README.md#credits)。

© 2026 Saad Kamal
