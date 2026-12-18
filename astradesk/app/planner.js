// Planner + verifier loop: split one request into ordered steps, execute
// them, re-read the screen after each step, retry once on a mismatch, and
// abort with a clear reason instead of clicking on silently. Pure: the
// caller injects exec (runs one step) and verify (returns true when the
// screen shows what the step should have done).
//
// Verification is REQUIRED on every step, never optional: if the caller
// passes no verify, defaultVerify runs instead. For click/type/scroll/press
// it requires the frame hash to have changed when the executor supplies
// before/after hashes (a step that changed nothing visible did not do its
// job); without hash evidence a successful exec result is accepted.
// Label/open/model steps are accepted only when the step returned ok
// (a non-null result whose .ok is not false). Every step is recorded in
// the returned `records` as { step, attempt, verified, ms }.
function defaultVerify(step, result) {
  if (result == null || result.ok === false) return false;
  if (["click", "type", "scroll", "press"].includes(step.action)) {
    if (result.before != null && result.after != null)
      return result.before !== result.after;
  }
  return true;
}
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

// Run a plan. Returns { ok, completed, failedAt, reason, records } where
// records[i] is { step, attempt, verified, ms } for step i: attempt is how
// many tries it took (1 or 2), verified is whether it passed, ms is the
// wall time spent on that step including its retry.
async function runPlan(plan, exec, verify) {
  const check = typeof verify === "function" ? verify : defaultVerify;
  const records = [];
  let completed = 0;
  for (const [i, step] of plan.steps.entries()) {
    const started = Date.now();
    let result;
    let ok = false;
    let attempts = 0;
    for (let attempt = 0; attempt < 2; attempt++) {
      attempts = attempt + 1;
      result = await exec(step, attempt);
      ok = await check(step, result);
      if (ok) break;
    }
    records.push({
      step,
      attempt: attempts,
      verified: ok,
      ms: Date.now() - started,
    });
    if (!ok)
      return {
        ok: false,
        completed,
        failedAt: i,
        reason:
          "Verification failed after retry: " +
          (step.text || step.action) +
          " did not change the screen as expected. Stopped.",
        records,
      };
    completed++;
  }
  return { ok: true, completed, failedAt: -1, reason: "", records };
}
module.exports = { splitRequest, planRequest, runPlan, defaultVerify };
