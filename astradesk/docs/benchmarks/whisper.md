# How fast can Opensky recognize a short command?

I tried 12 commands in 12 languages on an Apple M3 Max. The awkward part was getting a useful transcript from just a few words. In Japanese, for example, Whisper sometimes heard a different word that sounded like “calculator.”

I chose the matching language in Opensky and sent the same clips to two multilingual [whisper.cpp](https://github.com/ggml-org/whisper.cpp) models. **Base was quicker. Small recognized two more commands.** For my sample, the extra 51 ms bought a better chance of skipping the vision model.

| Local model | Matching shortcuts | Median | p95 |
| --- | ---: | ---: | ---: |
| Base · 148 MB | 8 of 12 | 38 ms | 59 ms |
| Small · 488 MB | 10 of 12 | 89 ms | 120 ms |

These times cover the local HTTP request, transcription and shortcut matching. The audio was already recorded. The timer excludes speaking, end-of-speech detection, vision inference and desktop input. See [the other latency tests](../latency.md) for different parts of the pipeline.

## What worked

| Spoken request | Base | Small |
| --- | --- | --- |
| French · Fais défiler vers le bas | Miss | Miss |
| German · Öffne den Taschenrechner | Match | Match |
| Spanish · Abre la calculadora | Match | Match |
| Arabic · افتح الآلة الحاسبة | Match | Match |
| Mandarin · 打开计算器 | Match | Match |
| Japanese · 電卓を開いて | Match | Match |
| Hindi · कैलकुलेटर खोलो | Miss | Match |
| Russian · Открой калькулятор | Match | Match |
| English · Scroll down | Match | Match |
| Turkish · Hesap makinesini aç | Match | Miss |
| Korean · 계산기 열어 줘 | Miss | Match |
| Portuguese · Abra a calculadora | Miss | Match |

A match means the transcript produced the intended shortcut. For instance, the Chinese recording yielded traditional characters and still matched the calculator command. A miss would normally go to the selected model for interpretation. The test stopped at the shortcut matcher. Neither model triggered an incorrect shortcut in these runs.

## How I tested

I generated one clip per language with macOS speech synthesis, converted each to 16 kHz mono PCM and used four CPU threads with Metal enabled. I warmed each server with a separate request, then ran three passes in the same order. Each row had the same match outcome on all three passes. The median and nearest-rank p95 use all 36 timings per model.

These are development examples. I used some of them to tune the language hints. For Arabic, Hindi, Japanese and Korean, Opensky supplies a short list of desktop terms to help Whisper spell common nouns. I haven’t measured how these results carry over to other speakers, accents, background noise or automatic language detection.

[Raw transcripts and timings](whisper-languages.json) · [Test script](../../scripts/check-languages.js) · [Shortcut phrases](../../app/phrases.json)

To try it on macOS, start [multilingual Whisper](../local.md#add-voice-with-whisper) and install FFmpeg. Run `node scripts/check-languages.js` in the Opensky checkout. The script uses the system voices named in the fixture. To compare a second local server on the same generated audio, set `OPENSKY_COMPARE_WHISPER_PORT` to its port. In the saved results, `primary` is Base and `comparison` is Small.
