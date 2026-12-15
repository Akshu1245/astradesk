// Offline-first / privacy mode. One toggle: local-only work (built-in
// commands plus local Ollama / Studio / MiniCPM) and every cloud provider is
// blocked before any key, prompt, frame or audio can leave the machine.
const { isCloudProvider, isLocalProvider } = require("./fallback");

function privacyOn(config) {
  return !!config.privacyMode;
}

// The provider actually allowed under the current config: in privacy mode a
// cloud primary is not allowed at all (null) — the caller
// (askWithFallback in main.js) picks the local fallback from the
// fallback chain instead, so this function must not guess one here.
function allowedProvider(config) {
  if (!privacyOn(config)) return config.provider || null;
  if (isLocalProvider(config.provider)) return config.provider;
  return null;
}

function blockedMessage(provider) {
  return (
    "Privacy mode is on: local only. " +
    (provider
      ? provider + " is a cloud provider and is blocked."
      : "No local provider is configured.") +
    " Turn privacy mode off in Settings or pick a local connection."
  );
}

function assertAllowed(config, provider) {
  if (privacyOn(config) && isCloudProvider(provider))
    throw Error(blockedMessage(provider));
}
module.exports = {
  privacyOn,
  allowedProvider,
  blockedMessage,
  assertAllowed,
};
