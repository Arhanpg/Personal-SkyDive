/**
 * Worker-thread bridge for macOS Accessibility (AX) operations.
 *
 * The parent process sends a method, target data and a SharedArrayBuffer abort
 * flag. This worker forwards the request to the native macOS adapter and posts
 * either its result or null. It keeps blocking AX work away from Electron's
 * main/UI thread; policy, target verification and request timeouts live in the
 * parent Access/Guard layers.
 */
 // AX calls can block on an unresponsive application. Keep them off the UI
// thread, and retain native references only for the current observation.
const { parentPort } = require("node:worker_threads");
const adapter = require("./mac");
/**
 * Handle one serialized parent request.
 * close disposes the native adapter and closes the port. Other methods read the
 * shared abort word before entering native code and pass a signal-like object
 * so the adapter can cooperatively stop between native operations.
 */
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
