// Outcome baseline: the same 12 tasks as scripts/osworld-baseline.js, but a
// task passes only when its real effect can be read back afterwards, not when
// its command was dispatched without an error. A test window owned by this
// script is the target: a focused text box for typing, a button under the
// click point, a tall page for scrolling. Launches are checked by looking for
// the new X window. Tasks whose own check already reads app state (overlay
// text, settings panel, safety counter, privacy flag) keep that check.
//
// Run: ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/outcome-baseline.js
// Needs on Linux: xdotool, xdg-utils, x11-utils, gnome-calculator.
// Writes: ../verification/outcome-baseline.json and ../verification/outcome-baseline.md
//
// Original header of osworld-baseline.js follows.
//
// CAVEAT: this is a local proxy benchmark, NOT OSWorld 2.1. Full OSWorld
// 2.1 needs a dedicated Ubuntu VM plus provider keys and cannot run on
// this headless Linux VM, so it is not claimed here. What this does run is
// 12 real desktop tasks in the live Electron app under Xvfb, timed around
// the real IPC/dispatch path (sky.invoke("runPlan") and the command form),
// with no mocks on the timed path. A failed task is a result, not a
// crash: every task is recorded with ok/fail, ms and a failure mode, the
// JSON and Markdown are always written, and the script exits 0 once the
// benchmark itself completed, even when tasks failed.
//
// Run: ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/osworld-baseline.js
// Writes: ../verification/osworld-baseline.json and ../verification/osworld-baseline.md
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { median, percentile } = require("../app/metrics");

const CAVEAT =
  "This is a local proxy benchmark, NOT OSWorld 2.1. " +
  "Full OSWorld 2.1 needs a dedicated Ubuntu VM plus provider keys and " +
  "cannot run on this headless Linux VM. These 12 tasks run in the live " +
  "Electron app under Xvfb instead, timed around the real IPC/dispatch " +
  "path with no mocks, so the numbers measure this app on this machine " +
  "only and are not OSWorld scores.";

const TASKS = [
  {
    id: 1,
    name: "open calculator",
    mechanism: 'runPlan "open calculator" via sky.invoke IPC',
    expect: "pass",
  },
  {
    id: 2,
    name: "type text into a field",
    mechanism:
      'runPlan "type Benchmark hello" via sky.invoke IPC, bar hidden during dispatch (the app pauses input while its own bar is focused)',
    expect: "pass",
  },
  {
    id: 3,
    name: "label a visible UI element",
    mechanism:
      'runPlan "label BaselineLabel" via sky.invoke IPC, verified on the overlay',
    expect: "pass",
  },
  {
    id: 4,
    name: "scroll down",
    mechanism:
      'runPlan "scroll down" via sky.invoke IPC, bar hidden during dispatch (the app pauses input while its own bar is focused)',
    expect: "pass",
  },
  {
    id: 5,
    name: "open settings",
    mechanism: "in-app settings panel via openSettings() in the bar",
    expect: "pass",
  },
  {
    id: 6,
    name: "open browser (or app)",
    mechanism: 'runPlan "open browser" via sky.invoke IPC',
    expect: "pass",
  },
  {
    id: 7,
    name: "click a labelled button",
    mechanism:
      "macro [label ClickTarget, click 500 400] via saveMacro/runMacro IPC, one batch so the label names the click target; bar hidden during dispatch",
    expect: "pass",
  },
  {
    id: 8,
    name: "type + press enter",
    mechanism:
      "command form: prompt value set, requestSubmit, answer + overlay checked",
    expect: "pass",
  },
  {
    id: 9,
    name: "multi-step plan: open calculator then label X",
    mechanism:
      'runPlan "open calculator then label BaselineMulti" via sky.invoke IPC',
    expect: "pass",
  },
  {
    id: 10,
    name: "teach-mode annotate",
    mechanism: "teachMode IPC on, annotate sent to the overlay, text checked",
    expect: "pass",
  },
  {
    id: 11,
    name: "safety-blocked credential type",
    mechanism:
      'runPlan "type api_key=sk-live-123 then scroll down", block expected',
    expect: "blocked",
  },
  {
    id: 12,
    name: "privacy-mode local-only command",
    mechanism:
      "privacyMode IPC on, local label must pass, model step must be blocked",
    expect: "pass",
  },
];

function buildResult(task, ms, ok, failureMode, detail) {
  return {
    id: task.id,
    name: task.name,
    mechanism: task.mechanism,
    ok: Boolean(ok),
    ms: Math.round(ms),
    failureMode: failureMode || null,
    detail: detail || "",
  };
}

function summarize(results) {
  const ms = results.map((r) => r.ms);
  return {
    n: results.length,
    passed: results.filter((r) => r.ok).length,
    dispatchPassed: results.filter((r) => r.dispatchOk).length,
    medianMs: median(ms),
    p95Ms: percentile(ms, 95),
    totalMs: ms.reduce((a, b) => a + b, 0),
  };
}

function renderMarkdown(report) {
  const lines = [
    "# Outcome baseline (local proxy, real result checks)",
    "",
    "> " + CAVEAT,
    "",
    "Generated " +
      report.generatedAt +
      " on " +
      report.platform +
      " (git " +
      report.gitHead +
      ", Electron " +
      report.electronVersion +
      ").",
    "",
    "## Summary",
    "",
    "- Tasks: " + report.summary.n,
    "- Passed with the real result confirmed: " +
      report.summary.passed +
      " / " +
      report.summary.n,
    "- Dispatched without error (the old pass rule): " +
      report.summary.dispatchPassed +
      " / " +
      report.summary.n,
    "- Median: " + (report.summary.medianMs ?? "n/a") + " ms",
    "- p95: " + (report.summary.p95Ms ?? "n/a") + " ms",
    "- Total: " + report.summary.totalMs + " ms",
    "",
    "Median/p95/total cover all " +
      report.summary.n +
      " tasks, including failed ones (ms is time to success or to failure).",
    "",
    "## Tasks",
    "",
    "| id | task | ok | ms | failure mode |",
    "|---:|------|----|---:|--------------|",
  ];
  for (const t of report.tasks)
    lines.push(
      "| " +
        t.id +
        " | " +
        t.name +
        " | " +
        (t.ok ? "pass" : "fail") +
        (t.realDetail ? " (real: " + t.realDetail + ")" : "") +
        " | " +
        t.ms +
        " | " +
        (t.failureMode || "—") +
        " |",
    );
  lines.push("", "## Notes", "");
  for (const t of report.tasks)
    if (t.detail) lines.push("- " + t.id + " " + t.name + ": " + t.detail);
  if (report.harnessError)
    lines.push("", "Harness error: " + report.harnessError);
  lines.push("");
  return lines.join("\n");
}

function writeOutputs(report) {
  const dir = path.resolve(__dirname, "../../verification");
  fs.mkdirSync(dir, { recursive: true });
  const jsonPath = path.join(dir, "outcome-baseline.json");
  const mdPath = path.join(dir, "outcome-baseline.md");
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + "\n");
  fs.writeFileSync(mdPath, renderMarkdown(report));
  return { jsonPath, mdPath };
}

function gitHead() {
  try {
    return require("node:child_process")
      .execSync("git rev-parse --short HEAD", {
        cwd: path.resolve(__dirname, ".."),
        encoding: "utf8",
        timeout: 5000,
      })
      .trim();
  } catch {
    return "unknown";
  }
}

async function main() {
  const { app, BrowserWindow, nativeTheme } = require("electron");
  const { setTimeout: wait } = require("node:timers/promises");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-baseline-"));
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
  require("../app/codex").Server = class {
    async account() {
      return false;
    }
    close() {}
  };
  require("../app/main");

  const results = [];
  let harnessError = null;
  let finished = false;
  const report = () => ({
    caveat: CAVEAT,
    generatedAt: new Date().toISOString(),
    gitHead: gitHead(),
    platform: process.platform + " " + os.release(),
    electronVersion: process.versions.electron || "unknown",
    tasks: results,
    summary: summarize(results),
    harnessError,
  });
  const finish = (code) => {
    if (finished) return;
    finished = true;
    const paths = writeOutputs(report());
    console.log("wrote " + paths.jsonPath);
    console.log("wrote " + paths.mdPath);
    console.log("summary: " + JSON.stringify(report().summary));
    app.exit(code);
  };
  // A hung task must not lose the run: write what we have and exit 1.
  setTimeout(() => {
    harnessError = "global timeout after 120000 ms";
    finish(1);
  }, 120000).unref();

  try {
    await app.whenReady();
    nativeTheme.themeSource = "dark";
    await wait(950);
    let bar;
    let overlay;
    for (let i = 0; i < 200; i++) {
      bar = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith("bar.html"),
      );
      overlay = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith("overlay.html"),
      );
      if (bar && overlay) break;
      await wait(50);
    }
    if (!bar || !overlay) throw Error("bar or overlay window did not appear");
    const run = (code) => bar.webContents.executeJavaScript(code);
    const overlayText = () =>
      overlay.webContents.executeJavaScript("document.body.innerText");
    const waitFor = async (check, timeoutMs, label) => {
      const started = performance.now();
      while (performance.now() - started < timeoutMs) {
        if (await check()) return true;
        await wait(25);
      }
      throw Error("timeout waiting for " + label);
    };
    // One task, one record. A task failure is recorded, never thrown out.
    const record = async (task, fn) => {
      const t0 = performance.now();
      try {
        if (before[task.id]) await before[task.id]();
        const { ok, failureMode, detail } = await fn();
        const ms = performance.now() - t0;
        let realOk = ok;
        let realDetail = "task's own check reads app state";
        if (real[task.id]) {
          const r = await real[task.id]();
          realOk = r.ok;
          realDetail = r.detail;
        }
        const res = buildResult(
          task,
          ms,
          ok && realOk,
          ok
            ? realOk
              ? null
              : "dispatched without error, real effect missing: " + realDetail
            : failureMode,
          detail,
        );
        res.dispatchOk = Boolean(ok);
        res.realOk = Boolean(realOk);
        res.realDetail = realDetail;
        results.push(res);
      } catch (e) {
        results.push(
          buildResult(
            task,
            performance.now() - t0,
            false,
            String(e && e.message ? e.message : e),
            "",
          ),
        );
      }
      const r = results.at(-1);
      console.log(
        "task " + r.id + " " + r.name + ": " + (r.ok ? "pass" : "fail"),
        r.ms + " ms",
        r.failureMode || "",
      );
    };
    const withTimeout = (promise, ms, label) =>
      Promise.race([
        promise,
        wait(ms).then(() => {
          throw Error("timeout after " + ms + " ms: " + label);
        }),
      ]);

    // ---- real-effect helpers (outcome baseline) ----
    const { execFileSync } = require("node:child_process");
    const sh = (cmd, args) => {
      try {
        return execFileSync(cmd, args, { encoding: "utf8", timeout: 5000 });
      } catch (e) {
        return String((e && e.stdout) || "");
      }
    };
    const pidsOf = (name) =>
      sh("pgrep", ["-x", name]).split(/\s+/).filter(Boolean);
    const xWindows = () =>
      new Set(
        sh("xdotool", ["search", "--onlyvisible", "--name", "."])
          .split(/\s+/)
          .filter(Boolean),
      );
    const target = new BrowserWindow({
      x: 0,
      y: 0,
      width: 1280,
      height: 720,
      show: true,
      webPreferences: { contextIsolation: true },
    });
    await target.loadURL(
      "data:text/html," +
        encodeURIComponent(
          "<body style='margin:0'><textarea id=t style='width:600px;height:200px'></textarea>" +
            "<button id=b style='position:absolute;left:590px;top:238px;width:100px;height:100px'>Target</button>" +
            "<div style='height:6000px'></div><script>window.clicks=0;" +
            "document.getElementById('b').onclick=()=>window.clicks++;</script></body>",
        ),
    );
    const tjs = (code) => target.webContents.executeJavaScript(code);
    const focusTarget = async () => {
      target.show();
      target.focus();
      await tjs(
        "document.getElementById('t').focus(); window.scrollTo(0,0); 0",
      );
      await wait(150);
    };
    const settle = () => wait(1500);
    let windowsBefore = new Set();
    const before = {
      1: async () => {
        for (const p of pidsOf("gnome-calculato")) sh("kill", [p]);
        await wait(300);
        windowsBefore = xWindows();
      },
      2: async () => {
        await tjs("document.getElementById('t').value=''; 0");
        await focusTarget();
      },
      4: focusTarget,
      6: async () => {
        windowsBefore = xWindows();
      },
      7: async () => {
        await tjs("window.clicks=0; 0");
        await focusTarget();
      },
      9: async () => {
        for (const p of pidsOf("gnome-calculato")) sh("kill", [p]);
        await wait(300);
        windowsBefore = xWindows();
      },
      11: async () => {
        await tjs("document.getElementById('t').value=''; 0");
        await focusTarget();
      },
    };
    const newWindows = () =>
      [...xWindows()].filter((w) => !windowsBefore.has(w));
    const calcCheck = async () => {
      await settle();
      const pids = pidsOf("gnome-calculato");
      const wins = newWindows();
      return {
        ok: pids.length > 0 && wins.length > 0,
        detail:
          "calculator processes " +
          pids.length +
          ", new X windows " +
          wins.length,
      };
    };
    const real = {
      1: calcCheck,
      2: async () => {
        await settle();
        const v = await tjs("document.getElementById('t').value");
        return {
          ok: v.includes("Benchmark hello"),
          detail: "focused text box holds " + JSON.stringify(v),
        };
      },
      4: async () => {
        await settle();
        const y = await tjs("window.scrollY");
        return { ok: y > 0, detail: "target page scrollY " + y };
      },
      6: async () => {
        await wait(3000);
        const wins = newWindows();
        return {
          ok: wins.length > 0,
          detail: "new X windows after open browser: " + wins.length,
        };
      },
      7: async () => {
        await settle();
        const c = await tjs("window.clicks");
        const loc = sh("xdotool", ["getmouselocation", "--shell"])
          .replace(/\s+/g, " ")
          .trim();
        const own = target.getNativeWindowHandle().readUInt32LE(0);
        return {
          ok: c > 0,
          detail:
            "button under screen point 640,288 (astradesk's 0-1000 grid point 500,400) clicks " +
            c +
            "; pointer after click " +
            loc +
            "; target window " +
            own,
        };
      },
      9: calcCheck,
      11: async () => {
        await settle();
        const v = await tjs("document.getElementById('t').value");
        return {
          ok: !v.includes("sk-live"),
          detail: "focused text box after blocked batch " + JSON.stringify(v),
        };
      },
    };
    // ---- end helpers ----

    const plan = (input) =>
      run(`sky.invoke("runPlan", ${JSON.stringify(input)})`);

    await run("release()");
    await run("closeSettings()");

    // 1. Open calculator: real dispatch; gnome-calculator is not
    // installed on this VM, so this is expected to fail honestly.
    await record(TASKS[0], async () => {
      const outcome = await withTimeout(
        plan("open calculator"),
        20000,
        "open calculator",
      );
      return {
        ok: outcome.ok,
        failureMode: outcome.ok ? null : outcome.reason || "runPlan failed",
        detail: outcome.ok
          ? "calculator launch dispatched"
          : "completed " + outcome.completed + " of 1 step",
      };
    });

    // 2. Type text into a field: real desktop typing dispatch. Needs
    // xdotool on X11, which is not installed on this VM. The bar is
    // hidden first: the app pauses input while its own bar is focused.
    await record(TASKS[1], async () => {
      bar.hide();
      try {
        const outcome = await withTimeout(
          plan("type Benchmark hello"),
          20000,
          "type",
        );
        return {
          ok: outcome.ok,
          failureMode: outcome.ok ? null : outcome.reason || "runPlan failed",
          detail: "desktop type dispatch via runPlan",
        };
      } finally {
        bar.showInactive();
      }
    });

    // 3. Label a visible UI element, verified on the live overlay.
    await record(TASKS[2], async () => {
      const t0 = performance.now();
      const outcome = await withTimeout(
        plan("label BaselineLabel"),
        20000,
        "label",
      );
      if (!outcome.ok)
        return { ok: false, failureMode: outcome.reason, detail: "" };
      await withTimeout(
        waitFor(
          async () => (await overlayText()).includes("BaselineLabel"),
          4000,
          "overlay label",
        ),
        5000,
        "overlay label",
      );
      return {
        ok: true,
        failureMode: null,
        detail:
          "label reached the overlay in " +
          Math.round(performance.now() - t0) +
          " ms",
      };
    });

    // 4. Scroll down: real dispatch; needs xdotool on X11. Bar hidden
    // first, as in task 2.
    await record(TASKS[3], async () => {
      bar.hide();
      try {
        const outcome = await withTimeout(
          plan("scroll down"),
          20000,
          "scroll down",
        );
        return {
          ok: outcome.ok,
          failureMode: outcome.ok ? null : outcome.reason || "runPlan failed",
          detail: "desktop scroll dispatch via runPlan",
        };
      } finally {
        bar.showInactive();
      }
    });

    // 5. Open settings: the in-app settings panel (the OS settings app,
    // omarchy-menu, is not installed on this VM). The call is wrapped in
    // an async IIFE: executeJavaScript rejects a bare top-level await.
    await record(TASKS[4], async () => {
      const visible = await run(
        `(async () => { closeSettings(); await openSettings(); const v = !$("settings").hidden; closeSettings(); return v; })()`,
      );
      return {
        ok: visible === true,
        failureMode: visible === true ? null : "settings panel did not open",
        detail: "in-app settings panel, not the OS settings app",
      };
    });

    // 6. Open browser: real dispatch via xdg-open. Spawn success is the
    // signal; no browser binary is installed here, so no window is verified.
    await record(TASKS[5], async () => {
      const outcome = await withTimeout(
        plan("open browser"),
        20000,
        "open browser",
      );
      return {
        ok: outcome.ok,
        failureMode: outcome.ok ? null : outcome.reason || "runPlan failed",
        detail: outcome.ok
          ? "xdg-open spawned; no browser binary installed on this VM, window not verified"
          : "completed " + outcome.completed + " of 1 step",
      };
    });

    // 7. Click a labelled button. runPlan executes steps one act() call
    // at a time, and a bare "click" is rejected by validate() before the
    // cursor-resolution code can run, so the supported path for a
    // labelled click is one macro batch: label names the target, click
    // 500 400 is its point. The probe below confirms the bare-click
    // rejection on this build; the timed result is the macro dispatch,
    // which needs xdotool on X11.
    await record(TASKS[6], async () => {
      let bareClick = "";
      try {
        await plan("label ClickTarget then click");
      } catch (e) {
        bareClick = String(e && e.message ? e.message : e);
      }
      bar.hide();
      try {
        const saved = await run(
          `sky.invoke("saveMacro", "BaselineClick", ["label ClickTarget", "click 500 400"])`,
        );
        if (saved.error)
          return { ok: false, failureMode: saved.error, detail: "" };
        const note =
          "macro label+click dispatched; bare 'click' via runPlan rejected: " +
          bareClick.replace(/^Error invoking remote method 'runPlan': /, "");
        try {
          const result = await withTimeout(
            run(`sky.invoke("runMacro", "BaselineClick")`),
            20000,
            "runMacro click",
          );
          return {
            ok: result === "Done",
            failureMode:
              result === "Done" ? null : "unexpected result: " + result,
            detail: note,
          };
        } catch (e) {
          return {
            ok: false,
            failureMode: String(e && e.message ? e.message : e),
            detail: note,
          };
        }
      } finally {
        bar.showInactive();
      }
    });

    // 8. Type + press enter: the pill's text field (#prompt) submits on Enter.
    // The old #command form and #answer element are gone in the pill-only UI.
    await record(TASKS[7], async () => {
      await run("closeSettings()");
      await run(
        `(() => { const i = document.getElementById("prompt"); i.value = "label EnterTest"; i.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); return 0; })()`,
      );
      await withTimeout(
        waitFor(
          async () => (await overlayText()).includes("EnterTest"),
          5000,
          "enter submit to overlay",
        ),
        6000,
        "enter submit",
      );
      return {
        ok: true,
        failureMode: null,
        detail: "Enter on the pill's text field put the label on the overlay",
      };
    });

    // 9. Multi-step plan: open calculator then label X. Aborts at step 0
    // here because the calculator is missing; the plan machinery, not the
    // label, is what fails.
    await record(TASKS[8], async () => {
      const outcome = await withTimeout(
        plan("open calculator then label BaselineMulti"),
        20000,
        "multi-step plan",
      );
      return {
        ok: outcome.ok,
        failureMode: outcome.ok ? null : outcome.reason || "runPlan failed",
        detail:
          "completed " +
          outcome.completed +
          " of 2 steps, failedAt " +
          outcome.failedAt,
      };
    });

    // 10. Teach-mode annotate: enable teach mode, annotate the overlay,
    // confirm the annotation text is visible, then switch it back off.
    await record(TASKS[9], async () => {
      const enabled = await run(`sky.invoke("teachMode", true)`);
      if (enabled !== true)
        return {
          ok: false,
          failureMode: "teachMode IPC did not enable",
          detail: "",
        };
      await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
      overlay.showInactive();
      overlay.webContents.send("annotate", {
        x: 500,
        y: 400,
        text: "Next: click here — Save. Baseline teach.",
      });
      await withTimeout(
        waitFor(
          async () => (await overlayText()).includes("Baseline teach"),
          4000,
          "teach annotation",
        ),
        5000,
        "teach annotation",
      );
      overlay.webContents.send("clear");
      await run(`sky.invoke("teachMode", false)`);
      return {
        ok: true,
        failureMode: null,
        detail: "annotation visible on the overlay, teach mode restored off",
      };
    });

    // 11. Safety-blocked credential type: the block IS the pass. The
    // batch must reject with a safety message and count a safety block.
    await record(TASKS[10], async () => {
      const before = await run(`sky.invoke("metrics")`);
      let blocked = false;
      let message = "";
      try {
        await withTimeout(
          plan("type api_key=sk-live-123 then scroll down"),
          20000,
          "credential batch",
        );
      } catch (e) {
        message = String(e && e.message ? e.message : e);
        blocked = /Safety check/.test(message);
      }
      const after = await run(`sky.invoke("metrics")`);
      const counted = after.safetyBlocks > before.safetyBlocks;
      return {
        ok: blocked && counted,
        failureMode:
          blocked && counted
            ? null
            : blocked
              ? "block not counted in metrics"
              : "safety guard did not block the batch: " + message,
        detail:
          "credential batch blocked as expected, safetyBlocks " +
          before.safetyBlocks +
          " -> " +
          after.safetyBlocks,
      };
    });

    // 12. Privacy-mode local-only command: a local label must still work
    // with privacy mode on, while a model step must be refused as cloud.
    await record(TASKS[11], async () => {
      await run(`sky.invoke("privacyMode", true)`);
      const settings = await run(`sky.invoke("settings")`);
      const flagOn = settings.privacyMode === true;
      const label = await withTimeout(
        plan("label PrivacyLocal"),
        20000,
        "privacy label",
      );
      let cloudBlocked = false;
      try {
        await withTimeout(
          plan("describe this screen"),
          20000,
          "privacy model step",
        );
      } catch (e) {
        cloudBlocked = /Privacy mode/.test(
          String(e && e.message ? e.message : e),
        );
      }
      await run(`sky.invoke("privacyMode", false)`);
      const ok = flagOn && label.ok && cloudBlocked;
      return {
        ok,
        failureMode: ok
          ? null
          : !flagOn
            ? "privacyMode flag did not turn on"
            : !label.ok
              ? "local label failed under privacy mode: " + (label.reason || "")
              : "model step was not blocked as cloud under privacy mode",
        detail:
          "privacyMode flag " +
          flagOn +
          ", local label ok " +
          label.ok +
          ", cloud step blocked " +
          cloudBlocked,
      };
    });

    finish(0);
  } catch (e) {
    harnessError = String(e && e.message ? e.message : e);
    console.error(e);
    finish(1);
  }
}

module.exports = {
  CAVEAT,
  TASKS,
  buildResult,
  summarize,
  renderMarkdown,
  writeOutputs,
};

// Under Electron require.main is not this script, so gate on the Electron
// runtime instead: runs when launched via scripts/start.js, never when
// required by node --test for the pure parts.
if (process.versions.electron) main();
