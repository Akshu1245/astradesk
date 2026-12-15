// AstraDesk rename: product name, upstream credit, premium UI tokens,
// and the deprecated OPENSKY_ env fallback.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { envValue } = require("../app/env");
const { endpoint } = require("../app/local-services");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

test("package identity is AstraDesk, home is anilkumara9/astradesk", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.name, "astradesk");
  assert.equal(pkg.productName, "AstraDesk");
  assert.equal(pkg.build.appId, "app.astradesk.desktop");
  assert.equal(pkg.build.linux.executableName, "astradesk");
  // The publisher is AstraDesk, not upstream's company: the old
  // "Monstar Lab Pte Ltd" shipped in the update metadata after the
  // rename.
  assert.deepEqual(pkg.build.publish.publisherName, ["AstraDesk"]);
  assert.equal(
    pkg.repository.url,
    "git+https://github.com/anilkumara9/astradesk.git",
  );
  assert.equal(
    pkg.build.publish.url,
    "https://github.com/anilkumara9/astradesk/releases/latest/download/",
  );
});

test("no visible UI string still says OpenSky", () => {
  for (const rel of [
    "app/bar.html",
    "app/overlay.html",
    "app/style.css",
    "app/label.css",
    "app/i18n.js",
    "app/updates.js",
    "app/main.js",
  ]) {
    assert.doesNotMatch(read(rel), /opensky/i, rel);
  }
});

test("README credits upstream OpenSky and names the rename", () => {
  const readme = read("README.md");
  assert.match(readme, /saadkamal\/opensky/);
  assert.match(readme, /renamed and rebuilt as AstraDesk/);
});

test("updates point at the new home, not upstream", () => {
  assert.match(read("app/updates.js"), /anilkumara9\/astradesk/);
  assert.doesNotMatch(read("app/updates.js"), /saadkamal/);
});

test("premium UI: no gradients, reduced-motion respected", () => {
  const css = read("app/style.css");
  assert.doesNotMatch(css, /linear-gradient|radial-gradient/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(read("app/label.css"), /linear-gradient|radial-gradient/);
  assert.doesNotMatch(read("assets/icon.svg"), /linearGradient/);
});

test("env: ASTRADESK_ wins, OPENSKY_ is a deprecated fallback", () => {
  assert.equal(
    envValue({ ASTRADESK_MODEL: "a", OPENSKY_MODEL: "b" }, "MODEL"),
    "a",
  );
  assert.equal(envValue({ OPENSKY_MODEL: "b" }, "MODEL"), "b");
  assert.equal(envValue({}, "MODEL"), "");
  assert.equal(
    endpoint("studio", { OPENSKY_STUDIO_PORT: "8181" }),
    "http://127.0.0.1:8181",
  );
  assert.equal(
    endpoint("studio", {
      ASTRADESK_STUDIO_PORT: "8282",
      OPENSKY_STUDIO_PORT: "8181",
    }),
    "http://127.0.0.1:8282",
  );
});
