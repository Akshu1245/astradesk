// Crash-safe JSON writes: write to a temp file in the same directory,
// then rename over the target. A crash mid-write leaves the old file
// intact instead of a half-written JSON that loses macros/history on
// the next launch. `write` is injectable (fs.writeFileSync) for tests.
const fs = require("node:fs");
const path = require("node:path");

function atomicWriteJson(
  file,
  data,
  write = fs.writeFileSync,
  rename = fs.renameSync,
) {
  const tmp = file + ".tmp-" + process.pid;
  write(tmp, JSON.stringify(data));
  rename(tmp, file);
}

function atomicWritePath(file) {
  return path.dirname(file);
}

module.exports = { atomicWriteJson, atomicWritePath };
