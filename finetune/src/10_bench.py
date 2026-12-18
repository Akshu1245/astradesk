# ---- GGUF CPU benchmark: accuracy and latency of the files the laptop would run ----
def bench_stage(m, exp):
    files = exp.get("files", {})
    if "mmproj" not in files:
        return {"skipped": "no GGUF files"}
    picks = (EVAL_ATLAS[: SIZES["bench_n"] // 2] + EVAL_SSPRO[: SIZES["bench_n"] // 2])
    res = {}
    for q in ["Q4_K_M", "Q8_0"]:
        if q not in files: continue
        rows, lat = [], []
        for r in picks:
            cmd = [f"{LLAMA}/build/bin/llama-mtmd-cli", "-m", files[q], "--mmproj", files["mmproj"], "--image", r["path"],
                   "-p", PROMPT.format(instruction=r["instruction"]), "-n", "24", "--temp", "0", "-t", str(os.cpu_count())]
            t = time.time()
            try:
                p = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
                reply = p.stdout.strip().splitlines()[-1] if p.stdout.strip() else ""
            except subprocess.TimeoutExpired:
                reply = ""
            lat.append(time.time() - t)
            rows.append({"bbox": r["bbox"], "point": parse_point(reply), "reply": reply})
        res[q] = {"n": len(rows), "acc": round(accuracy(rows), 4), "p50_s": round(percentile(lat, 50), 2),
                  "p90_s": round(percentile(lat, 90), 2), "cpu_threads": os.cpu_count()}
        log(f"{m['key']} GGUF {q} on Kaggle CPU: acc {res[q]['acc']:.3f}, p50 {res[q]['p50_s']} s")
    return res
