// GNOME Wayland only lets an app see the screen or send input through the
// desktop portal. One helper holds that session, so the person approves once.
/**
 * GNOME Wayland screen/input adapter backed by the desktop ScreenCast/Input
 * portal and the bundled Python helper. Wayland does not allow arbitrary
 * screenshot/input access, so one persistent helper owns the approved portal
 * session and streams frames/results back to the Electron process.
 *
 * The module also decides when Electron must relaunch with the X11 overlay
 * backend, maps GNOME-selected logical monitor geometry into Electron units,
 * and exposes the portal as a runner-compatible screen/input driver.
 */
const { spawn: start } = require("node:child_process");
const path = require("node:path");

const SILENT = 90000;
const ENDED = "GNOME screen sharing ended.";
const symbols = {
  enter: 0xff0d,
  tab: 0xff09,
  backspace: 0xff08,
  space: 0x20,
  escape: 0xff1b,
  delete: 0xffff,
  home: 0xff50,
  end: 0xff57,
  left: 0xff51,
  up: 0xff52,
  right: 0xff53,
  down: 0xff54,
  pageup: 0xff55,
  pagedown: 0xff56,
  ctrl: 0xffe3,
  primary: 0xffe3,
  shift: 0xffe1,
  alt: 0xffe9,
  meta: 0xffeb,
};

/**
 * Identify GNOME on a real Wayland session.
 * HYPRLAND_INSTANCE_SIGNATURE takes precedence so a Hyprland compositor whose
 * desktop name happens to include GNOME is not routed through the GNOME portal.
 */
function isGnomeWayland(env) {
  return Boolean(
    env.WAYLAND_DISPLAY &&
    !env.HYPRLAND_INSTANCE_SIGNATURE &&
    (env.XDG_CURRENT_DESKTOP || "").split(":").includes("GNOME"),
  );
}

// GNOME and Hyprland both position Opensky's windows through XWayland.
/**
 * Tell Electron whether its own bar/overlay must use the X11 backend.
 * GNOME and Hyprland still use Wayland for desktop input; this is only the
 * windowing backend needed to position the Opensky surfaces correctly.
 */
function usesX11Overlay(env, platform = process.platform) {
  return (
    platform === "linux" &&
    Boolean(env.HYPRLAND_INSTANCE_SIGNATURE || isGnomeWayland(env))
  );
}

/**
 * Decide whether this launch needs one Ozone-X11 relaunch.
 * Explicit --stop and an existing --ozone-platform option are left untouched
 * so Stop/relaunch cycles cannot repeatedly restart the app.
 */
function needsX11Relaunch(env, argv, platform = process.platform) {
  return (
    usesX11Overlay(env, platform) &&
    !argv.includes("--stop") &&
    !argv.some((arg) => arg.startsWith("--ozone-platform="))
  );
}

/**
 * Relaunch Electron with --ozone-platform=x11 when GNOME/Hyprland needs the
 * XWayland overlay backend. A normal installation uses app.relaunch(); a
 * packaged AppImage is started directly from its outer path before the
 * temporary mounted runtime exits, preserving access to the executable.
 */
function relaunchX11(
  app,
  {
    argv = process.argv,
    env = process.env,
    execPath = process.execPath,
    spawn = start,
  } = {},
) {
  const args = [...argv.slice(1), "--ozone-platform=x11"];
  if (
    !app.isPackaged ||
    !path.posix.isAbsolute(env.APPIMAGE || "") ||
    env.APPDIR !== path.posix.dirname(execPath)
  ) {
    app.relaunch({ execPath, args });
    app.exit();
    return;
  }
  // Electron's relaunch helper lives inside the temporary mount. Start
  // the outer AppImage before exiting, while that mount is still available.
  let child;
  try {
    child = spawn(env.APPIMAGE, args, { detached: true, stdio: "ignore", env });
  } catch {
    app.exit(1);
    return;
  }
  child.once("error", () => app.exit(1));
  child.once("spawn", () => {
    child.unref();
    app.exit();
  });
}

// Match the portal's logical monitor rectangle. Electron can expose only one
// screen even if the user selected another in the system dialog.
// With larger text, Electron divides the rectangle by the text scale and rounds
// it outward. Its scale factor is the text scale times the whole number GNOME
// draws X11 windows at. Compare with what it would report, give or take one.
/**
 * Match the GNOME portal's selected logical monitor to exactly one Electron
 * display. It supports exact geometry and GNOME text-scale/whole-number
 * scaling where Electron rounds the divided rectangle outward by one pixel.
 * Unpositioned, malformed, unmatched or ambiguous selections return null.
 */
function portalDisplay(displays, selected) {
  if (!selected || selected.positioned === false) return null;
  const { x, y, width, height } = selected;
  if (![x, y, width, height].every(Number.isFinite)) return null;
  const matches = displays.filter(({ bounds, scaleFactor }) => {
    const near = (left, top, right, bottom, by) =>
      Math.abs(bounds.x - left) <= by &&
      Math.abs(bounds.y - top) <= by &&
      Math.abs(bounds.width - (right - left)) <= by &&
      Math.abs(bounds.height - (bottom - top)) <= by;
    if (near(x, y, x + width, y + height, 0)) return true;
    return [1, 2, 3, 4].some((drawn) => {
      const text = scaleFactor / drawn;
      return (
        text > 0.5 &&
        text <= 3 &&
        text !== 1 &&
        near(
          Math.floor(x / text),
          Math.floor(y / text),
          Math.ceil((x + width) / text),
          Math.ceil((y + height) / text),
          1,
        )
      );
    });
  });
  return matches.length === 1 ? matches[0] : null;
}
// Where the portal's pointer is in Electron's units.
/**
 * Convert the portal's pointer point in selected-monitor units into Electron
 * screen coordinates using the uniquely matched display bounds.
 */
function portalPoint(point, selected, display) {
  if (!point || !selected || !display) return null;
  const { bounds } = display;
  return {
    x: bounds.x + ((point.x - selected.x) * bounds.width) / selected.width,
    y: bounds.y + ((point.y - selected.y) * bounds.height) / selected.height,
  };
}

/**
 * Resolve the PipeWire/portal source only when it uniquely belongs to the
 * selected Electron display. Duplicate, negative, missing or ambiguous display
 * IDs are refused rather than choosing the first available stream.
 */
function portalSource(sources, displays, selected) {
  const display = portalDisplay(displays, selected);
  if (!display || !Number.isSafeInteger(display.id) || display.id < 0)
    return null;
  const matches = sources.filter((s) => s.display_id === String(display.id));
  return matches.length === 1 ? matches[0] : null;
}

/**
 * Owns one persistent GNOME desktop-portal connection.
 *
 * The Portal process handles permission, monitor selection, PipeWire frame
 * streaming and input injection. The class correlates newline JSON messages
 * and binary frame payloads, caches the selected monitor, stores a reusable
 * permission token, and shuts down after 90 seconds of inactivity or Stop.
 * Its allowed/turn identity guards prevent late replies from resurrecting a
 * stopped session.
 */
class Portal {
  constructor({ spawn = start, silent = SILENT } = {}) {
    this.spawn = spawn;
    this.silent = silent;
    this.requests = new Map();
    this.id = 0;
    this.touched = false;
    // Only open() turns this on. After Stop, a late reply or pointer check
    // must not start sharing again.
    this.allowed = false;
    // Replaced by the app so a later launch can skip the GNOME dialog.
    this.token = { load: () => null, save: () => {}, clear: () => {} };
    this.skipRestore = false;
    // Called if sharing ends without Opensky asking for it.
    this.ended = () => {};
  }
  /**
   * Explicitly authorize this Portal instance to open/resume a GNOME session.
   * This is the only operation that sets allowed=true; Stop resets it.
   */
  open() {
    this.allowed = true;
    return this.resume();
  }
  /**
   * Reuse an in-flight connection or start one. An unsolicited late failure
   * closes only the still-current opening promise, never a replacement turn.
   */
  resume() {
    if (!this.allowed) return Promise.reject(Error(ENDED));
    if (this.opening) return this.opening;
    const opening = (this.opening = this.connect().catch((e) => {
      // Stop and a new command can come first. Leave that session alone.
      if (this.opening === opening) this.close();
      throw e;
    }));
    return opening;
  }
  /**
   * Start the isolated Python portal helper and establish a new session turn.
   *
   * It waits for the previous helper to exit before requesting the replacement
   * GNOME permission, launches /usr/bin/python3 -I -B with an allowlisted
   * desktop-only environment, then parses a ready handshake and the first
   * selected monitor response. Provider/API keys and arbitrary AppImage
   * LD_LIBRARY_PATH overrides are not inherited by the helper.
   */
  async connect() {
    const turn = (this.turn = {});
    const current = () => this.turn === turn;
    // GNOME replaces the saved permission each time. Let a stopped session
    // hand back the new one before asking again.
    await this.gone;
    if (!current()) throw Error(ENDED);
    // Use the system libraries and desktop session. Provider keys and the
    // AppImage's library overrides have no place in the Python helper.
    // Child environment is deliberately allowlisted; do not spread process.env.
    const env = { PATH: "/usr/bin:/bin" };
    for (const [name, value] of Object.entries(process.env)) {
      if (
        /^(HOME|USER|LANG|LANGUAGE|DISPLAY|WAYLAND_DISPLAY|XAUTHORITY|DBUS_SESSION_BUS_ADDRESS|XDG_\w+|LC_\w+|PIPEWIRE_REMOTE)$/.test(
          name,
        )
      )
        env[name] = value;
    }
    const file = path
      .join(__dirname, "gnome-portal.py")
      .replace("app.asar" + path.sep, "app.asar.unpacked" + path.sep);
    const child = (this.child = this.spawn(
      "/usr/bin/python3",
      ["-I", "-B", file],
      { env, stdio: ["pipe", "pipe", "pipe"] },
    ));
    this.gone = new Promise((resolve) => {
      child.once("close", resolve);
      child.once("error", resolve);
    });
    let connected, restoring;
    const ready = new Promise((resolve) => (connected = resolve));
    let problem = "",
      data = Buffer.alloc(0),
      chunks = [],
      size = 0,
      header,
      failure;
    // A helper disconnect ends this turn once, closes pending requests and reports
    // the reason without letting an obsolete turn terminate a newer session.
    const ended = (message) => {
      if (!current()) return;
      // The reason usually arrives together with the disconnect.
      message = failure ||= message;
      this.close(message);
      this.ended(message);
    };
    child.stderr.on("data", (text) => {
      problem = (problem + text).slice(-2000);
    });
    child.stdin.on("error", () => {});
    child.on("error", () =>
      ended("Install python3 to control GNOME on Wayland."),
    );
    child.on("close", () =>
      ended(
        /No module named|Namespace .* not available/.test(problem)
          ? "Install python3-gi to control GNOME on Wayland."
          : ENDED,
      ),
    );
    /**
     * Parse a mixed JSON-line/binary-frame stream.
     * Ordinary messages end at newline; a frame header declares width/height/
     * byte length, after which exactly that many BGRA bytes are collected.
     * Dimensions and byte count are validated and capped at 256 MiB before
     * passing the image to the pending request. Split/coalesced pipe chunks are
     * handled by the chunks/size/header state.
     */
    child.stdout.on("data", (chunk) => {
      // Frames are several megabytes. Join them once, when they are complete.
      chunks.push(chunk);
      size += chunk.length;
      for (;;) {
        if (header) {
          if (size < header.bytes) return;
          data = Buffer.concat(chunks);
          const image = data.subarray(0, header.bytes);
          chunks = [data.subarray(header.bytes)];
          size -= header.bytes;
          this.settle(header, image);
          header = null;
        } else {
          data = Buffer.concat(chunks);
          const end = data.indexOf(10);
          if (end < 0) {
            chunks = [data];
            return;
          }
          let message;
          try {
            message = JSON.parse(data.subarray(0, end));
          } catch {
            return ended("Invalid GNOME desktop response.");
          }
          if (!message || typeof message !== "object" || Array.isArray(message))
            return ended("Invalid GNOME desktop response.");
          chunks = [data.subarray(end + 1)];
          size = chunks[0].length;
          if ("bytes" in message) {
            const { width, height, bytes } = message;
            if (
              ![width, height, bytes].every(Number.isSafeInteger) ||
              width < 1 ||
              height < 1 ||
              bytes !== width * height * 4 ||
              bytes > 256 * 1024 * 1024
            )
              return ended("Invalid GNOME screen frame.");
            header = message;
          } else if (message.event === "ready") connected();
          else if (message.event === "incomplete") {
            // A late response belongs only to the choice this helper used.
            try {
              if (restoring && this.token.load() === restoring)
                this.token.clear();
            } catch {
              // Read-only settings must not trap the next request in a loop.
              this.skipRestore = true;
            }
          } else if (message.event === "token") {
            try {
              this.token.save(message.token);
              this.skipRestore = false;
            } catch {
              // Sharing can continue. GNOME will ask again next time.
            }
          } else if (message.event === "closed") ended(ENDED);
          else {
            if (current() && !this.bounds) failure = message.error;
            this.settle(message);
          }
        }
      }
    });
    // Until now the helper hasn't contacted GNOME, so Stop can just kill it.
    await Promise.race([ready, this.gone]);
    if (!current()) throw Error(failure || ENDED);
    this.contacted = true;
    restoring = this.skipRestore ? null : this.token.load();
    const { monitor } = await this.send("start", { token: restoring });
    restoring = null;
    if (!current()) throw Error(ENDED);
    this.bounds = monitor;
    this.rest();
  }
  // Stop sharing when Opensky has nothing to do. A voice session that is still
  // listening can resume with its next request.
  /**
   * Start the 90-second idle timer after the last portal operation.
   * An idle session is disconnected to release the shared screen/keyboard
   * permission; the app can reopen it for its next explicit action.
   */
  rest() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.disconnect(ENDED), this.silent);
    this.timer.unref?.();
  }
  /**
   * Resolve/reject the request matching one portal message ID.
   * Unknown keyboard layout is normalized into a user-facing pause; every
   * completed request is removed from the pending Map exactly once.
   */
  settle(message, image) {
    const request = this.requests.get(message.id);
    if (!request) return;
    this.requests.delete(message.id);
    if (message.error === "Unknown keyboard layout")
      request.reject(
        Error("Paused · GNOME couldn’t confirm your keyboard layout."),
      );
    else if (message.error) request.reject(Error(message.error));
    else request.resolve(image ? { ...message, image } : message);
  }
  /**
   * Send one newline-delimited JSON operation and register its reply resolver.
   * The ID is generated locally and paired with the operation; binary frame
   * payloads are attached by connect() before settle() resolves the promise.
   */
  send(op, values) {
    return new Promise((resolve, reject) => {
      if (!this.child) throw Error(ENDED);
      const id = ++this.id;
      this.requests.set(id, { resolve, reject });
      this.child.stdin.write(JSON.stringify({ ...values, id, op }) + "\n");
    });
  }
  /**
   * Public request wrapper: ensure the explicitly allowed session is connected,
   * confirm this same opening promise is still current, reset the idle timer
   * and issue one portal operation.
   */
  async call(op, values) {
    const opening = this.resume();
    await opening;
    if (!this.allowed || opening !== this.opening) throw Error(ENDED);
    this.rest();
    return this.send(op, values);
  }
  close(message = ENDED) {
    this.allowed = false;
    this.disconnect(message);
  }
  /**
   * End the current portal session and reject all outstanding requests.
   * A contacted helper receives stdin EOF and a three-second SIGKILL fallback;
   * an uncontacted helper is killed immediately. Turn identity and allowed
   * flags are cleared before teardown so late output cannot revive sharing.
   */
  disconnect(message) {
    clearTimeout(this.timer);
    const child = this.child;
    const contacted = this.contacted;
    this.child = this.opening = this.bounds = this.turn = null;
    this.touched = this.contacted = false;
    if (child && contacted) {
      // The helper closes the session and exits. Don't wait for a stuck one.
      child.stdin.end();
      const kill = setTimeout(() => child.kill("SIGKILL"), 3000);
      kill.unref?.();
      child.once("close", () => clearTimeout(kill));
    } else child?.kill();
    for (const request of this.requests.values())
      request.reject(Error(message));
    this.requests.clear();
  }
}

/**
 * Adapt Portal into the same runner-facing interface used by the other Linux
 * drivers. Screen pixels remain raw BGRA, pointer state comes from the portal,
 * and every input operation is a correlated Portal.call() request.
 */
function gnome(options) {
  const portal = new Portal(options);
  return {
    gnome: true,
    // GNOME can forget skipTaskbar when a window hides. Keep both windows
    // out of the taskbar, but only the bar needs to be movable.
    windowTypes: { bar: "utility", overlay: "toolbar" },
    portal,
    // Updated by cursor(), which Opensky reads right before this.
    typing: () => portal.touched,
    open: () => portal.open(),
    ready: () => Boolean(portal.bounds),
    close: () => portal.close(),
    // Ignore the key or click that started the command.
    async release() {
      portal.touched = false;
      await portal.call("settle");
    },
    reviewed: () => portal.call("settle", { reviewed: true }),
    // Update touched from the portal's physical-input state before returning
    // coordinates; the runner uses it to distinguish user movement from ours.
    async cursor() {
      const { x, y, active } = await portal.call("pointer");
      portal.touched = active;
      return { x, y };
    },
    async monitor() {
      await portal.resume();
      return portal.bounds;
    },
    // Opensky hides its bar right after this. The next picture waits until the
    // bar has left it. Never start sharing for this.
    // Notify the helper that the bar is leaving a screen region so it can
    // discard a final frame that still contains the overlay.
    leaving(area) {
      if (portal.bounds) portal.send("leaving", { area }).catch(() => {});
    },
    // Raw BGRA pixels. There is no image to compress or decode on the way.
    screenshot: () => portal.call("frame"),
    async move({ x, y }) {
      if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y))
        throw Error("Invalid pointer coordinates.");
      await portal.call("move", { x, y });
    },
    click: ({ x, y }, button, count) =>
      portal.call("click", {
        x,
        y,
        button: button === "right" ? "right" : "left",
        count,
      }),
    async scroll(dy) {
      if (!dy) return;
      const steps = Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) / 100));
      await portal.call("scroll", { steps });
    },
    press: (names) =>
      portal.call("press", {
        // The helper finds letters on the active keyboard layout.
        keys: names.map((name) => symbols[name] ?? name),
      }),
    // GNOME can only press keys that the active layout has.
    typable: async (text) => (await portal.call("typable", { text })).typable,
    type: (text) => portal.call("type", { text }),
    paste: () => portal.call("paste"),
  };
}
module.exports = {
  gnome,
  isGnomeWayland,
  usesX11Overlay,
  needsX11Relaunch,
  portalDisplay,
  portalPoint,
  portalSource,
  Portal,
  relaunchX11,
};
