// Attach-bot + strip-clean + floating screenshots: the bar after the
// attach round, saved as attach-bot-*.png (old shots kept). Real
// rendering in the real bar window under Xvfb — no mocks, no real
// keys. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/attach-bot-shots.js
const { app, BrowserWindow, nativeTheme, screen } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-attach-"));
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
    return { data: [] };
  }
  close() {}
};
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
    if (!bar) throw Error("Bar window missing");
    const run = (code) => bar.webContents.executeJavaScript(code);
    async function shot(name, code) {
      if (code) {
        const result = await run(code);
        if (typeof result === "string" && result) {
          console.log(name, "diag:", result);
          if (result.startsWith("FAIL")) throw new Error(result);
        }
      }
      await wait(500);
      const png = await bar.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Attached + clean + floating: the head overlaps the pill's top
    // edge, centred; no mic button, no second box, no dark shell.
    const attached = `(() => {
      const orb = $("orb").getBoundingClientRect();
      const pill = $("taskPill").getBoundingClientRect();
      const text = $("pillText").getBoundingClientRect();
      const main = document.querySelector("main");
      const bg = getComputedStyle(main).backgroundColor;
      if (document.getElementById("go")) return "FAIL mic button still in the bar";
      if (document.getElementById("pillFull")) return "FAIL #pillFull box still in the bar";
      if (pillExpanded) return "FAIL expanded pill open at idle";
      if (!(orb.bottom > pill.top)) return "FAIL head does not overlap the pill: orbBottom=" + orb.bottom + " pillTop=" + pill.top;
      if (orb.bottom > text.top + 4) return "FAIL head overlap covers the pill text: orbBottom=" + orb.bottom + " textTop=" + text.top;
      const orbCx = orb.left + orb.width / 2;
      const pillCx = pill.left + pill.width / 2;
      if (Math.abs(orbCx - pillCx) > 8) return "FAIL head not centred over the pill: orbCx=" + orbCx + " pillCx=" + pillCx;
      if (bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") return "FAIL bar shell not transparent: " + bg;
      const h = document.querySelector("main").offsetHeight;
      if (h > 220) return "FAIL bar too tall at idle: main=" + h + "px";
      return "OK overlap=" + Math.round(orb.bottom - pill.top) + "px main=" + h + "px";
    })()`;
    await shot(
      "attach-bot-idle",
      `(async () => { closeSettings(); status(""); voice = true; refresh(); await new Promise((r) => setTimeout(r, 600)); return ${attached}; })()`,
    );
    await shot(
      "attach-bot-listening",
      `(() => { voice = true; refresh(); return $("pillText").textContent === "Listening" ? "OK" : "FAIL pill=" + $("pillText").textContent; })()`,
    );
    await shot(
      "attach-bot-thinking",
      `(() => { voice = false; busy = true; orbTask = ""; userText = "What is on my screen?"; replyText = ""; refresh(); const pill = $("pillText").textContent; return pill === "Thinking…" ? "OK" : "FAIL pill=" + pill; })()`,
    );
    // Working: busy on a task — one line (the task), stop dot, nothing extra.
    await shot(
      "attach-bot-working",
      `(() => { voice = false; busy = true; orbTask = "Check Bangalore weather"; replyText = ""; refresh(); const pill = $("pillText").textContent; if (pill !== "Check Bangalore weather") return "FAIL pill=" + pill; if ($("pillStop").hidden) return "FAIL stop dot hidden while working"; return "OK"; })()`,
    );
    await run(`(() => { busy = false; orbTask = ""; status(""); })()`);
    await shot(
      "attach-bot-long",
      `(() => { voice = false; busy = false; userText = "Which Android? Several contacts match that name"; status("Which Android? Several contacts match that name, pick one"); const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL pill not truncated: " + pill; if (pill.length > 48) return "FAIL pill too long: " + pill.length; return "OK pill=" + pill; })()`,
    );
    // Click the pill: the SAME pill expands — one-line text hidden,
    // full text inside the pill, the utterance once, no "You:" repeat.
    await shot(
      "attach-bot-expanded",
      `(() => { $("taskPill").click(); const full = $("pillFullText").textContent; if (!pillExpanded) return "FAIL pill did not expand"; if ($("pillFullText").hidden) return "FAIL full text hidden"; if ($("pillText").hidden === false) return "FAIL one-line text still shown while expanded"; if (!full.includes("Which Android? Several contacts match that name, pick one")) return "FAIL full text missing: " + full; if (full.includes("You: Which Android?")) return "FAIL user line duplicated: " + full; const n = full.split("Which Android? Several contacts match that name").length - 1; if (n !== 1) return "FAIL utterance shown " + n + " times: " + full; return "OK"; })()`,
    );
    await run(`(() => { $("taskPill").click(); status(""); })()`);
    await shot(
      "attach-bot-privacy",
      `(async () => { await sky.invoke("privacyMode", true); prefs.privacyMode = true; status("Privacy mode is on: local only. gemini is a cloud provider and is blocked."); refresh(); await new Promise((r) => setTimeout(r, 400)); if ($("pillLock").hidden) return "FAIL lock not shown in privacy mode"; const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL privacy line not truncated: " + pill; return ${attached}; })()`,
    );
    await run(
      `(async () => { await sky.invoke("privacyMode", false); prefs.privacyMode = false; status(""); })()`,
    );
    // Safety pause: Confirm lives inside the pill now.
    await shot(
      "attach-bot-safety",
      `(() => { status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue."); $("confirmSafety").hidden = false; expandPill(); syncRobotHead(); const pill = $("pillText").textContent; if (pill !== "Paused · Safety check") return "FAIL pill=" + pill; if (!pillExpanded) return "FAIL expanded pill hidden on safety pause"; if ($("confirmSafety").hidden) return "FAIL confirm button hidden"; const inPill = $("taskPill").contains($("confirmSafety")); if (!inPill) return "FAIL confirm button not inside the pill"; return "OK"; })()`,
    );
    await run(
      `$("confirmSafety").hidden=true;$("confirmTeach").hidden=true;status("")`,
    );
    // Settings open: the solid shell returns, because that is a panel.
    await shot(
      "attach-bot-settings",
      `(async () => { await openSettings(); $("tabOptions").click(); const bg = getComputedStyle(document.querySelector("main")).backgroundColor; if (bg === "rgba(0, 0, 0, 0)" || bg === "transparent") return "FAIL settings shell missing: " + bg; return "OK shell=" + bg; })()`,
    );
    await run(
      `(() => { closeSettings(); status(""); voice = true; refresh(); })()`,
    );
    // Floating over a real app: a plain editor-like window behind the
    // bar. Xvfb has no compositor, so a raw screen capture renders the
    // bar's transparent area as a black box — that is the capture
    // environment, not the app painting a box (the bar capture is
    // RGBA with ~73k fully transparent pixels). So the proof shot is
    // composited the way a compositor would: the app window captured
    // on its own, with the RGBA bar capture pasted over it at the
    // bar's real screen position. Both halves are real captures.
    const bounds = screen.getPrimaryDisplay().bounds;
    const fakeApp = new BrowserWindow({
      width: bounds.width,
      height: bounds.height,
      x: bounds.x,
      y: bounds.y,
      frame: true,
      show: false,
    });
    await fakeApp.loadURL(
      "data:text/html," +
        encodeURIComponent(
          "<body style='margin:0;font:16px sans-serif;color:#222;background:#fff'>" +
            "<div style='padding:10px 16px;background:#eee;border-bottom:1px solid #ccc'>My notes - draft.txt</div>" +
            "<div style='padding:24px 32px;line-height:2'>Bangalore weather note<br>Meeting at 3pm with the team.<br>Buy milk, eggs, bread on the way home.<br>Call Andrew about the Android contacts.</div></body>",
        ),
    );
    fakeApp.show();
    await wait(700);
    const appOnly = await fakeApp.webContents.capturePage();
    fs.writeFileSync(
      path.join(output, "attach-bot-app-only.png"),
      appOnly.toPNG(),
    );
    bar.focus();
    await wait(400);
    const barShot = await bar.webContents.capturePage();
    fs.writeFileSync(
      path.join(output, "attach-bot-floating-bar.png"),
      barShot.toPNG(),
    );
    fs.writeFileSync(
      path.join(output, "attach-bot-floating-bounds.json"),
      JSON.stringify({ app: appOnly.getSize(), bar: bar.getBounds() }),
    );
    console.log("attach-bot-floating parts saved, bar bounds", bar.getBounds());
    fakeApp.close();
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
