/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/menu-preload.js
 * Role: Narrow Electron preload bridge for tray/menu rendering, sizing and fixed menu-choice dispatch.
 * Declarations: contextBridge exposure: menuBridge.items, size and choose.
 * Imports/dependencies: electron contextBridge and ipcRenderer.
 * Trust boundary: Only three named menu IPC channels are exposed; callback payload is supplied by main and renderer selections return only the chosen item identifier.
 * Provenance: Exact archive payload SHA-256 510bd3ee6c0794f9acf569117814cafce467c13a9b25181ee9c0fce6bc359e9a; Git blob body matches the ZIP payload; upstream saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e.
 * Review: FILE_LEVEL_AUDIT_BATCH_73.md
 */
const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("menuBridge", {
  items: (fn) => {
    ipc.on("menu:items", (_, data) => fn(data));
  },
  size: (height) => ipc.send("menu:size", height),
  choose: (id) => ipc.send("menu:choose", id),
});
