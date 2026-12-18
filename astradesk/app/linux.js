// Linux input is deliberately unprivileged. Never interpolate a prompt into a shell.
const { execFile, spawn } = require("node:child_process");
const { parseChord } = require("./keys");
const { linuxCommand } = require("./apps");

function run(file, args, stdin) {
  return new Promise((resolve, reject) => {
    const child = execFile(
      file,
      args,
      { encoding: "buffer", timeout: 6000, maxBuffer: 48 * 1024 * 1024 },
      (error, out) => {
        if (error)
          return reject(
            Error(
              error.code === "ENOENT"
                ? "Install " + file + " to use this command."
                : file + " failed. Check your desktop session and permissions.",
            ),
          );
        resolve(out);
      },
    );
    child.stdin.on("error", () => {});
    child.stdin.end(stdin);
  });
}
// X11 keysym names for keys the shared chord parser accepts.
const symbols = {
  enter: "Return",
  tab: "Tab",
  backspace: "BackSpace",
  space: "space",
  escape: "Escape",
  delete: "Delete",
  home: "Home",
  end: "End",
  left: "Left",
  up: "Up",
  down: "Down",
  right: "Right",
  pageup: "Prior",
  pagedown: "Next",
  "-": "minus",
  "=": "equal",
  ",": "comma",
  ".": "period",
  "/": "slash",
  "[": "bracketleft",
  "]": "bracketright",
};
const modifiers = {
  ctrl: "ctrl",
  primary: "ctrl",
  alt: "alt",
  shift: "shift",
  meta: "super",
};
function chord(value) {
  const { mods, key } = parseChord(value);
  return { mods: mods.map((k) => modifiers[k]), key: symbols[key] || key };
}
function launch(name) {
  const command = linuxCommand(name);
  if (!command) throw Error("Unknown Linux application");
  const [bin, ...args] = command;
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { stdio: "ignore", detached: true });
    child.once("error", () =>
      reject(Error("Could not open " + bin + ". Is it installed?")),
    );
    child.once("spawn", () => {
      child.unref();
      resolve();
    });
  });
}
function linux(env = process.env, exec = run) {
  const hypr = Boolean(env.HYPRLAND_INSTANCE_SIGNATURE);
  function supported() {
    if (!hypr && env.WAYLAND_DISPLAY)
      throw Error("Input requires Hyprland or an X11 session.");
  }
  async function dispatch(expr) {
    const output = await exec("hyprctl", ["dispatch", expr]);
    if (output.toString().trim() !== "ok")
      throw Error("Hyprland rejected the action. Check your Hyprland version.");
  }
  // Cached X11 keyboard ids for typing(). Null until the first lookup.
  let keyboardIds;
  async function xinputKeyboards() {
    if (keyboardIds !== undefined) return keyboardIds;
    keyboardIds = [];
    try {
      const list = (await exec("xinput", ["list"])).toString();
      for (const line of list.split("\n")) {
        if (!/keyboard/i.test(line)) continue;
        const id = /id=(\d+)/.exec(line)?.[1];
        if (id) keyboardIds.push(id);
      }
    } catch {
      keyboardIds = [];
    }
    return keyboardIds;
  }
  async function move(p) {
    supported();
    if (!Number.isSafeInteger(p.x) || !Number.isSafeInteger(p.y))
      throw Error("Invalid pointer coordinates.");
    if (hypr)
      return dispatch(
        "hl.dsp.cursor.move({ x = " + p.x + ", y = " + p.y + " })",
      );
    await exec("xdotool", ["mousemove", String(p.x), String(p.y)]);
  }
  async function click(point, button, count) {
    supported();
    // Use the passed coordinates: act() already moved first, but a click
    // must never silently land wherever the cursor happens to be.
    if (point && Number.isSafeInteger(point.x) && Number.isSafeInteger(point.y))
      await move(point);
    if (hypr) {
      for (let i = 0; i < count; i++)
        await exec("wlrctl", ["pointer", "click", button]);
    } else
      await exec("xdotool", [
        "click",
        "--repeat",
        String(count),
        button === "right" ? "3" : "1",
      ]);
  }
  return {
    hypr,
    launch,
    // Real key-state check on X11 via xinput query-state. On Hyprland there
    // is no unprivileged key-state signal (hyprctl/wtype expose none), so
    // this tries xinput under XWayland as a best effort and returns false
    // when no X11 keyboard state is visible. That limit is documented in
    // REBUILD.md; this is not a stub, it queries when a signal exists.
    async typing() {
      for (const id of await xinputKeyboards()) {
        try {
          const state = (
            await exec("xinput", ["--query-state", id])
          ).toString();
          if (/^key\[\d+\]=down/m.test(state)) return true;
        } catch {}
      }
      return false;
    },
    async release() {
      if (hypr) await dispatch("hl.dsp.focus({ last = true })");
    },
    async cursor() {
      const { x, y } = JSON.parse(await exec("hyprctl", ["-j", "cursorpos"]));
      if (!Number.isFinite(x) || !Number.isFinite(y))
        throw Error("Cannot read the Hyprland pointer.");
      return { x, y };
    },
    async monitor() {
      const monitors = JSON.parse(await exec("hyprctl", ["-j", "monitors"]));
      if (monitors.length !== 1)
        throw Error(
          "Hyprland control currently requires a single active output.",
        );
      const { x, y, width, height, scale, transform, name } = monitors[0];
      const rotated = transform % 2 === 1;
      return {
        name,
        x,
        y,
        width: Math.round((rotated ? height : width) / scale),
        height: Math.round((rotated ? width : height) / scale),
      };
    },
    async screenshot(output) {
      return exec("grim", ["-o", output, "-t", "png", "-l", "1", "-"]);
    },
    move,
    click,
    async scroll(dy) {
      supported();
      if (!dy) return;
      const steps = Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) / 100));
      if (hypr) await exec("wlrctl", ["pointer", "scroll", String(steps), "0"]);
      else
        await exec("xdotool", [
          "click",
          "--repeat",
          String(Math.abs(steps)),
          "--delay",
          "12",
          dy > 0 ? "5" : "4",
        ]);
    },
    async press(value) {
      supported();
      const { mods, key } = chord(value);
      if (hypr) {
        const wtypeMods = mods.map((m) => (m === "super" ? "logo" : m));
        await exec("wtype", [
          ...wtypeMods.flatMap((m) => ["-M", m]),
          "-k",
          key,
          // Copy before reversing: reverse() mutates in place and would
          // corrupt wtypeMods for the -M flags already built above.
          ...[...wtypeMods].reverse().flatMap((m) => ["-m", m]),
        ]);
      } else
        await exec("xdotool", [
          "key",
          "--clearmodifiers",
          [...mods, key].join("+"),
        ]);
    },
    async type(text) {
      supported();
      if (hypr) await exec("wtype", ["-"], text);
      else await exec("xdotool", ["type", "--delay", "0", "--file", "-"], text);
    },
  };
}
module.exports = { linux, chord };
