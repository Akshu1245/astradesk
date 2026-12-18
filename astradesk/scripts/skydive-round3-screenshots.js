// Skydive-level round 3 screenshots: orb states, pill truncation +
// expand, agent cursor on the overlay, settings panel clean. Also
// measures the live stream fps and submit-to-overlay latency in the
// real Electron app under Xvfb. No real keys, logins or prompts.
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-r3-"));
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
    return true;
  }
  async request() {
    return {
      data: [
        {
          model: "gpt-6.3-astra",
          serviceTiers: [{ id: "priority", name: "Fast" }],
          inputModalities: ["image", "audio"],
          isDefault: true,
        },
      ],
    };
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
      if (code) {
        const result = await run(code);
        if (typeof result === "string" && result) {
          console.log(name, "diag:", result);
          if (result.startsWith("FAIL")) throw new Error(result);
        }
      }
      await wait(400);
      const png = await win.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Stream fps, measured on the real FrameStream: synthetic frames
    // that change every tick, fed at the 100ms poll rate, for 2s.
    const { FrameStream } = require("../app/stream");
    let sent = 0;
    const stream = new FrameStream({
      fps: 10,
      onFrame: () => {
        sent++;
      },
    });
    const started = Date.now();
    let n = 0;
    await new Promise((resolve) => {
      const timer = setInterval(() => {
        n++;
        stream.tick(Buffer.from("frame-" + n + "-" + Date.now()));
        if (Date.now() - started >= 2000) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
    const measuredFps = sent / ((Date.now() - started) / 1000);
    console.log(
      "Stream: sent",
      sent,
      "frames in",
      Date.now() - started,
      "ms ->",
      measuredFps.toFixed(1),
      "fps (target 10)",
    );
    // Submit-to-overlay latency on the real path, 10 label dispatches.
    const overlayRun = (code) => overlay.webContents.executeJavaScript(code);
    const waitForLabel = (text) =>
      overlayRun(`new Promise((resolve, reject) => {
        const expected = ${JSON.stringify(text)}
        const observer = new MutationObserver(check)
        const timer = setTimeout(() => { observer.disconnect(); reject(Error("Missing overlay label " + expected)) }, 4000)
        function check() { if (document.body.innerText !== expected) return; observer.disconnect(); clearTimeout(timer); resolve(true) }
        observer.observe(document.body, { childList: true, subtree: true })
        check()
      })`);
    const send = (value) =>
      run(
        'document.getElementById("prompt").value=' +
          JSON.stringify(value) +
          ';document.getElementById("command").requestSubmit()',
      );
    await run("closeSettings()");
    // Latency loop needs the command form expanded (orb mode hides it).
    await run("expandCommand()");
    const times = [];
    for (let i = 0; i < 10; i++) {
      const begin = performance.now();
      await send("label R3-" + i);
      await waitForLabel("R3-" + i);
      times.push(performance.now() - begin);
    }
    times.sort((a, b) => a - b);
    const median = (times[4] + times[5]) / 2;
    const p95 = times[9];
    console.log(
      "Submit-to-overlay (10 samples): median",
      median.toFixed(1),
      "ms, p95",
      p95.toFixed(1),
      "ms (budget p95 < 50ms)",
    );
    // Orb: idle, the default presence.
    await shot(
      "skydive-orb-idle",
      bar,
      `(() => { voice=false; busy=false; orbTask=""; setPill("AstraDesk ready", "idle"); input.blur(); return "OK state=" + $("orb").dataset.state; })()`,
    );
    // Orb: listening.
    await shot(
      "skydive-orb-listening",
      bar,
      `(() => { voice=true; busy=false; refresh(); status("Listening…"); input.blur(); return $("orb").dataset.state === "listening" ? "OK" : "FAIL orb state=" + $("orb").dataset.state; })()`,
    );
    // Orb: thinking (Alfred Thinking + dots, orb shimmer).
    await shot(
      "skydive-orb-thinking",
      bar,
      `(() => { voice=false; busy=true; orbTask="What is on my screen?"; refresh(); $("userBubble").textContent = "What is on my screen?"; $("userBubble").hidden = false; $("answer").textContent = ""; $("thinking").hidden = false; $("response").hidden = false; setOrb("thinking"); input.blur(); return $("orb").dataset.state === "thinking" && $("pillText").textContent === "What is on my screen?" ? "OK" : "FAIL orb state=" + $("orb").dataset.state + " pill=" + $("pillText").textContent; })()`,
    );
    // Orb: working on a long task — pill truncates with an ellipsis.
    await shot(
      "skydive-orb-working",
      bar,
      `(() => { voice=false; busy=true; orbTask="Which Andrew? Several contacts match that name, pick one"; setPill(orbTask, "working"); setOrb("working"); $("pillStop").hidden = false; input.blur(); const t = $("pillText").textContent; return t.endsWith("…") ? "OK pill=" + t : "FAIL pill did not truncate: " + t; })()`,
    );
    // Pill expanded: the full task text, no silent cut-off.
    await shot(
      "skydive-pill-expanded",
      bar,
      `(() => { $("taskPill").click(); const full = $("pillFullText").textContent; return pillExpanded && full.includes("Which Andrew? Several contacts match that name, pick one") ? "OK" : "FAIL pill did not expand: expanded=" + pillExpanded + " text=" + full; })()`,
    );
    // Target framing: orb + pill only, nothing else — the same framing
    // as the boss's target image. Response card hidden, orb listening,
    // pill "Listening" with the black stop button.
    await shot(
      "skydive-target-match",
      bar,
      `(() => { voice=true; busy=false; refresh(); status("Listening…"); $("response").hidden = true; $("pillStop").hidden = false; input.blur(); return $("orb").dataset.state === "listening" && $("pillText").textContent === "Listening" ? "OK" : "FAIL state=" + $("orb").dataset.state + " pill=" + $("pillText").textContent; })()`,
    );
    // Agent cursor mid-move on the overlay, with its action label.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("cursor", {
      x: 500,
      y: 400,
      label: "Click Save",
      click: true,
    });
    await wait(200);
    const cursorOk = await overlayRun(
      `(() => { const c = document.querySelector("#agentCursor"); if (!c) return "FAIL no agent cursor in overlay"; const label = c.querySelector(".cursor-label"); return label && label.textContent === "Click Save" ? "OK" : "FAIL cursor label=" + (label && label.textContent); })()`,
    );
    console.log("skydive-cursor diag:", cursorOk);
    if (String(cursorOk).startsWith("FAIL")) throw new Error(cursorOk);
    {
      const png = await overlay.webContents.capturePage();
      fs.writeFileSync(path.join(output, "skydive-cursor.png"), png.toPNG());
      console.log("skydive-cursor", png.getSize());
    }
    overlay.webContents.send("cursor", { hide: true });
    overlay.webContents.send("clear");
    // Settings panel, opened on demand from the pill gear: top of the
    // scroll area, so no row is cut at the top of the shot.
    await shot(
      "skydive-settings",
      bar,
      `(async () => {
        await openSettings();
        $("tabOptions").click();
        const body = $("settingsBody");
        body.scrollTop = 0;
        const first = document.querySelector("#optionsPage .row, #optionsPage label");
        const b = first.getBoundingClientRect();
        const bodyTop = body.getBoundingClientRect().top;
        if (b.top < bodyTop - 1) return "FAIL first options row is cut at the top: top=" + Math.round(b.top) + " bodyTop=" + Math.round(bodyTop);
        return "OK";
      })()`,
    );
    console.log(
      JSON.stringify({
        streamFps: Number(measuredFps.toFixed(1)),
        overlayMedianMs: Number(median.toFixed(1)),
        overlayP95Ms: Number(p95.toFixed(1)),
      }),
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
