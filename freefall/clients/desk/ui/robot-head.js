// Robot head: AstraDesk's character (robot-heads@0.4.0, MIT, vendored
// engine in app/robot-head-engine.js). Pure: no Electron, no DOM — the
// bar renderer owns the DOM, this module only decides WHICH head to show.
//
// Shape: square. All four shapes were rendered side by side at the real
// 104px size on dark and light
// (verification/screenshots/robot-head-shapes-dark.png and
// robot-head-shapes-light.png). Square has the biggest LED face at small
// size, so its expressions stay legible; rectangle's face is wide but
// short, circle's is inset, hexagon's is the smallest.
//
// Colours: AstraDesk's palette, not the package defaults — deep-blue
// shell #2456c8 (the app accent), pale steel trim, cool-white LEDs.
// The shell reads on the dark bar and on the light conversation card.
//
// State map: every robot state comes from a real app signal, never
// invented. Speaking is the one exception that proves the rule:
// AstraDesk has no spoken replies (speech.js is input-side only), so
// nothing in the app sets "speaking" today. The state exists in the
// list for when a spoken-reply signal exists; until then the head never
// shows it.
const ROBOT_SHAPES = ["rectangle", "square", "circle", "hexagon"];
const ROBOT_STATES = [
  "idle",
  "thinking",
  "searching",
  "listening",
  "speaking",
  "working",
  "happy",
  "error",
  "sleeping",
];
const ROBOT_SHAPE = "square";
const ROBOT_SIZE = 112;
const ROBOT_COLORS = {
  color: "#2456c8",
  trimColor: "#aebdd6",
  screenColor: "#e8f2ff",
};

// The flower orb from round 3 is retired: the robot head IS the presence
// now. One character only — no orb, no yellow Alfred blob beside it.
const ROBOT_RETIRES_ORB = true;

function robotStateFor(input) {
  const {
    voice = false,
    busy = false,
    hasReply = false,
    failed = false,
    paused = false,
    done = false,
    statusText = "",
  } = input || {};
  if (failed) return "error";
  if (paused) return "sleeping";
  if (voice) return "listening";
  if (done) return "happy";
  if (busy) {
    // A status line about looking for something is a search, not work.
    if (/label|look|find|search/i.test(statusText || "")) return "searching";
    // Busy with no reply yet: the agent is thinking. Busy with a reply
    // on screen: it is working through the task.
    return hasReply ? "working" : "thinking";
  }
  return "idle";
}

// One object, two loaders: under node this file is a CommonJS module;
// the bar renderer loads it as a classic script (bar.html), where
// `module` does not exist — a bare `module.exports = ...` throws there
// and the whole file fails to load, which silently disabled the state
// map (syncRobotHead guards on window.RobotHead). Guard both sides.
const ROBOT_HEAD_API = {
  ROBOT_SHAPES,
  ROBOT_STATES,
  ROBOT_SHAPE,
  ROBOT_SIZE,
  ROBOT_COLORS,
  ROBOT_RETIRES_ORB,
  robotStateFor,
};
if (typeof module !== "undefined" && module.exports) {
  module.exports = ROBOT_HEAD_API;
}
if (typeof window !== "undefined") {
  window.RobotHead = ROBOT_HEAD_API;
}
