// Local session history and cost guard. Everything lives in one JSON file
// under userData; nothing leaves the machine. Counts reset per calendar day
// (local time) and the daily cap blocks cloud calls once hit.
const fs = require("node:fs");
const path = require("node:path");

const MAX_ENTRIES = 200;

function historyPath(userData) {
  return path.join(userData, "history.json");
}
function dayKey(date = new Date()) {
  return (
    date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(date.getDate()).padStart(2, "0")
  );
}
function loadHistory(userData, read = fs.readFileSync) {
  try {
    const data = JSON.parse(read(historyPath(userData), "utf8"));
    if (data && typeof data === "object") return data;
  } catch {}
  return { entries: [], calls: {} };
}
const { atomicWriteJson } = require("./atomic");
function saveHistory(userData, data, write = fs.writeFileSync) {
  atomicWriteJson(historyPath(userData), data, write);
}

function recordCall(userData, provider, summary, now = new Date(), io = {}) {
  const data = loadHistory(userData, io.read);
  const day = dayKey(now);
  data.entries = [
    ...data.entries,
    { at: now.toISOString(), provider, summary: String(summary).slice(0, 200) },
  ].slice(-MAX_ENTRIES);
  data.calls[day] ??= {};
  data.calls[day][provider] = (data.calls[day][provider] || 0) + 1;
  // Drop counts older than 7 days; only today matters for the cap.
  for (const key of Object.keys(data.calls))
    if (key !== day && key < day) delete data.calls[key];
  saveHistory(userData, data, io.write);
  return data;
}

function callsToday(userData, provider, now = new Date(), io = {}) {
  const data = loadHistory(userData, io.read);
  return data.calls[dayKey(now)]?.[provider] || 0;
}
function totalCallsToday(userData, now = new Date(), io = {}) {
  const data = loadHistory(userData, io.read);
  return Object.values(data.calls[dayKey(now)] || {}).reduce(
    (a, b) => a + b,
    0,
  );
}

// Returns null when the call may proceed, or a plain message when the cap
// is hit. A cap of 0 or an unset cap means no limit.
function capBlocked(userData, cap, now = new Date(), io = {}) {
  const limit = Number(cap);
  if (!Number.isFinite(limit) || limit <= 0) return null;
  const used = totalCallsToday(userData, now, io);
  if (used >= limit)
    return (
      "Daily cloud cap reached (" +
      used +
      "/" +
      limit +
      " calls). " +
      "Raise the cap in Settings or wait until tomorrow."
    );
  return null;
}
module.exports = {
  MAX_ENTRIES,
  historyPath,
  dayKey,
  loadHistory,
  saveHistory,
  recordCall,
  callsToday,
  totalCallsToday,
  capBlocked,
};
