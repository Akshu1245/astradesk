// Orb + pill + agent cursor: the Skydive-style primary presence.
// Pure: no Electron, no DOM. The bar renderer owns the DOM; main owns the
// cursor position. Nothing here invents state — the orb only ever shows a
// state the app actually set, and the pill only ever shows text the app
// actually produced.
//
// Orb states: idle (calm pulse, Alfred visible), listening (calm pulse),
// thinking (faster shimmer, Alfred blinking/glancing), working (active
// motion, Alfred faded), paused (still, no animation). Every state maps
// to one CSS class on the orb element, so the animation is declarative.
const ORB_STATES = ["idle", "listening", "thinking", "working", "paused"];

function orbState(state) {
  return ORB_STATES.includes(state) ? state : "idle";
}

// Pill: one line only in the collapsed state. Long text truncates with an
// ellipsis AND the pill expands on click to show the full text — a cut-off
// task with no way to see it is a defect, not a design choice.
const PILL_MAX_CHARS = 48;

function pillModel(text) {
  const full = String(text || "").trim();
  return {
    full,
    short:
      full.length > PILL_MAX_CHARS
        ? full.slice(0, PILL_MAX_CHARS - 1).trimEnd() + "…"
        : full,
    truncated: full.length > PILL_MAX_CHARS,
  };
}

// Agent cursor: AstraDesk's own pointer. Original drawing — a black
// rounded-triangle pointer with a white outline, inspired by the
// reference mark, not copied. The model smooths the jumpy native
// positions with exponential easing so the drawn cursor glides on
// GPU transforms (translate3d) instead of teleporting. `label` is what
// the cursor is about to do ("Click Save", "Type …"); `click` triggers
// a ripple at the tip.
function smoothCursor(previous, target, alpha = 0.35) {
  if (!previous) return { x: target.x, y: target.y };
  return {
    x: previous.x + (target.x - previous.x) * alpha,
    y: previous.y + (target.y - previous.y) * alpha,
  };
}

function cursorFrame(previous, target, label) {
  const point = smoothCursor(previous, target);
  return { point, label: label || "", moved: true };
}

// Latency line for the pill/dashboard: real numbers only. Any missing
// sample renders as "—", never as a made-up number.
function formatLatency({ overlayP95, labelMs, fps } = {}) {
  const parts = [];
  parts.push(
    "overlay " + (overlayP95 == null ? "—" : Math.round(overlayP95) + "ms"),
  );
  parts.push("label " + (labelMs == null ? "—" : Math.round(labelMs) + "ms"));
  parts.push("stream " + (fps == null ? "—" : Math.round(fps) + "fps"));
  return parts.join(" · ");
}

module.exports = {
  ORB_STATES,
  orbState,
  PILL_MAX_CHARS,
  pillModel,
  smoothCursor,
  cursorFrame,
  formatLatency,
};
