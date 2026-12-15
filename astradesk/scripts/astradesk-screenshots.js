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
    // Settings top: privacy mode on, cap set, macro + history present.
    await shot(
      "astradesk-ui-fix-options-top",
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
    // Settings middle: Mouse speed row centred in the body, fully readable.
    await shot(
      "astradesk-ui-fix-options-middle",
      bar,
      `(() => { $(\"mouseSpeed\").scrollIntoView({ block: \"center\" }); })()`,
    );
    // Settings bottom: scrolled to the very end. The footer is a static
    // flex child outside #settingsBody, so the last row must sit fully
    // above it — prove it in-page instead of trusting the screenshot.
    await shot(
      "astradesk-ui-fix-options-bottom",
      bar,
      `(() => {
        const body = $("settingsBody");
        body.scrollTop = body.scrollHeight;
        const footer = $("settingsActions").getBoundingClientRect();
        const rows = [...document.querySelectorAll("#optionsPage label, #optionsPage p, #optionsPage details")];
        // checkVisibility drops rows hidden inside a closed <details>:
        // getBoundingClientRect alone still reports their would-be
        // position, which looks like a footer overlap that is not real.
        const visible = rows.filter((r) => {
          const b = r.getBoundingClientRect();
          return (
            b.height > 0 &&
            b.bottom > 0 &&
            b.top < footer.top &&
            r.checkVisibility({ checkVisibilityCSS: true })
          );
        });
        const last = visible[visible.length - 1];
        const diag = "scrollTop=" + body.scrollTop + " scrollHeight=" + body.scrollHeight + " clientHeight=" + body.clientHeight + " visible=" + visible.length + (last ? " last=" + last.tagName + "#" + last.id + " bottom=" + Math.round(last.getBoundingClientRect().bottom) + " footerTop=" + Math.round(footer.top) : " last=none");
        if (!last) return "FAIL no options row visible at bottom; " + diag;
        if (last.getBoundingClientRect().bottom > footer.top + 1) return "FAIL last options row overlaps the footer; " + diag;
        if (body.scrollHeight - body.scrollTop - body.clientHeight > 2) return "FAIL settings body did not scroll to the bottom; " + diag;
        return "OK " + diag;
      })()`,
    );
    // Teach mode on the overlay, then the confirm button in the bar.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await shot("astradesk-ui-fix-teach-overlay", overlay);
    await run(`closeSettings()`);
    await run(
      `status(\"Teach: next click is circled — confirm to click.\");$(\"confirmTeach\").hidden=false;syncRobotHead()`,
    );
    await shot("astradesk-ui-fix-teach-bar", bar);
    overlay.webContents.send("clear");
    // Safety pause card in the bar.
    await run(
      `status(\"Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue.\");$(\"confirmSafety\").hidden=false;syncRobotHead()`,
    );
    await shot("astradesk-ui-fix-safety", bar);
    await run(
      `$(\"confirmSafety\").hidden=true;$(\"confirmTeach\").hidden=true;status(\"\")`,
    );
    // Speed dashboard, scrolled into view.
    await shot(
      "astradesk-ui-fix-dashboard",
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
    // Prove the placeholder fits: an empty input whose placeholder
    // overflows reports scrollWidth > clientWidth.
    await shot(
      "astradesk-ui-fix-bar",
      bar,
      `(() => { closeSettings(); status(\"Privacy mode is on: local only.\"); input.blur(); if (input.scrollWidth > input.clientWidth + 1) throw new Error(\"Command placeholder is truncated\"); })()`,
    );
    // Conversation view: grey user bubble + white assistant bubble + Alfred.
    await shot(
      "astradesk-ui-fix-chat",
      bar,
      `(() => { closeSettings(); $(\"userBubble\").textContent = \"Open calculator\"; $(\"userBubble\").hidden = false; status(\"Calculator is open.\"); input.blur(); })()`,
    );
    // Thinking state: Alfred + "Alfred Thinking..." + bouncing dots.
    await shot(
      "astradesk-ui-fix-thinking",
      bar,
      `(() => { closeSettings(); $(\"userBubble\").textContent = \"What is on my screen?\"; $(\"userBubble\").hidden = false; $(\"answer\").textContent = \"\"; $(\"thinking\").hidden = false; $(\"response\").hidden = false; input.blur(); })()`,
    );
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
