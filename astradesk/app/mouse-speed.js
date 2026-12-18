// Mouse speed: one setting that actually changes the animation, instead
// of the old slow checkbox (kept as an alias for "slow"). Frames are the
// number of interpolated move steps; settle is the pause between steps.
const SPEEDS = {
  slow: { frames: 16, settleMs: 250 },
  normal: { frames: 4, settleMs: 55 },
  fast: { frames: 1, settleMs: 15 },
};

function mouseSpeed(value, slow = false) {
  if (slow) return "slow";
  if (typeof value === "string" && Object.hasOwn(SPEEDS, value)) return value;
  return "normal";
}
function framesFor(value, slow = false) {
  return SPEEDS[mouseSpeed(value, slow)].frames;
}
function settleFor(value, slow = false) {
  return SPEEDS[mouseSpeed(value, slow)].settleMs;
}
module.exports = { SPEEDS, mouseSpeed, framesFor, settleFor };
