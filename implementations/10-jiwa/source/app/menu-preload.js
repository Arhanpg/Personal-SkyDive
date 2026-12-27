/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/menu-preload.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("menuBridge", {
  items: (fn) => {
    ipc.on("menu:items", (_, data) => fn(data));
  },
  size: (height) => ipc.send("menu:size", height),
  choose: (id) => ipc.send("menu:choose", id),
});
