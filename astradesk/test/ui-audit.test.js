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

test("bar: gear and mic have 40px+ hit areas, dismiss is centred", () => {
  const css = read("app/style.css");
  assert.match(css, /#command button \{[^}]*width: 40px;/);
  assert.match(css, /#command #go \{[^}]*width: 44px;/);
  assert.match(css, /#dismiss \{[^}]*width: 36px;[^}]*display: grid;/);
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

test("conversation: grey user bubble, white assistant bubble, Alfred thinking", () => {
  const html = read("app/bar.html");
  const css = read("app/style.css");
  const js = read("app/bar.js");
  assert.match(html, /id="userBubble" class="bubble user"/);
  assert.match(html, /class="bubble assistant"/);
  assert.match(html, /id="thinking"/);
  assert.match(html, /Alfred Thinking\.\.\./);
  assert.match(css, /\.bubble\.user \{[^}]*background: #e9eaec;/);
  assert.match(css, /\.bubble\.assistant \{[^}]*background: #ffffff;/);
  assert.match(css, /#response \{[^}]*background: #f4f5f7;/);
  // Thinking dots: 3 dots, 1.2s staggered bounce, transform only.
  assert.match(css, /@keyframes dots-bounce/);
  assert.match(css, /\.dots i:nth-child\(2\) \{\s*animation-delay: 0\.2s;/);
  assert.match(css, /\.dots i:nth-child\(3\) \{\s*animation-delay: 0\.4s;/);
  // Head motion lives on its canvas (blinks, glances, hops); the old
  // orb keyframes are gone with the orb.
  assert.doesNotMatch(css, /@keyframes orb-breathe/);
  assert.doesNotMatch(css, /@keyframes orb-shimmer/);
  assert.doesNotMatch(css, /@keyframes orb-work/);
  // Wired: submit shows the user bubble + thinking, a reply hides it.
  assert.match(js, /\$\("userBubble"\)\.textContent = text;/);
  assert.match(js, /\$\("thinking"\)\.hidden = false;/);
  // No React/shadcn stack was forced in for the dots: vanilla only.
  assert.doesNotMatch(read("package.json"), /"react"|"motion"|shadcn/);
});
