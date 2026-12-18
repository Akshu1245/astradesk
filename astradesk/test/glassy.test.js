// GlassyUI round: one glass system (glassy.css, vendored from
// GlassyUI) across the bar, the settings panel, the overlay and the
// dashboard — with the contrast re-measured, because a tint is only
// as readable as its composite over the brightest and the darkest
// thing that can sit behind it. Every ratio below is computed from
// the exact tints in glassy.css / style.css, composited over pure
// white and pure black backdrops. See REBUILD.md for the table.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const glassy = read("app/glassy.css");
const css = read("app/style.css");
const barHtml = read("app/bar.html");
const barJs = read("app/bar.js");
const setupJs = read("app/setup.js");
const overlayHtml = read("app/overlay.html");
const overlayJs = read("app/overlay.js");
const labelCss = read("app/label.css");

// WCAG relative luminance + contrast, same math as the pre-round
// Python measurement.
const lin = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (fg, bg) => {
  const hi = Math.max(lum(fg), lum(bg));
  const lo = Math.min(lum(fg), lum(bg));
  return (hi + 0.05) / (lo + 0.05);
};
// Foreground tint at alpha over a backdrop colour.
const over = (fg, a, bg) => fg.map((c, i) => c * a + bg[i] * (1 - a));
const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];
const check = (name, fg, bg, min = 4.5) => {
  const ratio = contrast(fg, bg);
  assert.ok(ratio >= min, `${name}: ${ratio.toFixed(2)}:1, below AA ${min}:1`);
  return ratio;
};

test("glassy.css is the vendored GlassyUI material, not a restyle", () => {
  assert.match(glassy, /glassyui\.com\/docs/);
  assert.match(glassy, /MIT License/);
  assert.match(glassy, /\.lg-glass-surface \{/);
  assert.match(glassy, /\[data-lg-theme="light"\]/);
  assert.match(glassy, /\[data-lg-theme="dark"\]/);
  // The frost lives on ::before, the specular ring on ::after.
  assert.match(glassy, /\.lg-glass-surface::before \{/);
  assert.match(glassy, /backdrop-filter: blur\(var\(--lg-surface-blur\)\)/);
  assert.match(glassy, /\.lg-glass-surface::after \{/);
  assert.match(glassy, /mask-composite: exclude/);
  // Content sits above the frost, so the LED face is never blurred.
  assert.match(glassy, /\.lg-glass-surface::before \{[^}]*z-index: -1;/s);
  assert.match(glassy, /raw text nodes, which no child selector can\s+lift/);
  // Every surface in the round has a preset.
  for (const preset of [
    "subtle",
    "pill",
    "panel",
    "control",
    "teach",
    "cursor",
  ]) {
    assert.match(glassy, new RegExp(`data-lg-preset="${preset}"`));
  }
  // Reduced transparency and forced colours fall back to opaque.
  assert.match(glassy, /\[data-lg-reduce-transparency="1"\]/);
  assert.match(glassy, /@media \(forced-colors: active\)/);
  assert.match(glassy, /@media \(prefers-reduced-motion: reduce\)/);
});

test("glassy.css keeps the one-accent rule and no coloured gradients", () => {
  // GlassyUI's own blue is replaced: #2456c8 light, #8fb4ff dark.
  assert.match(glassy, /--lg-accent: #2456c8/);
  assert.match(glassy, /--lg-accent: #8fb4ff/);
  assert.doesNotMatch(glassy, /0067d9/);
  // The sheen, highlight and ring are white-only. A hex inside any
  // background gradient would be a coloured gradient. (The mask
  // gradients use #000 as a mask, not a colour — stripped first.)
  const noMask = glassy
    .replace(/-webkit-mask:[^;]*;/g, "")
    .replace(/^\s*mask:[^;]*;/gm, "");
  for (const m of noMask.matchAll(/gradient\([^;]*\)/g)) {
    assert.doesNotMatch(m[0], /#[0-9a-f]{3,8}/i);
  }
  assert.doesNotMatch(glassy, /purple|cyan/i);
});

test("bar and overlay load the glass stylesheet", () => {
  assert.match(barHtml, /<link rel="stylesheet" href="glassy\.css" \/>/);
  assert.match(overlayHtml, /<link rel="stylesheet" href="glassy\.css" \/>/);
  // Glass loads before the app stylesheet, so app rules win ties.
  assert.ok(
    barHtml.indexOf("glassy.css") < barHtml.indexOf("style.css"),
    "glassy.css must load before style.css",
  );
  assert.ok(
    overlayHtml.indexOf("glassy.css") < overlayHtml.indexOf("label.css"),
    "glassy.css must load before label.css",
  );
});

test("head, pill, stop and gear are glass surfaces", () => {
  assert.match(barHtml, /id="orb"[^>]*lg-glass-surface/);
  assert.match(barHtml, /id="orb"[^>]*data-lg-preset="subtle"/);
  assert.match(barHtml, /id="taskPill"[^>]*lg-glass-surface/);
  assert.match(barHtml, /id="taskPill"[^>]*data-lg-preset="pill"/);
  assert.match(barHtml, /id="pillStop"[^>]*lg-glass-surface/);
  assert.match(barHtml, /id="pillStop"[^>]*data-lg-preset="control"/);
  assert.match(barHtml, /id="pillGear"[^>]*lg-glass-surface/);
  assert.match(barHtml, /id="pillGear"[^>]*data-lg-preset="subtle"/);
  // The head mount must not clip the hop/glow canvas, and the glass
  // host never forces overflow: hidden (upstream does; we do not).
  assert.match(css, /#orb \{[^}]*overflow: visible;/s);
  assert.doesNotMatch(glassy, /\.lg-glass-surface \{[^}]*overflow:/s);
});

test("theme hook mirrors the OS scheme onto <html>", () => {
  for (const js of [barJs, overlayJs]) {
    assert.match(js, /function syncGlassTheme\(\)/);
    assert.match(js, /matchMedia\("\(prefers-color-scheme: dark\)"\)/);
    assert.match(js, /dataset\.lgTheme\s*=\s*.+?\?\s*"dark"\s*:\s*"light"/s);
    assert.match(js, /dataset\.lgReduceTransparency/);
  }
});

test("settings panel is glass, and the bar has no shell", () => {
  // setup.js adds the glass class + panel preset on open, removes
  // both on close.
  assert.match(setupJs, /classList\.add\("lg-glass-surface"\)/);
  assert.match(setupJs, /mainEl\.dataset\.lgPreset = "panel"/);
  assert.match(setupJs, /classList\.remove\("lg-glass-surface"\)/);
  assert.match(setupJs, /delete mainEl\.dataset\.lgPreset/);
  // The host stays transparent under the frost in both modes.
  assert.match(css, /main \{[^}]*background: transparent;/);
  assert.match(css, /body\.settings-open main \{[^}]*background: transparent;/);
  assert.doesNotMatch(
    css,
    /body\.settings-open main \{[^}]*background: var\(--surface\);/,
  );
  // Inner settings controls are translucent tints on the frost, not
  // solid slabs and not a second blur layer.
  assert.match(css, /--surface: light-dark\(#f7f8fa8c, #1419268c\);/);
  assert.match(css, /--surface-2: light-dark\(#e9edf38c, #1d25368c\);/);
  assert.doesNotMatch(css, /#settingsBody \{[^}]*backdrop-filter/);
});

test("overlay chips are glass; pin label and ring stay solid", () => {
  assert.match(overlayJs, /teach-text lg-glass-surface/);
  assert.match(overlayJs, /lgPreset = "teach"/);
  assert.match(overlayJs, /cursor-label lg-glass-surface/);
  assert.match(overlayJs, /lgPreset = "cursor"/);
  assert.match(overlayJs, /robot-head-mark lg-glass-surface/);
  // The teach chip and cursor label own no solid fill any more.
  assert.doesNotMatch(
    labelCss,
    /\.annotate \.teach-text \{[^}]*background: #0f2a5c;/s,
  );
  assert.doesNotMatch(
    labelCss,
    /#agentCursor \.cursor-label \{[^}]*background: #2456c8;/s,
  );
  // The pin label and the ring stay solid on purpose: blue on glass
  // measured 3.25:1 over a dark desktop (see the contrast test).
  assert.match(
    labelCss,
    /\.label span,\s*\.box span,\s*\.line span \{[^}]*background: #2456c8;/s,
  );
  assert.match(labelCss, /\.annotate \.ring \{[^}]*background: #fff;/s);
});

test("contrast: pill ink on glass, white and black behind", () => {
  const ink = [22, 32, 46];
  const pillWhite = over([191, 233, 245], 0.72, WHITE);
  const pillBlack = over([191, 233, 245], 0.72, BLACK);
  const w = check("pill ink over white", ink, pillWhite);
  const b = check("pill ink over black", ink, pillBlack);
  assert.ok(
    Math.abs(w - 13.6) < 0.2,
    `pill/white ${w.toFixed(2)}:1, expected 13.6:1`,
  );
  assert.ok(
    Math.abs(b - 6.5) < 0.2,
    `pill/black ${b.toFixed(2)}:1, expected 6.5:1`,
  );
});

test("contrast: settings panel ink and muted, both themes", () => {
  const light = {
    ink: [22, 32, 46],
    muted: [71, 88, 108],
    tint: [247, 248, 250],
  };
  const dark = {
    ink: [233, 237, 245],
    muted: [192, 204, 221],
    tint: [20, 25, 38],
  };
  for (const [name, t] of [
    ["light", light],
    ["dark", dark],
  ]) {
    for (const [bgName, bg] of [
      ["white", WHITE],
      ["black", BLACK],
    ]) {
      const comp = over(t.tint, 0.86, bg);
      check(`panel ${name} ink over ${bgName}`, t.ink, comp);
      // Worst case is light muted over a black desktop: 4.98:1 at
      // alpha 0.86. The 0.82 in the brief measured 4.51:1 — too tight.
      check(`panel ${name} muted over ${bgName}`, t.muted, comp);
    }
  }
});

test("contrast: inputs on the panel, double composite", () => {
  // Input tint (0.55) over the panel tint (0.86) over the desktop.
  const light = {
    ink: [22, 32, 46],
    muted: [71, 88, 108],
    tint: [247, 248, 250],
  };
  const dark = {
    ink: [233, 237, 245],
    muted: [192, 204, 221],
    tint: [20, 25, 38],
  };
  for (const [name, t] of [
    ["light", light],
    ["dark", dark],
  ]) {
    for (const [bgName, bg] of [
      ["white", WHITE],
      ["black", BLACK],
    ]) {
      const panel = over(t.tint, 0.86, bg);
      const input = over(t.tint, 0.55, panel);
      check(`input ${name} ink over ${bgName}`, t.ink, input);
      check(`input ${name} muted over ${bgName}`, t.muted, input);
    }
  }
});

test("contrast: teach chip, cursor label and stop dot", () => {
  const white = [255, 255, 255];
  for (const bg of [WHITE, BLACK]) {
    check("teach white over backdrop", white, over([15, 42, 92], 0.82, bg));
    check(
      "cursor-label white over backdrop",
      white,
      over([36, 86, 200], 0.88, bg),
    );
    check(
      "stop white square over backdrop",
      white,
      over([17, 17, 17], 0.72, bg),
    );
  }
  // The cursor label at 0.82 fails AA over white (4.42:1) — that is
  // why the preset uses 0.88.
  assert.ok(contrast(white, over([36, 86, 200], 0.82, WHITE)) < 4.5);
  // The annotate ring would fail as glass (3.25:1 over black) — that
  // is why it stays solid white.
  assert.ok(contrast([36, 86, 200], over([255, 255, 255], 0.72, BLACK)) < 4.5);
});
