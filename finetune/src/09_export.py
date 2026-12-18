# ---- Merge and export to GGUF (Q4_K_M and Q8_0 + vision projector) ----
LLAMA = f"{TMP}/llama.cpp"
def sh(cmd, timeout=3600, env=None):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=timeout, env=env)
    if r.returncode != 0:
        raise RuntimeError(f"failed: {cmd}\n{r.stdout[-1500:]}\n{r.stderr[-3000:]}")
    return r.stdout

def build_llama():
    if os.path.exists(f"{LLAMA}/build/bin/llama-mtmd-cli"):
        return
    sh(f"git clone --depth 1 {LLAMA_CPP_REPO} {LLAMA}", 900)
    sh(f"cmake -S {LLAMA} -B {LLAMA}/build -DGGML_CUDA=OFF -DLLAMA_CURL=OFF -DCMAKE_BUILD_TYPE=Release", 900)
    sh(f"cmake --build {LLAMA}/build -j {os.cpu_count()} --target llama-mtmd-cli llama-quantize", 3600)
    STATE["llama_cpp_commit"] = sh(f"git -C {LLAMA} rev-parse HEAD").strip(); save_state()
    log("llama.cpp built at", STATE["llama_cpp_commit"][:10])

def merge(m):
    from peft import PeftModel
    merged = f"{TMP}/merged_{m['key']}"
    if os.path.exists(f"{merged}/config.json"):
        return merged
    proc = AutoProcessor.from_pretrained(m["repo"], revision=m["rev"])
    base = AutoModelForImageTextToText.from_pretrained(m["repo"], revision=m["rev"], dtype=torch.float16, device_map={"": 0})
    model = PeftModel.from_pretrained(base, f"{STATE_DIR}/adapter_{m['key']}").merge_and_unload()
    model.save_pretrained(merged, safe_serialization=True); proc.save_pretrained(merged)
    del model, base; free()
    return merged

def export_stage(m):
    merged = merge(m)
    dst = f"{OUT}/{m['key']}"; os.makedirs(dst, exist_ok=True)
    build_llama()
    env = {**os.environ, "PYTHONPATH": f"{LLAMA}/gguf-py"}
    f16 = f"{TMP}/{m['key']}-f16.gguf"
    files, errors = {}, {}
    try:
        sh(f"python {LLAMA}/convert_hf_to_gguf.py {merged} --outtype f16 --outfile {f16}", 3600, env)
        for q in ["Q4_K_M", "Q8_0"]:
            out = f"{dst}/{m['key']}-{q}.gguf"
            sh(f"{LLAMA}/build/bin/llama-quantize {f16} {out} {q}", 3600)
            files[q] = out
        mm = f"{dst}/mmproj-{m['key']}-f16.gguf"
        sh(f"python {LLAMA}/convert_hf_to_gguf.py {merged} --mmproj --outtype f16 --outfile {mm}", 3600, env)
        files["mmproj"] = mm
    except Exception as e:
        errors["gguf"] = str(e)[-2000:]
        log(f"{m['key']} GGUF export failed: {str(e)[:400]}")
    if os.path.exists(f16): os.remove(f16)
    sizes = {k: round(os.path.getsize(v) / 1e6) for k, v in files.items()}
    log(f"{m['key']} export: {sizes or 'nothing'}")
    return {"files": files, "mb": sizes, "errors": errors}

ONNX_VENV = f"{TMP}/onnxenv"
def onnx_stage(m):
    """Honest attempt. optimum's ONNX exporter may not support these vision-language models;
    whatever happens is recorded. Runs in its own venv so the main environment is untouched."""
    try:
        merged = merge(m)
        if not os.path.exists(f"{ONNX_VENV}/bin/python"):
            sh(f"{sys.executable} -m venv --system-site-packages {ONNX_VENV}", 600)
            sh(f"{ONNX_VENV}/bin/pip install -q optimum-onnx onnx onnxruntime", 1800)
        out = f"{TMP}/onnx_{m['key']}"
        sh(f"{ONNX_VENV}/bin/optimum-cli export onnx --model {merged} --task image-text-to-text {out}", 1800)
        mb = round(sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(out) for f in fs) / 1e6)
        if m["family"] == "smolvlm" and mb < 4000:
            shutil.copytree(out, f"{OUT}/{m['key']}/onnx", dirs_exist_ok=True)
        log(f"{m['key']} ONNX: exported, {mb} MB")
        return {"ok": True, "mb": mb, "kept": m["family"] == "smolvlm" and mb < 4000}
    except Exception as e:
        log(f"{m['key']} ONNX: not exported ({str(e)[:300]})")
        return {"ok": False, "error": str(e)[-1500:]}
