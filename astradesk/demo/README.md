# Hands full?

[![A pizza recipe open beside the AstraDesk voice bar](../docs/demo/poster.jpg)](https://anilkumara9.github.io/astradesk/demo/astradesk.mp4)

**[Watch the 30-second film](https://anilkumara9.github.io/astradesk/demo/astradesk.mp4)** · [Gemini 4 Live at 1×](https://anilkumara9.github.io/astradesk/demo/replay.mp4) · [Local at 1×](https://anilkumara9.github.io/astradesk/demo/local.mp4)

Your hands are covered in flour. The recipe is a scroll away. How much mozzarella do you need? I wanted to see if I could get an answer and start the oven timer without touching the keyboard.

I made a [recipe page](scene.html) with a working oven timer and gave AstraDesk the same minute of [generated speech](results/cues.json) five ways. The film cuts between the kitchen and one Gemini 4 Live session. The full replay shows every command from that session, including the pauses.

## What ran where

The [recorder](run.cjs) opens a hidden, isolated Electron window. It feeds the same audio in 20 ms chunks to AstraDesk’s actual provider clients. When a client asks for an image, it gets just the recipe. The microphone and personal desktop stay out of the recording. The model can’t see the subtitles.

Only scrolling, drawing a marker and pressing Space work in the demo. The page handles those actions itself. Space starts or pauses its timer. The recorder checks each marker against the button’s bounds **after** AstraDesk chooses the coordinates. The [replay](scene.js) redraws the recipe and AstraDesk bar from the recorded events, with a clock and subtitles added for the viewer.

## Ten requests in one minute

I ran this on a MacBook Pro with an M3 Max and 48 GB of memory. Click a model name to inspect the events. The last column covers two ingredient questions and two requests to point at a button.

| Connection | Correct | Median wait | Median for the four visual requests |
| --- | ---: | ---: | ---: |
| [Gemini 4 Live · Google](results/gemini-4-live.json) | 10/10 | 1,262 ms | 1,232 ms |
| [Gemini 3.8 Live · Google](results/gemini-3.8-live.json) | 10/10 | 1,264 ms | 1,316 ms |
| [Gemini 3.8 Live · OpenRouter](results/openrouter.json) | 10/10 | 1,487 ms | 1,422 ms |
| [Whisper base.en + Qwen3-VL 2B · Ollama](results/qwen-local.json) | 10/10 | 320 ms | 1,451 ms |
| [GPT-6.3 Astra Fast · ChatGPT via Codex](results/astra-fast.json) | 7/10 | 2,942 ms | 3,677 ms |

I picked Gemini 4 for the film. The two direct Google runs were effectively tied overall, and 4 had the shortest wait on the visual requests. **Simple commands were quicker locally.** Whisper recognized six scroll and Space commands that AstraDesk could run without asking Qwen to look at the page.

The clock starts at the end of the last 20 ms block that passes [AstraDesk’s speech threshold](../app/speech.js). It stops when AstraDesk hands off an action or displays the first piece of an answer. That distinction matters. In the film, “You need” appeared after 1,185 ms. The amount, **250 grams**, appeared after 1,211 ms. The first scroll took 979 ms and the Start timer marker took 1,237 ms.

Connection time and the target app’s response time are separate. Google took 660 ms to connect to Gemini 4 and 930 ms for 3.8. OpenRouter took 3,695 ms. Astra didn’t finish the last three commands before the next request or the end of the minute. Its median includes only the seven responses I saw.

These are individual runs on one page. I ran the three final Gemini sessions concurrently. The earlier Astra and local recordings used the same speech and page while I was still adjusting the instructions and how AstraDesk handles markers. I warmed up the local models first. A cold start had already cost me the first ingredient answer. On the local replay the bar shows completion, a millisecond or two after the action request used in the table. [More latency tests](../docs/latency.md) cover other screens and models.

### What broke during filming

In early takes I said “scroll up” and watched the page go down. Sometimes it scrolled twice. The marker also missed the timer. I made three changes to [Gemini Live handling](../app/gemini.js).

- An unambiguous transcript now constrains the requested direction or Space press. Speech alone can’t fire a tool.
- AstraDesk suppresses duplicate inputs within the same request. It shows the first answer text while the model is still finishing its audio.
- For “point to” requests, AstraDesk [checks the text locally](../app/pointing.js) on the last frame. It can correct a marker when it finds one confident match. This works best with white English text on a colored button. It never clicks on the strength of that match.

Across the three final Gemini runs, all six markers landed inside the requested controls, all twelve scrolls went the right way exactly once, and all six Space presses and six quantities were correct. Icons, ambiguous labels and moving pages are still harder cases.

## Check the numbers

Run this from the repo root with Node.js 24. It reads the saved JSON files offline.

```sh
node demo/report.cjs
node --test test/demo.test.js
```

Each request gets until the next spoken command or the 60-second cutoff. The [report](report.cjs) checks for the expected quantity, one scroll in the requested direction, one Space press or one marker inside the control. Missing responses stay missing. The [tests](../test/demo.test.js) also check that an extra or reversed scroll and a misplaced marker fail.

## Rebuild the film

I used macOS, Python 3.12 and Node.js 24. Rendering a saved run needs no provider key. Use a temporary folder for the video frames and model files.

```sh
npm ci
work="$(mktemp -d)"
mkdir "$work/footage"
python3.12 -m venv "$work/py"
. "$work/py/bin/activate"
python -m pip install numpy scipy soundfile kokoro-onnx==0.6.1 imageio-ffmpeg
export FFMPEG="$(python -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')"
echo "$work"
```

Download [kokoro-v1.0.onnx and voices-v1.0.bin](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into that folder. Get the HD clips linked below and save them as `$work/footage/<id>.hd.mp4`, for example `1669.hd.mp4`. The replay alone uses just 1669 and 42487.

```sh
python demo/voice.py "$work"
cp demo/results/gemini-4-live.json "$work/tape.json"
node scripts/start.js demo/run.cjs replay "$work"
node scripts/start.js demo/run.cjs spot "$work"
node scripts/start.js demo/run.cjs loop "$work"
python demo/score.py "$work"
python demo/finish.py "$work" "$work/export"
```

To record a fresh minute, replace the `cp` step with the commands below. Set `GEMINI_API_KEY` privately in the environment first. This sends the generated audio and recipe images to Google and can incur charges.

```sh
node scripts/start.js demo/run.cjs record "$work" gemini gemini-4-live
node demo/report.cjs "$work/tape.json"
```

Other recorder options are `gemini gemini-3.8-live`, `routerlive` with `OPENROUTER_API_KEY`, `chatgpt` with a signed-in Codex CLI, and `ollama` with [Ollama and Whisper running](../docs/local.md). Review the new replay before editing. The [shot timings](cut.json) and film titles are specific to the published Gemini 4 session.

## Credits

I built AstraDesk with GPT-6.3 Astra in Codex. [OpenAI’s Skydive](https://openai.com/index/meet-skydive/) inspired the project. This is an independent experiment.

The [music and sound effects](score.py) are original. The voice uses [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) with `af_heart`. The [MIT license](../LICENSE) covers the original code and score. The finished videos, stills and GIF include kitchen footage under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). Download source clips from Mixkit for your own edits.

- [1669 · a chef covering dough with flour](https://mixkit.co/free-stock-video/a-chef-covering-dough-with-flour-1669/)
- [42467 · hands of a baker kneading a dough](https://mixkit.co/free-stock-video/hands-of-a-baker-kneading-a-dough-42467/)
- [42469 · chef shaping a pizza](https://mixkit.co/free-stock-video/chef-shaping-a-pizza-42469/)
- [42473 · putting sauce on pizza dough](https://mixkit.co/free-stock-video/putting-sauce-on-pizza-dough-42473/)
- [42475 · spreading cheese on a pizza](https://mixkit.co/free-stock-video/spreading-cheese-on-a-pizza-42475/)
- [42477 · putting pepperoni on a pizza](https://mixkit.co/free-stock-video/putting-pepperoni-on-a-pizza-42477/)
- [42481 · hot oven baking pizzas](https://mixkit.co/free-stock-video/hot-oven-baking-pizzas-42481/)
- [44001 · close up shot of a pepperoni pizza](https://mixkit.co/free-stock-video/close-up-shot-of-a-pepperoni-pizza-44001/)
- [42487 · pizza while someone takes a slice](https://mixkit.co/free-stock-video/pizza-while-someone-takes-a-slice-42487/)
