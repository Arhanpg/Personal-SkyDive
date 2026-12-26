/**
 * Electron-free desktop action runner shared with the Opensky headless CLI.
 *
 * The runner validates an entire action batch before sending input, then
 * performs each step through an injected platform driver. It rechecks
 * cancellation, approval/verification, cursor takeover and (on Windows)
 * foreground-window identity around input events. Screen coordinates use the
 * same pixel geometry as screen.bounds()/screen.cursor() and driver.move().
 *
 * Electron-only actions that require desktop capture/image clipboard support
 * are deliberately rejected here instead of being silently approximated.
 */
const { setTimeout: sleep } = require("node:timers/promises");
const { validate } = require("../commands");
const {
  pointerMode,
  movedDuringAction,
  typeWindowsText,
  macText,
} = require("../input-guard");
const { wheelRest } = require("../pointer");
const { createOpen } = require("./open");

// These actions depend on Electron's desktop capture and image clipboard and
// therefore cannot be fulfilled by this headless driver.
const unsupported = ["copy_region", "record"];
// Visual annotation actions do not inject OS input; they are forwarded to UI.
const marks = ["label", "box", "line"];

/**
 * Convert normalized 0..1000 action coordinates into screen pixel coordinates.
 * The origin of the screen bounds is retained for multi-monitor/offset screens;
 * the upper edge is capped at the final pixel to avoid width/height overflow.
 */
function toScreen(bounds, { x, y }) {
  return {
    x:
      bounds.x +
      Math.min(bounds.width - 1, Math.round((x * bounds.width) / 1000)),
    y:
      bounds.y +
      Math.min(bounds.height - 1, Math.round((y * bounds.height) / 1000)),
  };
}

/**
 * Validate all steps and reject headless-only unsupported actions up front.
 * Calling validate before scanning for unsupported actions means malformed
 * batches fail before any driver method can run.
 */
function supported(steps) {
  validate(steps);
  const blocked = steps.find((s) => unsupported.includes(s.action));
  if (blocked)
    throw Error(blocked.action.replace("_", " ") + " needs the desktop app.");
}

/**
 * Create a serialized action runner around injected screen and input adapters.
 *
 * `driver` supplies platform input methods and foreground/typing state;
 * `screen` supplies bounds and cursor position. `verify` is supplied per
 * action by act() and is called before each input operation so higher layers
 * can re-check approval/target conditions. `onMark` forwards visual marks,
 * `slow` enables visibly paced movement, and `delay` is injectable for tests.
 */
function createRunner({
  driver,
  screen,
  platform = process.platform,
  open = createOpen({ platform, driver }),
  onMark = () => {},
  slow = false,
  pointer,
  delay = sleep,
}) {
  const mode = pointerMode(pointer, platform);
  const windows = platform === "win32";
  // These drivers click wherever the pointer is, not at the point passed in.
  const exactClick = windows || platform === "linux";
  let busy = false;

  /**
   * Re-align the real cursor with the intended point after a positioned action.
   * A second move is attempted only when the pointer mode indicates the first
   * discrepancy was not user takeover; persistent mismatch stops the action.
   */
  async function align(target, current, { send, read }) {
    const atTarget = (p) => p.x === target.x && p.y === target.y;
    if (atTarget(current)) return;
    await send("move", target);
    const observed = await read();
    if (atTarget(observed)) return;
    if (!movedDuringAction(mode, target, observed)) {
      await send("move", target);
      if (atTarget(await read())) return;
    }
    throw Error("Paused · The pointer moved off target");
  }

  /**
   * Execute a previously validated list of steps.
   *
   * Each OS input passes through send(), which awaits the supplied verification
   * callback, checks abort state and takeover, and on Windows confirms that
   * keyboard input still targets the foreground window captured for the step.
   * Coordinates are calculated once from the approved screen geometry. Typing
   * is paced/chunked per platform so cancellation and takeover checks can run
   * between characters or chunks.
   */
  async function execute(steps, signal, verify = async () => {}, geometry) {
    let step, keyTarget;
    const cancelled = () => {
      if (signal?.aborted) throw Error("Cancelled");
    };

    /**
     * Gate and dispatch one driver operation.
     * Pointer-sensitive operations require the cursor to remain on the last
     * intended point; Windows keyboard operations also require unchanged focus.
     */
    const send = async (method, ...args) => {
      await verify(step, method);
      cancelled();
      // A wheel event lands at the cursor on every platform. A positioned
      // scroll, like a click at the cursor, must land on the exact point.
      const current = await check();
      const exact =
        (method === "click" && exactClick) ||
        (method === "scroll" && step.x != null);
      if (exact && (current.x !== last.x || current.y !== last.y))
        throw Error("Paused · The pointer moved off target");
      cancelled();
      if (
        windows &&
        (method === "press" || method === "type") &&
        (!keyTarget || driver.active() !== keyTarget)
      )
        throw Error("Paused · The target changed. Ask again.");
      await driver[method](...args);
      cancelled();
    };

    // Read cursor position through the injected screen adapter and honor abort.
    const read = async () => {
      const point = await screen.cursor();
      cancelled();
      return point;
    };
    // Centralize delays so slow mode and deterministic test delays use one path.
    const pause = async (ms) => {
      await delay(ms);
      cancelled();
    };
    // A bound batch moves in the geometry its targets were checked against.
    const bounds = geometry ?? (await screen.bounds());
    cancelled();
    let last = await screen.cursor();

    /**
     * Check that the cursor has not been taken over by the user and that the
     * platform driver is not currently observing user typing. The comparison
     * is always against the last successfully issued intended pointer point.
     */
    const check = async () => {
      const current = await read();
      if (movedDuringAction(mode, last, current) || driver.typing())
        throw Error("Paused · You took control");
      return current;
    };

    for (const s of steps) {
      step = s;
      const a = s.action;
      cancelled();
      // verify() enforces the original approval. Also pin the foreground
      // window across the waits in send(), including the last cursor read.
      if (windows && (a === "press" || a === "type"))
        keyTarget = driver.active();
      const pointerInput = a.includes("click") || a === "scroll";
      let observed;
      if (!marks.includes(a) && a !== "open") observed = await check();

      // Annotation steps do not use the platform driver; they are sent to UI.
      if (marks.includes(a)) {
        const { action, x, y, w, h, text } = s;
        onMark({ action, x, y, w, h, text });
        continue;
      }
      // Opening an app/path is delegated to the platform-specific opener.
      if (a === "open") {
        await verify(s, "open");
        cancelled();
        await open(s.text);
        cancelled();
        await pause(220);
        continue;
      }
      // wait is a fixed 400 ms pause; it does not poll for a UI condition.
      if (a === "wait") {
        await pause(400);
        continue;
      }
      // Move the pointer to the step's coordinate. Slow mode interpolates
      // sixteen intermediate positions; normal mode sends one move.
      if (s.x != null && (a === "move" || pointerInput)) {
        const p = toScreen(bounds, s);
        const start = last;
        const frames = slow ? 16 : 1;
        for (let i = 1; i <= frames; i++) {
          // While verify() is pending, takeover is measured from the
          // previous position. Advance it only after the move succeeds.
          const next = {
            x: Math.round(start.x + ((p.x - start.x) * i) / frames),
            y: Math.round(start.y + ((p.y - start.y) * i) / frames),
          };
          await send("move", next);
          last = next;
          if (frames > 1) await pause(12);
        }
        if (a.includes("click")) await pause(15);
        else if (windows && a === "scroll") await pause(wheelRest);
        if (pointerInput) observed = await check();
      }
      // A wheel event always uses the real cursor. Correct a small landing
      // error here, before send() verifies the exact point one last time.
      if ((windows && pointerInput) || (a === "scroll" && s.x != null))
        await align(last, observed, { send, read });

      // Click type/button/count are derived from the validated action name.
      if (a.includes("click")) {
        const current = await check();
        if (exactClick) await align(last, current, { send, read });
        await send(
          "click",
          last,
          a === "right_click" ? "right" : "left",
          a === "double_click" ? 2 : 1,
        );
      }
      if (a === "scroll") {
        await check();
        await send("scroll", s.dy);
      }
      if (a === "press") await send("press", s.text, signal);
      // Windows text input is delegated to its focus-aware helper; it rechecks
      // the captured foreground target while sending character input.
      if (a === "type" && windows)
        await typeWindowsText(
          s.text,
          { active: () => driver.active(), type: (c) => send("type", c) },
          check,
          pause,
          keyTarget,
        );
      else if (a === "type") {
        // Linux checks once per Unicode code point. macText() groups Mac
        // key-events into platform-safe chunks; the fallback groups text into
        // chunks of at most 60 code units/code points as matched by this regex.
        const linux = platform === "linux";
        const chunks = linux
          ? [...s.text]
          : platform === "darwin"
            ? macText(s.text)
            : s.text.match(/.{1,60}/gsu);
        for (const chunk of chunks) {
          await check();
          await send("type", chunk, signal);
          await pause(12);
        }
      }
      await pause(slow ? 250 : 55);
    }
    return "";
  }

  /**
   * Public serialized entry point. Validate the full batch before locking,
   * reject concurrent work on this runner instance, and always release the
   * busy flag whether the action succeeds, is cancelled or throws.
   *
   * `verify(step, method)` runs before each input; `bounds` optionally pins
   * the screen geometry already used to validate the target coordinates.
   */
  async function act(steps, { signal, verify, bounds } = {}) {
    supported(steps);
    if (busy) throw Error("Paused · Another action is pending.");
    busy = true;
    try {
      return await execute(steps, signal, verify, bounds);
    } finally {
      busy = false;
    }
  }

  return { act };
}

module.exports = { createRunner, supported, toScreen };
