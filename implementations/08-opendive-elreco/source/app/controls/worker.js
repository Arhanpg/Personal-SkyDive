/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/controls/worker.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: ./mac, koffi
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Dedicated macOS process. AX calls may reach OpenDive's own accessibility
// provider or block on another app. A failure must not terminate the UI.
const { createAdapter } = require("./mac");
const lib = require("koffi").load(
  "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
);
const adapter = createAdapter(lib, process.ppid);
process.on("message", ({ method, target }) => {
  try {
    const result = adapter[method](target);
    if (process.connected) process.send({ result: result ?? null }, () => {});
  } catch {
    if (process.connected) process.send({ result: null }, () => {});
  }
});
process.once("disconnect", () => {
  adapter.dispose?.();
  process.exit(0);
});
