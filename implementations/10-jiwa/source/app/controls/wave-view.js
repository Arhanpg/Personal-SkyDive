/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/controls/wave-view.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Draws the microphone level on the question. It has no access to the answer.
const view = new Wave(document.getElementById("wave"));
document.addEventListener("level", (event) => {
  view.start();
  view.set(event.detail);
});
