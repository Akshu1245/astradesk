// Skydive-beating features: live stream dedupe, start-while-talking,
// real-time safety guard, mouse speed, planner + verifier, task memory,
// speed metrics. All pure modules, no Electron, no network.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {
  FrameStream,
  frameHash,
  changed,
  chooseScale,
} = require("../app/stream");
const { checkBatch, classifyStep } = require("../app/safety");
const { mouseSpeed, framesFor, settleFor } = require("../app/mouse-speed");
const { earlyStep, isSafeEarly } = require("../app/early");
const { splitRequest, planRequest, runPlan } = require("../app/planner");
const {
  rememberTask,
  recallTask,
  normalize,
  listTasks,
} = require("../app/task-memory");
const {
  recordSample,
  recordTask,
  recordSafetyBlock,
  summary,
  median,
} = require("../app/metrics");
const { local } = require("../app/commands");

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-skydive-"));

test("stream forwards only changed frames, at most the configured fps", () => {
  const seen = [];
  const stream = new FrameStream({ fps: 2, onFrame: (b) => seen.push(b) });
  const a = Buffer.from("frame-one-aaaa");
  const b = Buffer.from("frame-two-bbbb");
  assert.equal(frameHash(a), frameHash(Buffer.from("frame-one-aaaa")));
  assert.notEqual(frameHash(a), frameHash(b));
  assert.equal(changed(frameHash(a), frameHash(a)), false);
  assert.equal(changed(frameHash(a), frameHash(b)), true);
  assert.equal(stream.tick(a, 1000), true);
  assert.equal(stream.tick(a, 1100), false); // unchanged
  assert.equal(stream.tick(b, 1200), false); // changed but inside 500 ms gate
  assert.equal(stream.tick(b, 1600), true);
  assert.deepEqual(stream.stats(), { sent: 2, skipped: 2 });
  assert.equal(chooseScale(3840, 2160), 1440 / 3840);
  assert.equal(chooseScale(800, 600), 1);
});

test("start-while-talking starts safe locals early, never type/press/click", () => {
  assert.deepEqual(earlyStep("open calculator", local), {
    action: "open",
    text: "calculator",
  });
  assert.deepEqual(earlyStep("scroll down", local), {
    action: "scroll",
    dy: 600,
  });
  assert.equal(earlyStep("type hello", local), null);
  assert.equal(earlyStep("press primary+t", local), null);
  assert.equal(earlyStep("click", local), null);
  assert.equal(earlyStep("open", local), null); // one word: not a command yet
  assert.equal(earlyStep("open calc", local), null); // half a word: waits
  assert.equal(isSafeEarly("type"), false);
  assert.equal(isSafeEarly("open"), true);
});

test("safety guard blocks terminal, credentials, destructive and send steps", () => {
  assert.match(classifyStep({ action: "open", text: "terminal" }), /Terminal/);
  assert.match(
    classifyStep({ action: "type", text: "api_key=sk-live-123" }),
    /credential/,
  );
  assert.match(
    classifyStep({ action: "type", text: "rm -rf /home/user" }),
    /Destructive/,
  );
  assert.match(
    classifyStep({ action: "type", text: "please delete this file" }),
    /Confirm/,
  );
  assert.equal(classifyStep({ action: "type", text: "Hello world" }), null);
  assert.equal(classifyStep({ action: "scroll", dy: 600 }), null);
  assert.equal(classifyStep({ action: "click", x: 10, y: 20 }), null);
  // Enter after a committing type in the same batch is the send itself.
  const batch = [
    { action: "type", text: "please send this message" },
    { action: "press", text: "enter" },
  ];
  const { blocked, allowed } = checkBatch(batch);
  assert.equal(blocked.length, 2);
  assert.equal(allowed.length, 0);
  assert.deepEqual(checkBatch([{ action: "scroll", dy: 100 }]).blocked, []);
});

test("mouse speed maps to real animation frames and settle times", () => {
  assert.equal(mouseSpeed("fast"), "fast");
  assert.equal(mouseSpeed("bogus"), "normal");
  assert.equal(mouseSpeed("normal", true), "slow"); // old slow checkbox wins
  assert.equal(framesFor("slow"), 16);
  assert.equal(framesFor("normal"), 4);
  assert.equal(framesFor("fast"), 1);
  assert.equal(settleFor("slow"), 250);
  assert.equal(settleFor("normal"), 55);
  assert.equal(settleFor("fast"), 15);
});

test("planner splits on then, keeps model steps, retries once then aborts", async () => {
  assert.deepEqual(splitRequest("open calculator then type 2+2"), [
    "open calculator",
    "type 2+2",
  ]);
  assert.deepEqual(splitRequest("scroll down; open notes"), [
    "scroll down",
    "open notes",
  ]);
  const plan = planRequest("open calculator then type 2+2", (t) => local(t));
  assert.equal(plan.steps[0].source, "local");
  assert.equal(plan.steps[1].source, "local");
  const modelPlan = planRequest("find the invoice for Acme", () => undefined);
  assert.equal(modelPlan.steps[0].action, "model");
  // Verify fails once, retry succeeds.
  let calls = 0;
  const ok = await runPlan(
    { steps: [{ action: "open", text: "calculator" }] },
    async () => calls++,
    async () => calls > 1,
  );
  assert.equal(ok.ok, true);
  assert.equal(calls, 2);
  // Verify fails twice: abort with a reason, no silent click.
  const bad = await runPlan(
    { steps: [{ action: "click", x: 1, y: 1 }] },
    async () => "clicked",
    async () => false,
  );
  assert.equal(bad.ok, false);
  assert.match(bad.reason, /Verification failed after retry/);
  assert.equal(bad.failedAt, 0);
});

test("task memory remembers, replays repeats, never replays failures", () => {
  const dir = tmp();
  assert.equal(normalize("Please, open calculator!"), "open calculator");
  // Wake words strip to the same key: "hey astradesk" is this product's
  // wake word (the old "open sky" is kept only for legacy memories).
  assert.equal(normalize("Hey AstraDesk, open calculator"), "open calculator");
  assert.equal(normalize("astradesk open calculator"), "open calculator");
  assert.equal(normalize("Hey Astra, open calculator"), "open calculator");
  assert.equal(normalize("open sky open calculator"), "open calculator");
  assert.equal(recallTask(dir, "do that again"), null);
  rememberTask(dir, "open calculator then type 2+2", [
    { action: "open", text: "calculator" },
  ]);
  assert.deepEqual(recallTask(dir, "open calculator then type 2+2").steps, [
    { action: "open", text: "calculator" },
  ]);
  assert.deepEqual(recallTask(dir, "do that again").steps, [
    { action: "open", text: "calculator" },
  ]);
  assert.deepEqual(recallTask(dir, "same as yesterday").steps, [
    { action: "open", text: "calculator" },
  ]);
  assert.equal(recallTask(dir, "open notes"), null);
  assert.equal(listTasks(dir).length, 1);
  assert.equal(recallTask(dir, "open calculator then type 2+2").uses, 1);
});

test("metrics record real samples and summarise median/p95 honestly", () => {
  const dir = tmp();
  assert.equal(summary(dir).perKind.frame.median, null);
  for (const ms of [10, 20, 30, 40, 100]) recordSample(dir, "frame", ms);
  recordSample(dir, "bogus", 5);
  recordSample(dir, "action", -1);
  const s = summary(dir);
  assert.equal(s.perKind.frame.count, 5);
  assert.equal(s.perKind.frame.median, 30);
  assert.equal(s.perKind.frame.p95, 100);
  assert.equal(s.perKind.frame.mean, 40);
  assert.equal(s.perKind.ocr.count, 0);
  recordTask(dir);
  recordTask(dir);
  recordSafetyBlock(dir);
  assert.equal(summary(dir).tasksCompleted, 2);
  assert.equal(summary(dir).safetyBlocks, 1);
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 3);
});
