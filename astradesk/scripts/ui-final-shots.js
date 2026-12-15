// Final UI check screenshots: every key state, re-shot after the
// ui-final fixes, saved as ui-final-*.png (old shots kept, not
// overwritten). Real rendering in the real bar + overlay windows under
// Xvfb — no mocks, no real keys. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/ui-final-shots.js
const { app, BrowserWindow, nativeTheme } = require("electron");
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-ui-final-"));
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
    const overlay = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("overlay.html"),
    );
    if (!bar || !overlay) throw Error("Bar or overlay window missing");
    const run = (code) => bar.webContents.executeJavaScript(code);
    const runOverlay = (code) => overlay.webContents.executeJavaScript(code);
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
    // Settings top, with privacy on, a cap, a macro and history present.
    await shot(
      "ui-final-options-top",
      bar,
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
        return "OK";
      })()`,
    );
    // Settings middle: scroll to the Mouse speed row and let snap
    // settle. Assert the row we scrolled to is fully visible, and
    // report any row sliced at the scrollport bottom edge.
    await shot(
      "ui-final-options-middle",
      bar,
      `(async () => {
        const body = $("settingsBody");
        $("mouseSpeed").scrollIntoView({ block: "center" });
        await new Promise((r) => setTimeout(r, 600));
        const b = body.getBoundingClientRect();
        const rows = [...document.querySelectorAll("#optionsPage label, #optionsPage p, #optionsPage details")].filter((r) => r.checkVisibility({ checkVisibilityCSS: true }));
        const target = rows.find((r) => r.querySelector("#mouseSpeed") || r.id === "mouseSpeedHint");
        const tb = $("mouseSpeed").getBoundingClientRect();
        if (tb.top < b.top - 1 || tb.bottom > b.bottom + 1) return "FAIL mouse speed row not fully visible: top=" + Math.round(tb.top) + " bottom=" + Math.round(tb.bottom) + " bodyTop=" + Math.round(b.top) + " bodyBottom=" + Math.round(b.bottom);
        const sliced = rows.filter((r) => { const x = r.getBoundingClientRect(); return x.top < b.bottom - 1 && x.bottom > b.bottom + 1 && x.top >= b.top; }).map((r) => r.tagName + "#" + (r.id || "?"));
        return "OK sliced-at-bottom-edge=[" + sliced.join(",") + "]";
      })()`,
    );
    // Settings bottom: scrolled to the very end; the last row must sit
    // fully above the footer.
    await shot(
      "ui-final-options-bottom",
      bar,
      `(() => {
        const body = $("settingsBody");
        body.scrollTop = body.scrollHeight;
        const footer = $("settingsActions").getBoundingClientRect();
        const rows = [...document.querySelectorAll("#optionsPage label, #optionsPage p, #optionsPage details")];
        const visible = rows.filter((r) => {
          const b = r.getBoundingClientRect();
          return b.height > 0 && b.bottom > 0 && b.top < footer.top && r.checkVisibility({ checkVisibilityCSS: true });
        });
        const last = visible[visible.length - 1];
        if (!last) return "FAIL no options row visible at bottom";
        if (last.getBoundingClientRect().bottom > footer.top + 1) return "FAIL last options row overlaps the footer";
        if (body.scrollHeight - body.scrollTop - body.clientHeight > 2) return "FAIL settings body did not scroll to the bottom";
        return "OK last=" + last.tagName + "#" + (last.id || "?");
      })()`,
    );
    // Light theme: full settings top / middle / bottom, then the bar.
    nativeTheme.themeSource = "light";
    await wait(400);
    await shot(
      "ui-final-light-options-top",
      bar,
      `(() => { $("settingsBody").scrollTop = 0; return "OK"; })()`,
    );
    await shot(
      "ui-final-light-options-middle",
      bar,
      `(async () => { $("mouseSpeed").scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 600)); return "OK"; })()`,
    );
    await shot(
      "ui-final-light-options-bottom",
      bar,
      `(() => { const body = $("settingsBody"); body.scrollTop = body.scrollHeight; return "OK"; })()`,
    );
    await shot(
      "ui-final-light-bar",
      bar,
      `(() => { closeSettings(); status("Privacy mode is on: local only."); input.blur(); return "OK"; })()`,
    );
    nativeTheme.themeSource = "dark";
    await wait(400);
    // Robot head states, driven through the app's own state setters.
    const stateShot = (name, code) =>
      shot(
        name,
        bar,
        `(async () => { closeSettings(); ${code} await new Promise((r) => setTimeout(r, 900)); const pill = $("pillText").textContent; return "OK pill=" + pill; })()`,
      );
    await stateShot("ui-final-robot-listening", `voice = true; refresh();`);
    await stateShot(
      "ui-final-robot-thinking",
      `voice = false; busy = true; orbTask = ""; $("answer").textContent = ""; refresh(); $("thinking").hidden = false; $("response").hidden = false;`,
    );
    await stateShot(
      "ui-final-robot-working",
      `busy = true; orbTask = "Open calculator"; $("userBubble").textContent = "Open calculator"; $("userBubble").hidden = false; $("answer").textContent = ""; refresh();`,
    );
    await stateShot(
      "ui-final-robot-error",
      `busy = false; fail(new Error("Calculator is not installed"));`,
    );
    await stateShot("ui-final-robot-happy", `status("Done");`);
    // Pill: user command and assistant reply are DIFFERENT texts.
    await shot(
      "ui-final-pill",
      bar,
      `(async () => { closeSettings(); $("userBubble").textContent = "Call Andrew"; $("userBubble").hidden = false; status("Which Andrew? Several contacts match that name, pick one"); input.blur(); await new Promise((r) => setTimeout(r, 900)); const pill = $("pillText").textContent; return pill.indexOf("Which Andrew") === 0 ? "OK pill=" + pill : "FAIL pill=" + pill; })()`,
    );
    // Teach overlay (64px head now) + teach bar.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await shot("ui-final-teach-overlay", overlay);
    await run(`closeSettings()`);
    await run(
      `status("Teach: next click is circled — confirm to click.");$("confirmTeach").hidden=false;syncRobotHead()`,
    );
    await shot("ui-final-teach-bar", bar);
    overlay.webContents.send("clear");
    // Safety pause: the pill must now read "Paused · Safety check",
    // not "AstraDesk ready", and the head must show the pause.
    await shot(
      "ui-final-safety",
      bar,
      `(() => { status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue."); $("confirmSafety").hidden = false; syncRobotHead(); const pill = $("pillText").textContent; return pill === "Paused · Safety check" ? "OK pill=" + pill : "FAIL pill=" + pill; })()`,
    );
    await run(
      `$("confirmSafety").hidden=true;$("confirmTeach").hidden=true;status("")`,
    );
    // Speed dashboard.
    await shot(
      "ui-final-dashboard",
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
        return "OK";
      })()`,
    );
    // Bar with the privacy-mode status line; prove the placeholder fits.
    await shot(
      "ui-final-bar",
      bar,
      `(() => { closeSettings(); status("Privacy mode is on: local only."); input.blur(); if (input.scrollWidth > input.clientWidth + 1) return "FAIL command placeholder is truncated"; return "OK"; })()`,
    );
    // Conversation view: grey user bubble + white assistant bubble.
    await shot(
      "ui-final-chat",
      bar,
      `(() => { closeSettings(); $("userBubble").textContent = "Open calculator"; $("userBubble").hidden = false; status("Calculator is open."); input.blur(); return "OK"; })()`,
    );
    // Thinking state, driven properly: busy with no reply yet.
    await shot(
      "ui-final-thinking",
      bar,
      `(() => { closeSettings(); $("userBubble").textContent = "What is on my screen?"; $("userBubble").hidden = false; busy = true; orbTask = ""; $("answer").textContent = ""; refresh(); $("thinking").hidden = false; $("response").hidden = false; input.blur(); const pill = $("pillText").textContent; return pill === "Thinking…" ? "OK pill=" + pill : "FAIL pill=" + pill; })()`,
    );
    // Agent cursor mid-move on the overlay. Send the position twice so
    // the eased cursor snaps onto the target, and move the real system
    // pointer to the same point so the shot shows one arrow, not two.
    await run(`busy = false; status("");`);
    try {
      execSync("xdotool mousemove 600 400", { stdio: "ignore" });
    } catch (e) {
      console.log(
        "xdotool mousemove unavailable, cursor shot may show the system pointer elsewhere",
      );
    }
    overlay.webContents.send("cursor", {
      x: 600,
      y: 400,
      label: "Click Save",
    });
    await wait(600);
    overlay.webContents.send("cursor", {
      x: 600,
      y: 400,
      label: "Click Save",
      click: true,
    });
    await wait(300);
    const cursorOk = await runOverlay(
      `(() => { const c = document.querySelector("#agentCursor"); if (!c) return "FAIL no agent cursor in overlay"; const label = c.querySelector(".cursor-label"); const m = /translate3d\\((\\d+)px, (\\d+)px/.exec(c.style.transform || ""); if (!m || Math.abs(+m[1] - 600) > 2 || Math.abs(+m[2] - 400) > 2) return "FAIL cursor not snapped to target: " + c.style.transform; return label && label.textContent === "Click Save" ? "OK" : "FAIL cursor label=" + (label && label.textContent); })()`,
    );
    console.log("ui-final-cursor diag:", cursorOk);
    if (String(cursorOk).startsWith("FAIL")) throw new Error(cursorOk);
    const cursorPng = await overlay.webContents.capturePage();
    fs.writeFileSync(
      path.join(output, "ui-final-cursor.png"),
      cursorPng.toPNG(),
    );
    console.log("ui-final-cursor", cursorPng.getSize());
    overlay.webContents.send("cursor", { hide: true });
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
