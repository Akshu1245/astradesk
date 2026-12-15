[← 语言列表](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · 简体中文

[下载](#download) · [快速上手](#quick-start) · [选择连接和模型](#connections) · [在本机运行](#local) · [响应速度](#latency) · [使用费用](#costs) · [从源码构建](#build-from-source)

Opensky 是一款实验性开源应用，可用语音或文字操作 macOS、Windows 和 Linux 桌面。视频通话中找不到控件？试试“指出静音按钮”。浏览图库时，可以说“下载那张带圆环的图片”。Opensky 能打开应用、点击、输入，还能跨窗口操作。[OpenAI Skydive](https://openai.com/index/meet-skydive/) 演示中的响应速度是这个项目的灵感来源。我想试试公开 API 能把等待时间缩短到什么程度，并用 Codex 中的 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 编写应用和测试、优化延迟并为三个平台打包。运行时可以自己选择模型。

<a id="download"></a>

## 下载

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

通过 **Settings → Preferences → Check for Updates** 或托盘检查更新。可选启用 **Check GitHub daily for updates**。Mac 和 Linux AppImage 可在应用内安装更新，`tar.gz` 需要手动更新。

| OS | 下载 | 安装 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | 打开 DMG，将 Opensky 拖入“应用程序”（**Applications**）。 |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | 运行安装程序。使用 ZIP 时，请完整解压文件夹，再打开 `Opensky.exe`。 |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | 使用 AppImage 时请运行 `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · 安装[桌面工具](../linux.md)，解压后在目录中运行 `./opensky`。 |

Mac 和 Windows 下载文件均已签名，Apple 已对 Mac 应用和磁盘映像完成公证。X11 使用 `xdotool`。Omarchy / Hyprland 支持仍处于实验阶段，需要只启用一台显示器。

## 用语音购物

演示中，我让 Opensky 在 JB Hi-Fi 查找粉色 Instax Mini 13，打开评论，再把相机加入购物车，操作在下单前停止。带字幕的演示长 33 秒。实际在 Linux 上使用 ChatGPT 的 GPT-6.3 Astra **Fast** 模式运行了 73 秒，我剪短了停顿，并加入合成旁白和音乐。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![用语音购物](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![桌面演示 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁纸](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[桌面演示 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁纸](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## 快速上手

无需账号即可试用。选择 **Skip for now**，输入 `label 你好`，按 <kbd>Enter</kbd>，屏幕上会短暂显示标签。

1. 要用语音或询问屏幕内容，请打开设置向导中的 **Connection**。有 Google AI Studio 密钥时，默认使用 **Gemini 4 Live**。Opensky 也会检测已配置的服务商或 Codex 中现有的 ChatGPT 登录。没有检测到时，设置向导首先提供 Gemini 4 Live。语音模型需标有 **Voice** 或 **Live audio + video**。
2. 选择 **Continue → Check all permissions**。在 Mac 上授予 **Accessibility** 和 **Screen Recording** 权限，按提示重新打开应用。Windows 不能控制以提升权限运行的窗口。Linux 会检查桌面工具。语音输入需要 **Microphone** 权限。
3. 选择 **Start listening** 或 **Use text only**，使用文本模型时选 **Save changes**。输入框下会显示服务商与模型，可以在 **Settings → Connection** 更换。按 <kbd>Ctrl</kbd> + <kbd>Space</kbd> 或从托盘选 **Show Opensky**。执行时指令栏会让开。快捷键冲突时，查看 **Preferences**。

在 Mac 上选择 **Settings → Permissions → Microphone → Allow**。如果之前拒绝过授权，请在 macOS 的 **Privacy & Security → Microphone** 中允许 Opensky，然后彻底退出应用再重新打开。

> [!IMPORTANT]
> 从指令栏或托盘选 **Stop** 可结束会话。支持全局快捷键时，按 <kbd>Esc</kbd> 停止任务，一秒内再按一次可隐藏指令栏。在 Hyprland 中绑定 `opensky --stop`，例如 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>。**Gemini Live 和 MiniCPM Live 在静音时也共享麦克风和主屏幕。** MiniCPM 在本机处理数据。启用 **Listen automatically on launch** 后，打开应用即开始共享。关闭含有隐私内容的窗口，观察每步操作。停止无法撤销已发生的点击或按键。

[Opensky · Security](../../SECURITY.md)

### 使用简体中文

在 **Settings → Connection → Language** 中保留 **Automatic** 自动切换，或选择简体中文用于短语音指令与回复。输入 `向下滚动` · `向上滚动` · `打开计算器` · `打开浏览器` 可以不调用模型直接执行。复杂请求和语音理解取决于所选模型。

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 界面截图

截图使用 macOS 和示例数据。各系统的权限检查不同。可以在 **Preferences** 调整快捷键、鼠标速度和自定义指令。

| 快速上手 | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## 选择连接和模型

| **Settings → Connection** | 选择连接和模型 | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | 通过 Codex 登录 ChatGPT。说话暂停后发送语音片段和截图。语音需要标有 **Voice** 的模型。 | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | 持续传输音频和屏幕画面，默认 `gemini-4-live`。回复显示在指令栏，仅文本模式下按需传图。 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | 持续发送音频，默认 `gpt-realtime-2.1`，简短指令可试 mini。开始说话时发送截图，到暂停时画面如有变化再补传。费用与 ChatGPT 分开。 | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | 发送文本和按需截取的画面。默认是价格较高的 `google/gemini-4-neon-fast`。可选择支持图片和工具调用的模型或输入 `provider/model`。Whisper 在本机转写语音，Vercel 和模型提供商会收到转写文本与截图。 | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | 默认在可用时使用 `google/gemini-4-neon`。选择支持图片和工具调用的模型，语音需有 **Voice** 标记。 | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

用 **Sign in** 或 `codex login` 登录。Opensky 会保持 Codex 就绪。支持的模型可用 **Fast** 或 **Ultrafast**，将判定发言结束的停顿从 360 ms 缩至 260 ms，也可能更快消耗额度。说话常在句中停顿可用 **Use Codex settings**。请求失败时不会切换至 API 计费。在设置中粘贴密钥，或在启动前设 `GEMINI_API_KEY`、`OPENROUTER_API_KEY`、`AI_GATEWAY_API_KEY`、`OPENAI_API_KEY`。两种 OpenRouter 连接共用密钥，切换服务商会关闭自动监听。

<a id="local"></a>

## 在本机运行

- **Ollama.** 启动 Ollama，执行 `ollama pull qwen3-vl:2b-instruct`，然后在 **Settings → Connection** 中选择模型。默认地址 `127.0.0.1:11434`。离线使用前关闭 Ollama 的云端功能。
- **MonstarX Studio.** 在 Mac 或 Windows 的 Studio 中加载支持图片的模型，关闭网络共享，保留端口 `8080` 的本机 API。在 Opensky 选 **MonstarX Studio**，再点 **Refresh** 并保存。Studio 0.6.0 要处理图片须关闭 **Memory Saver**。
- **Whisper.** 下列命令需 Node.js 22.18+ 或 24、CMake、C++ 工具链、curl 和 tar。多语言 `base` 模型为 148 MB，给安装命令加 `--small` 可下载 488 MB 的模型。运行服务器后在 Opensky 点击 **Refresh**，确认显示 **Whisper ready**。如果转写结果匹配内置指令，就跳过截图和视觉模型。Whisper 可能听错并触发动作，请随时准备按 **Stop**。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** 在 Studio 源码目录执行以下命令。模型文件约 6.8 GB，构建需要额外空间。在 Opensky 中选 **MiniCPM Live**，可以询问不断变化的屏幕，并收到文本回复。无声时也每秒向本机服务器发送音频和一张 JPEG。执行桌面操作请用视觉模型配合 Whisper。**Stop** 结束会话，使用 `--memory-saver` 时会释放模型。用 <kbd>Ctrl</kbd> + <kbd>C</kbd> 关闭终端服务器。

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## 响应速度

我写下了应用如何选择截图时机、为什么几个模型都找错了同一个复选框，以及测试实时音频和视频的结果。[技术文章](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive 可以在执行动作时继续感知声音和画面。我未找到提供完整桌面会话的 OpenAI 公开 API。Gemini Live 支持同时传送声音和画面，但视频上限为每秒一帧，最新变化可能要等近一秒。Opensky 会先识别内置指令，再按需获取画面。

测试中，模拟桌面在语音中途从蓝色变红。两个模型各跑四次，八次均报告红色。Gemini 4 Live（Google）连接中位数为 0.83 秒，语音结束至首个操作请求为 1.31 秒。Gemini 3.8 Live（OpenRouter）分别为 3.47 秒和 1.16 秒。数据使用合成语音和真实 API，计时在点击或按键前结束，与 Skydive 的点击延迟指标不同。

在 48 GB 的 M3 Max 上，预热后的 Whisper 从语音结束到滚动请求用时 369 ms，重复测试为 309 ms，均无需截图。下表比较七个界面控件上的定位表现。从图片已在内存中开始计时，到检查所提位置时结束，未命中的尝试也计入延迟。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 的六次预热测试均识别出新颜色，文字响应中位数为 1.31 秒。另一次独立测试中，Studio 的 **Memory Saver** 将服务器采样内存峰值从 11.47 GiB 降至 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 使用费用

Opensky 免费。内置指令和本地模型没有 API 费用，ChatGPT 使用 Codex 额度。下表按每小时 30 条语音指令、每条 6 秒、每条一次动作和一次后续回复、每三条开启新会话来估算。金额为美元。Gemini Live 两项的指令数相同，区别是每小时持续共享的分钟数。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## 内置指令

若有听取或共享会话，先按 **Stop**，再把指令输到栏中。`open calculator`、`open files`、`open browser` 打开对应应用，具体取决于桌面环境。`scroll down`、`scroll up 400` 和 `scroll down a little` 滚动指针下的区域。

也可以试 `next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection`。`click` 用 <kbd>Enter</kbd> 提交，在指针处点击。`type Hello` 向当前应用输入文字。`press primary+a` 在 Mac 是 Command+A，在 Windows 和 Linux 是 Ctrl+A。`label Look here` 临时显示标签。

`screenshot` 把屏幕图像放进剪贴板并覆盖原内容；`record 3` 保存无声 WebM 至 Movies 或 Videos，允许 1–15 秒。Apple Silicon Mac 上指令栏已打开时，20 次 `label` 测试从提交到更新叠层的中位数为 7.7 ms，第 95 百分位为 10.1 ms，未计屏幕刷新。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 排查问题

若点击偏离，先用空白文档检查显示比例和焦点。Hyprland 依赖 XWayland、`grim`、`wtype`、`wlrctl`，其他 Wayland 桌面尚无法控制。Linux 托盘需要状态通知服务，保存密钥要解锁 Secret Service 或 KWallet。模型列表为空就启动本机服务并点 **Refresh**，看到 **Text only** 就检查 Whisper。Omarchy 应先测试停止快捷键。用普通用户身份运行。

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 从源码构建

请使用 Node.js 24 和 npm。Linux 上先安装[桌面工具](../linux.md)。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` 检查格式并运行离线测试，`npm run smoke` 用模拟画面启动隔离的图形测试，`npm run pack` 生成解包应用，`npm run dist` 制作安装包。`npm run test:local -- ollama` 用示例截图测试本地模型。`npm run test:gemini` 调用真实 API，可能收费。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky 是独立项目，依据 [MIT 许可证](../../LICENSE) 使用、修改或派生。无需 Opensky 账号或私有后端。第三方模型、工具和托管服务遵循各自条款。[基准测试鸣谢](../../demo/README.md#credits)。

© 2026 Saad Kamal
