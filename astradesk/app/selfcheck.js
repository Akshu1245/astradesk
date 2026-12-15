// Startup self-check: report what is actually available instead of
// failing silently later. Pure-ish: the caller injects `which` (resolves
// a command name to a path or null) and `providers` (list of configured
// provider ids), so it is testable without touching the machine.
// Every row is { name, ok, detail } — ok is never assumed.
const { execFile } = require("node:child_process");

function whichCmd(name) {
  return new Promise((resolve) => {
    execFile("which", [name], (e, out) => {
      resolve(e ? null : String(out).trim() || null);
    });
  });
}

async function selfCheck({
  which = whichCmd,
  providers = [],
  platform = process.platform,
} = {}) {
  const rows = [];
  const tools = [
    ["xdotool", "Desktop control on Linux"],
    ["gnome-calculator", "Calculator for the open-calculator demo"],
    ["ollama", "Local models"],
    ["tesseract", "Local OCR"],
  ];
  for (const [name, what] of tools) {
    if (platform === "linux" || name === "ollama") {
      const found = await which(name);
      rows.push({
        name,
        ok: !!found,
        detail: found ? what + " · " + found : what + " · not found",
      });
    }
  }
  rows.push({
    name: "providers",
    ok: providers.length > 0,
    detail:
      providers.length > 0
        ? "Configured: " + providers.join(", ")
        : "No provider configured — local commands still work, model tasks need a connection in Settings",
  });
  return rows;
}

module.exports = { selfCheck, whichCmd };
