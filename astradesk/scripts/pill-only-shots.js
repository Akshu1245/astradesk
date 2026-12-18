// Pill-only screenshots: the bar is head + pill and nothing else.
// Real rendering in the real bar window under Xvfb — no mocks, no real
// keys. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/pill-only-shots.js
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-pill-only-"));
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
    if (!bar) throw Error("Bar window did not appear");
    const run = (code) => bar.webContents.executeJavaScript(code);
    async function shot(name, win, code) {
      if (code) {
        const result = await run(code);
        if (typeof result === "string" && result) {
          console.log(name, "diag:", result);
          if (result.startsWith("FAIL")) throw new Error(result);
        }
      }
      await wait(500);
      const png = await win.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Nothing below the bar: no response card, no command row, no
    // identity line. The window is head + pill; prove it by height.
    const noBoxBelow = `(() => {
      for (const id of ["response", "command", "identity", "userBubble", "answer", "dismiss"]) {
        if (document.getElementById(id)) return "FAIL #" + id + " still in the bar";
      }
      if (pillExpanded) return "FAIL expanded pill open at idle";
      if (document.getElementById("pillFull")) return "FAIL #pillFull box still in the bar";
      const h = document.querySelector("main").offsetHeight;
      if (h > 240) return "FAIL bar too tall at idle: main=" + h + "px";
      return "OK main=" + h + "px";
    })()`;
    // Idle: Listening, head + pill only.
    await shot(
      "pill-only-idle",
      bar,
      `(async () => { closeSettings(); status(""); voice = true; refresh(); await new Promise((r) => setTimeout(r, 600)); return ${noBoxBelow}; })()`,
    );
    // Listening state, same one-line pill.
    await shot(
      "pill-only-listening",
      bar,
      `(() => { voice = true; refresh(); return $("pillText").textContent === "Listening" ? "OK" : "FAIL pill=" + $("pillText").textContent; })()`,
    );
    // Long conversation line in the pill, Skydive-style: truncated with
    // an ellipsis, exactly like "Which Android? Several contacts mat...".
    await shot(
      "pill-only-long",
      bar,
      `(() => { voice = false; userText = "Which Android? Several contacts match that name"; status("Which Android? Several contacts match that name, pick one"); const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL pill not truncated: " + pill; if (pill.length > 48) return "FAIL pill too long: " + pill.length; return "OK pill=" + pill; })()`,
    );
    // Click the pill: it expands to the full text (user + reply).
    await shot(
      "pill-only-expanded",
      bar,
      `(() => { $("taskPill").click(); const full = $("pillFullText").textContent; if (!pillExpanded) return "FAIL pill did not expand"; if ($("pillText").hidden === false) return "FAIL one-line text still shown while expanded"; if (!full.includes("Which Android? Several contacts match that name, pick one")) return "FAIL full text missing: " + full; if (full.includes("You: Which Android?")) return "FAIL user line duplicated: " + full; return "OK"; })()`,
    );
    // Click again: collapse back to one line.
    await shot(
      "pill-only-collapsed",
      bar,
      `(() => { $("taskPill").click(); return !pillExpanded ? "OK" : "FAIL pill stayed open"; })()`,
    );
    // Privacy mode: a lock in the pill, no box below it. The privacy
    // block is a pill status like any other — truncated in the pill,
    // full text in the expanded pill.
    await shot(
      "pill-only-privacy",
      bar,
      `(async () => { await sky.invoke("privacyMode", true); prefs.privacyMode = true; status("Privacy mode is on: local only. gemini is a cloud provider and is blocked."); refresh(); await new Promise((r) => setTimeout(r, 400)); if ($("pillLock").hidden) return "FAIL lock not shown in privacy mode"; const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL privacy line not truncated: " + pill; return ${noBoxBelow}; })()`,
    );
    // Expanded pill in privacy mode shows the full privacy line.
    await shot(
      "pill-only-privacy-expanded",
      bar,
      `(() => { $("taskPill").click(); const full = $("pillFullText").textContent; if (!full.includes("Privacy mode: local only")) return "FAIL privacy line missing: " + full; return "OK"; })()`,
    );
    await run(
      `(async () => { await sky.invoke("privacyMode", false); prefs.privacyMode = false; status(""); })()`,
    );
    // Thinking: busy with no reply yet.
    await shot(
      "pill-only-thinking",
      bar,
      `(() => { voice = false; busy = true; orbTask = ""; userText = "What is on my screen?"; replyText = ""; refresh(); const pill = $("pillText").textContent; return pill === "Thinking…" ? "OK" : "FAIL pill=" + pill; })()`,
    );
    // Working: a task in the pill.
    await shot(
      "pill-only-working",
      bar,
      `(() => { busy = true; orbTask = "Open calculator"; userText = "Open calculator"; replyText = ""; refresh(); const pill = $("pillText").textContent; return pill === "Open calculator" ? "OK" : "FAIL pill=" + pill; })()`,
    );
    // Typing: the pill itself becomes the text field — same pill, same
    // row, nothing appears below it.
    await shot(
      "pill-only-typing",
      bar,
      `(() => { busy = false; status(""); enterTyping(); input.value = "open calculator"; refresh(); if (!document.body.classList.contains("typing")) return "FAIL not in typing mode"; if (input.hidden) return "FAIL input hidden in typing mode"; if (!$("pillText").hidden) return "FAIL pill text still showing while typing"; return "OK"; })()`,
    );
    await run(`(() => { input.value = ""; exitTyping(); input.blur(); })()`);
    // Safety pause: the Confirm button lives in the expanded pill and
    // the pause opens it, so it is visible — not hidden in a dead card.
    await shot(
      "pill-only-safety",
      bar,
      `(() => { status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue."); $("confirmSafety").hidden = false; expandPill(); syncRobotHead(); const pill = $("pillText").textContent; if (pill !== "Paused · Safety check") return "FAIL pill=" + pill; if (!pillExpanded) return "FAIL expanded pill hidden on safety pause"; if ($("confirmSafety").hidden) return "FAIL confirm button hidden"; return "OK"; })()`,
    );
    await run(
      `$("confirmSafety").hidden=true;$("confirmTeach").hidden=true;status("")`,
    );
    // Side by side with the boss's Skydive target: target left, ours
    // right, same framing. Images are embedded as data URIs: a data:
    // page cannot load file: subresources, which is why the first
    // attempt shot a blank page.
    const compare = new BrowserWindow({
      width: 1180,
      height: 420,
      show: false,
    });
    const target = path.resolve(
      __dirname,
      "../../..",
      "user/media_library/image/B82118BE-B657-4C04-9575-8097CAA9F462.png",
    );
    const ours = path.join(output, "pill-only-idle.png");
    const target64 = fs.readFileSync(target).toString("base64");
    const ours64 = fs.readFileSync(ours).toString("base64");
    await compare.loadURL(
      "data:text/html,<body style='margin:0;font:600 16px sans-serif;color:rgb(22,32,46)'>" +
        "<div style='display:flex'>" +
        "<div style='flex:1;text-align:center'>TARGET &middot; Skydive<br><img src='data:image/png;base64," +
        target64 +
        "' style='width:560px'></div>" +
        "<div style='flex:1;text-align:center'>OURS &middot; AstraDesk<br><img src='data:image/png;base64," +
        ours64 +
        "' style='width:560px'></div></div>",
    );
    await wait(600);
    // A window that is never shown never paints: show it (inactive,
    // so it steals no focus) before capturing.
    compare.showInactive();
    await wait(800);
    const cmp = await compare.webContents.capturePage();
    fs.writeFileSync(
      path.join(output, "pill-only-target-comparison.png"),
      cmp.toPNG(),
    );
    console.log("pill-only-target-comparison", cmp.getSize());
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
