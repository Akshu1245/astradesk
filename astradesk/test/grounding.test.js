// Real grounding: OCR matches + focused-window bounds -> one point, or
// null. Never a guess.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const {
  findLabelMatches,
  scoreCandidates,
  groundElement,
  groundFromWords,
} = require("../app/grounding");
const {
  queryAccessibilityTree,
  focusedWindowRect,
  listWindows,
} = require("../app/a11y");

// Fixture geometry (test/fixtures/label-light.json, label-dark.json).
const { width, height } = JSON.parse(
  readFileSync(path.join(__dirname, "fixtures", "label-light.json"), "utf8"),
);
assert.equal(width, 1280);
assert.equal(height, 720);

// The real tesseract-wasm word output for those two fixture images
// (captured once from app/label-worker; the tests below run on these words,
// not on the OCR engine, so they stay fast and deterministic).
const LIGHT = [
  {
    rect: { left: 82, top: 85, right: 211, bottom: 112 },
    flags: 3,
    confidence: 0.9616152048110962,
    text: "Settings",
  },
  {
    rect: { left: 82, top: 165, right: 172, bottom: 183 },
    flags: 1,
    confidence: 0.9598025679588318,
    text: "General",
  },
  {
    rect: { left: 183, top: 165, right: 325, bottom: 188 },
    flags: 0,
    confidence: 0.964041531085968,
    text: "Appearance",
  },
  {
    rect: { left: 337, top: 165, right: 483, bottom: 183 },
    flags: 2,
    confidence: 0.9414417147636414,
    text: "Notifications",
  },
  {
    rect: { left: 83, top: 245, right: 166, bottom: 268 },
    flags: 1,
    confidence: 0.9633778929710388,
    text: "Privacy",
  },
  {
    rect: { left: 178, top: 245, right: 241, bottom: 263 },
    flags: 2,
    confidence: 0.9630863666534424,
    text: "mode",
  },
  {
    rect: { left: 83, top: 325, right: 140, bottom: 348 },
    flags: 1,
    confidence: 0.7469781637191772,
    text: "Daily",
  },
  {
    rect: { left: 150, top: 330, right: 190, bottom: 348 },
    flags: 2,
    confidence: 0.9673200845718384,
    text: "cap",
  },
];
const DARK = [
  {
    rect: { left: 82, top: 85, right: 211, bottom: 112 },
    flags: 3,
    confidence: 0.6264923214912415,
    text: "Settings",
  },
  {
    rect: { left: 82, top: 165, right: 172, bottom: 183 },
    flags: 1,
    confidence: 0.959033727645874,
    text: "General",
  },
  {
    rect: { left: 183, top: 165, right: 325, bottom: 188 },
    flags: 0,
    confidence: 0.9591413736343384,
    text: "Appearance",
  },
  {
    rect: { left: 337, top: 165, right: 483, bottom: 183 },
    flags: 2,
    confidence: 0.956156313419342,
    text: "Notifications",
  },
  {
    rect: { left: 83, top: 245, right: 166, bottom: 268 },
    flags: 1,
    confidence: 0.9654446244239807,
    text: "Privacy",
  },
  {
    rect: { left: 177, top: 245, right: 241, bottom: 263 },
    flags: 2,
    confidence: 0.963361382484436,
    text: "mode",
  },
  {
    rect: { left: 83, top: 325, right: 140, bottom: 348 },
    flags: 1,
    confidence: 0.9121015667915344,
    text: "Daily",
  },
  {
    rect: { left: 150, top: 330, right: 190, bottom: 348 },
    flags: 2,
    confidence: 0.9595950245857239,
    text: "cap",
  },
];

test("findLabelMatches: light fixture, two-word label", () => {
  const matches = findLabelMatches(LIGHT, "privacy mode", width, height);
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0], {
    x: 127,
    y: 356,
    confidence: 0.9630863666534424,
  });
});

test("findLabelMatches: light fixture, three-word line", () => {
  const matches = findLabelMatches(
    LIGHT,
    "general appearance notifications",
    width,
    height,
  );
  assert.equal(matches.length, 1);
  assert.equal(matches[0].x, 221);
  assert.equal(matches[0].y, 245);
});

test("findLabelMatches: a word below the 0.78 floor kills the line", () => {
  // Light "Daily" reads 0.747; dark "Settings" reads 0.626. Both must miss.
  assert.deepEqual(findLabelMatches(LIGHT, "daily cap", width, height), []);
  assert.deepEqual(findLabelMatches(DARK, "settings", width, height), []);
  // The same label on the dark fixture, where both words clear the floor.
  const dark = findLabelMatches(DARK, "daily cap", width, height);
  assert.equal(dark.length, 1);
  assert.equal(dark[0].x, 107);
  assert.equal(dark[0].y, 467);
});

test("findLabelMatches: short, non-ASCII and absent targets never match", () => {
  assert.deepEqual(findLabelMatches(LIGHT, "x", width, height), []);
  assert.deepEqual(findLabelMatches(LIGHT, "paramètres", width, height), []);
  assert.deepEqual(findLabelMatches(LIGHT, "no such label", width, height), []);
});

test("groundFromWords: single match, no window -> 0.9 for a strong read", () => {
  const point = groundFromWords({
    words: LIGHT,
    target: "privacy mode",
    width,
    height,
    windowRect: null,
  });
  assert.deepEqual(point, {
    x: 127,
    y: 356,
    confidence: 0.9,
    source: "ocr",
    label: "privacy mode",
  });
});

test("groundFromWords: single match inside the focused window -> 0.95", () => {
  const point = groundFromWords({
    words: LIGHT,
    target: "privacy mode",
    width,
    height,
    windowRect: { x: 0, y: 0, w: 1000, h: 1000 },
  });
  assert.equal(point.confidence, 0.95);
  assert.equal(point.source, "ocr+window");
});

test("groundFromWords: single match outside the focused window -> null", () => {
  const point = groundFromWords({
    words: LIGHT,
    target: "privacy mode",
    width,
    height,
    // Window covers only the bottom half; the label is near the top.
    windowRect: { x: 0, y: 500, w: 1000, h: 500 },
  });
  assert.equal(point, null);
});

test("groundFromWords: no OCR match -> null, never a guess", () => {
  assert.equal(
    groundFromWords({
      words: DARK,
      target: "settings",
      width,
      height,
      windowRect: { x: 0, y: 0, w: 1000, h: 1000 },
    }),
    null,
  );
});

// Two identical labels on screen: the window must separate them.
function twoSettings() {
  return [
    {
      rect: { left: 82, top: 85, right: 211, bottom: 112 },
      flags: 2,
      confidence: 0.96,
      text: "Settings",
    },
    {
      rect: { left: 82, top: 485, right: 211, bottom: 512 },
      flags: 2,
      confidence: 0.96,
      text: "Settings",
    },
  ];
}

test("scoreCandidates: window disambiguates two identical labels", () => {
  const candidates = findLabelMatches(twoSettings(), "settings", width, height);
  assert.equal(candidates.length, 2);
  const top = scoreCandidates(candidates, { x: 0, y: 0, w: 1000, h: 200 });
  assert.equal(top.y, 137);
  assert.equal(top.confidence, 0.95);
  const bottom = scoreCandidates(candidates, { x: 0, y: 500, w: 1000, h: 500 });
  assert.equal(bottom.y, 692);
  assert.equal(bottom.confidence, 0.95);
});

test("scoreCandidates: ambiguous without a window, or with none inside it", () => {
  const candidates = findLabelMatches(twoSettings(), "settings", width, height);
  assert.equal(scoreCandidates(candidates, null), null);
  assert.equal(
    scoreCandidates(candidates, { x: 0, y: 250, w: 1000, h: 100 }),
    null,
  );
  assert.equal(scoreCandidates([], null), null);
});

test("groundElement: single OCR point, confidence ladder", () => {
  const weak = groundElement({
    ocrPoint: { x: 100, y: 200, confidence: 0.85 },
  });
  assert.equal(weak.confidence, 0.8);
  assert.equal(weak.source, "ocr");
  const strong = groundElement({
    ocrPoint: { x: 100, y: 200, confidence: 0.95 },
  });
  assert.equal(strong.confidence, 0.9);
  const inWindow = groundElement({
    ocrPoint: { x: 100, y: 200, confidence: 0.85 },
    windowRect: { x: 0, y: 0, w: 500, h: 500 },
  });
  assert.equal(inWindow.confidence, 0.95);
  assert.equal(inWindow.source, "ocr+window");
  assert.equal(
    groundElement({
      ocrPoint: { x: 900, y: 200, confidence: 0.95 },
      windowRect: { x: 0, y: 0, w: 500, h: 500 },
    }),
    null,
  );
  assert.equal(groundElement({}), null);
});

// ---- a11y: window geometry is real where tools exist, honest where not ----

test("a11y: accessibility tree is reported unavailable, never faked", () => {
  for (const platform of ["darwin", "win32", "linux"]) {
    const tree = queryAccessibilityTree(platform);
    assert.equal(tree.available, false, platform);
    assert.match(tree.reason, /not implemented/);
    assert.equal(tree.tree, null);
  }
});

const x11Exec = (file, args) => {
  if (file === "xdotool" && args[0] === "getactivewindow")
    return Promise.resolve(
      "WINDOW=123\nX=100\nY=50\nWIDTH=800\nHEIGHT=600\nSCREEN=0\n",
    );
  if (file === "xdotool" && args[0] === "getdisplaygeometry")
    return Promise.resolve("1280 720\n");
  throw Error("unexpected call: " + file + " " + args.join(" "));
};

test("a11y: X11 focused window rect, normalized to 0-1000", async () => {
  const out = await focusedWindowRect({
    platform: "linux",
    env: { DISPLAY: ":0" },
    exec: x11Exec,
  });
  assert.equal(out.available, true);
  assert.equal(out.source, "xdotool");
  assert.deepEqual(out.rect, { x: 78, y: 69, w: 625, h: 834 });
});

test("a11y: Hyprland focused window rect", async () => {
  const exec = (file, args) => {
    if (file === "hyprctl" && args[1] === "activewindow")
      return Promise.resolve(
        JSON.stringify({ at: [100, 50], size: [800, 600] }),
      );
    if (file === "hyprctl" && args[1] === "monitors")
      return Promise.resolve(
        JSON.stringify([{ width: 2560, height: 1440, scale: 2 }]),
      );
    throw Error("unexpected call: " + file + " " + args.join(" "));
  };
  const out = await focusedWindowRect({
    platform: "linux",
    env: { HYPRLAND_INSTANCE_SIGNATURE: "abc" },
    exec,
  });
  assert.equal(out.available, true);
  assert.equal(out.source, "hyprctl");
  assert.deepEqual(out.rect, { x: 78, y: 69, w: 625, h: 834 });
});

test("a11y: missing tool and wrong platform report the gap, never throw", async () => {
  const enoent = Object.assign(Error("spawn xdotool ENOENT"), {
    code: "ENOENT",
  });
  const missing = await focusedWindowRect({
    platform: "linux",
    env: { DISPLAY: ":0" },
    exec: () => Promise.reject(enoent),
  });
  assert.equal(missing.available, false);
  assert.match(missing.reason, /xdotool is not installed/);
  const mac = await focusedWindowRect({ platform: "darwin", exec: x11Exec });
  assert.equal(mac.available, false);
  assert.match(mac.reason, /not implemented/);
  const wayland = await focusedWindowRect({
    platform: "linux",
    env: { WAYLAND_DISPLAY: "wayland-1" },
    exec: x11Exec,
  });
  assert.equal(wayland.available, false);
  assert.match(wayland.reason, /Hyprland or an X11 session/);
});

test("a11y: wmctrl window list, normalized to 0-1000", async () => {
  const exec = (file, args) => {
    if (file === "xdotool") return Promise.resolve("1280 720\n");
    if (file === "wmctrl")
      return Promise.resolve(
        // Real -lG lines: id, desktop, x, y, width, height, machine,
        // title. (An earlier fake had a PID column, as if from -lpG,
        // which hid that the old regex never matched real output.)
        "0x03c00007  0 100 50 800 600 myhost Settings\n" +
          "0x03c00008  0 0 0 1280 720 myhost Desktop\n",
      );
    throw Error("unexpected call: " + file);
  };
  const out = await listWindows({
    platform: "linux",
    env: { DISPLAY: ":0" },
    exec,
  });
  assert.equal(out.available, true);
  assert.equal(out.windows.length, 2);
  assert.deepEqual(out.windows[0], {
    id: "0x03c00007",
    x: 78,
    y: 69,
    w: 625,
    h: 834,
    title: "Settings",
  });
  const missing = await listWindows({
    platform: "linux",
    env: { DISPLAY: ":0" },
    exec: () => Promise.reject(Object.assign(Error("x"), { code: "ENOENT" })),
  });
  assert.equal(missing.available, false);
  assert.deepEqual(missing.windows, []);
});
