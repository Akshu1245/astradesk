# ---- State, resume and time budget ----
import glob, json, os, shutil, time
BUDGET = Budget(TIME_BUDGET_HOURS)
STATE_DIR = f"{WORK}/ffg_state"
OUT = f"{WORK}/out"
os.makedirs(TMP, exist_ok=True); os.makedirs(OUT, exist_ok=True)

# Resume: copy ffg_state from an attached dataset (made from the last run's output), once.
if not os.path.exists(f"{STATE_DIR}/state.json"):
    prev = sorted(glob.glob("/kaggle/input/**/ffg_state/state.json", recursive=True))
    if prev:
        shutil.copytree(os.path.dirname(prev[-1]), STATE_DIR, dirs_exist_ok=True)
        print("resuming from", os.path.dirname(prev[-1]))
os.makedirs(STATE_DIR, exist_ok=True)
STATE = json.load(open(f"{STATE_DIR}/state.json")) if os.path.exists(f"{STATE_DIR}/state.json") else {}
if STATE.get("run_mode") not in (None, RUN_MODE):
    print(f"Previous state was {STATE['run_mode']}; starting a fresh {RUN_MODE} state.")
    shutil.rmtree(STATE_DIR); os.makedirs(STATE_DIR); STATE = {}
STATE.setdefault("run_mode", RUN_MODE); STATE.setdefault("models", {}); STATE.setdefault("sessions", 0)
STATE["sessions"] += 1

def save_state():
    tmp = f"{STATE_DIR}/state.json.tmp"
    json.dump(STATE, open(tmp, "w"), indent=1); os.replace(tmp, f"{STATE_DIR}/state.json")

def log(*a):
    line = time.strftime("%H:%M:%S ") + " ".join(str(x) for x in a)
    print(line, flush=True)
    open(f"{STATE_DIR}/log.txt", "a").write(line + "\n")

def mstate(key):
    return STATE["models"].setdefault(key, {"stages": {}})

def done(key, stage):
    return stage in mstate(key)["stages"]

def mark(key, stage, **info):
    mstate(key)["stages"][stage] = {"at": time.strftime("%Y-%m-%d %H:%M:%S"), **info}
    save_state()

save_state()
log(f"session {STATE['sessions']}, mode {RUN_MODE}, budget {TIME_BUDGET_HOURS} h")
