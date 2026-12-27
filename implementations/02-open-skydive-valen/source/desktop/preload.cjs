/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/preload.cjs
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('sky', {
  call: (op, value) => ipcRenderer.invoke('control', op, value),
  audio: (samples, testId) => ipcRenderer.send('pcm', samples, testId),
  reply: (id, data) => ipcRenderer.send('reply', id, data),
  listen: (callback) => ipcRenderer.on('event', (_, op, data) => callback(op, data)),
})
