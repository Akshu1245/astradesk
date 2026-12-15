// Named multi-step macros, stored locally as JSON. A macro is a list of
// plain local-command lines ("open calculator", "press primary+t",
// "click 500 400") parsed with the same local() matcher as typed commands,
// so a saved macro can only do what a typed command could.
const fs = require("node:fs");
const path = require("node:path");

const MAX_MACROS = 50;
const MAX_STEPS = 8;

function macroPath(userData) {
  return path.join(userData, "macros.json");
}
function loadMacros(userData, read = fs.readFileSync) {
  try {
    const data = JSON.parse(read(macroPath(userData), "utf8"));
    if (!Array.isArray(data)) return [];
    return data.filter(
      (m) =>
        m &&
        typeof m.name === "string" &&
        Array.isArray(m.lines) &&
        m.lines.length,
    );
  } catch {
    return [];
  }
}
const { atomicWriteJson } = require("./atomic");
function saveMacros(userData, macros, write = fs.writeFileSync) {
  // Crash-safe: temp file + rename, so a crash mid-write cannot leave a
  // half-written macros.json that loses every macro on next launch.
  atomicWriteJson(macroPath(userData), macros.slice(0, MAX_MACROS), write);
}

// Parse one macro line into a step. "click x y" takes explicit coordinates;
// every other line goes through the exact local matcher.
function parseMacroLine(line, local) {
  const text = line.trim();
  if (!text) return null;
  const click = /^click (\d{1,4}) (\d{1,4})$/.exec(text);
  if (click)
    return { action: "click", x: Number(click[1]), y: Number(click[2]) };
  return local(text) || null;
}

function parseMacro(lines, local) {
  const steps = [];
  for (const line of lines) {
    const step = parseMacroLine(line, local);
    if (!step) return { error: 'Cannot use macro line: "' + line + '"' };
    steps.push(step);
  }
  if (!steps.length || steps.length > MAX_STEPS)
    return { error: "A macro needs 1–" + MAX_STEPS + " steps" };
  return { steps };
}

function createMacro(
  userData,
  name,
  lines,
  local,
  load = loadMacros,
  save = saveMacros,
) {
  const clean = String(name || "")
    .trim()
    .slice(0, 60);
  if (!clean) return { error: "Give the macro a name" };
  const parsed = parseMacro(lines, local);
  if (parsed.error) return parsed;
  const macros = load(userData).filter(
    (m) => m.name.toLowerCase() !== clean.toLowerCase(),
  );
  macros.push({
    name: clean,
    lines: lines.map((l) => l.trim()).filter(Boolean),
  });
  save(userData, macros);
  return { macros };
}
function deleteMacro(userData, name, load = loadMacros, save = saveMacros) {
  const macros = load(userData).filter(
    (m) => m.name.toLowerCase() !== String(name).toLowerCase(),
  );
  save(userData, macros);
  return { macros };
}
module.exports = {
  MAX_MACROS,
  MAX_STEPS,
  macroPath,
  loadMacros,
  saveMacros,
  parseMacroLine,
  parseMacro,
  createMacro,
  deleteMacro,
};
