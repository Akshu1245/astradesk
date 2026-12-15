// Provider fallback chain. When the primary provider fails, the next
// configured provider is tried automatically and the bar says so. Local
// providers (Ollama / Studio / MiniCPM) need no key; cloud providers need
// one saved or in the environment. ChatGPT subscription is not auto-tried:
// it needs an interactive sign-in, so it can only ever be the primary.
const { readKey } = require("./providers");

const CLOUD_PROVIDERS = ["gemini", "api", "openrouter", "vercel", "custom"];
const LOCAL_PROVIDERS = ["ollama", "studio", "minicpm"];
const LOCAL_MODEL_CONFIGURED = (config) =>
  Boolean(config.models?.ollama || config.models?.studio);

function isLocalProvider(id) {
  return LOCAL_PROVIDERS.includes(id);
}
function isCloudProvider(id) {
  return CLOUD_PROVIDERS.includes(id);
}

function hasKey(id, config, storage, env = process.env) {
  try {
    return Boolean(readKey(id, config, storage, env));
  } catch {
    return false;
  }
}

// Ordered chain: primary first, then every other usable provider. A provider
// is usable when it has a key (cloud) or a configured local model.
function fallbackChain(primary, config, storage, env = process.env) {
  const chain = [primary];
  const push = (id) => {
    if (!chain.includes(id)) chain.push(id);
  };
  for (const id of CLOUD_PROVIDERS)
    if (id !== primary && hasKey(id, config, storage, env)) push(id);
  for (const id of LOCAL_PROVIDERS)
    if (id !== primary && LOCAL_MODEL_CONFIGURED(config)) push(id);
  return chain;
}

// Try each provider in order with attempt(provider). onFallback(provider,
// error) is called before each retry. Resolves with the first success or
// throws the last error when every provider failed.
async function withFallback(chain, attempt, onFallback) {
  let lastError;
  for (const [i, provider] of chain.entries()) {
    try {
      return await attempt(provider);
    } catch (e) {
      lastError = e;
      if (i < chain.length - 1) onFallback?.(provider, e);
    }
  }
  throw lastError;
}
module.exports = {
  CLOUD_PROVIDERS,
  LOCAL_PROVIDERS,
  isLocalProvider,
  isCloudProvider,
  fallbackChain,
  withFallback,
};
