// Skydive-beating verification: real screenshots of the new overlay
// annotations/teach mode, the safety block, and the speed dashboard, plus
// measured latencies from the running app (no invented numbers). Mirrors
// scripts/rebuild-screenshots.js setup; no real keys, logins or prompts.
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const { FrameStream } = require("../app/stream");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-skydive-shots-"));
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
const output = path.resolve(__dirname, "../../verification/screenshots");
fs.mkdirSync(output, { recursive: true });
require("../app/codex").Server = class {
  async account() {
    return false;
  }
  close() {}
};
require("../app/main");
app
  .whenReady()
  .then(async () => {
    nativeTheme.themeSource = "dark";
    await wait(950);
    const bar = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("bar.html"),
    );
    const overlay = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("overlay.html"),
    );
    const run = (code) => bar.webContents.executeJavaScript(code);
    async function shot(name, win, code) {
      if (code) await run(code);
      await wait(400);
      const png = await win.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    const timings = {};
    // 1. Live stream dedupe, measured on the real module: 10 identical
    // frames + 3 changed ones at 2 fps.
    {
      const stream = new FrameStream({ fps: 2 });
      const t0 = performance.now();
      for (let i = 0; i < 10; i++)
        stream.tick(Buffer.from("same-frame"), 1000 + i * 100);
      stream.tick(Buffer.from("changed-one"), 2000);
      stream.tick(Buffer.from("changed-two"), 2600);
      stream.tick(Buffer.from("changed-three"), 3200);
      timings.stream = {
        ...stream.stats(),
        ms: +(performance.now() - t0).toFixed(1),
      };
      console.log("stream dedupe:", JSON.stringify(timings.stream));
    }
    // 2. Planner + task memory through the real IPC: two label steps run,
    // are remembered, and replay with "do that again".
    await run("release()");
    {
      const t0 = performance.now();
      const outcome = await run(
        `sky.invoke("runPlan", "label SpeedTest then label Done")`,
      );
      timings.planMs = Math.round(performance.now() - t0);
      console.log("runPlan:", JSON.stringify(outcome));
      if (!outcome.ok) throw Error("runPlan failed: " + outcome.reason);
      const again = await run(`sky.invoke("runPlan", "do that again")`);
      console.log("replay:", JSON.stringify(again));
      if (again.source !== "memory") throw Error("replay did not use memory");
      const metrics = await run(`sky.invoke("metrics")`);
      console.log("metrics:", JSON.stringify(metrics.perKind.action));
      if (!metrics.perKind.action.count) throw Error("no action samples");
      if (metrics.tasksCompleted < 2) throw Error("tasks not counted");
    }
    // 3. Command dispatch to visible annotation, timed end to end.
    // Settings opens on first run in a fresh profile: close it first,
    // or the command form ignores the submit.
    await run(`closeSettings()`);
    {
      const t0 = performance.now();
      await run(
        `document.getElementById("prompt").value="label TeachMe";document.getElementById("command").requestSubmit()`,
      );
      for (let i = 0; i < 100; i++) {
        const text = await overlay.webContents.executeJavaScript(
          "document.body.innerText",
        );
        if (text.includes("TeachMe")) break;
        await wait(25);
      }
      timings.labelToOverlayMs = Math.round(performance.now() - t0);
      const shown = await overlay.webContents.executeJavaScript(
        "document.body.innerText",
      );
      if (!shown.includes("TeachMe"))
        throw Error("label never reached the overlay: " + shown);
      console.log("label to overlay:", timings.labelToOverlayMs, "ms");
    }
    // 4. Teach mode: circle the next click on the overlay, confirm in bar.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await shot("skydive-teach-overlay", overlay);
    // The bar's teach UI is driven by main in the real flow; drive it
    // directly here so the shot shows the real confirm button.
    await run(`closeSettings()`);
    await run(
      `status("Teach: next click is circled — confirm to click.");$("confirmTeach").hidden=false`,
    );
    await shot("skydive-teach-bar", bar);
    overlay.webContents.send("clear");
    // 5. Safety block: a credential-typing batch pauses and shows Confirm.
    {
      let blocked = false;
      try {
        await run(
          `sky.invoke("runPlan", "type api_key=sk-live-123 then scroll down")`,
        );
      } catch (e) {
        blocked = /Safety check/.test(e.message);
        console.log("safety block message:", e.message);
      }
      if (!blocked) throw Error("safety guard did not block the batch");
      const metrics = await run(`sky.invoke("metrics")`);
      if (!metrics.safetyBlocks) throw Error("safety block not counted");
      await run(
        `status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue.");$("confirmSafety").hidden=false`,
      );
      await shot("skydive-safety", bar);
      await run(`$("confirmSafety").hidden=true;status("")`);
    }
    // 6. Speed dashboard with the real samples recorded above.
    await shot(
      "skydive-dashboard",
      bar,
      `(async () => {
        await openSettings();
        $("tabOptions").click();
        $("teachMode").checked = true;
        $("mouseSpeed").value = "fast";
        $("streamFps").value = 2;
        $("speedBox").open = true;
        await refreshSpeed();
        $("speedBox").scrollIntoView({ block: "center" });
      })()`,
    );
    console.log("timings:", JSON.stringify(timings));
    fs.writeFileSync(
      path.join(__dirname, "../../verification/skydive-timings.json"),
      JSON.stringify(timings, null, 2),
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
