const repository = "anilkumara9/astradesk";
const github = "https://github.com/" + repository + "/releases";
const catalog =
  "https://api.github.com/repos/" + repository + "/releases?per_page=30";
const day = 24 * 60 * 60 * 1000;
const versionPattern = /^(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/;
function newer(a, b) {
  const before = b.split(".").map(Number);
  const after = a.split(".").map(Number);
  for (let i = 0; i < 3; i++)
    if (after[i] !== before[i]) return after[i] > before[i];
  return false;
}

// The newest release can target just one OS. Never offer a prerelease,
// downgrade, differently named asset, or a URL supplied by the renderer.
function findUpdate(releases, current, platform, arch) {
  if (!Array.isArray(releases) || !versionPattern.test(current))
    throw Error("Unexpected release data.");
  let best;
  for (const release of releases) {
    if (
      release.draft ||
      release.prerelease ||
      !release.tag_name?.startsWith("v")
    )
      continue;
    const version = release.tag_name.slice(1);
    if (
      !versionPattern.test(version) ||
      !newer(version, best?.version ?? current)
    )
      continue;
    const assets = new Set(
      release.assets.filter((a) => a.state === "uploaded").map((a) => a.name),
    );
    const target = {
      darwin: ["mac-" + arch + ".zip", "latest-mac.yml"],
      win32: ["win-" + arch + "-Setup.exe", "latest.yml"],
      linux: [
        "linux-" + arch + ".AppImage",
        arch === "x64" ? "latest-linux.yml" : "latest-linux-" + arch + ".yml",
      ],
    }[platform];
    if (!target) continue;
    const prefix = "AstraDesk-" + version + "-";
    const file = prefix + target[0];
    const manual =
      platform === "linux"
        ? prefix + "linux-" + arch + ".tar.gz"
        : platform === "darwin"
          ? prefix + "mac-" + arch + ".dmg"
          : file;
    if (!assets.has(file) && !assets.has(manual)) continue;
    best = {
      version,
      file,
      automatic: assets.has(file) && assets.has(target[1]),
    };
  }
  return best;
}

function verifyManifest(info, target) {
  if (
    info?.version !== target.version ||
    !info.files?.some((f) => f.url === target.file) ||
    info.files.some(
      (f) =>
        ![target.file, target.file.replace(/\.zip$/, ".dmg")].includes(f.url) ||
        !/^[a-zA-Z0-9+/]{86}==$/.test(f.sha512),
    )
  )
    throw Error("The update manifest does not match the release.");
}

class Updates {
  constructor({
    app,
    dialog,
    shell,
    Notification,
    busy,
    beforeRestart,
    request = fetch,
    platform = process.platform,
    arch = process.arch,
    progress = () => {},
    engine = () => require("electron-updater").autoUpdater,
  }) {
    Object.assign(this, {
      app,
      dialog,
      shell,
      Notification,
      busy,
      beforeRestart,
      request,
      platform,
      arch,
      engine,
      progress,
    });
    this.current = app.getVersion();
  }
  schedule(enabled) {
    clearTimeout(this.launchTimer);
    clearInterval(this.timer);
    this.enabled = !!enabled && this.app.isPackaged;
    if (!this.enabled) return;
    this.launchTimer = setTimeout(() => this.check(false), 30000);
    this.timer = setInterval(() => this.check(false), day);
    this.launchTimer.unref();
    this.timer.unref();
  }
  async latest() {
    const response = await this.request(catalog, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "AstraDesk-update-check",
      },
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw Error("Cannot reach GitHub Releases.");
    return findUpdate(
      await response.json(),
      this.current,
      this.platform,
      this.arch,
    );
  }
  async confirm(message, detail, action) {
    const result = await this.dialog.showMessageBox({
      type: "info",
      title: "AstraDesk updates",
      message,
      detail,
      buttons: action ? [action, "Later"] : ["OK"],
      defaultId: 0,
      cancelId: action ? 1 : 0,
    });
    return !!action && result.response === 0;
  }
  async check(manual = true) {
    if (this.checking) return;
    this.checking = true;
    if (manual) this.progress("Checking for updates…");
    try {
      const update = this.ready || (await this.latest());
      if (!update) {
        if (manual)
          await this.confirm(
            "AstraDesk is up to date",
            "You’re running " +
              this.current +
              ". No newer compatible download is available.",
          );
        return;
      }
      if (!manual) {
        if (
          !this.enabled ||
          this.notified === update.version ||
          !this.Notification.isSupported()
        )
          return;
        const notice = new this.Notification({
          title: "AstraDesk " + update.version + " is available",
          body: "Review the update or install it later from the tray.",
        });
        notice.on("click", () => this.check());
        notice.show();
        this.notified = update.version;
        return;
      }
      if (!this.ready) {
        const canInstall =
          this.app.isPackaged &&
          update.automatic &&
          (this.platform !== "linux" || !!process.env.APPIMAGE);
        const accept = await this.confirm(
          "AstraDesk " + update.version + " is available",
          "Current version " +
            this.current +
            ". " +
            (canInstall
              ? "Download the update now? You’ll choose when to restart."
              : "Open the release page to update this installation manually."),
          canInstall ? "Download update" : "View release",
        );
        if (!accept) return;
        if (!canInstall)
          return await this.shell.openExternal(
            github + "/tag/v" + update.version,
          );
        await this.download(update);
        this.ready = update;
      }
      if (this.busy())
        return await this.confirm(
          "Update downloaded",
          "Stop the current session, then choose Check for Updates again to restart.",
        );
      if (
        await this.confirm(
          "AstraDesk " + update.version + " is ready",
          "Restart to install the update. Your preferences will be preserved.",
          "Restart and install",
        )
      ) {
        if (this.busy())
          return await this.confirm(
            "A session is active",
            "Stop the session before restarting.",
          );
        this.beforeRestart();
        this.updater.quitAndInstall();
      }
    } catch {
      if (manual) await this.failure();
    } finally {
      this.checking = false;
      if (manual) this.progress("");
    }
  }
  async failure() {
    if (
      await this.confirm(
        "Couldn’t complete the update",
        "Check your connection or download a release from GitHub.",
        "View releases",
      )
    )
      await this.shell.openExternal(github);
  }
  async download(update) {
    if (!this.updater) {
      const engine = (this.updater = this.engine());
      engine.autoDownload = false;
      engine.autoInstallOnAppQuit = false;
      engine.allowDowngrade = false;
      engine.allowPrerelease = false;
      engine.disableDifferentialDownload = true;
      engine.on("download-progress", ({ percent }) =>
        this.progress("Downloading update · " + Math.round(percent) + "%"),
      );
      // Squirrel can still reject the signature after quitAndInstall is called.
      engine.on("error", () => {
        if (this.ready) {
          this.ready = null;
          this.failure().catch(() => {});
        }
      });
    }
    const engine = this.updater;
    engine.setFeedURL({
      provider: "generic",
      url: github + "/download/v" + update.version + "/",
      useMultipleRangeRequest: false,
    });
    const check = await engine.checkForUpdates();
    if (!check?.isUpdateAvailable) throw Error("Update unavailable");
    verifyManifest(check.updateInfo, update);
    this.progress("Downloading AstraDesk " + update.version + "…");
    await engine.downloadUpdate();
    this.progress("");
  }
}
module.exports = { findUpdate, verifyManifest, Updates };
