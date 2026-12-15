const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { language, translate, translateDocument } = require("../app/i18n");

test("Korean regional variants select Korean and unsupported UI locales fall back to English", () => {
  for (const locale of ["ko", "ko-KR", "ko_KR", "KO-kp"])
    assert.equal(language(locale), "ko");
  for (const locale of ["en", "ja-JP", "kok", undefined])
    assert.equal(language(locale), "en");
  assert.equal(translate("en", "Start listening"), "Start listening");
  assert.equal(translate("ko", "Start listening"), "듣기 시작");
  assert.equal(translate("ko", "External diagnostic"), "External diagnostic");
});

test("provider notices preserve dynamic values and privacy details", () => {
  const notice =
    "Opening AstraDesk will stream your mic and primary screen to {provider} until you stop. API charges may apply.";
  assert.equal(
    translate("en", notice, { provider: "Google" }),
    "Opening AstraDesk will stream your mic and primary screen to Google until you stop. API charges may apply.",
  );
  const ko = translate("ko", notice, { provider: "OpenRouter와 Google" });
  assert.match(ko, /중지할 때까지 마이크 음성과 주 화면/);
  assert.match(ko, /OpenRouter와 Google/);
  assert.match(ko, /API 요금/);
});

test("static localization updates text and ARIA, but not option values or scripts", () => {
  const label = {
    data: "  Settings\n",
    parentElement: { closest: () => null },
  };
  const script = { data: "Stop", parentElement: { closest: () => true } };
  const attrs = new Map([
    ["aria-label", "Start voice"],
    ["value", "chatgpt"],
  ]);
  const element = {
    hasAttribute: (name) => attrs.has(name),
    setAttribute: (name, value) => attrs.set(name, value),
    getAttribute: (name) => attrs.get(name),
  };
  const doc = {
    documentElement: {},
    body: {},
    createTreeWalker: () => {
      const nodes = [label, script];
      return { nextNode: () => nodes.shift() };
    },
    querySelectorAll: () => [element],
  };
  translateDocument(doc, "ko");
  assert.equal(doc.documentElement.lang, "ko");
  assert.equal(label.data, "설정");
  assert.equal(script.data, "Stop");
  assert.equal(attrs.get("aria-label"), "음성 시작");
  assert.equal(attrs.get("value"), "chatgpt");
});

test("every locale key is still used somewhere in the app", () => {
  // Dead keys pile up when UI text moves: "Sharing mic + screen" sat
  // unused after the pill took over, plus three more from older UI.
  // A key counts as used when its text (whitespace-collapsed, like
  // translateDocument does) appears in app code or HTML, or as a tr()
  // argument. Keys with {placeholders} match on their literal parts.
  const root = path.join(__dirname, "..", "app");
  const src = fs.readFileSync(path.join(root, "i18n.js"), "utf8");
  const keys = [...src.matchAll(/^  "((?:[^"\\]|\\.)*)":/gm)].map((m) => m[1]);
  assert(keys.length > 100, "expected the full locale table");
  let code = "";
  for (const file of fs.readdirSync(root))
    if (/\.(js|html|css|json)$/.test(file))
      code += fs.readFileSync(path.join(root, file), "utf8") + "\n";
  code = code.replace(src, "").replace(/\s+/g, " ");
  const dead = keys.filter((key) => !code.includes(key.replace(/\s+/g, " ")));
  assert.deepEqual(dead, []);
});
