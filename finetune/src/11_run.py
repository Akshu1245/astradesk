# ---- Run every stage for every model, skipping what is already done ----
# Minutes of budget a stage needs before it may start.
NEED = {"baseline_test": 45, "train": 60, "tuned_test": 45, "export": 45, "bench": 30, "onnx": 25}
stopped = False
for m in ACTIVE_MODELS:
    k = m["key"]
    for stage in ["baseline_test", "train", "tuned_test", "export", "bench", "onnx"]:
        if done(k, stage):
            continue
        if not BUDGET.ok(NEED[stage] * 60):
            log(f"stopping before {k} {stage}: {BUDGET.left()/60:.0f} min left. Save ffg_state and run again to resume.")
            stopped = True; break
        log(f"== {k}: {stage}")
        try:
            if stage == "baseline_test":
                mark(k, stage, **test_stage(m, "baseline"))
            elif stage == "train":
                info = train_stage(m)
                if info is None:
                    stopped = True; break
                mark(k, stage, **info)
            elif stage == "tuned_test":
                mark(k, stage, **test_stage(m, "tuned", adapter=f"{STATE_DIR}/adapter_{k}"))
            elif stage == "export":
                exp = export_stage(m); mark(k, stage, **exp)
            elif stage == "bench":
                mark(k, stage, **bench_stage(m, mstate(k)["stages"]["export"]))
            elif stage == "onnx":
                mark(k, stage, **onnx_stage(m))
        except Exception as e:
            import traceback
            log(f"{k} {stage} FAILED: {e}\n{traceback.format_exc()[-2500:]}")
            mstate(k).setdefault("errors", {})[stage] = str(e)[-1500:]; save_state()
            break    # next model; this one's later stages depend on this one
    free()
    if stopped:
        break
log("run finished" if not stopped else "run paused for the time budget")
