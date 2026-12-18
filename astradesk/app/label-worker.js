// Look for UI text on a colored surface, in either theme. Runs only on an
// already acquired frame, in an isolated worker. Never download the engine
// or model.
const { workerData, parentPort } = require("node:worker_threads");
const { readFileSync } = require("node:fs");
const { dirname, join } = require("node:path");
const { gunzipSync } = require("node:zlib");

function mask({ data, width: w, height: h }) {
  // A summed-area table gives a constant-time local contrast check per pixel.
  const stride = w + 1;
  const sum = new Uint32Array(stride * (h + 1));
  const gray = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x,
        k = i * 4;
      // Electron's native image bitmap uses BGRA on little-endian desktops.
      gray[i] = (data[k] + data[k + 1] * 6 + data[k + 2] * 3) / 10;
      row += gray[i];
      sum[(y + 1) * stride + x + 1] = sum[y * stride + x + 1] + row;
    }
  }
  const radius = 16;
  for (let y = 0; y < h; y++) {
    const top = Math.max(0, y - radius),
      bottom = Math.min(y + radius, h);
    const a = top * stride,
      b = bottom * stride;
    for (let x = 0; x < w; x++) {
      const left = Math.max(0, x - radius),
        right = Math.min(x + radius, w);
      const mean =
        (sum[b + right] - sum[b + left] - sum[a + right] + sum[a + left]) /
        ((right - left) * (bottom - top));
      const i = y * w + x;
      // Ink is text that stands out from its local background, in either
      // direction: bright text on a dark surface (white-on-dark UI) or dark
      // text on a bright surface (dark-on-light UI). Either side alone
      // would miss a whole theme; both together keep the old white-text
      // behaviour and add light-theme text.
      const brightInk = gray[i] > 194 && gray[i] > mean + 33 && mean < 165;
      const darkInk = gray[i] < 61 && gray[i] < mean - 33 && mean > 90;
      data.fill(brightInk || darkInk ? 0 : 255, i * 4, i * 4 + 3);
    }
  }
}

async function locate() {
  const { createOCREngine, supportsFastBuild } = await import("tesseract-wasm");
  const wasm = supportsFastBuild()
    ? "tesseract-core.wasm"
    : "tesseract-core-fallback.wasm";
  const engine = await createOCREngine({
    wasmBinary: readFileSync(
      join(dirname(require.resolve("tesseract-wasm")), wasm),
    ),
  });
  try {
    engine.loadModel(
      gunzipSync(
        readFileSync(
          require.resolve("@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz"),
        ),
      ),
    );
    engine.setVariable("tessedit_pageseg_mode", "11");
    mask(workerData);
    engine.loadImage(workerData);
    return engine.getTextBoxes("word");
  } finally {
    engine.destroy();
  }
}
locate().then(
  (words) => parentPort.postMessage(words),
  () => parentPort.postMessage([]),
);
