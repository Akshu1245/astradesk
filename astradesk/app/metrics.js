// Speed metrics: real local numbers only, from samples recorded by the
// app itself (frame fetch, OCR, action execution, provider round-trip,
// interrupt pause). Nothing is invented and nothing is sent anywhere.
// Stored as JSON under userData; the settings dashboard reads summary().
const fs = require("node:fs");
const path = require("node:path");

const MAX_SAMPLES = 200;
const KINDS = ["frame", "ocr", "action", "provider", "interrupt", "overlay"];

function metricsPath(userData) {
  return path.join(userData, "metrics.json");
}
function loadMetrics(userData, read = fs.readFileSync) {
  try {
    const data = JSON.parse(read(metricsPath(userData), "utf8"));
    if (data && Array.isArray(data.samples)) return data;
  } catch {}
  return { samples: [], tasksCompleted: 0, safetyBlocks: 0 };
}
function saveMetrics(userData, data, write = fs.writeFileSync) {
  write(metricsPath(userData), JSON.stringify(data));
}
function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[mid]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}
function percentile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[
    Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)
  ];
}

function recordSample(userData, kind, ms, io = {}) {
  if (!KINDS.includes(kind) || !Number.isFinite(ms) || ms < 0) return null;
  const data = loadMetrics(userData, io.read);
  data.samples = [
    ...data.samples,
    { kind, ms: Math.round(ms), at: new Date().toISOString() },
  ].slice(-MAX_SAMPLES);
  saveMetrics(userData, data, io.write);
  return data;
}
function recordTask(userData, io = {}) {
  const data = loadMetrics(userData, io.read);
  data.tasksCompleted = (data.tasksCompleted || 0) + 1;
  saveMetrics(userData, data, io.write);
  return data;
}
function recordSafetyBlock(userData, io = {}) {
  const data = loadMetrics(userData, io.read);
  data.safetyBlocks = (data.safetyBlocks || 0) + 1;
  saveMetrics(userData, data, io.write);
  return data;
}

function summary(userData, io = {}) {
  const data = loadMetrics(userData, io.read);
  const perKind = {};
  for (const kind of KINDS) {
    const values = data.samples.filter((s) => s.kind === kind).map((s) => s.ms);
    perKind[kind] = {
      count: values.length,
      median: median(values),
      p95: percentile(values, 95),
      mean: values.length
        ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
        : null,
    };
  }
  return {
    perKind,
    tasksCompleted: data.tasksCompleted || 0,
    safetyBlocks: data.safetyBlocks || 0,
    routes: data.routes || {},
    samples: data.samples.length,
  };
}
module.exports = {
  KINDS,
  MAX_SAMPLES,
  metricsPath,
  loadMetrics,
  saveMetrics,
  median,
  percentile,
  recordSample,
  recordTask,
  recordSafetyBlock,
  summary,
};
