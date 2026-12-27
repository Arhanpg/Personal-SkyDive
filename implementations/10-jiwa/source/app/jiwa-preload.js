/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/jiwa-preload.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  level: (fn) => ipcRenderer.on("jiwa:level", (_, level) => fn(level)),
  transcript: (fn) => ipcRenderer.on("jiwa:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("jiwa:action", op, data),
  watch: (fn) => ipcRenderer.on("jiwa:event", (_, data) => fn(data)),
});
