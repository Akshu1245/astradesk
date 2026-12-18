const test = require("node:test");
const assert = require("node:assert/strict");
const { setImmediate: tick } = require("node:timers/promises");
const { endpoint } = require("../app/local-services");
const LocalVision = require("../app/local-vision");
const { Vercel, CustomGateway } = require("../app/vercel");
const { OpenRouter } = require("../app/openrouter");

function setup(Client, recognize) {
  const actions = [],
    signals = [],
    errors = [];
  const client = new Client(
    null,
    {
      baseUrl: "https://gateway.example.com/v1",
      arm() {},
      cancel() {},
      status() {},
      done() {},
      error: (message) => errors.push(message),
      frame: assert.fail,
      act: async (steps, local) => {
        assert.equal(local, true);
        actions.push(...steps);
      },
    },
    async (url, options) => {
      signals.push(options.signal);
      assert.equal(url, endpoint("whisper") + "/inference");
      const text = await recognize(signals.length);
      return Response.json({ text });
    },
  );
  const input = (n, loud = false) => {
    const frame = Buffer.alloc(client.rate / 25, loud ? 20 : 0);
    for (let i = 0; i < n; i++) client.audio(frame);
  };
  input(10, true);
  return { client, input, actions, signals, errors };
}

for (const Client of [LocalVision, Vercel, CustomGateway]) {
  test(
    Client.name + " transcribes locally during the pause and waits to act",
    async () => {
      const { input, signals, actions, errors } = setup(
        Client,
        () => "Scroll down.",
      );
      input(5);
      assert.equal(signals.length, 0);
      input(7);
      await tick();
      assert.equal(signals.length, 1);
      assert.deepEqual(actions, []);
      input(1);
      await tick();
      assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
      assert.equal(signals.length, 1);
      assert.deepEqual(errors, []);
    },
  );

  test(
    Client.name + " drops the first transcript when speech resumes",
    async () => {
      const { input, signals, actions, errors } = setup(Client, (n) =>
        n === 1 ? "Click." : "Scroll up.",
      );
      input(12);
      await tick();
      input(5, true);
      assert(signals[0].aborted);
      input(13);
      await tick();
      assert.deepEqual(actions, [{ action: "scroll", dy: -600 }]);
      assert.equal(signals.length, 2);
      assert.deepEqual(errors, []);
    },
  );

  test(
    Client.name + " cancels a late transcript before and after the pause",
    async () => {
      for (const quiet of [6, 13]) {
        const late = Promise.withResolvers();
        const { client, input, signals, actions, errors } = setup(
          Client,
          () => late.promise,
        );
        input(quiet);
        client.close();
        late.resolve("Click.");
        await tick();
        assert.equal(signals.length, 1);
        assert(signals[0].aborted);
        assert.deepEqual(actions, []);
        assert.deepEqual(errors, []);
      }
    },
  );
}

test("a failed early request retries only the completed clip", async () => {
  const { input, signals, actions, errors } = setup(LocalVision, (n) => {
    if (n === 1) throw Error("transient");
    return "Scroll down.";
  });
  input(12);
  await tick();
  assert.equal(signals.length, 1);
  input(1);
  await tick();
  assert.equal(signals.length, 2);
  assert.deepEqual(actions, [{ action: "scroll", dy: 600 }]);
  assert.deepEqual(errors, []);
});

test("long speech and repeated pauses bound the amount of early local work", async () => {
  for (const long of [true, false]) {
    const { input, signals, actions } = setup(LocalVision, () => "Scroll up.");
    if (long) input(150, true);
    for (let pause = 0; pause < 4; pause++) {
      input(8);
      input(4, true);
    }
    await tick();
    assert.equal(signals.length, long ? 0 : 2);
    assert(signals.every((s) => s.aborted));
    assert.deepEqual(actions, []);
    input(13);
    await tick();
    assert.equal(signals.length, long ? 1 : 3);
    assert.deepEqual(actions, [{ action: "scroll", dy: -600 }]);
  }
});

test("a remote audio provider gets no speculative request", async () => {
  const { client, input, signals, actions } = setup(OpenRouter, assert.fail);
  input(client.speech.pauseBlocks - 1);
  await tick();
  client.close();
  assert.equal(signals.length, 0);
  assert.deepEqual(actions, []);
});
