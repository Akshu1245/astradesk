// Real-time safety guard: runs before EVERY tool batch in main.js, not
// just as prompt text. A flagged step is never executed silently: the batch
// pauses, the reason is shown and logged, and the user must confirm before
// it runs. Local built-in commands that are already safe (scroll, open a
// known app, label) are never flagged.
const TERMINAL_APPS = new Set([
  "terminal",
  "console",
  "cmd",
  "powershell",
  "command prompt",
]);

// Text that looks like a secret being typed into a field.
const CREDENTIAL =
  /(password\s*[:=]|api[_-]?key\s*[:=]|secret\s*[:=]|bearer\s+[a-z0-9]|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/i;
// A destructive shell command typed as text.
const DESTRUCTIVE =
  /\brm\s+-[a-z]*r[a-z]*f\b|format\s+[a-z]:|del\s+\/s|\bshutdown\b|\bsudo\s+rm\b|\bmkfs\b/i;
// An instruction to send, publish, delete or commit something.
const COMMITTING =
  /\b(send this|submit (this|it|the form)|buy now|purchase|delete (this|all|the file|everything)|publish (this|it)|commit (and |\+ ?)?push|push (to|the))\b/i;

function classifyStep(step, steps = [], index = 0) {
  if (!step || typeof step !== "object") return null;
  const text = typeof step.text === "string" ? step.text : "";
  if (step.action === "open" && TERMINAL_APPS.has(text.trim().toLowerCase()))
    return "Terminal access needs confirmation";
  if (step.action === "type") {
    if (CREDENTIAL.test(text))
      return "Text looks like a credential — never type secrets";
    if (DESTRUCTIVE.test(text)) return "Destructive command needs confirmation";
    if (COMMITTING.test(text))
      return "Confirm before sending, publishing, deleting or committing";
  }
  if (step.action === "press" && /^(enter|return)$/i.test(text.trim())) {
    // Enter after a committing type in the same batch is the actual send.
    const earlier = steps.slice(0, index);
    if (earlier.some((s) => s.action === "type" && COMMITTING.test(s.text)))
      return "Confirm before sending, publishing, deleting or committing";
  }
  return null;
}

// Returns { blocked: [{ index, step, reason }], allowed: [steps] }.
// Blocked steps are paused, not dropped: the caller must confirm.
function checkBatch(steps) {
  const blocked = [];
  const allowed = [];
  for (const [index, step] of (steps || []).entries()) {
    const reason = classifyStep(step, steps, index);
    if (reason) blocked.push({ index, step, reason });
    else allowed.push(step);
  }
  return { blocked, allowed };
}

// Model-based check: askFn(steps) is an injected provider call returning
// { safe: boolean, reason?: string }. The model governs when it answers:
// unsafe blocks the whole batch with the model's reason, safe allows it.
// The rule-based check stays as the offline fallback, and it is also the
// fallback on any provider error or malformed verdict: a safety check must
// never block just because the provider is down, and must never allow
// blindly because the provider answered garbage. Every result carries
// `source` so the caller (and the log) can tell which layer decided.
async function checkBatchModel(steps, askFn) {
  const list = steps || [];
  const fallback = (source) => ({ ...checkBatch(list), source });
  if (typeof askFn !== "function") return fallback("rules");
  let verdict;
  try {
    verdict = await askFn(list);
  } catch {
    return fallback("rules (model unavailable)");
  }
  if (!verdict || typeof verdict.safe !== "boolean")
    return fallback("rules (model unavailable)");
  if (verdict.safe === false) {
    return {
      blocked: list.map((step, index) => ({
        index,
        step,
        reason: verdict.reason || "Model safety check blocked this batch",
      })),
      allowed: [],
      source: "model",
    };
  }
  return { blocked: [], allowed: list, source: "model" };
}
module.exports = {
  classifyStep,
  checkBatch,
  checkBatchModel,
  TERMINAL_APPS,
};
