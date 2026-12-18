// AstraDesk bar on Tauri: the same `window.sky` API that bar.js used under
// Electron, served by the Rust side (desk/src/main.rs) instead of
// Electron's preload. Loaded before bar.js. Calls the engine does not
// need resolve to null, so bar.js keeps working unchanged.
"use strict";
// privacyMode stays off: its lock says "local only", and Juno is not local.
var prefs = { onboarded: true, privacyMode: false };
(function () {
  const tauri = window.__TAURI__;
  const call = (cmd, args) => tauri.core.invoke(cmd, args);
  const ignored = new Set(["audio", "warm", "partial", "latency", "result"]);
  window.sky = {
    on(name, fn) {
      if (name === "ui")
        tauri.event.listen("ui", (e) => fn(e.payload.name, e.payload.data));
    },
    send(name, ...args) {
      if (ignored.has(name)) return;
      if (name === "command") call("command", { text: String(args[0] || "") });
      else if (name === "stop") call("stop");
      else if (name === "hide") call("hide");
      else if (name === "resize") call("resize", { height: Number(args[0]) || 0 });
    },
    invoke(name, ...args) {
      switch (name) {
        // The engine opens the microphone itself, so this returns null and
        // bar.js does not open one in the page. A second press while the
        // engine listens ends the listening.
        case "voice":
          return call("voice");
        case "settings":
          return call("get_settings");
        case "save":
          return call("save_settings", { settings: args[0] });
        case "selfCheck":
          return call("self_check");
        // Patch 20: the engine waits for this before a send, delete,
        // pay or post. Stop is the way to say no.
        case "safetyConfirm":
          return call("confirm_step", { yes: true });
        case "teachConfirm":
          return Promise.reject(
            new Error("The engine asks for confirmation itself."),
          );
        default:
          return Promise.resolve(null);
      }
    },
  };
})();
