// Rebuild fixes and new features: keys, validation, Linux driver, shared
// tables, fuzzy matching, macros, history/cost guard, fallback, privacy,
// pointing re-verify, and the extended offline phrasebook.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { parseChord } = require("../app/keys");
const { validate, local } = require("../app/commands");
const { linux, chord } = require("../app/linux");
const { programs, linuxCommand, desktopTarget } = require("../app/apps");
const { cleanErrorMessage } = require("../app/errors");
const { fuzzyMatch } = require("../app/fuzzy");
const {
  loadMacros,
  createMacro,
  deleteMacro,
  parseMacro,
} = require("../app/macros");
const {
  recordCall,
  failedStepSummary,
  loadHistory,
  callsToday,
  totalCallsToday,
  capBlocked,
} = require("../app/history");
const { fallbackChain, withFallback } = require("../app/fallback");
const { privacyOn, assertAllowed } = require("../app/privacy");
const { reverifyPoint } = require("../app/pointing");
const phrases = require("../app/phrases.json");

test("parseChord accepts known chords and names the bad part", () => {
  assert.deepEqual(parseChord("primary+shift+t"), {
    mods: ["primary", "shift"],
    key: "t",
  });
  assert.deepEqual(parseChord("meta+["), { mods: ["meta"], key: "[" });
  for (const bad of [
    "",
    "primary+",
    "+t",
    "ctrl+alt+shift+meta+primary+t",
    "super+t",
    "primary+banana",
    "primary+ctrl",
    "cmd+t",
  ])
    assert.throws(() => parseChord(bad), /Invalid shortcut/, bad);
});

test("validate rejects malformed chords and bare clicks", () => {
  for (const text of [
    "primary+",
    "hyper+t",
    "primary+?",
    "ctrl+alt+shift+meta+primary+x",
  ])
    assert.throws(
      () => validate([{ action: "press", text }]),
      /Invalid shortcut/,
      text,
    );
  validate([{ action: "press", text: "primary+." }]);
  for (const action of ["click", "double_click", "right_click"]) {
    assert.throws(
      () => validate([{ action }]),
      /Click needs coordinates/,
      action,
    );
    assert.throws(
      () => validate([{ action, x: 10 }]),
      /Click needs coordinates/,
      action,
    );
  }
  validate([{ action: "click", x: 10, y: 20 }]);
});

test("Linux click uses its coordinates and press does not mutate modifiers", async () => {
  const hypr = {
    HYPRLAND_INSTANCE_SIGNATURE: "test",
    WAYLAND_DISPLAY: "wayland-1",
  };
  const calls = [];
  const driver = linux(hypr, async (...args) => {
    calls.push(args);
    return "ok";
  });
  await driver.click({ x: 120, y: 80 }, "left", 1);
  await driver.press("meta+shift+enter");
  await driver.press("primary+shift+v");
  assert.deepEqual(calls, [
    ["hyprctl", ["dispatch", "hl.dsp.cursor.move({ x = 120, y = 80 })"]],
    ["wlrctl", ["pointer", "click", "left"]],
    [
      "wtype",
      [
        "-M",
        "logo",
        "-M",
        "shift",
        "-k",
        "Return",
        "-m",
        "shift",
        "-m",
        "logo",
      ],
    ],
    [
      "wtype",
      ["-M", "ctrl", "-M", "shift", "-k", "v", "-m", "shift", "-m", "ctrl"],
    ],
  ]);
  // Bare click (no coordinates) still works from the local path: act()
  // resolves it to the live cursor before validation.
  const calls2 = [];
  const driver2 = linux(hypr, async (...args) => {
    calls2.push(args);
    return "ok";
  });
  await driver2.click(undefined, "right", 1);
  assert.deepEqual(calls2, [["wlrctl", ["pointer", "click", "right"]]]);
});

test("Linux typing reads real X11 key state and returns false with none", async () => {
  const x11 = {};
  const held = linux(x11, async (file, args) => {
    if (file === "xinput" && args[0] === "list")
      return "⎜   ↳ AT keyboard\tid=11\t[slave  keyboard (3)]\n";
    if (file === "xinput" && args[0] === "--query-state")
      return "key[24]=down\nkey[25]=up\n";
    throw Error("unexpected " + file);
  });
  assert.equal(await held.typing(), true);
  const idle = linux(x11, async (file, args) => {
    if (file === "xinput" && args[0] === "list")
      return "⎜   ↳ AT keyboard\tid=11\t[slave  keyboard (3)]\n";
    return "key[24]=up\n";
  });
  assert.equal(await idle.typing(), false);
  const noXinput = linux(x11, async () => {
    const e = Error("nope");
    e.code = "ENOENT";
    throw e;
  });
  assert.equal(await noXinput.typing(), false);
});

test("one app table feeds every platform view", () => {
  assert.deepEqual(programs.calendar, ["Calendar", "outlookcal:"]);
  assert.deepEqual(linuxCommand("files"), ["xdg-open", os.homedir()]);
  assert.deepEqual(linuxCommand("browser"), [
    "xdg-open",
    "https://www.google.com",
  ]);
  assert.equal(linuxCommand("nope"), null);
  assert.equal(desktopTarget("calculator", "darwin"), "Calculator");
  assert.equal(desktopTarget("calculator", "win32"), "calc.exe");
  assert.equal(desktopTarget("nope", "win32"), null);
  assert.equal(desktopTarget("constructor", "win32"), null);
  // linux chord still maps through the shared parser.
  assert.deepEqual(chord("meta+enter"), { mods: ["super"], key: "Return" });
});

test("error prefix stripping is one helper", () => {
  assert.equal(
    cleanErrorMessage(
      Error("Error invoking remote method 'save': Error: boom"),
    ),
    "boom",
  );
  assert.equal(cleanErrorMessage(Error("plain")), "plain");
  assert.equal(cleanErrorMessage("raw"), "raw");
});

test("fuzzy local matching tolerates typos but not ambiguity", () => {
  assert.deepEqual(local("opne calculator"), {
    action: "open",
    text: "calculator",
  });
  assert.deepEqual(local("scrol down"), { action: "scroll", dy: 600 });
  assert.deepEqual(local("open calculatr"), {
    action: "open",
    text: "calculator",
  });
  // Two apps one edit apart must not guess.
  assert.equal(
    fuzzyMatch("open x", [
      { phrase: "open a", step: 1 },
      { phrase: "open b", step: 2 },
    ]),
    null,
  );
  assert.equal(local("open calendar and find lunch"), undefined);
  assert.deepEqual(local("please open the calendar"), {
    action: "open",
    text: "calendar",
  });
});

test("macros parse, persist and delete locally", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-macros-"));
  const parse = (text) => local(text, "en");
  assert.deepEqual(loadMacros(dir), []);
  const created = createMacro(
    dir,
    "Morning",
    ["open calculator", "click 500 400"],
    parse,
  );
  assert.equal(created.error, undefined);
  assert.equal(loadMacros(dir).length, 1);
  const bad = parseMacro(["open calculator", "bogus line here"], parse);
  assert.match(bad.error, /Cannot use macro line/);
  const removed = deleteMacro(dir, "morning");
  assert.deepEqual(removed.macros, []);
  assert.deepEqual(loadMacros(dir), []);
});

test("history counts calls per day and the cap blocks cloud calls", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-history-"));
  const day = new Date("2026-12-15T10:00:00");
  assert.equal(capBlocked(dir, 2, day), null);
  recordCall(dir, "gemini", "do a thing", day);
  recordCall(dir, "gemini", "do another", day);
  assert.equal(callsToday(dir, "gemini", day), 2);
  assert.equal(totalCallsToday(dir, day), 2);
  // Local work is recorded in history but never eats the cloud cap:
  // macros, local commands and local models are not cloud calls.
  recordCall(dir, "macro", "macro morning", day);
  recordCall(dir, "local", "open calculator", day);
  recordCall(dir, "ollama", "local task", day);
  assert.equal(totalCallsToday(dir, day), 2);
  assert.match(
    capBlocked(dir, 2, day),
    /Daily cloud cap reached \(2\/2 calls\)/,
  );
  assert.equal(capBlocked(dir, 0, day), null);
  assert.equal(capBlocked(dir, undefined, day), null);
  // Tomorrow starts fresh.
  assert.equal(totalCallsToday(dir, new Date("2026-12-16T09:00:00")), 0);
});

test("failed local steps are recorded in history, without the secret", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-history-"));
  const day = new Date("2026-12-15T10:00:00");
  // Ordinary failure: action + step text + reason.
  assert.equal(
    failedStepSummary(
      { action: "type", text: "hello" },
      "xdotool is not installed",
    ),
    "failed: type hello — xdotool is not installed",
  );
  // Safety-blocked credential type: the step text is dropped, so the
  // secret never lands in history.json.
  const blocked = failedStepSummary(
    { action: "type", text: "password: hunter2" },
    "Safety check paused this action (rules): Text looks like a credential — never type secrets.",
  );
  assert.match(blocked, /^failed: type — Safety check paused/);
  assert.doesNotMatch(blocked, /hunter2/);
  assert.doesNotMatch(blocked, /password: hunter2/);
  // A failed local step lands in the history list and never eats cap.
  recordCall(dir, "local", blocked, day);
  const entries = loadHistory(dir).entries;
  assert.equal(entries.length, 1);
  assert.match(entries[0].summary, /^failed: type — Safety check/);
  assert.equal(totalCallsToday(dir, day), 0);
});

test("fallback chain tries configured providers in order", async () => {
  const storage = {
    decryptString: () => "key",
  };
  const env = { GEMINI_API_KEY: "g", OPENAI_API_KEY: "o" };
  const chain = fallbackChain("api", {}, storage, env);
  assert.deepEqual(chain, ["api", "gemini"]);
  assert.deepEqual(fallbackChain("gemini", {}, storage, {}), ["gemini"]);
  // A minicpm-only local setup joins the chain (it used to be gated
  // behind ollama/studio config, so privacy-mode fallback missed it),
  // and only the local providers actually configured are added.
  assert.deepEqual(
    fallbackChain("gemini", { models: { minicpm: "minicpm-v" } }, storage, {}),
    ["gemini", "minicpm"],
  );
  assert.deepEqual(
    fallbackChain("api", { models: { ollama: "qwen3-vl:2b" } }, storage, {}),
    ["api", "ollama"],
  );
  const seen = [];
  const result = await withFallback(
    ["api", "gemini"],
    async (id) => {
      seen.push(id);
      if (id === "api") throw Error("api down");
      return "ok-" + id;
    },
    (failed) => seen.push("fallback-after-" + failed),
  );
  assert.equal(result, "ok-gemini");
  assert.deepEqual(seen, ["api", "fallback-after-api", "gemini"]);
  await assert.rejects(
    withFallback(["api"], async () => {
      throw Error("down");
    }),
    /down/,
  );
});

test("privacy mode blocks cloud providers and allows local ones", () => {
  assert.equal(privacyOn({}), false);
  assert.equal(privacyOn({ privacyMode: true }), true);
  assert.throws(
    () => assertAllowed({ privacyMode: true }, "gemini"),
    /Privacy mode is on/,
  );
  assert.doesNotThrow(() => assertAllowed({ privacyMode: true }, "ollama"));
  assert.doesNotThrow(() => assertAllowed({}, "gemini"));
});

test("re-verify snaps a small drift and refuses a vanished label", async () => {
  const reader = async (frame, target) =>
    frame === "gone" ? null : { x: 510, y: 405 };
  assert.deepEqual(
    await reverifyPoint(reader, "frame", "Settings", { x: 500, y: 400 }),
    { x: 510, y: 405 },
  );
  assert.equal(
    await reverifyPoint(reader, "gone", "Settings", { x: 500, y: 400 }),
    null,
  );
  assert.equal(
    await reverifyPoint(reader, "frame", "Settings", { x: 100, y: 100 }),
    null,
  );
  // No frame means nothing to check against: the original point stands.
  assert.deepEqual(
    await reverifyPoint(reader, null, "Settings", { x: 1, y: 1 }),
    { x: 1, y: 1 },
  );
});

test("extended offline phrasebook opens every allow-listed app", () => {
  const { local: localCommand } = require("../app/commands");
  const { validate: validateStep } = require("../app/commands");
  const apps = [
    "calendar",
    "mail",
    "notes",
    "files",
    "settings",
    "music",
    "camera",
    "spotify",
    "chrome",
    "slack",
    "textedit",
    "notepad",
  ];
  for (const [code, row] of Object.entries(phrases)) {
    for (const app of apps) {
      if (row[app] == null) continue;
      for (const text of [row[app]].flat()) {
        const step = localCommand(text, code);
        assert.deepEqual(
          step,
          { action: "open", text: app },
          code + " " + text,
        );
        validateStep([step]);
      }
    }
  }
});

test("runPlan/runMacro release the bar before acting (audit bug 12)", () => {
  // act() pauses the moment the bar is focused, and the command handler
  // releases it first. The plan and macro handlers must do the same, or
  // a dispatch from the focused bar aborts with "Paused · You took
  // control" before its first step. The live proof is
  // scripts/full-audit.js (type + macro flows with the bar focused).
  const main = fs.readFileSync(
    path.join(__dirname, "..", "app", "main.js"),
    "utf8",
  );
  for (const handler of [
    'ipcMain.handle("runPlan"',
    'ipcMain.handle("runMacro"',
  ]) {
    const at = main.indexOf(handler);
    assert.notEqual(at, -1, handler + " missing");
    const body = main.slice(at, at + 1200);
    assert.match(body, /await release\(\);/, handler + " must release the bar");
  }
});

test("askWithFallback treats a client error callback as failure (audit bug 14)", () => {
  // Live clients report a failed round through their error callback and
  // then resolve ask() anyway. askWithFallback must turn that into a
  // throw, or the fallback chain stops at a dead local model, the call
  // is recorded as a success and the planner marks the step verified.
  // The live proof is scripts/full-audit.js (dead Ollama under privacy).
  const main = fs.readFileSync(
    path.join(__dirname, "..", "app", "main.js"),
    "utf8",
  );
  const at = main.indexOf("async function askWithFallback");
  assert.notEqual(at, -1, "askWithFallback missing");
  const body = main.slice(at, at + 2200);
  assert.match(body, /client\.error = \(message\) =>/);
  assert.match(body, /if \(failed\) throw Error\(failed\);/);
});

test("failed safety confirm keeps the batch and returns the button (audit bug 15)", () => {
  // A confirm that fails (missing tool, interrupted run) must not drop
  // the action the user just approved: main clears pendingSafety only
  // after act() succeeds, and the bar shows the Confirm button again so
  // the user can retry. The live proof is scripts/full-audit.js.
  const main = fs.readFileSync(
    path.join(__dirname, "..", "app", "main.js"),
    "utf8",
  );
  const at = main.indexOf('ipcMain.handle("safetyConfirm"');
  assert.notEqual(at, -1, "safetyConfirm missing");
  const body = main.slice(at, at + 700);
  assert.match(body, /await act\(pending\.steps/);
  assert(
    body.indexOf("pendingSafety = null") >
      body.indexOf("await act(pending.steps"),
    "pendingSafety must clear only after act() succeeds",
  );
  const bar = fs.readFileSync(
    path.join(__dirname, "..", "app", "bar.js"),
    "utf8",
  );
  const confirmAt = bar.indexOf('$("confirmSafety").onclick');
  assert.notEqual(confirmAt, -1, "confirmSafety handler missing");
  const confirmBody = bar.slice(confirmAt, confirmAt + 600);
  // fail() calls status(), which hides both Confirm buttons, so the
  // button must come back after fail(), not before it.
  assert.match(confirmBody, /\$\("confirmSafety"\)\.hidden = false;/);
  assert(
    confirmBody.indexOf("fail(e);") <
      confirmBody.indexOf(' $("confirmSafety").hidden = false;'),
    "Confirm must return after fail(), or status() hides it again",
  );
});

test("saveConfig accepts the full 1-10 stream fps range (audit bug 16)", () => {
  // The settings input, the streamFps IPC handler and settings() all
  // allow 1-10. saveConfig used to cap at 5 and silently keep the old
  // value for 6-10, so a user setting 10 saw the setting not stick.
  const { saveConfig } = require("../app/providers");
  const storage = {
    isEncryptionAvailable: () => true,
    encryptString: (s) => Buffer.from(s),
  };
  const base = {
    provider: "ollama",
    models: { ollama: "qwen3-vl:2b-instruct" },
    streamFps: 2,
  };
  const prefs = {
    provider: "ollama",
    model: "qwen3-vl:2b-instruct",
    key: "",
    preferences: "",
  };
  assert.equal(saveConfig(base, { ...prefs, streamFps: 10 }).streamFps, 10);
  assert.equal(saveConfig(base, { ...prefs, streamFps: 1 }).streamFps, 1);
  assert.equal(saveConfig(base, { ...prefs, streamFps: 5 }).streamFps, 5);
});
