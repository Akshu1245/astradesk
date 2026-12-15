[← Ngôn ngữ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · Tiếng Việt

[Tải xuống](#download) · [Bắt đầu nhanh](#quick-start) · [Chọn kết nối và mô hình](#connections) · [Chạy trên máy cá nhân](#local) · [Tốc độ phản hồi](#latency) · [Chi phí](#costs) · [Biên dịch từ mã nguồn](#build-from-source)

Opensky là ứng dụng mã nguồn mở thử nghiệm giúp điều khiển màn hình nền macOS, Windows và Linux bằng giọng nói hoặc văn bản. Trong cuộc gọi video, hãy thử “Chỉ cho tôi nút tắt mic”. Khi xem thư viện ảnh, hãy thử “Tải ảnh có mấy chiếc nhẫn về”. Opensky có thể mở ứng dụng, nhấp và gõ trên nhiều cửa sổ. Tốc độ của [OpenAI Skydive](https://openai.com/index/meet-skydive/) là nguồn cảm hứng để thử xem API công khai có thể giảm thời gian chờ đến đâu. Tôi dùng [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) trong Codex để viết ứng dụng, kiểm thử và đóng gói cho cả ba hệ điều hành. Bạn tự chọn mô hình khi chạy.

<a id="download"></a>

## Tải xuống

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

Kiểm tra qua **Settings → Preferences → Check for Updates** hoặc khay hệ thống. Có thể bật **Check GitHub daily for updates**. Mac và Linux AppImage cài bản cập nhật ngay trong ứng dụng. Với `tar.gz`, hãy cập nhật thủ công.

| OS | Tải xuống | Cài đặt |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | Mở DMG rồi kéo Opensky vào thư mục **Applications**. |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | Chạy trình cài đặt. Nếu dùng ZIP, giải nén toàn bộ thư mục rồi mở `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | Với AppImage, chạy `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · Cài [công cụ màn hình nền](../linux.md), giải nén rồi chạy `./opensky`. |

Gói tải cho Mac và Windows đã được ký số. Apple đã công chứng ứng dụng và ảnh đĩa Mac. Hỗ trợ Omarchy / Hyprland đang thử nghiệm và cần một màn hình hoạt động. X11 dùng `xdotool`.

## Mua sắm bằng giọng nói

Tôi nhờ Opensky tìm máy ảnh Instax Mini 13 màu hồng trên JB Hi-Fi, mở phần đánh giá rồi thêm vào giỏ hàng. Phiên làm việc dừng trước khi mua. Video có phụ đề dài 33 giây. Lần chạy trên Linux với ChatGPT và GPT-6.3 Astra **Fast** mất 73 giây. Tôi cắt bớt thời gian chờ và thêm giọng đọc tổng hợp cùng nhạc. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Mua sắm bằng giọng nói](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![Demo thao tác trên máy tính · 3 phút 40 giây · 2048 → LibreOffice → Excalidraw → hình nền](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[Demo thao tác trên máy tính · 3 phút 40 giây · 2048 → LibreOffice → Excalidraw → hình nền](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## Bắt đầu nhanh

Chọn **Skip for now** để thử khi chưa có tài khoản. Gõ `label Xin chào` rồi nhấn <kbd>Enter</kbd>. Nhãn sẽ hiện trên màn hình trong chốc lát.

1. Để dùng giọng nói hoặc hỏi về màn hình, mở **Connection**. Nếu có khóa Google AI Studio, mặc định dùng **Gemini 4 Live**. Opensky cũng nhận biết nhà cung cấp đã cấu hình hoặc tài khoản ChatGPT đã đăng nhập trong Codex. Chọn mô hình có **Voice** hoặc **Live audio + video** nếu muốn nói.
2. Chọn **Continue → Check all permissions**. Trên Mac cấp quyền **Accessibility** và **Screen Recording**, rồi mở lại ứng dụng nếu được yêu cầu. Trên Windows, ứng dụng không điều khiển được cửa sổ chạy với quyền quản trị. Trên Linux, ứng dụng kiểm tra các công cụ màn hình nền. Cho phép **Microphone** để dùng giọng nói.
3. Chọn **Start listening** hoặc **Use text only**. Với mô hình văn bản, chọn **Save changes**. Mô hình hiện dưới ô nhập, có thể đổi ở **Settings → Connection**. Nhấn <kbd>Ctrl</kbd> + <kbd>Space</kbd> hoặc chọn **Show Opensky** từ khay hệ thống. Thanh lệnh tránh sang một bên khi làm việc. Nếu trùng phím tắt, hãy xem **Preferences**.

Trên Mac, chọn **Settings → Permissions → Microphone → Allow**. Nếu đã từ chối quyền, cho phép Opensky trong **Privacy & Security → Microphone** của macOS, rồi thoát hẳn ứng dụng và mở lại.

> [!IMPORTANT]
> Chọn **Stop** trên thanh lệnh hoặc khay để kết thúc phiên. Khi có phím tắt toàn cục, nhấn <kbd>Esc</kbd> để dừng, sau đó nhấn lại trong vòng một giây để ẩn thanh. Trên Hyprland, đặt `opensky --stop` cho <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live và MiniCPM Live tiếp tục chia sẻ mic và màn hình chính cả lúc im lặng.** MiniCPM xử lý trên máy. **Listen automatically on launch** bắt đầu chia sẻ ngay khi mở ứng dụng. Hãy đóng các cửa sổ riêng tư và theo dõi thao tác. **Stop** không hoàn tác những gì đã xảy ra.

[Opensky · Security](../../SECURITY.md)

### Dùng tiếng Việt

Mở **Settings → Connection → Language**. Giữ **Automatic** để đổi qua lại giữa các tiếng, hoặc chọn tiếng Việt cho lệnh nói ngắn và câu trả lời. Gõ `Cuộn xuống` · `Cuộn lên` · `Mở máy tính` · `Mở trình duyệt` để chạy lệnh cục bộ. Khả năng hiểu yêu cầu dài và nhận dạng giọng nói tùy mô hình.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Giao diện Opensky

Ảnh chụp trên macOS dùng dữ liệu mẫu. Kiểm tra quyền thay đổi tùy hệ điều hành. Vào **Preferences** để đổi phím tắt, tốc độ chuột và chỉ dẫn tùy chỉnh.

| Bắt đầu nhanh | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## Chọn kết nối và mô hình

| **Settings → Connection** | Chọn kết nối và mô hình | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Đăng nhập ChatGPT qua Codex. Khi bạn ngừng nói, Opensky gửi đoạn ghi âm và ảnh màn hình. Chọn mô hình **Voice** nếu dùng mic. | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | Truyền liên tục âm thanh và cập nhật màn hình, mặc định `gemini-4-live`. Chế độ văn bản chỉ gửi ảnh khi cần. | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | Mặc định `gpt-realtime-2.1`, có thể thử mini cho lệnh ngắn. Gửi ảnh khi bạn bắt đầu nói và gửi ảnh mới nếu màn hình đổi lúc bạn ngừng. Tính phí riêng với ChatGPT. | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | Gửi văn bản và ảnh khi cần. Mặc định dùng `google/gemini-4-neon-fast` với giá cao hơn. Chọn mô hình hỗ trợ ảnh và công cụ, hoặc nhập `provider/model`. Whisper chuyển giọng nói thành chữ ngay trên máy. Vercel và nhà cung cấp mô hình nhận bản chép lời và ảnh màn hình. | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | Mặc định dùng `google/gemini-4-neon` nếu có. Chọn mô hình hỗ trợ ảnh và gọi công cụ. Tìm **Voice** để dùng âm thanh. | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

Dùng **Sign in** hoặc `codex login`. Opensky giữ Codex sẵn sàng. Với mô hình hỗ trợ, **Fast** và **Ultrafast** giảm khoảng lặng kết thúc từ 360 ms xuống 260 ms và có thể tốn hạn mức hơn. Chọn **Use Codex settings** nếu hay ngừng giữa câu. Lỗi yêu cầu không tự chuyển sang tính phí API. Dán khóa vào cài đặt hoặc đặt `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, hoặc `OPENAI_API_KEY` trước khi chạy. Hai kết nối OpenRouter dùng chung khóa. Đổi nhà cung cấp sẽ tắt nghe tự động.

<a id="local"></a>

## Chạy trên máy cá nhân

- **Ollama.** Khởi động Ollama, chạy `ollama pull qwen3-vl:2b-instruct` rồi chọn mô hình trong **Settings → Connection**. Địa chỉ mặc định `127.0.0.1:11434`. Tắt tính năng đám mây của Ollama để dùng ngoại tuyến.
- **MonstarX Studio.** Nạp mô hình hỗ trợ ảnh trong Studio trên Mac hoặc Windows. Tắt chia sẻ mạng và dùng API cục bộ ở cổng `8080`. Trong Opensky chọn **MonstarX Studio**, nhấn **Refresh** và lưu. Tắt **Memory Saver** trong Studio 0.6.0 nếu cần xử lý ảnh.
- **Whisper.** Các lệnh dưới đây cần Node.js 22.18+ hoặc 24, CMake, bộ công cụ C++, curl và tar. Mô hình `base` đa ngôn ngữ 148 MB, thêm `--small` lúc thiết lập để tải mô hình 488 MB. Khởi động máy chủ, nhấn **Refresh** và tìm **Whisper ready**. Nếu bản chép lời khớp lệnh có sẵn, Opensky bỏ qua ảnh và mô hình thị giác. Whisper có thể nghe nhầm và thực hiện lệnh, nên hãy sẵn sàng nhấn **Stop**.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Chạy các lệnh bên dưới trong thư mục mã nguồn Studio. Mô hình khoảng 6,8 GB. Chọn **MiniCPM Live** để hỏi về màn hình và nhận câu trả lời bằng văn bản. Mỗi giây nó gửi một đoạn âm thanh và một JPEG đến máy chủ cục bộ, kể cả khi im lặng. Muốn điều khiển máy, dùng mô hình thị giác và Whisper. **Stop** kết thúc phiên và giải phóng mô hình với `--memory-saver`. Nhấn <kbd>Ctrl</kbd> + <kbd>C</kbd> để dừng máy chủ.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## Tốc độ phản hồi

Tôi viết về cách ứng dụng quyết định lúc nào cần chụp màn hình, vì sao nhiều mô hình bỏ sót cùng một ô chọn, và những gì tôi học được khi thử âm thanh và video trực tiếp. [Bài viết kỹ thuật](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive vẫn nhìn và nghe trong lúc thao tác. Tôi chưa tìm được API công khai của OpenAI cho phiên điều khiển toàn bộ màn hình nền. Gemini Live vẫn gửi cập nhật nhưng bị giới hạn một khung hình mỗi giây. Opensky kiểm tra lệnh có sẵn trước và chỉ chụp màn hình khi cần.

Trong thử nghiệm, màn hình mô phỏng chuyển từ xanh sang đỏ giữa câu nói. Cả tám lần đều nhận đúng màu đỏ. Trung vị để kết nối Gemini 4 Live và Gemini 3.8 Live lần lượt 0,83 và 3,47 giây. Từ cuối câu nói đến yêu cầu thao tác đầu tiên là 1,31 và 1,16 giây. Dùng giọng tổng hợp và API thật, dừng đồng hồ trước lúc nhấp hoặc gõ.

Trên M3 Max 48 GB, Whisper đã khởi động nhận lệnh cuộn sau 369 ms và 309 ms khi lặp lại, không cần ảnh màn hình. Bảng là trung vị từ khi ảnh đã vào bộ nhớ đến khi xác minh tọa độ và số lần trúng trong bảy nút hoặc ô điều khiển. Thời gian gồm cả lần chỉ sai.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live nhận ra màu mới cả sáu lần chạy khi mô hình đã sẵn sàng, với trung vị phản hồi văn bản 1,31 giây. Ở phiên khác, **Memory Saver** giảm mức bộ nhớ đỉnh đo được từ 11,47 xuống 9,89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Chi phí

Opensky miễn phí. Lệnh sẵn có và mô hình cục bộ không mất phí API. ChatGPT dùng hạn mức Codex. Ước tính bằng USD, với 30 lệnh thoại 6 giây mỗi giờ, một thao tác và một phản hồi tiếp theo mỗi lệnh, mở phiên mới sau mỗi ba lệnh. Hai hàng Gemini Live có cùng số lệnh nhưng khác thời lượng chia sẻ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Lệnh có sẵn

Nếu vẫn chia sẻ màn hình hoặc mic, nhấn **Stop** trước. Gõ `open calculator`, `open files` hoặc `open browser` để mở ứng dụng sẵn có. `scroll down`, `scroll up 400` và `scroll down a little` cuộn vùng dưới con trỏ.

Thử thêm `next tab`, `zoom in`, `open downloads`, `select all` và `bold the selection`. Gửi `click` bằng <kbd>Enter</kbd> để nhấp tại con trỏ. `type Hello` gõ trong ứng dụng hiện tại. `press primary+a` gửi Command+A trên Mac hoặc Ctrl+A trên Windows và Linux. `label Look here` hiện nhãn tạm thời.

`screenshot` thay nội dung khay nhớ tạm bằng ảnh màn hình. `record 3` lưu WebM không tiếng trong Movies hoặc Videos, chọn từ 1 đến 15 giây. Thử `label` 20 lần trên Mac Apple Silicon với thanh đã mở cho trung vị 7,7 ms và phân vị 95 là 10,1 ms, trước khi màn hình làm mới.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Xử lý sự cố

Nếu nhấp sai vị trí, kiểm tra tỷ lệ hiển thị và tiêu điểm bằng tài liệu trống. Hyprland cần XWayland, `grim`, `wtype` và `wlrctl`. Các môi trường Wayland khác chưa điều khiển được. Trên Linux, biểu tượng khay cần dịch vụ thông báo trạng thái, còn lưu khóa cần Secret Service hoặc KWallet. Nếu danh sách mô hình trống, khởi động máy chủ và nhấn **Refresh**. Thấy **Text only** thì kiểm tra Whisper. Hãy thử phím tắt dừng trên Omarchy và chạy bằng tài khoản thường.

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Biên dịch từ mã nguồn

Dùng Node.js 24 và npm. Cài [công cụ màn hình nền](../linux.md) trước nếu dùng Linux.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` kiểm tra định dạng và chạy kiểm thử ngoại tuyến. `npm run smoke` mở kiểm thử đồ họa cách ly với màn hình mô phỏng. `npm run pack` dựng ứng dụng chưa đóng gói, `npm run dist` tạo bộ cài. `npm run test:local -- ollama` kiểm thử mô hình cục bộ. `npm run test:gemini` gọi API thật và có thể phát sinh phí.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky là dự án độc lập theo [giấy phép MIT](../../LICENSE), cho phép sử dụng, sửa đổi và tạo bản fork. Không cần tài khoản Opensky hoặc máy chủ riêng. Mô hình và dịch vụ bên thứ ba có điều khoản riêng. [Ghi công kiểm thử](../../demo/README.md#credits).

© 2026 Saad Kamal
