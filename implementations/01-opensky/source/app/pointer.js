/**
 * Coordinates temporary use of the operating system's one physical pointer.
 *
 * Pointer.borrow() waits until a drag is released, checks for new hand activity,
 * moves to an action target only briefly, invokes the caller's input once, and
 * restores the pointer while attempting to preserve movement made by the person
 * during the loan. The helper also coordinates platforms where an Electron
 * overlay must briefly disappear from screenshots.
 */
// Opensky shows its own pointer and leaves the person's mouse alone. macOS and
// Windows have one real pointer and send a click to whatever is under it. So
// Opensky borrows it for a few hundredths of a second and puts it back where
// the hand would have left it.
const { setTimeout: wait } = require("node:timers/promises");

// Windows browsers may process a wheel event twice if the pointer just arrived.
 // On Windows, Chrome and apps built like it can count a scroll twice when the
// pointer got there less than about 45 milliseconds before.
const wheelRest = 100;

/**
 * One-pointer loan manager around an injected platform driver.
 * cursor() and toScreen() must use matching coordinate spaces; delay() is
 * injectable so waiting, drag and hand-restoration behavior can be tested.
 */
class Pointer {
  constructor({ driver, cursor, toScreen = (p) => p, delay = wait }) {
    Object.assign(this, { driver, cursor, toScreen, delay });
  }
  // Never click in the middle of somebody's drag.
  /**
   * Wait for an existing mouse-button hold/drag to finish before borrowing.
   * Check takeover every 50 ms for at most 100 attempts (about five seconds);
   * never move the real pointer while a drag is still being held.
   */
  async free(check) {
    for (let i = 0; i < 100; i++) {
      await check();
      if (!this.driver.pressing?.()) return;
      await this.delay(50);
    }
    throw Error("Paused · You took control");
  }
  // `act` sends the input. It runs at most once, right after the last check.
  // `rest` is how long the pointer stays there first.
  /**
   * Borrow the real pointer for one guarded action.
   *
   * Save its home position, move to the OS-space target, optionally pin it
   * (Windows), wait for the app to observe the hover, then check Stop/hand input.
   * If the current pointer is no longer at the target, reposition and recheck
   * before invoking act() exactly once. finally always unpins and restores the
   * saved location adjusted by a plausible hand movement made during the loan.
   */
  async borrow(target, check, act, rest = 15) {
    await this.free(check);
    const home = this.cursor();
    const place = this.toScreen(target);
    // If a drag starts during the loan, let go immediately. Waiting for a
    // release here would keep the person's pointer pinned on Windows.
    const ready = async () => {
      await check();
      if (this.driver.pressing?.()) throw Error("Paused · You took control");
    };
    await this.driver.move(place);
    try {
      // Windows can keep it there, whatever the hand does.
      this.driver.pin?.(place);
      // Apps need a moment to notice what is under the pointer.
      await this.delay(rest);
      await ready();
      // A hand on the mouse may have moved it meanwhile. Moving again is safe.
      // The click itself says where it belongs.
      const now = this.cursor();
      if (now.x !== target.x || now.y !== target.y) {
        await this.driver.move(place);
        await ready();
      }
      await act(place);
      await this.delay(30);
    } finally {
      this.driver.unpin?.();
      const now = this.cursor();
      const hand = { x: now.x - target.x, y: now.y - target.y };
      // No hand gets that far in this time, or exactly back to where it
      // started. The position wasn't up to date.
      if (
        Math.hypot(hand.x, hand.y) > 200 ||
        (now.x === home.x && now.y === home.y)
      )
        hand.x = hand.y = 0;
      await this.driver.move(
        this.toScreen({
          x: Math.round(home.x + hand.x),
          y: Math.round(home.y + hand.y),
        }),
      );
    }
  }
}

// Opensky checks that nothing changed at a target before it clicks, and its own
// pointer is right there. macOS and Windows 11 leave it out of pictures of the
// screen. Windows 10 can't do that for a see-through window, so it fades there
// until the picture is taken.
/**
 * Hide an Opensky overlay window only while capturing an image on platforms
 * where the OS cannot exclude the overlay/pointer from screenshots.
 * Concurrent reads share one opacity-zero interval and the last completion
 * restores opacity to one, including when an image capture rejects.
 */
class Unseen {
  constructor({ win, needed, showing, delay = wait }) {
    Object.assign(this, { win, needed, showing, delay, reading: 0 });
  }
  /**
   * Run one capture with the bar hidden when this platform needs it.
   * Do not flicker a hidden/not-showing/destroyed window; otherwise wait 120 ms
   * for a fresh frame and restore only after all overlapping reads complete.
   */
  async read(picture) {
    if (!this.needed || !this.showing() || this.win.isDestroyed())
      return picture();
    if (!this.reading++) this.win.setOpacity(0);
    try {
      // A shared screen sends 24 pictures a second. Wait for a fresh one.
      await this.delay(120);
      return await picture();
    } finally {
      if (!--this.reading && !this.win.isDestroyed()) this.win.setOpacity(1);
    }
  }
}

// Use the driver's coordinate space. Grid 1000 is the last pixel of this
// display, even when a different display starts immediately beside it.
/**
 * Convert a normalized action point to the driver's screen coordinate system.
 * Grid 1000 maps to the final pixel inside the selected display, including
 * displays with a non-zero/negative origin in the larger desktop layout.
 */
function gridPoint(bounds, { x, y }) {
  const offset = (value, extent) =>
    Math.min(extent - 1, Math.round((value * extent) / 1000));
  return {
    x: bounds.x + offset(x, bounds.width),
    y: bounds.y + offset(y, bounds.height),
  };
}

module.exports = { Pointer, Unseen, gridPoint, wheelRest };
