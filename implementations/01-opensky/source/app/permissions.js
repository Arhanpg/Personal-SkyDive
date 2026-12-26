/**
 * Platform capability/permission status shown by the onboarding and settings UI.
 *
 * This module reports whether the required OS permissions and helper
 * executables are present, requests microphone permission on macOS, and can
 * remove a stale per-app TCC entry when an older build with the same bundle ID
 * has confused the operating system's permission record. It does not itself
 * grant Accessibility or Screen Recording permission.
 */
const { execFile } = require("node:child_process");
const { accessSync, constants, readFileSync } = require("node:fs");
const path = require("node:path");
/**
 * Check whether a named executable exists in one of the supplied PATH entries
 * and has the execute bit. The check is filesystem-only; it does not launch it.
 */
function available(file) {
  return (process.env.PATH || "").split(path.delimiter).some((dir) => {
    if (!dir) return false;
    try {
      accessSync(path.join(dir, file), constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
}
/**
 * Build the platform-specific readiness model for input, screen capture and
 * microphone. Values such as ready/allow/settings/restricted/test/help are UI
 * states, not proof that a live action will succeed; callers still test the
 * native capability at runtime.
 */
function permissions(
  platform,
  system,
  hypr,
  env = process.env,
  has = available,
  gnome = false,
) {
  if (platform === "darwin") {
    const mic = system.getMediaAccessStatus("microphone");
    return {
      input: system.isTrustedAccessibilityClient(false) ? "ready" : "allow",
      screen:
        system.getMediaAccessStatus("screen") === "granted" ? "ready" : "allow",
      mic:
        mic === "granted"
          ? "ready"
          : mic === "denied"
            ? "settings"
            : mic === "restricted"
              ? "restricted"
              : "allow",
      detail: "Allow Accessibility to click and type.",
    };
  }
  if (platform === "win32")
    return {
      input: "ready",
      screen: "test",
      mic: "test",
      detail: "Standard apps only. Windows protects elevated windows.",
    };
  if (gnome) {
    const python = has("python3");
    return {
      input: python ? "test" : "help",
      screen: python ? "test" : "help",
      mic: "test",
      detail: python
        ? "Choose a display and turn on “Allow Remote Interaction”."
        : "Install python3 and recheck.",
      screenDetail: "Uses the same GNOME permission as desktop control.",
    };
  }
  const missing = (hypr ? ["hyprctl", "wtype", "wlrctl"] : ["xdotool"]).filter(
    (bin) => !has(bin),
  );
  const unsupported = env.WAYLAND_DISPLAY && !hypr;
  return {
    input: unsupported || missing.length ? "help" : "ready",
    screen: hypr && !has("grim") ? "help" : "test",
    mic: "test",
    detail: unsupported
      ? "Use GNOME, Hyprland or an X11 session."
      : missing.length
        ? "Install " + missing.join(", ") + " and recheck."
        : hypr
          ? "Hyprland tools found. Use one display."
          : "X11 input via xdotool.",
    screenDetail:
      hypr && !has("grim") ? "Install grim to capture your display." : null,
  };
}
// macOS shows the native prompt once per app identity. After a denial
// only the user can change the switch in Privacy & Security.
/**
 * Request macOS microphone access using Electron's systemPreferences adapter.
 * Existing granted/restricted/denied states are handled separately; after a
 * denial, only the user's System Settings switch can restore permission.
 */
async function requestMicrophone(system, openSettings) {
  const status = system.getMediaAccessStatus("microphone");
  if (status === "granted") return;
  if (status === "restricted")
    throw Error("Microphone access is restricted by this Mac’s policy.");
  if (status !== "denied" && (await system.askForMediaAccess("microphone")))
    return;
  if (status === "denied" && openSettings) await openSettings();
  throw Error(
    "Turn on Opensky in System Settings → Privacy & Security → Microphone. Then quit and reopen Opensky.",
  );
}
// macOS ties a permission to an app's ID and its signature. If another build
// with the same ID was allowed before, System Settings shows Opensky switched
// on, but macOS still refuses this one. Remove that old entry before asking.
const lists = {
  input: "Accessibility",
  screen: "ScreenCapture",
  mic: "Microphone",
};
/**
 * One-run macOS TCC cleanup helper for stale app-identity permissions.
 * It reads the app's CFBundleIdentifier and runs tccutil reset only for that
 * specific valid bundle ID and one allowed service at most once per process.
 */
class OldAccess {
  constructor(plist, run = execFile, read = readFileSync) {
    Object.assign(this, { plist, run, read, done: new Set() });
  }
  // At most once each time Opensky runs. macOS can report new screen access
  // only after a restart, so a second reset could remove a fresh permission.
  /**
   * Reset one old Accessibility, ScreenCapture or Microphone TCC record.
   * Never run a broad reset: without a dot-qualified bundle ID, return false.
   * The done Set prevents multiple resets during one app run because macOS may
   * not expose refreshed Screen Capture permission until the app restarts.
   */
  async clear(kind) {
    if (!Object.hasOwn(lists, kind) || this.done.has(kind)) return false;
    this.done.add(kind);
    try {
      const id =
        /<key>CFBundleIdentifier<\/key>\s*<string>([\w.-]+)<\/string>/.exec(
          this.read(this.plist, "utf8"),
        )?.[1];
      // Without an ID, tccutil would reset every app on the Mac.
      if (!id?.includes(".")) return false;
      return await new Promise((resolve) =>
        this.run(
          "/usr/bin/tccutil",
          ["reset", lists[kind], id],
          { timeout: 5000 },
          (error) => resolve(!error),
        ),
      );
    } catch {
      return false;
    }
  }
}
module.exports = { permissions, requestMicrophone, OldAccess };
