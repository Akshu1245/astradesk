// Dual-theme OCR: the label worker must find text on a dark surface
// (white text, the old behaviour) and on a light surface (dark text, new).
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Worker } = require("node:worker_threads");
const { readFileSync } = require("node:fs");
const path = require("node:path");

function runWorker(name) {
  const meta = JSON.parse(
    readFileSync(path.join(__dirname, "fixtures", name + ".json"), "utf8"),
  );
  const data = readFileSync(path.join(__dirname, "fixtures", name + ".rgba"));
  return new Promise((resolve, reject) => {
    const worker = new Worker(require.resolve("../app/label-worker"), {
      workerData: { width: meta.width, height: meta.height, data },
    });
    const timer = setTimeout(() => {
      worker.terminate();
      reject(Error("label worker timed out: " + name));
    }, 60000);
    worker.once("message", (words) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(words);
    });
    worker.once("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
  });
}

for (const name of ["label-dark", "label-light"]) {
  test(`label worker reads "${name}" fixture`, { timeout: 70000 }, async () => {
    const words = await runWorker(name);
    const texts = words.map((w) => w.text.toLowerCase());
    // The fixture is a realistic settings page: several labels in both
    // themes must come back, including the bold heading.
    for (const want of ["settings", "general", "privacy", "cap"])
      assert.ok(
        texts.some((t) => t.includes(want)),
        name + " missing " + want + ", found: " + JSON.stringify(texts),
      );
  });
}
