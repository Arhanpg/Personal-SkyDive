/**
 * Cross-platform input/takeover guards shared by the desktop and headless CLI.
 *
 * This module does not issue OS input itself. It measures physical pointer/key
 * activity, normalizes platform behavior and exposes helpers that the action
 * runners must call before dispatching mouse/keyboard events.
 */
// Distances use the logical screen coordinates reported by the desktop.
const limits = { sensitive: 5, standard: 10, controller: 16 };
/**
 * Resolve one of the three pointer-tolerance policies.
 * Explicit known values win; otherwise Windows defaults to standard and other
 * platforms default to sensitive. The returned mode is used for thresholds.
 */
function pointerMode(value, platform = process.platform) {
  if (typeof value === "string" && Object.hasOwn(limits, value)) return value;
  return platform === "win32" ? "standard" : "sensitive";
}

// Euclidean distance in the logical coordinate space used by the driver.
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// While executing, always measure from the intended position. An accepted
// offset must never let the next step drift farther from its target.
/**
 * Report cursor takeover relative to the intended action point.
 * This deliberately never advances its expected point, so repeated small
 * offsets cannot accumulate and make later actions drift away from target.
 */
function movedDuringAction(mode, expected, current) {
  return distance(expected, current) > limits[pointerMode(mode)];
}

// Start fresh for each model wait. Only Controller follows gradual drift.
// Compare before following, and cap both the per-sample and total allowance
// so a long event-loop stall or a series of small moves can't hide a takeover.
/**
 * Create a stateful pointer-movement detector for one model-decision interval.
 *
 * The first sample establishes the origin/anchor. Sensitive and standard modes
 * reject movement beyond their policy threshold. Controller mode follows only
 * gradual drift, with a per-sample time allowance and a hard 64-pixel total
 * displacement ceiling. A caller should create a fresh watcher for each wait.
 */
function watchMovement(mode) {
  const limit = Math.max(6, limits[pointerMode(mode)]);
  let origin, anchor, previous;
  return (point, now = performance.now()) => {
    if (!origin) {
      origin = anchor = point;
      previous = now;
      return false;
    }
    const offset = distance(anchor, point);
    if (offset > limit) return true;
    if (mode === "controller") {
      if (distance(origin, point) > 64) return true;
      // Allow up to 25 logical pixels per second of slow stick drift.
      const allowance = Math.min(150, Math.max(0, now - previous)) / 40;
      previous = now;
      const fraction = offset ? Math.min(1, allowance / offset) : 0;
      anchor = {
        x: anchor.x + (point.x - anchor.x) * fraction,
        y: anchor.y + (point.y - anchor.y) * fraction,
      };
    }
    return false;
  };
}

// Windows sends a click wherever the cursor is. Use the user's tolerance to
// decide whether to retry a drifting pointer, never to accept a nearby click.
/**
 * Align the physical Windows cursor exactly with a requested click coordinate.
 * A retry is allowed only when the discrepancy is within the caller's
 * takeover tolerance; a nearby point is never accepted as a successful click.
 */
function alignWindowsPointer(target, current, screen, move, mode) {
  const atTarget = (p) => p.x === target.x && p.y === target.y;
  if (atTarget(current)) return;
  const physical = screen.dipToScreenPoint(target);
  move(physical);
  const observed = screen.getCursorScreenPoint();
  if (atTarget(observed)) return;
  if (mode && !movedDuringAction(mode, target, observed)) {
    move(physical);
    if (atTarget(screen.getCursorScreenPoint())) return;
  }
  throw Error("Paused · The pointer moved off target");
}

/**
 * Virtual-key codes treated as stale/idle when already held before a request.
 * Includes lock/input-method keys, extended function keys and selected device
 * keys; this is a baseline exception, not a blanket exemption for new presses.
 */
// Held down, these neither type, move nor change what another key does: locks,
// input method keys, F13 to F24, controller navigation, browser, volume, media
// and app keys, and codes without a meaning.
const idleKeys = [
  ...[0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1c, 0x1d, 0x1e, 0x1f],
  ...[0x29, 0x2a, 0x2b, 0x2c, 0x2f, 0x5e, 0x5f],
  ...Array.from({ length: 0xa0 - 0x7c }, (_, i) => 0x7c + i),
  ...Array.from({ length: 0xba - 0xa6 }, (_, i) => 0xa6 + i),
];
// An input method, a media driver or a macro pad can leave one of them reported
// down indefinitely. Only discount a state that predates the request. The first
// release or fresh press ends the exception.
/**
 * Wrap a Windows GetAsyncKeyState-style reader with a baseline latch.
 *
 * begin() samples selected idle keys before action so stuck input-method/media
 * keys do not immediately look like fresh user takeover. Their exception ends
 * on release/fresh state. stuck() separately reports keys that were already
 * down at request start and remain capable of changing typed input.
 */
function windowsKeyboard(read) {
  const latched = new Set();
  let before = new Set();
  function held(key) {
    const state = read(key);
    if (state >= 0) before.delete(key);
    if (!latched.has(key)) return state;
    if (state < 0 && !(state & 1)) return 0;
    latched.delete(key);
    return state;
  }
  held.begin = () => {
    latched.clear();
    before = new Set();
    for (const key of idleKeys) if (read(key) < 0) latched.add(key);
    for (const key of windowsKeys(held)) before.add(key);
  };
  // Is another key still down from before the request? Then nobody pressed it
  // to take over. It would still change what Opensky types, so the pause stays.
  held.stuck = () => [...windowsKeys(held)].some((key) => before.has(key));
  return held;
}

/**
 * Iterate currently held keyboard virtual keys, excluding the controller
 * navigation range. A keyboard-mapped key still counts as user typing.
 */
function* windowsKeys(held) {
  for (let vk = 8; vk < 223; vk++) {
    // VK_GAMEPAD_A through VK_GAMEPAD_RIGHT_THUMBSTICK_LEFT are controller
    // states. A separately mapped keyboard key still counts as typing.
    if (vk >= 0xc3 && vk <= 0xda) continue;
    if (held(vk) < 0) yield vk;
  }
}
// Fast boolean form of windowsKeys(): true when any qualifying key is down.
function windowsTyping(held) {
  return !windowsKeys(held).next().done;
}

// MOUSEINPUT records: one that places the pointer, then each press and release.
// Windows counts positions across all displays in 65,536 steps. Rounding up
// lands on the same pixel when Windows rounds down.
/**
 * Construct the raw Windows INPUT/MOUSEINPUT byte buffer for one pointer move
 * and a requested number of button down/up pairs.
 *
 * Coordinates are converted into the 0..65535 absolute virtual-desktop range.
 * The conversion is rejected unless Windows' reverse mapping lands on the
 * exact intended pixel, preventing display changes/rounding from shifting a
 * click onto a neighboring pixel. The 40-byte records match the x64 INPUT
 * layout used by the native helper.
 */
function windowsClick({ x, y }, [left, top, width, height], flag, count) {
  const step = (value, size) => {
    const encoded = Math.ceil((value * 65536) / size);
    // The virtual desktop can change after the monitor was checked. Never
    // send a point that Windows would clamp or round onto a different pixel.
    if (
      !(value >= 0 && value < size) ||
      encoded >= 65536 ||
      Math.floor((encoded * size) / 65536) !== value
    )
      throw Error("Display changed. Ask again.");
    return encoded;
  };
  const flags = [0xc001]; // Move, absolute, all displays.
  for (let i = 0; i < count; i++) flags.push(flag, flag * 2);
  const events = Buffer.alloc(flags.length * 40);
  flags.forEach((value, i) => {
    if (!i) {
      events.writeInt32LE(step(x - left, width), 8);
      events.writeInt32LE(step(y - top, height), 12);
    }
    events.writeUInt32LE(value, i * 40 + 20);
  });
  return events;
}

// Counts how often a mouse button went down, whoever asks about it. Windows says
// once if a button was pressed since the last look, even if it's up again.
/**
 * Track mouse-button down edges from a Windows key-state reader.
 * Buttons include left/right/middle and X buttons. clicks() samples all of them
 * and returns a cumulative edge count, including a press released before poll.
 */
function countPresses(read) {
  const buttons = [1, 2, 4, 5, 6];
  const down = new Set();
  let count = 0;
  function held(key) {
    const state = read(key);
    if (!buttons.includes(key)) return state;
    if (state & 1 || (state < 0 && !down.has(key))) count++;
    if (state < 0) down.add(key);
    else down.delete(key);
    return state;
  }
  held.clicks = () => {
    buttons.forEach(held);
    return count;
  };
  return held;
}

// Counts how often a key went down. Shift, Ctrl, Alt and the Windows key do
// nothing by themselves. Opensky's own keys are up again before anyone looks.
const modifiers = new Set([
  16, 17, 18, 91, 92, 0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5,
]);
/**
 * Count newly pressed non-modifier Windows keyboard keys.
 * Modifier-only changes do not count as typing takeover; the current down-set
 * is retained so a held key increments once rather than on every poll.
 */
function countStrokes(held) {
  let down = new Set(),
    count = 0;
  return () => {
    const now = new Set(windowsKeys(held));
    for (const key of now) if (!down.has(key) && !modifiers.has(key)) count++;
    down = now;
    return count;
  };
}

// While the keyboard moves from one app to another, Windows names no window in
// front, and often the taskbar in between. That usually takes less than 15 ms and
// isn't a person taking over, so look again for a moment. Nothing may be sent
// until a window is back, and the caller decides if it's the right one. `check`
// runs after every pause and throws if someone takes over meanwhile. `passing`
// tells which windows only pass through, unless it's the `expected` one.
/**
 * Wait briefly for Windows foreground focus to settle after a window switch.
 * Transient/taskbar windows can be ignored through passing(), except for the
 * explicitly expected window. check() runs after each 5-ms wait so takeover or
 * cancellation is still observed while focus is settling.
 */
async function foreground(
  active,
  check,
  delay = require("node:timers/promises").setTimeout,
  { expected, passing = () => false } = {},
) {
  const deadline = performance.now() + 400;
  for (;;) {
    const window = active();
    if (
      (window && (window === expected || !passing(window))) ||
      performance.now() >= deadline
    )
      return window;
    await delay(5);
    await check();
  }
}

// Notepad can repeat the last VK_PACKET character in a burst. Give the
// receiving window time to process each code point, including surrogate pairs.
// The caller must supply the window selected before any approval wait.
/**
 * Type text into the exact Windows foreground window captured before approval.
 * CRLF/CR normalize to LF; iteration uses Unicode code points, checking
 * cancellation/takeover/focus before each character and pacing VK_PACKET input.
 */
async function typeWindowsText(text, driver, check, delay, target) {
  for (const character of text.replace(/\r\n?/g, "\n")) {
    await check();
    const { active, passing } = driver;
    const now =
      target &&
      (await foreground(active, check, delay, { expected: target, passing }));
    if (!target || now !== target)
      throw Error("Paused · The target changed. Ask again.");
    await driver.type(character);
    await delay(15);
  }
}

// Split text into key events for a Mac, in parts of at most 60 characters. The
// caller checks the window before each part. Calculator and other apps without
// a text box read only the first character of an event, so short text and
// numbers get an event for each. Long text would arrive too slowly that way.
// A line break or tab on its own could press a button, so it stays with its
// neighbors. So does a space: macOS turns two quick ones into a full stop, and
// can take a single one for the second. Emoji, accents and joined letters are
// never cut, unless one is longer than the 20 code units that macOS accepts.
/**
 * Split text into macOS keyboard-event chunks without casually breaking user
 * grapheme clusters. Newlines/tabs and spaces are kept with neighbors to avoid
 * activating buttons or macOS double-space punctuation; chunks stay within
 * the event's size constraints except that extremely long graphemes are split.
 */
function* macText(text) {
  const segments = new Intl.Segmenter("und", { granularity: "grapheme" });
  const pieces = [...segments.segment(text)].flatMap(({ segment }) =>
    segment.length > 20 ? segment.match(/.{1,10}/gsu) : segment,
  );
  const alone =
    !/\p{Cc}/u.test(text) && (pieces.length <= 60 || !/\p{L}/u.test(text));
  const size = (value) => [...value].length;
  let part = [],
    total = 0;
  for (const piece of pieces) {
    const length = size(piece);
    const control = /^\p{Cc}+$/u.test(piece);
    if (total + length > 60 && !control) {
      yield part;
      part = [];
      total = 0;
    }
    total += length;
    const joined = (part.at(-1) ?? "") + piece;
    if (
      (alone && piece !== " ") ||
      !part.length ||
      // Leave room for a line break after it.
      joined.length > (control ? 20 : 18) ||
      (size(joined) > 12 && !control)
    )
      part.push(piece);
    else part[part.length - 1] = joined;
  }
  if (part.length) yield part;
}

// Windows fires on key down. Only keys held at the first sample may
// remain down, and each loses its exception as soon as it's released.
/**
 * Wait for the keyboard/mouse state associated with a prompt to be released.
 * Only keys in the initial allowed set may remain held; new keys, mouse-button
 * presses, explicit interruption, abort or a 600-ms deadline produce takeover.
 * ready() can add a caller-specific readiness condition after all keys are up.
 */
async function waitForRelease(
  held,
  allowed,
  {
    signal,
    interrupted,
    ready = () => true,
    delay = require("node:timers/promises").setTimeout,
    now = () => performance.now(),
  },
) {
  let remaining = new Set(allowed);
  const deadline = now() + 600;
  for (;;) {
    signal.throwIfAborted();
    const down = [...windowsKeys(held)];
    if (
      now() >= deadline ||
      interrupted() ||
      [1, 2, 4, 5, 6].some((button) => held(button) < 0) ||
      down.some((key) => !remaining.has(key))
    )
      throw Error("Paused · You took control");
    if (!down.length && ready()) return;
    remaining = new Set(down);
    await delay(12);
  }
}

/**
 * Approval-specific release gate: permits Enter plus Shift/Ctrl variants from
 * the approval shortcut, but requires them all to be released before resuming.
 */
function waitForApprovalRelease(held, options) {
  // Ctrl+Shift+Enter including the left and right modifier variants.
  return waitForRelease(held, [13, 16, 17, 0xa0, 0xa1, 0xa2, 0xa3], options);
}

// People who type fast press Enter before the last letter is up. `keys` are the
// ones that were down when they sent the command. All of them have to lift.
/**
 * Command-entry release gate. Callers pass the keys that were down when Enter
 * submitted the command; all of those keys must lift before model execution.
 */
function waitForEnterRelease(held, { keys = [13], ...options }) {
  return waitForRelease(held, keys, options);
}

module.exports = {
  pointerMode,
  movedDuringAction,
  watchMovement,
  alignWindowsPointer,
  windowsKeys,
  windowsKeyboard,
  windowsTyping,
  windowsClick,
  countPresses,
  countStrokes,
  foreground,
  typeWindowsText,
  macText,
  waitForApprovalRelease,
  waitForEnterRelease,
};
