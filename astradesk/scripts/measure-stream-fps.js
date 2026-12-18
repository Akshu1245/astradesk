// Measure sustained live-stream fps under Xvfb: start a voice session
// with synthetic audio (no provider, no key), let the frame stream run,
// sample the fps the bar itself reports (ui("stream") every 500 ms).
// Honest limit: a live fps number needs a real provider session. The
// mocked voice path starts the display capture unreliably under Xvfb,
// so this probe often reports no samples; that is a harness limit, not
// a stream measurement. The fps it reports counts changed frames sent,
// so a static screen legitimately reads near the 1 fps adaptive floor.
// Run: ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/measure-stream-fps.js
process.on("uncaughtException", (e) => {
  console.error(e);
  process.exitCode = 1;
});
setTimeout(() => {
  console.error("fps probe timeout");
  process.exit(1);
}, 60000).unref();
const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-fps-"));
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
app
  .whenReady()
  .then(async () => {
    await wait(950);
    const bar = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("bar.html"),
    );
    const run = (code) => bar.webContents.executeJavaScript(code);
    ipcMain.removeHandler("voice");
    ipcMain.handle("voice", async () => {
      await run(`(() => {
        const source = new AudioContext();
        const dest = source.createMediaStreamDestination();
        navigator.mediaDevices.getUserMedia = async () => dest.stream;
      })()`);
      return { capture: true, rate: 24000 };
    });
    await run(
      'sky.invoke("save",{provider:"chatgpt",model:"test-model",preferences:"",language:"auto",autoListen:true,streamFps:10})',
    );
    const loaded = new Promise((resolve) =>
      bar.webContents.once("did-finish-load", resolve),
    );
    bar.reload();
    await loaded;
    const deadline = Date.now() + 15000;
    while (Date.now() < deadline) {
      if (await run("voice && true").catch(() => false)) break;
      await wait(250);
    }
    const voice = await run("voice");
    console.log("voice session:", voice);
    // The frame stream starts on a model ask, not on voice start: run a
    // model step (it fails fast against the stubbed server) so the
    // stream is alive while we sample. The stream stays up until stop().
    await run(`sky.invoke("runPlan", "write a poem about the moon")`).catch(
      () => {},
    );
    await wait(500);
    const samples = [];
    for (let i = 0; i < 10; i++) {
      await wait(500);
      samples.push(await run("latency.fps"));
    }
    console.log("fps samples (500 ms apart):", JSON.stringify(samples));
    const nums = samples.filter((n) => typeof n === "number");
    if (nums.length) {
      nums.sort((a, b) => a - b);
      console.log(
        "fps median:",
        nums[Math.floor(nums.length / 2)],
        "min:",
        nums[0],
        "max:",
        nums[nums.length - 1],
      );
    } else {
      console.log("fps: no samples (stream produced no frames)");
    }
    const metrics = await run(`sky.invoke("metrics")`);
    console.log(
      "frame capture samples:",
      JSON.stringify(metrics.perKind.frame),
    );
    // The bar has no #stop button any more (pill-only bar: the stop
    // control is #pillStop inside the pill, and stop is a sky message).
    await run(`sky.send("stop")`);
    await wait(300);
    console.log("FPS PROBE DONE");
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
