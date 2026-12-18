// One shared strip of Electron's "Error invoking remote method ..." prefix.
// Previously duplicated in bar.js fail() and setup.js message(). Loaded as a
// plain script in bar.html before both, and require-able from Node for tests.
function cleanErrorMessage(e) {
  const text = e instanceof Error ? e.message : String(e ?? "");
  return text.replace(/^Error invoking remote method '[^']+': Error: /, "");
}
if (typeof module !== "undefined") module.exports = { cleanErrorMessage };
