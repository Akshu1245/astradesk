// Pure parts of the local OSWorld-proxy baseline (scripts/osworld-baseline.js):
// task list, summary stats, result shape and Markdown rendering. The live
// Electron run itself is scripts/osworld-baseline.js; nothing here needs
// Electron, a display or a provider key.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  CAVEAT,
  TASKS,
  buildResult,
  summarize,
  renderMarkdown,
} = require("../scripts/osworld-baseline");
const { checkBatch } = require("../app/safety");
const { allowedProvider, blockedMessage } = require("../app/privacy");

test("the baseline covers exactly the 12 specified tasks, in order", () => {
  assert.equal(TASKS.length, 12);
  assert.deepEqual(
    TASKS.map((t) => t.id),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  assert.deepEqual(
    TASKS.map((t) => t.name),
    [
      "open calculator",
      "type text into a field",
      "label a visible UI element",
      "scroll down",
      "open settings",
      "open browser (or app)",
      "click a labelled button",
      "type + press enter",
      "multi-step plan: open calculator then label X",
      "teach-mode annotate",
      "safety-blocked credential type",
      "privacy-mode local-only command",
    ],
  );
  for (const t of TASKS) {
    assert.equal(typeof t.mechanism, "string");
    assert.ok(t.mechanism.length > 0);
    assert.ok(["pass", "blocked"].includes(t.expect));
  }
  assert.equal(TASKS[10].expect, "blocked");
});

test("the caveat states plainly this is not OSWorld 2.1", () => {
  assert.match(CAVEAT, /NOT OSWorld 2\.1/);
  assert.match(CAVEAT, /local proxy/);
  assert.match(CAVEAT, /dedicated Ubuntu VM/);
  assert.match(CAVEAT, /cannot run on this headless Linux VM/);
});

test("summary counts passes and median/p95/total over all tasks", () => {
  const made = (id, ms, ok) =>
    buildResult(TASKS[id - 1], ms, ok, ok ? null : "boom", "");
  const results = [
    made(1, 100, true),
    made(2, 200, false),
    made(3, 300, true),
    made(4, 400, true),
  ];
  assert.deepEqual(summarize(results), {
    n: 4,
    passed: 3,
    medianMs: 250,
    p95Ms: 400,
    totalMs: 1000,
  });
  assert.deepEqual(summarize([]), {
    n: 0,
    passed: 0,
    medianMs: null,
    p95Ms: null,
    totalMs: 0,
  });
});

test("a failed task is a record with a failure mode, not an exception", () => {
  const r = buildResult(
    TASKS[0],
    12.6,
    false,
    "Could not open gnome-calculator",
    "x",
  );
  assert.deepEqual(r, {
    id: 1,
    name: "open calculator",
    mechanism: TASKS[0].mechanism,
    ok: false,
    ms: 13,
    failureMode: "Could not open gnome-calculator",
    detail: "x",
  });
  assert.equal(buildResult(TASKS[0], 5, true).failureMode, null);
});

test("markdown renders the caveat, the table and the summary numbers", () => {
  const report = {
    caveat: CAVEAT,
    generatedAt: "2026-12-15T00:00:00.000Z",
    gitHead: "070a121",
    platform: "linux",
    electronVersion: "45.0.0",
    tasks: [
      buildResult(TASKS[2], 42, true, null, "label reached the overlay"),
      buildResult(TASKS[0], 7, false, "Could not open gnome-calculator", ""),
    ],
    summary: { n: 2, passed: 1, medianMs: 25, p95Ms: 42, totalMs: 49 },
    harnessError: null,
  };
  const md = renderMarkdown(report);
  assert.match(md, /NOT OSWorld 2\.1/);
  assert.match(md, /\| 3 \| label a visible UI element \| pass \| 42 \|/);
  assert.match(
    md,
    /\| 1 \| open calculator \| fail \| 7 \| Could not open gnome-calculator \|/,
  );
  assert.match(md, /Passed: 1 \/ 2/);
  assert.match(md, /Median: 25 ms/);
  assert.match(md, /label reached the overlay/);
});

test("task 11's batch is blocked by the real safety guard", () => {
  const { blocked, allowed } = checkBatch([
    { action: "type", text: "api_key=sk-live-123" },
    { action: "scroll", dy: 600 },
  ]);
  assert.equal(blocked.length, 1);
  assert.match(blocked[0].reason, /credential/);
  assert.equal(allowed.length, 1);
});

test("task 12's privacy rule blocks cloud and allows local only", () => {
  assert.equal(
    allowedProvider({ privacyMode: true, provider: "gemini" }),
    null,
  );
  assert.equal(
    allowedProvider({ privacyMode: true, provider: "ollama" }),
    "ollama",
  );
  assert.match(blockedMessage("gemini"), /Privacy mode is on: local only/);
});
