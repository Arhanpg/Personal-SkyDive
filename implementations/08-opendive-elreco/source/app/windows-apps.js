/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/windows-apps.js
 * Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Built-in spoken aliases. The Cua application index provides launch targets.
const windowsApps = Object.freeze([
  "chrome",
  "edge",
  "word",
  "excel",
  "vscode",
  "whatsapp",
  "teams",
]);
module.exports = { windowsApps };
