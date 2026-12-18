const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { once } = require("node:events");
const { spawn } = require("node:child_process");
if (!process.argv[2]) throw Error("Pass the film workspace path");
const dir = path.resolve(process.argv[2]);
const mode = process.argv[3] || "sample";
const encoder = process.env.FFMPEG || "ffmpeg";
// Keep the editor in a separate, network-free renderer with no desktop permissions.
for (const name of ["cut.html", "cut.json"])
  fs.copyFileSync(path.join(__dirname, name), path.join(dir, name));
fs.copyFileSync(
  path.join(__dirname, "../../assets/icon.svg"),
  path.join(dir, "icon.svg"),
);
app.setPath("userData", fs.mkdtempSync(dir + "/film-"));
app.dock?.hide();
app
  .whenReady()
  .then(async () => {
    const win = new BrowserWindow({
      show: false,
      width: 1280,
      height: 720,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
        backgroundThrottling: false,
      },
    });
    const web = win.webContents;
    web.session.setPermissionRequestHandler((a, b, cb) => cb(false));
    web.session.webRequest.onBeforeRequest((d, cb) =>
      cb({ cancel: !d.url.startsWith("file:") && !d.url.startsWith("data:") }),
    );
    await win.loadFile(dir + "/cut.html");
    const setup = JSON.parse(fs.readFileSync(dir + "/cut.json", "utf8"));
    for (const k of ["desk", "angle", "right"])
      setup[k] = JSON.parse(fs.readFileSync(dir + "/" + k + ".json"));
    await web.executeJavaScript("init(" + JSON.stringify(setup) + ")");
    const sample = mode === "sample";
    const pipe = sample
      ? null
      : spawn(
          encoder,
          [
            "-loglevel",
            "error",
            "-y",
            "-f",
            "image2pipe",
            "-framerate",
            "30",
            "-vcodec",
            "mjpeg",
            "-i",
            "pipe:0",
            "-c:v",
            "libx264",
            "-preset",
            "fast",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "15",
            "-movflags",
            "+faststart",
            dir + "/spot.mp4",
          ],
          { stdio: ["pipe", "ignore", "inherit"] },
        );
    const done = sample ? null : once(pipe, "close");
    pipe?.once("error", (error) => {
      console.error(error.message);
      app.exit(1);
    });
    const frames = sample
      ? setup.samples
      : Array.from({ length: setup.duration * 30 }, (_, i) => i / 30);
    for (const t of frames) {
      const data = await web.executeJavaScript("paint(" + t + ")");
      const buf = Buffer.from(data.split(",")[1], "base64");
      if (sample) fs.writeFileSync(dir + "/still-" + t + ".jpg", buf);
      else if (!pipe.stdin.write(buf)) await once(pipe.stdin, "drain");
      if (t % 5 === 0) console.log(t, new Date().toISOString());
    }
    if (!sample) {
      pipe.stdin.end();
      if ((await done)[0]) throw Error("encoder failed");
    }
    app.exit(0);
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
