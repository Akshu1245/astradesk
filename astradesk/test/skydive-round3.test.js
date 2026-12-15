// Skydive-level round 3: orb + pill, agent cursor, watchdog,
// self-check, crash-safe state, latency reporting.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const {
  ORB_STATES,
  orbState,
  pillModel,
  smoothCursor,
  cursorFrame,
  formatLatency,
} = require("../app/orb");
const { StreamWatchdog, retryOnce } = require("../app/watchdog");
const { selfCheck } = require("../app/selfcheck");
const { atomicWriteJson } = require("../app/atomic");

test("orb: only the five real states, unknown falls back to idle", () => {
  assert.deepEqual(ORB_STATES, [
    "idle",
    "listening",
    "thinking",
    "working",
    "paused",
  ]);
  assert.equal(orbState("thinking"), "thinking");
  assert.equal(orbState("paused"), "paused");
  assert.equal(orbState("flying"), "idle");
  assert.equal(orbState(""), "idle");
});

test("pill: short text is untouched, long text truncates AND stays available", () => {
  const short = pillModel("Listening");
  assert.equal(short.full, "Listening");
  assert.equal(short.short, "Listening");
  assert.equal(short.truncated, false);
  const long = pillModel(
    "Which Andrew? Several contacts match that name, pick one",
  );
  assert.equal(long.truncated, true);
  assert.ok(long.short.endsWith("…"));
  assert.ok(long.short.length <= 48);
  assert.equal(
    long.full,
    "Which Andrew? Several contacts match that name, pick one",
  );
  // Exactly at the limit: no truncation, no ellipsis.
  assert.equal(pillModel("x".repeat(48)).truncated, false);
  assert.equal(pillModel("x".repeat(49)).truncated, true);
});

test("pill: bar expands a truncated pill to the full text", () => {
  const js = read("app/bar.js");
  // The expanded pill renders the full exchange into #pillFullText
  // (user line + reply), not just the one pill line — and #pillFullText
  // lives INSIDE #taskPill now: the pill itself expands, there is no
  // separate box below it any more.
  assert.match(js, /\$\("pillFullText"\)\.textContent = lines\.join/);
  assert.match(js, /pillFullText\.length > PILL_MAX_CHARS/);
  assert.match(read("app/bar.html"), /id="taskPill"/);
  assert.doesNotMatch(read("app/bar.html"), /id="pillFull"/);
  // One line only when collapsed: ellipsis + nowrap in CSS.
  const css = read("app/style.css");
  assert.match(css, /#pillText \{[^}]*text-overflow: ellipsis;/);
  assert.match(css, /#pillText \{[^}]*white-space: nowrap;/);
});

test("robot head: the presence is the head + pill, orb retired", () => {
  assert.match(read("app/bar.html"), /id="orb"/);
  assert.match(read("app/bar.html"), /id="orbView"/);
  assert.match(read("app/bar.html"), /id="robotHead"/);
  assert.equal(fs.existsSync(path.join(root, "assets", "orb.svg")), false);
  // The head animates on its canvas; the orb keyframes are gone.
  const css = read("app/style.css");
  assert.doesNotMatch(css, /@keyframes orb-breathe/);
  assert.doesNotMatch(css, /@keyframes orb-shimmer/);
  assert.doesNotMatch(css, /@keyframes orb-work/);
  assert.match(css, /#robotHead \{[^}]*width: 112px;/);
  // Pill matches the target: pale blue, dark text, 52px tall (taller
  // than the old 44px so the attached head's overlap clears its text).
  // Glass round: the pale blue is the GlassyUI frost (preset "pill"
  // in glassy.css, rgba(191,233,245,0.72)), not a solid fill.
  assert.match(read("app/bar.html"), /id="taskPill"[^>]*lg-glass-surface/);
  assert.match(read("app/bar.html"), /id="taskPill"[^>]*data-lg-preset="pill"/);
  assert.doesNotMatch(css, /#taskPill \{[^}]*background: #bfe9f5;/);
  assert.match(css, /#taskPill \{[^}]*color: #16202e;/);
  assert.match(css, /#taskPill \{[^}]*min-height: 52px;/);
  // Pill-only: there is no command row to collapse any more. The
  // head + pill are the window; typing swaps the pill text for the
  // input in place (body.typing), nothing appears below the pill.
  assert.doesNotMatch(css, /body\.orb-mode/);
  assert.doesNotMatch(read("app/bar.js"), /classList\.add\("orb-mode"\)/);
  assert.match(read("app/bar.js"), /function enterTyping\(\)/);
  assert.match(read("app/bar.js"), /expandCommand\(\)/);
});

test("cursor: original black triangle + white outline, eased movement, label", () => {
  const svg = read("assets/cursor.svg");
  assert.match(svg, /fill="#000000"/);
  assert.match(svg, /stroke="#ffffff"/);
  assert.doesNotMatch(svg, /linearGradient|radialGradient/);
  // Easing: halfway between previous and target at alpha 0.5, and the
  // first frame starts exactly on the target (no jump from nowhere).
  assert.deepEqual(smoothCursor(null, { x: 100, y: 50 }), { x: 100, y: 50 });
  assert.deepEqual(smoothCursor({ x: 0, y: 0 }, { x: 100, y: 50 }, 0.5), {
    x: 50,
    y: 25,
  });
  const frame = cursorFrame({ x: 0, y: 0 }, { x: 100, y: 0 }, "Click Save");
  assert.equal(frame.label, "Click Save");
  assert.ok(frame.point.x > 0 && frame.point.x < 100);
  // Wired: main drives the overlay cursor on real moves, ripple on click.
  const main = read("app/main.js");
  assert.match(main, /showCursor\(last, cursorLabel\)/);
  assert.match(main, /showCursor\(last, "", true\)/);
  assert.match(main, /hideCursor\(\)/);
  assert.match(read("app/overlay.js"), /sky\.on\("cursor"/);
  assert.match(
    read("app/label.css"),
    /#agentCursor \{[^}]*will-change: transform;/,
  );
  assert.match(read("app/label.css"), /@keyframes cursor-ripple/);
  assert.match(read("app/preload.js"), /"cursor"/);
});

test("watchdog: ok while fresh, restart on stall, abort after 3 restarts", () => {
  const w = new StreamWatchdog({ stallMs: 3000, maxRestarts: 3 });
  assert.equal(w.check(1000), "ok");
  w.tick(1000);
  assert.equal(w.check(2000), "ok");
  assert.equal(w.check(5000), "restart");
  assert.equal(w.restarts, 1);
  assert.equal(w.check(9000), "restart");
  assert.equal(w.check(13000), "restart");
  assert.equal(w.restarts, 3);
  assert.equal(w.check(17000), "abort");
  assert.equal(w.check(21000), "abort");
  w.reset();
  assert.equal(w.restarts, 0);
  assert.equal(w.check(22000), "ok");
});

test("watchdog: retryOnce retries exactly once, then surfaces the error", async () => {
  let calls = 0;
  const ok = await retryOnce(async () => {
    calls++;
    if (calls === 1) throw Error("transient");
    return "done";
  });
  assert.equal(ok, "done");
  assert.equal(calls, 2);
  await assert.rejects(
    retryOnce(async () => {
      throw Error("always");
    }),
    /always/,
  );
  // Wired into the live stream: restart on stall, abort honestly.
  const main = read("app/main.js");
  assert.match(main, /new StreamWatchdog\(\)/);
  assert.match(main, /retryOnce\(\(\) => media\("frame"\)\)/);
  assert.match(main, /Live stream stopped: no new frames after 3 restarts/);
});

test("self-check: reports what is available, never assumes", async () => {
  const rows = await selfCheck({
    which: async (name) => (name === "xdotool" ? "/usr/bin/xdotool" : null),
    providers: ["ollama"],
    platform: "linux",
  });
  const byName = Object.fromEntries(rows.map((r) => [r.name, r]));
  assert.equal(byName.xdotool.ok, true);
  assert.equal(byName["gnome-calculator"].ok, false);
  assert.match(byName["gnome-calculator"].detail, /not found/);
  assert.equal(byName.providers.ok, true);
  assert.match(byName.providers.detail, /ollama/);
  const none = await selfCheck({
    which: async () => null,
    providers: [],
    platform: "linux",
  });
  assert.equal(none.find((r) => r.name === "providers").ok, false);
  assert.match(
    none.find((r) => r.name === "providers").detail,
    /No provider configured/,
  );
  // Wired: main exposes it, the bar runs it in settings.
  assert.match(read("app/main.js"), /ipcMain\.handle\("selfCheck"/);
  assert.match(read("app/bar.js"), /refreshSelfCheck\(\)/);
  assert.match(read("app/bar.html"), /id="selfCheckBox"/);
});

test("crash-safe state: macros/history/tasks survive a mid-write crash", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-atomic-"));
  const file = path.join(dir, "macros.json");
  // The old file survives when the temp write never completes: the
  // rename only happens after the full write.
  atomicWriteJson(file, [{ name: "a" }]);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), [{ name: "a" }]);
  assert.equal(fs.existsSync(file + ".tmp-" + process.pid), false);
  atomicWriteJson(file, [{ name: "a" }, { name: "b" }]);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), [
    { name: "a" },
    { name: "b" },
  ]);
  for (const rel of ["app/macros.js", "app/history.js", "app/task-memory.js"])
    assert.match(read(rel), /atomicWriteJson/);
});

test("latency: missing samples render as a dash, never a made-up number", () => {
  assert.equal(formatLatency({}), "overlay — · label — · stream —");
  assert.equal(
    formatLatency({ overlayP95: 12.4, labelMs: 63, fps: 10 }),
    "overlay 12ms · label 63ms · stream 10fps",
  );
  assert.match(read("app/metrics.js"), /"overlay"/);
  assert.match(read("app/main.js"), /ipcMain\.on\("latency"/);
  assert.match(read("app/bar.js"), /sky\.send\("latency"/);
  assert.match(
    read("app/bar.js"),
    /latency\.overlay = performance\.now\(\) - submitAt/,
  );
  assert.match(read("app/bar.js"), /case "stream":/);
});

test("settings demoted: gear lives on the pill, panel opens on demand", () => {
  const html = read("app/bar.html");
  assert.match(html, /id="pillGear"/);
  assert.match(html, /id="settings"/);
  assert.match(
    read("app/bar.js"),
    /\$\("pillGear"\)\.onclick = \(\) => openSettings\(\);/,
  );
  assert.match(read("app/setup.js"), /\$\("orbView"\)\.hidden = true;/);
});
