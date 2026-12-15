const {
  app,
  BrowserWindow,
  globalShortcut,
  dialog,
  Notification,
  ipcMain,
  screen,
  desktopCapturer,
  session,
  systemPreferences,
  safeStorage,
  clipboard,
  ClipboardItem,
  nativeImage,
  shell,
  Menu,
  Tray,
} = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const { setTimeout: delay } = require("node:timers/promises");
const {
  languageCatalog,
  languageCode,
  languageInstructions,
  whisperLanguage,
} = require("./languages");
const { LocalCommands, folders, validate } = require("./commands");
const Live = require("./realtime");
const { Gemini } = require("./gemini");
const LocalVision = require("./local-vision");
const MiniCPM = require("./minicpm");
const { Vercel, CustomGateway, gatewayModels } = require("./vercel");
const { ready, discover, localSetup } = require("./local-services");
const { Subscription, Server } = require("./codex");
const { OpenRouter, catalog } = require("./openrouter");
const {
  availableKey,
  modelSettings,
  credentials,
  readKey,
  saveConfig,
  codexModels,
  liveModels,
  defaults,
} = require("./providers");
const { Updates } = require("./updates");
const { permissions, requestMicrophone } = require("./permissions");
const { Visibility } = require("./visibility");
const {
  pointerMode,
  movedDuringAction,
  watchMovement,
  alignWindowsPointer,
} = require("./input-guard");
const { desktopTarget } = require("./apps");
const {
  fallbackChain,
  withFallback,
  isLocalProvider,
  isCloudProvider,
} = require("./fallback");
const { privacyOn, blockedMessage, assertAllowed } = require("./privacy");
const {
  recordCall,
  loadHistory,
  totalCallsToday,
  capBlocked,
} = require("./history");
const {
  loadMacros,
  createMacro,
  deleteMacro,
  parseMacro,
} = require("./macros");
const { readLabel, reverifyPoint } = require("./pointing");
const { language, translate } = require("./i18n");
let locale = "en";
const tr = (text) => translate(locale, text);
let visibility;
const provider = () => config.provider || availableKey(config) || "chatgpt";
let auth;
async function account(login) {
  auth?.close("Sign-in cancelled.");
  const client = (auth = new Server());
  try {
    const list = async () =>
      codexModels((await client.request("model/list")).data);
    if (await client.account()) return await list();
    if (!login) return [];
    const { authUrl, loginId } = await client.request("account/login/start", {
      type: "chatgpt",
    });
    const url = new URL(authUrl);
    if (url.origin !== "https://auth.openai.com")
      throw Error("Unexpected sign-in location.");
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(Error("Sign-in timed out. Try again.")),
        180000,
      );
      client.onError = (message) => {
        clearTimeout(timer);
        reject(Error(message));
      };
      client.onEvent = ({ method, params }) => {
        if (method !== "account/login/completed" || params.loginId !== loginId)
          return;
        clearTimeout(timer);
        if (params.success) resolve(true);
        else reject(Error("Sign-in was cancelled."));
      };
      shell.openExternal(authUrl).catch((e) => {
        clearTimeout(timer);
        reject(e);
      });
    });
    return await list();
  } finally {
    client.close();
    if (auth === client) auth = null;
  }
}
ipcMain.handle("account", (_, login) => account(login));
const shortcuts = new LocalCommands();
const linux = process.platform === "linux";
const driver = linux ? require("./linux").linux() : require("./native");
// Keep overlay bounds and input transparency under XWayland. Hyprland handles
// actual input and capture, including native Wayland clients.
if (driver.hypr) app.commandLine.appendSwitch("ozone-platform", "x11");
const mac = process.platform === "darwin";
let bar,
  overlay,
  tray,
  live,
  liveProvider = null,
  voice = false,
  busy = false,
  epoch = 0,
  previous,
  escapeTime = 0,
  idleTimer,
  clearMarks;
let config = {},
  configPath,
  shortcut;
const ui = (name, data) =>
  !bar.isDestroyed() && bar.webContents.send("ui", name, data);
const status = (text) => ui("status", text);
const primary = () => screen.getPrimaryDisplay();
const apiKey = (id = provider()) => readKey(id, config, safeStorage);
const permissionState = () =>
  permissions(process.platform, systemPreferences, driver.hypr);
const updates = new Updates({
  app,
  dialog,
  shell,
  Notification,
  busy: () => busy || voice,
  beforeRestart: () => stop(),
  progress: (text) => {
    tray?.setToolTip(text || (voice ? listeningTip() : "Opensky"));
    ui("updateProgress", text);
  },
});
ipcMain.handle("checkUpdates", () => updates.check());
// Like update checks, pointer tolerance is available without a provider.
ipcMain.handle("pointerMode", (_, mode) => {
  if (mode !== pointerMode(mode)) throw Error("Unknown pointer tolerance.");
  const next = { ...config, pointerMode: mode };
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
});
ipcMain.handle("automaticUpdates", (_, enabled) => {
  const next = { ...config, automaticUpdates: enabled === true };
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
  updates.schedule(next.automaticUpdates);
});
ipcMain.handle("privacyMode", (_, enabled) => {
  const next = { ...config, privacyMode: enabled === true };
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
  if (next.privacyMode) stop();
  return settings();
});
ipcMain.handle("dailyCap", (_, cap) => {
  const value = Math.max(0, Math.min(10000, Math.floor(Number(cap) || 0)));
  const next = { ...config, dailyCap: value };
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
  return value;
});
const parseMacroText = (text) => shortcuts.match(text, config.language);
ipcMain.handle("macros", () => loadMacros(app.getPath("userData")));
ipcMain.handle("saveMacro", (_, name, lines) =>
  createMacro(app.getPath("userData"), name, lines, parseMacroText),
);
ipcMain.handle("deleteMacro", (_, name) =>
  deleteMacro(app.getPath("userData"), name),
);
ipcMain.handle("runMacro", async (_, name) => {
  const macro = loadMacros(app.getPath("userData")).find(
    (m) => m.name === name,
  );
  if (!macro) throw Error("Unknown macro");
  const parsed = parseMacro(macro.lines, parseMacroText);
  if (parsed.error) throw Error(parsed.error);
  const result = await act(parsed.steps, true);
  recordCall(app.getPath("userData"), "macro", "macro " + name);
  return result || "Done";
});
ipcMain.handle("history", () => {
  const data = loadHistory(app.getPath("userData"));
  return {
    entries: data.entries.slice(-50),
    callsToday: totalCallsToday(app.getPath("userData")),
    dailyCap: Number(config.dailyCap) || 0,
  };
});
function settings() {
  return {
    version: app.getVersion(),
    packaged: app.isPackaged,
    automaticUpdates: !!config.automaticUpdates,
    provider: provider(),
    locale,
    fallbackProvider: availableKey(config) || "gemini",
    defaults,
    models: modelSettings(config),
    liveModels,
    credentials: credentials(config),
    customBaseUrl: config.customBaseUrl || "",
    language: languageCode(config.language),
    languages: languageCatalog(),
    preferences: config.preferences || "",
    slow: !!config.slow,
    pointerMode: pointerMode(config.pointerMode),
    speed: config.speed || "",
    shortcut,
    autoListen: !!config.autoListen,
    localVoice: !!config.localVoice,
    privacyMode: !!config.privacyMode,
    dailyCap: Number(config.dailyCap) || 0,
    fallbackChain: fallbackChain(provider(), config, safeStorage),
    callsToday: totalCallsToday(app.getPath("userData")),
    onboarded: !!config.onboarded,
    platform: process.platform,
    hypr: !!driver.hypr,
    permissions: permissionState(),
  };
}
ipcMain.handle("gatewayModels", async (_, id) => {
  const [models, speech] = await Promise.all([
    id === "vercel" ? gatewayModels().catch(() => []) : [],
    ready("whisper").then(
      () => true,
      () => false,
    ),
  ]);
  return { models, speech };
});
let routerList;
ipcMain.handle("routerModels", async () => {
  routerList = await catalog();
  return routerList;
});
const openMicrophone = () =>
  shell.openExternal(
    "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone",
  );
ipcMain.handle("permissions", async (_, action) => {
  if (action === "input" && mac) {
    systemPreferences.isTrustedAccessibilityClient(true);
    if (!systemPreferences.isTrustedAccessibilityClient(false))
      shell.openExternal(
        "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility",
      );
  }
  if (action === "screen" && mac)
    shell.openExternal(
      "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture",
    );
  if (action === "mic" && mac)
    await requestMicrophone(systemPreferences, openMicrophone);
  if (action === "mic" && process.platform === "win32")
    shell.openExternal("ms-settings:privacy-microphone");
  if (action === "help" && linux)
    shell.openExternal(
      "https://github.com/saadkamal/opensky/blob/main/docs/linux.md",
    );
  return permissionState();
});
ipcMain.handle("testScreen", async () => {
  if (driver.hypr) {
    const output = await driver.monitor();
    if (!(await driver.screenshot(output.name)).length)
      throw Error("No screen image from grim.");
    return true;
  }
  return false;
});
function position(height) {
  const a = primary().workArea;
  bar.setBounds({
    x: Math.round(a.x + (a.width - 480) / 2),
    y: a.y + 12,
    width: 480,
    height,
  });
}
function show() {
  if (visibility) visibility.parked = false;
  if (!bar.isFocused()) previous = driver.active?.();
  bar.show();
  bar.focus();
  ui("focus");
}
async function release() {
  if (!bar.isFocused()) return;
  if (driver.hypr) {
    await driver.release();
    return;
  }
  if (linux) {
    bar.hide();
    bar.showInactive();
    return;
  }
  bar.blur();
  if (previous) driver.focus?.(previous);
}
function watchEscape() {
  if (!globalShortcut.isRegistered("Escape"))
    globalShortcut.register("Escape", () => {
      const now = Date.now();
      if (now - escapeTime < 1000) {
        stop();
        bar.hide();
      } else {
        stop();
        watchEscape();
        setTimeout(() => {
          if (!busy && !voice) globalShortcut.unregister("Escape");
        }, 1050);
        status("Paused · Esc again to close");
      }
      escapeTime = now;
    });
}
function cancel() {
  disarm();
  epoch++;
  ui("cancel");
  if (!overlay.isDestroyed()) {
    overlay.hide();
    overlay.webContents.send("clear");
  }
}
function stop(message = "") {
  shortcuts.reset();
  clearTimeout(idleTimer);
  cancel();
  live?.close();
  live = null;
  liveProvider = null;
  voice = busy = false;
  visibility?.restore();
  tray?.setToolTip("Opensky");
  globalShortcut.unregister("Escape");
  ui("reset");
  status(message);
}
function listeningTip() {
  return liveModels[provider()] || provider() === "minicpm"
    ? tr("Opensky · Sharing screen and microphone")
    : tr("Opensky · Listening");
}
function finish(message) {
  visibility?.restore();
  tray?.setToolTip(voice ? listeningTip() : "Opensky");
  disarm();
  busy = false;
  status(message);
  ui("busy", false);
  if (!voice) {
    globalShortcut.unregister("Escape");
    ui("release");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      live?.close();
      live = null;
    }, 90000);
  }
}
// Only monitor physical input while a model is deciding what to do.
const cursor = () =>
  driver.hypr ? driver.cursor() : screen.getCursorScreenPoint();
let monitor;
function disarm() {
  clearInterval(monitor);
  monitor = null;
}
function arm() {
  disarm();
  const moved = watchMovement(config.pointerMode);
  let reading = false;
  const id = (monitor = setInterval(
    async () => {
      if (reading) return;
      reading = true;
      let current;
      try {
        current = await cursor();
      } catch (e) {
        if (id === monitor) stop(e.message);
        return;
      } finally {
        reading = false;
      }
      if (id !== monitor) return;
      if (bar.isDestroyed()) return disarm();
      if (moved(current) || (await driver.typing()) || bar.isFocused()) {
        live?.interrupt();
        finish("Paused · You took control");
      }
    },
    driver.hypr ? 140 : 45,
  ));
}
let requestId = 0;
const requests = new Map();
ipcMain.on("result", (_, id, value, error) => requests.get(id)?.(value, error));
async function media(kind, arg) {
  // "active" asks the bar whether a screen capture is already running.
  // Never start a capture just to answer it.
  if (kind === "active" && driver.hypr) return true;
  if (driver.hypr && kind !== "record" && kind !== "active") {
    const output = await driver.monitor();
    let img = nativeImage.createFromBuffer(
      await driver.screenshot(output.name),
    );
    if (img.isEmpty()) throw Error("No screen image from grim.");
    const { width, height } = img.getSize();
    if (kind === "crop") {
      const x = Math.floor((width * arg.x) / 1000),
        y = Math.floor((height * arg.y) / 1000);
      return img
        .crop({
          x,
          y,
          width: Math.max(1, Math.floor((width * arg.w) / 1000)),
          height: Math.max(1, Math.floor((height * arg.h) / 1000)),
        })
        .toDataURL();
    }
    if (Math.max(width, height) > 1440)
      img = img.resize(width >= height ? { width: 1440 } : { height: 1440 });
    return "data:image/jpeg;base64," + img.toJPEG(78).toString("base64");
  }
  return new Promise((resolve, reject) => {
    const id = ++requestId;
    const timer = setTimeout(
      () => requests.get(id)?.(null, "Screen capture timed out."),
      25000,
    );
    requests.set(id, (value, error) => {
      clearTimeout(timer);
      requests.delete(id);
      if (error) reject(Error(error));
      else resolve(value);
    });
    ui("media", { id, kind, arg });
  });
}
function mark(s) {
  if (!overlay.isVisible()) overlay.setBounds(primary().bounds);
  overlay.showInactive();
  overlay.webContents.send("mark", s);
  clearTimeout(clearMarks);
  clearMarks = setTimeout(() => {
    overlay.hide();
    overlay.webContents.send("clear");
  }, 7000);
}
async function openProgram(name) {
  if (folders.includes(name)) {
    const error = await shell.openPath(app.getPath(name));
    if (error) throw Error("Could not open the " + name + " folder.");
    return;
  }
  if (linux) return driver.launch(name);
  // Never index into an unknown programs entry: a missing target used to
  // throw TypeError. Unknown apps fail with a plain message instead.
  const target = desktopTarget(name, process.platform);
  if (!target) throw Error("Unsupported app");
  if (mac) await promisify(execFile)("/usr/bin/open", ["-a", target]);
  else if (target.endsWith(".exe"))
    await new Promise((resolve, reject) => {
      const child = require("node:child_process").spawn(target, [], {
        detached: true,
        stdio: "ignore",
      });
      child.once("error", reject);
      child.once("spawn", () => {
        child.unref();
        resolve();
      });
    });
  else await shell.openExternal(target);
}
// Re-verify a labelled point on a fresh frame before clicking it. Returns
// the confirmed point, null when the label is gone or has jumped, or
// undefined when no fresh frame is available (no capture running): the
// caller then keeps the original point rather than popping a capture
// picker mid-action.
async function reverify(label) {
  let active = false;
  try {
    active = await media("active");
  } catch {}
  if (!active) return undefined;
  let frame;
  try {
    frame = await media("frame");
  } catch {
    return undefined;
  }
  if (!frame) return undefined;
  return reverifyPoint(readLabel, frame, label.text, {
    x: label.x,
    y: label.y,
  });
}
async function act(steps, localOnly = false) {
  disarm();
  if (!localOnly) shortcuts.reset();
  const token = epoch;
  const bounds = driver.hypr ? await driver.monitor() : primary().bounds;
  const mode = pointerMode(config.pointerMode);
  let last = await cursor(),
    result = "",
    lastLabel = null;
  if (localOnly) {
    // A bare local "click" means click here, where the cursor already is.
    // Resolve it to explicit coordinates before validation, so validate()
    // can reject a coordinate-less click from any other path.
    for (const s of steps) {
      if (s?.action?.includes("click") && s.x == null && s.y == null) {
        s.x = Math.max(
          0,
          Math.min(
            1000,
            Math.round(((last.x - bounds.x) / bounds.width) * 1000),
          ),
        );
        s.y = Math.max(
          0,
          Math.min(
            1000,
            Math.round(((last.y - bounds.y) / bounds.height) * 1000),
          ),
        );
      }
    }
  }
  const check = async () => {
    const current = await cursor();
    if (token !== epoch) throw Error("Cancelled");
    if (
      movedDuringAction(mode, last, current) ||
      bar.isFocused() ||
      (await driver.typing())
    )
      throw Error("Paused · You took control");
    return current;
  };
  for (const s of validate(steps)) {
    const a = s.action;
    if (token !== epoch) throw Error("Cancelled");
    const pointerInput = a.includes("click") || a === "scroll";
    let observed;
    if (!["label", "line", "box", "open", "record"].includes(a))
      observed = await check();
    status(a.replaceAll("_", " ") + "…");
    if (["label", "box", "line"].includes(a)) {
      if (a === "label") lastLabel = { text: s.text, x: s.x, y: s.y };
      mark(s);
      continue;
    }
    if (a === "copy_region") {
      const data = await media("crop", s);
      await check();
      const prefix = "data:image/png;base64,";
      if (!data.startsWith(prefix)) throw Error("Expected a PNG screenshot");
      const image = new Blob(
        [Buffer.from(data.slice(prefix.length), "base64")],
        {
          type: "image/png",
        },
      );
      await clipboard.write([new ClipboardItem({ "image/png": image })]);
      result = localOnly ? tr("Screenshot copied") : "Screenshot copied";
      continue;
    }
    if (a === "record") {
      const data = await media("record", s.seconds);
      if (token !== epoch) return;
      // Timestamp alone collided when two recordings landed in the same
      // millisecond. Timestamp + random suffix makes the name unique.
      const file = path.join(
        app.getPath("videos"),
        "Opensky-" +
          Date.now() +
          "-" +
          crypto.randomBytes(4).toString("hex") +
          ".webm",
      );
      await fs.promises.writeFile(file, Buffer.from(data));
      result = "Saved " + file;
      continue;
    }
    if (a === "open") {
      await openProgram(s.text);
      if (!localOnly) await delay(220);
      continue;
    }
    if (a === "wait") {
      await delay(400);
      continue;
    }
    if (mac && !systemPreferences.isTrustedAccessibilityClient(false))
      throw Error("Allow Accessibility in Settings to control apps.");
    if (a.includes("click") && lastLabel) {
      // A label step in this batch named the target: confirm it is still
      // there on a fresh frame before clicking. A moved label snaps the
      // click to its new spot; a missing one stops the click entirely.
      const verified = await reverify(lastLabel);
      if (verified === null)
        throw Error(
          '"' +
            lastLabel.text +
            '" is no longer where it was. Stopped before clicking.',
        );
      if (verified) {
        s.x = verified.x;
        s.y = verified.y;
      }
      lastLabel = null;
    }
    if (s.x != null && (a === "move" || pointerInput)) {
      const p = {
        x:
          bounds.x +
          Math.min(bounds.width - 1, Math.round((s.x * bounds.width) / 1000)),
        y:
          bounds.y +
          Math.min(bounds.height - 1, Math.round((s.y * bounds.height) / 1000)),
      };
      const start = last;
      const frames = config.slow ? 16 : 1;
      for (let i = 1; i <= frames; i++) {
        await check();
        last = {
          x: Math.round(start.x + ((p.x - start.x) * i) / frames),
          y: Math.round(start.y + ((p.y - start.y) * i) / frames),
        };
        await driver.move(
          mac || driver.hypr ? last : screen.dipToScreenPoint(last),
        );
        if (frames > 1) await delay(12);
      }
      if (a.includes("click")) await delay(15);
      if (
        a.includes("click") ||
        (a === "scroll" && process.platform === "win32")
      )
        observed = await check();
    }
    if (pointerInput) {
      if (visibility.park(last)) {
        await delay(35);
        observed = await check();
      }
      if (process.platform === "win32")
        alignWindowsPointer(last, observed, screen, driver.move, mode);
    }
    if (a.includes("click")) {
      await driver.click(
        last,
        a === "right_click" ? "right" : "left",
        a === "double_click" ? 2 : 1,
      );
    }
    if (a === "scroll") await driver.scroll(s.dy);
    if (a === "press") {
      // Otherwise our global stop shortcut intercepts Escape before it
      // reaches the active app (e.g. leaving a text box in Excalidraw).
      const sendEscape =
        s.text.trim().toLowerCase() === "escape" &&
        globalShortcut.isRegistered("Escape");
      if (sendEscape) globalShortcut.unregister("Escape");
      try {
        await driver.press(s.text);
      } finally {
        if (sendEscape && token === epoch && (busy || voice)) watchEscape();
      }
    }
    if (a === "type") {
      for (const chunk of linux ? [s.text] : s.text.match(/.{1,60}/gsu)) {
        await check();
        await driver.type(chunk);
        await delay(12);
      }
    }
    if (!localOnly) await delay(config.slow ? 250 : 55);
  }
  return result;
}
function configured() {
  return Boolean(config.provider || availableKey(config));
}
// Ask the primary provider, falling back to the next configured provider
// when one fails. The bar shows each switch. In privacy mode only local
// providers are tried; when the daily cap is hit, cloud calls stop here.
async function askWithFallback(input) {
  const chain = fallbackChain(provider(), config, safeStorage);
  const usable = privacyOn(config)
    ? chain.filter((id) => isLocalProvider(id))
    : chain;
  if (!usable.length) throw Error(blockedMessage(provider()));
  if (usable.some((id) => isCloudProvider(id))) {
    const blocked = capBlocked(app.getPath("userData"), config.dailyCap);
    if (blocked) throw Error(blocked);
  }
  let lastError;
  for (const [i, id] of usable.entries()) {
    try {
      if (i > 0) status("Trying " + id + "…");
      live?.close();
      live = null;
      liveProvider = null;
      const client = connect(id);
      await client.ask(input);
      recordCall(app.getPath("userData"), id, input);
      return;
    } catch (e) {
      lastError = e;
      live?.close();
      live = null;
      liveProvider = null;
      if (i < usable.length - 1)
        status(id + " failed, trying " + usable[i + 1] + "…");
    }
  }
  throw lastError;
}
function connect(id = provider()) {
  assertAllowed(config, id);
  if (!configured())
    throw Error(
      "Choose a connection in Settings and save before sharing your screen.",
    );
  clearTimeout(idleTimer);
  if (live && liveProvider === id) return live;
  const mode = id;
  const key = apiKey(id);
  if (mode === "vercel" && !key)
    throw Error("Add your Vercel AI Gateway API key in Settings.");
  if (mode === "openrouter" && !key)
    throw Error("Add your OpenRouter API key in Settings.");
  if (mode === "api" && !key)
    throw Error(
      "Add an OpenAI API key in Settings for voice and screen requests.",
    );
  const Client = {
    chatgpt: Subscription,
    api: Live,
    gemini: Gemini,
    routerlive: Gemini,
    ollama: LocalVision,
    studio: LocalVision,
    minicpm: MiniCPM,
    openrouter: OpenRouter,
    vercel: Vercel,
    custom: CustomGateway,
  }[mode];
  let settled;
  function prepare() {
    if (visibility.park()) {
      tray.setToolTip(voice ? listeningTip() : tr("Opensky · Working"));
      settled = delay(55);
    }
  }
  liveProvider = mode;
  return (live = new Client(key, {
    prepare,
    provider: mode,
    model: modelSettings(config)[mode],
    ...(mode === "custom" ? { baseUrl: config.customBaseUrl } : {}),
    speed: config.speed,
    selected: (model) => ui("model", model),
    audioEnabled: !!config.routerAudio,
    localVoice: mode === "chatgpt" && !!config.localVoice,
    language: languageCode(config.language),
    preferences: [languageInstructions(config.language), config.preferences]
      .filter(Boolean)
      .join("\n"),
    cancel,
    shortcuts,
    act,
    done: finish,
    preview: () => visibility?.restore(),
    error: (message) => {
      stop(message);
      if (
        mode === "chatgpt" &&
        /Sign in with ChatGPT|available ChatGPT vision model|Codex CLI/.test(
          message,
        )
      )
        ui("reconnect");
    },
    status: (text) => {
      busy = true;
      ui("busy", true);
      watchEscape();
      status(text);
    },
    frame: async (background = false) => {
      const token = epoch;
      // Keep the sharing indicator and Stop button visible between commands.
      if (background !== true) prepare();
      await settled;
      if (token !== epoch) return "";
      return media("frame");
    },
    arm,
  }));
}
ipcMain.handle("settings", settings);
ipcMain.handle("localModels", (_, id) => discover(id));
ipcMain.handle("localSetup", () => localSetup());
ipcMain.handle("localGuide", () =>
  shell.openExternal(
    "https://github.com/saadkamal/opensky/blob/main/docs/local.md",
  ),
);
ipcMain.handle("getKey", (_, id) => {
  if (id === "vercel")
    return shell.openExternal(
      "https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys&title=AI+Gateway+API+Keys",
    );
  if (id === "gemini")
    return shell.openExternal("https://aistudio.google.com/apikey");
  if (id === "routerlive" || id === "openrouter")
    return shell.openExternal("https://openrouter.ai/settings/keys");
  if (id === "api")
    return shell.openExternal("https://platform.openai.com/api-keys");
});
ipcMain.handle("save", (_, prefs) => {
  const next = saveConfig(config, prefs, safeStorage);
  if (prefs.provider === "openrouter") {
    const entry = routerList?.find((m) => m.id === prefs.model);
    next.routerAudio = entry?.audio ?? prefs.model === defaults.openrouter;
    if (!next.routerAudio) next.autoListen = false;
  }
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
  stop();
  return settings();
});
ipcMain.on("resize", (_, h) => {
  if (bar.isDestroyed()) return;
  const height = Math.max(82, Math.min(670, Math.ceil(h)));
  const bounds = bar.getBounds();
  const area = screen.getDisplayMatching(bounds).workArea;
  const y = Math.max(area.y, Math.min(bounds.y, area.y + area.height - height));
  if (bounds.height !== height || bounds.y !== y)
    bar.setBounds({ ...bounds, y, width: 480, height });
});
ipcMain.on("stop", () => stop());
ipcMain.on("hide", () => {
  stop();
  bar.hide();
});
ipcMain.on("audio", (_, bytes) => {
  if (voice) live?.audio(bytes);
});
ipcMain.handle("voice", async (_, automatic = false) => {
  const requested = epoch;
  if (
    (["studio", "ollama", "vercel", "custom"].includes(provider()) ||
      (provider() === "chatgpt" && config.localVoice)) &&
    !whisperLanguage(config.language)
  )
    throw Error(
      "Whisper cannot transcribe this language. Use text or change your connection or language.",
    );
  if (provider() === "api" && !apiKey())
    throw Error("Add an OpenAI API key in Settings first.");
  if (mac)
    await requestMicrophone(
      systemPreferences,
      automatic ? null : openMicrophone,
    );
  if (requested !== epoch) return;
  let client;
  try {
    client = connect();
  } catch (e) {
    if (provider() === "chatgpt") ui("reconnect");
    throw e;
  }
  if (requested !== epoch) return;
  if (client.voiceReady) {
    watchEscape();
    ui("busy", true);
    status(
      provider() === "chatgpt" && !config.localVoice
        ? tr("Connecting to ChatGPT…")
        : liveModels[provider()]
          ? tr("Connecting to Gemini Live…")
          : provider() === "openrouter"
            ? tr("Preparing OpenRouter…")
            : provider() === "minicpm"
              ? tr("Loading MiniCPM Live…")
              : tr("Checking local Whisper…"),
    );
    await client.voiceReady();
  }
  if (requested !== epoch) return;
  await release();
  if (requested !== epoch) return;
  voice = true;
  ui("busy", false);
  tray.setToolTip(listeningTip());
  watchEscape();
  status(tr("Listening…"));
  return { capture: !driver.hypr, rate: client.rate || 24000 };
});
// Prepare the local CLI during typing. No microphone, frames or prompt are sent.
ipcMain.on("warm", () => {
  if (!configured() || provider() !== "chatgpt" || live || busy || voice)
    return;
  try {
    const candidate = connect();
    const report = candidate.error;
    candidate.error = (message) => {
      if (busy || voice) report(message);
      else if (live === candidate) {
        live = null;
        if (
          /Sign in with ChatGPT|available ChatGPT vision model|Codex CLI/.test(
            message,
          )
        )
          ui("reconnect");
      }
    };
    idleTimer = setTimeout(() => {
      if (live === candidate) {
        candidate.close();
        live = null;
      }
    }, 90000);
  } catch (e) {
    if (/Codex CLI/.test(e.message)) ui("reconnect");
  }
});
ipcMain.on("command", async (_, input) => {
  if (!input.trim()) return;
  const step = shortcuts.match(input, config.language);
  if (!step && !configured()) {
    ui("setup", input);
    return;
  }
  if (live) live.interrupt();
  else cancel();
  watchEscape();
  clearTimeout(idleTimer);
  const token = epoch;
  busy = true;
  ui("busy", true);
  try {
    await release();
    if (token !== epoch) return;

    if (step) {
      if (!["label", "open", "record", "copy_region"].includes(step.action))
        await delay(35);
      if (token !== epoch) return;
      const result = await act([step], true);
      if (token === epoch) {
        shortcuts.completed(step);
        recordCall(
          app.getPath("userData"),
          "local",
          step.action + (step.text ? " " + step.text : ""),
        );
        finish(result || tr("Done"));
      }
    } else {
      await askWithFallback(input);
    }
  } catch (e) {
    if (token === epoch) stop(e.message);
  }
});
function windowFor(file, options) {
  const win = new BrowserWindow({
    frame: false,
    transparent: true,
    resizable: false,
    hasShadow: false,
    show: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      sandbox: true,
      contextIsolation: true,
      backgroundThrottling: false,
    },
    ...options,
  });
  win.setAlwaysOnTop(true, "floating");
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (e) => e.preventDefault());
  win.loadFile(path.join(__dirname, file + ".html"));
  return win;
}
if (!app.requestSingleInstanceLock() || process.argv.includes("--stop"))
  app.quit();
else
  app.whenReady().then(() => {
    locale = language(app.getPreferredSystemLanguages()[0] || app.getLocale());
    configPath = path.join(app.getPath("userData"), "preferences.json");
    if (fs.existsSync(configPath)) {
      try {
        const saved = JSON.parse(fs.readFileSync(configPath, "utf8"));
        if (saved && typeof saved === "object") config = saved;
      } catch {
        console.warn("Could not read preferences. Using defaults.");
      }
    }
    session.defaultSession.setDisplayMediaRequestHandler(
      async (req, callback) => {
        if (req.frame !== bar.webContents.mainFrame) return callback({});
        try {
          const sources = await desktopCapturer.getSources({
            types: ["screen"],
            thumbnailSize: { width: 0, height: 0 },
          });
          const video =
            sources.find((s) => s.display_id === String(primary().id)) ||
            (sources.length === 1 ? sources[0] : null);
          callback(video ? { video } : {});
        } catch {
          callback({});
        }
      },
    );
    overlay = windowFor("overlay", { focusable: false, ...primary().bounds });
    overlay.setIgnoreMouseEvents(true);
    bar = windowFor("bar", {
      width: 480,
      height: 94,
      ...(mac ? { type: "panel" } : {}),
    });
    visibility = new Visibility(bar);
    position(94);
    if (process.platform === "win32")
      setInterval(() => {
        if (!bar.isFocused()) previous = driver.active();
      }, 200).unref();
    const toggle = () => {
      if (bar.isFocused()) {
        stop();
        bar.hide();
      } else show();
    };
    shortcut = globalShortcut.register("Control+Space", toggle)
      ? "Ctrl + Space"
      : globalShortcut.register("Alt+Space", toggle)
        ? "Alt + Space"
        : tr("Tray only");
    tray = new Tray(
      nativeImage
        .createFromPath(path.join(__dirname, "../assets/tray.png"))
        .resize({ width: 18, height: 18 }),
    );
    tray.setToolTip("Opensky");
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: tr("Show Opensky"), click: show },
        { label: tr("Stop"), click: () => stop() },
        { label: tr("Check for Updates…"), click: () => updates.check() },
        { type: "separator" },
        { label: tr("Quit Opensky"), click: () => app.quit() },
      ]),
    );
    tray.on("click", show);
    updates.schedule(config.automaticUpdates);
    app.on("activate", show);
    app.on("second-instance", (_, argv) => {
      if (argv.includes("--stop")) {
        stop();
        bar.hide();
      } else show();
    });
    screen.on("display-metrics-changed", () =>
      position(bar.getBounds().height),
    );
    bar.once("ready-to-show", show);
    bar.on("closed", () => {
      disarm();
      clearTimeout(clearMarks);
      live?.close();
      auth?.close();
      app.quit();
    });
  });
app.on("will-quit", () => {
  live?.close();
  auth?.close();
  globalShortcut.unregisterAll();
});
