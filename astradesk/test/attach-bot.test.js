// Attach-bot round (boss order, 16 Dec 2026): the robot head attaches
// to the pill the way Skydive's orb attaches to its pill — overlapping
// the pill's top edge, centred, no gap, head + pill read as one unit.
// And the pill is the ONLY conversation surface: no second box below
// it, no duplicated text. See UI_AUDIT.md.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const barHtml = read("app/bar.html");
const barJs = read("app/bar.js");
const css = read("app/style.css");

test("attach-bot: the head overlaps the pill top edge, no gap", () => {
  // No gap between head and pill: the column gap is 0 and the head
  // pulls itself 16px down over the pill's top edge.
  assert.match(css, /#orbView \{[^}]*gap: 0;/);
  assert.match(css, /#orb \{[^}]*margin-bottom: -16px;/);
  // The head sits above the pill (z-index), the pill row below it.
  assert.match(css, /#orb \{[^}]*z-index: 2;/);
  assert.match(css, /#pillRow \{[^}]*z-index: 1;/);
  // The pill's extra top padding keeps its one-line text clear of the
  // overlap: 52px tall, 10px top padding.
  assert.match(css, /#taskPill \{[^}]*min-height: 52px;/);
  assert.match(css, /#taskPill \{[^}]*padding: 10px 10px 10px 18px;/);
  // Still the robot head, not the flower orb; no pointer inside it.
  assert.match(barHtml, /id="robotHead"/);
  assert.equal(fs.existsSync(path.join(root, "assets", "orb.svg")), false);
  assert.doesNotMatch(barHtml, /id="orb".*cursor\.svg/s);
});

test("attach-bot: no second box below the pill, ever", () => {
  // The separate expanded box is deleted from HTML, JS and CSS.
  assert.doesNotMatch(barHtml, /id="pillFull"/);
  assert.doesNotMatch(barJs, /\$\("pillFull"\)/);
  assert.doesNotMatch(css, /#pillFull \{/);
  // The full text and the Confirm buttons live inside the pill.
  const pill = barHtml.slice(barHtml.indexOf('id="taskPill"'));
  assert.ok(pill.includes('id="pillFullText"'));
  assert.ok(pill.includes('id="confirmSafety"'));
  assert.ok(pill.includes('id="confirmTeach"'));
  // The pill wraps so the full text grows inside it.
  assert.match(css, /#taskPill \{[^}]*flex-wrap: wrap;/);
  assert.match(css, /#taskPill #pillFullText \{[^}]*flex: 1 1 100%;/);
});

test("attach-bot: expanding hides the one-line text, no duplication", () => {
  // While expanded the truncated one-liner is hidden, so the same
  // utterance cannot show twice (once truncated, once in full).
  assert.match(barJs, /\$\("pillText"\)\.hidden = true;/);
  assert.match(barJs, /function expandPill\(\) \{/);
  assert.match(barJs, /pillExpanded = true;/);
  assert.match(barJs, /pillExpanded = false;/);
  // The "You:" line is dropped when the reply already contains the
  // user's words: "Which Android? Several contacts match that name,
  // pick one" already says the question.
  assert.match(barJs, /!replyText\.startsWith\(userText\)/);
});

test("attach-bot: pill truncates at 48 chars and expands to the full text once", () => {
  assert.match(barJs, /const PILL_MAX_CHARS = 48;/);
  // Clicking the pill toggles the pill's own expanded state.
  assert.match(barJs, /if \(pillExpanded\) \{/);
  assert.match(barJs, /\$\("pillFullText"\)\.hidden = false;/);
});

test("strip-clean: the bar is head + pill + stop, nothing else visible", () => {
  // Removed, element by element:
  // - the big blue mic/arrow button (#go) and its waves/pulse CSS;
  // - the loud 36px bordered gear button (now 24px, transparent).
  assert.doesNotMatch(barHtml, /id="go"/);
  assert.doesNotMatch(barJs, /\$\("go"\)/);
  assert.doesNotMatch(css, /#pillRow #go/);
  assert.doesNotMatch(css, /@keyframes pulse/);
  assert.doesNotMatch(css, /\.waves/);
  // What stays: the head (voice: click to talk / again to stop), the
  // pill (typing: click the pill, Enter submits), the black stop dot
  // inside the pill, and the small quiet gear.
  assert.match(barJs, /\$\("orb"\)\.onclick/);
  assert.match(barJs, /if \(voice\) sky\.send\("stop"\);/);
  assert.match(barJs, /else beginVoice\(\);/);
  assert.match(barHtml, /id="pillStop"/);
  // Glass round: the stop dot's black is the GlassyUI frost now
  // (preset "control" in glassy.css), not a solid fill — the dot
  // still reads black, white square on top.
  assert.match(barHtml, /id="pillStop"[^>]*lg-glass-surface/);
  assert.match(barHtml, /id="pillStop"[^>]*data-lg-preset="control"/);
  assert.doesNotMatch(css, /\.pill-stop \{[^}]*background: #111;/);
  assert.match(css, /#pillGear \{[^}]*width: 24px;/);
  // No second row, no extra label or box in the bar window: the only
  // top-level section is #orbView, and the settings form is hidden
  // until opened on demand.
  assert.doesNotMatch(barHtml, /id="pillFull"/);
  assert.match(barHtml, /<form id="settings" hidden>/);
});

test("strip-clean: Working state is one word + stop dot, nothing extra", () => {
  // Busy with no reply yet, the pill reads "Working" (or the live
  // progress line) — the same cleanliness as Listening. The stop dot
  // shows while busy or listening, and hides when idle.
  assert.match(barJs, /\$\("pillStop"\)\.hidden = !busy && !voice;/);
  assert.match(barJs, /"Working" : "Thinking…"/);
});

test("floating: no big dark shell, the bar floats over the app", () => {
  // The bar window is frameless + transparent + always-on-top in
  // main.js, and the <main> shell is transparent by default: the only
  // visible things are the head + pill, with the app underneath
  // visible around them. The solid shell returns only when Settings
  // is open, because that is a real panel.
  const mainJs = read("app/main.js");
  assert.match(mainJs, /frame: false,/);
  assert.match(mainJs, /transparent: true,/);
  assert.match(mainJs, /alwaysOnTop: true,/);
  assert.match(css, /main \{[^}]*background: transparent;/);
  assert.match(css, /main \{[^}]*border: none;/);
  assert.match(css, /main \{[^}]*box-shadow: none;/);
  // Glass round: the settings shell is a glass panel now, not a solid
  // surface — the frost carries the tint, so the host stays
  // transparent. A solid background under the frost would kill the
  // blur. setup.js adds the glass class when settings opens.
  assert.match(css, /body\.settings-open main \{[^}]*background: transparent;/);
  assert.doesNotMatch(
    css,
    /body\.settings-open main \{[^}]*background: var\(--surface\);/,
  );
  const setupJs = read("app/setup.js");
  assert.match(setupJs, /classList\.add\("settings-open"\)/);
  assert.match(setupJs, /classList\.remove\("settings-open"\)/);
  assert.match(setupJs, /classList\.add\("lg-glass-surface"\)/);
  assert.match(setupJs, /classList\.remove\("lg-glass-surface"\)/);
});
