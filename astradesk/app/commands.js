const { quickCommand } = require("./languages");
const { shortcut } = require("./shortcuts");
const { parseChord } = require("./keys");
const { programs } = require("./apps");
const { fuzzyMatch } = require("./fuzzy");
const folders = ["desktop", "downloads", "documents", "pictures", "videos"];
const appNames = [...Object.keys(programs), ...folders];

function spoken(input) {
  return input
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(?:hey,? )?(?:astradesk|open ?sky),? /, "")
    .replace(/^(?:can you |could you )/, "")
    .replace(/^please,? /, "")
    .replace(/,? please$/, "");
}
function local(input, language, platform = process.platform) {
  const literal = /^(type|label) ([\s\S]+)$/i.exec(input.trim());
  if (literal)
    return {
      action: literal[1].toLowerCase(),
      text: literal[2],
      ...(/^label$/i.test(literal[1]) ? { x: 500, y: 400 } : {}),
    };
  const text = spoken(input);
  const open = /^open (?:(?:my|the) )?([a-z]+)( folder)?$/.exec(text);
  if (
    open &&
    (folders.includes(open[1]) ||
      (!open[2] && Object.hasOwn(programs, open[1])))
  )
    return { action: "open", text: open[1] };
  const step = shortcut(text, platform);
  if (step) return step;
  // Keep punctuation keys (press primary+.) intact.
  const key =
    /^press ((?:(?:primary|ctrl|alt|shift|meta)\s*\+\s*){0,4}(?:[a-z0-9,./=-]|space|enter|tab|escape|backspace|delete|home|end|left|right|up|down|pageup|pagedown))$/i;
  const chord = key.exec(input.trim()) || key.exec(text);
  if (chord) return { action: "press", text: chord[1] };
  if (text === "click") return { action: "click" };
  const record = /^record (\d+)(?: seconds?)?$/.exec(text);
  if (record) return { action: "record", seconds: +record[1] };
  const quick = quickCommand(input, language);
  if (quick) return quick;
  // Last resort, local commands only: tolerate typos in a built-in phrase
  // ("opne calculator", "scrol down"). Fires only on one clear winner;
  // anything ambiguous returns nothing and the request goes to the model.
  return fuzzyLocal(input) || undefined;
}

// Fuzzy candidates are built from the same tables as the exact matcher, so
// a typo can only ever resolve to a real built-in command.
function fuzzyCandidates() {
  const list = [];
  for (const name of [...Object.keys(programs), ...folders])
    list.push({
      phrase: "open " + name,
      step: { action: "open", text: name },
    });
  for (const [phrase, step] of [
    ["scroll up", { action: "scroll", dy: -600 }],
    ["scroll down", { action: "scroll", dy: 600 }],
    ["click", { action: "click" }],
    ["double click", { action: "double_click" }],
    ["right click", { action: "right_click" }],
    ["screenshot", { action: "copy_region", x: 0, y: 0, w: 1000, h: 1000 }],
  ])
    list.push({ phrase, step });
  return list;
}
function fuzzyLocal(input) {
  return fuzzyMatch(spoken(input), fuzzyCandidates());
}

// Resolve a short follow-up only after a successful local scroll. Never infer
// clicks, target coordinates, or a direction from a model's previous actions.
class LocalCommands {
  constructor(now = () => performance.now()) {
    this.now = now;
  }
  reset() {
    this.previous = null;
  }
  match(input, language) {
    const previous = this.previous;
    this.reset();
    if (
      previous &&
      this.now() - previous.at < 15000 &&
      /^(?:a little more|a bit more|scroll a little more)$/.test(spoken(input))
    )
      return { action: "scroll", dy: previous.direction * 200 };
    return local(input, language);
  }
  completed(step) {
    if (step.action === "scroll" && step.dy)
      this.previous = { at: this.now(), direction: Math.sign(step.dy) };
  }
}
const actions = [
  "open",
  "move",
  "click",
  "double_click",
  "right_click",
  "scroll",
  "press",
  "type",
  "label",
  "box",
  "line",
  "copy_region",
  "record",
  "wait",
];
const number = { type: "number", minimum: 0, maximum: 1000 };
const maxSteps = 8;
const tool = {
  type: "function",
  name: "desktop",
  description: `Perform 1–${maxSteps} ordered actions per call, including waits. All positions and dimensions use 0 to 1000 on each axis. Inspect the new screen before the next batch.`,
  parameters: {
    type: "object",
    required: ["steps"],
    properties: {
      steps: {
        type: "array",
        minItems: 1,
        maxItems: maxSteps,
        items: {
          type: "object",
          required: ["action"],
          properties: {
            action: { type: "string", enum: actions },
            x: number,
            y: number,
            w: number,
            h: number,
            text: {
              type: "string",
              description:
                "Literal typing, label, shortcut or app name: " +
                appNames.join(", "),
            },
            dy: {
              type: "integer",
              description: "Scroll amount. Positive down.",
            },
            seconds: {
              type: "number",
              description: "Recording length, 1–15 seconds",
            },
          },
        },
      },
    },
  },
};
function validate(steps) {
  if (!Array.isArray(steps) || !steps.length || steps.length > maxSteps)
    throw Error(`Expected 1–${maxSteps} actions`);
  for (const s of steps) {
    if (!s || !actions.includes(s.action)) throw Error("Unsupported action");
    const { action: a, x, y, w, h } = s;
    if (
      ["open", "type", "press", "label"].includes(a) &&
      (typeof s.text !== "string" || !s.text || s.text.length > 5000)
    )
      throw Error("Invalid text");
    if (a === "open" && !appNames.includes(s.text))
      throw Error("Unsupported app");
    // A press is only a shortcut when the chord is well formed: known
    // modifiers plus one known key. Length alone used to pass anything.
    if (a === "press") parseChord(s.text);
    // A click with no coordinates used to fire wherever the cursor happened
    // to be. Fail fast instead; the local voice path resolves "click" to
    // the live cursor position in main.js before validation.
    if (
      ["click", "double_click", "right_click"].includes(a) &&
      (x == null || y == null)
    )
      throw Error("Click needs coordinates");
    if (a === "scroll" && (!Number.isInteger(s.dy) || Math.abs(s.dy) > 3000))
      throw Error("Invalid scroll amount");
    if (
      a === "record" &&
      (!Number.isInteger(s.seconds) || s.seconds < 1 || s.seconds > 15)
    )
      throw Error("Record 1–15 seconds");
    if (
      ["move", "label", "line", "box", "copy_region"].includes(a) ||
      x != null ||
      y != null
    ) {
      if (![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1000))
        throw Error("Invalid position");
    }
    if (
      ["box", "line", "copy_region"].includes(a) &&
      (![w, h].every((n) => Number.isFinite(n) && n > 0) ||
        x + w > 1000 ||
        y + h > 1000)
    )
      throw Error("Invalid region");
  }
  return steps;
}
module.exports = {
  local,
  LocalCommands,
  programs,
  folders,
  validate,
  tool,
  maxSteps,
};
