const test = require("node:test");
const assert = require("node:assert/strict");
const { Updates, findUpdate, verifyManifest } = require("../app/updates");
const release = (version, ...names) => ({
  tag_name: "v" + version,
  assets: names.map((name) => ({
    name: name.startsWith("latest")
      ? name
      : "AstraDesk-" + version + "-" + name,
    state: "uploaded",
  })),
});
const mac = release("0.10.1", "mac-arm64.zip", "latest-mac.yml");
const manifest = {
  version: "0.10.1",
  files: [
    {
      url: "AstraDesk-0.10.1-mac-arm64.zip",
      sha512: Buffer.alloc(64).toString("base64"),
    },
  ],
};
test("updates select the newest stable platform and architecture, even for split releases", () => {
  const list = [
    { ...mac, draft: true, tag_name: "v1.0.0" },
    { ...mac, prerelease: true, tag_name: "v2.0.0" },
    release("4.0.0-beta", "mac-arm64.zip"),
    release("0.9.9", "mac-arm64.zip"),
    mac,
    release(
      "0.9.1",
      "win-x64-Setup.exe",
      "latest.yml",
      "linux-x64.AppImage",
      "latest-linux.yml",
    ),
  ];
  const latest = (os, arch = "x64", version = "0.8.3") =>
    findUpdate(list, version, os, arch);
  assert.equal(latest("darwin", "arm64").version, "0.10.1");
  assert.equal(latest("darwin"), undefined);
  assert.equal(latest("darwin", "arm64", "0.10.1"), undefined);
  assert.equal(latest("win32").version, "0.9.1");
  assert.ok(latest("linux").automatic);
  assert.equal(latest("linux", "arm64"), undefined);
  assert.equal(latest("win32", "x64", "1.0.1"), undefined);
  assert.equal(
    findUpdate([release("0.8.8", "linux-x64.tar.gz")], "0.8.0", "linux", "x64")
      .automatic,
    false,
  );
});
test("manifest must match the selected version, filename and SHA-512 format", () => {
  const target = findUpdate([mac], "0.6.1", "darwin", "arm64");
  verifyManifest(manifest, target);
  for (const bad of [
    { version: "1.0.0" },
    { files: [] },
    { files: [{ ...manifest.files[0], sha512: "" }] },
    {
      files: [
        ...manifest.files,
        {
          url: "https://example.org/foo.zip",
          sha512: manifest.files[0].sha512,
        },
      ],
    },
  ])
    assert.throws(() => verifyManifest({ ...manifest, ...bad }, target));
});
function fixture(answers, overrides = {}) {
  const events = [];
  const engine = {
    on() {},
    setFeedURL(o) {
      events.push(o.url);
    },
    checkForUpdates: async () => ({
      isUpdateAvailable: true,
      updateInfo: manifest,
    }),
    downloadUpdate: async () => events.push("download"),
    quitAndInstall: () => events.push("install"),
  };
  const client = new Updates({
    app: { getVersion: () => "0.6.2", isPackaged: true },
    platform: "darwin",
    arch: "arm64",
    request: async (url) => {
      assert.match(
        url,
        /^https:\/\/api.github.com\/repos\/anilkumara9\/astradesk\/releases\?/,
      );
      return Response.json([mac]);
    },
    dialog: {
      showMessageBox: async (opts) => {
        events.push(opts.buttons[0]);
        return { response: answers.shift() };
      },
    },
    engine: () => engine,
    busy: () => false,
    beforeRestart: () => events.push("stop"),
    ...overrides,
  });
  return { client, events, engine };
}
test("download and restart are separate user choices", async () => {
  const { client, events, engine } = fixture([1, 0, 1, 0]);
  await client.check();
  assert.deepEqual(events, ["Download update"]);
  await client.check();
  assert.equal(engine.autoInstallOnAppQuit, false);
  assert.equal(engine.autoDownload, false);
  assert.ok(
    events.includes(
      "https://github.com/anilkumara9/astradesk/releases/download/v0.10.1/",
    ),
  );
  assert.ok(!events.includes("install"));
  await client.check();
  assert.equal(events.filter((e) => e === "download").length, 1);
  assert.deepEqual(events.slice(-2), ["stop", "install"]);
});
test("an active task blocks installation even if it starts inside the confirmation dialog", async () => {
  let n = 0;
  const { client, events } = fixture([0, 0], { busy: () => ++n > 1 });
  await client.check();
  assert.ok(!events.includes("install"));
});
test("a source build only opens the official release page", async () => {
  let target;
  const { client, events } = fixture([0], {
    app: { getVersion: () => "0.6.2", isPackaged: false },
    shell: {
      openExternal: async (url) => {
        target = url;
      },
    },
  });
  client.schedule(true);
  assert.equal(client.enabled, false);
  await client.check();
  assert.equal(
    target,
    "https://github.com/anilkumara9/astradesk/releases/tag/v0.10.1",
  );
  assert.deepEqual(events, ["View release"]);
});
test("daily checks notify once and never trigger a download or modal", async () => {
  let shown = 0;
  class Notification {
    static isSupported() {
      return true;
    }
    on() {}
    show() {
      shown++;
    }
  }
  const { client, events } = fixture([], { Notification });
  client.schedule(true);
  try {
    await client.check(false);
    await client.check(false);
  } finally {
    client.schedule(false);
  }
  assert.equal(shown, 1);
  assert.deepEqual(events, []);
});
