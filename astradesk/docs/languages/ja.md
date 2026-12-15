[← 言語一覧](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · 日本語

[ダウンロード](#download) · [クイックスタート](#quick-start) · [接続先とモデル](#connections) · [ローカルで動かす](#local) · [応答速度](#latency) · [料金](#costs) · [ソースからビルド](#build-from-source)

Opensky は macOS、Windows、Linux のデスクトップを音声やテキストで操作する、実験的なオープンソースアプリです。「ミュートボタンを指して」「輪のある写真をダウンロードして」のように頼むと、アプリを開いたり、ウィンドウをまたいでクリックや入力をしたりできます。[OpenAI Skydive](https://openai.com/index/meet-skydive/) のデモの速さに触発され、公開 API でどこまで待ち時間を短くできるか試すために作りました。開発とテスト、各 OS 向けのパッケージ作成には Codex の [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) を使いました。実行時のモデルは自分で選べます。

<a id="download"></a>

## ダウンロード

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** またはトレイで更新を確認できます。**Check GitHub daily for updates** を有効にすると GitHub を毎日確認します。Mac 版と Linux の AppImage 版ではアプリからインストールでき、`tar.gz` 版は手動で更新します。

| OS | ダウンロード | インストール |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG を開き、Opensky を **Applications** にドラッグします。 |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | セットアップを実行します。ZIP の場合はフォルダー全体を展開し、`Opensky.exe` を開きます。 |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage の場合 `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [デスクトップ用ツール](../linux.md)を導入し、展開したフォルダーで `./opensky` を実行します。 |

Mac と Windows の配布物は署名済みです。Mac のアプリとディスクイメージは Apple の公証も済んでいます。X11 では `xdotool` が必要です。Omarchy / Hyprland の対応は実験段階で、有効なディスプレイは 1 台にしてください。

## 音声で買い物

JB Hi-Fi でピンクの Instax Mini 13 を探し、レビューを開いて、指定したカメラをカートに入れるよう頼みました。操作は購入前に止めています。字幕付きのデモは 33 秒です。Linux で ChatGPT と GPT-6.3 Astra の **Fast** を使った実際の実行は 73 秒で、動画では待ち時間を短縮し、合成音声と音楽を追加しました。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![音声で買い物](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![デスクトップのデモ · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁紙](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[デスクトップのデモ · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁紙](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## クイックスタート

アカウントなしで試すには **Skip for now** を選び、`label こんにちは` と入力して <kbd>Enter</kbd> を押します。画面に一時的なラベルが出ます。

1. 音声操作や画面についての質問にはセットアップの **Connection** を開きます。Google AI Studio のキーがあれば既定は **Gemini 4 Live** です。設定済みの接続先や Codex の ChatGPT ログインも検出します。音声には **Voice** または **Live audio + video** 対応のモデルを選びます。
2. **Continue → Check all permissions** を選びます。Mac では **Accessibility** と **Screen Recording** を許可し、指示があればアプリを開き直します。Windows では管理者権限で実行しているウィンドウは操作できません。Linux ではツールの有無を確認します。音声には **Microphone** を許可します。
3. **Start listening** または **Use text only** を選び、テキストモデルでは **Save changes** を押します。モデル名は入力欄の下に表示され、**Settings → Connection** で変更できます。<kbd>Ctrl</kbd> + <kbd>Space</kbd> またはトレイの **Show Opensky** でバーを開きます。操作中はバーがよけます。キーが競合する場合は **Preferences** を確認してください。

Mac では **Settings → Permissions → Microphone → Allow** を選択します。許可しなかった場合は、macOS の **Privacy & Security → Microphone** で Opensky を有効にして、アプリを完全に終了してから開き直します。

> [!IMPORTANT]
> バーやトレイの **Stop** でセッションを終了できます。グローバルショートカットが有効なら <kbd>Esc</kbd> で作業を中断し、1 秒以内にもう一度押すとバーを隠せます。Hyprland では `opensky --stop` または <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> を設定します。**Gemini Live と MiniCPM Live は無音の間もマイクとメイン画面を共有します。** MiniCPM は端末内で処理します。**Listen automatically on launch** を有効にすると起動時から共有されます。機密情報のあるウィンドウは閉じ、操作を見守ってください。停止前に実行された操作は元に戻りません。

[Opensky · Security](../../SECURITY.md)

### 日本語で使う

**Settings → Connection → Language** の **Automatic** で言語を切り替えながら使えます。日本語を選ぶと短い発話と返答の言語を指定できます。`下にスクロールして` · `上にスクロール` · `電卓を開いて` · `ブラウザを開いて` を文字で入力するとモデルを呼ばずに実行できます。音声の対応言語は接続先により異なります。

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 画面紹介

macOS でサンプルデータを表示しています。権限チェックは OS によって変わります。**Preferences** ではショートカット、マウス速度、カスタム指示を設定できます。

| クイックスタート | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## 接続先とモデル

| **Settings → Connection** | 接続先とモデル | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex に ChatGPT でログインします。発話が途切れた時点で音声クリップと画面を送信します。**Voice** 対応モデルが必要です。 | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | `gemini-4-live` が既定です。音声と画面を連続送信し、返答をバーに表示します。テキストのみでは必要なときに画像を送ります。 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | `gpt-realtime-2.1` が既定です。短い指示には mini も選べます。発話開始時と、発話後に画面が変わっていればその時点の画像を送ります。ChatGPT とは別課金です。 | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | テキストと必要に応じた画像を送信します。既定は上位料金の `google/gemini-4-neon-fast` です。画像とツール呼び出しに対応するモデルか独自の `provider/model` を選べます。音声は Whisper で文字起こしし、テキストと画像が Vercel とモデル提供元に渡ります。 | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | 既定は利用可能なら `google/gemini-4-neon` です。画像とツール呼び出しに対応するモデルを選びます。音声には **Voice** を確認してください。 | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ChatGPT は **Sign in** または `codex login` で接続します。Codex を常駐させ、対応するモデルの **Fast** / **Ultrafast** では発話終了までの無音が 360 ms から 260 ms になります。利用枠の消費が増える場合があります。文の途中で間を取るなら **Use Codex settings** が適しています。失敗時に API 課金へ切り替わることはありません。キーは設定に貼るか、起動前に `GEMINI_API_KEY`、`OPENROUTER_API_KEY`、`AI_GATEWAY_API_KEY`、`OPENAI_API_KEY` を指定します。OpenRouter の二つの接続は同じキーです。接続先を変えると自動リスニングが解除されます。

<a id="local"></a>

## ローカルで動かす

- **Ollama.** Ollama を起動し、`ollama pull qwen3-vl:2b-instruct` を実行して、**Settings → Connection** でモデルを選びます。オフラインで使うときは Ollama のクラウド機能を無効にします。既定の接続先は `127.0.0.1:11434` です。
- **MonstarX Studio.** Mac または Windows の Studio で画像対応モデルを読み込みます。ネットワーク共有を切り、ポート `8080` のローカル API を使います。Opensky で **MonstarX Studio → Refresh** を選んで保存します。Studio 0.6.0 で画像を使うには **Memory Saver** を切ります。
- **Whisper.** 下のコマンドには Node.js 22.18+ または 24、CMake、C++ ツールチェーン、curl、tar が必要です。多言語 `base` は 148 MB で、`--small` を追加すると 488 MB のモデルを取得します。**Refresh** で **Whisper ready** を確認します。短い発話を文字起こしした結果が組み込みコマンドと一致すると、画像を取得せずモデルの呼び出しも省略します。認識違いで意図しない操作が実行される可能性があるため、**Stop** を使える状態で試してください。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** 下のコマンドを Studio のソースフォルダーで実行します。約 6.8 GB のモデルを取得します。Opensky で **MiniCPM Live** を選び、画面上の色などを質問できます。無音でも 1 秒ごとに音声と JPEG をローカルに送ります。返答は文字で、デスクトップの操作には画像対応モデルと Whisper を使います。**Stop** はセッションを閉じ、`--memory-saver` の場合はモデルを解放します。サーバーは <kbd>Ctrl</kbd> + <kbd>C</kbd> で終了します。

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## 応答速度

画面をいつ取得するか、複数のモデルが同じチェックボックスをなぜ外したか、ライブの音声や映像を試して分かったことを記事にまとめました。[技術記事](https://saadkamal.github.io/opensky/inside-opensky/)

元になった Skydive は操作中も画面と音声を追跡します。デスクトップの全機能を利用できる OpenAI の公開 API は見つかりませんでした。Gemini Live では操作中も情報を送れますが、動画は最大 1 fps なので画面の変化が届くまで最大約 1 秒かかります。Opensky は組み込みの指示を先に処理し、必要な場合に画面を取得します。

模擬デスクトップを発話の途中で青から赤にすると、2 モデル各 4 回の全試行で「赤」を選びました。音声の終わりから操作リクエストまでの中央値は Gemini 4 Live（Google）が 1.31 秒、Gemini 3.8 Live（OpenRouter）が 1.16 秒でした。接続はそれぞれ 0.83 秒、3.47 秒。合成音声と実 API を使い、クリック前に測定を止めています。

M3 Max、48 GB では起動済みの Whisper で「scroll down」が 369 ms、再試行は 309 ms で操作リクエストになりました。以下はメモリー内の画像から指定の位置を検証するまでの中央値と、7 個の部品への命中数です。外れた試行も時間に含みます。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live は変化後の色を 6 回すべてで正答し、起動済みの状態で文字の応答は中央値 1.31 秒でした。別の計測で Studio の **Memory Saver** はサーバーの最大メモリーを 11.47 GiB から 9.89 GiB に抑えました。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 料金

Opensky は無料で、組み込み指示とローカルモデルに API 料金はありません。ChatGPT は Codex の利用枠を使います。下表は発話 6 秒の指示を毎時 30 回、それぞれ操作 1 回と追加応答 1 回、3 指示ごとに新しいセッションとして試算した米ドル額です。Gemini Live は同じ 30 指示でも共有を続ける時間で変わります。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## モデルを使わないコマンド

ライブで共有中なら **Stop** を押します。バーに `open calculator`、`open files`、`open browser` を入力してアプリを開けます。起動できるアプリはデスクトップの構成によります。`scroll down`、`scroll up 400`、`scroll down a little` はポインターの下をスクロールします。`next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection` も試せます。

`click` は <kbd>Enter</kbd> で送信し、ポインターの位置をクリックします。`type Hello` は前面のアプリに文字を入力します。`press primary+a` は Mac で Command+A、Windows と Linux では Ctrl+A です。`label Look here` は一時的な目印になります。

`screenshot` はクリップボードを画面画像で置き換えます。`record 3` は音声のない WebM を Movies または Videos に保存します。範囲は 1〜15 秒です。Apple Silicon でバーを開いた状態で行った `label` の 20 回の試行では、送信から表示更新まで中央値 7.7 ms、95 パーセンタイル 10.1 ms でした。画面の再描画時間は含みません。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## うまく動かないとき

空白の文書で入力とポインターの位置を確認してください。Hyprland は 1 画面で `grim`、`wtype`、`wlrctl`、XWayland を使います。ほかの Wayland デスクトップは操作できません。Linux でキーの保存には Secret Service か KWallet、トレイには StatusNotifier のホストが必要です。モデル一覧が空ならローカルサーバーを起動し **Refresh** を押し、**Text only** なら Whisper を確認します。ショートカットが効かなければ **Preferences** や Omarchy の割り当てを確認し、先に停止キーを試してください。

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ソースからビルド

Node.js 24 と npm を使います。Linux では先に[デスクトップ用ツール](../linux.md)を入れてください。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` は書式とオフラインテスト、`npm run smoke` は合成画面を使う GUI テスト、`npm run pack` は未梱包アプリのビルド、`npm run dist` は配布物の作成です。`npm run test:local -- ollama` でローカル画像モデルを計測できます。`npm run test:gemini` は実 API に接続するため料金がかかる場合があります。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky は独立したプロジェクトです。[MIT ライセンス](../../LICENSE)で使用、改変、フォークできます。Opensky 独自のアカウントやバックエンドは不要です。外部サービスやモデルの利用条件、[計測のクレジット](../../demo/README.md#credits)も確認できます。

© 2026 Saad Kamal
