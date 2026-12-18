# ---- Report: accuracy and speed side by side, plus the laptop benchmark command ----
def g(d, *path):
    for p in path:
        if not isinstance(d, dict) or p not in d: return None
        d = d[p]
    return d

def pct(v):
    return "" if v is None else f"{100*v:.1f}%"

def sec(v):
    return "" if v is None else f"{v} s"

def pair(q):
    return "" if not q else f"{pct(q.get('acc'))} / {sec(q.get('p50_s'))}"

lines = ["# Freefall grounding results", "",
         f"Mode: {RUN_MODE}. Sessions so far: {STATE['sessions']}. llama.cpp: {STATE.get('llama_cpp_commit','not built')[:10]}.",
         f"Data: {STATE.get('data')}", "",
         "Accuracy = the click point lands inside the target box. Speed on Kaggle is not laptop speed.", "",
         "| Model | SS-Pro Win base | SS-Pro Win tuned | OS-Atlas held-out base | OS-Atlas tuned | HF fp16 T4 p50 | GGUF Q4 CPU acc / p50 | GGUF Q8 CPU acc / p50 | Q4 + mmproj MB | Gate |",
         "|---|---|---|---|---|---|---|---|---|---|"]
summary = {}
for m in ACTIVE_MODELS:
    s = mstate(m["key"])["stages"]
    bs, ts = g(s, "baseline_test", "sspro", "acc"), g(s, "tuned_test", "sspro", "acc")
    ba, ta = g(s, "baseline_test", "atlas", "acc"), g(s, "tuned_test", "atlas", "acc")
    gate = None
    if None not in (bs, ts, ba, ta):
        gate = (ta - ba) >= GATE["min_gain_atlas"] and (bs - ts) <= GATE["max_drop_sspro"]
    q4, q8 = g(s, "bench", "Q4_K_M"), g(s, "bench", "Q8_0")
    mb = g(s, "export", "mb") or {}
    size = (mb.get("Q4_K_M", 0) + mb.get("mmproj", 0)) or None
    lines.append(f"| {m['key']} | {pct(bs)} | {pct(ts)} | {pct(ba)} | {pct(ta)} | {sec(g(s,'tuned_test','atlas','p50_s'))} | "
                 f"{pair(q4)} | {pair(q8)} | {size or ''} | "
                 f"{'' if gate is None else ('PASS' if gate else 'fail')} |")
    summary[m["key"]] = {"stages_done": list(s), "gate": gate, "errors": mstate(m["key"]).get("errors", {})}
lines += ["", "## Licences", *[f"- {'PASS' if x['ok'] else 'SKIP'} {x['repo']}: {x['why']}" for x in STATE.get("licences", [])],
          f"- Note on OS-Atlas: {DATASETS['osatlas']['note']}", "",
          "## ONNX", *[f"- {m['key']}: {g(mstate(m['key'])['stages'], 'onnx') or 'not attempted'}" for m in ACTIVE_MODELS], "",
          "## Laptop benchmark (RTX 3050 4 GB), run in C:\\ff with llama.cpp's Windows CUDA release",
          "```", "llama-mtmd-cli -m <model>-Q4_K_M.gguf --mmproj mmproj-<model>-f16.gguf --image test.png "
          "-p \"<prompt from this notebook>\" -n 24 --temp 0 -ngl 99", "```",
          "Time ten runs and take the middle value. -ngl 99 puts the model on the GPU; drop it to time CPU only."]
open(f"{OUT}/results.md", "w").write("\n".join(lines))
json.dump({"state": STATE, "summary": summary}, open(f"{OUT}/results.json", "w"), indent=1)
shutil.copy(f"{STATE_DIR}/log.txt", f"{OUT}/log.txt")
print("\n".join(lines))
