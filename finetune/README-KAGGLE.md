# Freefall grounding fine-tune on Kaggle

One notebook, run end to end on Kaggle by an agent on your machine: licence check, public data, QLoRA training, testing, GGUF export, CPU benchmark, an ONNX attempt, and a results table. No personal screenshots are used anywhere.

## Part 1: you, once (about 5 minutes). The key never goes in chat.

1. Sign in at kaggle.com. Open **Settings**, then **Phone verification**, and verify your phone. Kaggle needs this before a notebook can use a GPU or the internet.
2. In **Settings**, under **API**, choose **Create New Token**. Kaggle shows the token once (or downloads `kaggle.json` if you use the legacy key).
3. On the laptop only, save it in `%USERPROFILE%\.kaggle\`:
   - new token: a file named `access_token` holding just the token, or
   - legacy key: the downloaded `kaggle.json`.
4. Lock the folder to your own Windows user, in PowerShell:
   ```
   icacls "$env:USERPROFILE\.kaggle" /inheritance:r /grant:r "$($env:USERNAME):(OI)(CI)F"
   ```
5. Never paste the token into a chat, a prompt, this repo or any other repo.
6. When the work is done: **Settings**, **API**, **Expire** the token.

## Part 2: Runner commands (PowerShell)

Unzip `freefall-finetune.zip` into `<repo>\finetune`.

```
python -m pip install --user kaggle
kaggle --version
```
In both `<repo>\finetune\kernel\kernel-metadata.json` and `<repo>\finetune\kernel-full\kernel-metadata.json`, replace `KAGGLE_USERNAME` with your Kaggle username.

**Smoke run first** (checks every stage on tiny data; about 1.5 to 2.5 hours):
```
kaggle kernels push -p <repo>\finetune\kernel
kaggle kernels status KAGGLE_USERNAME/freefall-grounding
kaggle kernels output KAGGLE_USERNAME/freefall-grounding -p <repo>\kaggle-smoke
```
Pass if `<repo>\kaggle-smoke\out\results.md` has a row for each model with numbers in every column, and `log.txt` has no line containing `FAILED`. Report both files back as they are. Smoke accuracy numbers mean nothing; they only prove the pipeline runs.

**Full run** (pushes a new version of the same notebook):
```
kaggle kernels push -p <repo>\finetune\kernel-full
kaggle kernels status KAGGLE_USERNAME/freefall-grounding
kaggle kernels output KAGGLE_USERNAME/freefall-grounding -p <repo>\kaggle-full
```

**If the log ends with "run paused for the time budget"** (expected once in the full run):
```
copy <repo>\finetune\state-dataset-metadata.json <repo>\kaggle-full\ffg_state\dataset-metadata.json
(edit KAGGLE_USERNAME in that copy)
kaggle datasets create -p <repo>\kaggle-full\ffg_state --dir-mode zip
```
The dataset is private by default; keep it private. Then add `"KAGGLE_USERNAME/freefall-grounding-state"` to `dataset_sources` in `kernel-full\kernel-metadata.json` and push again. Finished stages are skipped and training continues from its checkpoint. For later pauses use `kaggle datasets version -p <repo>\kaggle-full\ffg_state -m resume --dir-mode zip` and push again.

If `status` shows no GPU or a P100, push again with `--accelerator NvidiaTeslaT4`.

## What comes back

- `out/results.md`: accuracy before and after training on ScreenSpot-Pro Windows and held-out OS-Atlas screens, T4 speed, GGUF Q4_K_M and Q8_0 accuracy and CPU speed, file sizes, a pass/fail gate per model, licences and the ONNX outcome.
- `out/<model>/`: `<model>-Q4_K_M.gguf`, `<model>-Q8_0.gguf`, `mmproj-<model>-f16.gguf`. These are what the laptop runs.
- `ffg_state/adapter_<model>/`: the LoRA adapter, and the per-example test answers.

Gate: a tuned model passes if it gains at least 5 points on held-out OS-Atlas screens and loses no more than 1 point on ScreenSpot-Pro.

## Honest limits

- Training makes a model more accurate, not faster. Speed comes from model size and quantisation, so the table reports both per model and per quant level.
- Kaggle CPU timings are not laptop timings. The laptop benchmark command is at the end of `results.md`.
- GGUF: llama.cpp's converter lists all three model types today (checked Dec 16). A conversion of a fine-tuned merge can still fail; the notebook records the error and moves on.
- ONNX: attempted with Hugging Face optimum in a separate environment. It may not support these vision-language models; the notebook records what happened.
- Kaggle runs on fp16 (T4 has no bf16). If a model's loss turns to NaN, the log shows it.
- OS-Atlas says Apache-2.0 on its card, but it is a collected dataset; check its paper before any commercial release.
- Estimated full run: about 4 to 5.5 hours for each 2B model and about 2 hours for SmolVLM2, so 10 to 13 hours over one or two sessions. That is roughly 12 of Kaggle's weekly GPU hours. These are estimates until the smoke run reports real seconds per step.

## Files

- `kernel/` and `kernel-full/`: the notebook and its Kaggle settings (smoke and full).
- `src/`: the notebook's cells as plain files. `python3 -I build_notebook.py` rebuilds both notebooks.
- `tests/test_helpers.py`: offline tests of the helpers, including reading single files out of a split zip by range requests.
