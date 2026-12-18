const { test } = require("node:test");
const assert = require("node:assert/strict");
const { local, LocalCommands, validate } = require("../app/commands");
const { chord } = require("../app/linux");
const LocalVision = require("../app/local-vision");
const { Vercel } = require("../app/vercel");
const { endpoint } = require("../app/local-services");

test("allow only named folders and apps, including polite spoken requests", () => {
  for (const [input, name] of [
    ["Hey AstraDesk, can you open Chrome?", "chrome"],
    ["Hey, Open Sky, can you open Chrome?", "chrome"],
    ["AstraDesk, please open my Downloads folder.", "downloads"],
    ["Open the desktop", "desktop"],
    ["Open my documents", "documents"],
    ["Could you open pictures, please?", "pictures"],
    ["open videos", "videos"],
  ]) {
    const step = local(input);
    assert.deepEqual(step, { action: "open", text: name });
    validate([step]);
  }
  for (const input of [
    "open ../Documents",
    "open the chrome folder",
    "open https://example.com",
    "don't open Chrome",
    "open constructor",
    "click and scroll down",
    "press enter then click",
    "scroll more",
    "scroll up if needed",
    "open downloads and erase them",
    "double click the second one",
    "open my work folder",
    "Hey, Open Sky, don't open Chrome",
    "scroll down, then go back up",
    "go to the next tab and close it",
    "switch to the previous tab if it is open",
  ])
    assert.equal(local(input), undefined, input);
  assert.throws(
    () => validate([{ action: "open", text: "/tmp" }]),
    /Unsupported app/,
  );
});

test("navigation, selection and formatting send chords supported by each platform", () => {
  for (const [input, other, mac = other] of [
    ["open a new tab", "primary+t"],
    ["switch to tab 3", "primary+3"],
    ["next tab", "ctrl+tab"],
    ["go to the next tab", "ctrl+tab"],
    ["switch to the previous tab", "ctrl+shift+tab"],
    ["go to last tab", "primary+9"],
    ["previous tab", "ctrl+shift+tab"],
    ["reopen closed tab", "primary+shift+t"],
    ["select the address bar", "primary+l"],
    ["find on page", "primary+f"],
    ["go back", "alt+left", "primary+["],
    ["go forward", "alt+right", "primary+]"],
    ["switch apps", "alt+tab", "primary+tab"],
    ["zoom in", "primary+="],
    ["zoom out", "primary+-"],
    ["reset zoom", "primary+0"],
    ["page down", "pagedown"],
    ["scroll to the top", "ctrl+home", "primary+up"],
    ["select previous word", "ctrl+shift+left", "alt+shift+left"],
    ["select to the end of the line", "shift+end", "primary+shift+right"],
    ["underline the selection", "primary+u"],
    ["bold selected text", "primary+b"],
    ["press the right arrow key", "right"],
    ["press primary+.", "primary+."],
  ]) {
    for (const platform of ["linux", "win32", "darwin"]) {
      const step = local(input, "en", platform);
      assert.deepEqual(
        step,
        { action: "press", text: platform === "darwin" ? mac : other },
        input,
      );
      if (platform === "linux") chord(step.text);
      validate([step]);
    }
  }
  assert.equal(local("tab 10"), undefined);
});
test("pointer actions use the current location and literals preserve punctuation", () => {
  assert.deepEqual(local("Double click."), { action: "double_click" });
  assert.deepEqual(local("Right-click"), { action: "right_click" });
  assert.deepEqual(local("Take a screenshot."), {
    action: "copy_region",
    x: 0,
    y: 0,
    w: 1000,
    h: 1000,
  });
  assert.equal(local("type Hello,   please?").text, "Hello,   please?");
  assert.equal(local("label Already\nDone!").text, "Already\nDone!");
  assert.throws(() => validate([local("scroll down 3001")]), /Invalid scroll/);
});
test("exact shortcuts accept whitespace after sentence-final punctuation", () => {
  const commands = new LocalCommands();
  for (const [input, language, expected] of [
    [" 向下滚动。   ", "zh-Hans", { action: "scroll", dy: 600 }],
    ["向下捲動。\u3000", "zh-Hant", { action: "scroll", dy: 600 }],
    ["Desplázate hacia abajo.\t", "es", { action: "scroll", dy: 600 }],
    ["Open calculator.   ", "en", { action: "open", text: "calculator" }],
  ])
    assert.deepEqual(commands.match(input, language), expected, language);
  for (const [input, language] of [
    ["不要向下滚动。   ", "zh-Hans"],
    ["向下捲動。接著停住。\u3000", "zh-Hant"],
    ["No te desplaces; desplázate hacia abajo. ", "es"],
    ["Desplázate hacia abajo. ", "zh-Hans"],
    ["Don't open calculator. ", "en"],
  ])
    assert.equal(commands.match(input, language), undefined, input);
});
test("a little more follows only a recent, completed local scroll", () => {
  let now = 10;
  const commands = new LocalCommands(() => now);
  const down = commands.match("Scroll down a bit.");
  assert.deepEqual(down, { action: "scroll", dy: 200 });
  assert.deepEqual(local("scroll down a little bit more"), down);
  assert.equal(commands.match("A little more."), undefined);
  commands.completed(down);
  now += 14999;
  assert.deepEqual(commands.match("A little more."), down);
  assert.equal(commands.match("A little more."), undefined);
  const up = commands.match("scroll up 400");
  commands.completed(up);
  assert.deepEqual(commands.match("Scroll a little more."), {
    action: "scroll",
    dy: -200,
  });
  for (const interrupt of [
    () => {
      now += 15000;
    },
    () => commands.match("which page is this?"),
    () => commands.match("click"),
    () => commands.reset(),
  ]) {
    commands.completed(up);
    interrupt();
    assert.equal(commands.match("A bit more."), undefined);
  }
});

for (const Client of [LocalVision, Vercel])
  test(
    Client.name +
      " routes Whisper shortcuts without requesting a screen or a model",
    async () => {
      const lines = ["Scroll down.", "A little more.", "Next tab."];
      const steps = [];
      const client = new Client(
        null,
        {
          arm() {},
          status() {},
          done() {},
          cancel() {},
          error: assert.fail,
          frame: assert.fail,
          act: async ([step], localOnly) => {
            assert.equal(localOnly, true);
            steps.push(step);
          },
        },
        async (url) => {
          assert.equal(url, endpoint("whisper") + "/inference");
          return Response.json({ text: lines.shift() });
        },
      );
      for (let turn = 0; turn < 3; turn++)
        await client.ask(null, "data:audio/wav;base64,YXVkaW8=");
      assert.deepEqual(steps, [
        { action: "scroll", dy: 600 },
        { action: "scroll", dy: 200 },
        { action: "press", text: "ctrl+tab" },
      ]);
    },
  );
