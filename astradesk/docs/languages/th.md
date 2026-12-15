[← ภาษา](README.md) · [English](../../README.md)

[![Opensky](../banner.png)](https://saadkamal.github.io/opensky/)

# Opensky · ไทย

[ดาวน์โหลด](#download) · [เริ่มต้นใช้งาน](#quick-start) · [เลือกการเชื่อมต่อและโมเดล](#connections) · [รันบนเครื่องของคุณ](#local) · [ความเร็วในการตอบสนอง](#latency) · [ค่าใช้จ่าย](#costs) · [สร้างจากซอร์สโค้ด](#build-from-source)

Opensky เป็นแอปโอเพนซอร์สขั้นทดลองสำหรับควบคุมเดสก์ท็อป macOS, Windows และ Linux ด้วยเสียงหรือข้อความ ลองพูดว่า “ชี้ปุ่มปิดไมค์ให้หน่อย” ขณะประชุมวิดีโอ หรือ “ดาวน์โหลดรูปที่มีวงแหวน” ขณะดูคลังรูป แอปเปิดโปรแกรม คลิก พิมพ์ และสลับหน้าต่างได้ ความเร็วในเดโมของ [OpenAI Skydive](https://openai.com/index/meet-skydive/) ทำให้ผมอยากลองว่าลดเวลารอได้แค่ไหนด้วย API สาธารณะ ผมใช้ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ใน Codex เขียนแอป ทดสอบ และจัดแพ็กเกจทั้งสามแพลตฟอร์ม คุณเลือกโมเดลเองเมื่อใช้งาน

<a id="download"></a>

## ดาวน์โหลด

macOS · Linux · [Opensky 0.6.2](https://github.com/saadkamal/opensky/releases/tag/v0.6.2) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/SHA256SUMS)

Windows · [Opensky 0.6.3](https://github.com/saadkamal/opensky/releases/tag/v0.6.3) · [SHA-256](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/SHA256SUMS) · [Linux / Omarchy](../linux.md)

**Windows 0.6.3** · [Settings → Preferences → Pointer tolerance → Controller](../commands.md#gamepads-and-pointer-drift)

ตรวจอัปเดตจาก **Settings → Preferences → Check for Updates** หรือถาดระบบ เปิด **Check GitHub daily for updates** ได้ตามต้องการ Mac และ Linux AppImage ติดตั้งอัปเดตจากแอปได้ ส่วน `tar.gz` ให้อัปเดตเอง

| OS | ดาวน์โหลด | ติดตั้ง |
| --- | --- | --- |
| macOS · Apple Silicon · 0.6.2 | [DMG](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.dmg) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-mac-arm64.zip) | เปิดไฟล์ DMG แล้วลาก Opensky ไปที่ **Applications** |
| Windows · x64 · 0.6.3 | [Setup EXE](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64-Setup.exe) · [ZIP](https://github.com/anilkumara9/astradesk/releases/download/v0.6.3/AstraDesk-0.6.3-win-x64.zip) | เรียกใช้ตัวติดตั้ง ถ้าใช้ ZIP ให้แตกไฟล์ทั้งโฟลเดอร์แล้วเปิด `Opensky.exe` |
| Linux · x64 · 0.6.2 | [AppImage](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.AppImage) · [tar.gz](https://github.com/anilkumara9/astradesk/releases/download/v0.6.2/AstraDesk-0.6.2-linux-x64.tar.gz) | สำหรับ AppImage ให้รัน `chmod +x AstraDesk-0.6.2-linux-x64.AppImage && ./AstraDesk-0.6.2-linux-x64.AppImage`. **tar.gz** · ติดตั้ง[เครื่องมือเดสก์ท็อป](../linux.md) แตกไฟล์ แล้วเรียกใช้ `./opensky` |

ไฟล์ดาวน์โหลด Mac และ Windows มีลายเซ็นดิจิทัล และ Apple รับรองแอปกับอิมเมจดิสก์ Mac แล้ว การรองรับ Omarchy / Hyprland ยังเป็นขั้นทดลอง ใช้จอที่เปิดอยู่เพียงจอเดียว ส่วน X11 ใช้ `xdotool`

## ซื้อของด้วยเสียง

ผมให้ Opensky ค้นหากล้อง Instax Mini 13 สีชมพูที่ JB Hi-Fi เปิดหน้ารีวิว แล้วใส่กล้องในรถเข็นก่อนหยุด วิดีโอพร้อมคำบรรยายยาว 33 วินาที ส่วนการใช้งานจริงบน Linux กับ ChatGPT และ GPT-6.3 Astra **Fast** ใช้ 73 วินาที ผมตัดช่วงรอออกบางส่วนและเพิ่มเสียงบรรยายสังเคราะห์กับเพลง [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ซื้อของด้วยเสียง](../demo/shopping-preview.jpg)](https://anilkumara9.github.io/astradesk/#demo)

[![เดโมเดสก์ท็อป · 3 นาที 40 วินาที · 2048 → LibreOffice → Excalidraw → ภาพพื้นหลัง](../demo/stargazing-preview.jpg)](https://anilkumara9.github.io/astradesk/#stargazing)

[เดโมเดสก์ท็อป · 3 นาที 40 วินาที · 2048 → LibreOffice → Excalidraw → ภาพพื้นหลัง](https://anilkumara9.github.io/astradesk/#stargazing)

<a id="quick-start"></a>

## เริ่มต้นใช้งาน

ลองได้โดยไม่ต้องมีบัญชี เลือก **Skip for now** พิมพ์ `label สวัสดี` แล้วกด <kbd>Enter</kbd> ป้ายจะปรากฏชั่วครู่บนหน้าจอ

1. ถ้าจะใช้เสียงหรือถามเกี่ยวกับหน้าจอ ให้เปิด **Connection** เมื่อมีคีย์ Google AI Studio แอปจะเริ่มที่ **Gemini 4 Live** นอกจากนี้ยังตรวจหาผู้ให้บริการที่ตั้งค่าไว้หรือบัญชี ChatGPT ที่เข้าสู่ระบบผ่าน Codex เลือก **Voice** หรือ **Live audio + video** เมื่อต้องการใช้เสียง
2. เลือก **Continue → Check all permissions** บน Mac อนุญาต **Accessibility** และ **Screen Recording** แล้วเปิดแอปใหม่เมื่อระบบแจ้ง Windows ควบคุมหน้าต่างที่ทำงานด้วยสิทธิ์ผู้ดูแลระบบไม่ได้ Linux ตรวจสอบเครื่องมือเดสก์ท็อป อนุญาต **Microphone** สำหรับเสียง
3. เลือก **Start listening** หรือ **Use text only** สำหรับโมเดลข้อความให้ใช้ **Save changes** ชื่อโมเดลอยู่ใต้ช่องพิมพ์ และเปลี่ยนได้ใน **Settings → Connection** กด <kbd>Ctrl</kbd> + <kbd>Space</kbd> หรือเลือก **Show Opensky** จากถาดระบบ แถบจะหลบขณะทำงาน หากแป้นลัดซ้ำ ให้ดู **Preferences**

บน Mac ไปที่ **Settings → Permissions → Microphone → Allow** ถ้าเคยปฏิเสธการเข้าถึง ให้เปิดสิทธิ์ Opensky ใน **Privacy & Security → Microphone** ของ macOS แล้วออกจากแอปและเปิดใหม่

> [!IMPORTANT]
> กด **Stop** ในแถบหรือถาดระบบเพื่อจบเซสชัน ถ้าแป้นลัดส่วนกลางทำงาน กด <kbd>Esc</kbd> เพื่อหยุด และกดซ้ำภายในหนึ่งวินาทีเพื่อซ่อนแถบ สำหรับ Hyprland ตั้ง `opensky --stop` ไว้กับ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ได้ **Gemini Live และ MiniCPM Live แชร์ไมค์และจอหลักต่อแม้ไม่มีเสียงพูด** MiniCPM ประมวลผลบนเครื่อง หากเปิด **Listen automatically on launch** จะเริ่มแชร์ตั้งแต่เปิดแอป ปิดหน้าต่างส่วนตัวและเฝ้าดูแต่ละการกระทำ ปุ่มหยุดย้อนการคลิกหรือกดแป้นที่เกิดไปแล้วไม่ได้

[Opensky · Security](../../SECURITY.md)

### ใช้งานภาษาไทย

ไปที่ **Settings → Connection → Language** เลือก **Automatic** เพื่อสลับภาษา หรือเลือกภาษาไทยสำหรับคำสั่งเสียงสั้น ๆ และคำตอบ พิมพ์ `เลื่อนลง` · `เลื่อนขึ้น` · `เปิดเครื่องคิดเลข` · `เปิดเบราว์เซอร์` เพื่อให้ทำงานบนเครื่อง ภาษาเสียงและคำขอซับซ้อนขึ้นอยู่กับโมเดล

[**Language**](../screenshots/languages.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ภาพหน้าจอ

ภาพตัวอย่างจาก macOS ใช้ข้อมูลสมมติ การตรวจสอบสิทธิ์ขึ้นอยู่กับระบบ ตั้งแป้นลัด ความเร็วเมาส์ และคำแนะนำเองใน **Preferences**

| เริ่มต้นใช้งาน | **Settings → Connection** |
| --- | --- |
| ![Opensky](../screenshots/command.png) | ![Connection](../screenshots/connect.png) |
| ![Listening](../screenshots/listening.png) | ![Permissions](../screenshots/permissions.png) |

[Gemini Live](../screenshots/gemini.png) · [OpenRouter](../screenshots/openrouter-neon.png) · [Vercel](../screenshots/vercel.png) · [Studio](../screenshots/studio.png) · [MiniCPM](../screenshots/minicpm.png) · [**Preferences**](../screenshots/preferences.png)

<a id="connections"></a>

## เลือกการเชื่อมต่อและโมเดล

| **Settings → Connection** | เลือกการเชื่อมต่อและโมเดล | API / CLI |
| --- | --- | --- |
| ChatGPT · Codex | เข้าสู่ระบบ ChatGPT ผ่าน Codex เมื่อหยุดพูดระบบจะส่งคลิปเสียงพร้อมภาพหน้าจอ เลือกโมเดล **Voice** สำหรับเสียง | [Codex CLI](https://developers.openai.com/codex/cli/) |
| Gemini Live · Google AI Studio | สตรีมเสียงกับภาพหน้าจอ ค่าเริ่มต้นคือ `gemini-4-live` โหมดข้อความจะส่งรูปเมื่อจำเป็น | [Google AI Studio](https://aistudio.google.com/apikey) |
| Gemini Live · OpenRouter | `google/gemini-3.8-live` · realtime alpha | [OpenRouter](https://openrouter.ai/settings/keys) |
| OpenAI API · Realtime | ค่าเริ่มต้น `gpt-realtime-2.1` ลองรุ่น mini สำหรับคำสั่งสั้น ส่งภาพเมื่อเริ่มพูด และส่งใหม่เมื่อหยุดถ้าภาพเปลี่ยน คิดค่าบริการแยกจาก ChatGPT | [OpenAI API](https://platform.openai.com/api-keys) |
| Vercel AI Gateway | ส่งข้อความและภาพหน้าจอตามต้องการ โมเดลเริ่มต้น `google/gemini-4-neon-fast` มีราคาสูงกว่า เลือกโมเดลที่รองรับรูปและการเรียกเครื่องมือ หรือกรอก `provider/model` Whisper ถอดเสียงบนเครื่อง ส่วน Vercel และผู้ให้บริการโมเดลจะได้รับข้อความและภาพ | [AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) |
| OpenRouter API | ค่าเริ่มต้น `google/gemini-4-neon` หากมีให้ใช้ เลือกโมเดลที่รองรับภาพและเครื่องมือ มองหา **Voice** หากใช้เสียง | [OpenRouter](https://openrouter.ai/settings/keys) · [Models](https://openrouter.ai/models) |
| Ollama | `qwen3-vl:2b-instruct` · Whisper | [Ollama](../local.md#ollama) |
| MonstarX Studio | Whisper · `127.0.0.1:8080` | [MonstarX Studio](../local.md#monstarx-studio) |
| MiniCPM Live | MiniCPM-o 4.5 · `127.0.0.1:9060` | [MiniCPM Live](../local.md#minicpm-live) |

ใช้ **Sign in** หรือ `codex login` เพื่อเข้า ChatGPT แอปเปิด Codex ไว้พร้อมใช้ **Fast** และ **Ultrafast** ลดช่วงเงียบที่ถือว่าจบคำสั่งจาก 360 เป็น 260 ms ในโมเดลที่รองรับ และอาจใช้โควตามากขึ้น หากหยุดกลางประโยคบ่อยให้เลือก **Use Codex settings** คำขอล้มเหลวจะไม่เปลี่ยนไปใช้ API แบบคิดเงิน วางคีย์ในหน้าตั้งค่าหรือกำหนด `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY` หรือ `OPENAI_API_KEY` ก่อนเปิดแอป การเชื่อมต่อ OpenRouter ทั้งสองแบบใช้คีย์เดียวกัน การเปลี่ยนผู้ให้บริการจะปิดการฟังอัตโนมัติ

<a id="local"></a>

## รันบนเครื่องของคุณ

- **Ollama.** เริ่ม Ollama แล้วรัน `ollama pull qwen3-vl:2b-instruct` เลือกโมเดลใน **Settings → Connection** ที่อยู่ปริยาย `127.0.0.1:11434` หากใช้ออฟไลน์ให้ปิดฟีเจอร์คลาวด์
- **MonstarX Studio.** โหลดโมเดลที่รับภาพบน Studio สำหรับ Mac หรือ Windows ปิดการแชร์ผ่านเครือข่าย และใช้ API บนเครื่องที่พอร์ต `8080` ใน Opensky เลือก **MonstarX Studio** กด **Refresh** แล้วบันทึก Studio 0.6.0 ต้องปิด **Memory Saver** เมื่อใช้ภาพ
- **Whisper.** คำสั่งด้านล่างใช้ Node.js 22.18+ หรือ 24, CMake, เครื่องมือ C++, curl และ tar โมเดลหลายภาษา `base` ขนาด 148 MB เติม `--small` ตอนตั้งค่าเพื่อรับรุ่น 488 MB เปิดเซิร์ฟเวอร์ กด **Refresh** แล้วดู **Whisper ready** ถ้าข้อความตรงกับคำสั่งในตัว แอปข้ามการจับภาพและเรียกโมเดลภาพ Whisper อาจฟังผิด ให้เตรียมกด **Stop**

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

- **MiniCPM Live.** ทำในโฟลเดอร์ซอร์สของ Studio ไฟล์โมเดลประมาณ 6.8 GB เลือก **MiniCPM Live** เพื่อถามเรื่องหน้าจอและรับคำตอบเป็นข้อความ แต่ละวินาทีส่งเสียงและ JPEG ไปยังเซิร์ฟเวอร์บนเครื่อง แม้กำลังเงียบ หากต้องการสั่งงานเดสก์ท็อปให้ใช้โมเดลภาพกับ Whisper **Stop** จบเซสชัน และปล่อยโมเดลเมื่อใช้ `--memory-saver` หยุดเซิร์ฟเวอร์ด้วย <kbd>Ctrl</kbd> + <kbd>C</kbd>

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

[Ollama / Studio / Whisper / MiniCPM](../local.md) · [Whisper](../benchmarks/whisper.md)

<a id="latency"></a>

## ความเร็วในการตอบสนอง

ผมเขียนถึงวิธีที่แอปเลือกจังหวะจับภาพหน้าจอ เหตุที่หลายโมเดลชี้ช่องทำเครื่องหมายเดียวกันพลาด และสิ่งที่ได้จากการทดสอบเสียงและวิดีโอสด [บทความด้านเทคนิค](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive รับฟังและดูหน้าจอได้ระหว่างทำงาน ผมไม่พบ OpenAI API สาธารณะที่ให้เซสชันเดสก์ท็อปเต็มรูปแบบ Gemini Live รับข้อมูลขณะทำงานได้ แต่ภาพจำกัดหนึ่งเฟรมต่อวินาที Opensky ตรวจสอบคำสั่งในตัวก่อนและจับภาพเท่าที่จำเป็น

เมื่อฉากจำลองเปลี่ยนจากน้ำเงินเป็นแดงระหว่างพูด ทั้งแปดรอบตอบถูกว่าสีแดง เวลากลางในการเชื่อมต่อ Gemini 4 Live และ Gemini 3.8 Live คือ 0.83 และ 3.47 วินาที เวลาจากจบคำพูดถึงคำขอให้ทำงานแรกคือ 1.31 และ 1.16 วินาที ใช้เสียงสังเคราะห์กับ API จริง จับเวลาถึงก่อนเริ่มคลิกหรือกดแป้น

บน M3 Max หน่วยความจำ 48 GB ที่เตรียม Whisper ไว้แล้ว คำสั่งเลื่อนใช้ 369 ms และทำซ้ำใช้ 309 ms โดยไม่จับภาพ ตารางแสดงค่ามัธยฐานตั้งแต่รูปอยู่ในหน่วยความจำจนตรวจสอบตำแหน่งเสร็จ และจำนวนที่ชี้ถูกจากเจ็ดเป้าหมาย คิดรวมเวลาครั้งที่ชี้พลาด

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ระบุสีใหม่ถูกทั้งหกครั้งหลังโหลดโมเดลไว้แล้ว ค่ามัธยฐานตอบข้อความ 1.31 วินาที การทดลองอีกชุดพบว่า **Memory Saver** ลดหน่วยความจำสูงสุดที่สุ่มวัดจาก 11.47 เป็น 9.89 GiB

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ค่าใช้จ่าย

Opensky ใช้ฟรี คำสั่งในตัวและโมเดลบนเครื่องไม่มีค่า API ส่วน ChatGPT ใช้โควตา Codex ตารางคิดเป็นดอลลาร์สหรัฐ สำหรับ 30 คำสั่งเสียงชั่วโมงละ 6 วินาทีต่อคำสั่ง แต่ละคำสั่งมีหนึ่งการกระทำและคำตอบตามมา และเริ่มเซสชันใหม่ทุกสามคำสั่ง Gemini Live สองแบบมีจำนวนคำสั่งเท่ากัน แต่เวลาแชร์ต่างกัน

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## คำสั่งในตัว

หากกำลังแชร์หน้าจอหรือไมค์ ให้กด **Stop** ก่อน พิมพ์ `open calculator`, `open files` หรือ `open browser` เพื่อเปิดแอปที่มีอยู่ `scroll down`, `scroll up 400` และ `scroll down a little` เลื่อนบริเวณใต้ตัวชี้

ลอง `next tab`, `zoom in`, `open downloads`, `select all` และ `bold the selection` ส่ง `click` ด้วย <kbd>Enter</kbd> เพื่อคลิกที่ตัวชี้ `type Hello` พิมพ์ในแอปที่กำลังใช้ `press primary+a` ส่ง Command+A บน Mac หรือ Ctrl+A บน Windows และ Linux `label Look here` แสดงป้ายชั่วคราว

`screenshot` แทนที่คลิปบอร์ดด้วยภาพหน้าจอ `record 3` บันทึก WebM แบบไม่มีเสียงใน Movies หรือ Videos เลือกได้ 1–15 วินาที ทดสอบ `label` 20 ครั้งบน Mac Apple Silicon โดยเปิดแถบไว้ ได้มัธยฐาน 7.7 ms และเปอร์เซ็นไทล์ 95 ที่ 10.1 ms ก่อนหน้าจอรีเฟรช

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## การแก้ปัญหา

ถ้าคลิกผิดที่ ให้ใช้เอกสารเปล่าทดสอบตำแหน่งและการปรับสเกล Hyprland ใช้ XWayland, `grim`, `wtype` และ `wlrctl` ยังไม่รองรับการควบคุมเดสก์ท็อป Wayland อื่น Linux ต้องมีตัวรับแจ้งสถานะสำหรับไอคอนถาด และ Secret Service หรือ KWallet สำหรับคีย์ ถ้ารายการโมเดลว่าง ให้เปิดเซิร์ฟเวอร์แล้วกด **Refresh** ถ้าเจอ **Text only** ให้ตรวจ Whisper ทดสอบแป้นลัดหยุดบน Omarchy และใช้บัญชีผู้ใช้ปกติ

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/astradesk.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## สร้างจากซอร์สโค้ด

ใช้ Node.js 24 และ npm บน Linux ให้ลง[เครื่องมือเดสก์ท็อป](../linux.md) ก่อน

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ตรวจรูปแบบและทดสอบแบบออฟไลน์ `npm run smoke` ทดสอบกราฟิกแบบแยกด้วยหน้าจอจำลอง `npm run pack` สร้างแอปแบบไม่รวมตัวติดตั้ง และ `npm run dist` สร้างแพ็กเกจ `npm run test:local -- ollama` ทดสอบโมเดลในเครื่อง `npm run test:gemini` ใช้ API จริงและอาจเสียค่าใช้จ่าย

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky เป็นโครงการอิสระ สัญญาอนุญาต [MIT](../../LICENSE) ให้ใช้งาน ปรับแก้ และแตกโครงการได้ ใช้งานโดยไม่ต้องมีบัญชี Opensky หรือเซิร์ฟเวอร์ส่วนตัว บริการและโมเดลภายนอกมีเงื่อนไขของตัวเอง [เครดิตการทดสอบ](../../demo/README.md#credits)

© 2026 Saad Kamal
