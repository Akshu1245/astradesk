# How fast is AstraDesk?

**A local voice shortcut.** I measured **266 ms** from the last voiced audio block to a page moving in an offscreen window with Whisper and ChatGPT connected. All ten warm scrolls ran locally. Whisper alone measured **267 ms**. [Choose a setup, inspect the architecture and rerun the scroll test](fast-voice.md).

**A changing screen.** In eight tests with Gemini Live, AstraDesk had its first action ready **0.91 to 1.58 seconds after the voice clip ended**. I used real API calls, a computer-generated voice and a simulated desktop. A real app still needs time to respond to the click or keystroke.

[Read the engineering post](https://anilkumara9.github.io/astradesk/inside-astradesk/) · [Local models](#local-models) · [Run the test](#run-it-yourself) · [Raw timings](#raw-timings) · [What AstraDesk streams](#what-astradesk-streams) · [API costs](costs.md)

## A browser, a file copy and a new wallpaper

I tested six requests on a real Linux desktop using GPT-6.3 Astra Fast through my ChatGPT subscription. I measured **3.47 seconds** at the median from the end of speech to the first action request. Applying the wallpaper took longer because AstraDesk had to open a menu, inspect it and choose the right item. [See every action and how I measured the waits](../demo/desktop/README.md).

## Ten commands on a recipe page

[Watch the full minute with timings](https://anilkumara9.github.io/astradesk/demo/replay.mp4) · [Compare all five setups and inspect the event logs](../demo/README.md)

I asked AstraDesk to scroll through a recipe, read ingredient amounts and find the timer. On the final runs, Gemini 4 Live and Gemini 3.8 Live direct from Google each took about **1.26 seconds** at the median. Both completed all ten requests. OpenRouter’s Gemini 3.8 Live took **1.49 seconds**. The models had help from the app. AstraDesk used the spoken direction for scrolling and checked the text of the timer buttons locally.

For these runs I timed from the last voiced 20 ms block to the first action request or the first visible text. The color test below uses a different clock and an earlier build.

## Connecting and giving a command

I timed two things separately. **Setup** starts when AstraDesk opens the connection and ends when the provider confirms it’s ready. **Time after speech** starts when AstraDesk sends the last block of audio in the clip and ends when it has a valid desktop action ready to run.

| Route | Median setup | Median after speech | Range after speech | Correct labels |
| --- | ---: | ---: | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | 1.31 s | 0.91–1.58 s | 4/4 |
| Gemini 3.8 Live · OpenRouter | 3.47 s | 1.16 s | 1.13–1.35 s | 4/4 |

Google connected sooner in these runs. Once connected, the times overlapped. I wouldn’t rank the providers on four runs apiece, especially since each ran a different model. Your network, screenshot size and even where you pause in a sentence can change the result.

Keep the connection open and you skip the setup delay on your next command. Your mic and screen stay shared during the pause.

## Did it see the screen change?

I started with a blue screen and used the Mac’s built-in voice to generate a clip of this request.

> Display a label at the center of my screen. Set the label text to the background color you see now.

Halfway through the clip, the screen turned red. A model working from the first image would still see blue. **All eight actions used the word “red”.**

I ran [the test](../scripts/check-gemini.js) on December 15, 2026, on an Apple M3 Max Mac running macOS 27.2.1 and Node.js 22.23.5. Each run opened a fresh connection. The two 400 × 300 images were already in memory.

The timer stops as soon as AstraDesk hands the action to the simulated desktop. The test checks for a single label containing “red” and sends a result back. Both models replied again after that.

The time after speech includes detecting the end of the command, the remaining network and model work, delivery of the action request and AstraDesk’s checks. It excludes setup, the clip itself, microphone and screen capture, OS input, display refresh and the final reply. A full desktop screenshot can be much larger than the test images.

### Raw timings

All values are in milliseconds. I ran each model four times. Runs in the same row happened separately.

| Run | Google setup | Google first action | OpenRouter setup | OpenRouter first action |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1517 | 913 | 3422 | 1130 |
| 2 | 848 | 1577 | 4472 | 1126 |
| 3 | 680 | 1203 | 3520 | 1189 |
| 4 | 813 | 1419 | 2602 | 1350 |

Before the fourth run, I adjusted how AstraDesk sends images with typed requests and after actions. The table only includes spoken requests. In a separate connection check, OpenRouter returned HTTP 503 once. AstraDesk now retries that connection once before sending any input.

### The time it said “yellow”

I also tried a two-step task. The screen stayed blue until the model asked for its first label. Only then did it turn red. The next label should have said “red.” In one early run I got **yellow**.

I changed how AstraDesk reports the result of an action to Google. It now attaches the latest image directly to that result. On OpenRouter, it sends the image just before the result. Both models got blue, then red on the retest. I’d still keep an eye on every click, especially in a busy window.

The [offline tests](../test/gemini.test.js) also check that audio and video keep flowing while an action runs, that an idle screen update can’t trigger an action on its own and that cancelled tasks can’t send results later.

## How this relates to [Skydive](https://openai.com/index/meet-skydive/)

What interested me about [OpenAI’s demo](https://openai.com/index/meet-skydive/) was that the assistant keeps watching and listening as it works. Sometimes it can get started before you’ve even finished speaking.

When I ran these tests, I couldn’t find a public OpenAI API for the full [Skydive experience in ChatGPT](https://learn.chatgpt.com/docs/features/skydive). OpenAI’s [computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use) describes a sequence of screenshots and actions. [Astra’s video tool](https://developers.openai.com/api/docs/guides/tools-video-understanding) works with recorded video. When you sign in through Codex, AstraDesk sends a voice clip and a screenshot after you pause.

**Gemini Live can take audio and new screen images while an action is running.** The catch is the [one-frame-per-second video limit](https://aistudio.google.com/docs/live-api/capabilities#sending-video). If a menu opens just after a frame goes out, nearly a second can pass before the next capture. Then the image still has to reach the model. In all eight runs, the first action came after the clip ended.

[OpenAI’s published benchmark](https://openai.com/index/meet-skydive/) starts when new information appears and ends with a click. My clock starts at the end of speech and stops before any click. You can’t tell which app is faster from those two numbers.

## What AstraDesk streams

Both Gemini Live connections send microphone audio in 20 ms blocks. While listening, AstraDesk checks your primary screen about once a second and skips identical frames. It also takes fresh screenshots for typed requests and after a batch of actions. You have to speak or type to start a task. AstraDesk shows the reply as text in the bar.

- **Google AI Studio** uses the [Gemini Live WebSocket](https://aistudio.google.com/docs/live-api/capabilities) with 16 kHz PCM audio and JPEG frames. Gemini 4 Live uses its default fast mode with [non-blocking functions](https://aistudio.google.com/docs/live-api/tools#async-function-calling). AstraDesk runs desktop steps in order while streaming continues.
- **OpenRouter** uses [Gemini 3.8 Live](https://openrouter.ai/google/gemini-3.8-live) with 24 kHz PCM audio and images over a persistent WebSocket. This service is in alpha. The separate **OpenRouter API** option sends a completed voice clip.
- **Session recovery** on Google uses [context compression and session resumption](https://aistudio.google.com/docs/live-api/session-management). AstraDesk keeps the resumption handle in memory. When Google signals an upcoming disconnect, AstraDesk tries to renew the connection while idle. A disconnect can still end the session.

Press **Stop** in the bar or tray to end sharing. [Read the privacy notes](../SECURITY.md) before trying a live model.

## Where else does AstraDesk save time?

AstraDesk keeps the bar in memory and runs exact commands locally. For typed ChatGPT requests, it starts preparing Codex while you type. After a typed request, the model connection can stay open for 90 seconds.

OpenAI Realtime sends 20 ms chunks of microphone audio and uploads a screenshot when speech starts. AstraDesk checks for changes locally during speech and can send an updated view at the pause. Once a complete action request passes validation, AstraDesk can run it while the rest of the response is still arriving. A model can request up to eight actions in a batch before it sees the next screenshot.

## Run it yourself

Set `GEMINI_API_KEY` for Google or `OPENROUTER_API_KEY` for OpenRouter in your shell. Use a test key with a small spending limit. The script reads the key from your environment and makes billable API calls. It leaves your saved desktop keys alone.

Install the dependencies with `npm ci`, then pick a command.

| Provider | Run one test |
| --- | --- |
| Google AI Studio | `npm run test:gemini` |
| OpenRouter | `npm run test:gemini -- --openrouter` |

The spoken test uses `say` and `afconvert` on macOS. On other platforms, or with `--text`, the script sends a typed request and a red image. Report those timings separately.

To measure the app without an API call, run `npm run smoke` in a graphical session. It times a local `label` command from submission to the update of the Electron overlay, before the display refreshes.

## Local models

I used a Mac with an M3 Max, 48 GB of unified memory and macOS 27.2.1. These are three different tasks. Each clock starts after any setup shown separately. The test clients use prepared inputs and record proposed actions. They have no access to your microphone, live desktop or input driver.

### Spoken commands

The [current scroll test](fast-voice.md#how-i-measured-it) starts Whisper during the pause and checks that the document actually moved. The earlier test below started transcription after the pause, used different weights and timed only the action request.

Whisper `base.en` transcribed “Scroll down.” six times. The clock starts at the end of the last loud 20 ms block and stops at a validated scroll request. It includes 260 ms of quiet to detect the pause. The first request took 778 ms. The next five took **376, 364, 369, 363 and 370 ms** for a median of **369 ms**. A second run measured **309 ms** warm. All twelve returned the expected scroll amount without requesting a frame. [First run](benchmarks/whisper.jsonl) · [Repeat](benchmarks/whisper-repeat.jsonl)

### Pointing at controls

For each model I sent a warm-up image and then the seven original [AstraDesk screenshots](screenshots/). I asked for one coordinate pair for each visible target. The clock includes the server and model checks, the request, generation and validation up to completion of the label request. It excludes capture, image conversion and drawing. Each median includes all seven attempts. The 4-bit Studio run used MLX, a 4K context and thinking disabled. Ollama used the instruct variants of Qwen3-VL.

| Model and raw responses | Median | Range | Inside the target |
| --- | ---: | ---: | ---: |
| [Qwen3-VL 2B · Ollama](benchmarks/qwen3-vl-2b.jsonl) | 1,142 ms | 1,074–1,164 | 7/7 |
| [Gemma 3 4B · Ollama](benchmarks/gemma3-4b.jsonl) | 1,576 ms | 1,411–1,652 | 1/7 |
| [Qwen4 35B-A3B · Studio](benchmarks/studio-qwen4.jsonl) | 1,772 ms | 685–2,158 | 7/7 |
| [Qwen3-VL 4B · Ollama](benchmarks/qwen3-vl-4b.jsonl) | 2,333 ms | 2,215–2,496 | 7/7 |
| [Qwen3-VL 8B · Ollama](benchmarks/qwen3-vl-8b.jsonl) | 4,937 ms | 3,811–5,192 | 7/7 |

**Scoring correction.** The first script put the checkbox at y = 694–729 in a 960 × 1070 screenshot. Electron measured it at 664.44–698.44. Rounded to inclusive pixel indices, that’s 664–697. The original logs still say `"hit":false` for four correct predictions. I kept their coordinates and timings, fixed the reference rectangle and rescored the same outputs. [Check the reference image](screenshots/preferences.png) · [Read the scorer](../scripts/pointing.js) · [Run the regression tests](../test/benchmarks.test.js)

On an [earlier pass](benchmarks/qwen3-vl-4b-repeat.jsonl), Qwen3-VL 4B took 1,681 ms. On [10 GB Memory Saver](benchmarks/studio-qwen4-saver.jsonl), Qwen4 got 7/7 with a median of 16,149 ms on JPEGs capped at 640 pixels. A separate unpaged Studio resize trial lost its server during warm-up, so it gave no valid timings. The smaller-image runs used a different input format and machine load. See [all the runs](benchmarks/README.md). Seven controls on one app are a small test of pointing. They can’t predict the success rate of clicking through other apps.

### Following a changing screen

MiniCPM-o 4.5 received 16 kHz audio and a JPEG once a second. I used six eight-second trials in one session. Two seconds into each question, a 512 × 360 image switched to a different colored circle. I asked “What color is the big circle now? Answer with one word.” I timed the first nonempty caption from the last loud audio block. This includes the wait for the next one-second packet. It measures a **text answer**. The Gemini test above measures a **desktop action request**.

| MiniCPM session | Time to ready | Median after speech | Correct | Peak RSS | RSS after disconnect |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Standard, first connection](benchmarks/minicpm-start.jsonl) | 2.42 s | 1.50 s | 6/6 | — | — |
| [Standard, weights warm](benchmarks/minicpm-warm.jsonl) | 0.99 s | 1.31 s | 6/6 | 11.47 GiB | 7.93 GiB |
| [Memory Saver](benchmarks/minicpm-saver.jsonl) | 4.85 s | 1.35 s | 6/6 | 9.89 GiB | 146 MiB |
| [Memory Saver repeat](benchmarks/minicpm-saver-repeat.jsonl) | 4.30 s | 1.41 s | 6/6 | 10.10 GiB | 164 MiB |

I sampled the server’s resident memory every 250 ms with `ps` and measured again 2.5 seconds after closing the connection. Samples can miss short peaks. These numbers exclude the desktop app and other processes. [How Studio’s Memory Saver works](https://github.com/saadkamal/monstarx-studio/blob/main/docs/opensky.md)

### Reproduce the local runs

Follow the [local setup](local.md), then run one of these from the AstraDesk checkout after `npm ci`. Speech fixtures use macOS `say` with the Samantha voice and `afconvert`. Pointing works with the checked-in images. For the smaller JPEG trials set `ASTRADESK_TEST_EDGE=640`. For optional macOS server memory measurements set `ASTRADESK_TEST_PID` to the server process ID.

```sh
npm run test:local -- whisper
npm run test:local -- ollama qwen3-vl:2b-instruct
npm run test:local -- studio
npm run test:local -- minicpm
```

Run `npm run results` to recheck the recorded timings and score the saved points offline. The [20 warm label samples](benchmarks/overlay.jsonl) come from `ASTRADESK_SAMPLE_TIMES=1 npm run smoke`. The median was **7.7 ms** to the overlay DOM and the nearest-rank 95th percentile was **10.1 ms**. A screen refresh adds time.
