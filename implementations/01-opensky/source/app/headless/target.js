/**
 * Binds a headless action batch to the screen/focus observed before terminal
 * approval. While a TTY prompt is open, the display may be obscured and keyboard
 * focus belongs to the terminal; after the answer, the user may have moved or
 * changed the target. This object captures pre-prompt state and gives the runner
 * per-input verify() plus a ready() gate that waits for the reviewed state back.
 */
 // The terminal prompt takes focus and can cover the target, and the user may
// move the pointer while answering. So a guarded batch is bound to what was on
// screen when the prompt appeared, and only runs once that is back.
const { setTimeout: sleep } = require("node:timers/promises");

// Action classification shared by coordinate binding and local patch capture.
const pointer = (a) => a.includes("click") || a === "scroll";
const keyboard = (a) => a === "type" || a === "press";
// Screenshot/geometry equality uses serialized value equality, not object identity.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const changed = () => Error("Paused · The target changed. Ask again.");
const cancelled = (signal) => {
  if (signal?.aborted) throw Error("Cancelled");
};

// About the patch main.js compares around a click, in the 0–1000 grid.
/**
 * Build a fixed normalized crop around one coordinate.
 * The 240×108 logical-pixel patch is expressed in 0..1000 units so it scales
 * with the display dimensions supplied by the headless screen adapter.
 */
function patch({ x, y }, bounds) {
  const w = Math.min(1000, 240000 / bounds.width),
    h = Math.min(1000, 108000 / bounds.height);
  const start = (v, size) => Math.min(1000 - size, Math.max(0, v - size / 2));
  return { x: start(x, w), y: start(y, h), w, h };
}

// `review` is whether the batch will be approved. With or without a prompt,
// model keys are bound to the focused window, so they need one that can be
// read: even a pointer move can shift focus under focus-follows-mouse.
/**
 * Bind one proposed batch to current display, pointer, focus and target patches.
 *
 * It captures geometry/cursor, resolves omitted pointer coordinates, records
 * the exact pre-approval patch for click/scroll actions, and records the
 * foreground window for any keyboard action. The returned verify() checks
 * display, patch or keyboard focus before each input. ready() prevents typing
 * into the CLI terminal and waits for the same window/patches to be restored.
 *
 * A batch may be split at its first click/open: if a later target changes after
 * that mutating step, the caller receives a retarget marker and must bind and
 * approve the remaining suffix again.
 */
async function bindTarget(steps, screen, { signal, review = true } = {}) {
  // Every capture can be slow, and a cancelled batch must not take another.
  // Check abort immediately after every slow screen/geometry capture.
  const read = async (promise) => {
    const value = await promise;
    cancelled(signal);
    return value;
  };
  cancelled(signal);
  const bounds = await read(screen.bounds());
  const at = await read(screen.cursor());
  // Model clicks and scrolls without a position use the latest pointer in the
  // batch, or the cursor as it was before the batch started.
  let positioned = null;
  /**
   * Resolve omitted pointer coordinates in action order.
   * An explicit move/click/scroll position becomes the latest point for later
   * unpositioned pointer steps. Otherwise the starting cursor is normalized
   * against the captured primary display bounds.
   */
  const bound = steps.map((s) => {
    if (
      s.x != null &&
      s.y != null &&
      (s.action === "move" || pointer(s.action))
    ) {
      positioned = { x: s.x, y: s.y };
      return s;
    }
    if (!review || !pointer(s.action) || s.x != null) return s;
    if (positioned) return { ...s, ...positioned };
    const x = ((at.x - bounds.x) * 1000) / bounds.width,
      y = ((at.y - bounds.y) * 1000) / bounds.height;
    if (!(x >= 0 && y >= 0 && x < 1000 && y < 1000))
      throw Error("Pointer outside the primary display.");
    return { ...s, x, y };
  });
  // A click or open can move focus or change what is on screen, so a later
  // step whose target no longer matches stops the batch there, and the rest
  // is bound and approved again. Before that, any mismatch stops the batch.
  const first = bound.findIndex(
    (s) => s.action.includes("click") || s.action === "open",
  );
  const later = new Set(first < 0 ? [] : bound.slice(first + 1));
  /**
   * Read opaque foreground-window identity. A native focus lookup failure is
   * unknown, not permission to send keyboard input without a known target.
   */
  const focus = async () => {
    let id = null;
    try {
      id = (await screen.focus?.()) || null;
    } catch {}
    cancelled(signal);
    return id;
  };
  const typing = bound.some((s) => keyboard(s.action));
  const window = typing ? await focus() : null;
  if (typing && !window)
    throw Error(
      "Paused · Can’t check which window has focus here, so this typing can’t be checked.",
    );
  const patches = new Map(
    bound
      .filter((s) => review && pointer(s.action))
      .map((s) => [s, patch(s, bounds)]),
  );
  const look = (s) => read(screen.crop(patches.get(s), signal));
  const expected = new Map();
  for (const s of patches.keys()) expected.set(s, await look(s));
  // A target is restored only when the latest crop matches its captured crop.
  const shown = async (s) => same(await look(s), expected.get(s));

  // A display change invalidates every normalized point and crop in this batch.
  const display = async () => {
    if (!same(await read(screen.bounds()), bounds)) throw changed();
  };
  // Focus and occlusion come back once the user leaves the terminal.
  /**
   * Verify keyboard focus and every guarded pointer patch after the terminal
   * question has closed. A changed/covered target remains paused.
   */
  const restored = async () => {
    if (window && (await focus()) !== window) return false;
    for (const s of patches.keys()) if (!(await shown(s))) return false;
    return true;
  };
  const started = new Set();
  /**
   * A changed target before the mutating boundary is a hard failure. Only a
   * not-yet-started step after the first click/open may request re-targeting and
   * a new approval for the remaining batch.
   */
  const mismatch = (step) => {
    if (!later.has(step) || started.has(step)) return changed();
    return Object.assign(
      Error("Paused · The target changed after a click. Ask again."),
      { retarget: step },
    );
  };
  return {
    steps: bound,
    bounds,
    // Before every input of the approved batch. A thrown error with
    // `retarget` names the first step that needs a new approval.
    /**
     * Per-input approval check passed to the runner.
     * It first confirms the display has not changed, then requires the same
     * foreground window for keyboard actions or the captured patch for guarded
     * click/scroll events. A move is non-mutating and doesn't mark the target
     * as started, so it can safely precede the actual action.
     */
    async verify(step, method) {
      await display();
      const checkPatch = review && (method === "click" || method === "scroll");
      const ok = keyboard(step.action)
        ? (await focus()) === window
        : !checkPatch || (await shown(step));
      if (!ok) throw mismatch(step);
      // Moving onto a target sends nothing it could receive.
      if (method !== "move") started.add(step);
    },
    /**
     * Wait for the pre-approval screen to return before the runner sends input.
     * First reject an unreadable or same-as-CLI-terminal foreground window.
     * Then poll display, focus and guarded crops until restored or the patience
     * deadline expires; onWait fires once when the user first has to wait.
     */
    async ready({ patience = 15000, interval = 150, onWait }) {
      const deadline = Date.now() + patience;
      // Answering needs the terminal focused. If the typing would go to that
      // same window, it would reach the CLI's own input. If the answering
      // window can't be read, it may be that one.
      if (window) {
        const answered = await focus();
        if (!answered)
          throw Error(
            "Paused · Can’t check which window answered the prompt. Nothing was sent.",
          );
        if (answered === window)
          throw Error(
            "Paused · This would type into the terminal running Opensky. Nothing was sent.",
          );
      }
      for (let waited = false; ; waited = true) {
        cancelled(signal);
        await display();
        if (await restored()) return cancelled(signal);
        if (Date.now() >= deadline) throw changed();
        if (!waited) onWait?.();
        await sleep(interval);
      }
    },
  };
}

module.exports = { bindTarget, patch, keyboard };
