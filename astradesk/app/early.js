// Start-while-talking: a partial transcript may already be a complete,
// safe local command ("open calculator", "scroll down"). Start that step
// now instead of waiting for the utterance to finish. Gated to safe local
// steps only: open, scroll, label, screenshot. Never type, press or click
// early — those need the full utterance and a verified target.
const { local } = require("./commands");

const SAFE_EARLY = new Set(["open", "scroll", "label", "copy_region"]);

function isSafeEarly(action) {
  return SAFE_EARLY.has(action);
}

// Returns the local step for a partial transcript, or null. The partial
// must be at least two words and must already match a built-in command
// exactly; a half-typed word cannot match, so it waits.
function earlyStep(partial, match = local) {
  const text = String(partial || "").trim();
  if (!text || text.split(/\s+/).length < 2) return null;
  let step;
  try {
    step = match(text);
  } catch {
    return null;
  }
  if (!step || !isSafeEarly(step.action)) return null;
  return step;
}
module.exports = { SAFE_EARLY, isSafeEarly, earlyStep };
