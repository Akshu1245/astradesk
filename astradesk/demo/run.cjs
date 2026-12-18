// Use a hidden, sandboxed renderer. Never import app/main or drive a real desktop.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { setTimeout: wait } = require("node:timers/promises");
const { spawn, execFileSync } = require("node:child_process");
const { once } = require("node:events");
const LocalVision = require("../app/local-vision");
const { Subscription } = require("../app/codex");
const { Gemini } = require("../app/gemini");
const { defaults } = require("../app/providers");
const { isLoud } = require("../app/speech");
const { endpoint } = require("../app/local-services");
const [mode, work, provider = "ollama"] = process.argv.slice(2);
const clients = {
  ollama: LocalVision,
  chatgpt: Subscription,
  gemini: Gemini,
  routerlive: Gemini,
};
const Client = clients[provider];
if (!Object.hasOwn(clients, provider)) throw Error("Unknown demo provider");
const model =
  provider === "chatgpt"
    ? "gpt-6.3-astra"
    : provider === "gemini" && process.argv[5]
      ? process.argv[5]
      : defaults[provider];
const secret =
  mode === "record" && provider === "gemini"
    ? process.env.GEMINI_API_KEY
    : mode === "record" && provider === "routerlive"
      ? process.env.OPENROUTER_API_KEY
      : null;
for (const name of [
  "AI_GATEWAY_API_KEY",
  "GEMINI_API_KEY",
  "OPENROUTER_API_KEY",
  "OPENAI_API_KEY",
])
  delete process.env[name];
const file = (name) => path.resolve(work, name);
const read = (name) => fs.readFileSync(file(name));
const json = (name) => JSON.parse(read(name));
const F = process.env.FFMPEG || "ffmpeg";
const ff = (args) => execFileSync(F, ["-loglevel", "error", "-y", ...args]);
const width = 1440,
  height = 810,
  fps = 24;
const urls = [endpoint("whisper"), endpoint("ollama")];
app.commandLine.appendSwitch("force-device-scale-factor", "1");
app.commandLine.appendSwitch("force-color-profile", "srgb");
app.setPath("userData", fs.mkdtempSync(file("renderer-")));
app.dock?.hide();
let win;
async function invoke(fn, ...args) {
  return win.webContents.executeJavaScript(
    fn + "(..." + JSON.stringify(args) + ")",
  );
}
async function capture(w = width, h = height) {
  await win.webContents.executeJavaScript(
    "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))",
  );
  const image = await win.webContents.capturePage();
  if (image.getSize().width !== w || image.getSize().height !== h)
    return image.resize({ width: w, height: h, quality: "good" });
  return image;
}
async function init() {
  const source = fs.readFileSync(
    path.join(__dirname, "../app/bar.html"),
    "utf8",
  );
  const bar = source.split("<main>")[1].split('<form id="settings"')[0];
  const picture = (id, t) => {
    const dst = file(id + ".jpg");
    ff([
      "-ss",
      String(t),
      "-i",
      file("footage/" + id + ".hd.mp4"),
      "-frames:v",
      "1",
      "-vf",
      "eq=saturation=1.17:contrast=1.07:brightness=0.025",
      "-q:v",
      "2",
      dst,
    ]);
    return pathToFileURL(dst).href;
  };
  const params = {
    bar,
    pizza: picture(42487, 0.45),
    dough: picture(1669, 0.85),
    tracks: json("cues.json"),
  };
  win = new BrowserWindow({
    width,
    height,
    frame: false,
    show: false,
    enableLargerThanScreen: true,
    webPreferences: {
      backgroundThrottling: false,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  const session = win.webContents.session;
  session.setPermissionRequestHandler((wc, p, cb) => cb(false));
  session.setPermissionCheckHandler(() => false);
  session.webRequest.onBeforeRequest((details, cb) =>
    cb({ cancel: !/^(file|data):/.test(details.url) }),
  );
  await win.loadFile(path.join(__dirname, "scene.html"));
  await invoke("setup", params);
}
async function record() {
  const wave = read("commands.wav");
  const pcm = wave.subarray(wave.indexOf("data") + 8);
  if (pcm.length !== 60 * 32000) throw Error("Expected 60s, 16 kHz mono PCM16");
  let start, spokenEnd;
  const tape = [];
  const clock = () => performance.now() - start;
  const log = (kind, value, extra = {}) => {
    const t = Math.round(clock());
    const event = { t: t / 1000, kind, value, ...extra };
    tape.push(event);
    console.log(event);
  };
  const callbacks = {
    provider,
    model,
    speed: "priority",
    async findLabel(frame, target, signal) {
      const { readLabel } = require("../app/pointing");
      const before = performance.now();
      const point = await readLabel(frame, target, signal);
      if (!signal.aborted)
        log("read", point, { elapsed: Math.round(performance.now() - before) });
      return point;
    },
    preferences:
      "Answer questions with just the quantity in grams. For each scroll move one page and stop. Scroll down means dy 600. Scroll up means dy -600. For pointing, place a single label at the center of the requested control. Measure x and y from the top left of the ENTIRE screen. For space, press Space once. After a successful action, just say Done.",
    cancel() {},
    arm() {},
    prepare() {
      log("park");
    },
    status: (s) => log("status", s),
    error: (s) =>
      log("error", secret ? String(s).replaceAll(secret, "[redacted]") : s),
    preview: (s) => log("preview", s, { ms: Math.round(clock() - spokenEnd) }),
    done: (s) => log("done", s, { ms: Math.round(clock() - spokenEnd) }),
    frame: async () => {
      const t = clock() / 1000;
      await invoke("draw", t, tape, "model");
      return (
        "data:image/jpeg;base64," +
        (await capture()).toJPEG(78).toString("base64")
      );
    },
    act: async (steps) => {
      for (const step of steps) {
        if (
          !["scroll", "label"].includes(step.action) &&
          !(step.action === "press" && /^space$/i.test(step.text))
        )
          throw Error("Unsupported action in the demo");
        log("act", step, { ms: Math.round(clock() - spokenEnd) });
        if (step.action !== "label" && provider !== "ollama") await wait(55);
        const rect = await invoke("draw", clock() / 1000, tape, "model");
        if (step.action === "label") {
          const x = (step.x * width) / 1000,
            y = (step.y * height) / 1000;
          log(
            "hit",
            x >= rect.left &&
              x <= rect.right &&
              y >= rect.top &&
              y <= rect.bottom,
          );
        }
      }
      return "Executed.";
    },
  };
  const localFetch = async (url, opts) => {
    if (!urls.includes(new URL(url).origin)) throw Error("Loopback only");
    const res = await fetch(url, opts);
    if (url.endsWith("/inference"))
      log("transcript", (await res.clone().json()).text.trim());
    return res;
  };
  const bot =
    provider === "ollama"
      ? new LocalVision(null, callbacks, localFetch)
      : new Client(secret, callbacks);
  const rate = bot.rate || 24000;
  const audio =
    rate === 16000
      ? pcm
      : execFileSync(
          F,
          [
            "-loglevel",
            "error",
            "-i",
            file("commands.wav"),
            "-ar",
            String(rate),
            "-ac",
            "1",
            "-f",
            "s16le",
            "pipe:1",
          ],
          { maxBuffer: 4000000 },
        );
  const setup = performance.now();
  await bot.voiceReady();
  tape.push({
    t: 0,
    kind: "session",
    provider,
    model,
    tier: bot.tier,
    readyMs: Math.round(performance.now() - setup),
  });
  console.log(tape[0]);
  await invoke("draw", 0, [], "model");
  await capture();
  start = performance.now();
  for (let ms = 20; ms <= 60000; ms += 20) {
    await wait(Math.max(0, ms - clock()));
    const end = (ms * rate) / 500;
    if (isLoud(pcm.subarray(ms * 32 - 640, ms * 32))) spokenEnd = ms;
    bot.audio(audio.subarray(end - rate / 25, end));
    if (bot.closed) break;
  }
  bot.close();
  fs.writeFileSync(file("tape.json"), JSON.stringify(tape, null, 2) + "\n");
}
// Optional offline screenshots for checking timer text recognition.
async function images() {
  for (const i of [0, 1, 2]) {
    const actions = Array.from({ length: i }, () => ({
      t: 0,
      kind: "act",
      value: { action: "scroll", dy: 600 },
    }));
    await invoke("draw", 1.5, actions, "model");
    fs.writeFileSync(
      file("fixture" + i + ".jpg"),
      (await capture()).toJPEG(78),
    );
    if (i === 2) {
      const { readLabel } = require("../app/pointing");
      for (const [target, steps] of [
        ["Start timer", []],
        [
          "Pause",
          [{ kind: "act", t: 1.3, value: { action: "press", text: "space" } }],
        ],
      ]) {
        await invoke("draw", 1.5, [...actions, ...steps], "model");
        const jpeg = (await capture()).toJPEG(78);
        fs.writeFileSync(file(target + ".jpg"), jpeg);
        const begin = performance.now();
        console.log(
          "OCR",
          target,
          await readLabel(
            "data:image/jpeg;base64," + jpeg.toString("base64"),
            target,
          ),
          Math.round(performance.now() - begin),
        );
      }
    }
    const rect = await invoke("draw", 2.54, actions);
    console.log(i, rect.x, rect.y);
    fs.writeFileSync(
      file("proof" + i + ".jpg"),
      (await capture()).resize({ width: 720 }).toJPEG(90),
    );
  }
}
async function main() {
  await init();
  if (mode === "record") return record();
  if (mode === "images") return images();
  return render();
}
app
  .whenReady()
  .then(main)
  .then(
    () => app.exit(0),
    (e) => {
      console.error(
        secret
          ? "Check the live model, key and quota. " +
              String(e.message).replaceAll(secret, "[redacted]")
          : e,
      );
      app.exit(1);
    },
  );

async function render() {
  if (!["replay", "spot", "loop"].includes(mode))
    throw Error("Use images, record, replay, spot or loop");
  const tape = json("tape.json");
  const shots = require("./cut.json");
  const spot = mode === "spot";
  const loop = mode === "loop";
  const duration = spot ? 30 : loop ? 10 : 60;
  const rate = loop ? 12 : fps;
  const w = spot ? 1920 : loop ? 720 : width;
  const h = (w * 9) / 16;
  const pipe = spawn(
    F,
    [
      "-loglevel",
      "error",
      "-y",
      "-f",
      "rawvideo",
      "-pix_fmt",
      "bgra",
      "-s",
      w + "x" + h,
      "-r",
      String(rate),
      "-i",
      "pipe:0",
      "-an",
      "-vcodec",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      spot ? "14" : "16",
      "-pix_fmt",
      loop ? "yuv444p" : "yuv420p",
      file(mode + ".mp4"),
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const exit = once(pipe, "exit");
  for (let i = 0; i < duration * rate; i++) {
    const t = i / rate;
    if (i % 120 === 0) console.log(mode, i, "/", duration * rate);
    if (spot) {
      const index = shots.findLastIndex((s) => s.start <= t);
      const s = shots[index],
        length = shots[index + 1].start - s.start;
      const dir = file("clip-" + index);
      if (s.clip && t === s.start) {
        fs.mkdirSync(dir, { recursive: true });
        ff([
          "-ss",
          String(s.at),
          "-i",
          file("footage/" + s.clip + ".hd.mp4"),
          "-vf",
          "setpts=(PTS-STARTPTS)/" +
            s.speed +
            ",fps=24,eq=contrast=1.1:brightness=0.015:saturation=1.18",
          "-frames:v",
          String(length * fps),
          "-q:v",
          "2",
          dir + "/%d.jpg",
        ]);
      }
      const src = pathToFileURL(
        dir + "/" + (i - Math.round(s.start * rate) + 1) + ".jpg",
      ).href;
      await invoke("spot", t, tape, s, length, src);
    } else if (loop) {
      const source =
        t < 3.25 ? t + 1.7 : t < 6.75 ? t - 3.25 + 5.76 : t - 6.75 + 54.28;
      await invoke("draw", source, tape, "spot");
      if (t > 9.48)
        await win.webContents.executeJavaScript(
          'document.getElementById("subtitle").hidden = true',
        );
    } else await invoke("draw", t, tape);
    const frame = await capture(w, h);
    if (!pipe.stdin.write(frame.toBitmap())) await once(pipe.stdin, "drain");
  }
  pipe.stdin.end();
  const [code] = await exit;
  if (code !== 0) throw Error("Encoding failed");
}
