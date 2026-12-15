// Real grounding: combine OCR label matches with the focused window's
// bounds into one element point. Pure: no Electron, no shell, no network.
//
// Signals:
//   (a) OCR — findLabelMatches enumerates every on-screen occurrence of a
//       label (same normalization and 0.78 confidence floor as
//       pointing.matchLabel, which deliberately collapses ambiguity to
//       null; grounding needs the candidates so it can disambiguate them
//       against the window instead of guessing).
//   (b) Focused-window bounds — from a11y.focusedWindowRect (xdotool /
//       hyprctl on Linux). A point only counts when it sits inside the
//       focused window; a label outside it is never clicked.
//   (c) Accessibility tree — not available in this build (see a11y.js);
//       it is never faked, so it contributes no signal here.
//
// Confidence ladder (never a guess — no OCR match means null):
//   OCR match alone, no window rect to check against  -> 0.8, or 0.9 when
//     the OCR read itself is strong (min word confidence >= 0.9)
//   OCR match inside the focused window               -> 0.95
//   No OCR match, or several matches that the window cannot separate -> null
const MIN_OCR_CONFIDENCE = 0.78;
const STRONG_OCR_CONFIDENCE = 0.9;
const CONFIDENCE_ALONE = 0.8;
const CONFIDENCE_STRONG = 0.9;
const CONFIDENCE_WINDOW_AGREE = 0.95;

function clean(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Every occurrence of `target` in the OCR words, as 0–1000 points with the
// weakest word confidence in the matched line. Returns [] when nothing
// matches unambiguously (short target, non-ASCII, any word below 0.78).
function findLabelMatches(words, target, width, height) {
  const name = clean(target)
    .replace(/^(?:the )/, "")
    .replace(/ (?:button|tab|link)$/, "");
  if (name.length < 2 || /[^\x00-\x7f]/.test(target)) return [];
  if (!Array.isArray(words) || !width || !height) return [];
  const matches = [];
  let line = [];
  for (const word of words) {
    const text = clean(word.text || "");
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
      line.every((w) => w.confidence >= MIN_OCR_CONFIDENCE)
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
      if (x >= 0 && x <= 1000 && y >= 0 && y <= 1000)
        matches.push({
          x,
          y,
          confidence: Math.min(...line.map((w) => w.confidence)),
        });
    }
    line = [];
  }
  return matches;
}

function insideRect(point, rect) {
  if (!rect) return false;
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.w &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.h
  );
}

// Pick one candidate, or null. With a window rect, exactly one candidate
// inside the focused window wins; with none inside, or several inside,
// there is no safe point. Without a window rect, a single candidate wins
// and several are ambiguous. Never picks "the closest" or "the first".
function scoreCandidates(candidates, windowRect) {
  if (!Array.isArray(candidates) || !candidates.length) return null;
  if (windowRect) {
    const inside = candidates.filter((c) => insideRect(c, windowRect));
    if (inside.length !== 1) return null;
    return { ...inside[0], confidence: CONFIDENCE_WINDOW_AGREE };
  }
  if (candidates.length !== 1) return null;
  const [only] = candidates;
  return {
    ...only,
    confidence:
      only.confidence >= STRONG_OCR_CONFIDENCE
        ? CONFIDENCE_STRONG
        : CONFIDENCE_ALONE,
  };
}

// Combine the signals into one point:
//   { ocrPoint, candidates, windowRect, elementHint }
// ocrPoint is a single {x, y, confidence} from an earlier OCR read;
// candidates is the full list (preferred — lets the window disambiguate).
// Returns { x, y, confidence, source } or null. source is "ocr" or
// "ocr+window". elementHint is the label text, carried for logging only.
function groundElement({ ocrPoint, candidates, windowRect, elementHint }) {
  const list = candidates ?? (ocrPoint ? [ocrPoint] : []);
  const picked = scoreCandidates(list, windowRect || null);
  if (!picked) return null;
  return {
    x: picked.x,
    y: picked.y,
    confidence: picked.confidence,
    source: windowRect ? "ocr+window" : "ocr",
    ...(elementHint ? { label: elementHint } : {}),
  };
}

// One call for the main path: OCR words + target + optional focused-window
// rect -> the grounded point or null.
function groundFromWords({ words, target, width, height, windowRect }) {
  const candidates = findLabelMatches(words, target, width, height);
  return groundElement({ candidates, windowRect, elementHint: target });
}

module.exports = {
  MIN_OCR_CONFIDENCE,
  STRONG_OCR_CONFIDENCE,
  CONFIDENCE_ALONE,
  CONFIDENCE_STRONG,
  CONFIDENCE_WINDOW_AGREE,
  findLabelMatches,
  insideRect,
  scoreCandidates,
  groundElement,
  groundFromWords,
};
