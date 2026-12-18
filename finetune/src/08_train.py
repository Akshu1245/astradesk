# ---- QLoRA fine-tune, resumable ----
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from transformers import Trainer, TrainingArguments, TrainerCallback

# Language-model layers only; vision tower ("visual" / "vision_model") stays frozen.
TARGET = r"^(?!.*(visual|vision_model)).*\.(q_proj|k_proj|v_proj|o_proj|gate_proj|up_proj|down_proj)$"

END_TOKEN = {"qwen": "<|im_end|>\n", "smolvlm": "<end_of_utterance>\n"}

class Rows(torch.utils.data.Dataset):
    def __init__(self, rows): self.rows = rows
    def __len__(self): return len(self.rows)
    def __getitem__(self, i): return self.rows[i]

def make_collate(m, proc):
    tok = proc.tokenizer
    def collate(batch):
        r = batch[0]
        img = Image.open(r["path"]).convert("RGB")
        answer = answer_text(r["bbox"])
        prompt = proc.apply_chat_template(messages(r["instruction"]), add_generation_prompt=True, tokenize=False)
        full = proc.apply_chat_template(messages(r["instruction"], answer), tokenize=False)
        if not full.startswith(prompt):   # some templates rewrite past turns; build it by hand
            full = prompt + answer + END_TOKEN[m["family"]]
        n_answer = len(tok(full, add_special_tokens=False).input_ids) - len(tok(prompt, add_special_tokens=False).input_ids)
        enc = proc(text=[full], images=images_arg(m, img), return_tensors="pt")
        labels = enc["input_ids"].clone()
        labels[:, : labels.shape[1] - n_answer] = -100
        enc["labels"] = labels
        return enc
    return collate

class StopOnBudget(TrainerCallback):
    def on_step_end(self, args, state, control, **kw):
        if not BUDGET.ok(75 * 60):        # keep 75 min for testing and export in this session
            log("time budget reached during training; saving checkpoint, re-run to resume")
            control.should_save = True; control.should_training_stop = True

def train_stage(m):
    ckpt = f"{STATE_DIR}/ckpt_{m['key']}"
    adapter = f"{STATE_DIR}/adapter_{m['key']}"
    model, proc = load(m, four_bit=True)
    model = prepare_model_for_kbit_training(model, use_gradient_checkpointing=True)
    model = get_peft_model(model, LoraConfig(r=LORA["r"], lora_alpha=LORA["alpha"], lora_dropout=LORA["dropout"],
                                             target_modules=TARGET, task_type="CAUSAL_LM"))
    model.print_trainable_parameters()
    args = TrainingArguments(output_dir=ckpt, per_device_train_batch_size=1, gradient_accumulation_steps=GRAD_ACC,
                             learning_rate=LR, max_steps=SIZES["max_steps"], warmup_ratio=0.03, lr_scheduler_type="cosine",
                             logging_steps=5, save_steps=SIZES["save_steps"], save_total_limit=1, fp16=True,
                             gradient_checkpointing=True, gradient_checkpointing_kwargs={"use_reentrant": False},
                             optim="paged_adamw_8bit", remove_unused_columns=False, dataloader_num_workers=2,
                             report_to="none", seed=SEED, max_grad_norm=1.0)
    trainer = Trainer(model=model, args=args, train_dataset=Rows(TRAIN), data_collator=make_collate(m, proc),
                      callbacks=[StopOnBudget()])
    prev = sorted(int(c.rsplit("-", 1)[1]) for c in glob.glob(f"{ckpt}/checkpoint-*"))
    resume, start_step = bool(prev), (prev[-1] if prev else 0)
    t = time.time()
    out = trainer.train(resume_from_checkpoint=True if resume else None)
    step = trainer.state.global_step
    losses = [h["loss"] for h in trainer.state.log_history if "loss" in h]
    model.save_pretrained(adapter)
    info = {"steps": step, "of": SIZES["max_steps"], "sec": round(time.time() - t), "resumed": resume,
            "first_loss": losses[0] if losses else None, "last_loss": losses[-1] if losses else None,
            "sec_per_step": round((time.time() - t) / max(1, step - start_step), 2)}
    log(f"{m['key']} train: {info}")
    del trainer, model; free()
    if step >= SIZES["max_steps"]:
        shutil.rmtree(ckpt, ignore_errors=True)   # adapter kept; checkpoint no longer needed
        return info
    return None   # not finished; next session resumes
