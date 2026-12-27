/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/overlay.cjs
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('overlay', {
  listen: (callback) => ipcRenderer.on('mark', (_, action) => callback(action)),
})
