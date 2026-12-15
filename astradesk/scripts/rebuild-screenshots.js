// Extra screenshots for the rebuild: the Options tab with privacy mode,
// daily cap, fallback note, macros and history, plus the bar itself.
// Mirrors scripts/screenshots.js setup; no real keys, logins or prompts.
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-rebuild-shots-"));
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
require("../app/local-services").discover = async (provider) => ({
  models: provider === "studio" ? ["Qwen4-35B-A3B-4bit"] : [],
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
    const run = (code) => bar.webContents.executeJavaScript(code);
    async function shot(name, code) {
      await run(code);
      await wait(400);
      const png = await bar.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Options tab: privacy mode on, cap set, a saved macro, history rows.
    await shot(
      "rebuild-options",
      `(async () => {
        $("tabOptions").click();
        await sky.invoke("privacyMode", true);
        await sky.invoke("dailyCap", 50);
        await sky.invoke("saveMacro", "Morning setup", ["open calculator", "press primary+t"]);
        $("privacyMode").checked = true;
        $("dailyCap").value = 50;
        $("callsToday").textContent = "Cloud calls today: 3 of 50";
        $("fallbackNote").textContent = "If gemini fails, AstraDesk retries with api.";
        await refreshMacros();
        await refreshHistory();
        $("macrosBox").open = true;
        $("historyBox").open = true;
        const list = $("historyList");
        list.replaceChildren();
        const row = document.createElement("p");
        row.textContent = "10:24:11 · gemini · open calculator";
        list.append(row);
      })()`,
    );
    // Same panel scrolled to the new sections at the bottom.
    await shot(
      "rebuild-options-bottom",
      `(() => { const s = $("settingsBody"); s.scrollTop = s.scrollHeight; })()`,
    );
    // Privacy row scrolled fully into view, with its measurements in the
    // history box so the layout can be checked from the shot alone.
    await shot(
      "rebuild-privacy-row",
      `(() => {
        const label = $("privacyMode").closest("label");
        label.scrollIntoView({ block: "center" });
        const r = label.getBoundingClientRect();
        const kid = label.querySelector("input").getBoundingClientRect();
        $("historyList").textContent =
          "label " + Math.round(r.width) + "x" + Math.round(r.height) +
          " input-top " + Math.round(kid.top - r.top);
      })()`,
    );
    // Bar with a privacy-mode status line, as the user sees it.
    await shot(
      "rebuild-bar",
      `closeSettings();status("Privacy mode is on: local only.");input.blur()`,
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
