// AstraDesk environment variables. The `ASTRADESK_` prefix is current;
// `OPENSKY_` is still read as a deprecated fallback so setups made before
// the rename keep working. ASTRADESK_ always wins when both are set.
function envValue(env, name) {
  const next = env["ASTRADESK_" + name];
  if (next) return next;
  return env["OPENSKY_" + name] || "";
}
module.exports = { envValue };
