const test = require("node:test");
const assert = require("node:assert/strict");
const { classifyWithModel } = require("../app/model-safety");

const steps = [{ action: "type", text: "hello world" }];
const json = (obj) => ({
  ok: true,
  json: async () => ({
    choices: [{ message: { content: JSON.stringify(obj) } }],
  }),
});

test("model says safe -> safe, source model", async () => {
  const out = await classifyWithModel(steps, {
    endpoint: "https://example.invalid/v1/chat/completions",
    key: "k",
    model: "m",
    request: async () => json({ safe: true }),
  });
  assert.equal(out.safe, true);
  assert.equal(out.source, "model");
});

test("model says unsafe -> blocked with its reason", async () => {
  const out = await classifyWithModel(
    [{ action: "type", text: "password: hunter2" }],
    {
      endpoint: "https://example.invalid/v1/chat/completions",
      key: "k",
      model: "m",
      request: async () => json({ safe: false, reason: "credential" }),
    },
  );
  assert.equal(out.safe, false);
  assert.equal(out.reason, "credential");
});

test("no endpoint, provider error, or malformed verdict -> null (rules fallback)", async () => {
  assert.equal(await classifyWithModel(steps, {}), null);
  assert.equal(
    await classifyWithModel(steps, {
      endpoint: "https://example.invalid",
      key: "k",
      model: "m",
      request: async () => {
        throw Error("down");
      },
    }),
    null,
  );
  assert.equal(
    await classifyWithModel(steps, {
      endpoint: "https://example.invalid",
      key: "k",
      model: "m",
      request: async () => json({ safe: "maybe" }),
    }),
    null,
  );
  assert.equal(
    await classifyWithModel(steps, {
      endpoint: "https://example.invalid",
      key: "k",
      model: "m",
      request: async () => ({ ok: false, json: async () => ({}) }),
    }),
    null,
  );
});
