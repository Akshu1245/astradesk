// Single source of truth for app launches. Previously three tables said the
// same thing in three places: commands.js `programs` ([mac, win]),
// linux.js `apps` ([binary, ...args]) and main.js `openProgram` dispatch.
// Each entry now carries every platform target; the per-platform views are
// derived below, so adding an app means editing this file once.
const { homedir } = require("node:os");

const appTable = {
  calendar: { mac: "Calendar", win: "outlookcal:", linux: ["gnome-calendar"] },
  mail: { mac: "Mail", win: "mailto:", linux: ["xdg-email"] },
  calculator: {
    mac: "Calculator",
    win: "calc.exe",
    linux: ["gnome-calculator"],
  },
  notes: { mac: "Notes", win: "notepad.exe", linux: ["obsidian"] },
  files: {
    mac: "Finder",
    win: "explorer.exe",
    linux: () => ["xdg-open", homedir()],
  },
  browser: {
    mac: "Safari",
    win: "https://www.google.com",
    linux: ["xdg-open", "https://www.google.com"],
  },
  settings: {
    mac: "System Settings",
    win: "ms-settings:",
    linux: ["omarchy-menu"],
  },
  music: { mac: "Music", win: "spotify:", linux: ["spotify"] },
  camera: {
    mac: "Photo Booth",
    win: "microsoft.windows.camera:",
    linux: ["snapshot"],
  },
  spotify: { mac: "Spotify", win: "spotify:", linux: ["spotify"] },
  chrome: { mac: "Google Chrome", win: "chrome.exe", linux: ["chromium"] },
  slack: { mac: "Slack", win: "slack:", linux: ["slack"] },
  textedit: {
    mac: "TextEdit",
    win: "notepad.exe",
    linux: ["gnome-text-editor"],
  },
  notepad: {
    mac: "TextEdit",
    win: "notepad.exe",
    linux: ["gnome-text-editor"],
  },
};

// [macName, winTarget] view, as commands.js `programs` used to be.
const programs = Object.fromEntries(
  Object.entries(appTable).map(([name, t]) => [name, [t.mac, t.win]]),
);

function linuxCommand(name) {
  if (!Object.hasOwn(appTable, name)) return null;
  const entry = appTable[name];
  const cmd = entry.linux;
  return typeof cmd === "function" ? cmd() : [...cmd];
}

// Target for the macOS/Windows dispatch in main.js openProgram(), or null
// when the app is unknown, so callers never index into undefined.
function desktopTarget(name, platform) {
  if (!Object.hasOwn(appTable, name)) return null;
  const entry = appTable[name];
  return platform === "darwin" ? entry.mac : entry.win;
}

module.exports = { appTable, programs, linuxCommand, desktopTarget };
