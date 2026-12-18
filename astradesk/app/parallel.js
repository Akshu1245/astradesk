// Parallel execution for independent, input-free steps only.
//
// Safe in parallel: scroll, label (and its mark siblings line/box), and
// copy_region (screenshot). These never move the pointer, type, press a
// key, or change app state, so their order relative to each other does not
// matter and they cannot fight over the cursor.
//
// Never in parallel: click, type, press, open, record, wait, move, or any
// unknown action. Those touch shared mutable state (pointer position,
// focused field, foreground app) and must stay sequential. A batch
// containing one is rejected outright instead of silently serialising it:
// the caller must split the plan, not hope the runner guessed right.
const PARALLEL_SAFE_ACTIONS = new Set([
  "scroll",
  "label",
  "line",
  "box",
  "copy_region",
]);

function isParallelSafe(step) {
  return !!step && PARALLEL_SAFE_ACTIONS.has(step.action);
}

// Run every step through exec(step, index) with at most `concurrency`
// (capped at 3) in flight. Results come back in input order, not finish
// order. If any step fails, the rest still run and the first error is
// thrown afterwards, so one bad scroll does not strand the others.
async function runStepsParallel(steps, exec, { concurrency = 3 } = {}) {
  const list = steps || [];
  for (const [i, step] of list.entries()) {
    if (!isParallelSafe(step))
      throw Error(
        "Step " +
          i +
          " (" +
          (step?.action ?? "unknown") +
          ") cannot run in parallel: only scroll, label and screenshot " +
          "steps are parallel-safe, never click, type, press or open.",
      );
  }
  const limit = Math.max(1, Math.min(3, Math.floor(concurrency) || 1));
  const results = new Array(list.length);
  let next = 0;
  let firstError = null;
  async function worker() {
    while (next < list.length) {
      const i = next++;
      try {
        results[i] = await exec(list[i], i);
      } catch (e) {
        if (!firstError) firstError = e;
        results[i] = undefined;
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, list.length) }, worker),
  );
  if (firstError) throw firstError;
  return results;
}
module.exports = { PARALLEL_SAFE_ACTIONS, isParallelSafe, runStepsParallel };
