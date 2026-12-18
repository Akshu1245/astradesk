# ---- Install. Pinned minimums; Kaggle's image already has torch with CUDA. ----
import subprocess, sys
def pip(*pkgs):
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "-U", *pkgs], check=True)
pip("transformers>=4.57.0", "peft>=0.17.0", "bitsandbytes>=0.46.0", "accelerate>=1.10.0",
    "huggingface_hub>=0.35.0", "num2words", "requests")
import torch
print("torch", torch.__version__, "cuda", torch.cuda.is_available(),
      [torch.cuda.get_device_name(i) for i in range(torch.cuda.device_count())])
assert torch.cuda.is_available(), "No GPU. In Kaggle, set Accelerator to GPU T4 x2."
