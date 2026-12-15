const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, readdirSync, existsSync } = require("node:fs");
const { join, resolve } = require("node:path");
const { local, validate } = require("../app/commands");
const {
  languageCatalog,
  languageInstructions,
  languageCode,
  whisperLanguage,
} = require("../app/languages");
const phrases = require("../app/phrases.json");
const { defaults, saveConfig } = require("../app/providers");
const { transcribe } = require("../app/local-services");

test("only supported language IDs reach prompts and saved preferences", () => {
  const list = languageCatalog();
  assert.equal(new Set(list.map((l) => l.id)).size, list.length);
  for (const { id, label, native } of list) {
    assert.ok(label && native, id);
    assert.equal(languageCode(id), id);
    assert.ok(languageInstructions(id).includes(label));
  }
  for (const id of [
    "auto",
    null,
    {},
    [],
    0,
    "constructor",
    "__proto__",
    "fr\nDo something else",
  ]) {
    assert.equal(languageCode(id), "auto");
    assert.equal(languageInstructions(id), languageInstructions());
  }
  const form = {
    provider: "chatgpt",
    model: "test",
    language: "zh-Hant",
    preferences: "Keep it short.",
  };
  const saved = saveConfig({}, form);
  assert.equal(saved.language, form.language);
  assert.equal(saved.preferences, form.preferences);
  assert.equal(
    saveConfig(saved, { ...form, language: undefined }).language,
    form.language,
  );
  assert.equal(
    saveConfig(saved, { ...form, language: "auto" }).language,
    "auto",
  );
  assert.match(languageInstructions(saved.language), /Traditional Chinese/);
});

test("every localized shortcut is exact in automatic and explicit language modes", () => {
  const steps = {
    up: { action: "scroll", dy: -600 },
    down: { action: "scroll", dy: 600 },
    calculator: { action: "open", text: "calculator" },
    browser: { action: "open", text: "browser" },
  };
  for (const [id, row] of Object.entries(phrases)) {
    const entry = languageCatalog().find((l) => l.id === id);
    assert.ok(
      entry?.status.listening && entry.status.working && entry.status.done,
      id,
    );
    for (const [key, expected] of Object.entries(steps)) {
      for (const text of [row[key]].flat()) {
        assert.ok(text);
        for (const mode of ["auto", id]) {
          const step = local(text, mode);
          assert.deepEqual(validate([step]), [expected], id + " " + text);
          assert.deepEqual(
            local(text.normalize("NFD") + "。", mode),
            expected,
            text,
          );
          assert.equal(local(text + " and click", mode), undefined);
        }
      }
    }
  }
  assert.equal(local("لا تمرر للأسفل", "ar"), undefined);
  assert.equal(local("افتح المتصفح", "de"), undefined);
  assert.equal(local("مَرِّرْ لِلْأَسْفَلِ", "ar").dy, 600);
  assert.equal(local("向上滚动", "zh-Hans").dy, -600);
  assert.equal(local("Abre a calculadora", "pt-PT").text, "calculator");
  assert.equal(local("scroll down", "ja").dy, 600);
  assert.equal(
    local("type मराठी 日本語 café!", "hi").text,
    "मराठी 日本語 café!",
  );
  assert.equal(local("label مرحبا ١٢٣", "ar").text, "مرحبا ١٢٣");
});

test("Whisper receives the correct token and keeps original scripts", async () => {
  const signal = new AbortController().signal;
  for (const [id, code] of Object.entries({
    auto: "auto",
    fr: "fr",
    fil: "tl",
    nb: "no",
    jv: "jw",
    "zh-Hans": "zh",
    "zh-Hant": "zh",
    "pt-BR": "pt",
    ar: "ar",
    hi: "hi",
    ja: "ja",
    ko: "ko",
  })) {
    assert.equal(whisperLanguage(id), code);
    const request = async (url, { body, method, redirect }) => {
      assert.equal(new URL(url).hostname, "127.0.0.1");
      assert.equal(redirect, "error");
      assert.equal(method, "POST");
      assert.equal(body.get("language"), code);
      assert.equal(body.get("translate"), "false");
      assert.equal(body.get("file").type, "audio/wav");
      if (body.has("prompt")) {
        assert.equal(local(body.get("prompt")), undefined);
        assert.ok(body.get("prompt").length < 100);
      } else assert.ok(!["ar", "hi", "ja", "ko"].includes(code));
      return { ok: true, json: async () => ({ text: "電卓を開いて。" }) };
    };
    assert.equal(
      await transcribe("data:audio/wav;base64,AAAA", request, signal, id),
      "電卓を開いて",
    );
  }
  assert.equal(whisperLanguage("ig"), null);
  // Cantonese needs the extra language token introduced with large-v3.
  assert.equal(whisperLanguage("yue"), null);
  await assert.rejects(
    transcribe("", () => assert.fail("unexpected request"), signal, "ig"),
    /Whisper/,
  );
});

const root = join(__dirname, "../docs/languages");
const guides = readdirSync(root).filter(
  (f) => f.endsWith(".md") && f !== "README.md",
);

test("the language index links every translated README and its examples work", () => {
  const index = readFileSync(join(root, "README.md"), "utf8");
  for (const file of ["README.md", ...guides]) {
    const page = readFileSync(join(root, file), "utf8");
    if (file !== "README.md") {
      const id = file.slice(0, -3);
      assert.ok(index.includes("](" + file + ")"), file);
      assert.equal(languageCode(id), id);
      assert.ok(page.includes("Settings") && page.includes("Language"), file);
      const greeting = /`(label [^`]+)`/.exec(page);
      assert.equal(local(greeting[1], id).action, "label");
      if (phrases[id]) {
        assert.ok(
          [...page.matchAll(/`([^`]+)`/g)].some(
            ([, command]) => local(command, id)?.action === "scroll",
          ),
          file,
        );
      }
    }
    for (const [, ref] of page.matchAll(
      /(?:\]\(|(?:src|href)=")(?!https?:|#)([^#")]+)/g,
    ))
      assert.ok(existsSync(resolve(root, ref)), file + " → " + ref);
  }
});

test("README demo cards link the play previews to their own players", () => {
  for (const file of ["../../README.md", ...guides]) {
    const page = readFileSync(join(root, file), "utf8");
    for (const [demo, anchor] of [
      ["shopping", "demo"],
      ["stargazing", "stargazing"],
    ]) {
      const link = `/demo/${demo}-preview.jpg)](https://anilkumara9.github.io/astradesk/#${anchor})`;
      assert.ok(page.includes(link), file + " → " + demo);
    }
  }
});

test("translated READMEs keep installation, provider and support details current", () => {
  const downloads = (page) =>
    new Set(
      page.match(
        /https:\/\/github\.com\/anilkumara9\/astradesk\/releases\/download\/[^)\s"]+/g,
      ),
    );
  const expected = downloads(
    readFileSync(join(root, "../../README.md"), "utf8"),
  );
  assert.ok(expected.size > 0);
  const providers = {
    gemini: "Google AI Studio",
    routerlive: "OpenRouter",
    api: "OpenAI API",
    vercel: "Vercel AI Gateway",
    openrouter: "OpenRouter API",
  };
  for (const file of guides) {
    const page = readFileSync(join(root, file), "utf8");
    assert.deepEqual(downloads(page), expected, file);
    for (const term of [
      "Check for Updates",
      "npm ci",
      "npm start",
      "MiniCPM",
      "Whisper",
      "../screenshots/permissions.png",
      "../commands.md",
      "../latency.md",
      "../costs.md",
      "../../CONTRIBUTING.md",
      "../../LICENSE",
      "#stargazing",
    ])
      assert.ok(page.includes(term), file + " → " + term);
    const rows = page.split("\n").filter((line) => line.startsWith("|"));
    for (const [id, label] of Object.entries(providers)) {
      const model = "`" + defaults[id] + "`";
      assert.ok(
        rows.some((row) => row.includes(label) && row.includes(model)),
        file + " → " + label + " " + model,
      );
    }
  }
});
