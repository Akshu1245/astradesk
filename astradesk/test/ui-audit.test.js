// UI audit (boss's screenshots, 15 Dec 2026): every defect found there is
// pinned here so it cannot regress silently — placeholder truncation, the
// sticky footer cutting rows, the Electron version shown as the app
// version, the old bright-blue palette, and the native scrollbar.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

test("bar: placeholder has no trailing ellipsis and cannot truncate", () => {
  const html = read("app/bar.html");
  assert.match(html, /placeholder="Ask AstraDesk to do something"/);
  // Only the command prompt is pinned: the API-key field keeps its
  // intentional "sk-…" mask placeholder.
  const prompt = html.match(/<input[^>]*id="prompt"[^>]*>/);
  assert.ok(prompt);
  assert.doesNotMatch(prompt[0], /…|\.\.\./);
  // 480px bar truncated it; the bar is now 560px in all three places.
  // 5 occurrences: declaration + 4 uses (position x, position width,
  // resize handler, BrowserWindow creation).
  const main = read("app/main.js");
  assert.match(main, /const BAR_WIDTH = 560;/);
  assert.equal((main.match(/BAR_WIDTH/g) || []).length, 5);
  assert.doesNotMatch(main, /width: 480/);
});

test("bar: no mic button; the gear is small and quiet beside the pill", () => {
  const css = read("app/style.css");
  // The big blue mic circle is gone: the head starts/stops voice, the
  // pill is for typing, Enter submits. Nothing loud beside the pill.
  assert.doesNotMatch(read("app/bar.html"), /id="go"/);
  assert.doesNotMatch(css, /#pillRow #go/);
  assert.doesNotMatch(css, /#go:hover/);
  // The gear stays for settings access, but 24px, transparent, muted.
  assert.match(css, /#pillGear \{[^}]*width: 24px;/);
  assert.match(css, /#pillGear \{[^}]*background: transparent;/);
  assert.match(css, /#pillGear \{[^}]*opacity: 0\.45;/);
  // No dismiss button any more: the pill collapses on click, and the
  // response card it dismissed is gone (see the pill-only test).
  assert.doesNotMatch(read("app/bar.html"), /id="dismiss"/);
});

test("settings: footer is a static flex child, body is the only scroller", () => {
  const html = read("app/bar.html");
  const css = read("app/style.css");
  assert.match(html, /<div id="settingsBody">/);
  assert.ok(
    html.indexOf('id="settingsBody"') < html.indexOf('id="settingsActions"'),
    "footer must come after the scroll body",
  );
  assert.doesNotMatch(css, /position:\s*sticky/);
  assert.match(css, /#settingsBody \{[^}]*overflow-y: auto;/);
  assert.match(css, /#settings \{[^}]*overflow: hidden;/);
  assert.match(css, /#settingsBody \{[^}]*padding: 20px 10px 24px;/);
  // The footer is never translucent and never overlays content.
  assert.doesNotMatch(css, /#fbfcff, #171c27/);
});

test("settings: scrollbar is styled, no native arrow buttons", () => {
  const css = read("app/style.css");
  // Selector list now (button rules cover plain + :vertical start/end).
  assert.match(css, /::-webkit-scrollbar-button[^}]*display: none;/);
  assert.match(css, /::-webkit-scrollbar-thumb \{/);
  assert.match(css, /scrollbar-gutter: stable;/);
});

test("version: app version comes from package.json, Electron is labelled", () => {
  const main = read("app/main.js");
  assert.match(main, /require\("\.\.\/package\.json"\)/);
  assert.doesNotMatch(main, /version: app\.getVersion\(\)/);
  assert.match(main, /electronVersion: process\.versions\.electron/);
  assert.match(read("app/setup.js"), /Electron " \+ prefs\.electronVersion/);
  assert.match(read("app/setup.js"), /\$\("appVersion"\)\.textContent/);
});

test("palette: deep royal accent, AA muted text, no old bright blue", () => {
  const css = read("app/style.css");
  const label = read("app/label.css");
  assert.doesNotMatch(css, /#1765e8/);
  assert.doesNotMatch(label, /#1765e8/);
  assert.match(css, /--accent-solid: #2456c8;/);
  assert.match(css, /--accent-hover: #1d46a6;/);
  assert.match(css, /--muted: light-dark\(#47586c, #c0ccdd\);/);
  assert.match(css, /--danger: #9a3412;/);
  assert.match(label, /#2456c8/);
  // Documented contrast ratios (measured, see UI_AUDIT.md).
  assert.match(read("REBUILD.md"), /6\.5:1/);
  assert.match(read("REBUILD.md"), /10\.8:1/);
});

test("controls: one system — 40px height, visible borders, full-opacity placeholder", () => {
  const css = read("app/style.css");
  assert.match(css, /::placeholder \{\s*color: var\(--muted\);\s*opacity: 1;/);
  assert.match(css, /border: 1px solid var\(--line-strong\);/);
  assert.match(css, /height: 40px;/);
  // The shortcut hint is ink text, not a dim button lookalike.
  assert.match(css, /kbd \{[^}]*color: var\(--ink\);[^}]*font-weight: 600;/);
});

test("scrollbar: rounded quiet thumb, no arrow buttons, no standard thin path", () => {
  const css = read("app/style.css");
  // The standard scrollbar-width: thin path draws arrow buttons at the
  // track ends on Linux Chromium that no -webkit rule removes (seen in
  // the first ui-fix screenshots). The -webkit rules own the scrollbar.
  assert.doesNotMatch(css, /scrollbar-width:/);
  assert.doesNotMatch(css, /scrollbar-color:/);
  assert.match(css, /::-webkit-scrollbar-button:vertical:start:decrement/);
  assert.match(css, /::-webkit-scrollbar-thumb \{[^}]*border-radius: 5px;/);
  assert.match(css, /scrollbar-gutter: stable;/);
});

test("robot head: one character only — no Alfred blob, no flower orb", () => {
  // The round-3 assets are gone: the robot head replaced both.
  assert.equal(fs.existsSync(path.join(root, "assets", "alfred.svg")), false);
  assert.equal(fs.existsSync(path.join(root, "assets", "orb.svg")), false);
  const html = read("app/bar.html");
  assert.match(html, /id="robotHead"/);
  assert.doesNotMatch(html, /class="orb-pointer"/);
  assert.doesNotMatch(html, /AstraDesk orb/);
  assert.doesNotMatch(read("app/overlay.js"), /assets\/alfred\.svg/);
  assert.doesNotMatch(read("app/overlay.js"), /assets\/orb\.svg/);
  assert.doesNotMatch(read("app/style.css"), /@keyframes orb-breathe/);
  assert.doesNotMatch(read("app/style.css"), /\.alfred-mark/);
});

test("conversation lives in the pill only: no card below the bar", () => {
  const html = read("app/bar.html");
  const css = read("app/style.css");
  const js = read("app/bar.js");
  // No conversation card, no command row, no identity line: the window
  // is the head + the pill row, and the expanded pill when open.
  assert.doesNotMatch(html, /id="response"/);
  assert.doesNotMatch(html, /id="command"/);
  assert.doesNotMatch(html, /id="identity"/);
  assert.doesNotMatch(html, /id="userBubble"/);
  assert.doesNotMatch(html, /id="thinking"/);
  assert.doesNotMatch(html, /id="answer"/);
  assert.doesNotMatch(css, /#response \{/);
  assert.doesNotMatch(css, /\.bubble\.user/);
  assert.doesNotMatch(css, /#answer/);
  assert.doesNotMatch(js, /\$\("response"\)/);
  assert.doesNotMatch(js, /\$\("answer"\)/);
  // Head motion lives on its canvas (blinks, glances, hops); the old
  // orb keyframes are gone with the orb.
  assert.doesNotMatch(css, /@keyframes orb-breathe/);
  assert.doesNotMatch(css, /@keyframes orb-shimmer/);
  assert.doesNotMatch(css, /@keyframes orb-work/);
  // Wired: submit stores the exchange as JS state for the pill.
  assert.match(js, /userText = text;/);
  assert.match(js, /replyText = "";/);
  assert.match(js, /setPill\(text, "working"\);/);
  // No React/shadcn stack was forced in for the dots: vanilla only.
  assert.doesNotMatch(read("package.json"), /"react"|"motion"|shadcn/);
});
