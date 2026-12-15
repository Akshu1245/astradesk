// Check round screenshots: every key state, re-shot after the check
// fixes, saved as check-*.png (old shots kept, not overwritten). Real
// rendering in the real bar + overlay windows under Xvfb — no mocks, no
// real keys. Merges the pill-only bar states and the ui-final settings /
// teach / safety / dashboard / cursor coverage, in both themes. Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/check-shots.js
const { app, BrowserWindow, nativeTheme } = require("electron");
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-check-"));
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
    // Bar idle: Listening, head + pill only.
    await shot(
      "check-bar-idle",
      bar,
      `(async () => { closeSettings(); status(""); voice = true; refresh(); await new Promise((r) => setTimeout(r, 600)); return ${noBoxBelow}; })()`,
    );
    // Bar listening.
    await shot(
      "check-bar-listening",
      bar,
      `(() => { voice = true; refresh(); return $("pillText").textContent === "Listening" ? "OK" : "FAIL pill=" + $("pillText").textContent; })()`,
    );
    // Bar thinking: busy with no reply yet.
    await shot(
      "check-bar-thinking",
      bar,
      `(() => { voice = false; busy = true; orbTask = ""; userText = "What is on my screen?"; replyText = ""; refresh(); const pill = $("pillText").textContent; return pill === "Thinking…" ? "OK" : "FAIL pill=" + pill; })()`,
    );
    // Long conversation line in the pill: truncated with an ellipsis.
    await shot(
      "check-bar-long",
      bar,
      `(() => { voice = false; busy = false; userText = "Which Android? Several contacts match that name"; status("Which Android? Several contacts match that name, pick one"); const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL pill not truncated: " + pill; if (pill.length > 48) return "FAIL pill too long: " + pill.length; return "OK pill=" + pill; })()`,
    );
    // Click the pill: it expands to the full text (user + reply).
    await shot(
      "check-pill-expanded",
      bar,
      `(() => { $("taskPill").click(); const full = $("pillFullText").textContent; if (!pillExpanded) return "FAIL pill did not expand"; if ($("pillFullText").hidden) return "FAIL full text hidden"; if ($("pillText").hidden === false) return "FAIL one-line text still shown while expanded"; if (!full.includes("Which Android? Several contacts match that name, pick one")) return "FAIL full text missing: " + full; if (full.includes("You: Which Android?")) return "FAIL user line duplicated: " + full; const n = full.split("Which Android? Several contacts match that name").length - 1; if (n !== 1) return "FAIL utterance shown " + n + " times: " + full; return "OK"; })()`,
    );
    await run(`(() => { $("taskPill").click(); status(""); })()`);
    // Privacy mode: a lock in the pill, no box below it.
    await shot(
      "check-privacy",
      bar,
      `(async () => { await sky.invoke("privacyMode", true); prefs.privacyMode = true; status("Privacy mode is on: local only. gemini is a cloud provider and is blocked."); refresh(); await new Promise((r) => setTimeout(r, 400)); if ($("pillLock").hidden) return "FAIL lock not shown in privacy mode"; const pill = $("pillText").textContent; if (!pill.endsWith("…")) return "FAIL privacy line not truncated: " + pill; return ${noBoxBelow}; })()`,
    );
    await run(
      `(async () => { await sky.invoke("privacyMode", false); prefs.privacyMode = false; status(""); })()`,
    );
    // Settings top, with privacy on, a cap, a macro and history present.
    // openSettings() first: the bar shots above closed the onboarding
    // settings, and clicking a tab alone only switches the page inside
    // the hidden form — it does not reopen it.
    await shot(
      "check-settings-top-dark",
      bar,
      `(async () => {
        await openSettings();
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
    // Settings middle: scroll to the Mouse speed row and let snap settle.
    await shot(
      "check-settings-middle-dark",
      bar,
      `(async () => {
        const body = $("settingsBody");
        $("mouseSpeed").scrollIntoView({ block: "center" });
        await new Promise((r) => setTimeout(r, 600));
        const b = body.getBoundingClientRect();
        const tb = $("mouseSpeed").getBoundingClientRect();
        if (tb.top < b.top - 1 || tb.bottom > b.bottom + 1) return "FAIL mouse speed row not fully visible: top=" + Math.round(tb.top) + " bottom=" + Math.round(tb.bottom) + " bodyTop=" + Math.round(b.top) + " bodyBottom=" + Math.round(b.bottom);
        return "OK";
      })()`,
    );
    // Settings bottom: scrolled to the very end; the last row must sit
    // fully above the footer.
    await shot(
      "check-settings-bottom-dark",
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
      "check-settings-top-light",
      bar,
      `(() => { $("settingsBody").scrollTop = 0; return "OK"; })()`,
    );
    await shot(
      "check-settings-middle-light",
      bar,
      `(async () => { $("mouseSpeed").scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 600)); return "OK"; })()`,
    );
    await shot(
      "check-settings-bottom-light",
      bar,
      `(() => { const body = $("settingsBody"); body.scrollTop = body.scrollHeight; return "OK"; })()`,
    );
    await shot(
      "check-bar-light",
      bar,
      `(() => { closeSettings(); status("Privacy mode is on: local only."); input.blur(); return "OK"; })()`,
    );
    nativeTheme.themeSource = "dark";
    await wait(400);
    // Teach overlay (64px head) + teach bar.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await shot("check-teach-overlay", overlay);
    await run(`closeSettings()`);
    await run(
      `status("Teach: next click is circled — confirm to click.");$("confirmTeach").hidden=false;expandPill();syncRobotHead()`,
    );
    await shot("check-teach-bar", bar);
    overlay.webContents.send("clear");
    // Safety pause: the pill must read "Paused · Safety check", and
    // the head must show the pause.
    await shot(
      "check-safety",
      bar,
      `(() => { status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue."); $("confirmSafety").hidden = false; expandPill(); syncRobotHead(); const pill = $("pillText").textContent; return pill === "Paused · Safety check" ? "OK pill=" + pill : "FAIL pill=" + pill; })()`,
    );
    await run(
      `$("confirmSafety").hidden=true;$("confirmTeach").hidden=true;status("")`,
    );
    // Speed dashboard.
    await shot(
      "check-dashboard",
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
    // Agent cursor mid-move on the overlay.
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
    console.log("check-cursor diag:", cursorOk);
    if (String(cursorOk).startsWith("FAIL")) throw new Error(cursorOk);
    const cursorPng = await overlay.webContents.capturePage();
    fs.writeFileSync(path.join(output, "check-cursor.png"), cursorPng.toPNG());
    console.log("check-cursor", cursorPng.getSize());
    overlay.webContents.send("cursor", { hide: true });
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
