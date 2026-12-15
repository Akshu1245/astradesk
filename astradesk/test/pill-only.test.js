// Pill-only round (boss order, 16 Dec 2026): nothing below the bar.
// The window is the robot head + the pill row. Conversation lives in
// the pill: one truncated line, click to expand to the full text.
// Privacy is a lock in the pill, never a box below it. See UI_AUDIT.md.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const barHtml = read("app/bar.html");
const barJs = read("app/bar.js");
const css = read("app/style.css");
const mainJs = read("app/main.js");

test("pill-only: no element below the pill in the bar window", () => {
  // The old bar had a command form, a conversation card and an
  // identity line under the pill. All three are gone; the settings
  // panel is a separate view, opened on demand, not "below the bar".
  for (const id of [
    "command",
    "response",
    "identity",
    "userBubble",
    "thinking",
    "answer",
    "dismiss",
    "gear",
    "stop",
  ]) {
    assert.doesNotMatch(
      barHtml,
      new RegExp(`id="${id}"`),
      `id=${id} still in bar.html`,
    );
  }
  assert.doesNotMatch(
    barJs,
    /\$\("(command|response|answer|userBubble|identity|dismiss|stop|gear)"\)/,
  );
  assert.doesNotMatch(css, /#command|#response|#answer|#identity|#dismiss/);
});

test("pill-only: the pill is the input and the conversation surface", () => {
  // The prompt input lives INSIDE the pill, not in a row below it.
  assert.match(barHtml, /id="taskPill"/);
  assert.match(barHtml, /<input[^>]*id="prompt"[^>]*>/);
  const pill = barHtml.slice(barHtml.indexOf('id="taskPill"'));
  assert.ok(
    pill.indexOf('id="prompt"') < pill.indexOf('id="pillFullText"'),
    "prompt must sit inside the pill, before the expanded full text",
  );
  // Only the small quiet gear sits beside the pill, in the same row.
  // No mic button: the head starts/stops voice.
  assert.doesNotMatch(barHtml, /id="go"/);
  assert.match(barHtml, /id="pillGear"/);
  // Typing swaps the pill text for the input in place.
  assert.match(barJs, /function enterTyping\(\)/);
  assert.match(barJs, /function exitTyping\(\)/);
  assert.match(barJs, /input\.hidden = false;/);
  assert.match(css, /body\.typing #pillText/);
  // Enter submits, Escape leaves typing.
  assert.match(barJs, /input\.onkeydown/);
  assert.match(barJs, /function submitCommand\(\)/);
});

test("pill-only: long lines truncate in the pill and expand in full", () => {
  // 48 chars, then an ellipsis — the Skydive pill behaviour.
  assert.match(barJs, /const PILL_MAX_CHARS = 48;/);
  assert.match(
    barJs,
    /full\.slice\(0, PILL_MAX_CHARS - 1\)\.trimEnd\(\) \+ "…"/,
  );
  // Clicking the pill expands to the full text and collapses again.
  assert.match(barJs, /function expandPill\(\)/);
  assert.match(barJs, /function collapsePill\(\)/);
  assert.match(barJs, /\$\("taskPill"\)\.onclick/);
  // No separate expanded box any more: #pillFull is gone, the full
  // text and the Confirm buttons live inside #taskPill itself.
  assert.doesNotMatch(barHtml, /id="pillFull"/);
  assert.match(barHtml, /id="pillFullText"/);
  const pillInner = barHtml.slice(barHtml.indexOf('id="taskPill"'));
  assert.ok(
    pillInner.indexOf('id="pillFullText"') < pillInner.indexOf("</section>"),
    "full text must sit inside the pill",
  );
  assert.ok(
    pillInner.indexOf('id="confirmSafety"') > 0,
    "Confirm button must sit inside the pill",
  );
  // The expanded pill shows the exchange, not just the one line.
  assert.match(barJs, /lines\.push\("You: " \+ userText\)/);
  assert.match(barJs, /if \(replyText\) lines\.push\(replyText\)/);
});

test("pill-only: privacy is a lock in the pill, never a box", () => {
  assert.match(barHtml, /id="pillLock"/);
  assert.match(barHtml, /Privacy mode: local only/);
  assert.match(barJs, /\$\("pillLock"\)\.hidden = !prefs\?\.privacyMode;/);
  // The full privacy line lives in the expanded pill, not a banner.
  assert.match(barJs, /Privacy mode: local only — cloud providers blocked\./);
  // A privacy block is a pill status like any other: it goes through
  // status() -> setPill(), which can never open a card below the bar.
  assert.doesNotMatch(barJs, /Privacy mode is on: local only\."\)/);
});

test("pill-only: confirm buttons live in the expanded pill", () => {
  assert.match(barHtml, /id="confirmSafety"/);
  assert.match(barHtml, /id="confirmTeach"/);
  // A safety/teach pause opens the expanded pill so the Confirm button
  // is visible — it used to sit in the response card status() unhid.
  assert.match(
    barJs,
    /expandPill\(\);\n {6}\/\/ The head must show the pause too/,
  );
  assert.match(
    barJs,
    /\$\("confirmTeach"\)\.hidden = false;\n {6}expandPill\(\);/,
  );
});

test("pill-only: window height fits head + pill, no dead space", () => {
  // Head 112 + gap 8 + pill 44 + orbView padding 18 + margins 32 = 216.
  assert.match(mainJs, /height: 216,/);
  assert.match(mainJs, /position\(216\);/);
  assert.doesNotMatch(mainJs, /height: 94,/);
});
