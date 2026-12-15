// Speed workstream: 10 fps adaptive stream + parallel safe steps.
// All pure, no Electron, no timers: `now` is injected.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { FrameStream, frameHash, DEFAULT_MAX_FPS } = require("../app/stream");
const {
  runStepsParallel,
  isParallelSafe,
  PARALLEL_SAFE_ACTIONS,
} = require("../app/parallel");

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

test("stream default fps cap is 10", () => {
  const stream = new FrameStream({});
  assert.equal(stream.fps(), 10);
  assert.equal(DEFAULT_MAX_FPS, 10);
  assert.equal(stream.intervalMs, 100);
});

test("adaptive fps ramps up toward 10 when frames change every tick", () => {
  const stream = new FrameStream({ fps: 2 });
  assert.equal(stream.fps(), 2);
  // Distinct frame each tick, 600 ms apart: always past the gate.
  for (let i = 0; i < 12; i++)
    stream.tick(Buffer.from("moving-frame-" + i), 1000 + i * 600);
  assert.equal(stream.fps(), 10);
  assert.equal(stream.intervalMs, 100);
  assert.equal(stream.stats().sent, 12);
});

test("adaptive fps steps down toward 1 when the screen is static for 2s", () => {
  const stream = new FrameStream({ fps: 10 });
  const frame = Buffer.from("static-frame");
  stream.tick(frame, 1000); // first sighting: a change
  assert.equal(stream.fps(), 10);
  // Same frame every 500 ms. No step-down before 2 s of static.
  stream.tick(frame, 1500);
  stream.tick(frame, 2000);
  stream.tick(frame, 2500);
  assert.equal(stream.fps(), 10);
  // Past 2 s static: one step down per tick, 10 -> 1 over 9 ticks.
  for (let i = 0; i < 9; i++) stream.tick(frame, 3000 + i * 500);
  assert.equal(stream.fps(), 1);
  assert.equal(stream.intervalMs, 1000);
  assert.equal(stream.stats().sent, 1);
});

test("adaptive fps climbs back up after a static dip", () => {
  const stream = new FrameStream({ fps: 2 });
  const frame = Buffer.from("static-frame");
  stream.tick(frame, 1000);
  for (let i = 0; i < 6; i++) stream.tick(frame, 3000 + i * 500);
  assert.equal(stream.fps(), 1);
  for (let i = 0; i < 12; i++)
    stream.tick(Buffer.from("moving-again-" + i), 10000 + i * 1100);
  assert.equal(stream.fps(), 10);
});

test("dedupe still works: unchanged and gated frames are skipped", () => {
  const seen = [];
  const stream = new FrameStream({ fps: 2, onFrame: (b) => seen.push(b) });
  const a = Buffer.from("frame-one-aaaa");
  const b = Buffer.from("frame-two-bbbb");
  assert.equal(frameHash(a), frameHash(Buffer.from("frame-one-aaaa")));
  assert.notEqual(frameHash(a), frameHash(b));
  assert.equal(stream.tick(a, 1000), true);
  assert.equal(stream.tick(a, 1100), false); // unchanged
  assert.equal(stream.tick(b, 1200), false); // changed but inside 500 ms gate
  assert.equal(stream.tick(b, 1600), true);
  assert.deepEqual(stream.stats(), { sent: 2, skipped: 2 });
  assert.equal(seen.length, 2);
});

test("parallel safe steps run concurrently, cap 3, results in order", async () => {
  const steps = Array.from({ length: 6 }, (_, i) => ({
    action: "scroll",
    dy: 100 + i,
  }));
  let active = 0;
  let maxActive = 0;
  const started = Date.now();
  const results = await runStepsParallel(steps, async (step) => {
    active++;
    maxActive = Math.max(maxActive, active);
    await delay(20);
    active--;
    return "scrolled " + step.dy;
  });
  const elapsed = Date.now() - started;
  assert.deepEqual(results, [
    "scrolled 100",
    "scrolled 101",
    "scrolled 102",
    "scrolled 103",
    "scrolled 104",
    "scrolled 105",
  ]);
  assert.ok(maxActive > 1, "ran in parallel, maxActive=" + maxActive);
  assert.ok(maxActive <= 3, "cap is 3, maxActive=" + maxActive);
  // 6 x 20 ms sequential would be ~120 ms; two waves of 3 take ~40 ms.
  // The wall-clock bound is generous on purpose: under a loaded test run
  // the same code measured 158 ms (maxActive still proved concurrency),
  // so a tight bound flakes. Parallelism is proven by maxActive above.
  assert.ok(elapsed < 300, "parallel took " + elapsed + " ms");
});

test("parallel rejects click/type/press/open, allows scroll/label/screenshot", async () => {
  assert.equal(isParallelSafe({ action: "scroll" }), true);
  assert.equal(isParallelSafe({ action: "label" }), true);
  assert.equal(isParallelSafe({ action: "copy_region" }), true);
  assert.equal(isParallelSafe({ action: "click" }), false);
  assert.equal(isParallelSafe({ action: "type" }), false);
  assert.equal(isParallelSafe({ action: "press" }), false);
  assert.equal(isParallelSafe({ action: "open" }), false);
  assert.ok(PARALLEL_SAFE_ACTIONS.has("scroll"));
  for (const action of ["click", "type", "press", "open", "record"]) {
    await assert.rejects(
      runStepsParallel([{ action, text: "x" }], async () => "ran"),
      /cannot run in parallel/,
    );
  }
  // A safe batch with one unsafe step anywhere is rejected whole.
  await assert.rejects(
    runStepsParallel(
      [{ action: "scroll" }, { action: "click", x: 1, y: 1 }],
      async () => "ran",
    ),
    /Step 1 \(click\)/,
  );
});

test("parallel runs the rest when one step fails, then throws the first error", async () => {
  const ran = [];
  await assert.rejects(
    runStepsParallel(
      [{ action: "scroll" }, { action: "scroll" }, { action: "scroll" }],
      async (step, i) => {
        ran.push(i);
        if (i === 1) throw Error("scroll failed");
        return i;
      },
    ),
    /scroll failed/,
  );
  assert.deepEqual(ran.sort(), [0, 1, 2]);
});
