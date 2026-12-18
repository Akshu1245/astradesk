const { Worker } = require("node:worker_threads");

// Accept only an unambiguous, complete label. Never turn a match into input.
function matchLabel(words, target, width, height) {
  const clean = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const name = clean(target)
    .replace(/^(?:the )/, "")
    .replace(/ (?:button|tab|link)$/, "");
  if (name.length < 2 || /[^\x00-\x7f]/.test(target)) return null;
  const matches = [];
  let line = [];
  for (const word of words) {
    const text = clean(word.text);
    if (text) line.push({ ...word, text });
    if (!(word.flags & 2)) continue;
    if (
      line.length > 1 &&
      line[0].confidence < 0.65 &&
      /^(?:ii|ll|il|li|1)$/.test(line[0].text)
    )
      line.shift();
    if (
      line.map((w) => w.text).join(" ") === name &&
      line.every((w) => w.confidence >= 0.78)
    ) {
      const rects = line.map((w) => w.rect);
      const x = Math.round(
        (500 * (rects[0].left + rects.at(-1).right)) / width,
      );
      const y = Math.round(
        (500 *
          (Math.min(...rects.map((r) => r.top)) +
            Math.max(...rects.map((r) => r.bottom)))) /
          height,
      );
      if (x >= 0 && x <= 1000 && y >= 0 && y <= 1000) matches.push({ x, y });
    }
    line = [];
  }
  return matches.length === 1 ? matches[0] : null;
}

function readLabelWords(frame, signal) {
  if (!frame || signal?.aborted) return Promise.resolve(null);
  return new Promise((resolve) => {
    let worker, timer;
    const finish = (words = null) => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", cancel);
      worker?.removeAllListeners("exit");
      worker?.terminate();
      resolve(words);
    };
    const cancel = () => finish();
    try {
      const { nativeImage } = require("electron");
      const img = nativeImage.createFromDataURL(frame);
      const { width, height } = img.getSize();
      if (!width || !height || width * height > 4_000_000) return finish();
      worker = new Worker(require.resolve("./label-worker"), {
        workerData: { width, height, data: img.toBitmap() },
        stdout: true,
        stderr: true,
        env: {},
      });
      timer = setTimeout(cancel, 700);
      signal?.addEventListener("abort", cancel, { once: true });
      worker.once("message", (words) => finish({ words, width, height }));
      worker.once("error", cancel);
      worker.once("exit", cancel);
    } catch {
      finish();
    }
  });
}

async function readLabel(frame, target, signal) {
  const found = await readLabelWords(frame, signal);
  if (!found) return null;
  return matchLabel(found.words, target, found.width, found.height);
}
// Re-verify a labelled point on a fresh frame before clicking it. Returns
// the confirmed (possibly moved) point, or null when the label is gone and
// the click must not happen. readLabelFn is injected so this is testable
// without a screen.
async function reverifyPoint(readLabelFn, frame, target, point, signal) {
  if (!frame || !target || !point) return point ?? null;
  const fresh = await readLabelFn(frame, target, signal);
  if (!fresh) return null;
  // Same label, small drift: trust the fresh read. A big jump means the
  // screen changed under us; do not chase it.
  if (Math.hypot(fresh.x - point.x, fresh.y - point.y) > 120) return null;
  return fresh;
}
module.exports = { matchLabel, readLabel, readLabelWords, reverifyPoint };
