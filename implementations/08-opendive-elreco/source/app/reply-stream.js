/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/reply-stream.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: replyStream, flush, preview, cancel, status
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Providers supply the accumulated text. Paint the first fragment immediately,
// retain only the latest preview in each interval and never delay a final result.
function replyStream(send) {
  let timer, pending;
  function flush() {
    timer = undefined;
    if (pending === undefined) return;
    const text = pending;
    pending = undefined;
    preview(text);
  }
  function preview(text) {
    if (timer !== undefined) {
      pending = text;
      return;
    }
    timer = setTimeout(flush, 40);
    send("previewReply", text);
  }
  function cancel() {
    clearTimeout(timer);
    timer = pending = undefined;
  }
  function status(text) {
    cancel();
    send("status", text);
  }
  return { preview, status, cancel };
}
module.exports = replyStream;
