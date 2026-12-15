const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("sky", {
  on: (name, fn) => {
    if (["ui", "mark", "clear"].includes(name))
      ipc.on(name, (_, ...args) => fn(...args));
  },
  send: (name, ...args) => {
    if (
      ["resize", "stop", "hide", "result", "audio", "command", "warm"].includes(
        name,
      )
    )
      ipc.send(name, ...args);
  },
  invoke: (name, ...args) => {
    if (
      [
        "voice",
        "save",
        "settings",
        "checkUpdates",
        "automaticUpdates",
        "pointerMode",
        "account",
        "routerModels",
        "gatewayModels",
        "localModels",
        "localSetup",
        "localGuide",
        "permissions",
        "testScreen",
        "getKey",
        "privacyMode",
        "dailyCap",
        "macros",
        "saveMacro",
        "deleteMacro",
        "runMacro",
        "history",
      ].includes(name)
    )
      return ipc.invoke(name, ...args);
  },
});
