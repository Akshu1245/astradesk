// UI-final pass: every defect found by re-reading the screenshots,
// with a test so it cannot silently come back. See UI_AUDIT.md.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const barJs = read("app/bar.js");
const barHtml = read("app/bar.html");
const css = read("app/style.css");
const overlayJs = read("app/overlay.js");
const labelCss = read("app/label.css");

// The pill must agree with the head: a final status ("Calculator is
// not installed", a safety pause, "Done") stays on the pill while idle
// instead of resetting to "AstraDesk ready" under an error face.
test("pill keeps the last final status while idle", () => {
  assert.match(barJs, /let pillStatus = "";/);
  assert.match(barJs, /pillStatus = text;/);
  assert.match(barJs, /pillStatus = "Done";/);
  assert.match(barJs, /pillStatus = "Paused · Safety check";/);
  assert.match(barJs, /pillStatus = "Teach · Confirm to click";/);
  assert.match(barJs, /setPill\(pillStatus \|\| "AstraDesk ready"/);
  // The happy timer clears the kept status when the face goes idle.
  assert.match(
    barJs,
    /pillStatus = "";\n\s+setPill\("AstraDesk ready", "idle"\);/,
  );
});

// A safety or teach confirm waiting on the user is a pause: the head
// must show sleeping, not idle, while the bar blocks on a confirm.
test("head shows paused while a confirm button is pending", () => {
  assert.match(barJs, /!\$\("confirmSafety"\)\.hidden/);
  assert.match(barJs, /!\$\("confirmTeach"\)\.hidden/);
});

// Latency left the pill: it cluttered the one-line status and
// duplicated the dashboard, where the live numbers still live.
test("no latency text in the pill", () => {
  assert.doesNotMatch(barHtml, /pillLatency/);
  assert.doesNotMatch(css, /#pillLatency/);
  assert.doesNotMatch(barJs, /\$\("pillLatency"\)\.textContent/);
});

// The settings gear beside the pill is small and quiet now: 24px,
// transparent, muted at 45% opacity. The bar is head + pill + stop;
// the gear must not compete with the pill.
test("pill gear is a small quiet 24px glyph", () => {
  const gear = css.match(/#pillGear \{[^}]*\}/s);
  assert.ok(gear, "#pillGear rule missing");
  assert.match(gear[0], /width: 24px/);
  assert.match(gear[0], /height: 24px/);
  assert.match(gear[0], /background: transparent/);
  assert.match(gear[0], /opacity: 0\.45/);
});

// Checkboxes were native ~13px specks (Teach mode, Privacy mode).
// 20px with the accent colour, on a 36px label row.
test("checkboxes are 20px with a 36px label row", () => {
  const box = css.match(/input\[type="checkbox"\] \{[^}]*\}/s);
  assert.ok(box, "checkbox rule missing");
  assert.match(box[0], /width: 20px/);
  assert.match(box[0], /height: 20px/);
  assert.match(box[0], /accent-color: var\(--accent-solid\)/);
  assert.match(css, /label\.row \{\s*min-height: 36px;/);
});

// Mid-scroll rows were caught half-cut at the scrollport edge (the
// "Live screen stream" input, the tray paragraph). Scroll snap
// settles stops on whole rows.
test("settings body snaps to whole rows", () => {
  const body = css.match(/#settingsBody \{[^}]*\}/s);
  assert.ok(body, "#settingsBody rule missing");
  assert.match(body[0], /scroll-snap-type: y proximity/);
  assert.match(
    css,
    /#settingsBody section > \*,\s*#settingsBody > \* \{\s*scroll-snap-align: start;/,
  );
});

// The teach overlay head was 48px and read as a tilted speck under
// the ring. 64px now, in both the mount and the host box.
test("teach overlay head is 64px", () => {
  assert.match(overlayJs, /size: 64,/);
  const mark = labelCss.match(/\.annotate \.robot-head-mark \{[^}]*\}/s);
  assert.ok(mark, ".robot-head-mark rule missing");
  assert.match(mark[0], /width: 64px/);
  assert.match(mark[0], /height: 64px/);
});

// The agent cursor's white stroke was 6px plus a white halo: at 30px
// wide it blurred into a white arrow with a black core. 3px stroke,
// one subtle dark shadow, no white halo.
test("agent cursor is black-dominant with a thin white edge", () => {
  const svg = read("assets/cursor.svg");
  assert.match(svg, /stroke-width="3"/);
  const img = labelCss.match(/#agentCursor img \{[^}]*\}/s);
  assert.ok(img, "#agentCursor img rule missing");
  assert.doesNotMatch(img[0], /#ffffffcc/);
  assert.match(img[0], /drop-shadow\(0 1px 2px #00000066\)/);
});
test("agent cursor snaps to the real pointer when close", () => {
  assert.match(
    overlayJs,
    /Math\.hypot\(target\.x - cursorPos\.x, target\.y - cursorPos\.y\) < 8/,
  );
  assert.match(overlayJs, /\* 0\.6/);
});
