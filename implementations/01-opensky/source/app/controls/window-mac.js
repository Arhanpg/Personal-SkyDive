/**
 * macOS window-server geometry and topmost-window helpers.
 *
 * Uses CGWindowListCopyWindowInfo for public on-screen metadata (owner PID,
 * layer, frame and window number) and AppKit's windowNumberAtPoint selector for
 * exact topmost hit-testing. No title, icon, thumbnail or document content is
 * read. A candidate is useful only when windowNumber() can uniquely match its
 * PID and frame to the accessibility/Guard observation.
 */
 // Public window-server metadata only. No window titles, icons or thumbnails.
// A focused accessibility window without a unique match is unusable.
const { windowNumber } = require("../window-only");
let read;
/**
 * Create the cached CoreGraphics window-list reader.
 * It enumerates on-screen non-desktop windows, keeps only owner-selected
 * layer-zero windows, reads frame geometry and window number, and releases the
 * returned CFArray in finally. Attribute CFString keys are cached for reuse.
 */
function createReader() {
  const ffi = require("koffi");
  const lib = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const list = lib.func("void *CGWindowListCopyWindowInfo(uint32_t, uint32_t)");
  const count = lib.func("long CFArrayGetCount(void *)");
  const at = lib.func("void *CFArrayGetValueAtIndex(void *, long)");
  const get = lib.func("void *CFDictionaryGetValue(void *, void *)");
  const number = lib.func("bool CFNumberGetValue(void *, int, void *)");
  const rect = lib.func(
    "bool CGRectMakeWithDictionaryRepresentation(void *, void *)",
  );
  const text = lib.func(
    "void *CFStringCreateWithCString(void *, const char *, uint32_t)",
  );
  const release = lib.func("void CFRelease(void *)");
  const key = (name) => text(null, "kCGWindow" + name, 0x08000100);
  const owner = key("OwnerPID"),
    layer = key("Layer"),
    bounds = key("Bounds"),
    id = key("Number");
  const buffer = Buffer.alloc(32);
  // Read one CFNumber dictionary value into a signed 32-bit integer or null.
  function integer(info, k) {
    const value = get(info, k);
    return value && number(value, 3, buffer) ? buffer.readInt32LE(0) : null;
  }
  // From front to back, for the apps that `wanted` accepts.
  /**
   * Return matching windows in the order supplied by WindowServer (front to
   * back). Invalid geometry for a wanted candidate makes the full result
   * unknown instead of returning a partial stack.
   */
  return (wanted) => {
    const windows = list(1 | 16, 0); // Onscreen only, excluding desktop elements
    if (!windows) return null;
    try {
      const candidates = [];
      const length = count(windows);
      for (let i = 0; i < length; i++) {
        const info = at(windows, i);
        const pid = integer(info, owner);
        if (!wanted(pid) || integer(info, layer) !== 0) continue;
        const box = get(info, bounds);
        if (!box || !rect(box, buffer)) return null;
        const [x, y, width, height] = [0, 8, 16, 24].map((offset) =>
          buffer.readDoubleLE(offset),
        );
        candidates.push({
          pid,
          layer: 0,
          frame: { x, y, width, height },
          id: integer(info, id),
        });
      }
      return candidates;
    } finally {
      release(windows);
    }
  };
}
// Lazy singleton so native FFI bindings are created only on first use.
const find = (wanted) => (read ??= createReader())(wanted);
// Enumerate on-screen windows belonging to one process.
const windows = (pid) => find((owner) => owner === pid);
module.exports = (pid, frame) => {
  const found = windows(pid);
  return found && windowNumber(found, pid, frame);
};
// The windows of an app that are in view, front to back.
module.exports.windows = windows;
// The app with the window on top, other than this one.
/**
 * Identify the owner PID of the topmost layer-zero on-screen window that does
 * not belong to Opensky. Return null on native API failure or an empty stack.
 */
module.exports.topApp = (own) => {
  try {
    return find((owner) => owner !== own)?.[0]?.pid ?? null;
  } catch {
    return null;
  }
};
// The ordinary window that would get a click at a point. Null if there's none, or
// if it's a menu, the Dock or this app. macOS answers it, because windows that let
// clicks through can cover a whole screen. The Dock always has one.
let hit;
/**
 * Bind AppKit's windowNumberAtPoint:belowWindowWithWindowNumber: method.
 * Convert the top-left logical screen y coordinate to AppKit's bottom-up main
 * display coordinate system; window number zero asks for the topmost window.
 */
function createHit() {
  const ffi = require("koffi");
  ffi.load("/System/Library/Frameworks/AppKit.framework/AppKit");
  const objc = ffi.load("/usr/lib/libobjc.A.dylib");
  const graphics = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const pair = { x: "double", y: "double" };
  const point = ffi.struct(pair);
  const rect = ffi.struct({ ...pair, width: "double", height: "double" });
  const at = objc.func("objc_msgSend", "long", [
    "void *",
    "void *",
    point,
    "long",
  ]);
  const main = graphics.func("uint32_t CGMainDisplayID()");
  const bounds = graphics.func("CGDisplayBounds", rect, ["uint32_t"]);
  const type = objc.func("void *objc_getClass(const char *)")("NSWindow");
  const name = objc.func("void *sel_registerName(const char *)")(
    "windowNumberAtPoint:belowWindowWithWindowNumber:",
  );
  // AppKit counts up from the bottom of the main display.
  return ({ x, y }) => at(type, name, { x, y: bounds(main()).height - y }, 0);
}
/**
 * Return the matching non-Opensky owner/window record at the requested point.
 * AppKit supplies the topmost window number; the WindowServer list supplies its
 * owner PID/frame. Menus, Dock, own windows and mismatches yield null.
 */
module.exports.topAt = (point, own) => {
  try {
    const id = (hit ??= createHit())(point);
    return find((owner) => owner !== own)?.find((w) => w.id === id) ?? null;
  } catch {
    return null;
  }
};
