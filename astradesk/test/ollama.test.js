const { test } = require("node:test");
const assert = require("node:assert/strict");
const Ollama = require("../app/local-vision");
function setup(replies) {
  const calls = [],
    events = [];
  const client = new Ollama(
    null,
    {
      model: "test",
      preferences: "",
      arm() {},
      cancel() {},
      status() {},
      done: (s) => events.push(s),
      frame: async () => "data:image/jpeg;base64,abc",
      act: async (s) => {
        events.push(s);
      },
      error: (s) => events.push(s),
    },
    async (url, opts) => {
      if (url.endsWith("/api/show"))
        return { ok: true, json: async () => ({ capabilities: ["vision"] }) };
      assert.equal(url, "http://127.0.0.1:11434/api/chat");
      assert.equal(opts.redirect, "error");
      calls.push(JSON.parse(opts.body));
      const content = JSON.stringify(replies.shift());
      return { ok: true, json: async () => ({ message: { content } }) };
    },
  );
  return { client, calls, events };
}
test("local vision sends only the latest frame and validates action feedback", async () => {
  const steps = [{ action: "scroll", dy: 300 }];
  const { client, calls, events } = setup([
    { answer: "", steps },
    { answer: "At the next heading", steps: [] },
  ]);
  await client.ask("scroll");
  assert.equal(calls.length, 2);
  assert.deepEqual(
    calls[1].messages.filter((m) => m.images).map((m) => m.images),
    [["abc"]],
  );
  assert.deepEqual(events, [steps, "At the next heading"]);
  assert(!client.history.some((m) => m.images));
});
test("local vision turns off thinking so the token budget goes to the answer", async () => {
  const { client, calls, events } = setup([
    [502, 193],
    { answer: "Blue", steps: [] },
  ]);
  await client.ask("point to the Permissions tab");
  await client.ask("what color is it?");
  assert.deepEqual(
    calls.map((c) => c.think),
    [false, false],
  );
  assert.deepEqual(events, [
    [{ action: "label", text: "Permissions tab", x: 502, y: 193 }],
    "Marked · Permissions tab",
    "Blue",
  ]);
});
test("local vision rejects unsupported model actions without executing them", async () => {
  const { client, events } = setup([
    { answer: "", steps: [{ action: "shell" }] },
  ]);
  await client.ask("look");
  assert.deepEqual(events, ["Unsupported action"]);
});
test("discard late local results after manual takeover", async () => {
  const { client, calls, events } = setup([]);
  const turn = client.ask("look");
  client.interrupt();
  await turn;
  assert.deepEqual([calls, events], [[], []]);
});
