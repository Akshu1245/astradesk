[← اللغات](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · العربية

يُعدّ Opensky بديلًا تجريبيًا مفتوح المصدر مستوحى من [OpenAI Skydive](https://openai.com/index/meet-skydive/). يمكنك التحكّم في سطح المكتب بصوتك أو بكتابة الأوامر.

يفتح Opensky التطبيقات وينقر ويكتب في نوافذ مختلفة على macOS وWindows وLinux. أثناء مكالمة فيديو مثلًا، قل «أشر إلى زر كتم الصوت». ألهمت سرعة عرض Skydive تجربة قياس ما يمكن تحقيقه بالواجهات العامة. إذا استطعت الوصول إلى الزر بالفأرة قبل انتهاء المساعد، فلن تنتظره. بُني البرنامج واختباراته وحزمه باستخدام [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) في Codex، ولك اختيار نموذج التشغيل.

## التنزيل

- macOS / Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)
- Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS)

| النظام | التنزيل | التثبيت |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [**DMG**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | افتح ملف DMG واسحب Opensky إلى **Applications**. |
| Windows · x64 · 0.6.3 | [**EXE**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | شغّل `Setup.exe`. لاستخدام ZIP، استخرج المجلد كله وافتح `Opensky.exe`. |
| Linux · x64 · 0.6.2 | [**AppImage**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [**tar.gz**](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | ثبّت [أدوات سطح المكتب](../linux.md) وفكّ ضغط الأرشيف، ثم شغّل `./opensky`. لتشغيل AppImage (`chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`). |

ملفات Mac وWindows موقّعة. وثّقت Apple تطبيق Mac وصورة القرص. يتطلّب X11 أداة `xdotool`. على Omarchy اتّبع دليل Hyprland لضبط الشريط العائم والاختصارات. دعم Hyprland تجريبي ويتطلّب شاشة نشطة واحدة.

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

للتحقّق من التحديثات، اختر **Settings → Preferences → Check for Updates** أو استخدم علبة النظام. يمكنك تفعيل **Check GitHub daily for updates** اختياريًا. يثبّت التطبيق التحديث على Mac ونسخة AppImage من Linux. حدّث حزمة tar.gz يدويًا.

## الإعداد الأول

1. للتجربة دون حساب، اختر **Skip for now** واكتب `label مرحبًا` ثم اضغط <kbd>Enter</kbd>. ستظهر كلمة «مرحبًا» على الشاشة.
2. للصوت أو الأسئلة عن الشاشة، افتح **Settings → Connection** واختر نموذجًا يحمل **Voice** أو **Live audio + video**. مع مفتاح Google AI Studio يبدأ التطبيق بـ Gemini 4 Live. يمكنه أيضًا اكتشاف اتصال محفوظ أو دخول ChatGPT عبر Codex. اختر **Continue → Check all permissions**. على Mac، اسمح بـ **Accessibility** و**Screen Recording** وأعد فتح التطبيق عند الطلب. امنح **Microphone** للصوت. يتعذّر التحكّم في النوافذ ذات الصلاحيات المرتفعة على Windows، وعلى Linux تُفحص أدوات سطح المكتب.
3. اختر **Start listening** أو **Use text only**. للنموذج النصّي اختر **Save changes**. يظهر المزوّد والنموذج أسفل حقل الإدخال. أظهر الشريط بالضغط على <kbd>Ctrl</kbd> + <kbd>Space</kbd> أو باختيار **Show Opensky** من علبة النظام. يختفي الشريط أثناء العمل. راجع **Preferences** عند تعارض الاختصار.

على Mac، اختر **Settings → Permissions → Microphone → Allow**. إذا رُفض الإذن، اسمح لـ Opensky من **Privacy & Security → Microphone** في macOS، ثم اخرج من التطبيق بالكامل وأعد تشغيله.

### استخدام لغتك

افتح **Settings → Connection → Language**. يتيح **Automatic** التبديل بين اللغات، ويمكنك اختيار العربية للأوامر الصوتية القصيرة والردود. جرّب `مرر للأسفل` للتمرير محليًا. تحتاج الطلبات الأكثر تعقيدًا إلى نموذج يدعم العربية.

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

## الأوامر المحلية

| الأمر | النتيجة |
| --- | --- |
| `open calculator` · `open files` · `open browser` | يفتح تطبيقًا متاحًا. |
| `scroll down` · `scroll up 400` | يمرّر المنطقة تحت المؤشّر. |
| `click` | ينقر عند المؤشّر. أرسل بـ Enter. |
| `type Hello` | يكتب «Hello» في التطبيق النشط. |
| `press primary+a` | يرسل Command+A في Mac أو Ctrl+A في Windows وLinux. |
| `label مرحبًا` · `label Look here` | يعرض تسمية مؤقتة على الشاشة. |
| `screenshot` | يستبدل محتوى الحافظة بلقطة الشاشة. |
| `record 3` | يحفظ WebM صامتًا في Movies أو Videos. اختر 1–15 ثانية. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

اضغط **Stop** في الشريط أو علبة النظام لإيقاف البث قبل إدخال أوامر محلية. إذا عملت الاختصارات العامة، يوقف <kbd>Esc</kbd> المهمة ويُخفي الضغط الثاني خلال ثانية الشريط. في Hyprland اضبط [Super + Alt + Esc](../../packaging/omarchy/astradesk.lua) أو شغّل `opensky --stop`. لا يتراجع الإيقاف عن نقرة أو كتابة نُفّذت.

## التسوّق بالصوت

في العرض، وجد Opensky كاميرا Instax Mini 13 وردية في متجر JB Hi-Fi وفتح المراجعات وأضافها إلى السلة عند الطلب. استغرقت التجربة في Linux مع GPT-6.3 Astra ووضع **Fast** نحو 73 ثانية. اختُصرت فترات الانتظار وأُضيف تعليق صوتي وموسيقى.

[![التسوّق بالصوت · 33 s](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[**التسوّق بالصوت · 33 s**](https://anilkumara9.github.io/astradesk/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → خلفية جديدة لسطح المكتب](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → خلفية جديدة لسطح المكتب**](https://anilkumara9.github.io/astradesk/#stargazing)

### واجهات Opensky

| الأمر | Voice |
| --- | --- |
| ![الأمر](../screenshots/command.png) | ![Voice](../screenshots/listening.png) |
| **Settings → Connection** | **Permissions** |
| ![Connection](../screenshots/connect.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [Vercel AI Gateway](../screenshots/vercel.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Studio](../screenshots/studio.png) · [MiniCPM Live](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

## اختيار الاتصال

| الاتصال | طريقة العمل والمتطلبات |
| --- | --- |
| ChatGPT · [Codex CLI](https://developers.openai.com/codex/cli/) | اختر **Sign in** أو شغّل `codex login`. يرسل مقطع الكلام واللقطة بعد التوقّف. يقلّل **Fast** و**Ultrafast** زمن الصمت اللازم لإنهاء الأمر من 360 إلى 260 ملّي ثانية على النماذج المتوافقة، وقد يزيدان استهلاك حصة Codex. لا يتحوّل الطلب الفاشل إلى فوترة API. |
| Gemini Live · [Google AI Studio](https://aistudio.google.com/apikey)<br>Gemini Live · [OpenRouter](https://openrouter.ai/settings/keys) | يبثّ الصوت والشاشة الأساسية أثناء الاستماع. استخدم مفتاح Google مع `gemini-4-live` أو مفتاح OpenRouter يدعم الاتصال الآني (ألفا) مع `google/gemini-3.8-live`. في الوضع النصي تُرسل الصور عند الحاجة. |
| OpenAI API · Realtime | استخدم مفتاح OpenAI API منفصلًا يدعم Realtime. الافتراضي `gpt-realtime-2.1`، ويمكن اختيار mini للأوامر القصيرة. يُبثّ الصوت وتُرسل لقطة عند بدء الكلام وأخرى إن تغيّرت الشاشة قبل التوقّف. |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | أدخل مفتاح البوابة واختر `google/gemini-4-neon-fast` أو نموذجًا يدعم الصور واستدعاء الأدوات أو معرّف `provider/model` مخصّصًا. سعر Fast أعلى. يعالج Whisper الصوت محليًا، وتتلقّى Vercel ومزوّد النموذج النص والصور اللازمة. |
| [OpenRouter API](https://openrouter.ai/settings/keys) | الافتراضي `google/gemini-4-neon` عند توفّره. اختر نموذجًا يدعم الصور والأدوات. نماذج **Voice** تقبل مقاطع الصوت. يتلقّى OpenRouter ومزوّد النموذج بيانات الطلب. |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `OPENAI_API_KEY`

أدخل المفاتيح في **Settings → Connection** أو اضبط متغيّرات البيئة قبل التشغيل. يستخدم اتصالا OpenRouter المفتاح نفسه. تغيير المزوّد يوقف الاستماع التلقائي. مع [Ollama](https://ollama.com/download)، عطّل خدمات السحابة وشغّل `ollama pull qwen3-vl:2b-instruct`، ثم اختر **Ollama** والنموذج على `127.0.0.1:11434`. مع [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) على Mac أو Windows، حمّل نموذج صور مثل Qwen4 وعطّل مشاركة الشبكة واترك API المحلي على `127.0.0.1:8080` واضغط **Refresh** في Opensky.

## تشغيل النماذج محليًا

تعمل الخيارات المحلية دون إنترنت بعد تنزيل النماذج. لإضافة الصوت إلى Ollama أو Studio أو Vercel استخدم خادم Whisper من مصدر Studio. يلزم Node.js 22.18+ أو 24 وCMake وأدوات C++ وcurl وtar. يثبّت الإعداد النموذج متعدد اللغات `base` بحجم 148 MB. أضف `--small` عند الإعداد لتنزيل نموذج 488 MB. اترك الخادم يعمل، واضغط **Refresh** وابحث عن **Whisper ready**. الأمر المحلي المطابق لا يُرسل إلى نموذج الرؤية. إذا لم يدعم Whisper لغتك، اكتب أو اختر نموذجًا صوتيًا يفهمها.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

يشغّل **MiniCPM Live** نموذج MiniCPM-o 4.5 محليًا بحجم يقارب 6.8 GB. يرسل صوتًا وصورة كل ثانية، حتى في الصمت، ويجيب بنص. للنقر والكتابة بواسطة الصوت اختر نموذج رؤية مع Whisper. نفّذ الأوامر التالية في مجلد Studio، ثم اسأل في **MiniCPM Live** عن لون زر أثناء تبديل النوافذ.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper) · [MiniCPM Live](../local.md#minicpm-live)

## الخصوصية والتحكّم

يشارك Gemini Live وMiniCPM Live الميكروفون والشاشة الأساسية حتى في الصمت. يعالج MiniCPM البيانات محليًا، وقد يترك ملفات مؤقتة عند تعطّله. يبدأ **Listen automatically on launch** المشاركة فور فتح التطبيق. أغلق النوافذ الخاصة وراقب كل إجراء. قد يختار النموذج هدفًا خاطئًا أو يفسّر نص الصفحة كتعليمات. استخدم خوادم محلية موثوقة. الاتصالات المحلية لا تتحوّل تلقائيًا إلى السحابة.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

## سرعة الاستجابة

في اختبار على سطح مكتب مُحاكى، تغيّرت الخلفية من الأزرق إلى الأحمر أثناء الكلام. سمّت الإجابات الثماني اللون الأحمر. وسيط الاتصال ثم من نهاية الكلام حتى طلب أول إجراء كان 0.83 و1.31 ثانية لـ Gemini 4 Live من Google و3.47 و1.16 ثانية لـ Gemini 3.8 Live من OpenRouter. يتوقّف القياس قبل النقر. حدّ Gemini Live هو [إطار واحد في الثانية](https://aistudio.google.com/docs/live-api/capabilities#sending-video). يواصل [Skydive](https://learn.chatgpt.com/docs/features/skydive) المشاهدة والاستماع أثناء العمل، ويقيس اختباره رؤية التغيّر والنقر.

على M3 Max بذاكرة 48 GB استغرق التمرير عبر Whisper الجاهز 369 ملّي ثانية من آخر صوت حتى طلب التمرير، و309 في الإعادة. لم يحتج الأمر إلى لقطة. في 20 محاولة مع شريط مفتوح، كان وسيط `label` يساوي 7.7 ملّي ثانية. يحسب الجدول سبع محاولات لكل نموذج، من الصورة في الذاكرة إلى التحقّق من العلامة. تعرّف MiniCPM على اللون الجديد ست مرات من ست، بوسيط 1.31 ثانية للنص. وفي اختبار مستقل خفّض Memory Saver الذروة من 11.47 إلى 9.89 GiB.

| نموذج الرؤية | الزمن الوسيط | علامات داخل الهدف |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

## التكاليف

Opensky مجاني. لا رسوم API للأوامر والنماذج المحلية. يستخدم ChatGPT حصّة Codex. التقديرات بالدولار الأمريكي لـ 30 أمرًا من ست ثوانٍ في الساعة، مع إجراء ومتابعة لكل أمر وجلسة جديدة كل ثلاثة أوامر. صفّا Gemini Live يحسبان العدد نفسه من الأوامر مع مدّتي مشاركة مختلفتين.

| الاتصال | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## حل المشكلات

إن كانت قائمة النماذج فارغة، شغّل الخادم واضغط **Refresh**. مع **Text only** افحص Whisper وإذن الميكروفون. على Mac أعد فتح التطبيق بعد منح الإذن. على Linux افحص أدوات سطح المكتب ودعم العلبة، وافتح Secret Service أو KWallet لحفظ المفاتيح. أوقف المهمة إذا أخطأت النقرة مكانها. أخرج النماذج الكبيرة من الذاكرة إذا تعذّر تحميل MiniCPM.

## البناء من المصدر

استخدم Node.js 24 وnpm. على Linux ثبّت [أدوات سطح المكتب](../linux.md) أولًا.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

شغّل `npm run check` للتنسيق والاختبارات المحلية، و`npm run smoke` للاختبار الرسومي، و`npm run test:local -- ollama` للنموذج المحلي. استخدم `npm run pack` و`npm run dist -- --publish never` للتغليف. قد يترتب على `npm run test:gemini` رسوم API.

## المساهمة والترخيص

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky مشروع مستقل بترخيص MIT. يمكنك استخدامه وتعديله وإنشاء نسخة متفرعة منه. لا يتطلّب حساب Opensky أو خادمًا خاصًا. للنماذج والخدمات الخارجية شروطها. حقوق النشر 2026 لسعد كمال والمساهمين في Opensky.
