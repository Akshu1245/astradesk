# Windows Freefall: faster with Juno as the brain, no external API keys (Dec 18, 2026)

Result: the slow part is each call to Juno, not speech or UIA. Cut Juno calls to one per request, send UIA element text instead of screenshots, run known commands and verification locally, and stream Juno's text into local speech sentence by sentence.

## Where the time goes today (per stage)

| Stage | Today | Source | Target p95 |
|---|---|---|---|
| End of speech detected | 500 ms fixed wait after you stop | code: audio.rs hangover_ms 500 | 250 ms |
| Speech to text, final words | about 20 ms after end of speech, 0.06x real time | measured in batch A build, 4-core cloud CPU; laptop not measured | under 100 ms |
| Known command match (no model) | under 10 ms (guess) | Freefall instant.py regex + saved routines already exist | under 20 ms |
| Juno plan | not measured; guess 2 to 8 s per call with a screenshot | no laptop run of patch 5 yet; relay timeouts set at 60 s read | 1 call per request; measure first |
| Calls to Juno per request | up to 6 (one per planner turn, fresh screenshot each) | brain/loop.py max_turns 6, prompt asks for at most 6 commands then a new screenshot | 1, at most 2 |
| Finding the element (UIA) | 0.8 to 0.9 s, 3 to 5 KB | Akshay's own measurement | under 300 ms warm |
| Action (click, keys, UIA invoke) | a few ms plus settle wait (guess) | input.rs, ax.rs | under 100 ms plus settle |
| Verify | currently a new screenshot and a new Juno turn | loop.py | local, under 300 ms, no Juno call |
| First spoken word | Windows voice near instant (guess under 100 ms); Kokoro on CPU 900 to 1,200 ms per short line | Kokoro measured in batch A build on cloud CPU; laptop not measured | ack under 300 ms after speech end; Juno's first sentence under 600 ms after it arrives (guess target) |

## "Juno for speaking"

- Through the relay Juno returns text. Freefall cannot receive Juno's own app voice: the Meta app's audio is not exposed to the relay as a stream [Likely]. So the voice must be local: the Windows voice for instant short replies, Kokoro (patch 9) reading Juno's words.
- Juno's words can still be "Juno speaking": Juno writes the reply, the laptop says it.
- To start speaking before Juno finishes, Juno's bridge must stream (OpenAI-style `stream: true`, server-sent events). If the bridge returns one block, the voice starts only when the whole answer arrives.

## What already exists (checked in the code, so not new work)

- UIA already uses one cached subtree read (ElementFromHandleBuildCache, TreeScope_Subtree, up to 3,000 elements). "Use a cache request instead of walking the tree" is done.
- Speech to text is already streaming (sherpa-onnx zipformer 20M) and fast; the 500 ms wait is the cost, not the model.
- Kokoro already speaks one sentence at a time (max_num_sentences 1).
- Freefall already runs known commands with no model (instant.py) and has saved routines.
- Commands from a planner turn are already run as each line arrives.

## Checked and dropped

- A faster speech-to-text model: final words already come about 20 ms after you stop. Gain is near zero.
- Piper voice: the maintained Piper (OHF-Voice/piper1-gpl) is GPL-3.0 now; the MIT one is archived and unmaintained. Skip.
- A local vision model for grounding on every step: not needed when UIA finds the element; keep it only as a fallback for apps with no UIA (Kaggle results decide).
- A local LLM planner: Juno is the brain by your choice. A 1.7B model reading 1 to 1.5k tokens on the RTX 3050 likely takes 0.3 to 1 s (guess), so it only pays as a router, and the regex router already covers known commands for free.
- H.264, WebRTC, Opus: Juno takes text and images over HTTP; no gain.

## Next 3 patches, in order

### Patch 10: one call to Juno per request
- Send Juno the UIA element list as text (id, type, name, position), not a screenshot. Screenshot only when UIA finds nothing useful.
- Ask Juno for the whole plan in one answer, using element ids.
- The laptop runs the plan step by step and checks each step itself through UIA (element appeared, value changed, window changed).
- Call Juno again only when a step fails, once, with what failed.
- Acceptance: on 10 fixed tasks (open Calculator and do 12x7, type a line in Notepad, open Wi-Fi settings, open Downloads, and 6 more), Juno calls per task median 1, worst 2; request size under 2,000 tokens; a log line per task with ms per stage; all existing tests pass.

### Patch 11: instant layer and streaming voice
- End of speech after 250 ms instead of 500, with a check that it does not cut you off mid-sentence; start work on the partial words and cancel if you keep talking.
- Known commands and saved routines run with zero Juno calls; the Windows voice says a short ack at once.
- Juno's streamed text is split into sentences and Kokoro speaks each as it arrives; frequent phrases are cached as audio on disk; Kokoro on the GPU if it fits, otherwise CPU.
- Acceptance: speech end to ack p95 under 300 ms; known commands use 0 Juno calls; cut-off rate at most 1 in 20 utterances; Kokoro first audio after Juno's first sentence p95 reported (target under 600 ms, a guess until measured).

### Patch 12: warm UIA
- Keep the foreground window's element tree in memory and update it from UIA change events instead of re-reading.
- Read text-box values inside the same cached read instead of one extra call per text box.
- A 1 s limit on any UIA read so a hung app cannot stall the agent.
- Acceptance: element lookup p95 under 300 ms warm on Explorer, Settings, Edge and Notepad; cold read time reported separately; no hang in 50 runs.

## One number we need first

Juno's real round trip. Juno should time its own bridge with a 2,000-token text request and a 1 KB reply, 10 times, and report median and worst, with and without a screenshot. Every target above depends on it.
