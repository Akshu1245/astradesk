[← ভাষাসমূহ](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · বাংলা

[ডাউনলোড](#download) · [দ্রুত শুরু](#quick-start) · [সংযোগ ও মডেল বাছাই](#connections) · [নিজের কম্পিউটারে চালান](#local) · [সাড়া পেতে কতক্ষণ](#latency) · [খরচ](#costs) · [সোর্স কোড থেকে তৈরি](#build-from-source)

Opensky একটি পরীক্ষামূলক ওপেন সোর্স অ্যাপ। macOS, Windows ও Linux-এ মুখে বলে বা টাইপ করে ডেস্কটপ চালাতে পারবেন। ভিডিও কলে বলুন, ‘মিউট বোতামটা দেখাও’, বা গ্যালারিতে বলুন, ‘আংটি আছে যে ছবিটায়, সেটা ডাউনলোড করো’। অ্যাপ খুলতে, ক্লিক করতে, টাইপ করতে ও একাধিক উইন্ডোতে কাজ করতে পারে। [OpenAI Skydive](https://openai.com/index/meet-skydive/)-এর ডেমোর গতি দেখে আমি পাবলিক API দিয়ে অপেক্ষা কতটা কমানো যায়, তা পরীক্ষা করতে শুরু করি। Codex-এ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) দিয়ে অ্যাপ, পরীক্ষা এবং তিন প্ল্যাটফর্মের প্যাকেজ তৈরি করেছি। চালানোর সময় মডেল বেছে নিতে পারবেন।

<a id="download"></a>

## ডাউনলোড

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

**Settings → Preferences → Check for Updates** বা ট্রে থেকে আপডেট দেখুন। চাইলে **Check GitHub daily for updates** চালু করুন। Mac ও Linux AppImage-এ অ্যাপ থেকেই ইনস্টল করা যায়। `tar.gz` হাতে আপডেট করুন।

| OS | ডাউনলোড | ইনস্টল |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | DMG খুলে Opensky-কে **Applications** ফোল্ডারে টেনে আনুন। |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | ইনস্টলার চালান। ZIP নিলে পুরো ফোল্ডারটি বের করে `Opensky.exe` চালান। |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | AppImage চালাতে `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · [ডেস্কটপ টুল](../linux.md) ইনস্টল করে আর্কাইভ খুলুন, তারপর `./opensky` চালান। |

Mac ও Windows-এর ডাউনলোডে ডিজিটাল স্বাক্ষর আছে। Apple Mac অ্যাপ এবং ডিস্ক ইমেজ নোটারাইজ করেছে। Omarchy / Hyprland সমর্থন পরীক্ষামূলক, একটি সক্রিয় ডিসপ্লে রাখুন। X11-এ `xdotool` লাগে।

## মুখে বলে কেনাকাটা

আমি JB Hi-Fi-তে গোলাপি Instax Mini 13 খুঁজতে, রিভিউ খুলতে ও ক্যামেরা কার্টে রাখতে বলেছিলাম। কেনার আগেই কাজটি থামানো হয়। সাবটাইটেলসহ ভিডিও 33 সেকেন্ড। Linux-এ ChatGPT ও GPT-6.3 Astra **Fast** দিয়ে কাজটি করতে 73 সেকেন্ড লেগেছিল। ভিডিওতে অপেক্ষার অংশ ছোট করে কৃত্রিম কণ্ঠ ও সংগীত যোগ করেছি। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![মুখে বলে কেনাকাটা](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![ডেস্কটপ ডেমো · ৩ মিনিট ৪০ সেকেন্ড · 2048 → LibreOffice → Excalidraw → ওয়ালপেপার](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[ডেস্কটপ ডেমো · ৩ মিনিট ৪০ সেকেন্ড · 2048 → LibreOffice → Excalidraw → ওয়ালপেপার](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## দ্রুত শুরু

অ্যাকাউন্ট ছাড়া চেষ্টা করতে **Skip for now** বেছে নিন। `label স্বাগতম` লিখে <kbd>Enter</kbd> চাপুন। পর্দায় কিছুক্ষণের জন্য একটি লেবেল দেখা যাবে।

1. মুখে নির্দেশ দিতে বা পর্দা সম্পর্কে জিজ্ঞেস করতে **Connection** খুলুন। Google AI Studio কী থাকলে প্রথমে **Gemini 4 Live** আসে। সেট করা পরিষেবা বা Codex-এ ChatGPT লগইনও শনাক্ত হয়। কণ্ঠের জন্য **Voice** বা **Live audio + video** লেখা মডেল নিন।
2. **Continue → Check all permissions** বেছে নিন। Mac-এ **Accessibility** ও **Screen Recording** অনুমতি দিন, বলা হলে অ্যাপটি আবার খুলুন। Windows-এ প্রশাসকের অধিকার নিয়ে চলা উইন্ডো নিয়ন্ত্রণ করা যায় না। Linux-এ ডেস্কটপ টুল পরীক্ষা করা হয়। কণ্ঠের জন্য **Microphone** দিন।
3. **Start listening** বা **Use text only** বেছে নিন। টেক্সট মডেল হলে **Save changes** চাপুন। ইনপুটের নিচে পরিষেবা ও মডেল দেখায়, **Settings → Connection** থেকে বদলাতে পারবেন। <kbd>Ctrl</kbd> + <kbd>Space</kbd> চাপুন বা ট্রে থেকে **Show Opensky** নিন। কাজের সময় বার সরে যায়। শর্টকাটে সংঘাত হলে **Preferences** দেখুন।

Mac-এ **Settings → Permissions → Microphone → Allow** চাপুন। আগে অনুমতি না দিলে macOS-এর **Privacy & Security → Microphone** থেকে Opensky চালু করুন। এরপর অ্যাপটি পুরোপুরি বন্ধ করে আবার খুলুন।

> [!IMPORTANT]
> বার বা ট্রের **Stop** সেশন শেষ করে। গ্লোবাল শর্টকাট থাকলে কাজ থামাতে <kbd>Esc</kbd> চাপুন এবং এক সেকেন্ডের মধ্যে আবার চাপলে বার লুকাবে। Hyprland-এ `opensky --stop`-এর জন্য <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> বাঁধতে পারেন। **Gemini Live ও MiniCPM Live নীরব থাকলেও মাইক ও প্রধান পর্দা শেয়ার করে।** MiniCPM এই কম্পিউটারেই প্রক্রিয়া করে। **Listen automatically on launch** চালু থাকলে অ্যাপ খোলার সঙ্গে শেয়ার শুরু হয়। ব্যক্তিগত উইন্ডো বন্ধ রাখুন, কাজ দেখুন। **Stop** হয়ে যাওয়া ক্লিক বা টাইপ ফিরিয়ে দিতে পারে না।

[Opensky · Security](../../SECURITY.md)

### বাংলায় ব্যবহার

**Settings → Connection → Language** খুলুন। ভাষা বদলাতে **Automatic** রাখুন বা ছোট নির্দেশ ও উত্তরের জন্য বাংলা বেছে নিন। `নিচে স্ক্রল করুন` · `উপরে স্ক্রল করো` · `ক্যালকুলেটর খোলো` · `ব্রাউজার খোলো` লিখলে স্থানীয়ভাবে চলে। কণ্ঠ ও জটিল অনুরোধ মডেলের ওপর নির্ভর করে।

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Opensky-এর পর্দা

ছবিগুলো macOS-এর, তথ্য নমুনা হিসেবে ব্যবহার করা হয়েছে। অনুমতি পরীক্ষা সিস্টেমভেদে আলাদা। **Preferences**-এ শর্টকাট, মাউসের গতি ও নিজের নির্দেশ সেট করুন।

| দ্রুত শুরু | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## সংযোগ ও মডেল বাছাই

| **Settings → Connection** | সংযোগ ও মডেল বাছাই | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | Codex-এ ChatGPT দিয়ে সাইন ইন করুন। কথা থামলে অডিও ও পর্দার ছবি যায়। কণ্ঠের জন্য **Voice** মডেল নিন। | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | অডিও ও পর্দার পরিবর্তন ধারাবাহিকভাবে যায়। ডিফল্ট `gemini-4-live`। শুধু লেখার মোডে দরকার হলে ছবি পাঠায়। | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ডিফল্ট `gpt-realtime-2.1`। ছোট নির্দেশে mini চেষ্টা করুন। কথা শুরু হলে ছবি পাঠায়, থামার সময় পর্দা বদলালে আবার পাঠায়। ChatGPT-এর থেকে আলাদা বিল। | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | দরকারমতো লেখা ও পর্দার ছবি পাঠায়। ডিফল্ট `google/gemini-4-neon-fast`-এর দাম বেশি। ছবি ও টুল-কল সমর্থিত মডেল বাছুন বা `provider/model` লিখুন। Whisper এই কম্পিউটারে অডিও লিখে নেয়, Vercel ও মডেল পরিষেবা লেখা ও ছবি পায়। | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | পাওয়া গেলে ডিফল্ট `google/gemini-4-neon`। ছবি ও টুল সমর্থিত মডেল নিন, কণ্ঠের জন্য **Voice** খুঁজুন। | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

**Sign in** বা `codex login` ব্যবহার করুন। Opensky Codex প্রস্তুত রাখে। উপযুক্ত মডেলে **Fast** বা **Ultrafast** নির্দেশ শেষ শনাক্ত করার বিরতি 360 থেকে 260 ms করে, বরাদ্দ বেশি খরচ হতে পারে। বাক্যের মধ্যে বিরতি নিলে **Use Codex settings** রাখুন। অনুরোধ ব্যর্থ হলে আলাদা API বিলে যায় না। সেটিংসে কী দিন অথবা অ্যাপ খোলার আগে `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` বা `OPENAI_API_KEY` সেট করুন। দুই OpenRouter সংযোগের কী একই। পরিষেবা বদলালে স্বয়ংক্রিয় শোনা বন্ধ হয়।

<a id="local"></a>

## নিজের কম্পিউটারে চালান

- **Ollama.** Ollama চালু করে `ollama pull qwen3-vl:2b-instruct` চালান, তারপর **Settings → Connection** থেকে মডেল বাছুন। ঠিকানা `127.0.0.1:11434`। অফলাইনে Ollama-এর ক্লাউড সুবিধা বন্ধ রাখুন।
- **MonstarX Studio.** Mac বা Windows-এ Studio-তে ছবি নিতে পারে এমন মডেল লোড করুন। নেটওয়ার্ক শেয়ারিং বন্ধ করে `8080` পোর্টে স্থানীয় API রাখুন। Opensky-তে **MonstarX Studio** বেছে **Refresh** চাপুন ও সংরক্ষণ করুন। Studio 0.6.0-তে ছবির জন্য **Memory Saver** বন্ধ করুন।
- **Whisper.** নিচের নির্দেশে Node.js 22.18+ বা 24, CMake, C++ টুল, curl ও tar লাগে। বহুভাষিক `base` 148 MB। সেটআপে `--small` যোগ করলে 488 MB মডেল আসে। সার্ভার চালু রেখে **Refresh** চাপুন ও **Whisper ready** দেখুন। লেখা অন্তর্নির্মিত নির্দেশের সঙ্গে মিললে পর্দার ছবি ও ভিশন মডেল বাদ যায়। ভুল শুনে কাজ হতে পারে, **Stop** চাপার জন্য প্রস্তুত থাকুন।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** Studio সোর্স ফোল্ডারে নিচের নির্দেশ চালান। মডেল প্রায় 6.8 GB। **MiniCPM Live** বেছে পর্দা সম্পর্কে প্রশ্ন করলে লেখা উত্তর পাবেন। নীরবতার মধ্যেও প্রতি সেকেন্ডে স্থানীয় সার্ভারে অডিও ও একটি JPEG যায়। ডেস্কটপ চালাতে ভিশন মডেল ও Whisper নিন। **Stop** সেশন বন্ধ করে, `--memory-saver` থাকলে মডেলও সরায়। সার্ভার থামান <kbd>Ctrl</kbd> + <kbd>C</kbd> দিয়ে।

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## সাড়া পেতে কতক্ষণ

কখন পর্দার ছবি নেওয়া হয়, কয়েকটি মডেল একই চেকবক্স কেন মিস করেছিল এবং লাইভ অডিও ও ভিডিওতে কী দেখেছি, তা লিখেছি। [প্রকৌশল নিবন্ধ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive কাজের মধ্যেও দেখে ও শোনে। পুরো ডেস্কটপ সেশনের জন্য OpenAI-এর পাবলিক API খুঁজে পাইনি। Gemini Live কাজ চলাকালে আপডেট পাঠাতে পারে, ভিডিও সর্বোচ্চ প্রতি সেকেন্ডে এক ফ্রেম। Opensky আগে অন্তর্নির্মিত নির্দেশ মেলায়, দরকার হলে পর্দা ধরে।

পরীক্ষায় কথার মাঝখানে নকল ডেস্কটপ নীল থেকে লাল করেছিলাম। আটবারই লাল বলেছে। Gemini 4 Live ও Gemini 3.8 Live সংযোগের মধ্যক 0.83 ও 3.47 সেকেন্ড, কথা শেষ থেকে প্রথম কাজের অনুরোধে 1.31 ও 1.16 সেকেন্ড। কৃত্রিম কণ্ঠ ও আসল API দিয়ে মাপা হয়েছে, ক্লিক বা টাইপের আগে সময় ধরা বন্ধ হয়েছে।

48 GB M3 Max-এ প্রস্তুত Whisper দিয়ে স্ক্রল নির্দেশে 369 ms, পুনরায় 309 ms লেগেছে, ছবি নেওয়া হয়নি। ছবিটি মেমরিতে থাকা থেকে অবস্থান যাচাই পর্যন্ত মধ্যক এবং সাতটি লক্ষ্যের মধ্যে সঠিক সংখ্যা সারণিতে আছে। ভুল লক্ষ্যেও সময় ধরা হয়েছে।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live প্রস্তুত অবস্থায় ছয়বারই নতুন রং চিনেছে, লিখিত উত্তরের মধ্যক 1.31 সেকেন্ড। আলাদা পরীক্ষায় **Memory Saver** মাপা সর্বোচ্চ মেমরি 11.47 থেকে 9.89 GiB করেছে।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## খরচ

Opensky বিনামূল্যে। স্থানীয় মডেল ও অন্তর্নির্মিত নির্দেশে API ফি নেই। ChatGPT Codex বরাদ্দ ব্যবহার করে। মার্কিন ডলারের হিসাবে প্রতি ঘণ্টায় 6 সেকেন্ডের 30টি নির্দেশ, প্রতিটিতে একটি কাজ ও পরের উত্তর, প্রতি তিনটিতে নতুন সেশন ধরা হয়েছে। Gemini Live-এর দুই হিসাবে নির্দেশ সমান, শেয়ারের সময় আলাদা।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## অন্তর্নির্মিত নির্দেশ

মাইক বা পর্দা শেয়ার চললে আগে **Stop** চাপুন। `open calculator`, `open files`, `open browser` থাকলে সংশ্লিষ্ট অ্যাপ খোলে। `scroll down`, `scroll up 400`, `scroll down a little` পয়েন্টারের নিচে স্ক্রল করে।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` চেষ্টা করুন। `click` লিখে <kbd>Enter</kbd> দিলে পয়েন্টারে ক্লিক হবে। `type Hello` সক্রিয় অ্যাপে টাইপ করে। `press primary+a` Mac-এ Command+A, Windows ও Linux-এ Ctrl+A পাঠায়। `label Look here` সাময়িক লেবেল দেয়।

`screenshot` ক্লিপবোর্ডে পর্দার ছবি বসায়। `record 3` Movies বা Videos-এ নিঃশব্দ WebM রাখে, 1–15 সেকেন্ড বাছা যায়। Apple Silicon Mac-এ খোলা বারে 20 বার `label` চালালে ওভারলে আপডেটের মধ্যক 7.7 ms ও 95তম পার্সেন্টাইল 10.1 ms, পর্দা রিফ্রেশের আগে।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## সমস্যা হলে

ক্লিকের অবস্থান ভুল হলে ফাঁকা নথিতে স্কেল ও ফোকাস দেখুন। Hyprland-এ XWayland, `grim`, `wtype`, `wlrctl` লাগে। অন্য Wayland ডেস্কটপ এখনও সমর্থিত নয়। Linux ট্রের জন্য স্ট্যাটাস নোটিফায়ার ও কী সংরক্ষণে Secret Service বা KWallet লাগে। মডেল তালিকা খালি হলে সার্ভার চালু করে **Refresh** চাপুন। **Text only** এলে Whisper দেখুন। Omarchy-তে আগে থামানোর শর্টকাট পরীক্ষা করুন এবং সাধারণ ব্যবহারকারী হিসেবে চালান।

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## সোর্স কোড থেকে তৈরি

Node.js 24 ও npm ব্যবহার করুন। Linux-এ আগে [ডেস্কটপ টুল](../linux.md) বসান।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ফরম্যাট ও অফলাইন পরীক্ষা চালায়। `npm run smoke` নকল পর্দা দিয়ে আলাদা গ্রাফিক্যাল পরীক্ষা করে। `npm run pack` ইনস্টলার ছাড়া অ্যাপ, `npm run dist` প্যাকেজ বানায়। `npm run test:local -- ollama` লোকাল মডেল পরীক্ষা করে। `npm run test:gemini` আসল API চালায়, ফি লাগতে পারে।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky স্বাধীন প্রকল্প। [MIT লাইসেন্সে](../../LICENSE) ব্যবহার, পরিবর্তন ও ফর্ক করা যায়। Opensky অ্যাকাউন্ট বা ব্যক্তিগত সার্ভার লাগে না। তৃতীয় পক্ষের মডেল ও পরিষেবার নিজস্ব শর্ত আছে। [পরীক্ষার কৃতিত্ব](../../demo/README.md#credits)।

© 2026 Saad Kamal
