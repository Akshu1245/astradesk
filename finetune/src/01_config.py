# ---- Settings. The only cell you normally edit. ----
import os
os.environ["CUDA_VISIBLE_DEVICES"] = "0"   # one T4: Trainer must not wrap a 4-bit model in DataParallel
RUN_MODE = "smoke"          # "smoke" first, then "full"
TIME_BUDGET_HOURS = 11.0     # Kaggle stops a session at 12 h; we stop and save at 11

# Shortlisted models, hard-coded. Order = priority. Licence is what we expect on the Hub.
MODELS = [
    {"key": "qwen3vl_2b", "repo": "Qwen/Qwen3-VL-2B-Instruct",                  "licence": "apache-2.0", "family": "qwen"},
    {"key": "uitars_2b",  "repo": "ByteDance-Seed/UI-TARS-2B-SFT",              "licence": "apache-2.0", "family": "qwen"},
    {"key": "smolvlm2_500m", "repo": "HuggingFaceTB/SmolVLM2-500M-Video-Instruct", "licence": "apache-2.0", "family": "smolvlm"},
]
# Left out on purpose: LFM2.5-VL-450M (LFM Open License, revenue cap), ShowUI-desktop (no licence),
# UI-TARS-1.5-7B (does not fit the 4 GB laptop GPU with vision).

DATASETS = {
    "osatlas": {"repo": "OS-Copilot/OS-Atlas-data", "licence": "apache-2.0",
                "note": "Card says Apache-2.0. OS-Atlas built the desktop set by crawling apps itself; "
                        "check the paper before any commercial release."},
    "sspro":   {"repo": "likaixin/ScreenSpot-Pro", "licence": "mit", "note": "Test only, never trained on."},
}

SIZES = {
    "smoke": dict(train_images=120, max_per_image=4, eval_atlas=40, eval_sspro=40, max_steps=30,  save_steps=10,  bench_n=8),
    "full":  dict(train_images=2500, max_per_image=4, eval_atlas=300, eval_sspro=400, max_steps=1000, save_steps=100, bench_n=60),
}[RUN_MODE]

LORA = dict(r=16, alpha=32, dropout=0.05)
LR, GRAD_ACC, LONGEST_SIDE, SEED = 1e-4, 8, 1280, 1234
GATE = dict(min_gain_atlas=0.05, max_drop_sspro=0.01)   # tuned must gain 5 points and not lose more than 1

WORK = "/kaggle/working"
TMP = "/tmp/ffg"
LLAMA_CPP_REPO = "https://github.com/ggml-org/llama.cpp"
