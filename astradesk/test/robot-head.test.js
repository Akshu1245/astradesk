// Robot head (robot-heads@0.4.0, MIT, Fayaz Ahmed): vendored engine +
// plain-JS mount, square shape, AstraDesk colours, state map from real
// app signals only.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const {
  ROBOT_SHAPES,
  ROBOT_STATES,
  ROBOT_SHAPE,
  ROBOT_SIZE,
  ROBOT_COLORS,
  ROBOT_RETIRES_ORB,
  robotStateFor,
} = require("../app/robot-head");

test("robot head: route is vendor, not a React stack", () => {
  const pkg = JSON.parse(read("package.json"));
  // The package is recorded as a dependency (boss's `npm i robot-heads`),
  // but no React is installed: the engine was vendored, not mounted
  // through React. A bundler was never added either.
  assert.equal(pkg.dependencies["robot-heads"], "^0.4.0");
  assert.equal(pkg.dependencies.react, undefined);
  assert.equal(pkg.devDependencies.react, undefined);
  assert.doesNotMatch(read("package.json"), /vite|webpack|esbuild/);
  // The vendor script regenerates the engine from the installed package.
  assert.match(
    read("scripts/vendor-robot-head.js"),
    /"node_modules", "robot-heads", "dist", "index\.js"/,
  );
  assert.match(read("scripts/vendor-robot-head.js"), /mountRobotHead/);
});

test("robot head: vendored engine is framework-free + MIT-credited", () => {
  const engine = read("app/robot-head-engine.js");
  assert.match(engine, /robot-heads@0\.4\.0/);
  assert.match(engine, /MIT License/);
  assert.match(engine, /Copyright \(c\) 2026 Fayaz Ahmed/);
  assert.match(engine, /fayazara\/robot-heads/);
  assert.match(engine, /function mountRobotHead\(container, options\)/);
  assert.doesNotMatch(engine, /from "react"|require\("react"\)/);
  assert.doesNotMatch(engine, /jsx-runtime/);
  // The engine loads in node without touching the DOM: require() alone
  // must not throw, and must expose the mount + the shape/state lists.
  const loaded = require("../app/robot-head-engine");
  assert.equal(typeof loaded.mountRobotHead, "function");
  assert.deepEqual(loaded.robotHeadShapes, ROBOT_SHAPES);
  assert.deepEqual(loaded.robotHeadStates, ROBOT_STATES);
  // Vendored code keeps its upstream formatting: it is prettier-ignored.
  assert.match(read(".prettierignore"), /app\/robot-head-engine\.js/);
});

test("robot head: square shape, AstraDesk colours, orb retired", () => {
  assert.deepEqual(ROBOT_SHAPES, ["rectangle", "square", "circle", "hexagon"]);
  assert.deepEqual(ROBOT_STATES, [
    "idle",
    "thinking",
    "searching",
    "listening",
    "speaking",
    "working",
    "happy",
    "error",
    "sleeping",
  ]);
  // Square: biggest LED face at small size (shapes shot side by side in
  // robot-head-shapes-dark/light.png). Rectangle is wide but short,
  // circle's face is inset, hexagon's is the smallest.
  assert.equal(ROBOT_SHAPE, "square");
  assert.equal(ROBOT_SIZE, 112);
  assert.deepEqual(ROBOT_COLORS, {
    color: "#2456c8",
    trimColor: "#aebdd6",
    screenColor: "#e8f2ff",
  });
  assert.equal(ROBOT_RETIRES_ORB, true);
});

test("robot head: state map follows real signals, in priority order", () => {
  assert.equal(robotStateFor({}), "idle");
  assert.equal(robotStateFor({ voice: true }), "listening");
  assert.equal(robotStateFor({ busy: true }), "thinking");
  assert.equal(robotStateFor({ busy: true, hasReply: true }), "working");
  assert.equal(
    robotStateFor({ busy: true, statusText: "Labelling controls…" }),
    "searching",
  );
  assert.equal(
    robotStateFor({ busy: true, statusText: "Looking for the button…" }),
    "searching",
  );
  assert.equal(robotStateFor({ done: true }), "happy");
  assert.equal(robotStateFor({ paused: true }), "sleeping");
  assert.equal(robotStateFor({ failed: true }), "error");
  // Priority: failure beats pause, pause beats voice, voice beats done,
  // done beats busy.
  assert.equal(robotStateFor({ failed: true, paused: true }), "error");
  assert.equal(robotStateFor({ paused: true, voice: true }), "sleeping");
  assert.equal(robotStateFor({ voice: true, done: true }), "listening");
  assert.equal(robotStateFor({ done: true, busy: true }), "happy");
  // Unknown / empty input never invents a state.
  assert.equal(robotStateFor(), "idle");
  assert.equal(robotStateFor({ busy: true, statusText: "" }), "thinking");
});

test("robot head: mapping loads as a classic browser script too", () => {
  // Regression: a bare `module.exports = ...` throws in the renderer
  // (no `module` there), so the whole file failed to load, window.RobotHead
  // was never set, and syncRobotHead() silently returned — error, happy,
  // sleeping and searching never showed. Evaluate the file in a vm with
  // a window and no module, exactly like bar.html does.
  const vm = require("node:vm");
  const window = {};
  const context = vm.createContext({ window });
  vm.runInContext(read("app/robot-head.js"), context, {
    filename: "robot-head.js",
  });
  assert.equal(typeof window.RobotHead.robotStateFor, "function");
  assert.equal(window.RobotHead.robotStateFor({ failed: true }), "error");
  assert.equal(window.RobotHead.robotStateFor({ done: true }), "happy");
  assert.equal(window.RobotHead.ROBOT_SHAPE, "square");
});

test("robot head: stale pill and stop button cannot survive a state change", () => {
  const js = read("app/bar.js");
  // refresh() owns the pill reset when nothing is running: a pill that
  // kept saying "Listening" after voice ended was caught in a screenshot.
  // Busy with no task text shows the live progress line, else Working.
  assert.match(
    js,
    /else if \(busy && \/…\$\/\.test\(lastStatus\)\) setPill\(lastStatus, "working"\);/,
  );
  assert.match(
    js,
    /else if \(busy\)\n {4}setPill\(\n {6}\$\("answer"\)\.textContent\.trim\(\)\n {8}\? wording\?\.working \|\| "Working"\n {8}: "Thinking…",/,
  );
  assert.match(
    js,
    /else if \(!orbTask\) setPill\("AstraDesk ready", "idle"\);/,
  );
  // A new status retires a previous failure, and fail() raises the flag
  // after calling status() — otherwise a fallback that fails then
  // succeeds kept the error face through "Done".
  assert.match(
    js,
    /\/\/ A new status retires a previous failure[\s\S]*?agentFailed = false;/,
  );
  assert.match(
    js,
    /status\(cleanErrorMessage\(e\)\);\n {2}\/\/ Set after status/,
  );
  assert.match(js, /agentFailed = true;\n {2}\/\/ status\(\) just synced/);
  // status() updates the stop button too, not only refresh(): a task
  // that ended through status()/fail() left it visible while idle.
  assert.match(js, /\$\("pillStop"\)\.hidden = !busy && !voice;/);
});

test("robot head: wired into the bar from real signals", () => {
  const html = read("app/bar.html");
  assert.match(html, /<script src="robot-head-engine\.js"><\/script>/);
  assert.match(html, /<script src="robot-head\.js"><\/script>/);
  assert.match(html, /id="robotHead"/);
  const js = read("app/bar.js");
  assert.match(js, /mountRobotHead\("#robotHead"/);
  assert.match(js, /shape: "square"/);
  assert.match(js, /color: "#2456c8"/);
  assert.match(js, /function syncRobotHead\(\)/);
  assert.match(js, /robotStateFor\(\{/);
  // One driver only: setOrb() must not touch the head — the pill's
  // coarse "working" used to override sync's finer "thinking".
  assert.doesNotMatch(
    js,
    /function setOrb\(state\) \{[^}]*robotHead\.setState/,
  );
  // Every state-changing path re-syncs the head: refresh, status, fail,
  // and the busy IPC handler. "Done" reverts to idle after 2.5s.
  assert.match(js, /syncRobotHead\(\);\n\}/);
  assert.match(js, /agentFailed = true;/);
  assert.match(js, /happyTimer = setTimeout/);
  assert.match(js, /2500/);
  // The pill and the black agent cursor stay: the head replaces the
  // orb, not the whole presence.
  assert.match(html, /id="taskPill"/);
  assert.match(read("app/overlay.js"), /sky\.on\("cursor"/);
});

test("robot head: teach mode mounts it, clear destroys it", () => {
  const js = read("app/overlay.js");
  assert.match(js, /mountRobotHead\(host, \{/);
  assert.match(js, /shape: "square"/);
  assert.match(js, /state: "thinking"/);
  assert.match(js, /size: 64,/); // 48px read as a tilted speck under the ring
  assert.match(js, /antenna: false/);
  assert.match(js, /interactive: false/);
  // A replaced annotate must not leak its animation loop.
  assert.match(js, /clearTeachHead\(\)/);
  assert.match(js, /teachHead\.destroy\(\)/);
  assert.match(read("app/label.css"), /\.annotate \.robot-head-mark/);
  assert.doesNotMatch(read("app/label.css"), /\.alfred-mark/);
});
