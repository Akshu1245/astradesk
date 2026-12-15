// Task memory: remember the last successful plan for a repeated request
// ("do that again", "same as yesterday") and replay it. Local JSON only,
// nothing leaves the machine. A task is only remembered after it ran
// successfully; a failed plan is never replayed.
const fs = require("node:fs");
const path = require("node:path");

const MAX_TASKS = 20;
const REPEAT =
  /^(do that again|same as (yesterday|before|last time)|repeat (that|it|last (task|one)))$/;

function taskPath(userData) {
  return path.join(userData, "tasks.json");
}
function normalize(request) {
  return (
    String(request || "")
      .trim()
      .toLowerCase()
      // Wake words: "hey astradesk", "astradesk", "hey astra" — and the
      // legacy upstream "open sky", kept so old memories still match.
      .replace(/^(?:hey,? )?(?:astradesk|astra|open ?sky),? /, "")
      .replace(/^(?:please,? |can you |could you )/, "")
      .replace(/[.!?]+$/, "")
      .replace(/\s+/g, " ")
      .trim()
  );
}
function loadTasks(userData, read = fs.readFileSync) {
  try {
    const data = JSON.parse(read(taskPath(userData), "utf8"));
    if (data && Array.isArray(data.tasks)) return data;
  } catch {}
  return { tasks: [], last: null };
}
const { atomicWriteJson } = require("./atomic");
function saveTasks(userData, data, write = fs.writeFileSync) {
  atomicWriteJson(taskPath(userData), data, write);
}

function rememberTask(userData, request, steps, io = {}) {
  const key = normalize(request);
  if (!key || !Array.isArray(steps) || !steps.length) return null;
  const data = loadTasks(userData, io.read);
  const existing = data.tasks.find((t) => t.key === key);
  const task = {
    key,
    request: String(request).trim(),
    steps,
    at: new Date().toISOString(),
    uses: (existing?.uses || 0) + 1,
  };
  data.tasks = [task, ...data.tasks.filter((t) => t.key !== key)].slice(
    0,
    MAX_TASKS,
  );
  data.last = key;
  saveTasks(userData, data, io.write);
  return task;
}

function recallTask(userData, request, io = {}) {
  const data = loadTasks(userData, io.read);
  if (!data.tasks.length) return null;
  const key = normalize(request);
  if (REPEAT.test(key)) {
    return data.tasks.find((t) => t.key === data.last) || null;
  }
  return data.tasks.find((t) => t.key === key) || null;
}
function listTasks(userData, io = {}) {
  return loadTasks(userData, io.read).tasks;
}
module.exports = {
  MAX_TASKS,
  taskPath,
  normalize,
  loadTasks,
  saveTasks,
  rememberTask,
  recallTask,
  listTasks,
};
