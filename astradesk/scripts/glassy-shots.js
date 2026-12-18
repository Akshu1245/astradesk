// GlassyUI round screenshots: every key state, re-shot with the glass
// system on, saved as glassy-*.png (old shots kept, not overwritten).
// Real rendering in the real bar + overlay windows under Xvfb — no
// mocks, no real keys.
//
// Xvfb has no compositor, so a transparent window shows the desktop
// behind it only on a real composited desktop. What this script CAN
// prove: the frost renders (backdrop-filter blur + tint + specular
// rim) over a sharp in-page backdrop. A test-only backdrop div —
// saturated vertical stripes crossed by black/white bars, sharp edges
// in both directions — is injected into each page behind the UI (it
// lives in this script, never in the app). The pill, the head disc,
// the panel and the chips blur it; the shots show the blur, and a
// pixel check afterwards measures the edge softening. What only a
// real composited desktop proves: that the same frost blurs the live
// desktop behind the transparent window. A desktopCapturer screen grab
// is attempted too (glassy-screen-idle.png); under Xvfb it shows the
// window over black, which is the harness limit, not a glass result.
// Run:
//   ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a node scripts/start.js scripts/glassy-shots.js
const {
  app,
  BrowserWindow,
  nativeTheme,
  desktopCapturer,
} = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-glassy-"));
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
// Test-only desktop stand-in: sharp saturated stripes crossed by
// black/white bars, fixed behind the UI (z-index -1). The glass
// frosts it; a flat backdrop would hide the blur entirely.
const BACKDROP = `(() => {
  if (document.getElementById("glassTestBackdrop")) return "OK already";
  const d = document.createElement("div");
  d.id = "glassTestBackdrop";
  d.setAttribute("aria-hidden", "true");
  d.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none;"
    + "background:"
    + "repeating-linear-gradient(0deg,rgba(255,255,255,0.9) 0 9px,rgba(0,0,0,0.9) 9px 18px),"
    + "repeating-linear-gradient(90deg,#d62728 0 28px,#ff7f0e 28px 56px,#2ca02c 56px 84px,#1f77b4 84px 112px,#9467bd 112px 140px,#8c564b 140px 168px);";
  document.body.append(d);
  return "OK";
})()`;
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
    console.log("backdrop bar:", await run(BACKDROP));
    console.log("backdrop overlay:", await runOverlay(BACKDROP));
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
    // Bar frame rate with the glass on: 2s of rAF ticks while the head
    // animates. Xvfb has no vsync, so this is a smoke number (glass
    // must not collapse the frame rate), not a display refresh rate.
    const fps = await run(
      `(async () => {
        const t0 = performance.now();
        let n = 0;
        await new Promise((res) => {
          const tick = () => {
            n++;
            if (performance.now() - t0 < 2000) requestAnimationFrame(tick);
            else res();
          };
          requestAnimationFrame(tick);
        });
        return "fps=" + (n / ((performance.now() - t0) / 1000)).toFixed(1);
      })()`,
    );
    console.log("bar raf:", fps);
    // Idle, then listening / thinking / working, driven through the
    // app's own state setters. The idle shot also reads the frost
    // back off the pill's ::before and fails if it is not filtering.
    await shot(
      "glassy-idle",
      bar,
      `(async () => { closeSettings(); busy = false; voice = false; status(""); input.blur(); await new Promise((r) => setTimeout(r, 900)); const cs = getComputedStyle($("taskPill"), "::before"); const filter = cs.backdropFilter || ""; if (!filter.includes("blur(")) return "FAIL pill ::before has no backdrop blur: " + filter; return "OK theme=" + document.documentElement.dataset.lgTheme + " pillFilter=" + filter + " pillTint=" + cs.backgroundColor; })()`,
    );
    const stateShot = (name, code) =>
      shot(
        name,
        bar,
        `(async () => { closeSettings(); ${code} await new Promise((r) => setTimeout(r, 900)); const pill = $("pillText").textContent; return "OK pill=" + pill; })()`,
      );
    await stateShot("glassy-listening", `voice = true; refresh();`);
    await stateShot(
      "glassy-thinking",
      `voice = false; busy = true; orbTask = ""; replyText = ""; refresh();`,
    );
    await stateShot(
      "glassy-working",
      `busy = true; orbTask = "Open calculator"; userText = "Open calculator"; replyText = ""; refresh();`,
    );
    // Pill expanded: the full exchange lives inside the same pill.
    await shot(
      "glassy-pill-expanded",
      bar,
      `(async () => { closeSettings(); userText = "Call Andrew"; status("Which Andrew? Several contacts match that name, pick one"); expandPill(); input.blur(); await new Promise((r) => setTimeout(r, 900)); return "OK pill=" + $("pillText").textContent; })()`,
    );
    // Privacy: lock in the pill + privacy status line. refresh() re-reads
    // prefs.privacyMode for the lock; the invoke alone does not repaint it.
    await shot(
      "glassy-privacy",
      bar,
      `(async () => { closeSettings(); prefs = await sky.invoke("privacyMode", true); refresh(); status("Privacy mode is on: local only."); input.blur(); await new Promise((r) => setTimeout(r, 900)); return "OK lockHidden=" + $("pillLock").hidden + " prefsPrivacy=" + prefs?.privacyMode; })()`,
    );
    // Safety pause: expanded pill + Confirm, head paused.
    await shot(
      "glassy-safety",
      bar,
      `(() => { status("Safety check: Text looks like a credential — never type secrets. Confirm in the bar to continue."); $("confirmSafety").hidden = false; expandPill(); syncRobotHead(); const pill = $("pillText").textContent; return pill === "Paused · Safety check" ? "OK pill=" + pill : "FAIL pill=" + pill; })()`,
    );
    await run(
      `$("confirmSafety").hidden=true;$("confirmTeach").hidden=true;status("")`,
    );
    // Teach bar: confirm waiting in the pill.
    await run(
      `status("Teach: next click is circled — confirm to click.");$("confirmTeach").hidden=false;expandPill();syncRobotHead()`,
    );
    await shot("glassy-teach-bar", bar);
    await run(`$("confirmTeach").hidden=true;collapsePill();status("")`);
    // Settings top, with privacy on, a cap, a macro and history present.
    // openSettings first: the bar shots above closed settings, and a
    // click on a hidden tab does nothing.
    await shot(
      "glassy-settings-top",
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
    await shot(
      "glassy-settings-middle",
      bar,
      `(async () => { $("mouseSpeed").scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 600)); return "OK"; })()`,
    );
    await shot(
      "glassy-settings-bottom",
      bar,
      `(() => { const body = $("settingsBody"); body.scrollTop = body.scrollHeight; return "OK"; })()`,
    );
    // Speed dashboard.
    await shot(
      "glassy-dashboard",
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
    // Light theme: settings top / middle / bottom, then the bar.
    nativeTheme.themeSource = "light";
    await wait(400);
    await shot(
      "glassy-light-settings-top",
      bar,
      `(() => { $("settingsBody").scrollTop = 0; return "OK theme=" + document.documentElement.dataset.lgTheme; })()`,
    );
    await shot(
      "glassy-light-settings-middle",
      bar,
      `(async () => { $("mouseSpeed").scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 600)); return "OK"; })()`,
    );
    await shot(
      "glassy-light-settings-bottom",
      bar,
      `(() => { const body = $("settingsBody"); body.scrollTop = body.scrollHeight; return "OK"; })()`,
    );
    await shot(
      "glassy-light-bar",
      bar,
      `(() => { closeSettings(); status("Privacy mode is on: local only."); input.blur(); return "OK"; })()`,
    );
    nativeTheme.themeSource = "dark";
    await wait(400);
    // Teach overlay + agent cursor on the overlay window.
    await overlay.setBounds({ x: 0, y: 0, width: 1280, height: 720 });
    overlay.showInactive();
    overlay.webContents.send("annotate", {
      x: 500,
      y: 400,
      text: "Next: click here — Save. Confirm in the bar.",
    });
    await wait(500);
    // annotate wipes body children (overlay.js replaceChildren), so
    // the test backdrop goes with it — re-inject before the capture,
    // then wait a frame so the new layer is actually painted.
    console.log("backdrop overlay again:", await runOverlay(BACKDROP));
    await wait(400);
    {
      const png = await overlay.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: glassy-teach-overlay");
      fs.writeFileSync(
        path.join(output, "glassy-teach-overlay.png"),
        png.toPNG(),
      );
      console.log("glassy-teach-overlay", png.getSize());
    }
    overlay.webContents.send("clear");
    try {
      const { execSync } = require("node:child_process");
      execSync("xdotool mousemove 600 400", { stdio: "ignore" });
    } catch (e) {
      console.log("xdotool mousemove unavailable");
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
    console.log("backdrop overlay again:", await runOverlay(BACKDROP));
    await wait(400);
    {
      const png = await overlay.webContents.capturePage();
      fs.writeFileSync(path.join(output, "glassy-cursor.png"), png.toPNG());
      console.log("glassy-cursor", png.getSize());
    }
    overlay.webContents.send("cursor", { hide: true });
    // Real screen grab, for the record: what the composited desktop
    // actually shows. Under Xvfb this is expected to be the bar over
    // black (no compositor); a real desktop is the only proof the
    // frost blurs the live desktop behind the transparent window.
    try {
      await run(`closeSettings(); voice = true; refresh();`);
      await wait(600);
      const sources = await desktopCapturer.getSources({
        types: ["screen"],
        thumbnailSize: { width: 1280, height: 800 },
      });
      if (sources.length) {
        const shot = sources[0].thumbnail;
        if (!shot.isEmpty()) {
          fs.writeFileSync(
            path.join(output, "glassy-screen-idle.png"),
            shot.toPNG(),
          );
          console.log("glassy-screen-idle", shot.getSize());
        } else {
          console.log("glassy-screen-idle: empty thumbnail");
        }
      } else {
        console.log("glassy-screen-idle: no screen source");
      }
    } catch (e) {
      console.log("glassy-screen-idle: desktopCapturer failed:", e.message);
    }
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
