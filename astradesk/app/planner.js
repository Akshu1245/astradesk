// Planner + verifier loop: split one request into ordered steps, execute
// them, re-read the screen after each step, retry once on a mismatch, and
// abort with a clear reason instead of clicking on silently. Pure: the
// caller injects exec (runs one step) and verify (returns true when the
// screen shows what the step should have done).
function splitRequest(input) {
  return String(input || "")
    .split(/\s+(?:and\s+)?then\s+|\s*;\s*|,\s*then\s+/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

// A segment that matches a built-in local command is a local step; anything
// else is a model step (needs a screenshot + a model call). No guessing:
// an unresolvable segment stays a model step, never a fabricated click.
function planRequest(input, match) {
  const steps = [];
  for (const text of splitRequest(input)) {
    let step = null;
    try {
      step = match(text);
    } catch {
      step = null;
    }
    steps.push(
      step
        ? { ...step, source: "local", text: step.text ?? text }
        : { action: "model", text, source: "model" },
    );
  }
  return { steps };
}

// Run a plan. verify(step, result) may be omitted (then every step is
// accepted). Returns { ok, completed, failedAt, reason }.
async function runPlan(plan, exec, verify) {
  let completed = 0;
  for (const [i, step] of plan.steps.entries()) {
    let result;
    let ok = false;
    for (let attempt = 0; attempt < 2; attempt++) {
      result = await exec(step, attempt);
      if (!verify) {
        ok = true;
        break;
      }
      ok = await verify(step, result);
      if (ok) break;
    }
    if (!ok)
      return {
        ok: false,
        completed,
        failedAt: i,
        reason:
          "Verification failed after retry: " +
          (step.text || step.action) +
          " did not change the screen as expected. Stopped.",
      };
    completed++;
  }
  return { ok: true, completed, failedAt: -1, reason: "" };
}
module.exports = { splitRequest, planRequest, runPlan };
