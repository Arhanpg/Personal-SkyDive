/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/island-preload.js
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("jiwaIsland", {
  onView: (fn) => ipcRenderer.on("island:view", (_, view) => fn(view)),
  onLevel: (fn) => ipcRenderer.on("island:level", (_, level) => fn(level)),
  onSizes: (fn) => ipcRenderer.on("island:sizes", (_, sizes) => fn(sizes)),
  mouse: (over) => ipcRenderer.send("island:mouse", over === true),
  close: () => ipcRenderer.send("island:close"),
  open: () => ipcRenderer.send("island:open"),
});
