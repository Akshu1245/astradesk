const { test } = require("node:test");
const assert = require("node:assert/strict");
const { linux, chord } = require("../app/linux");
const hypr = {
  HYPRLAND_INSTANCE_SIGNATURE: "test",
  WAYLAND_DISPLAY: "wayland-1",
};
test("map a rotated, fractional-scale Hyprland monitor to logical coordinates", async () => {
  const output = {
    name: "DP-2",
    x: 12,
    y: 34,
    width: 2400,
    height: 1800,
    scale: 1.5,
    transform: 1,
  };
  const driver = linux(hypr, async () => JSON.stringify([output]));
  assert.deepEqual(await driver.monitor(), {
    name: "DP-2",
    x: 12,
    y: 34,
    width: 1200,
    height: 1600,
  });
  await assert.rejects(
    linux(hypr, async () => "[{},{}]").monitor(),
    /single active output/,
  );
});
test("Hyprland dispatch accepts integer coordinates only and keeps text on stdin", async () => {
  const calls = [];
  const driver = linux(hypr, async (...args) => {
    calls.push(args);
    return "ok";
  });
  await driver.move({ x: -42, y: 55 });
  await driver.type("--help $(id)");
  await driver.press("primary+shift+v");
  await driver.click({}, "left", 2);
  await driver.scroll(-600);
  await assert.rejects(driver.move({ x: "0);", y: 20 }));
  assert.deepEqual(calls, [
    ["hyprctl", ["dispatch", "hl.dsp.cursor.move({ x = -42, y = 55 })"]],
    ["wtype", ["-"], "--help $(id)"],
    [
      "wtype",
      ["-M", "ctrl", "-M", "shift", "-k", "v", "-m", "shift", "-m", "ctrl"],
    ],
    ["wlrctl", ["pointer", "click", "left"]],
    ["wlrctl", ["pointer", "click", "left"]],
    ["wlrctl", ["pointer", "scroll", "-6", "0"]],
  ]);
});
test("X11 uses xdotool, other Wayland compositors never fall through to X11 input", async () => {
  const calls = [];
  const exec = async (...args) => calls.push(args);
  const driver = linux({}, exec);
  await driver.press("alt+tab");
  await driver.type("hello");
  await assert.rejects(
    linux({ WAYLAND_DISPLAY: "wayland-0" }, exec).type("no"),
    /Hyprland/,
  );
  assert.deepEqual(calls, [
    ["xdotool", ["key", "--clearmodifiers", "alt+Tab"]],
    ["xdotool", ["type", "--delay", "0", "--file", "-"], "hello"],
  ]);
  for (const name of ["ctrl+--help", "__proto__", "a+b", "alt+"])
    assert.throws(() => chord(name));
});
test("meta maps to logo for wtype on Hyprland and stays super for xdotool on X11", async () => {
  const hyprCalls = [];
  const hyprDriver = linux(hypr, async (...args) => {
    hyprCalls.push(args);
    return "ok";
  });
  await hyprDriver.press("meta+shift+enter");
  assert.deepEqual(hyprCalls, [
    [
      "wtype",
      [
        "-M",
        "logo",
        "-M",
        "shift",
        "-k",
        "Return",
        "-m",
        "shift",
        "-m",
        "logo",
      ],
    ],
  ]);

  const x11Calls = [];
  const x11Driver = linux({}, async (...args) => x11Calls.push(args));
  await x11Driver.press("meta+d");
  assert.deepEqual(x11Calls, [
    ["xdotool", ["key", "--clearmodifiers", "super+d"]],
  ]);
});
