// Single source of truth for shortcut syntax. Platform drivers keep only
// their own keycode/symbol mapping; validity is decided here, once.
const MODIFIERS = ["primary", "ctrl", "alt", "shift", "meta"];
const NAMED_KEYS = [
  "enter",
  "tab",
  "space",
  "escape",
  "backspace",
  "delete",
  "home",
  "end",
  "left",
  "right",
  "up",
  "down",
  "pageup",
  "pagedown",
  "[",
  "]",
  "-",
  "=",
  ",",
  ".",
  "/",
];
const MODIFIER_SET = new Set(MODIFIERS);
const KEY_SET = new Set(NAMED_KEYS);

// Parse "primary+shift+t" into { mods, key }. Throws with a specific reason
// for anything unknown, empty, or malformed so callers fail fast.
function parseChord(value) {
  if (typeof value !== "string" || !value.trim())
    throw Error("Invalid shortcut: expected a key like primary+t");
  const parts = value
    .toLowerCase()
    .split("+")
    .map((s) => s.trim());
  if (parts.some((p) => !p))
    throw Error('Invalid shortcut "' + value + '": empty key in chord');
  const key = parts.pop();
  const mods = parts;
  if (mods.length > 4)
    throw Error('Invalid shortcut "' + value + '": too many modifiers');
  for (const m of mods)
    if (!MODIFIER_SET.has(m))
      throw Error(
        'Invalid shortcut "' + value + '": unknown modifier "' + m + '"',
      );
  if (MODIFIER_SET.has(key))
    throw Error(
      'Invalid shortcut "' +
        value +
        '": "' +
        key +
        '" is a modifier, not a key',
    );
  if (!/^[a-z0-9]$/.test(key) && !KEY_SET.has(key))
    throw Error('Invalid shortcut "' + value + '": unknown key "' + key + '"');
  return { mods, key };
}
module.exports = { MODIFIERS, NAMED_KEYS, parseChord };
