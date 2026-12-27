/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/screen-capture.js
 * Role: Screen capture, visual perception, OCR or frame preprocessing.
 * Declarations: callables: bindScreenCapture
 * Imports/dependencies detected: koffi
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const ffi = require("koffi");

function bindScreenCapture(bridge) {
  const capture = bridge.func(
    "int opendive_capture_display(uint32_t, uint32_t, _Out_ void **, _Out_ size_t *, char *, size_t)",
  );
  const free = bridge.func("void opendive_free_screen_image(void *)");
  return (displayId, maxEdge) =>
    new Promise((resolve, reject) => {
      const bytes = [null];
      const length = [0];
      const message = Buffer.alloc(512);
      capture.async(
        displayId,
        maxEdge,
        bytes,
        length,
        message,
        message.length,
        (error, status) => {
          try {
            if (error) throw error;
            if (status !== 0 || !bytes[0] || !length[0])
              throw Error(
                message.toString("utf8").split("\0", 1)[0] ||
                  "Screen capture failed.",
              );
            // Electron disallows ArrayBuffers backed by native memory.
            // Decode into JS-owned bytes before releasing the C allocation.
            resolve(
              Buffer.from(ffi.decode(bytes[0], "uint8_t", Number(length[0]))),
            );
          } catch (failure) {
            reject(failure);
          } finally {
            if (bytes[0]) free(bytes[0]);
          }
        },
      );
    });
}

module.exports = { bindScreenCapture };
