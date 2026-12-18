"""Offline tests for the notebook's pure helpers: python3 -I tests/test_helpers.py"""
import io, os, sys, tempfile, zipfile, random
HERE = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(HERE, "..", "src", "03_helpers.py")).read(), ns)

# licence check fails closed
assert ns["licence_ok"]("apache-2.0", "apache-2.0")[0]
assert not ns["licence_ok"]("lfm1.0", "apache-2.0")[0]
assert not ns["licence_ok"]("", "apache-2.0")[0]
assert not ns["licence_ok"]("mit", "apache-2.0")[0]          # changed licence
assert not ns["licence_ok"]("cc-by-nc-4.0", "")[0]            # non-commercial

# ScreenSpot-Pro record from the real first row of windows_common_windows.json
row = {"img_filename": "common_windows/screenshot_2024-11-06_19-36-34.png", "bbox": [2626, 138, 2880, 163],
       "instruction": "empty recycle bin", "id": "windows_common_windows_0", "application": "windows_common",
       "platform": "windows", "img_size": [5120, 1440], "ui_type": "text", "group": "OS"}
r = ns["screenspot_pro_records"]([row])[0]
assert r["image"] == "images/common_windows/screenshot_2024-11-06_19-36-34.png"
assert r["bbox"] == [513, 96, 562, 113], r["bbox"]
assert ns["answer_text"](r["bbox"]) == "(538,104)"

# parsing replies from each model style
pp = ns["parse_point"]
assert pp("(538,104)") == (538, 104)
assert pp("click(start_box='(538,104)')") == (538, 104)
assert pp("[538, 104]") == (538, 104)
assert pp("0.538, 0.104") == (538, 104)
assert pp("I cannot") is None
assert pp("(2000,5)") is None
assert ns["hit"]((538, 104), r["bbox"]) and not ns["hit"]((10, 10), r["bbox"])
assert ns["accuracy"]([{"point": (538, 104), "bbox": r["bbox"]}, {"point": None, "bbox": r["bbox"]}]) == 0.5

# OS-Atlas both shapes
flat = [{"img_filename": "a.png", "instruction": "Start", "bbox": [0.0, 0.95, 0.05, 1.0]},
        {"img_filename": "a.png", "instruction": "bad", "bbox": [0.5, 0.5, 0.4, 0.6]}]
nested = [{"img_filename": "b.png", "elements": [{"instruction": "Close", "bbox": [0.9, 0.0, 1.0, 0.05]}]}]
recs = ns["os_atlas_records"](flat) + ns["os_atlas_records"](nested)
assert len(recs) == 2 and recs[0]["bbox"] == [0, 950, 50, 1000] and recs[1]["image"] == "b.png"

# split keeps images apart
many = [{"image": f"i{i%50}.png", "instruction": f"x{i}", "bbox": [0, 0, 10, 10]} for i in range(500)]
tr, ev = ns["split_by_image"](many, 10, 3)
assert len(ev) == 10 and len(tr) == 40 * 3
assert not ({e["image"] for e in ev} & {t["image"] for t in tr})

assert ns["fit_image"](5120, 1440) == (1280, 360)
assert ns["percentile"]([1, 2, 3, 4], 50) == 2.5

# RangeFile reads one member out of a zip split into parts, the way OS-Atlas ships it
with tempfile.TemporaryDirectory() as d:
    zp = os.path.join(d, "w.zip")
    payload = {f"windows/img_{i}.png": os.urandom(5000 + i) for i in range(40)}
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_STORED) as z:
        for k, v in payload.items():
            z.writestr(k, v)
    blob = open(zp, "rb").read()
    cut = [0, 70000, 140000, len(blob)]
    parts = [blob[cut[i]:cut[i + 1]] for i in range(3)]
    calls = []
    def get(url, a, b):
        calls.append((url, a, b))
        return parts[int(url)][a:b + 1]
    rf = ns["RangeFile"](["0", "1", "2"], [len(p) for p in parts], get)
    z = zipfile.ZipFile(io.BufferedReader(rf, buffer_size=1 << 16))
    names = z.namelist()
    assert len(names) == 40
    for k in ["windows/img_0.png", "windows/img_20.png", "windows/img_39.png"]:
        assert z.read(k) == payload[k]
    # a member that straddles a part boundary
    for info in z.infolist():
        if info.header_offset < 70000 < info.header_offset + info.compress_size + 200:
            assert z.read(info.filename) == payload[info.filename]
    print("range requests:", len(calls))
    # thread-safe per-member reads (stored and deflated), including one across a part edge
    zp2 = os.path.join(d, "w2.zip")
    with zipfile.ZipFile(zp2, "w") as z2:
        for k, v in payload.items():
            z2.writestr(k, v, compress_type=zipfile.ZIP_DEFLATED if k.endswith("7.png") else zipfile.ZIP_STORED)
    blob2 = open(zp2, "rb").read()
    parts2 = [blob2[:61111], blob2[61111:150000], blob2[150000:]]
    g2 = lambda url, a, b: parts2[int(url)][a:b + 1]
    rf2 = ns["RangeFile"](["0", "1", "2"], [len(p) for p in parts2], g2)
    infos = zipfile.ZipFile(io.BufferedReader(rf2)).infolist()
    get_abs = ns["abs_reader"](["0", "1", "2"], [len(p) for p in parts2], g2)
    for info in infos:
        assert ns["read_member"](get_abs, info) == payload[info.filename], info.filename

print("all helper tests passed")
