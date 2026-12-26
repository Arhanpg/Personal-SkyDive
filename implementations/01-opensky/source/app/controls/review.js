/**
 * Desktop approval-review window and local screen-comparison utilities.
 *
 * Builds a separate, non-focusable Electron panel for a proposed guarded
 * action, displays a locally captured target preview and the action summary,
 * then accepts only trusted IPC from that panel, an exact registered shortcut
 * or the caller-provided spoken-answer listener. The review is not complete
 * until the details have been read to the bottom and a short post-render settle
 * interval has elapsed.
 *
 * The same module also exports pixel-region comparison helpers used by Guard
 * to verify that a target has not changed between observation, approval and
 * dispatch. It does not execute the proposed mouse/keyboard action itself.
 */
const path = require("node:path");
const {
  BrowserWindow,
  ipcMain,
  globalShortcut,
  screen,
  nativeImage,
} = require("electron");
const { question } = require("./question");
const { clickPatch } = require("./map");
const { everywhere, onTop } = require("../visibility");

// Compare the same patch of the proposed and current view. This catches a
// moving target even when the app offers no usable accessibility metadata.
// `area` is the place that gets the keys, in thousandths of the screen like a
// step. Its edge is included, where a ring or a warning would be drawn.
const edge = 4;
/**
 * Choose the pixel rectangle that must remain stable for this action.
 * Keyboard-field actions use the supplied normalized field area plus a 4-pixel
 * border; ordinary click-like actions use the fixed clickPatch around the
 * requested 0..1000 coordinate. Non-click steps without a field area have no
 * local patch and therefore fall back to other focus/window checks.
 */
function placeOf({ width, height }, step, area) {
  if (area) {
    const left = Math.max(0, Math.floor((area.x * width) / 1000) - edge),
      top = Math.max(0, Math.floor((area.y * height) / 1000) - edge);
    const right = Math.ceil(((area.x + area.w) * width) / 1000) + edge,
      bottom = Math.ceil(((area.y + area.h) * height) / 1000) + edge;
    return {
      x: left,
      y: top,
      width: Math.min(width, right) - left,
      height: Math.min(height, bottom) - top,
    };
  }
  return step.action.includes("click")
    ? around({ width, height }, step, clickPatch)
    : null;
}
// A patch of this size with the point in its middle, as far as the edges allow.
/**
 * Place a fixed-size patch around a normalized point while keeping the entire
 * rectangle on screen. The patch shrinks only when the screen itself is smaller.
 */
function around({ width, height }, { x, y }, patch) {
  const w = Math.min(patch.width, width),
    h = Math.min(patch.height, height);
  const at = (middle, length, most) =>
    Math.min(most - length, Math.max(0, Math.round(middle - length / 2)));
  return {
    x: at((x * width) / 1000, w, width),
    y: at((y * height) / 1000, h, height),
    width: w,
    height: h,
  };
}
/**
 * Decode a captured data URL and crop the locally relevant region.
 * When marker is provided, update its coordinates relative to the crop so the
 * preload panel can draw the target ring. Invalid/empty screenshots throw.
 */
function region(frame, step, marker, area) {
  const image = nativeImage.createFromDataURL(frame);
  const { width, height } = image.getSize();
  if (!width || !height) throw Error("Cannot check the current screen.");
  const place = placeOf({ width, height }, step, area);
  if (!place) return image;
  if (marker) {
    marker.x =
      Math.min(width - 1, Math.round((step.x * width) / 1000)) - place.x;
    marker.y =
      Math.min(height - 1, Math.round((step.y * height) / 1000)) - place.y;
  }
  return image.crop(place);
}
// A text box is small, so it gets what a click's patch gets.
const few = 78;
/**
 * Compare the same target/field patch across two screenshot data URLs.
 * A missing image, changed dimensions or excessive pixel differences is false.
 * Small JPEG noise and a few caret pixels are tolerated; identical non-empty
 * data URLs are a fast success.
 */
function patchMatches(old, current, step, area) {
  if (!old || !current) return false;
  if (old === current) return !nativeImage.createFromDataURL(old).isEmpty();
  const a = region(old, step, null, area),
    b = region(current, step, null, area);
  const size = a.getSize(),
    other = b.getSize();
  if (size.width !== other.width || size.height !== other.height) return false;
  const first = a.toBitmap(),
    second = b.toBitmap();
  if (!first.length || first.length !== second.length) return false;
  // Ignore small JPEG fluctuations and a blinking caret, not a new button.
  let different = 0;
  const limit = Math.min(
    320,
    Math.max(area ? few : 0, Math.ceil((first.length / 4) * 0.003)),
  );
  for (let i = 0; i < first.length; i += 4)
    if (differs(first, second, i) && ++different > limit) return false;
  return true;
}
// RGB Manhattan distance at one RGBA pixel; alpha is not part of the comparison.
const apart = (a, b, i) =>
  Math.abs(a[i] - b[i]) +
  Math.abs(a[i + 1] - b[i + 1]) +
  Math.abs(a[i + 2] - b[i + 2]);
const differs = (a, b, i) => apart(a, b, i) > 84;

// A game, a video or a lively page never stands still, so its picture can't stay
// the same. Give the returned function one picture after the other. It answers
// null if the place came to rest, as it does after a notification slid in, and
// undefined if it needs another picture. Otherwise it tells what can still be
// compared:
// `spot` is the inside of the control or text box. Without one, it's what is
// right at the pointer. `rest` is everything that stood still meanwhile.
// `itself` means that the spot moves too, such as a button that glows.
const small = { width: 32, height: 16 };
const block = 8;
/**
 * Observe a sequence of three-frame groups to distinguish a lively/animated
 * surface from a stable one and isolate the part of the target that moves.
 *
 * Each call to the returned function consumes the next screenshot. It returns
 * undefined while evidence is incomplete, null when the region has settled or
 * the images are invalid, and after repeated lively evidence returns comparison
 * helpers for the moving target ("spot") and stationary remainder ("rest").
 * The caller uses these helpers to avoid mistaking animation for target change.
 */
function movement(step, area, box) {
  let size, place, inSpot, limit, first, second;
  let rounds = 0,
    lively = 0,
    itself = false;
  const moved = new Set();
  /**
   * Decode one frame, fix the comparison crop on the first valid image and
   * compute the inner target spot. Later frames must have identical dimensions
   * so every pixel index still refers to the same screen position.
   */
  const pixels = (frame) => {
    if (!frame) return null;
    const image = nativeImage.createFromDataURL(frame);
    const { width, height } = image.getSize();
    if (!width || !height) return null;
    if (!size) {
      size = { width, height };
      place = placeOf(size, step, area);
      if (!place) return null;
      const spot = box ? inside(size, box) : around(size, step, small);
      const right = spot.x + spot.width,
        bottom = spot.y + spot.height;
      inSpot = (i) => {
        const x = place.x + (i % place.width),
          y = place.y + Math.floor(i / place.width);
        return x >= spot.x && x < right && y >= spot.y && y < bottom;
      };
      let own = 0;
      for (let i = 0; i < place.width * place.height; i++) if (inSpot(i)) own++;
      if (!own) return null;
      // A cursor can blink in a text box, but not on a button.
      limit = area ? few : Math.min(few, Math.ceil(own * 0.05));
    }
    if (!place || width !== size.width || height !== size.height) return null;
    return image.crop(place).toBitmap();
  };
  // Map a crop pixel to an 8×8 block for the stationary/moving block mask.
  const blockOf = (i) =>
    Math.floor(i / place.width / block) * place.width +
    Math.floor((i % place.width) / block);
  /**
   * Compare only pixels selected by counts(), allowing at most most changed
   * pixels. Used later for target-only and stationary-rest comparisons.
   */
  const same = (old, now, counts, most) => {
    const [a, b] = [pixels(old), pixels(now)];
    if (!a || !b) return false;
    let different = 0;
    for (let i = 0; i < a.length / 4; i++)
      if (counts(i) && differs(a, b, i * 4) && ++different > most) return false;
    return true;
  };
  return (frame) => {
    const now = pixels(frame);
    if (!now) return null;
    // Three pictures make a round, and the last one starts the next.
    if (!first || !second) {
      if (first) second = now;
      else first = now;
      return undefined;
    }
    let any = 0,
      all = 0,
      own = 0;
    for (let i = 0; i < now.length / 4; i++) {
      const gap = Math.max(
        apart(first, second, i * 4),
        apart(second, now, i * 4),
      );
      if (gap) any++;
      if (gap <= 8) continue;
      moved.add(blockOf(i));
      all++;
      if (inSpot(i)) own++;
    }
    first = now;
    second = null;
    rounds++;
    if (!any) return null;
    if (all > few) lively++;
    itself ||= own > limit;
    // Something that swings back looks almost the same for a moment, so one calm
    // round is fine.
    if (rounds - lively > 1) return null;
    if (lively < 3) return undefined;
    return {
      itself,
      spot: (old, now) => same(old, now, inSpot, limit),
      rest: (old, now) => same(old, now, (i) => !moved.has(blockOf(i)), few),
    };
  };
}
// Without its edge and its round corners, where the page behind it shows.
/**
 * Shrink a normalized field rectangle inward to avoid its border, rounded
 * corners and page content showing through the edge of the focus ring.
 */
function inside(size, { x, y, w, h }) {
  const width = (w * size.width) / 1000,
    height = (h * size.height) / 1000;
  const trim = Math.min(width, height) * 0.15;
  return {
    x: (x * size.width) / 1000 + trim,
    y: (y * size.height) / 1000 + trim,
    width: width - 2 * trim,
    height: height - 2 * trim,
  };
}
// Whether typing left something in this box. In a large one, a short sentence
// changes fewer pixels than patchMatches lets through. It's always wider than
// the blinking cursor though, by at least 1.5 pixels for each letter. It's also
// at least two pixels high, even on a large screen, and never right at the upper
// or lower edge. A line or a ring is drawn there when a box gets the keyboard.
/**
 * Decide whether typed text visibly appeared in the intended field.
 * Compares a vertical interior band of the field, requires text-length-scaled
 * evidence across columns (and normally multiple rows), and treats punctuation-
 * only strings separately because a dash/period can be only one pixel high.
 * A blink/caret-sized change alone is insufficient.
 */
function leftText(old, current, area, text) {
  if (!old || !current || old === current) return false;
  const step = { action: "type" };
  // Signs such as a dash can be as thin as a line.
  const thin = !/[\p{L}\p{N}]/u.test(text);
  if (thin && !patchMatches(old, current, step, area)) return true;
  const a = region(old, step, null, area),
    b = region(current, step, null, area);
  const { width, height } = a.getSize(),
    other = b.getSize();
  if (width !== other.width || height !== other.height) return false;
  const full = nativeImage.createFromDataURL(old).getSize();
  const y = (area.y * full.height) / 1000 - placeOf(full, step, area).y,
    h = (area.h * full.height) / 1000;
  const trim = thin ? -edge : Math.min(3, Math.floor(h * 0.15));
  const top = Math.max(0, Math.floor(y) + trim),
    bottom = Math.min(height, Math.ceil(y + h) - trim);
  const first = a.toBitmap(),
    second = b.toBitmap();
  const letters = [...text.replace(/\s/g, "")].length;
  const wide = Math.max(4, Math.min(40, letters * 1.5, width / 2));
  const columns = new Set(),
    rows = new Set();
  for (let i = top * width * 4; i < bottom * width * 4; i += 4)
    if (differs(first, second, i)) {
      columns.add((i / 4) % width);
      rows.add(Math.floor(i / 4 / width));
      if (columns.size >= wide && (thin || rows.size > 1)) return true;
    }
  return false;
}

let pending,
  counter = 0;
const shortcut = "CommandOrControl+Shift+Enter";
const width = 352;
const wait = 24000;
// A click that was already on its way shouldn't answer a new question.
const settle = 400;

/**
 * Prepare the image preview shown beside the approval question.
 * Clicks crop around the exact target and return a marker for the ring; a
 * copy_region request crops the selected area and scales it into a compact
 * preview. Other actions do not need an image preview.
 */
function pictureOf(step, frame, item) {
  if (step.action.includes("click")) {
    const marker = {};
    const picture = region(frame, step, marker).toDataURL();
    // Ring the whole control when its size is known.
    if (item) {
      const size = nativeImage.createFromDataURL(frame).getSize();
      marker.w = (item.w * size.width) / 1000 || 0;
      marker.h = (item.h * size.height) / 1000 || 0;
    }
    return { picture, marker };
  }
  if (step.action !== "copy_region") return {};
  const image = region(frame, step),
    size = image.getSize();
  const picture = image
    .crop({
      x: Math.floor((size.width * step.x) / 1000),
      y: Math.floor((size.height * step.y) / 1000),
      width: Math.max(1, Math.floor((size.width * step.w) / 1000)),
      height: Math.max(1, Math.floor((size.height * step.h) / 1000)),
    })
    .resize(
      size.width * step.w > size.height * step.h
        ? { width: 320 }
        : { height: 180 },
    )
    .toDataURL();
  return { picture };
}

/**
 * Open one approval panel and resolve only after an authorized Allow/Cancel/
 * Stop decision. One panel can be pending at a time and is bound to the
 * request's AbortSignal.
 *
 * The content includes the locally generated question, sanitized preview and
 * exact action summary. It is protected from screen capture, kept above other
 * windows and prevented from navigating/opening external pages. The detail
 * text must be scrolled to its end and then remain visible for 400 ms before a
 * positive answer is accepted.
 *
 * Input routes are deliberately distinct: trusted panel button IPC; registered
 * Command/Ctrl+Shift+Enter shortcut (which pages long text until read); or the
 * injected voice listener only when question() permits voice for this action.
 */
function approve(
  proposal,
  tr,
  {
    locale = "en",
    display,
    anchor,
    globalKeys = true,
    listen,
    onClick,
    onShortcut,
    onVisible,
    onEnd,
    onStop,
  } = {},
) {
  const { step, frame, signal } = proposal;
  if (signal.aborted || pending) return Promise.resolve(false);
  const mac = process.platform === "darwin";
  const keys = globalKeys ? (mac ? "⌘ ⇧ Return" : "Ctrl + Shift + Enter") : "";
  const words = question(proposal, tr, { voice: !!listen, keys });
  const { picture, marker } = pictureOf(step, frame, proposal.item);
  return new Promise((resolve) => {
    const { workArea } = display || screen.getPrimaryDisplay();
    const { x, y, height } = workArea;
    // Drop down from the bar, so the question looks like part of it.
    const center = anchor?.center ?? x + workArea.width / 2;
    const top = anchor?.top ?? y + 7;
    const panel = new BrowserWindow({
      focusable: false,
      frame: false,
      transparent: true,
      resizable: false,
      hasShadow: mac,
      show: false,
      skipTaskbar: true,
      alwaysOnTop: true,
      width,
      height: 200,
      x: Math.round(
        Math.max(x, Math.min(center - width / 2, x + workArea.width - width)),
      ),
      y: Math.round(top),
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        // The hidden panel must decode the preview before it can be shown.
        backgroundThrottling: false,
        preload: path.join(__dirname, "review-preload.js"),
      },
    });
    let registered = false,
      ready = 0,
      read = false,
      turned,
      voice;
    // Only the review panel's main frame can answer or update its read state.
    const trusted = (event) =>
      !panel.isDestroyed() &&
      event.sender === panel.webContents &&
      event.senderFrame === panel.webContents.mainFrame;
    /**
     * Consume one trusted button answer. Stop cancels the request and notifies
     * the higher-level caller; Cancel rejects; Allow is deferred until the
     * detail text has been read and the 400-ms settle period has elapsed.
     */
    const respond = (event, answer) => {
      if (!trusted(event)) return;
      onClick?.(answer === true);
      if (answer === "stop") {
        finish(false, "stop");
        onStop?.();
      } else if (answer !== true) finish(false, "no");
      else if (read && performance.now() - ready >= settle)
        finish(true, "allow");
    };
    // The panel reports this only after its detail scroller reaches the end.
    const reached = (event) => {
      if (trusted(event)) read = true;
    };
    /**
     * Finish sizing/positioning the initially hidden panel after its DOM has
     * measured the question. Only then show it inactive and start shortcut/
     * voice input so the prompt cannot be answered before it is visible.
     */
    const painted = (event, size) => {
      if (!trusted(event) || ready || pending !== panel) return;
      const tall = Math.min(
        height - 24,
        Math.max(120, Number.isFinite(size) ? Math.ceil(size) : 200),
      );
      panel.setBounds({
        ...panel.getBounds(),
        width,
        height: tall,
        y: Math.round(Math.max(y, Math.min(top, y + height - tall))),
      });
      onVisible?.(true);
      panel.showInactive();
      ready = performance.now();
      registered =
        globalKeys &&
        globalShortcut.register(shortcut, () => {
          if (pending !== panel || signal.aborted) return;
          onShortcut?.();
          // In a long text the keys turn the page first. Keys that are held
          // down repeat, and that never allows what nobody has read.
          const now = performance.now();
          const repeats = now - turned < 1000;
          if (!read || repeats) turned = now;
          if (!read) panel.webContents.send("page");
          else if (!repeats) finish(true, "allow");
        });
      // Start after the question is on screen. Only a whole “Allow” counts,
      // and paying, deleting and running commands can’t be allowed this way.
      if (listen)
        voice = listen({
          words: { yes: words.yes, no: words.no },
          answer: (yes) => {
            if (pending !== panel) return;
            if (!yes) finish(false, "no");
            else if (words.spoken && read) finish(true, "allow");
          },
          level: (value) =>
            panel.isDestroyed() || panel.webContents.send("level", value),
        });
    };
    /**
     * Single settlement/cleanup path for every answer, cancel, timeout and
     * renderer/window failure. Unregister IPC/listeners/shortcut, close voice,
     * destroy the panel, notify visibility/end callbacks and resolve true only
     * when an Allow was received after read+settle and before abort.
     */
    const finish = (answer = false, why = "gone") => {
      if (pending !== panel) return;
      pending = null;
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      ipcMain.off("opensky:review", respond);
      ipcMain.off("opensky:painted", painted);
      ipcMain.off("opensky:read", reached);
      if (registered) globalShortcut.unregister(shortcut);
      voice?.close();
      if (!panel.isDestroyed()) panel.destroy();
      if (ready) onVisible?.(false);
      const allowed = answer && !!ready && !signal.aborted;
      onEnd?.(allowed ? "allow" : why, words);
      resolve(allowed);
    };
    // Normalize window close, navigation, preload and render crashes to rejection.
    const cancel = () => finish(false);
    pending = panel;
    counter++;
    const timer = setTimeout(() => finish(false, "timeout"), wait);
    signal.addEventListener("abort", cancel, { once: true });
    ipcMain.on("opensky:review", respond);
    ipcMain.on("opensky:painted", painted);
    ipcMain.on("opensky:read", reached);
    panel.webContents.once("preload-error", cancel);
    panel.on("closed", cancel);
    panel.webContents.once("render-process-gone", cancel);
    panel.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    panel.webContents.on("will-navigate", (e) => e.preventDefault());
    // Ask Electron/OS to exclude this review surface from ordinary screen capture.
    panel.setContentProtection(true);
    onTop(panel);
    everywhere(panel);
    // Load local packaged UI only; the webContents navigation guard rejects URLs.
    panel
      .loadFile(path.join(__dirname, "review.html"))
      .then(() => {
        if (pending !== panel) return;
        panel.webContents.send("proposal", {
          ...words,
          locale,
          picture,
          marker,
          platform: process.platform,
          waiting: tr("Waiting for you"),
          stop: tr("Stop"),
          scroll: keys
            ? tr("Scroll to the end first, or press {keys}", { keys })
            : tr("Scroll to the end first"),
        });
      })
      .catch(cancel);
  });
}
module.exports = {
  approve,
  patchMatches,
  leftText,
  movement,
  reviewing: () => !!pending,
  reviewCount: () => counter,
};
