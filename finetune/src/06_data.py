# ---- Data: ScreenSpot-Pro (test) and sampled OS-Atlas Windows screens (train + held-out test) ----
import io, json, os, random, zipfile, requests
from concurrent.futures import ThreadPoolExecutor
from huggingface_hub import hf_hub_download, hf_hub_url
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

def save_fitted(raw_bytes, dst):
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    im = im.resize(fit_image(*im.size, longest=LONGEST_SIDE), Image.LANCZOS)
    im.save(dst, quality=92)

# ScreenSpot-Pro, Windows apps only
ss_repo, ss_rev = DATASETS["sspro"]["repo"], DATA_REV["sspro"]
ann_files = [f for f in api.list_repo_files(ss_repo, repo_type="dataset", revision=ss_rev)
             if f.startswith("annotations/") and f.endswith("_windows.json")]
ss_all = []
for f in ann_files:
    p = hf_hub_download(ss_repo, f, repo_type="dataset", revision=ss_rev)
    ss_all += screenspot_pro_records(json.load(open(p)))
random.Random(SEED).shuffle(ss_all)
EVAL_SSPRO = ss_all[:SIZES["eval_sspro"]] if SIZES["eval_sspro"] else ss_all
os.makedirs(f"{TMP}/sspro", exist_ok=True)
def fetch_ss(r):
    dst = f"{TMP}/sspro/" + r["image"].replace("/", "__") + ".jpg"
    if not os.path.exists(dst):
        p = hf_hub_download(ss_repo, r["image"], repo_type="dataset", revision=ss_rev)
        save_fitted(open(p, "rb").read(), dst)
    r["path"] = dst
with ThreadPoolExecutor(8) as ex:
    list(ex.map(fetch_ss, EVAL_SSPRO))
log(f"ScreenSpot-Pro Windows: {len(ss_all)} available, {len(EVAL_SSPRO)} used for testing, from {len(ann_files)} apps")

# OS-Atlas desktop, Windows: annotations (267 MB json), then only the sampled screens out of the 71 GB zip
at_repo, at_rev = DATASETS["osatlas"]["repo"], DATA_REV["osatlas"]
ann = json.load(open(hf_hub_download(at_repo, "desktop_domain/windows_splited.json", repo_type="dataset", revision=at_rev)))
at_all = os_atlas_records(ann); del ann
by_img = {}
for r in at_all:
    by_img.setdefault(r["image"], []).append(r)
imgs = sorted(by_img); random.Random(SEED).shuffle(imgs)
picked = imgs[: SIZES["train_images"] + SIZES["eval_atlas"]]
TRAIN, EVAL_ATLAS = split_by_image([r for i in picked for r in by_img[i]], SIZES["eval_atlas"], SIZES["max_per_image"], SEED)
log(f"OS-Atlas Windows: {len(at_all)} elements on {len(imgs)} screens; picked {len(picked)} screens")

sess = requests.Session()
tree = {f.path: f.size for f in api.list_repo_tree(at_repo, path_in_repo="desktop_domain", repo_type="dataset", revision=at_rev)
        if getattr(f, "size", None)}
part_names = sorted(p for p in tree if p.startswith("desktop_domain/windows_image_"))
part_urls = [hf_hub_url(at_repo, f, repo_type="dataset", revision=at_rev) for f in part_names]
part_sizes = [tree[p] for p in part_names]
assert part_names, "OS-Atlas Windows image parts not found"
def get_range(url, a, b, tries=4):
    for t in range(tries):
        try:
            r = sess.get(url, headers={"Range": f"bytes={a}-{b}"}, timeout=120, allow_redirects=True)
            if r.status_code != 206:
                raise RuntimeError(f"server sent {r.status_code}, not a range; refusing to download the whole part")
            return r.content
        except Exception as e:
            if t == tries - 1: raise
            time.sleep(2 * (t + 1))
log(f"OS-Atlas parts: {len(part_names)}, {sum(part_sizes)/1e9:.1f} GB total (not downloaded)")
zf = zipfile.ZipFile(io.BufferedReader(RangeFile(part_urls, part_sizes, get_range), buffer_size=4 << 20))
by_base = {os.path.basename(i.filename): i for i in zf.infolist() if not i.is_dir()}
get_abs = abs_reader(part_urls, part_sizes, get_range)
os.makedirs(f"{TMP}/atlas", exist_ok=True)
def fetch_at(img):
    info = by_base.get(os.path.basename(img))
    if info is None: return img, None
    dst = f"{TMP}/atlas/" + os.path.basename(img) + ".jpg"
    if not os.path.exists(dst):
        save_fitted(read_member(get_abs, info), dst)
    return img, dst
with ThreadPoolExecutor(16) as ex:
    paths = dict(ex.map(fetch_at, picked))
missing = sum(1 for v in paths.values() if v is None)
for r in TRAIN + EVAL_ATLAS:
    r["path"] = paths.get(r["image"])
TRAIN = [r for r in TRAIN if r["path"]]; EVAL_ATLAS = [r for r in EVAL_ATLAS if r["path"]]
log(f"OS-Atlas: {len(TRAIN)} train elements, {len(EVAL_ATLAS)} held-out test screens, {missing} screens not in the zip")
assert len(TRAIN) > 50 and len(EVAL_ATLAS) >= 10, "Too little data came back; see the log above."
STATE["data"] = {"train": len(TRAIN), "eval_atlas": len(EVAL_ATLAS), "eval_sspro": len(EVAL_SSPRO), "atlas_missing": missing}
save_state()
