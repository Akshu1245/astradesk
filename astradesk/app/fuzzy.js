// Typo-tolerant matching for built-in local commands only. Never used for
// model output or transcripts: it only runs after the exact local matcher
// found nothing, and only fires on one unambiguous winner.
//
// Gating is deliberately strict, because a fuzzy match that fires on a
// fragment is worse than no match: the input must be plain words (letters,
// digits and spaces only, so paths, URLs and punctuation can never be
// rescued), must have the same word count as the candidate, and every word
// must be within a small edit distance of its counterpart. "opne
// calculator" passes; "open ../Documents" and "open calendar and find
// lunch" do not.
function levenshtein(a, b) {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let corner = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        corner + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      corner = tmp;
    }
  }
  return prev[b.length];
}
function similarity(a, b) {
  if (!a || !b) return 0;
  const dist = levenshtein(a, b);
  return 1 - dist / Math.max(a.length, b.length);
}

// Same words, each within its edit budget (2 for words of 4+ letters, which
// covers a transposition; 1 for short words, so "up" can never become "us").
function closeEnough(input, phrase) {
  const a = input.split(" ");
  const b = phrase.split(" ");
  if (a.length !== b.length) return false;
  return a.every((word, i) => {
    const budget = b[i].length >= 4 ? 2 : 1;
    return levenshtein(word, b[i]) <= budget;
  });
}

// candidates: [{ phrase, step }]. Returns the step only when the best match
// clears the bar and beats the runner-up by a clear margin.
function fuzzyMatch(input, candidates, threshold = 0.72, margin = 0.08) {
  const text = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!text || !/^[a-z0-9 ]+$/.test(text)) return null;
  let best = null,
    second = 0;
  for (const c of candidates) {
    if (!closeEnough(text, c.phrase)) continue;
    const score = similarity(text, c.phrase);
    if (!best || score > best.score) {
      second = best ? best.score : 0;
      best = { ...c, score };
    } else if (score > second) second = score;
  }
  if (!best || best.score < threshold || best.score - second < margin)
    return null;
  return best.step;
}
module.exports = { levenshtein, similarity, fuzzyMatch };
