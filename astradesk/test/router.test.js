// Strongest-model routing: local built-ins, grounding for pointing, and
// the strongest configured frontier model for everything else.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  routeTask,
  detectProviders,
  resolveFrontier,
  resolveGrounding,
  pointingTarget,
  normalizeRouting,
  withRoutingConfig,
  recordRoute,
} = require("../app/router");

// Availability map with exactly one provider usable at a time.
const only = (id, model) => ({
  chatgpt: { available: false, model: null },
  gemini: { available: false, model: null },
  openrouter: { available: false, model: null },
  vercel: { available: false, model: null },
  ollama: { available: false, model: null },
  minicpm: { available: false, model: null },
  ...(id ? { [id]: { available: true, model: model ?? null } } : {}),
});
const none = () => only(null);
const all = () => ({
  chatgpt: { available: true, model: "gpt-6-vision" },
  gemini: { available: true, model: "gemini-4-live" },
  openrouter: { available: true, model: "google/gemini-4-neon" },
  vercel: { available: true, model: "google/gemini-4-neon-fast" },
  ollama: { available: true, model: "qwen3-vl:2b-instruct" },
  minicpm: { available: true, model: "MiniCPM-o 4.5" },
});

test("local: built-in commands stay local, with the matched step", () => {
  for (const [text, action] of [
    ["open calculator", "open"],
    ["scroll down", "scroll"],
    ["press ctrl+c", "press"],
    ["type hello world", "type"],
    ["click", "click"],
  ]) {
    const route = routeTask({}, text, all());
    assert.equal(route.tier, "local", text);
    assert.equal(route.step.action, action, text);
    assert.equal(route.provider, null, text);
  }
});

test("grounding: label command routes to grounding, not local", () => {
  const route = routeTask({}, "label settings", all());
  assert.equal(route.tier, "grounding");
  assert.equal(route.target, "settings");
  assert.equal(route.provider, "ollama");
  assert.equal(route.model, "qwen3-vl:2b-instruct");
});

test("grounding: click / tap / point at a named control", () => {
  for (const [text, target] of [
    ["click the settings button", "settings"],
    ["click the save button", "save"],
    ["double click the file icon", "file"],
    ["tap the privacy tab", "privacy"],
    ["point at the notifications link", "notifications"],
    ["press the save button", "save"],
  ]) {
    const route = routeTask({}, text, all());
    assert.equal(route.tier, "grounding", text);
    assert.equal(route.target, target, text);
  }
});

test("pointingTarget: bare verbs and sentences are not pointing tasks", () => {
  assert.equal(pointingTarget("click"), null);
  assert.equal(pointingTarget("summarize this document"), null);
  assert.equal(pointingTarget("click " + "x".repeat(81)), null);
  assert.equal(pointingTarget("press the save button"), "save");
});

test("frontier: first configured wins, in Codex > Gemini > OpenRouter > Vercel > Ollama order", () => {
  assert.equal(routeTask({}, "summarize this page", all()).provider, "chatgpt");
  assert.equal(
    routeTask({}, "summarize this page", only("gemini", "gemini-4-live"))
      .provider,
    "gemini",
  );
  assert.equal(
    routeTask(
      {},
      "summarize this page",
      only("openrouter", "google/gemini-4-neon"),
    ).provider,
    "openrouter",
  );
  assert.equal(
    routeTask(
      {},
      "summarize this page",
      only("vercel", "google/gemini-4-neon-fast"),
    ).provider,
    "vercel",
  );
  assert.equal(
    routeTask({}, "summarize this page", only("ollama", "qwen3-vl:2b"))
      .provider,
    "ollama",
  );
});

test("frontier: chatgpt slot is the GPT-6 family only", () => {
  // Pinned gpt-6 model wins the first slot.
  const gpt6 = routeTask(
    { provider: "chatgpt", models: { chatgpt: "gpt-6-vision" } },
    "summarize this page",
    {
      ...only("gemini", "gemini-4-live"),
      chatgpt: { available: true, model: "gpt-6-vision" },
    },
  );
  assert.equal(gpt6.provider, "chatgpt");
  assert.equal(gpt6.model, "gpt-6-vision");
  // A pinned non-gpt-6 model does not take the slot; Gemini wins instead.
  const gpt5 = routeTask(
    { provider: "chatgpt", models: { chatgpt: "gpt-5-chat" } },
    "summarize this page",
    {
      ...only("gemini", "gemini-4-live"),
      chatgpt: { available: false, model: null },
    },
  );
  assert.equal(gpt5.provider, "gemini");
});

test("frontier: explicit choice, with fallback to the order when it is not configured", () => {
  const route = routeTask(
    { routing: { frontier: "gemini" } },
    "summarize this page",
    only("openrouter", "google/gemini-4-neon"),
  );
  assert.equal(route.provider, "openrouter");
  assert.equal(route.fallback, true);
  assert.equal(route.wanted, "gemini");
  const direct = routeTask(
    { routing: { frontier: "gemini" } },
    "summarize this page",
    only("gemini", "gemini-4-live"),
  );
  assert.equal(direct.provider, "gemini");
  assert.equal(direct.fallback, undefined);
  assert.equal(direct.reason, "configured-choice");
});

test("frontier: nothing configured returns provider null, never a guess", () => {
  const route = routeTask({}, "summarize this page", none());
  assert.equal(route.tier, "frontier");
  assert.equal(route.provider, null);
  assert.equal(route.reason, "no-frontier-provider");
});

test("privacy mode: frontier tasks downgrade to local, grounding stays local-only", () => {
  const blocked = routeTask(
    { privacyMode: true },
    "summarize this page",
    all(),
  );
  assert.equal(blocked.tier, "local");
  assert.equal(blocked.provider, null);
  assert.equal(blocked.reason, "privacy-mode");
  assert.equal(blocked.blocked, true);
  assert.equal(blocked.wanted, "frontier");

  const grounded = routeTask(
    { privacyMode: true },
    "click the settings button",
    all(),
  );
  assert.equal(grounded.tier, "grounding");
  assert.equal(grounded.provider, "ollama");

  const noLocal = routeTask(
    { privacyMode: true },
    "click the settings button",
    only("gemini", "gemini-4-live"),
  );
  assert.equal(noLocal.tier, "grounding");
  assert.equal(noLocal.provider, null);
  assert.equal(noLocal.reason, "no-grounding-model");

  // Built-ins still run in privacy mode.
  const local = routeTask({ privacyMode: true }, "open calculator", all());
  assert.equal(local.tier, "local");
  assert.equal(local.step.action, "open");
});

test("resolveGrounding: local Ollama first, MiniCPM second, frontier vision last", () => {
  assert.equal(
    resolveGrounding({}, only("ollama", "qwen3-vl:2b-instruct")).provider,
    "ollama",
  );
  assert.equal(
    resolveGrounding({}, only("minicpm", "MiniCPM-o 4.5")).provider,
    "minicpm",
  );
  assert.equal(
    resolveGrounding({}, only("gemini", "gemini-4-live")).provider,
    "gemini",
  );
  assert.equal(resolveGrounding({}, none()).provider, null);
  // Privacy mode never falls through to a cloud vision model.
  assert.equal(
    resolveGrounding({ privacyMode: true }, only("gemini", "gemini-4-live"))
      .provider,
    null,
  );
});

test("resolveFrontier: auto order and explicit choice", () => {
  assert.equal(
    resolveFrontier({ frontier: "auto" }, all()).provider,
    "chatgpt",
  );
  assert.equal(
    resolveFrontier({ frontier: "vercel" }, all()).provider,
    "vercel",
  );
  assert.deepEqual(resolveFrontier({ frontier: "auto" }, none()), {
    provider: null,
    model: null,
    reason: "no-frontier-provider",
  });
});

test("normalizeRouting / withRoutingConfig: bad choices fall back, input untouched", () => {
  assert.deepEqual(normalizeRouting({ frontier: "bogus" }), {
    frontier: "auto",
    groundingModel: "qwen3-vl:2b-instruct",
  });
  assert.deepEqual(
    normalizeRouting({ frontier: "ollama", groundingModel: "llava:7b" }),
    { frontier: "ollama", groundingModel: "llava:7b" },
  );
  const config = { provider: "gemini", routing: { frontier: "gemini" } };
  const next = withRoutingConfig(config, { frontier: "bogus" });
  assert.equal(next.routing.frontier, "auto");
  assert.equal(next.provider, "gemini");
  assert.equal(config.routing.frontier, "gemini");
});

test("detectProviders: env keys, saved keys and local models, no key material returned", () => {
  const storage = { decryptString: (buf) => buf.toString("utf8") };
  const env = {
    OPENROUTER_API_KEY: "sk-or-test",
    GEMINI_API_KEY: "AIza-test",
  };
  const found = detectProviders({}, storage, env);
  assert.equal(found.openrouter.available, true);
  assert.equal(found.gemini.available, true);
  assert.equal(found.vercel.available, false);
  assert.equal(found.ollama.available, true);
  assert.equal(found.ollama.model, "qwen3-vl:2b-instruct");
  assert.equal(JSON.stringify(found).includes("sk-or-test"), false);
  assert.equal(JSON.stringify(found).includes("AIza-test"), false);

  // Saved (encrypted) key: base64 of the plaintext the fake storage returns.
  const saved = detectProviders(
    { routerSecret: Buffer.from("sk-or-saved").toString("base64") },
    storage,
    {},
  );
  assert.equal(saved.openrouter.available, true);

  // ChatGPT slot: gpt-6 model configured.
  const chatgpt = detectProviders(
    { provider: "chatgpt", models: { chatgpt: "gpt-6-vision" } },
    storage,
    {},
  );
  assert.equal(chatgpt.chatgpt.available, true);
  assert.equal(chatgpt.chatgpt.model, "gpt-6-vision");
  // ChatGPT picked but no model pinned yet: available, model unknown.
  const unpinned = detectProviders({ provider: "chatgpt" }, storage, {});
  assert.equal(unpinned.chatgpt.available, true);
  assert.equal(unpinned.chatgpt.model, null);
  // Pinned non-gpt-6 model: not the GPT-6 slot.
  const other = detectProviders(
    { provider: "chatgpt", models: { chatgpt: "gpt-5-chat" } },
    storage,
    {},
  );
  assert.equal(other.chatgpt.available, false);
});

test("recordRoute: counts routes in metrics.json via injectable io", () => {
  let stored = null;
  const io = {
    read: () => {
      if (!stored) throw Error("no file yet");
      return stored;
    },
    write: (path, data) => {
      stored = data;
    },
  };
  recordRoute("userData", { tier: "local" }, io);
  recordRoute("userData", { tier: "frontier", provider: "gemini" }, io);
  recordRoute("userData", { tier: "frontier", provider: "gemini" }, io);
  recordRoute("userData", { tier: "grounding", provider: "ollama" }, io);
  const data = JSON.parse(stored);
  assert.deepEqual(data.routes, {
    local: 1,
    "frontier:gemini": 2,
    "grounding:ollama": 1,
  });
});
