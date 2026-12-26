/**
 * Computes the compact/floating bar rectangle and preserves its chosen anchor
 * while details expand or shrink. It also classifies display/work-area changes
 * so the main process can distinguish a taskbar/Dock reservation change from
 * a true monitor geometry, scale or rotation change.
 */
 // The bar at rest. It only grows when there is something to show.
const compact = { width: 240, height: 42 };

// Keep the bar's top center as its anchor. A panel that grows near a
// display edge may have to shift, but closing it should undo that shift.
// Dragging either size establishes a new anchor on the current display.
/**
 * Stateful bar size/position manager. The top-center remains the anchor while
 * height/width changes; a manual drag establishes a new anchor for that display.
 */
class BarBounds {
  constructor(now = () => performance.now()) {
    this.now = now;
    this.since = -Infinity;
  }

  // For a moment after the bar appears, X11 can report the corner of the screen.
  // Nobody can have dragged it there yet. Fit it first, in case they did before.
  // Remember show time so transient X11 corner geometry can be corrected.
  appeared() {
    this.since = this.now();
  }

  // At fractional scale Electron can report a larger size than we set.
  /**
   * Fit the bar to the display/work area that contains its reported bounds.
   * Within the first 500 ms after appearance use last known geometry to avoid
   * transient corner reports; if the bar is now outside every display, place
   * it on the primary display's work area.
   */
  fit(screen, reported, size = this.last ?? reported) {
    const current = this.now() - this.since < 500 ? this.last : reported;
    const { bounds, workArea } = screen.getDisplayMatching(current);
    // Electron can return a display even when the bar's screen is gone.
    if (
      current.x + current.width <= bounds.x ||
      current.y + current.height <= bounds.y ||
      current.x >= bounds.x + bounds.width ||
      current.y >= bounds.y + bounds.height
    )
      return this.place(screen.getPrimaryDisplay().workArea, null, size);
    return this.place(workArea, current, size);
  }

  // Where to open the bar on the display in use. Null keeps it where it is,
  // because the person put it there.
  /**
   * Restore the bar to its remembered anchor when it was not manually dragged.
   * Return null when the user positioned it elsewhere, preserving that choice.
   */
  open(workArea, current) {
    const { last } = this;
    if (this.dragged || !last || current.x !== last.x || current.y !== last.y)
      return null;
    return this.place(workArea, null, last);
  }

  // Where the bar hangs, for a sheet that should line up with it.
  anchor() {
    return this.last && { center: this.center, top: this.last.y };
  }

  /**
   * Clamp the requested bar size to the work area, update its anchor when the
   * current rectangle was manually moved, and return the final on-screen bounds.
   */
  place(area, current, size = compact) {
    const within = (value, low, high) =>
      Math.min(high, Math.max(low, Math.ceil(value)));
    const width = within(size.width, 180, Math.min(area.width, 480));
    const height = within(size.height, compact.height, area.height - 24);
    if (!current) {
      this.center = area.x + area.width / 2;
      this.top = area.y + 7;
      this.dragged = false;
    } else if (current.x !== this.last?.x || current.y !== this.last?.y) {
      this.center = current.x + (this.last?.width ?? current.width) / 2;
      this.top = current.y;
      this.dragged = true;
    }
    const x = Math.max(
      area.x,
      Math.min(
        Math.round(this.center - width / 2),
        area.x + area.width - width,
      ),
    );
    const y = Math.max(
      area.y,
      Math.min(this.top, area.y + area.height - height),
    );
    this.last = { x, y, width, height };
    return this.last;
  }
}
// Windows makes no window lower than a title bar on the main display, also on a
// display with a smaller scale. The bar would get a strip below it there that
// nobody sees and that still takes clicks. Electron rounds up by one.
/**
 * Trim Windows' extra title-bar/resize strip on a high-DPI display.
 * Electron can leave a one-pixel rounding allowance; use the native resize
 * callback with physical-pixel dimensions and do nothing when already fitted.
 */
function trim(bar, { width, height }, scaleFactor, resize) {
  if (bar.getBounds().height <= height + 1) return;
  resize(
    bar.getNativeWindowHandle(),
    Math.ceil(width * scaleFactor),
    Math.ceil(height * scaleFactor),
  );
}
// The Dock or the taskbar took or gave back some room, for example for the icon
// of an app that just opened. Nothing on the display moved, so clicks still
// land where they should.
/**
 * Classify a display metrics notification as work-area-only (Dock/taskbar room
 * changed) rather than a geometry/display change. Empty metrics are not trusted.
 */
const onlyRoom = (metrics) =>
  Array.isArray(metrics) &&
  metrics.length > 0 &&
  metrics.every((metric) => metric === "workArea");

// macOS can report an HDR change without naming a changed metric. Compare
// the actual layout, including the primary display, before trusting that.
/**
 * Serialize valid display bounds, scale and rotation for stable layout comparison.
 * Reject invalid/non-finite/zero-sized display descriptions.
 */
function geometry({ bounds, scaleFactor, rotation }) {
  const { x, y, width, height } = bounds;
  if (
    ![x, y, width, height, scaleFactor, rotation].every(Number.isFinite) ||
    width <= 0 ||
    height <= 0 ||
    scaleFactor <= 0
  )
    return null;
  return [x, y, width, height, scaleFactor, rotation].join(",");
}

/**
 * Snapshot the complete monitor layout, including primary display identity.
 * Any duplicate/invalid display ID or inaccessible primary display yields null.
 */
function layout(screen) {
  try {
    const primary = screen.getPrimaryDisplay();
    const displays = new Map();
    for (const display of screen.getAllDisplays()) {
      const { id } = display;
      const frame = geometry(display);
      if (
        !frame ||
        !Number.isSafeInteger(id) ||
        id === -1 ||
        id === -10 ||
        displays.has(id)
      )
        return null;
      displays.set(id, frame);
    }
    if (displays.get(primary.id) !== geometry(primary)) return null;
    return { primary: primary.id, displays };
  } catch {
    return null;
  }
}

/**
 * Create a display-metrics event classifier.
 * Non-Mac platforms accept only work-area-only changes. macOS compares complete
 * before/after display layouts and accepts only a change confined to the
 * supplied display's work area.
 */
function watchDisplays(screen, mac) {
  let previous = mac && layout(screen);
  return (display, metrics) => {
    if (!mac) return onlyRoom(metrics);
    const before = previous;
    const after = (previous = layout(screen));
    if (
      !Array.isArray(metrics) ||
      (metrics.length && !onlyRoom(metrics)) ||
      !before ||
      !after ||
      before.primary !== after.primary ||
      before.displays.size !== after.displays.size ||
      !display?.bounds ||
      after.displays.get(display.id) !== geometry(display)
    )
      return false;
    for (const [id, frame] of before.displays)
      if (after.displays.get(id) !== frame) return false;
    return true;
  };
}
module.exports = { compact, BarBounds, trim, onlyRoom, watchDisplays };
