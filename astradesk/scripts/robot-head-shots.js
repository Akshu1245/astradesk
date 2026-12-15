// Robot-head screenshots: all four shapes on dark + light, then the
// five live states in the bar. Real rendering in the real bar window
// under Xvfb — no mocks, no real keys. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/robot-head-shots.js
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-robot-"));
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
    async function shot(name, code) {
      if (code) {
        const result = await run(code);
        if (typeof result === "string" && result.startsWith("FAIL")) {
          throw Error(result);
        }
      }
      await wait(600);
      const png = await bar.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Shape comparison: four heads in a row, AstraDesk colours, idle.
    // Mounted in a scratch row (not shipped UI) so the shapes are judged
    // side by side at the real size, on dark and on light.
    const shapesCode = (bg) => `(async () => {
      document.body.classList.remove("orb-mode");
      closeSettings();
      let row = document.getElementById("shapeRow");
      if (row) row.remove();
      row = document.createElement("div");
      row.id = "shapeRow";
      row.style.cssText = "display:flex;gap:8px;align-items:flex-start;justify-content:center;background:${bg};padding:16px 8px 24px;border-radius:12px;";
      document.querySelector("main").prepend(row);
      window.__shapeHeads = [];
      for (const shape of ["rectangle", "square", "circle", "hexagon"]) {
        const cell = document.createElement("div");
        cell.style.cssText = "text-align:center;color:#e9edf5;font:600 12px sans-serif;";
        row.append(cell);
        const head = window.RobotHeadEngine.mountRobotHead(cell, { shape: shape, state: "idle", size: 104, color: "#2456c8", trimColor: "#aebdd6", screenColor: "#e8f2ff", antenna: true, interactive: false });
        window.__shapeHeads.push(head);
        const cap = document.createElement("div");
        cap.textContent = shape;
        cell.append(cap);
      }
      await new Promise((r) => setTimeout(r, 900));
      return "OK";
    })()`;
    await shot("robot-head-shapes-dark", shapesCode("#0d1526"));
    await shot(
      "robot-head-shapes-light",
      `(async () => { document.getElementById("shapeRow").style.background = "#f4f5f7"; return "OK"; })()`,
    );
    await run(
      `(() => { window.__shapeHeads.forEach((h) => h.destroy()); document.getElementById("shapeRow").remove(); })()`,
    );
    // Live states in the real presence: the head is mounted in #orb by
    // bar.js; drive it through the app's own state setter.
    const stateShot = (name, code) =>
      shot(
        name,
        `(async () => { closeSettings(); ${code} await new Promise((r) => setTimeout(r, 900)); return "OK"; })()`,
      );
    await stateShot("robot-head-listening", `voice = true; refresh();`);
    await stateShot(
      "robot-head-thinking",
      `voice = false; busy = true; orbTask = ""; $("answer").textContent = ""; refresh();`,
    );
    await stateShot(
      "robot-head-working",
      `busy = true; orbTask = "Open calculator"; $("userBubble").textContent = "Open calculator"; $("userBubble").hidden = false; $("answer").textContent = ""; refresh();`,
    );
    await stateShot(
      "robot-head-error",
      `busy = false; fail(new Error("Calculator is not installed"));`,
    );
    await stateShot("robot-head-happy", `status("Done");`);
    // Pill + cursor still working with the head in place. The user
    // command and the assistant reply are DIFFERENT texts: the old
    // staging set both to the clarification question, so the shot
    // looked like the assistant was echoing the user.
    await shot(
      "robot-head-pill",
      `(async () => { closeSettings(); $("userBubble").textContent = "Call Andrew"; $("userBubble").hidden = false; status("Which Andrew? Several contacts match that name, pick one"); input.blur(); return "OK"; })()`,
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
