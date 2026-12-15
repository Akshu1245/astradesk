[← زبان‌ها](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · فارسی

با Opensky، جایگزینی آزمایشی و متن‌باز با الهام از [OpenAI Skydive](https://openai.com/index/meet-skydive/)، دسکتاپ را با صدا یا متن کنترل کنید.

Opensky در macOS، ویندوز و لینوکس برنامه باز می‌کند، کلیک می‌کند و در پنجره‌ها متن می‌نویسد. در تماس ویدئویی بگویید «دکمهٔ قطع صدا را نشان بده». سرعت نمایش Skydive انگیزه‌ای شد برای آزمایش اینکه با APIهای عمومی تا چه حد می‌توان به آن رسید. برنامه، آزمون‌ها و بسته‌ها با [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) در Codex ساخته شدند. مدل اجرا را خودتان انتخاب می‌کنید.

## دانلود

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| سیستم‌عامل | دانلود | نصب |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG را باز کنید و Opensky را به **Applications** بکشید. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | `Setup.exe` را اجرا کنید. برای ZIP همهٔ پوشه را استخراج کنید و `Opensky.exe` را باز کنید. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | [ابزارهای دسکتاپ](../linux.md) را نصب کنید، آرشیو را باز کنید و `./opensky` را اجرا کنید. برای اجرای AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

بسته‌های مک و ویندوز امضاشده‌اند. اپل برنامهٔ مک و تصویر دیسک را تأیید کرده است. X11 به `xdotool` نیاز دارد. در Omarchy از راهنمای Hyprland برای شناورسازی نوار و تنظیم میان‌برها استفاده کنید. پشتیبانی Hyprland آزمایشی است و یک نمایشگر فعال می‌خواهد.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

به‌روزرسانی‌ها را از **Settings → Preferences → Check for Updates** یا سینی سیستم بررسی کنید. در صورت تمایل **Check GitHub daily for updates** را روشن کنید. در مک و AppImage لینوکس، نصب از داخل برنامه ممکن است. بستهٔ tar.gz را دستی به‌روز کنید.

## راه‌اندازی اولیه

1. بدون حساب، **Skip for now** را انتخاب کنید. `label سلام` را بنویسید و <kbd>Enter</kbd> بزنید تا «سلام» نمایش داده شود.
2. برای صدا یا پرسش دربارهٔ صفحه، **Settings → Connection** را باز کنید و مدل دارای **Voice** یا **Live audio + video** را انتخاب کنید. با کلید Google AI Studio گزینهٔ اولیه Gemini 4 Live است. برنامه می‌تواند اتصال ذخیره‌شده یا ورود ChatGPT از طریق Codex را هم شناسایی کند. **Continue → Check all permissions** را بزنید. در مک **Accessibility** و **Screen Recording** را مجاز کنید و در صورت درخواست برنامه را دوباره باز کنید. برای صدا **Microphone** را مجاز کنید. ویندوز امکان کنترل پنجره‌های دارای سطح دسترسی بالاتر را نمی‌دهد. در لینوکس ابزارهای دسکتاپ بررسی می‌شوند.
3. **Start listening** یا **Use text only** را بزنید. با مدل متنی **Save changes** را انتخاب کنید. ارائه‌دهنده و مدل زیر ورودی دیده می‌شوند. نوار را با <kbd>Ctrl</kbd> + <kbd>Space</kbd> یا **Show Opensky** در سینی سیستم باز کنید. نوار هنگام کار پنهان می‌شود. برای تداخل میان‌بر به **Preferences** بروید.

در مک **Settings → Permissions → Microphone → Allow** را انتخاب کنید. اگر اجازه رد شده، در تنظیمات macOS در **Privacy & Security → Microphone** به Opensky اجازه دهید، سپس برنامه را کامل ببندید و دوباره باز کنید.

### به زبان خودتان

**Settings → Connection → Language** را باز کنید. **Automatic** زبان را با درخواست تغییر می‌دهد. فارسی را برای فرمان و پاسخ کوتاه انتخاب کنید. `به پایین اسکرول کن` به‌صورت محلی صفحه را پیمایش می‌کند. درخواست‌های پیچیده‌تر به مدلی نیاز دارند که فارسی بفهمد.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## فرمان‌های محلی

| فرمان | نتیجه |
| --- | --- |
| `open calculator` · `open files` · `open browser` | یکی از برنامه‌های موجود را باز می‌کند. |
| `scroll down` · `scroll up 400` | زیر نشانگر پیمایش می‌کند. |
| `click` | جای نشانگر کلیک می‌کند. با Enter بفرستید. |
| `type Hello` | «Hello» را در برنامهٔ فعال می‌نویسد. |
| `press primary+a` | در مک Command+A و در ویندوز و لینوکس Ctrl+A می‌فرستد. |
| `label سلام` · `label Look here` | برچسب موقت نشان می‌دهد. |
| `screenshot` | محتوای کلیپ‌بورد را با تصویر صفحه جایگزین می‌کند. |
| `record 3` | WebM بی‌صدا را در Movies یا Videos ذخیره می‌کند. بازه ۱ تا ۱۵ ثانیه است. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

برای بستن جریان پیش از نوشتن فرمان محلی، در نوار یا سینی **Stop** را بزنید. اگر میان‌بر سراسری فعال است، <kbd>Esc</kbd> کار را متوقف می‌کند و فشار دوم ظرف یک ثانیه نوار را پنهان می‌کند. در Hyprland، [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) را تنظیم کنید یا `opensky --stop` را اجرا کنید. کلیک یا تایپ انجام‌شده برنمی‌گردد.

## خرید با صدا

در دمو، Opensky دوربین صورتی Instax Mini 13 را در JB Hi-Fi پیدا کرد، نظرها را باز کرد و به درخواست کاربر آن را به سبد افزود. آزمون لینوکس با GPT-6.3 Astra و حالت **Fast** ۷۳ ثانیه طول کشید. مکث‌ها کوتاه شده‌اند و گفتار و موسیقی افزوده شده است.

[![خرید با صدا · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**خرید با صدا · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → پس‌زمینهٔ تازهٔ دسکتاپ](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → پس‌زمینهٔ تازهٔ دسکتاپ**](https://anilkumara9.github.io/astradesk/#stargazing)

### نماهای Opensky

| فرمان | Voice |
| --- | --- |
| ![فرمان](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## انتخاب اتصال

| اتصال | نحوهٔ کار و پیش‌نیاز |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** را انتخاب کنید یا `codex login` را اجرا کنید. پس از مکث، قطعهٔ صوتی و تصویر فرستاده می‌شود. در مدل‌های سازگار **Fast** و **Ultrafast** مکث پایان فرمان را از ۳۶۰ به ۲۶۰ میلی‌ثانیه می‌رسانند و ممکن است سهمیهٔ بیشتری مصرف کنند. خطا باعث تغییر خودکار به API پولی نمی‌شود. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | هنگام گوش‌دادن صدا و نمایشگر اصلی پیوسته ارسال می‌شوند. `gemini-4-live` به کلید Google و `google/gemini-3.8-live` به کلید OpenRouter با دسترسی Realtime آزمایشی نیاز دارد. در حالت متنی تصاویر برحسب نیاز فرستاده می‌شوند. |
| OpenAI API · Realtime | کلید جداگانهٔ OpenAI با دسترسی Realtime لازم است. پیش‌فرض `gpt-realtime-2.1` است و مدل mini برای فرمان کوتاه هم در دسترس است. همراه صدا، هنگام شروع گفتار و در صورت تغییر صفحه تا زمان مکث تصویر فرستاده می‌شود. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | کلید gateway را وارد کنید و `google/gemini-4-neon-fast` یا مدل دارای ورودی تصویر و فراخوانی ابزار را انتخاب کنید. شناسهٔ دلخواه `provider/model` پذیرفته می‌شود. تعرفهٔ Fast بیشتر است. Whisper صدا را محلی پیاده می‌کند و Vercel و ارائه‌دهندهٔ مدل متن و تصاویر لازم را می‌گیرند. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | پیش‌فرض در صورت وجود `google/gemini-4-neon` است. مدل دارای تصویر و ابزار، و برای قطعهٔ صوتی مدل دارای **Voice** انتخاب کنید. OpenRouter و ارائه‌دهندهٔ مدل داده‌های درخواست را دریافت می‌کنند. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

کلیدها را در **Settings → Connection** یا پیش از اجرا در متغیرهای محیطی وارد کنید. هر دو اتصال OpenRouter کلید مشترک دارند. تغییر ارائه‌دهنده گوش‌دادن خودکار را خاموش می‌کند. برای [Ollama](https://ollama.com/download)، قابلیت ابری را غیرفعال کنید، `ollama pull qwen3-vl:2b-instruct` را اجرا و مدل را در **Ollama** روی `127.0.0.1:11434` انتخاب کنید. در [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) روی مک یا ویندوز، مدل تصویری مانند Qwen4 بار کنید. اشتراک شبکه را خاموش و API محلی را روی `127.0.0.1:8080` نگه دارید و در Opensky **Refresh** بزنید.

## اجرای مدل‌های محلی

پس از دانلود مدل‌ها مسیرهای محلی آفلاین کار می‌کنند. برای صدا در Ollama، Studio یا Vercel، Whisper را از منبع Studio راه بیندازید. Node.js 22.18+ یا 24، CMake، زنجیره‌ابزار C++، curl و tar لازم است. نصب مدل چندزبانهٔ `base` با حجم ۱۴۸ مگابایت را می‌گیرد. برای مدل ۴۸۸ مگابایتی `--small` را به فرمان نصب اضافه کنید. سرور را باز بگذارید، **Refresh** بزنید و **Whisper ready** را بررسی کنید. فرمان محلی که دقیق تشخیص داده شود به مدل بینایی فرستاده نمی‌شود.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** با سرور محلی MiniCPM-o 4.5 کار می‌کند (حدود ۶٫۸ گیگابایت). حتی در سکوت هر ثانیه صدا و یک تصویر می‌گیرد و پاسخ متنی می‌دهد. برای کلیک و تایپ صوتی مدل بینایی و Whisper انتخاب کنید. فرمان‌های زیر را در پوشهٔ Studio اجرا کنید و پس از انتخاب **MiniCPM Live** رنگ دکمه را بپرسید.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## حریم خصوصی

Gemini Live و MiniCPM Live صدا و نمایشگر اصلی را حتی در سکوت به اشتراک می‌گذارند. MiniCPM محلی پردازش می‌کند و در توقف ناگهانی ممکن است فایل موقت بماند. **Listen automatically on launch** اشتراک را با بازکردن برنامه آغاز می‌کند. پنجره‌های خصوصی را ببندید و اقدامات را زیر نظر بگیرید. مدل ممکن است هدف را اشتباه تشخیص دهد یا نوشتهٔ صفحه را دستور بداند. اتصال محلی خودکار به ابر منتقل نمی‌شود.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## سرعت پاسخ

در آزمون دسکتاپ شبیه‌سازی‌شده، پس‌زمینه هنگام گفتار از آبی به قرمز تغییر کرد. هر هشت پاسخ قرمز بود. میانهٔ اتصال و فاصلهٔ پایان گفتار تا درخواست نخستین اقدام برای Gemini 4 Live گوگل ۰٫۸۳ و ۱٫۳۱ ثانیه، و برای Gemini 3.8 Live از OpenRouter ۳٫۴۷ و ۱٫۱۶ ثانیه بود. خود کلیک در این زمان نیست. Gemini Live حداکثر [یک قاب در ثانیه](https://aistudio.google.com/docs/live-api/capabilities#sending-video) می‌فرستد. آزمون [Skydive](https://learn.chatgpt.com/docs/features/skydive) دیدن تغییر و کلیک را می‌سنجد.

در M3 Max با ۴۸ گیگابایت حافظه و Whisper آماده، از آخرین صدا تا درخواست پیمایش ۳۶۹ میلی‌ثانیه و در تکرار ۳۰۹ میلی‌ثانیه بود. نیازی به تصویر نبود. میانهٔ `label` در ۲۰ آزمون با نوار باز ۷٫۷ میلی‌ثانیه بود. جدول هفت کوشش هر مدل را از تصویر در حافظه تا بررسی نشان حساب می‌کند. MiniCPM شش بار از شش بار رنگ تازه را با میانهٔ ۱٫۳۱ ثانیه گزارش کرد. در جلسه‌ای جداگانه Memory Saver اوج حافظه را از ۱۱٫۴۷ به ۹٫۸۹ GiB رساند.

| مدل بینایی | زمان میانه | نشانِ داخل هدف |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## هزینه‌ها

Opensky رایگان است. برای فرمان‌ها و مدل‌های محلی هزینهٔ API وجود ندارد. ChatGPT از سهمیهٔ Codex استفاده می‌کند. برآورد دلاری بر پایهٔ ۳۰ فرمان شش‌ثانیه‌ای در ساعت، یک اقدام و یک پیگیری برای هر فرمان و یک جلسه در هر سه فرمان است. دو ردیف Gemini Live شمار فرمان برابر و زمان اشتراک متفاوت دارند.

| اتصال | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## عیب‌یابی

اگر فهرست خالی است سرور را روشن کنید و **Refresh** بزنید. با **Text only** وضعیت Whisper و اجازهٔ میکروفون را بررسی کنید. در مک پس از اجازه برنامه را دوباره باز کنید. در لینوکس ابزارهای دسکتاپ و سینی سیستم را بررسی کنید و برای کلیدها قفل Secret Service یا KWallet را باز کنید. اگر کلیک به جای دیگر می‌رود، کار را متوقف کنید. هنگام بارگیری MiniCPM مدل‌های بزرگ دیگر را از حافظه خارج کنید.

## ساخت از کد منبع

Node.js 24 و npm لازم است. در لینوکس نخست [ابزارهای دسکتاپ](../linux.md) را نصب کنید.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

برای قالب و آزمون آفلاین `npm run check`، برای آزمون تصویری `npm run smoke` و برای مدل محلی `npm run test:local -- ollama` را اجرا کنید. `npm run pack` و `npm run dist -- --publish never` بسته می‌سازند. `npm run test:gemini` ممکن است هزینهٔ API داشته باشد.

## مشارکت و مجوز

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky پروژه‌ای مستقل با مجوز MIT است. می‌توانید آن را به کار ببرید، تغییر دهید و فورک کنید. حساب Opensky یا سرور خصوصی لازم نیست. مدل‌ها و خدمات دیگر شرایط خودشان را دارند. حق نشر ۲۰۲۶ سعد کمال و مشارکت‌کنندگان Opensky.
