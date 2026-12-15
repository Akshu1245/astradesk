// Accessibility-tree access and focused-window geometry.
//
// Honest accounting: this build has no accessibility-tree source. There is
// no AT-SPI / dbus binding bundled on Linux, no AXAPI use on macOS, and no
// UIA use on Windows, so queryAccessibilityTree always reports unavailable
// instead of inventing nodes. Grounding therefore runs on OCR plus window
// geometry only (see grounding.js).
//
// What IS real on Linux is window geometry from tools the app already
// shells out to: xdotool on X11, hyprctl on Hyprland, wmctrl for the window
// list. All calls use fixed argument vectors — no prompt or window title is
// ever interpolated into a shell command. Every function returns an
// { available, reason } shape instead of throwing when a tool is missing.
const { execFile } = require("node:child_process");

const NOT_IMPLEMENTED = "not implemented on this platform in this build";

function run(file, args, timeout = 4000) {
  return new Promise((resolve, reject) => {
    execFile(
      file,
      args,
      { encoding: "utf8", timeout, maxBuffer: 1024 * 1024 },
      (error, out) => (error ? reject(error) : resolve(out)),
    );
  });
}

function missingTool(file, error) {
  return error?.code === "ENOENT"
    ? file + " is not installed"
    : file + " failed: " + (error?.message || "unknown error");
}

// Accessibility tree. Always unavailable in this build: returning a
// fabricated node list would be worse than reporting the gap, because a
// click acts on the point. platform defaults to the running OS.
function queryAccessibilityTree(platform = process.platform) {
  if (platform === "linux")
    return {
      available: false,
      reason:
        "AT-SPI access is not implemented in this build: no dbus binding is bundled",
      tree: null,
    };
  return { available: false, reason: NOT_IMPLEMENTED, tree: null };
}

function toThousand(value, total) {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total <= 0)
    return null;
  return Math.max(0, Math.min(1000, Math.round((1000 * value) / total)));
}

function rect(x, y, w, h, screenW, screenH) {
  const left = toThousand(x, screenW);
  const top = toThousand(y, screenH);
  const right = toThousand(x + w, screenW);
  const bottom = toThousand(y + h, screenH);
  if (
    left === null ||
    top === null ||
    right === null ||
    bottom === null ||
    right <= left ||
    bottom <= top
  )
    return null;
  return { x: left, y: top, w: right - left, h: bottom - top };
}

async function hyprlandRect(exec) {
  const active = JSON.parse(await exec("hyprctl", ["-j", "activewindow"]));
  if (!active || !Array.isArray(active.at) || !Array.isArray(active.size))
    return { available: false, reason: "no focused Hyprland window" };
  const monitors = JSON.parse(await exec("hyprctl", ["-j", "monitors"]));
  const monitor = Array.isArray(monitors) ? monitors[0] : null;
  if (!monitor)
    return { available: false, reason: "no Hyprland monitor found" };
  const scale = monitor.scale || 1;
  const screenW = monitor.width / scale;
  const screenH = monitor.height / scale;
  const out = rect(
    active.at[0],
    active.at[1],
    active.size[0],
    active.size[1],
    screenW,
    screenH,
  );
  return out
    ? { available: true, rect: out, source: "hyprctl" }
    : { available: false, reason: "focused window has no usable geometry" };
}

async function x11Rect(exec) {
  const geometry = await exec("xdotool", [
    "getactivewindow",
    "getwindowgeometry",
    "--shell",
  ]);
  const fields = Object.fromEntries(
    geometry
      .split("\n")
      .map((line) => line.split("="))
      .filter(([k, v]) => k && v !== undefined)
      .map(([k, v]) => [k.trim(), Number(v)]),
  );
  const display = await exec("xdotool", ["getdisplaygeometry"]);
  const [screenW, screenH] = display.trim().split(/\s+/).map(Number);
  const out = rect(
    fields.X,
    fields.Y,
    fields.WIDTH,
    fields.HEIGHT,
    screenW,
    screenH,
  );
  return out
    ? { available: true, rect: out, source: "xdotool" }
    : { available: false, reason: "focused window has no usable geometry" };
}

// Focused window bounds in 0–1000 coordinates, or { available: false,
// reason }. deps is { platform, env, exec } — exec defaults to execFile and
// is injectable so tests can fake the tools. Never throws for a missing
// tool or a malformed reply; it reports the gap.
async function focusedWindowRect(deps = {}) {
  const platform = deps.platform || process.platform;
  const env = deps.env || process.env;
  const exec = deps.exec || run;
  if (platform !== "linux")
    return { available: false, reason: NOT_IMPLEMENTED };
  try {
    if (env.HYPRLAND_INSTANCE_SIGNATURE) return await hyprlandRect(exec);
    if (env.WAYLAND_DISPLAY && !env.DISPLAY)
      return {
        available: false,
        reason: "window geometry needs Hyprland or an X11 session",
      };
    return await x11Rect(exec);
  } catch (error) {
    if (error instanceof SyntaxError)
      return { available: false, reason: "window tool returned bad data" };
    const tool = env.HYPRLAND_INSTANCE_SIGNATURE ? "hyprctl" : "xdotool";
    return { available: false, reason: missingTool(tool, error) };
  }
}

// All top-level windows from wmctrl, in 0–1000 coordinates. [] with a
// reason when wmctrl (or X11 geometry) is unavailable. Same injectable deps
// as focusedWindowRect.
async function listWindows(deps = {}) {
  const platform = deps.platform || process.platform;
  const env = deps.env || process.env;
  const exec = deps.exec || run;
  if (platform !== "linux" || env.HYPRLAND_INSTANCE_SIGNATURE)
    return { available: false, reason: NOT_IMPLEMENTED, windows: [] };
  try {
    const display = await exec("xdotool", ["getdisplaygeometry"]);
    const [screenW, screenH] = display.trim().split(/\s+/).map(Number);
    const out = await exec("wmctrl", ["-lG"]);
    const windows = [];
    for (const line of out.split("\n")) {
      // wmctrl -lG: id, desktop, x, y, width, height, machine, title.
      // Five numbers after the id — the old regex expected six (as if
      // -lpG's PID column were there), so real output never matched and
      // the list was always empty. x/y may be negative (off-screen).
      const match =
        /^(0x[0-9a-f]+)\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)\s+(\d+)\s+(\d+)\s+\S+\s*(.*)$/i.exec(
          line.trim(),
        );
      if (!match) continue;
      const [, id, , x, y, w, h, title] = match;
      const r = rect(
        Number(x),
        Number(y),
        Number(w),
        Number(h),
        screenW,
        screenH,
      );
      if (r) windows.push({ id, ...r, title: title.trim() });
    }
    return { available: true, windows, source: "wmctrl" };
  } catch (error) {
    return {
      available: false,
      reason: missingTool("wmctrl", error),
      windows: [],
    };
  }
}

module.exports = {
  NOT_IMPLEMENTED,
  queryAccessibilityTree,
  focusedWindowRect,
  listWindows,
};
