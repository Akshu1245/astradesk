[← زبانیں](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · اردو

بول کر یا لکھ کر ڈیسک ٹاپ چلائیں۔ Opensky ایک تجرباتی اوپن سورس متبادل ہے جو [OpenAI Skydive](https://openai.com/index/meet-skydive/) سے متاثر ہے۔

Opensky macOS، Windows اور Linux پر ایپس کھولتا، کلک اور ٹائپ کرتا ہے۔ ویڈیو کال میں کہیں «خاموش کرنے والا بٹن دکھاؤ»۔ Skydive کے مظاہرے کی رفتار دیکھ کر یہ تجربہ شروع ہوا کہ عوامی APIs اس کے کتنا قریب پہنچ سکتے ہیں۔ ایپ، ٹیسٹ اور پیکیج Codex میں [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) سے بنائے گئے۔ چلانے کے لیے ماڈل آپ منتخب کرتے ہیں۔

## ڈاؤن لوڈ

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| نظام | ڈاؤن لوڈ | انسٹالیشن |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG کھولیں اور Opensky کو **Applications** میں گھسیٹیں۔ |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | `Setup.exe` چلائیں۔ ZIP کے لیے پورا فولڈر نکالیں اور `Opensky.exe` کھولیں۔ |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | [ڈیسک ٹاپ اوزار](../linux.md) لگائیں، آرکائیو کھولیں اور `./opensky` چلائیں۔ AppImage چلانے کے لیے (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

Mac اور Windows کے پیکیج دستخط شدہ ہیں۔ Apple نے Mac ایپ اور ڈسک امیج کی تصدیق کی ہے۔ X11 میں `xdotool` استعمال ہوتا ہے۔ Omarchy میں بار کو تیرتا رکھنے اور شارٹ کٹ کے لیے Hyprland گائیڈ دیکھیں۔ یہ تجرباتی سپورٹ ایک فعال ڈسپلے مانگتی ہے۔

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** یا سسٹم ٹرے میں اپ ڈیٹس دیکھیں۔ چاہیں تو **Check GitHub daily for updates** فعال کریں۔ میک اور لینکس AppImage میں اپ ڈیٹ ایپ کے اندر سے انسٹال ہو سکتی ہے۔ tar.gz پیکیج دستی طور پر اپ ڈیٹ کریں۔

## پہلی بار چلائیں

1. اکاؤنٹ کے بغیر آزمائیں۔ **Skip for now** منتخب کریں، `label سلام` لکھیں اور <kbd>Enter</kbd> دبائیں۔ اسکرین پر «سلام» نظر آئے گا۔
2. آواز اور اسکرین سے متعلق سوالات کے لیے **Settings → Connection** میں **Voice** یا **Live audio + video** والا ماڈل منتخب کریں۔ Google AI Studio کلید کے ساتھ پہلا انتخاب Gemini 4 Live ہے۔ محفوظ کنکشن یا Codex کا ChatGPT سائن اِن بھی مل سکتا ہے۔ **Continue → Check all permissions** دبائیں۔ Mac پر **Accessibility** اور **Screen Recording** کی اجازت دیں، اور کہا جائے تو ایپ دوبارہ کھولیں۔ آواز کے لیے **Microphone** کی اجازت دیں۔ Windows پر بلند اختیارات والی ونڈو کنٹرول نہیں ہوتی۔ Linux میں ڈیسک ٹاپ اوزار جانچے جاتے ہیں۔
3. **Start listening** یا **Use text only** چنیں۔ ٹیکسٹ ماڈل کے لیے **Save changes** دبائیں۔ فراہم کنندہ اور ماڈل ان پٹ کے نیچے نظر آتے ہیں۔ بار <kbd>Ctrl</kbd> + <kbd>Space</kbd> یا سسٹم ٹرے میں **Show Opensky** سے کھولیں۔ کام کے دوران بار چھپ جاتی ہے۔ شارٹ کٹ ٹکرائے تو **Preferences** دیکھیں۔

میک پر **Settings → Permissions → Microphone → Allow** منتخب کریں۔ اجازت مسترد ہوئی ہو تو macOS کے **Privacy & Security → Microphone** میں Opensky کو اجازت دیں اور ایپ مکمل طور پر بند کر کے دوبارہ چلائیں۔

### اپنی زبان استعمال کریں

**Settings → Connection → Language** کھولیں۔ زبان بدلنے کے لیے **Automatic** یا مختصر احکامات اور جوابات کے لیے اردو چنیں۔ `نیچے اسکرول کرو` مقامی طور پر اسکرول کرتا ہے۔ پیچیدہ درخواستوں کے لیے اردو سمجھنے والا ماڈل درکار ہے۔

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## مقامی احکامات

| حکم | نتیجہ |
| --- | --- |
| `open calculator` · `open files` · `open browser` | دستیاب ایپ کھولتا ہے۔ |
| `scroll down` · `scroll up 400` | پوائنٹر کے نیچے اسکرول کرتا ہے۔ |
| `click` | پوائنٹر کی جگہ کلک کرتا ہے۔ Enter سے بھیجیں۔ |
| `type Hello` | فعال ایپ میں «Hello» لکھتا ہے۔ |
| `press primary+a` | Mac پر Command+A اور Windows یا Linux پر Ctrl+A بھیجتا ہے۔ |
| `label سلام` · `label Look here` | عارضی لیبل دکھاتا ہے۔ |
| `screenshot` | کلپ بورڈ پر اسکرین شاٹ لکھتا ہے۔ |
| `record 3` | بے آواز WebM کو Movies یا Videos میں محفوظ کرتا ہے۔ 1–15 سیکنڈ منتخب کریں۔ |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

مقامی حکم لکھنے سے پہلے جاری شیئرنگ بند کرنے کے لیے بار یا ٹرے میں **Stop** دبائیں۔ عالمی شارٹ کٹ کام کرے تو <kbd>Esc</kbd> کام روکتا ہے اور ایک سیکنڈ میں دوسری دبائیں بار چھپاتی ہے۔ Hyprland میں [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) مقرر کریں یا `opensky --stop` چلائیں۔ ہو چکا کلک یا ٹائپ واپس نہیں ہوتا۔

## آواز سے خریداری

ڈیمو میں Opensky نے JB Hi-Fi پر گلابی Instax Mini 13 ڈھونڈا، تبصرے کھولے اور کہنے پر کیمرہ ٹوکری میں ڈال دیا۔ Linux پر GPT-6.3 Astra اور **Fast** کے ساتھ کام میں 73 سیکنڈ لگے۔ ویڈیو سے وقفے تراشے ہیں اور آواز اور موسیقی شامل کی ہے۔

[![آواز سے خریداری · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**آواز سے خریداری · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → نیا ڈیسک ٹاپ وال پیپر](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → نیا ڈیسک ٹاپ وال پیپر**](https://anilkumara9.github.io/astradesk/#stargazing)

### Opensky کی ونڈوز

| حکم | Voice |
| --- | --- |
| ![حکم](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## کنکشن کا انتخاب

| کنکشن | طریقہ اور ضروریات |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | **Sign in** منتخب کریں یا `codex login` چلائیں۔ وقفے کے بعد آواز کا حصہ اور اسکرین شاٹ بھیجتا ہے۔ معاون ماڈلوں میں **Fast** اور **Ultrafast** اختتامی وقفہ 360 سے 260 ملی سیکنڈ کرتے ہیں اور زیادہ Codex کوٹا استعمال ہو سکتا ہے۔ ناکام درخواست خودکار طور پر API بلنگ پر نہیں جاتی۔ |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | سنتے ہوئے مائیک اور بنیادی اسکرین بھیجتا رہتا ہے۔ Google کی کلید سے `gemini-4-live`، یا realtime رسائی (الفا) کے ساتھ OpenRouter کلید سے `google/gemini-3.8-live` چلائیں۔ صرف متن میں تصویر ضرورت پر بھیجی جاتی ہے۔ |
| OpenAI API · Realtime | Realtime رسائی والی الگ OpenAI API کلید درکار ہے۔ ابتدائی انتخاب `gpt-realtime-2.1` ہے، مختصر احکامات کے لیے mini بھی دیکھیں۔ آواز کے ساتھ بولنا شروع ہونے پر تصویر بھیجتا ہے اور وقفے تک اسکرین بدلے تو تازہ تصویر بھیجتا ہے۔ |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | gateway کی کلید ڈالیں۔ `google/gemini-4-neon-fast`، تصاویر اور ٹول کال قبول کرنے والا ماڈل یا اپنا `provider/model` شناخت کنندہ منتخب کریں۔ Fast کا نرخ زیادہ ہے۔ Whisper آواز مقامی طور پر لکھتا ہے۔ Vercel اور ماڈل فراہم کنندہ متن اور ضروری تصاویر وصول کرتے ہیں۔ |
| [OpenRouter API](https://openrouter.ai/settings/keys) | دستیابی پر `google/gemini-4-neon` پہلے منتخب ہوتا ہے۔ تصاویر اور ٹولز قبول کرنے والا ماڈل منتخب کریں۔ **Voice** ماڈل صوتی کلپ لے سکتا ہے۔ درخواست کا ڈیٹا OpenRouter اور ماڈل فراہم کنندہ کو جاتا ہے۔ |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

کلیدیں **Settings → Connection** میں یا آغاز سے پہلے ماحولیاتی متغیرات میں ڈالیں۔ دونوں OpenRouter کنکشن ایک کلید استعمال کرتے ہیں۔ فراہم کنندہ بدلنے سے خودکار سماعت بند ہو جاتی ہے۔ [Ollama](https://ollama.com/download) کی کلاؤڈ سہولت بند کریں، `ollama pull qwen3-vl:2b-instruct` چلائیں اور **Ollama** میں `127.0.0.1:11434` والا ماڈل منتخب کریں۔ Mac یا Windows پر [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) میں Qwen4 جیسا بصری ماڈل لوڈ کریں۔ نیٹ ورک شیئرنگ بند، مقامی API `127.0.0.1:8080` پر رکھیں اور **Refresh** دبائیں۔

## مقامی ماڈل چلائیں

ماڈل ڈاؤن لوڈ کے بعد مقامی راستے آف لائن چل سکتے ہیں۔ Ollama، Studio یا Vercel میں آواز کے لیے Studio کے سورس سے Whisper چلائیں۔ Node.js 22.18+ یا 24، CMake، C++ ٹولز، curl اور tar درکار ہیں۔ سیٹ اپ کثیر لسانی `base` (148 MB) لاتا ہے۔ 488 MB ماڈل کے لیے سیٹ اپ میں `--small` شامل کریں۔ سرور چلاتے رہیں اور **Refresh** کے بعد **Whisper ready** دیکھیں۔ ٹھیک پہچانا گیا مقامی حکم بصری ماڈل کو نہیں بھیجا جاتا۔

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

**MiniCPM Live** مقامی MiniCPM-o 4.5 سرور استعمال کرتا ہے۔ ماڈل تقریباً 6.8 GB ہے۔ خاموشی میں بھی ہر سیکنڈ آواز اور ایک تصویر لیتا ہے۔ جوابات متن میں ہیں۔ آواز سے کلک اور ٹائپ کے لیے بصری ماڈل کے ساتھ Whisper استعمال کریں۔ درج ذیل احکامات Studio فولڈر میں چلائیں اور **MiniCPM Live** پر بٹن کا رنگ پوچھیں۔

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## رازداری

Gemini Live اور MiniCPM Live خاموشی میں بھی مائیک اور بنیادی اسکرین شیئر کرتے ہیں۔ MiniCPM مقامی طور پر ڈیٹا سنبھالتا ہے اور کریش پر عارضی فائلیں رہ سکتی ہیں۔ **Listen automatically on launch** آغاز پر شیئرنگ شروع کرتا ہے۔ نجی ونڈوز بند کریں اور کارروائی دیکھتے رہیں۔ ماڈل غلط بٹن یا صفحے پر لکھی ہدایات چن سکتا ہے۔ مقامی کنکشن خود بخود کلاؤڈ پر نہیں جاتے۔

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## جواب کی رفتار

فرضی ڈیسک ٹاپ میں بولتے وقت پس منظر نیلے سے سرخ ہوا۔ آٹھوں جوابات سرخ تھے۔ کنکشن اور آواز کے اختتام سے پہلی کارروائی کی درخواست تک درمیانی وقت Google Gemini 4 Live میں 0.83 اور 1.31 سیکنڈ، اور OpenRouter Gemini 3.8 Live میں 3.47 اور 1.16 تھا۔ کلک خود شامل نہیں۔ Gemini Live کی حد [ایک فریم فی سیکنڈ](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ہے۔ [Skydive](https://learn.chatgpt.com/docs/features/skydive) کی پیمائش تبدیلی دیکھنے اور کلک کرنے کا وقت لیتی ہے۔

48 GB یادداشت والے M3 Max پر تیار Whisper سے آخری صوت کے بعد اسکرول کی درخواست میں 369 ملی سیکنڈ، دوبارہ 309 ملی سیکنڈ لگے۔ تصویر درکار نہ تھی۔ کھلی بار پر 20 مرتبہ `label` چلانے کا درمیانی وقت 7.7 ملی سیکنڈ تھا۔ جدول ہر ماڈل کی سات کوششیں، یادداشت میں تصویر سے نشان کی جانچ تک، دکھاتا ہے۔ MiniCPM نے چھ میں سے چھ بار نیا رنگ بتایا، درمیانی وقت 1.31 سیکنڈ۔ الگ آزمائش میں Memory Saver نے زیادہ سے زیادہ یادداشت 11.47 سے 9.89 GiB کر دی۔

| بصری ماڈل | درمیانی وقت | درست نشانات |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## لاگت

Opensky مفت ہے۔ مقامی احکامات اور ماڈلوں کے API اخراجات نہیں۔ ChatGPT سے Codex کی حد استعمال ہوتی ہے۔ USD تخمینے میں فی گھنٹہ چھ سیکنڈ کے 30 احکام، فی حکم ایک عمل اور اگلا جواب، اور ہر تین احکام کے بعد نیا سیشن ہے۔ Gemini Live کی دو سطروں میں احکام برابر ہیں، شیئر کرنے کا وقت مختلف ہے۔

| کنکشن | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## مسائل کا حل

ماڈل کی فہرست خالی ہو تو سرور چلا کر **Refresh** دبائیں۔ **Text only** کی صورت میں Whisper اور مائیک کی اجازت دیکھیں۔ Mac پر اجازت کے بعد ایپ دوبارہ کھولیں۔ Linux پر اوزار اور ٹرے دیکھیں۔ کلید محفوظ کرنے کے لیے Secret Service یا KWallet کھولیں۔ کلک ہدف پر نہ ہو تو روکیں۔ MiniCPM نہ چلے تو دوسرے بڑے ماڈل یادداشت سے نکالیں۔

## سورس سے بنائیں

Node.js 24 اور npm استعمال کریں۔ Linux پر پہلے [ڈیسک ٹاپ اوزار](../linux.md) لگائیں۔

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

فارمیٹ اور آف لائن ٹیسٹ کے لیے `npm run check`، گرافیکل ٹیسٹ کے لیے `npm run smoke` اور مقامی ماڈل کے لیے `npm run test:local -- ollama` چلائیں۔ `npm run pack` اور `npm run dist -- --publish never` پیکیج بناتے ہیں۔ `npm run test:gemini` پر API خرچ آ سکتا ہے۔

## تعاون اور لائسنس

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky MIT لائسنس کے تحت ایک آزاد منصوبہ ہے۔ اسے استعمال، تبدیل اور فورک کر سکتے ہیں۔ Opensky اکاؤنٹ یا نجی سرور درکار نہیں۔ تیسرے فریق کے ماڈل اور خدمات کی اپنی شرائط ہیں۔ حقوقِ اشاعت 2026 سعد کمال اور Opensky کے معاونین۔
