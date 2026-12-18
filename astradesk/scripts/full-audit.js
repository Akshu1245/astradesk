// Full end-to-end flow audit: start, save + persistence, local command,
// macro run, privacy block, safety block + confirm, teach confirm, stop,
// history, self-check. Real app under Xvfb, mocked providers only (no
// keys, no network). A flow that needs a missing system tool (xdotool,
// gnome-calculator) must fail honestly with the tool named — never hang
// or crash. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/full-audit.js
process.on("uncaughtException", (e) => {
  console.error(e);
  process.exitCode = 1;
});
setTimeout(() => {
  console.error("Full-audit timeout");
  process.exit(1);
}, 60000).unref();
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const assert = require("node:assert/strict");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-audit-"));
app.setPath("userData", dir);
app.getPreferredSystemLanguages = () => ["en-US"];
for (const name of [
  "OPENAI_API_KEY",
  "AI_GATEWAY_API_KEY",
  "ASTRADESK_CUSTOM_API_KEY",
  "ASTRADESK_CUSTOM_BASE_URL",
  "OPENROUTER_API_KEY",
  "GEMINI_API_KEY",
  "HYPRLAND_INSTANCE_SIGNATURE",
  "ASTRADESK_MODEL",
])
  delete process.env[name];
process.env.ASTRADESK_CUSTOM_API_KEY = "audit-key";
process.env.ASTRADESK_CUSTOM_BASE_URL = "https://gateway.example.com/v1/";
require("../app/codex").Server = class {
  async account() {
    return true;
  }
  async request() {
    return { data: [] };
  }
  close() {}
};
require("../app/openrouter").catalog = async () => [
  { id: "google/gemini-4-neon", audio: true },
];
require("../app/vercel").gatewayModels = async () => [
  { id: "google/gemini-4-neon-fast" },
];
require("../app/local-services").ready = async () => true;
require("../app/local-services").discover = async () => ({
  models: [],
  speech: true,
  error: "",
});
require("../app/main");
const pass = (name, detail) =>
  console.log("PASS", name, detail === undefined ? "" : detail);
app
  .whenReady()
  .then(async () => {
    await wait(950);
    const bar = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("bar.html"),
    );
    const overlay = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("overlay.html"),
    );
    assert(bar, "Bar window did not appear");
    pass("start: bar window appears");
    const run = (code) => bar.webContents.executeJavaScript(code);
    const invoke = (name, ...args) =>
      run(`sky.invoke("${name}", ...${JSON.stringify(args)})`);

    // Self-check first: it names what is actually available.
    const check = await invoke("selfCheck");
    assert(Array.isArray(check) && check.length > 0, "selfCheck rows");
    const tools = Object.fromEntries(check.map((r) => [r.name, r.ok]));
    pass("self-check: rows returned", JSON.stringify(tools));

    // Save settings + persistence on disk.
    const saved = await invoke("save", {
      provider: "custom",
      model: "team/vision",
      key: "",
      baseUrl: "https://gateway.example.com/v1",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });
    assert.equal(saved.provider, "custom");
    assert.equal(saved.mouseSpeed, "fast");
    const configText = fs.readFileSync(
      path.join(dir, "preferences.json"),
      "utf8",
    );
    assert.match(configText, /AUDIT-MARKER/);
    pass(
      "settings: save returns prefs and persists to disk",
      "preferences.json",
    );

    // Privacy mode: a frontier task must be blocked before any key,
    // prompt or frame leaves the machine. No local model is configured
    // yet, so the local-only chain is empty and the block must fire.
    await invoke("save", {
      provider: "custom",
      model: "team/vision",
      key: "",
      baseUrl: "https://gateway.example.com/v1",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: true,
      dailyCap: 0,
      autoListen: false,
    });
    const afterPrivacySave = await invoke("settings");
    console.log(
      "DEBUG privacy state:",
      JSON.stringify({
        privacyMode: afterPrivacySave.privacyMode,
        provider: afterPrivacySave.provider,
        models: afterPrivacySave.models,
        fallbackProvider: afterPrivacySave.fallbackProvider,
      }),
    );
    const blocked = await invoke("runPlan", "write a poem about the moon")
      .then((r) => ({ plan: r }))
      .catch((e) => ({ error: String(e?.message || e) }));
    assert.match(
      JSON.stringify(blocked),
      /Privacy mode is on/i,
      "privacy block: " + JSON.stringify(blocked),
    );
    pass("privacy: frontier task blocked in privacy mode");
    await invoke("save", {
      provider: "custom",
      model: "team/vision",
      key: "",
      baseUrl: "https://gateway.example.com/v1",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });

    // Local model configured for the flows below (Ollama itself is not
    // running on this machine).
    await invoke("save", {
      provider: "ollama",
      model: "qwen3-vl:2b-instruct",
      key: "",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });

    // Local command: typing needs the Linux input tool. Success when
    // the tool exists (the typed text appears in the bar input, so the
    // planner's frame-change verify passes), honest "not installed"
    // failure when it does not.
    const typed = await invoke("runPlan", "type hello").catch((e) => ({
      error: String(e?.message || e),
    }));
    if (tools.xdotool) {
      assert.equal(typed.ok, true, "type plan: " + JSON.stringify(typed));
      pass("local command: type hello runs");
    } else {
      assert.match(
        JSON.stringify(typed),
        /xdotool|not installed/i,
        "type must name the missing tool: " + JSON.stringify(typed),
      );
      pass("local command: type fails honestly without xdotool");
    }

    // Macro: save + run (scroll step, same tool rule as above).
    const macro = await invoke("saveMacro", "Audit macro", ["type hello"]);
    assert(!macro.error, "saveMacro: " + JSON.stringify(macro));
    const ran = await invoke("runMacro", "Audit macro").catch((e) => ({
      error: String(e?.message || e),
    }));
    if (tools.xdotool) {
      assert.equal(ran, "Done", "runMacro: " + JSON.stringify(ran));
      pass("macro: save + run");
    } else {
      assert.match(JSON.stringify(ran), /xdotool|not installed/i);
      pass("macro: run fails honestly without xdotool");
    }

    // Failed macro: an app in the programs table whose binary is not
    // installed must fail honestly AND leave a history entry — before
    // this fix a failed run recorded nothing, so a session of only
    // failures showed 0 entries. On a machine with chromium the open
    // succeeds instead, so the failure path is only asserted here
    // when chromium is absent.
    const { execSync } = require("node:child_process");
    let chromium = false;
    try {
      execSync("command -v chromium", { stdio: "ignore" });
      chromium = true;
    } catch {}
    const failMacro = await invoke("saveMacro", "Audit failing macro", [
      "open chrome",
    ]);
    assert(!failMacro.error, "saveMacro failing: " + JSON.stringify(failMacro));
    const failRan = await invoke("runMacro", "Audit failing macro").catch(
      (e) => ({ error: String(e?.message || e) }),
    );
    let failedMacroRecorded = false;
    if (!chromium) {
      assert.match(
        JSON.stringify(failRan),
        /Could not open chromium/,
        "failing macro: " + JSON.stringify(failRan),
      );
      failedMacroRecorded = true;
      pass("macro: failed run fails honestly");
    } else {
      pass("macro: chrome installed here, failure path not exercised");
    }

    // Local model down under privacy: Ollama is configured but not
    // running. The frontier task must fail honestly (local model named),
    // never report success, and never touch a cloud provider.
    await invoke("save", {
      provider: "ollama",
      model: "qwen3-vl:2b-instruct",
      key: "",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: true,
      dailyCap: 0,
      autoListen: false,
    });
    const down = await invoke("runPlan", "write a poem about the moon")
      .then((r) => ({ plan: r }))
      .catch((e) => ({ error: String(e?.message || e) }));
    assert.notEqual(
      down.plan?.ok,
      true,
      "dead local model must not report success: " + JSON.stringify(down),
    );
    assert.match(
      JSON.stringify(down),
      /Ollama/i,
      "dead local model must name Ollama: " + JSON.stringify(down),
    );
    pass("privacy: dead local model fails honestly, no false success");
    await invoke("save", {
      provider: "ollama",
      model: "qwen3-vl:2b-instruct",
      key: "",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });

    // Safety block: typing a credential-like line must pause the batch
    // and show Confirm in the bar; confirming runs it once with force.
    const safety = await invoke("runPlan", "type password: hunter2")
      .then((r) => ({ plan: r }))
      .catch((e) => ({ error: String(e?.message || e) }));
    assert.match(
      JSON.stringify(safety),
      /Safety check paused/i,
      "safety block: " + JSON.stringify(safety),
    );
    const confirmVisible = await run(`!$("confirmSafety").hidden`);
    assert.equal(confirmVisible, true, "safety Confirm must show");
    pass("safety: credential type blocked, Confirm shown");
    // Confirm through the real button, not the IPC: a failed confirm
    // must keep the batch and bring the button back, so the user can
    // retry instead of silently losing the action they just approved.
    await run(`$("confirmSafety").click()`);
    await wait(600);
    // Check the button right here: a second confirm below runs act()
    // again, and its status event retires the button in the bar.
    const retryVisible = await run(`!$("confirmSafety").hidden`);
    if (!tools.xdotool) {
      assert.equal(retryVisible, true, "safety Confirm must return on failure");
    }
    const confirmed = await invoke("safetyConfirm").catch((e) => ({
      error: String(e?.message || e),
    }));
    if (tools.xdotool) {
      assert.match(
        JSON.stringify(confirmed),
        /Nothing waiting/i,
        "consumed batch must not run twice: " + JSON.stringify(confirmed),
      );
      pass("safety: confirm runs the batch once, then clears it");
    } else {
      assert.match(JSON.stringify(confirmed), /xdotool|not installed/i);
      assert.doesNotMatch(
        JSON.stringify(confirmed),
        /Nothing waiting/i,
        "the batch must be kept for retry, not dropped",
      );
      pass("safety: confirm fails honestly, batch kept for retry");
    }
    await run(`sky.send("stop")`);
    await wait(300);

    // Teach mode: a click is circled on the overlay and waits for the
    // bar confirm; confirming lets it through (or fails honestly).
    // A click with coordinates only arrives via a macro batch (the text
    // matcher has no "click 500 400" form; a bare "click" is rejected),
    // so teach is driven through saveMacro/runMacro like a real user
    // running a saved task.
    await invoke("save", {
      provider: "ollama",
      model: "qwen3-vl:2b-instruct",
      key: "",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: true,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });
    const teachMacro = await invoke("saveMacro", "Teach click", [
      "click 500 400",
    ]);
    assert(!teachMacro.error, "saveMacro teach: " + JSON.stringify(teachMacro));
    let teachOutcome = null;
    const teachPromise = invoke("runMacro", "Teach click")
      .then((r) => (teachOutcome = { result: r }))
      .catch((e) => (teachOutcome = { error: String(e?.message || e) }));
    await wait(800);
    const annotateShown = await overlay.webContents.executeJavaScript(
      `document.querySelector(".annotate") ? document.querySelector(".annotate").textContent : ""`,
    );
    assert.match(annotateShown, /click here/i, "teach annotate");
    const teachConfirmVisible = await run(`!$("confirmTeach").hidden`);
    assert.equal(teachConfirmVisible, true, "teach Confirm must show");
    pass("teach: click circled on overlay, Confirm shown");
    await invoke("teachConfirm");
    await teachPromise;
    if (tools.xdotool) {
      assert.equal(
        teachOutcome.result,
        "Done",
        "teach run: " + JSON.stringify(teachOutcome),
      );
      pass("teach: confirm lets the click through");
    } else {
      assert.match(JSON.stringify(teachOutcome), /xdotool|not installed/i);
      pass("teach: click fails honestly without xdotool");
    }
    await invoke("save", {
      provider: "ollama",
      model: "qwen3-vl:2b-instruct",
      key: "",
      language: "auto",
      speed: "",
      localVoice: false,
      mouseSpeed: "fast",
      teachMode: false,
      streamFps: 2,
      routing: { frontier: "auto" },
      preferences: "AUDIT-MARKER",
      privacyMode: false,
      dailyCap: 0,
      autoListen: false,
    });

    // Stop + history: stop clears busy, history lists what ran.
    await run(`sky.send("stop")`);
    await wait(300);
    const pillReady = await run(`$("pillText").textContent`);
    assert.match(pillReady, /AstraDesk ready/);
    pass("stop: pill back to ready");
    const history = await invoke("history");
    assert(Array.isArray(history.entries), "history entries");
    if (tools.xdotool) {
      assert(
        history.entries.some((e) => /type|macro/i.test(e.summary || "")),
        "history lists the flows: " + JSON.stringify(history.entries),
      );
    }
    // The failures above must be in history too, with the secret left
    // out of the safety-blocked entry.
    if (failedMacroRecorded) {
      assert(
        history.entries.some((e) =>
          /^failed: macro Audit failing macro — Could not open chromium/.test(
            e.summary || "",
          ),
        ),
        "history records the failed macro: " + JSON.stringify(history.entries),
      );
    }
    assert(
      history.entries.some((e) =>
        /^failed: type — Safety check paused/.test(e.summary || ""),
      ),
      "history records the safety-blocked failure: " +
        JSON.stringify(history.entries),
    );
    assert.doesNotMatch(
      JSON.stringify(history.entries),
      /hunter2/,
      "history must never contain the blocked secret",
    );
    pass("history: flows recorded", history.entries.length + " entries");
    console.log("FULL AUDIT DONE");
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
