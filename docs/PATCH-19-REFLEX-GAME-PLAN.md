# Patch 19 plan: real-time game reflex loop (Subway Surfers in a browser)

Plan only. Held behind the laptop gate, like patches 16 to 18. Nothing here is built.

## Verdict

A local loop under 100 ms p95 is realistic on this laptop [Likely]. The hard part is accuracy, not speed.
Recommended first model: a small policy trained by behaviour cloning on Akshay's own recorded play, with a rule-based safety check on top.
Juno handles menus, restarts and goals only, a few calls per run, never per frame.

This is a per-game agent. It reuses the engine's capture and input, but the model and rules work for Subway Surfers only.

## 1. The loop and its latency budget

| Stage | How | Budget p95 | How it is measured |
|---|---|---|---|
| Capture | WGC on the browser window only, 60 fps, GPU frame kept on the GPU | 17 to 33 ms (one or two frames at 60 Hz) | WGC frame time stamp vs the moment the loop receives it |
| Downscale | GPU resize to 128x128 grey, stack of the last 4 frames | 2 ms | timer around the resize |
| Inference | ONNX Runtime with CUDA on the RTX 3050; CPU fallback | 5 ms GPU, 15 ms CPU [guess] | timer around the run call, 1,000 frames |
| Decide | pick the key; the rule check can veto a move into a lane marked blocked | under 1 ms | timer |
| Input | SendInput: left, right, up, down | under 1 ms | timer around the call |
| Game reacts | the browser and game show the move on the next frame | 17 ms | the end-to-end test below |
| **Total** | | **under 70 ms typical, p95 target under 100 ms** | end-to-end test |

End-to-end test: a local test page flashes a box at a random moment and logs when its keydown arrives. The loop presses a key when it sees the flash. The page's flash-to-key time is the whole loop. Pass: p95 under 100 ms over 500 flashes.

The loop runs in the Rust engine on its own thread at high priority, apart from the voice and Juno paths, so a slow Juno call can't stall a frame.

## 2. Model choice

| Option | Data needed | Effort | Expected accuracy | VRAM | Licence |
|---|---|---|---|---|---|
| A. Rules only: colour and edge checks per lane for trains, barriers and gaps | none; hand-tuned thresholds | 3 to 5 days | low to medium; breaks on new zones, colours and the speed-up [Likely] | none | ours (MIT) |
| B. Behaviour cloning: a small CNN maps 4 stacked frames to one of 5 keys (left, right, jump, roll, none) | 1 to 2 hours of Akshay playing, recorded as frames plus keys (about 100k to 200k frames); labels come free from his key presses | 4 to 6 days, training on Kaggle or the laptop | medium; often below the player it copies, because small mistakes compound [Uncertain] | under 300 MB | ours (MIT) |
| C. Object detector plus rules: find trains, barriers and coins, then pick a lane by rules | 1,500 to 3,000 frames with boxes drawn by hand | 7 to 10 days, mostly labelling | medium to high once labelled [Uncertain] | 300 to 600 MB | Ultralytics YOLO is AGPL-3.0, which clashes with this MIT repo; YOLOX or NanoDet (Apache-2.0) would be needed |

**Recommendation: B, with a thin rule check from A.**
- His own play gives labels with no hand-labelling.
- The model stays tiny and fast.
- The licence is clean.
- The rule check only vetoes a move into a lane that is plainly blocked.
- If B stalls below the pass bar after one round of extra data (record the cases where it crashed, then have him play those stretches again), move to C.

## 3. Juno's part

Juno never sees frames on the play path. It is called only when the game state changes:
- at start, to open the game and press play;
- on game over, to read the score and press restart;
- on a menu, pop-up or ad it doesn't know.

That is about 2 or 3 calls per run. A run lasts 1 to 3 minutes, so it comes to roughly 1 to 3 calls a minute. Each call sends one small screenshot or the element text, about 1,000 to 2,000 tokens. **Estimate: 1,000 to 6,000 tokens a minute [guess].** The local loop itself uses no tokens.

## 4. Accuracy: the pass/fail number

- **Baseline:** Akshay plays 20 runs. Record the score and the distance of each.
- **Agent:** plays 20 runs at the same game settings.
- **Pass, v1:** the agent's median score is at least 50 percent of his median, and no run ends because a key got stuck or the loop froze.
- **Pass, v2 (later):** at least 80 percent of his median.
- **Report every time:** median and worst score, median run length in seconds, loop p95 ms, and Juno tokens per minute.

The 50 and 80 percent bars are a proposal. He or his boss sets the real bar.

## 5. Limits, plainly

- **One game only.** The model and rules are for Subway Surfers. Another game needs new data and training (B), new labels (C) or new rules (A).
- **The game changes how it looks.** New zones, events and skins can drop accuracy until the model is trained on them.
- **It speeds up over time,** so late-run accuracy will be the weak spot.
- **Ads and pop-ups** in the browser version interrupt play. Juno handles them, and each one costs a call.
- **Site terms.** The site hosting the game may not allow automated play. He should check that before showing it in public.
- **Not the main product.** This does not make hands-free laptop control better, beyond reusing the capture and input code. It is a side demo.

## Steps once the gate passes

1. Build the capture-to-key loop, plus the flash test page. Pass: p95 under 100 ms.
2. Add the recorder: frames plus his key presses, local only, game window only.
3. Train B, then run 20 agent runs. Compare them with his 20.
