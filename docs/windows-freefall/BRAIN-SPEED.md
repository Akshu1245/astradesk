# Does the Python brain need a Rust rewrite? (Dec 16)

Freefall's own scripts/bench_speed.py, 10 runs per scenario, Freefall 736c837,
Python 3.13, 4-core Linux sandbox. Fake models, no network.

ms from the end of speech, p50:

| scenario | endpoint | action/answer, all model delays 0 | action/answer, default delays* |
|---|---:|---:|---:|
| search | 521 | 544 | 2082 |
| answer | 521 | 574 | 2163 |
| scroll | 541 | 543 | 850 |
| find   | 501 | 503 | 850 |
| click  | 501 | 524 | 2500 |

*defaults: speech-to-text 300 ms, model first token 1200 ms, decision 400 ms.

- The brain's own Python work after the endpoint: 2 to 53 ms.
- The ~500 ms endpoint is the VAD's deliberate 500 ms silence hangover
  (audio/vad.py; shorter was measured and cut off words). Push-to-talk skips it.
- The rest is model time.

Verdict: a Rust rewrite of the brain would save at most ~50 ms of ~2 s.
Not worth it. Bigger levers: push-to-talk, faster/local speech-to-text,
a faster planner model.
