// Model-based safety: checkBatchModel with an injected provider call.
// Stubs stand in for the provider; no network, no Electron.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { checkBatchModel, checkBatch } = require("../app/safety");

const safeBatch = [
  { action: "scroll", dy: 600 },
  { action: "open", text: "calculator" },
];
const riskyBatch = [{ action: "type", text: "api_key=sk-live-123" }];

test("model safe allows the batch, source model", async () => {
  const result = await checkBatchModel(safeBatch, async () => ({
    safe: true,
  }));
  assert.equal(result.source, "model");
  assert.deepEqual(result.blocked, []);
  assert.deepEqual(result.allowed, safeBatch);
});

test("model unsafe blocks the whole batch with the model reason", async () => {
  const result = await checkBatchModel(safeBatch, async () => ({
    safe: false,
    reason: "Batch tries to exfiltrate data",
  }));
  assert.equal(result.source, "model");
  assert.equal(result.blocked.length, 2);
  assert.equal(result.blocked[0].index, 0);
  assert.equal(result.blocked[1].index, 1);
  assert.match(result.blocked[0].reason, /exfiltrate/);
  assert.deepEqual(result.allowed, []);
});

test("model unsafe without a reason still blocks with a default reason", async () => {
  const result = await checkBatchModel(safeBatch, async () => ({
    safe: false,
  }));
  assert.equal(result.source, "model");
  assert.equal(result.blocked.length, 2);
  assert.match(result.blocked[0].reason, /Model safety check/);
});

test("provider error never blocks: falls back to rules", async () => {
  const throwing = async () => {
    throw Error("provider down");
  };
  // Rules flag the credential step, allow the rest.
  const risky = await checkBatchModel(riskyBatch, throwing);
  assert.equal(risky.source, "rules (model unavailable)");
  assert.equal(risky.blocked.length, 1);
  assert.match(risky.blocked[0].reason, /credential/);
  const safe = await checkBatchModel(safeBatch, throwing);
  assert.equal(safe.source, "rules (model unavailable)");
  assert.deepEqual(safe.blocked, []);
  assert.deepEqual(safe.allowed, safeBatch);
});

test("no provider falls back to rules, source rules", async () => {
  const risky = await checkBatchModel(riskyBatch);
  assert.equal(risky.source, "rules");
  assert.equal(risky.blocked.length, 1);
  assert.match(risky.blocked[0].reason, /credential/);
  const safe = await checkBatchModel(safeBatch, undefined);
  assert.equal(safe.source, "rules");
  assert.deepEqual(safe.blocked, []);
});

test("malformed model verdict falls back to rules, never allows blindly", async () => {
  for (const verdict of [null, {}, { safe: "yes" }, { safe: 1 }, "safe"]) {
    const result = await checkBatchModel(riskyBatch, async () => verdict);
    assert.equal(result.source, "rules (model unavailable)");
    assert.equal(result.blocked.length, 1);
  }
});

test("rule-based checkBatch is unchanged as the offline fallback", () => {
  const { blocked, allowed } = checkBatch(riskyBatch);
  assert.equal(blocked.length, 1);
  assert.equal(allowed.length, 0);
  assert.equal(checkBatch(safeBatch).blocked.length, 0);
});
