// AstraDesk premium UI screenshots: bar, settings top/bottom, teach
// overlay + bar, safety pause, speed dashboard. Mirrors
// scripts/rebuild-screenshots.js and scripts/skydive-verify.js; no real
// keys, logins or prompts.
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-shots-"));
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
      if (code) await run(code);
      await wait(400);
      const png = await win.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Settings top: privacy mode on, cap set, macro + history present.
    await shot(
      "astradesk-options",
      bar,
      `(async () => {
        $(\"tabOptions\").click();
        await sky.invoke(\"privacyMode\", true);
        await sky.invoke(\"dailyCap\", 50);
        await sky.invoke(\"saveMacro\", \"Morning setup\", [\"open calculator\", \"press primary+t\"]);
        $(\"privacyMode\").checked = true;
        $(\"dailyCap\").value = 50;
        $(\"callsToday\").textContent = \"Cloud calls today: 3 of 50\";
        $(\"fallbackNote\").textContent = \"If gemini fails, AstraDesk retries with api.\";
        await refreshMacros();
        await refreshHistory();
        $(\"macrosBox\").open = true;
        $(\"historyBox\").open = true;
        const list = $(\"historyList\");
        list.replaceChildren();
        const row = document.createElement(\"p\");
        row.textContent = \"10:24:11 · gemini · open calculator\";
        list.append(row);
      })()`,
    );
    // Settings bottom: footer must be fully visible, nothing cut off.
    await shot(
      "astradesk-options-bottom",
      bar,
      `(() => { const s = $(\"settings\"); s.scrollTop = s.scrollHeight; })()`,
    );
    // Teach mode on the overlay, then the confirm button in the bar.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await shot("astradesk-teach-overlay", overlay);
    await run(`closeSettings()`);
    await run(
      `status(\"Teach: next click is circled — confirm to click.\");$(\"confirmTeach\").hidden=false`,
    );
    await shot("astradesk-teach-bar", bar);
    overlay.webContents.send("clear");
    // Safety pause card in the bar.
    await run(
      `status(\"Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue.\");$(\"confirmSafety\").hidden=false`,
    );
    await shot("astradesk-safety", bar);
    await run(
      `$(\"confirmSafety\").hidden=true;$(\"confirmTeach\").hidden=true;status(\"\")`,
    );
    // Speed dashboard, scrolled into view.
    await shot(
      "astradesk-dashboard",
      bar,
      `(async () => {
        await openSettings();
        $(\"tabOptions\").click();
        $(\"teachMode\").checked = true;
        $(\"mouseSpeed\").value = \"fast\";
        $(\"streamFps\").value = 2;
        $(\"speedBox\").open = true;
        await refreshSpeed();
        $(\"speedBox\").scrollIntoView({ block: \"center\" });
      })()`,
    );
    // Bar with the privacy-mode status line, as the user sees it.
    await shot(
      "astradesk-bar",
      bar,
      `closeSettings();status(\"Privacy mode is on: local only.\");input.blur()`,
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
