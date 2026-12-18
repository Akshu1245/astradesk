// Strongest-model routing. Pure: no Electron, no network, no keys read
// here. Availability comes in through `providers` (see detectProviders,
// which reuses the existing key flow in providers.js / local-services.js).
//
// Tiers:
//   local     — built-in commands, matched by commands.js. Never leaves the
//               machine and never needs a model.
//   grounding — click / label / pointing by name. Needs a point on screen,
//               so it goes through the small fast vision model plus OCR
//               (see grounding.js). The vision model only runs when OCR
//               finds nothing.
//   frontier  — everything else. First configured provider wins, in this
//               order: Codex GPT-6 family, Gemini Live gemini-4-live,
//               OpenRouter google/gemini-4-neon, Vercel
//               gemini-4-neon-fast, Ollama local.
//
// Privacy mode (config.privacyMode) forces local / grounding-local only:
// a frontier task is downgraded to local with reason "privacy-mode", and
// grounding may only use a local vision model.
const { local } = require("./commands");
const { readKey, modelSettings, defaults } = require("./providers");
const { localModel } = require("./local-services");
const { loadMetrics, saveMetrics } = require("./metrics");

const FRONTIER_ORDER = ["chatgpt", "gemini", "openrouter", "vercel", "ollama"];
const FRONTIER_CHOICES = ["auto", ...FRONTIER_ORDER];
const DEFAULT_FRONTIER = "auto";
// Small fast vision model for grounding. qwen3-vl:2b-instruct is the Ollama
// default in providers.js; it runs on-device, so grounding stays local
// whenever Ollama has it installed.
const DEFAULT_GROUNDING_MODEL = defaults.ollama;

// Verbs that point at a named on-screen control. Checked only after the
// built-in matcher in commands.js has had its say, so "press ctrl+c",
// "click" (bare, at the cursor) and "open calculator" stay local and this
// only fires when there is a target name to find on screen.
const POINTING_RE =
  /^(?:click|double[ -]?click|right[ -]?click|tap|point (?:at|to)|find|select|show me|press)\s+(?:the\s+)?(.+?)\s*$/i;

function pointingTarget(text) {
  if (typeof text !== "string") return null;
  const match = POINTING_RE.exec(text.trim());
  if (!match) return null;
  const target = match[1]
    .replace(/\s+(?:button|tab|link|icon|menu|field|control)$/i, "")
    .trim();
  // A target has to be a name, not a sentence. Anything longer than a
  // control name is a job for the frontier model, not the pointer.
  if (target.length < 2 || target.length > 80) return null;
  return target;
}

function normalizeRouting(routing = {}) {
  const frontier = FRONTIER_CHOICES.includes(routing.frontier)
    ? routing.frontier
    : DEFAULT_FRONTIER;
  const groundingModel =
    typeof routing.groundingModel === "string" && routing.groundingModel.trim()
      ? routing.groundingModel.trim()
      : DEFAULT_GROUNDING_MODEL;
  return { frontier, groundingModel };
}

// Pure config patch, in saveConfig style: returns the next config with a
// validated config.routing, without touching anything else. providers.js
// saveConfig should call this (see the patch in the wiring notes); it is
// kept here so routing config can be tested without Electron or storage.
function withRoutingConfig(config, routing) {
  return {
    ...config,
    routing: normalizeRouting({ ...config.routing, ...routing }),
  };
}

// Build the availability map routeTask needs, through the existing key
// flow: env / saved keys via readKey, local models via localModel. storage
// is safeStorage in main.js; env defaults to process.env. No key material
// is returned, only whether each provider can be used and with which model.
function detectProviders(config, storage, env = process.env) {
  const hasKey = (id) => {
    try {
      return Boolean(readKey(id, config, storage, env));
    } catch {
      return false;
    }
  };
  const models = modelSettings(config, env);
  const chatgptModel =
    typeof config.models?.chatgpt === "string" ? config.models.chatgpt : "";
  // The ChatGPT slot is the GPT-6 family only: a pinned gpt-6 model, or
  // ChatGPT picked with no model pinned yet (Codex CLI picks its default).
  // A pinned non-gpt-6 model does not take this slot.
  const chatgptAvailable =
    chatgptModel.startsWith("gpt-6") ||
    (config.provider === "chatgpt" && !chatgptModel);
  return {
    chatgpt: {
      available: chatgptAvailable,
      model: chatgptModel.startsWith("gpt-6") ? chatgptModel : null,
    },
    gemini: { available: hasKey("gemini"), model: models.gemini },
    openrouter: { available: hasKey("openrouter"), model: models.openrouter },
    vercel: { available: hasKey("vercel"), model: models.vercel },
    ollama: {
      available: localModel(models.ollama),
      model: models.ollama,
    },
    minicpm: {
      available:
        config.provider === "minicpm" || Boolean(config.models?.minicpm),
      model: models.minicpm,
    },
  };
}

// Which vision model answers a grounding task. Local first (Ollama, then
// MiniCPM); the frontier provider's vision model only when no local one is
// configured and privacy mode is off. Returns nulls when nothing can see
// the screen.
function resolveGrounding(config, providers = {}) {
  const routing = normalizeRouting(config.routing);
  const privacy = !!config.privacyMode;
  const model = routing.groundingModel;
  if (localModel(model)) {
    if (providers.ollama?.available)
      return {
        provider: "ollama",
        model: providers.ollama.model || model,
        reason: "grounding-local",
      };
    if (providers.minicpm?.available)
      return {
        provider: "minicpm",
        model: providers.minicpm.model || model,
        reason: "grounding-local",
      };
  }
  if (!privacy) {
    const frontier = resolveFrontier(routing, providers);
    if (frontier.provider)
      return {
        provider: frontier.provider,
        model: frontier.model,
        reason: "grounding-frontier-vision",
      };
  }
  return { provider: null, model, reason: "no-grounding-model" };
}

function resolveFrontier(routing, providers = {}) {
  const want = routing.frontier || DEFAULT_FRONTIER;
  const order =
    want === "auto"
      ? FRONTIER_ORDER
      : [want, ...FRONTIER_ORDER.filter((id) => id !== want)];
  for (const id of order) {
    const entry = providers[id];
    if (entry?.available)
      return {
        provider: id,
        model: entry.model || null,
        reason:
          want === "auto"
            ? "first-configured"
            : id === want
              ? "configured-choice"
              : "fallback-after-" + want,
        ...(want !== "auto" && id !== want
          ? { fallback: true, wanted: want }
          : {}),
      };
  }
  return { provider: null, model: null, reason: "no-frontier-provider" };
}

// Pure route decision. Returns { tier, provider, model, reason, ... }:
//   tier "local"     — step is the built-in command to run (null when the
//                      task was downgraded by privacy mode and cannot run
//                      locally either; the caller should say so).
//   tier "grounding" — target is the control name to find; provider/model
//                      is the vision model to use when OCR finds nothing.
//   tier "frontier"  — provider/model is the strongest configured model;
//                      provider null means nothing is configured.
function routeTask(config, task, providers = {}) {
  const text = typeof task === "string" ? task : task?.text || "";
  const routing = normalizeRouting(config?.routing);
  const privacy = !!config?.privacyMode;

  const step = local(text, config?.language);
  if (step) {
    // "label <name>" is a built-in phrase, but its placeholder point
    // (500, 400) is not a location: the name still has to be found on
    // screen, so it routes to grounding, not local.
    if (step.action === "label")
      return {
        tier: "grounding",
        target: step.text,
        ...resolveGrounding(config, providers),
      };
    return {
      tier: "local",
      provider: null,
      model: null,
      step,
      reason: "built-in-command",
    };
  }

  const target = pointingTarget(text);
  if (target)
    return {
      tier: "grounding",
      target,
      ...resolveGrounding(config, providers),
    };

  if (privacy)
    return {
      tier: "local",
      provider: null,
      model: null,
      step: null,
      reason: "privacy-mode",
      wanted: "frontier",
      blocked: true,
    };
  return { tier: "frontier", ...resolveFrontier(routing, providers) };
}

// Log the chosen route in metrics.json, under `routes` (e.g.
// {"frontier:gemini": 3, "local": 12}), next to the samples metrics.js
// already keeps. io is the injectable { read, write } pair metrics.js uses,
// so tests can pass fakes. The route kind is a count, not a timing sample,
// so it does not go through recordSample.
function recordRoute(userData, route, io = {}) {
  const data = loadMetrics(userData, io.read);
  data.routes = data.routes || {};
  const key = route.tier + (route.provider ? ":" + route.provider : "");
  data.routes[key] = (data.routes[key] || 0) + 1;
  saveMetrics(userData, data, io.write);
  return data;
}

module.exports = {
  FRONTIER_ORDER,
  FRONTIER_CHOICES,
  DEFAULT_GROUNDING_MODEL,
  normalizeRouting,
  withRoutingConfig,
  detectProviders,
  resolveGrounding,
  resolveFrontier,
  pointingTarget,
  routeTask,
  recordRoute,
};
