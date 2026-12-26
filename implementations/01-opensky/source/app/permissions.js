/**
 * Platform permission/readiness helpers for desktop input, screen capture and
 * microphone access. This module reports or requests OS permissions; it does
 * not itself implement mouse/keyboard control or screen capture.
 *
 * Platform APIs and process/file helpers are injected where practical, which
 * allows permission decisions and the macOS reset behavior to be tested
 * without granting real operating-system permissions.
 */
const { execFile } = require("node:child_process");
const { accessSync, constants, readFileSync } = require("node:fs");
const path = require("node:path");

/**
 * Return whether an executable name can be found in PATH and is executable.
 * Each PATH directory is checked independently; inaccessible/missing entries
 * are treated as unavailable. This X_OK-based check is intended for Unix-like
 * command helpers and is not a general Windows executable resolver.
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
 * Build the app's permission/readiness view for the current desktop session.
 *
 * macOS asks Electron for Accessibility, Screen Recording and microphone
 * status. Windows treats input as available but marks screen and mic for a
 * runtime test, and warns that elevated windows are protected. GNOME uses
 * Python availability as a prerequisite for its remote-interaction path.
 * Other Linux sessions distinguish Hyprland tools from X11/xdotool and flag
 * unsupported Wayland sessions. The injected `env` and `has` functions make
 * platform/tool detection deterministic in tests.
 *
 * The returned strings (ready/allow/settings/restricted/test/help) are UI
 * states, not proof that an action or capture will succeed in the live OS.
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

/**
 * Ensure macOS microphone access is granted.
 *
 * Already-granted access returns immediately. A system policy restriction
 * fails with a specific error. A not-yet-decided permission triggers Apple's
 * native prompt; a previously denied permission optionally opens Settings,
 * because the app cannot programmatically reverse that denial. All remaining
 * unsuccessful cases throw the user-facing remediation message.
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

// Maps the app's internal permission categories to macOS TCC service names.
// Keeping this map explicit prevents a caller from supplying an arbitrary
// tccutil service/category.
const lists = {
  input: "Accessibility",
  screen: "ScreenCapture",
  mic: "Microphone",
};

/**
 * Reset a stale macOS TCC permission belonging to this app's bundle ID.
 *
 * This helper is for an app build whose bundle identity changed while macOS
 * retained an old permission record. It reads CFBundleIdentifier from the
 * supplied Info.plist and passes that ID to tccutil; it deliberately refuses
 * to run a broad reset when a well-formed app identifier cannot be obtained.
 * The injected command runner and plist reader keep the class testable.
 */
class OldAccess {
  constructor(plist, run = execFile, read = readFileSync) {
    Object.assign(this, { plist, run, read, done: new Set() });
  }

  /**
   * Attempt one scoped TCC reset per permission kind for this app run.
   *
   * Unknown kinds and already-attempted kinds return false. The kind is marked
   * attempted before filesystem/command work, so a failed reset is not retried
   * during the same process. tccutil is invoked with a fixed executable,
   * fixed service name and parsed bundle ID (never a shell command string);
   * errors, malformed plists and command timeouts fail closed as false.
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
