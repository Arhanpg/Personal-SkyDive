/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/preload.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("dive", {
  on: (name, fn) => {
    if (["ui", "mark", "clear"].includes(name))
      ipc.on(name, (_, ...args) => fn(...args));
  },
  send: (name, ...args) => {
    if (
      [
        "resize",
        "stop",
        "hide",
        "quit",
        "result",
        "audio",
        "silenceReader",
        "command",
        "insertReply",
        "liveTask",
        "liveInterrupt",
        "revise",
        "continueTask",
        "warm",
      ].includes(name)
    )
      ipc.send(name, ...args);
  },
  invoke: (name, ...args) => {
    if (
      [
        "replyLink",
        "voice",
        "liveOffer",
        "save",
        "settings",
        "activity",
        "windows",
        "temporaryBrowser",
        "checkUpdates",
        "automaticUpdates",
        "startAtLogin",
        "uiLanguage",
        "windowsBar",
        "pointerMode",
        "showCursor",
        "driverSetting",
        "studio",
        "account",
        "routerModels",
        "gatewayModels",
        "localModels",
        "localSetup",
        "localGuide",
        "checkWhisper",
        "permissions",
        "testScreen",
        "getKey",
      ].includes(name)
    )
      return ipc.invoke(name, ...args);
  },
});
