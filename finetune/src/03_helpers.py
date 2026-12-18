# ---- Pure helpers (no GPU, no network). Unit-tested offline in tests/test_helpers.py ----
import io, json, math, os, re, random, time

ALLOWED_LICENCES = {"apache-2.0", "mit", "bsd-2-clause", "bsd-3-clause", "cc-by-4.0", "cc0-1.0"}

PROMPT = ("Find the UI element for this instruction on the screenshot. Reply with only its click "
          "point as (x,y), where x and y go from 0 to 1000 across the image width and height.\n"
          "Instruction: {instruction}")


def licence_ok(found, expected):
    """Fail closed: the hub licence must be on the allowlist AND match what we expect."""
    found = (found or "").strip().lower()
    expected = (expected or "").strip().lower()
    if not found:
        return False, "no licence on the hub card"
    if found not in ALLOWED_LICENCES:
        return False, f"licence {found} is not on the allowlist"
    if expected and found != expected:
        return False, f"licence changed: expected {expected}, hub says {found}"
    return True, f"{found} ok"


def clamp1000(v):
    return max(0, min(1000, int(round(v))))


def bbox_px_to_rel1000(bbox, img_w, img_h):
    """[l,t,r,b] in pixels -> [l,t,r,b] in 0..1000."""
    l, t, r, b = bbox
    return [clamp1000(l / img_w * 1000), clamp1000(t / img_h * 1000),
            clamp1000(r / img_w * 1000), clamp1000(b / img_h * 1000)]


def bbox_ratio_to_rel1000(bbox):
    """[l,t,r,b] as 0..1 ratios (OS-Atlas) -> 0..1000."""
    return [clamp1000(v * 1000) for v in bbox]


def centre(b):
    return [clamp1000((b[0] + b[2]) / 2), clamp1000((b[1] + b[3]) / 2)]


def answer_text(b):
    x, y = centre(b)
    return f"({x},{y})"


_NUM = re.compile(r"-?\d+(?:\.\d+)?")


def parse_point(text):
    """First two numbers in the reply -> (x, y) in 0..1000, or None.
    Accepts '(523,231)', 'click(start_box='(523,231)')', '[523, 231]', 'x=523 y=231'.
    Values in 0..1 are taken as ratios."""
    if not text:
        return None
    nums = [float(n) for n in _NUM.findall(text)]
    if len(nums) < 2:
        return None
    x, y = nums[0], nums[1]
    if 0 <= x <= 1 and 0 <= y <= 1 and ("." in text):
        x, y = x * 1000, y * 1000
    if not (0 <= x <= 1000 and 0 <= y <= 1000):
        return None
    return (x, y)


def hit(point, b):
    if point is None:
        return False
    x, y = point
    return b[0] <= x <= b[2] and b[1] <= y <= b[3]


def accuracy(rows):
    """rows: list of dicts with 'point' and 'bbox' (both 0..1000)."""
    if not rows:
        return 0.0
    return sum(hit(r["point"], r["bbox"]) for r in rows) / len(rows)


def screenspot_pro_records(ann_list):
    """ScreenSpot-Pro annotation rows -> unified records. bbox there is pixels [l,t,r,b]."""
    out = []
    for a in ann_list:
        if a.get("platform", "windows") != "windows":
            continue
        w, h = a["img_size"]
        out.append({"src": "sspro", "image": "images/" + a["img_filename"],
                    "instruction": a["instruction"],
                    "bbox": bbox_px_to_rel1000(a["bbox"], w, h),
                    "group": a.get("application", "")})
    return out


def os_atlas_records(rows):
    """OS-Atlas desktop json -> unified records. Handles a flat list
    [{img_filename, instruction, bbox}] and a nested one [{img_filename, elements:[...]}].
    bbox is 0..1 ratios [l,t,r,b]."""
    out = []
    for r in rows:
        img = r.get("img_filename") or r.get("image")
        elems = r.get("elements") or [r]
        for e in elems:
            bb = e.get("bbox")
            ins = e.get("instruction")
            if not img or not ins or not bb or len(bb) != 4:
                continue
            if max(bb) > 1.0001:  # not ratios -> skip, we can't know the image size here
                continue
            b = bbox_ratio_to_rel1000(bb)
            if b[2] <= b[0] or b[3] <= b[1]:
                continue
            out.append({"src": "osatlas", "image": img, "instruction": ins.strip(), "bbox": b})
    return out


def split_by_image(records, n_eval_images, max_per_image, seed=0):
    """Hold out whole screenshots (never the same image in train and eval).
    Caps elements per image so one busy screen does not dominate."""
    rnd = random.Random(seed)
    by_img = {}
    for r in records:
        by_img.setdefault(r["image"], []).append(r)
    imgs = sorted(by_img)
    rnd.shuffle(imgs)
    eval_imgs = set(imgs[:n_eval_images])
    train, evals = [], []
    for img in imgs:
        rows = by_img[img][:]
        rnd.shuffle(rows)
        if img in eval_imgs:
            evals.append(rows[0])  # one element per held-out screen
        else:
            train.extend(rows[:max_per_image])
    rnd.shuffle(train)
    return train, evals


def fit_image(w, h, longest=1280):
    if max(w, h) <= longest:
        return w, h
    s = longest / max(w, h)
    return max(1, int(w * s)), max(1, int(h * s))


def percentile(vals, p):
    if not vals:
        return None
    v = sorted(vals)
    k = (len(v) - 1) * p / 100
    f, c = math.floor(k), math.ceil(k)
    return v[f] if f == c else v[f] + (v[c] - v[f]) * (k - f)


class Budget:
    """Stops work before Kaggle's 12 h session limit so state can be saved."""
    def __init__(self, hours, start=None):
        self.start = start if start is not None else time.time()
        self.limit = hours * 3600

    def left(self):
        return self.limit - (time.time() - self.start)

    def ok(self, need_seconds=0):
        return self.left() > need_seconds


class RangeFile(io.RawIOBase):
    """Read-only, seekable view over several HTTP files joined end to end
    (OS-Atlas ships one 71 GB zip split into windows_image_aa..ad).
    zipfile can read its central directory and single members with HTTP
    Range requests, so we never download the 71 GB."""
    def __init__(self, urls, sizes, get):
        self.urls, self.sizes, self.get = urls, sizes, get
        self.starts = []
        s = 0
        for n in sizes:
            self.starts.append(s)
            s += n
        self.total = s
        self.pos = 0

    def readable(self):
        return True

    def seekable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, off, whence=0):
        if whence == 0:
            self.pos = off
        elif whence == 1:
            self.pos += off
        else:
            self.pos = self.total + off
        return self.pos

    def readinto(self, b):
        if self.pos >= self.total:
            return 0
        i = max(k for k, s in enumerate(self.starts) if s <= self.pos)
        local = self.pos - self.starts[i]
        n = min(len(b), self.sizes[i] - local)
        data = self.get(self.urls[i], local, local + n - 1)
        b[:len(data)] = data
        self.pos += len(data)
        return len(data)


def abs_reader(urls, sizes, get):
    """get_abs(a, b): bytes a..b (inclusive) of the joined parts, crossing part edges."""
    starts, s = [], 0
    for n in sizes:
        starts.append(s)
        s += n

    def get_abs(a, b):
        out = bytearray()
        pos = a
        while pos <= b:
            i = max(k for k, st in enumerate(starts) if st <= pos)
            local = pos - starts[i]
            end = min(b, starts[i] + sizes[i] - 1)
            out += get(urls[i], local, local + (end - pos))
            pos = end + 1
        return bytes(out)
    return get_abs


def read_member(get_abs, info):
    """Read one zip member from its ZipInfo with two range reads. Thread-safe."""
    import struct, zlib
    hdr = get_abs(info.header_offset, info.header_offset + 29)
    sig = struct.unpack("<I", hdr[:4])[0]
    if sig != 0x04034B50:
        raise ValueError("bad local header")
    n, m = struct.unpack("<HH", hdr[26:30])
    start = info.header_offset + 30 + n + m
    data = get_abs(start, start + info.compress_size - 1) if info.compress_size else b""
    if info.compress_type == 0:
        return data
    if info.compress_type == 8:
        return zlib.decompressobj(-15).decompress(data)
    raise ValueError(f"compression {info.compress_type} not supported")
