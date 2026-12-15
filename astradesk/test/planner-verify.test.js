// Self-correction on every step: verify is required in runPlan, with a
// default verifier when the caller passes none. Pure, no Electron.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { runPlan, defaultVerify } = require("../app/planner");

test("defaultVerify requires a frame-hash change for click/type/scroll/press", () => {
  const click = { action: "click", x: 1, y: 1 };
  assert.equal(defaultVerify(click, { before: "a", after: "b" }), true);
  assert.equal(defaultVerify(click, { before: "a", after: "a" }), false);
  assert.equal(
    defaultVerify({ action: "type", text: "hi" }, { before: "a", after: "a" }),
    false,
  );
  assert.equal(
    defaultVerify({ action: "scroll", dy: 100 }, { before: "a", after: "b" }),
    true,
  );
  assert.equal(
    defaultVerify(
      { action: "press", text: "enter" },
      { before: "a", after: "b" },
    ),
    true,
  );
  // No hash evidence: a successful exec result is accepted, a null one is not.
  assert.equal(defaultVerify(click, { ok: true }), true);
  assert.equal(defaultVerify(click, null), false);
  assert.equal(defaultVerify(click, { ok: false }), false);
});

test("defaultVerify accepts label/open only when they returned ok", () => {
  assert.equal(
    defaultVerify({ action: "label", text: "Save" }, { ok: true }),
    true,
  );
  assert.equal(defaultVerify({ action: "open", text: "notes" }, {}), true);
  assert.equal(defaultVerify({ action: "label", text: "Save" }, null), false);
  assert.equal(
    defaultVerify({ action: "open", text: "notes" }, { ok: false }),
    false,
  );
  assert.equal(
    defaultVerify({ action: "model", text: "find it" }, { ok: true }),
    true,
  );
});

test("retry-then-pass records attempt 2 and verified true", async () => {
  let calls = 0;
  const outcome = await runPlan(
    { steps: [{ action: "open", text: "calculator" }] },
    async () => calls++,
    async () => calls > 1,
  );
  assert.equal(outcome.ok, true);
  assert.equal(outcome.completed, 1);
  assert.equal(calls, 2);
  assert.equal(outcome.records.length, 1);
  assert.equal(outcome.records[0].attempt, 2);
  assert.equal(outcome.records[0].verified, true);
  assert.equal(typeof outcome.records[0].ms, "number");
  assert.ok(outcome.records[0].ms >= 0);
  assert.deepEqual(outcome.records[0].step, {
    action: "open",
    text: "calculator",
  });
});

test("fail-after-retry aborts with reason and a failed record", async () => {
  const outcome = await runPlan(
    {
      steps: [
        { action: "open", text: "calculator" },
        { action: "click", x: 1, y: 1 },
      ],
    },
    async () => "ran",
    async (step) => step.action === "open",
  );
  assert.equal(outcome.ok, false);
  assert.equal(outcome.completed, 1);
  assert.equal(outcome.failedAt, 1);
  assert.match(outcome.reason, /Verification failed after retry/);
  assert.equal(outcome.records.length, 2);
  assert.deepEqual(
    outcome.records.map((r) => ({ attempt: r.attempt, verified: r.verified })),
    [
      { attempt: 1, verified: true },
      { attempt: 2, verified: false },
    ],
  );
});

test("no verify passed: default verifier runs, hash change passes", async () => {
  let n = 0;
  const outcome = await runPlan(
    { steps: [{ action: "click", x: 5, y: 5 }] },
    async () => ({ before: "hash-" + n, after: "hash-" + ++n }),
  );
  assert.equal(outcome.ok, true);
  assert.equal(outcome.records[0].attempt, 1);
  assert.equal(outcome.records[0].verified, true);
});

test("no verify passed: unchanged hash retries once then aborts", async () => {
  let calls = 0;
  const outcome = await runPlan(
    { steps: [{ action: "click", x: 5, y: 5 }] },
    async () => {
      calls++;
      return { before: "same", after: "same" };
    },
  );
  assert.equal(outcome.ok, false);
  assert.equal(calls, 2); // one retry, then abort
  assert.equal(outcome.failedAt, 0);
  assert.equal(outcome.records[0].attempt, 2);
  assert.equal(outcome.records[0].verified, false);
  assert.match(outcome.reason, /Verification failed after retry/);
});

test("no verify passed: label/open steps pass on ok, fail on null", async () => {
  const ok = await runPlan(
    {
      steps: [
        { action: "label", text: "Save" },
        { action: "open", text: "notes" },
      ],
    },
    async () => ({ ok: true }),
  );
  assert.equal(ok.ok, true);
  assert.equal(ok.records.length, 2);
  assert.ok(ok.records.every((r) => r.verified && r.attempt === 1));

  const bad = await runPlan(
    { steps: [{ action: "open", text: "notes" }] },
    async () => null,
  );
  assert.equal(bad.ok, false);
  assert.equal(bad.records[0].verified, false);
});
