// Beat-Skydive verification: routing select + routes in the speed
// dashboard, and the grounding path refusing to guess a click.
// No keys, no network, no provider calls.
const { app, BrowserWindow, nativeTheme } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "astradesk-beat-shots-"));
app.setPath("userData", dir);
app.getPreferredSystemLanguages = () => ["en-US"];
// OPENAI_API_KEY is intentionally NOT deleted here: the run is started
// with OPENAI_API_KEY=fake-test so save() can complete without a key
// store (headless env has none). It is a fake key; nothing calls the API.
for (const name of [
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
    return false;
  }
  close() {}
};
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
      if (code) await run(code);
      await wait(400);
      const png = await bar.webContents.capturePage();
      if (png.isEmpty()) throw Error("Empty capture: " + name);
      fs.writeFileSync(path.join(output, name + ".png"), png.toPNG());
      console.log(name, png.getSize());
    }
    // Save a fake provider first: with no provider at all the command
    // handler opens Settings instead of reaching grounding. Direct save
    // invoke (the settings form needs two submits on first run).
    await run(
      `sky.invoke("save", {provider:"api", model:"gpt-realtime-2.1", key:"", language:"auto", speed:"", localVoice:false, mouseSpeed:"normal", teachMode:false, streamFps:2, routing:{frontier:"auto"}, preferences:"", privacyMode:false, dailyCap:0, autoListen:false})`,
    );
    await wait(400);
    await run("closeSettings()");
    console.log(
      "after save: settings hidden:",
      await run(`$("settings").hidden`),
      "onboarded:",
      await run(`sky.invoke("settings").then(p=>p.onboarded)`),
      "provider:",
      await run(`sky.invoke("settings").then(p=>p.provider)`),
    );
    // 1. Grounding refuses to guess: "click Save" with no capture and no
    // vision model must stop with an honest message, never a click.
    // Poll: the refusal travels through the async command handler.
    let answer = "";
    await run(
      `document.getElementById("prompt").value="click Save";document.getElementById("command").requestSubmit()`,
    );
    for (let i = 0; i < 20; i++) {
      await wait(250);
      answer = await run(`document.getElementById("answer").textContent`);
      if (i % 5 === 0)
        console.log(
          "poll",
          i,
          "answer:",
          JSON.stringify(answer),
          "hidden:",
          await run(`$("settings").hidden`),
          "prompt:",
          JSON.stringify(await run(`document.getElementById("prompt").value`)),
        );
      if (/couldn't locate Save/.test(answer)) break;
    }
    console.log("grounding refusal:", answer);
    if (!/couldn't locate Save/.test(answer))
      throw Error("grounding did not refuse honestly: " + answer);
    await shot("beat-grounding-refusal");
    // 2. Settings: frontier routing select + stream fps up to 10, and the
    // speed dashboard showing the routes taken above.
    await shot(
      "beat-routing-settings",
      `(async () => {
        await openSettings();
        $("tabOptions").click();
        $("routingFrontier").value = "gemini";
        $("streamFps").value = 10;
        $("speedBox").open = true;
        await refreshSpeed();
        $("speedBox").scrollIntoView({ block: "center" });
      })()`,
    );
    const routing = await run(`$("routingFrontier").value`);
    const fpsMax = await run(`$("streamFps").max`);
    const speedText = await run(`$("speedList").innerText`);
    console.log("routing:", routing, "fpsMax:", fpsMax);
    console.log("speedList:", JSON.stringify(speedText));
    if (routing !== "gemini") throw Error("routing select did not hold");
    if (fpsMax !== "10") throw Error("stream fps max is not 10: " + fpsMax);
    if (!/Routes:/.test(speedText))
      throw Error("speed dashboard shows no routes row");
    app.quit();
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
