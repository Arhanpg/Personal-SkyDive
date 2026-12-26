/**
 * Foreground application and keyboard-window identity helpers.
 *
 * This module reports local OS identity only; it does not expose window titles
 * or document text. The information lets the Guard check that typing/key input
 * still targets the application/window observed before approval.
 */
 // Names the app that will receive a key or click. Opensky uses this to tell a
// search field from a terminal or a chat. It stays on this computer.
const { setTimeout: wait } = require("node:timers/promises");
let read;
/**
 * Create a macOS NSWorkspace reader through koffi/Objective-C.
 * Returns bundle ID, localized app name, on-disk app filename and process ID
 * for NSWorkspace.frontmostApplication(), or null when no bundle ID is available.
 */
function mac() {
  const ffi = require("koffi");
  ffi.load("/System/Library/Frameworks/AppKit.framework/AppKit");
  const lib = ffi.load("/usr/lib/libobjc.A.dylib");
  const find = lib.func("void *objc_getClass(const char *)");
  const name = lib.func("void *sel_registerName(const char *)");
  const send = lib.func("objc_msgSend", "void *", ["void *", "void *"]);
  const text = lib.func("objc_msgSend", "const char *", ["void *", "void *"]);
  const number = lib.func("objc_msgSend", "int", ["void *", "void *"]);
  const pid = name("processIdentifier");
  const bundle = name("bundleURL");
  const workspace = send(find("NSWorkspace"), name("sharedWorkspace"));
  const string = (object, key) => {
    const value = object && send(object, name(key));
    return (value && text(value, name("UTF8String"))) || "";
  };
  return () => {
    const app = send(workspace, name("frontmostApplication"));
    const id = string(app, "bundleIdentifier");
    return id
      ? {
          id,
          name: string(app, "localizedName"),
          // The name on disk, which is the same in every language.
          file: string(send(app, bundle), "lastPathComponent"),
          pid: number(app, pid),
        }
      : null;
  };
}
/**
 * Create a Windows foreground-process reader through user32/kernel32.
 * Reads the foreground HWND, resolves its PID, opens it with query-limited
 * access (0x1000), obtains the executable path and closes the process handle
 * in finally. The returned identity is the executable basename/PID, not a
 * window title or document name.
 */
function windows() {
  const ffi = require("koffi");
  const user = ffi.load("user32.dll");
  const kernel = ffi.load("kernel32.dll");
  const active = user.func("void *GetForegroundWindow()");
  const owner = user.func(
    "uint32_t GetWindowThreadProcessId(void *, _Out_ uint32_t *)",
  );
  const open = kernel.func("void *OpenProcess(uint32_t, int, uint32_t)");
  const close = kernel.func("int CloseHandle(void *)");
  const image = kernel.func(
    "int QueryFullProcessImageNameW(void *, uint32_t, void *, _Inout_ uint32_t *)",
  );
  return () => {
    const pid = [0];
    const window = active();
    if (!window || !owner(window, pid) || !pid[0]) return null;
    const process = open(0x1000, 0, pid[0]);
    if (!process) return null;
    try {
      const path = Buffer.alloc(2048);
      const size = [1024];
      if (!image(process, 0, path, size)) return null;
      const id = path
        .toString("utf16le", 0, size[0] * 2)
        .split("\\")
        .at(-1);
      return id ? { id, name: id.replace(/\.exe$/i, "") } : null;
    } finally {
      close(process);
    }
  };
}
// Which Mac window gets the keys. People can now move and click while Opensky
// works, so typing has to stop when another window takes over. The answer only
// says whether it's still the same one. It holds no title.
/**
 * Create a macOS accessibility focused-window identity reader for one PID.
 * AXFocusedWindow is compared with CFEqual; a monotonically increasing local
 * number changes when focus moves to a different AX window. The actual window
 * object is not returned or exposed. Each temporary CF object is released.
 */
function macWindow() {
  const ffi = require("koffi");
  const lib = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const create = lib.func("void *AXUIElementCreateApplication(int)");
  const copy = lib.func(
    "int AXUIElementCopyAttributeValue(void *, void *, _Out_ void **)",
  );
  const limit = lib.func("int AXUIElementSetMessagingTimeout(void *, float)");
  const equal = lib.func("bool CFEqual(void *, void *)");
  const release = lib.func("void CFRelease(void *)");
  const text = lib.func(
    "void *CFStringCreateWithCString(void *, const char *, uint32_t)",
  );
  const key = text(null, "AXFocusedWindow", 0x08000100);
  let known = null,
    number = 0;
  return (pid) => {
    const app = create(pid);
    if (!app) return 0;
    try {
      limit(app, 0.25);
      const out = [null];
      if (copy(app, key, out) || !out[0]) return 0;
      if (known && equal(known, out[0])) release(out[0]);
      else {
        if (known) release(known);
        known = out[0];
        number++;
      }
      return number;
    } finally {
      release(app);
    }
  };
}
let window;
// Null when nothing is in front. An app that won't name its window still
// counts as one target.
/**
 * Return a composite macOS application-PID/focused-window sequence ID.
 * Null means the current app/window cannot be identified. The composite value
 * lets Guard distinguish two windows belonging to the same application.
 */
function frontWindow() {
  const app = frontApp("darwin");
  if (!app?.pid) return null;
  window ??= macWindow();
  return app.pid + ":" + window(app.pid);
}
// An app that is busy, often just after a click, can fail to name its window for
// a moment. That doesn't mean another window took over, so ask again briefly.
// This only reads. `expected` is the answer the caller compares with.
/**
 * Retry a transient macOS focused-window answer ending in ":0".
 * Up to six 50-ms retries are made only while the value differs from expected;
 * this is a read-only settling helper, not a window activation operation.
 */
async function settledWindow(read, expected, delay) {
  let now = read();
  for (let i = 0; i < 6 && now?.endsWith(":0") && now !== expected; i++) {
    await delay(50);
    now = read();
  }
  return now;
}
// Null means unknown. The caller asks first in that case.
/**
 * Return the current foreground app identity for macOS/Windows.
 * The native reader is initialized lazily and cached. Linux/unsupported
 * platforms return null here; callers use their own focus/window adapters.
 * Native API/FFI errors are converted to null (unknown identity).
 */
function frontApp(platform = process.platform) {
  try {
    read ??=
      platform === "darwin"
        ? mac()
        : platform === "win32"
          ? windows()
          : () => null;
    return read();
  } catch {
    return null;
  }
}
// macOS brings Opensky forward when somebody clicks in one of its windows, even
// in one that can't take the keyboard, and when it starts. It stays there after
// the bar lets go of the keyboard, so typed text would go nowhere. Give the keys
// back to the app the person was in. Opensky still checks where they would go
// before it does anything.
//
// macOS only lets the app in front pass that on. After two quick clicks it can
// take Opensky for another one, so `insist` asks the way a screen reader does.
/**
 * Ask macOS to restore a previously foregrounded application.
 * Normal mode uses NSRunningApplication activation; insist mode switches to
 * the Accessibility AXFrontmost attribute when the normal activation path has
 * not restored the app after repeated attempts.
 */
function bringForward(pid, insist) {
  const ffi = require("koffi");
  if (insist) return insistForward(ffi, pid);
  const lib = ffi.load("/usr/lib/libobjc.A.dylib");
  const find = lib.func("void *objc_getClass(const char *)");
  const name = lib.func("void *sel_registerName(const char *)");
  const get = lib.func("objc_msgSend", "void *", ["void *", "void *", "int"]);
  const activate = lib.func("objc_msgSend", "bool", [
    "void *",
    "void *",
    "uint64_t",
  ]);
  const app = get(
    find("NSRunningApplication"),
    name("runningApplicationWithProcessIdentifier:"),
    pid,
  );
  return !!app && activate(app, name("activateWithOptions:"), 0);
}
/**
 * Perform the accessibility-based macOS frontmost request.
 * Creates an AX application element, sets a short messaging timeout, writes
 * AXFrontmost=true and releases both the CFString key and AX element in finally.
 */
function insistForward(ffi, pid) {
  const lib = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const create = lib.func("void *AXUIElementCreateApplication(int)");
  const limit = lib.func("int AXUIElementSetMessagingTimeout(void *, float)");
  const set = lib.func(
    "int AXUIElementSetAttributeValue(void *, void *, void *)",
  );
  const release = lib.func("void CFRelease(void *)");
  const text = lib.func(
    "void *CFStringCreateWithCString(void *, const char *, uint32_t)",
  );
  const yes = ffi.decode(lib.symbol("kCFBooleanTrue", "void *"), "void *");
  const app = create(pid);
  if (!app) return false;
  const key = text(null, "AXFrontmost", 0x08000100);
  try {
    limit(app, 0.25);
    return set(app, key, yes) === 0;
  } finally {
    release(key);
    release(app);
  }
}
/**
 * Track the last non-Opensky app and restore it after an Opensky bar/approval
 * window temporarily became frontmost. Injected readers/activation/delay make
 * the state machine testable without changing real application focus.
 */
class LastApp {
  // `top` finds the app whose window is on top. It's asked only if the last app
  // is unknown, as right after a start, or gone.
  constructor({
    read = frontApp,
    top = () => null,
    activate = bringForward,
    own = process.pid,
    delay = wait,
  } = {}) {
    Object.assign(this, { read, top, activate, own, delay });
    this.look();
  }
  // True when Opensky itself currently owns foreground focus.
  get forward() {
    return this.read()?.pid === this.own;
  }
  // Remember only a known foreign process; never replace it with Opensky.
  look() {
    const app = this.read();
    if (app?.pid && app.pid !== this.own) this.pid = app.pid;
  }
  // Resolves to whether another app has been in front for a while. macOS can
  // bring Opensky forward a moment after the click, so look `quiet` times.
  /**
   * Wait for the requested number of consecutive samples with the other app
   * frontmost. If Opensky remains front, reactivate the last app; after several
   * attempts use the stronger Accessibility path. The loop is abort-aware and
   * bounded to forty 20-ms iterations.
   */
  async restore(signal, quiet) {
    for (let i = 0, calm = 0, asked = 0; i < 40 && !signal.aborted; i++) {
      calm = this.forward ? 0 : calm + 1;
      if (calm >= quiet) return true;
      const insist = !calm && asked++ > 2;
      if (!calm && !(this.pid && this.activate(this.pid, insist))) {
        this.pid = this.top();
        if (!this.pid) return false;
        this.activate(this.pid, insist);
      }
      await this.delay(20);
    }
    return false;
  }
}
// The same for a question. Whatever is in front while it's open counts.
/**
 * Keep sampling the previous foreground app while a question/bar is visible.
 * restore() stops the 100-ms sampler before running the bounded activation
 * state machine, so the app returned is the last app observed during the prompt.
 */
function keepFront(options) {
  const last = new LastApp(options);
  const timer = setInterval(() => last.look(), 100);
  const stop = () => clearInterval(timer);
  return {
    stop,
    async restore(signal) {
      stop();
      await last.restore(signal, 8);
    },
  };
}
module.exports = {
  keepFront,
  LastApp,
  frontApp,
  frontWindow,
  settledWindow,
};
