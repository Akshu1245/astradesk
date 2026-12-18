# Freefall grounding: fine-tune, export and benchmark small screen models (Kaggle, 2x T4)

This notebook runs end to end with no input from you:

1. **Licence check, fail closed.** Every model and dataset is checked on the Hugging Face Hub. Anything not Apache-2.0, MIT, BSD or CC-BY, anything gated, or anything whose licence changed is skipped.
2. **Public data only.** No personal screenshots. Training uses OS-Atlas desktop (Windows), read screen by screen out of its 71 GB archive with HTTP range requests, so only the sampled screens are downloaded. Testing uses ScreenSpot-Pro (Windows apps, MIT) and held-out OS-Atlas screens never seen in training.
3. **Per model:** baseline test, QLoRA fine-tune, test again, merge, GGUF export (Q4_K_M and Q8_0 plus the vision projector), CPU benchmark of the GGUF files.
4. **ONNX attempt** at the end, in its own environment, with the result recorded honestly.
5. **Resume.** Work stops cleanly before Kaggle's 12 hour limit. Download `ffg_state`, upload it as a private dataset, attach it and run again: finished stages are skipped and training continues from its last checkpoint.

**What this cannot do.** Fine-tuning does not make a model faster. Speed comes from model size and quantisation, so speed is reported per model and per quant level. Kaggle CPU timings are not laptop timings: run the laptop benchmark command in `results.md` on the RTX 3050 laptop for real numbers.

Set `RUN_MODE = "smoke"` first (about 1 to 1.5 hours, proves every stage works), then `"full"`.
