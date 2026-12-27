/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/single-instance.mjs
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: claimSingleInstance, revealWindow
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// The window can be hidden by the global shortcut or by leaving practice. Keep
// one process and let a second launch bring the existing window back.
export function claimSingleInstance(app, reveal) {
  if (app.requestSingleInstanceLock() === false) return false
  app.on('second-instance', () => reveal?.())
  return true
}

export function revealWindow(win) {
  if (!win || win.isDestroyed?.()) return false
  if (win.isMinimized?.()) win.restore?.()
  if (!win.isVisible?.()) win.show?.()
  win.focus?.()
  return true
}
