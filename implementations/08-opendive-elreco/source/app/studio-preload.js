/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/studio-preload.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("studioPlatform", process.platform);
contextBridge.exposeInMainWorld("studio", (name, value) =>
  ipcRenderer.invoke("studio:request", name, value),
);
contextBridge.exposeInMainWorld("onStudioI18n", (fn) =>
  ipcRenderer.on("studio:i18n", (_, data) => fn(data)),
);
