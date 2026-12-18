# ---- Load, ask, test ----
import gc, statistics, torch
from transformers import AutoModelForImageTextToText, AutoProcessor, BitsAndBytesConfig
from PIL import Image

def free():
    gc.collect(); torch.cuda.empty_cache()

def load(m, four_bit=False, adapter=None):
    proc = AutoProcessor.from_pretrained(m["repo"], revision=m["rev"])
    kw = dict(dtype=torch.float16, device_map={"": 0}, revision=m["rev"], attn_implementation="sdpa")
    if four_bit:
        kw["quantization_config"] = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                                                       bnb_4bit_compute_dtype=torch.float16, bnb_4bit_use_double_quant=True)
    model = AutoModelForImageTextToText.from_pretrained(m["repo"], **kw)
    if adapter:
        from peft import PeftModel
        model = PeftModel.from_pretrained(model, adapter)
    model.eval()
    return model, proc

def messages(instruction, answer=None):
    msg = [{"role": "user", "content": [{"type": "image"}, {"type": "text", "text": PROMPT.format(instruction=instruction)}]}]
    if answer is not None:
        msg.append({"role": "assistant", "content": [{"type": "text", "text": answer}]})
    return msg

def images_arg(m, img):
    return [[img]] if m["family"] == "smolvlm" else [img]

def ask(model, proc, m, path, instruction):
    img = Image.open(path).convert("RGB")
    text = proc.apply_chat_template(messages(instruction), add_generation_prompt=True, tokenize=False)
    inputs = proc(text=[text], images=images_arg(m, img), return_tensors="pt").to(0)
    torch.cuda.synchronize(); t = time.time()
    with torch.inference_mode():
        out = model.generate(**inputs, max_new_tokens=24, do_sample=False)
    torch.cuda.synchronize(); dt = time.time() - t
    reply = proc.batch_decode(out[:, inputs["input_ids"].shape[1]:], skip_special_tokens=True)[0]
    return reply, dt

def evaluate(model, proc, m, records, name):
    rows = []
    for r in records:
        try:
            reply, dt = ask(model, proc, m, r["path"], r["instruction"])
        except torch.cuda.OutOfMemoryError:
            free(); reply, dt = "", None
        rows.append({"image": r["image"], "instruction": r["instruction"], "bbox": r["bbox"],
                     "reply": reply, "point": parse_point(reply), "sec": dt})
    lat = [x["sec"] for x in rows if x["sec"]]
    res = {"n": len(rows), "acc": round(accuracy(rows), 4),
           "p50_s": round(percentile(lat, 50), 3) if lat else None, "p90_s": round(percentile(lat, 90), 3) if lat else None,
           "unparsed": sum(1 for x in rows if x["point"] is None)}
    json.dump(rows, open(f"{STATE_DIR}/{m['key']}__{name}.json", "w"))
    log(f"{m['key']} {name}: acc {res['acc']:.3f} on {res['n']}, p50 {res['p50_s']} s (T4 fp16), unparsed {res['unparsed']}")
    return res

def test_stage(m, stage, adapter=None):
    model, proc = load(m, four_bit=False, adapter=adapter)
    res = {"sspro": evaluate(model, proc, m, EVAL_SSPRO, stage + "_sspro"),
           "atlas": evaluate(model, proc, m, EVAL_ATLAS, stage + "_atlas")}
    del model; free()
    return res
