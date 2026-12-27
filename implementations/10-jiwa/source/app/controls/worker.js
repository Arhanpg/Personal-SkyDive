/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/controls/worker.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:worker_threads, ./mac
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// AX calls can block on an unresponsive application. Keep them off the UI
// thread, and retain native references only for the current observation.
const { parentPort } = require("node:worker_threads");
const adapter = require("./mac");
parentPort.on("message", async ({ method, target, aborted }) => {
  if (method === "close") {
    adapter.dispose?.();
    parentPort.close();
    return;
  }
  try {
    const signal = {
      get aborted() {
        return Atomics.load(aborted, 0) !== 0;
      },
    };
    const result =
      !signal.aborted && (await adapter[method]({ ...target, signal }));
    parentPort.postMessage(result);
  } catch {
    parentPort.postMessage(null);
  }
});
