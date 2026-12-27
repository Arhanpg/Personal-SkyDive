/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/setup-preload.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("sky", {
  on: (fn) => {
    ipc.on("setup", (_, name, data) => fn(name, data));
  },
  send: (name, ...args) => {
    if (
      [
        "step",
        "close",
        "minimize",
        "coach",
        "guide",
        "height",
        "drag",
        "reveal",
        "later",
      ].includes(name)
    )
      ipc.send("setup:" + name, ...args);
  },
  invoke: (name, ...args) => {
    if (
      [
        "settings",
        "set",
        "connect",
        "account",
        "connector",
        "onDevice",
        "permissions",
        "inspectServer",
        "getKey",
        "startAtLogin",
        "setup",
      ].includes(name)
    )
      return ipc.invoke(name, ...args);
  },
});
