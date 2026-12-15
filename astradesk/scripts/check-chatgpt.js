// Opt-in live check. Only send the bundled app icon and a fixed question.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");
const assert = require("node:assert/strict");
const dir = fs.mkdtempSync(
  path.join(require("node:os").tmpdir(), "astradesk-live-"),
);
app.setPath("userData", dir);
delete process.env.OPENAI_API_KEY;
delete process.env.AI_GATEWAY_API_KEY;
delete process.env.OPENROUTER_API_KEY;
delete process.env.GEMINI_API_KEY;
// Disable the direct grim path too. This test must never share the real desktop.
delete process.env.HYPRLAND_INSTANCE_SIGNATURE;
process.on("uncaughtException", (e) => {
  console.error(e);
  process.exit(1);
});
require("../app/main");
app
  .whenReady()
  .then(async () => {
    await wait(850);
    const bar = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("bar.html"),
    );
    const run = (code) => bar.webContents.executeJavaScript(code);

    for (let i = 0; i < 100; i++) {
      if (
        await run(
          'document.getElementById("account").textContent==="Connected to ChatGPT"',
        )
      )
        break;
      await wait(100);
    }
    assert.equal(
      await run('document.getElementById("account").textContent'),
      "Connected to ChatGPT",
    );
    console.log(
      "Detected signed-in ChatGPT",
      await run('$("modelList").value'),
    );
    if (process.env.SKY_TEST_IMAGES)
      fs.writeFileSync(
        "/tmp/sky4-signed.png",
        (await bar.webContents.capturePage()).toPNG(),
      );
    const image =
      "data:image/png;base64," +
      fs
        .readFileSync(path.join(__dirname, "../assets/icon.png"))
        .toString("base64");
    await run(
      `navigator.mediaDevices.getDisplayMedia=()=>Promise.reject(Error('Real capture disabled'));media=async()=>"${image}";document.getElementById('settings').requestSubmit();document.getElementById('secondary').click()`,
    );
    await wait(1500);
    await run(
      "sky.send('command','Name the dominant color of this icon in one word. Do not act.')",
    );
    for (let i = 0; i < 250; i++) {
      await wait(100);
      const answer = await run('document.getElementById("answer").textContent');
      if (/blue/i.test(answer)) {
        console.log("Received correct icon color");
        await run("sky.send('stop')");
        await wait(100);
        app.quit();
        return;
      }
      if (answer && !answer.includes("…")) throw Error(answer);
    }
    throw Error("Timed out");
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
