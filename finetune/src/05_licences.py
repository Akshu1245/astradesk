# ---- Licence check: fails closed ----
from huggingface_hub import HfApi
api = HfApi()

def hub_licence(info):
    cd = getattr(info, "card_data", None)
    lic = cd.get("license") if cd else None
    if not lic:
        lic = next((t.split(":", 1)[1] for t in (info.tags or []) if t.startswith("license:")), None)
    return lic[0] if isinstance(lic, list) else lic

LICENCE_REPORT = []
def check(kind, repo, expected):
    try:
        info = api.model_info(repo) if kind == "model" else api.dataset_info(repo)
    except Exception as e:
        LICENCE_REPORT.append((repo, False, f"hub error: {e}")); return None
    if getattr(info, "gated", False):
        LICENCE_REPORT.append((repo, False, "gated")); return None
    ok, why = licence_ok(hub_licence(info), expected)
    LICENCE_REPORT.append((repo, ok, why))
    return info.sha if ok else None

ACTIVE_MODELS = []
for m in MODELS:
    sha = check("model", m["repo"], m["licence"])
    if sha:
        ACTIVE_MODELS.append({**m, "rev": sha})
DATA_REV = {k: check("dataset", d["repo"], d["licence"]) for k, d in DATASETS.items()}
for repo, ok, why in LICENCE_REPORT:
    log(("PASS " if ok else "SKIP ") + repo + ": " + why)
assert all(DATA_REV.values()), "A dataset failed the licence check. Nothing will be trained."
assert ACTIVE_MODELS, "No model passed the licence check."
STATE["licences"] = [{"repo": r, "ok": ok, "why": w} for r, ok, w in LICENCE_REPORT]
STATE["revisions"] = {**{m["repo"]: m["rev"] for m in ACTIVE_MODELS}, **{DATASETS[k]["repo"]: v for k, v in DATA_REV.items()}}
save_state()
