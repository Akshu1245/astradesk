# [![Where the milliseconds go in AstraDesk](cover.png)](https://anilkumara9.github.io/astradesk/inside-astradesk/)

**[Read the interactive article →](https://anilkumara9.github.io/astradesk/inside-astradesk/)** &nbsp; · &nbsp; [Explore the 35 predictions](https://anilkumara9.github.io/astradesk/inside-astradesk/#try-title)

*Saad Kamal · December 15, 2026 · AstraDesk 0.6.0*

Say **“Scroll down.”** Now say **“Point to the mute button.”**

They sound like equally small requests. On my Mac, the first one took about a third of a second after I stopped talking. The second needs a picture. When I timed that part separately on seven controls in AstraDesk’s own interface, even the quickest local model I tried took over a second.

That difference changed how I built [AstraDesk](https://github.com/anilkumara9/astradesk), my open-source experiment in controlling a Mac, Windows or Linux desktop by voice or text. Before I send anything to a model, I want to know whether the computer already has enough information to do the job.

I got interested in this after watching [OpenAI’s Skydive demo](https://openai.com/index/meet-skydive/). The part I kept coming back to was the timing. If a menu opens while I’m still describing what I want, can the assistant see the new choices? And if I reach for the mouse halfway through, will it get out of my way?

I built AstraDesk with **[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex**. Astra wrote the desktop app and the test harnesses, helped me debug the streaming connections and packaged the builds. The model you use inside AstraDesk is up to you.

## First, decide what needs a screenshot

If I’m reading a recipe with flour on my hands, I just want the page to move. The browser is open. My pointer is over the page. No model needs to see what I’m cooking.

Here’s the whole action AstraDesk prepares for “scroll down” on a local voice connection.

```json
{ "action": "scroll", "dy": 600 }
```

For a typed command, the [command parser](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/commands.js) can produce that object immediately. For local speech, Whisper transcribes the audio first. Once the transcript matches a built-in command, we’re done with the model work. No screenshot. No second request. The same trick works for “open calculator.”

“Point to the mute button” needs a picture. Even if I know you’re on a call, I don’t know which app you’re using, where the toolbar is, or whether the little microphone is visible. On the Ollama and Studio connections, that wording asks for one pair of coordinates. AstraDesk puts a label there. The model can’t turn that particular request into a click.

![A typed command goes straight to the parser. Local speech goes through Whisper. Only a request that needs vision takes the screenshot route. Both paths meet at the desktop controller.](routes.svg)

### What happens inside the app

The bar is a small Electron window. Its renderer handles the input, microphone and screen capture. The [preload bridge](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/preload.js) limits which messages it can exchange with the main process. The [main process](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/main.js) owns the session, reads saved keys, selects a provider and decides when to run actions. A separate transparent window draws labels, boxes and lines.

I use one coordinate system across providers. The top left is `[0, 0]` and the bottom right is `[1000, 1000]`. A point halfway across and a quarter of the way down is `[500, 250]`, whatever the screenshot resolution. AstraDesk maps that back to the primary display and handles OS scaling before it moves the pointer.

The last few inches are platform-specific. [Mac and Windows](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/native.js) use native input APIs through Koffi. [Linux](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/linux.js) uses `xdotool` on X11. On [Omarchy](https://github.com/anilkumara9/astradesk/blob/main/docs/linux.md), the experimental Hyprland integration uses `grim` for capture and compositor commands for input. I’d stick to one active display there.

The bar itself caused one of the most annoying bugs. It could cover the very button I wanted to click. AstraDesk now checks whether the target overlaps the unfocused bar, hides it if necessary and brings it back without stealing focus. The tray still has Stop. Spending 35 ms letting the bar disappear is a good trade if it means the click lands in the right window.

## How I timed “scroll down”

**December 16 update.** I now start Whisper during the pause and check when the page actually moves. On my Mac, the median was **266 ms** with ChatGPT connected and **267 ms** with Whisper alone. [See the new setup and the raw scroll timings](https://github.com/anilkumara9/astradesk/blob/main/docs/fast-voice.md). The earlier test below stopped when AstraDesk requested a scroll.

I used an Apple M3 Max with 48 GB of unified memory, macOS 27.2.1 and a synthetic voice. I fed the same recording through the real local client at speaking speed. Instead of scrolling a real page, the test recorded the action that would have gone to the desktop driver. That let me check the direction, amount and number of screenshots on every trial.

The audio worklet delivers 20 ms blocks. The [speech detector](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/speech.js) keeps a short prefix so it doesn’t lose the first syllable. On the local route, 13 quiet blocks end the utterance. That means **260 ms of the wait is deliberate**. It gives you a moment to pause without splitting your sentence.

| Local Whisper test | First command | Next five commands, in order | Warm median |
| --- | ---: | --- | ---: |
| First run | 778 ms | 376, 364, 369, 363, 370 ms | **369 ms** |
| Repeat | 404 ms | 311, 307, 309, 309, 319 ms | **309 ms** |

All twelve requests produced the expected scroll, and all twelve used zero frames. In the first run, subtracting the pause from the warm median leaves about 109 ms for everything else, including encoding the WAV, transcription and dispatch. A faster language model wouldn’t save any of those 260 ms.

For a lower bound on the UI work, I had the test submit `label Hello` once, then send another 20 labels with the bar warm. The median from submission to the overlay text changing was **7.7 ms**, with **10.1 ms at the 95th percentile**. That clock stops in the window’s document. The display still has to refresh. [See all 20 samples](https://github.com/anilkumara9/astradesk/blob/main/docs/benchmarks/overlay.jsonl).

## Can a model keep up with a changing screen?

[Skydive](https://learn.chatgpt.com/docs/features/skydive) keeps receiving video and audio while it acts. I couldn’t find a public OpenAI API that exposes that same desktop session. The [computer use API](https://developers.openai.com/api/docs/guides/tools-computer-use) lets a developer build a loop that takes screenshots and performs actions. Signing into ChatGPT through Codex gives AstraDesk a way to send a voice clip and screenshot after a pause.

**Gemini Live** gets closer to what I wanted to test. A WebSocket carries audio throughout the session. A separate [screen loop](https://github.com/anilkumara9/astradesk/blob/v0.6.0/app/gemini.js) samples the primary screen, skips identical background images and allows only one capture at a time. While an action runs, audio and screen updates can keep flowing.

There’s a catch. [Google limits the video stream to one frame per second](https://aistudio.google.com/docs/live-api/capabilities#send-video). A menu could open and close between two samples. Asking the browser for 24 frames a second locally doesn’t change what the model receives.

### The screen changed halfway through my sentence

I started with a blue image and played a generated voice clip asking for a label with the current background color. Halfway through, the image turned red. The two 400 × 300 JPEGs were already in memory. A model relying on the first image would say blue.

I ran four fresh sessions per route. All eight action requests said **red**. None came before the end of the clip.

![Eight observations of time from the end of a spoken command to the first validated Gemini Live action. The two routes overlap.](live.svg)

| Route | Connection median | After speech, median | After speech, range |
| --- | ---: | ---: | ---: |
| Gemini 4 Live via Google AI Studio | 0.83 s | **1.31 s** | 0.91–1.58 s |
| Gemini 3.8 Live via OpenRouter | 3.47 s | **1.16 s** | 1.13–1.35 s |

Connection time starts when AstraDesk opens the session and ends when the provider says it’s ready. The second clock starts with the last audio block in the clip and stops at the first validated action request. It excludes the click, the receiving app’s response and the final text reply.

The slowest part of the first OpenRouter interaction was connecting. Keeping a session open means the next command skips that step. It also means the mic and screen stay shared through silence. At the [rates and workload I used](https://github.com/anilkumara9/astradesk/blob/main/docs/costs.md), ten minutes of Gemini Live sharing per hour came to about **$0.63**. Leaving it on for the whole hour came to **$3.08**, with the same 30 commands. Those are estimates.

I wouldn’t pick a winner from four calls apiece, especially with different models. And [OpenAI’s own test](https://openai.com/index/meet-skydive/) starts when something new appears and ends with a click. My clock starts and stops at different events. I can’t use these numbers to claim AstraDesk matches that speed.

### The time it said yellow

I ran a second experiment. This time the screen stayed blue until the model asked for a blue label. Only after that action did I switch to red. Once, the second answer came back **yellow**.

I wanted the model to get the new picture in a way that made its relationship to the last action clear. On Google, AstraDesk now includes the fresh image with the tool result. On OpenRouter it sends the update immediately before the result. Both routes got blue, then red on the retest. A single retest can’t tell me why the model said yellow. It did give me a reason to keep testing the second action.

## Which local model found the button fastest?

I picked seven visible controls from the app’s own screenshots, including a tab, a small settings icon and a checkbox. Each model got one warm-up request, then the same seven images with a prompt asking for the center of a named control. Each had to give one coordinate pair. I counted a hit if it fell inside the control’s rectangle.

The timer includes checking the local server and model, sending the request, generating the coordinates and validating the response. I left image capture and drawing outside it. These are typed requests on prepared PNGs. If you speak the request, transcription takes additional time.

![Median time to return a point on seven AstraDesk screens, from 1.14 seconds for Qwen3-VL 2B to 4.94 seconds for 8B, with hit counts alongside.](pointing.svg)

| Local model | Median | Fastest to slowest | Hits |
| --- | ---: | ---: | ---: |
| Qwen3-VL 2B Instruct · Ollama | **1.14 s** | 1.07–1.16 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1.41–1.65 s | 1/7 |
| Qwen4 35B-A3B 4-bit · Studio | 1.77 s | 0.69–2.16 s | 7/7 |
| Qwen3-VL 4B Instruct · Ollama | 2.33 s | 2.22–2.50 s | 7/7 |
| Qwen3-VL 8B Instruct · Ollama | 4.94 s | 3.81–5.19 s | 7/7 |

I’d start with **Qwen3-VL 2B** for this job. That’s why it’s the new Ollama default. Gemma 3 finished quickly too, but six of its seven points were outside the target. I’d hesitate to turn any of these scores into a prediction about someone else’s apps. Seven controls in the same interface is a small test.

I also tried shrinking the screenshots. At 480 pixels on the long edge, the 2B model lost one of the seven targets and took 1.92 seconds at the median. Different system load and JPEG encoding make it hard to isolate the cause. I left the original images in the benchmark. [See the smaller-image trials and repeat runs](https://github.com/anilkumara9/astradesk/blob/main/docs/benchmarks/README.md).

### Four models missed the same checkbox. Or so I thought.

The first results said 6/7 for every Qwen model. Every one missed **Slower mouse movement**. When I looked at the coordinates, the answers were almost on top of each other. That seemed worth checking.

The 2B model returned `[894, 634]`. On the 960 × 1070 image, that’s pixel `[858, 678]`. Here’s the problem with my original test.

![A magnified coordinate plot. The measured checkbox covers rows 664 to 697. The original scoring box started at row 694, below every Qwen prediction.](checkbox.svg)

I measured the checkbox again in Electron and checked that the new capture matched the original PNG byte for byte. The top was at **664.44 pixels**. My scoring box started at **694**. I’d put the target about 30 pixels too low.

The four points were inside the actual checkbox. I fixed the [scorer](https://github.com/anilkumara9/astradesk/blob/main/scripts/pointing.js), kept the [original responses and flags](https://github.com/anilkumara9/astradesk/tree/main/docs/benchmarks), and rescored the saved points. No model got a second guess. Gemma’s score stayed at 1/7. You can check the correction with `npm run results`.

[Inspect all 35 predictions on the original screenshots in the interactive edition →](https://anilkumara9.github.io/astradesk/inside-astradesk/#try-title)

<!-- explorer -->

## Can one local model listen and watch?

**MiniCPM-o 4.5 can.** I added a local server to [MonstarX Studio](https://github.com/saadkamal/monstarx-studio/blob/main/docs/opensky.md) that accepts a second of 16 kHz microphone audio and one JPEG at a time. It keeps receiving input while it answers. You don’t need Whisper or another language model for this mode.

I asked “What color is the big circle now?” and changed the circle two seconds into the question. In each session I ran six eight-second trials with a mix of red, green and blue. The timer started at the last voiced 20 ms block and stopped at the first nonempty text. The wait for the next one-second packet counts.

| MiniCPM session | Ready | First text, median | Peak server RSS | After disconnect |
| --- | ---: | ---: | ---: | ---: |
| First connection | 2.42 s | 1.50 s | — | — |
| Weights warm | 0.99 s | 1.31 s | 11.47 GiB | 7.93 GiB |
| Memory Saver | 4.85 s | 1.35 s | 9.89 GiB | 146 MiB |
| Memory Saver repeat | 4.30 s | 1.41 s | 10.10 GiB | 164 MiB |

All four sessions got all six changes right. The warm 1.31 seconds looks remarkably close to Gemini 4 Live in the earlier table. **MiniCPM answered with a word. Gemini supplied a validated desktop action.** MiniCPM replies only appear as text in AstraDesk. I’d use it to ask about a changing screen. To actually operate an app offline, I’d use Whisper with Ollama or Studio.

The biggest difference I noticed with Memory Saver was what happened after I pressed Stop. The standard server held on to nearly 8 GiB so it could reconnect quickly. The saver uses a 4,096-token context, quantized key and value caches, and releases the model on disconnect. I sampled resident memory every 250 ms and checked again 2.5 seconds after disconnect. Those numbers cover the server process. Brief spikes can fall between samples.

Studio’s separate **10 GB preset for Qwen4** reads expert weights from SSD. It found all seven controls, but took a median **16.15 seconds** with smaller, 640-pixel JPEGs. That’s too slow for the way I want to use a desktop assistant. If the full model won’t fit, I’d try a smaller model first.

## What happens when I take over?

When a model is deciding what to do, AstraDesk watches for the user taking control. Moving the pointer more than six pixels from its starting position, typing where the driver can detect it, or focusing the bar can interrupt a turn.

There’s a race here. A request might already be on the way back when I press Stop. Closing a socket alone doesn’t help if the reply has already arrived. AstraDesk advances a session counter on cancellation. Pending work checks the counter again after waits. A screenshot that finishes late or a tool result from an old turn can then be discarded.

Before running a model’s batch, AstraDesk checks the whole list against the allowed desktop actions. Eight actions is the limit per batch. Validation catches an unknown action or an out-of-range coordinate. A valid coordinate can still belong to the wrong button. I keep private windows closed and watch the session. Stop can prevent pending actions, but it can’t undo a keystroke that already landed. [Privacy and safety notes](https://github.com/anilkumara9/astradesk/blob/main/SECURITY.md)

## The test I want to run next

I want a small test app that opens a menu at a random moment during a sentence, moves a button and records when the right click lands. I’d count late clicks and wrong clicks, including every time I take over. That would give me a clock that starts with a visible change and ends inside the receiving app.

Until then, my favorite result is still the recipe. I can say “scroll down,” get to the next step in a fraction of a second, and keep the whole page on my computer.

### Try it on your machine

[Download AstraDesk](https://github.com/anilkumara9/astradesk/releases/latest) · [Set up a local model](https://github.com/anilkumara9/astradesk/blob/main/docs/local.md) · [Read the test methods](https://github.com/anilkumara9/astradesk/blob/main/docs/latency.md)

From a checkout with Node.js 24, the first three commands below work without a model. The fourth needs a graphical session. The remaining commands need their respective local servers. The speech fixtures use macOS `say` and `afconvert`.

```sh
npm ci
npm run check
npm run results
npm run smoke
npm run test:local -- whisper
npm run test:local -- ollama qwen3-vl:2b-instruct
npm run test:local -- studio
npm run test:local -- minicpm
```

The [Gemini tests](https://github.com/anilkumara9/astradesk/blob/main/docs/latency.md#run-it-yourself) make billable calls. For the local tests you can leave your API keys unset. If you try a different machine, I’d love to see the model, memory, first run, warm runs and misses together. [Share a result on GitHub](https://github.com/anilkumara9/astradesk/issues).
