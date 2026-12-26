/**
 * Model-facing zoom schema and one-use close-up inspection lifecycle.
 *
 * Only providers exposing a request/response zoom callback receive the zoom
 * instruction. This module accepts a zoom request only as a separate tool
 * batch, uses one previously observed full-screen frame, and limits the number
 * of close-ups. The executor itself never dispatches a zoom action.
 */
// Only request/response vision connections can return a close-up as their
// next (and only) image. The executor never accepts a zoom action.
const { validate, modelTool, modelSteps } = require("./commands");

const zoomInstructions =
  ' If a small target is unclear, inspect it first. Use zoom alone in steps, for example [{"action":"zoom","x":400,"y":300,"w":200,"h":150,"effect":"none"}]. Give the top left and size as whole numbers on the 0–1000 full screen. Keep w and h between 10 and 500 and the rectangle inside the screen. This only reads the screen. At most three close-ups per request.';
const detailPrompt =
  "Close-up only. Use 0 to 1000 across this image, starting at its top left. Ignore earlier coordinates. Answer, give ONE action at a point in this image, or wait to return to the full screen. Never guess.";
const fullPrompt = "Full screen again. Use full-screen coordinates.";
const outdatedPrompt =
  "That part of the screen changed in the meantime, so there is no close-up. This is the full screen now. Decide again from it without the same close-up. Use full-screen coordinates.";
// Add the zoom action to the provider tool schema only when a zoom callback exists.
const desktopTool = (client) =>
  modelTool(client, typeof client.zoom === "function" ? zoomInstructions : "");

/**
 * Validate a normalized 0..1000 crop rectangle.
 * All four fields must be integers; width/height must be 10..500 and the
 * rectangle must remain inside the full-screen grid.
 */
function validRegion(region) {
  const { x, y, w, h } = region ?? {};
  return (
    [x, y, w, h].every(Number.isInteger) &&
    x >= 0 &&
    y >= 0 &&
    w >= 10 &&
    h >= 10 &&
    w <= 500 &&
    h <= 500 &&
    x + w <= 1000 &&
    y + h <= 1000
  );
}

/**
 * Check that a value is a small accepted JPEG/PNG base64 data URL.
 * This is a cheap shape check before decoding; it does not prove the image is
 * fresh or corresponds to a requested screen region.
 */
const inline = (image) =>
  typeof image === "string" &&
  (image.length - image.indexOf(",") - 1) % 4 === 0 &&
  /^data:image\/(?:jpeg|pn+);base64,[a-zA-Z0-9+/]+={0,2}$/.test(image);

// Both crop edges round inwards, each by less than one pixel. Test them
// separately, since their combined rounding error can approach two pixels.
const epsilon = 1e-8;
/**
 * Verify that the crop region returned by the capture backend corresponds to
 * the requested normalized rectangle, allowing only inward pixel-rounding
 * error on each edge. Horizontal/vertical comparisons are independent.
 */
function matchesCrop(box, region, bounds) {
  if (!region) return false;
  return [
    ["x", "w", bounds?.width],
    ["y", "h", bounds?.height],
  ].every(([start, size, length]) => {
    if (bounds && (!Number.isSafeInteger(length) || length <= 0)) return false;
    const edge = region[start];
    const span = region[size];
    if (!Number.isFinite(edge) || !Number.isFinite(span) || span <= 0)
      return false;
    const tolerance = length === undefined ? 2 : 1000 / length;
    const leading = edge - box[start];
    const trailing = edge + box[size] - (edge + span);
    return [leading, trailing].every(
      (delta) => delta >= -epsilon && delta < tolerance + epsilon,
    );
  });
}

// Fractional coordinates are intentional. Round once, in the desktop driver.
// A crop's right and bottom edges are exclusive. Never let a point fall just
// outside the area that was sent, including on a scaled display.
/**
 * Check a translated point remains within the crop's exclusive right/bottom
 * edges. With known display dimensions, validate the rounded logical pixel too
 * so a high-DPI subpixel point cannot round outside the captured crop.
 */
function inside(value, start, size, length) {
  // The input driver rounds to a logical pixel. Check that pixel too,
  // especially on a high-DPI monitor where the crop can be subpixel.
  if (length === undefined) return value < start + size;
  if (!Number.isSafeInteger(length) || length <= 0) return false;
  const pixel = Math.round((value * length) / 1000);
  return (
    pixel >= (start * length) / 1000 - epsilon &&
    pixel < ((start + size) * length) / 1000 - epsilon
  );
}
/**
 * Translate one action from close-up-image coordinates back to full-screen
 * normalized coordinates. Only move/click/double/right-click/label and visual
 * marks are supported; waits pass through. Marks are clipped to the full grid.
 */
function translate(step, crop, bounds) {
  if (step.action === "wait") return step;
  const { x, y, w, h } = crop;
  const mark = ["box", "line"].includes(step.action);
  if (
    !mark &&
    !["move", "click", "double_click", "right_click", "label"].includes(
      step.action,
    )
  )
    throw Error("Unsupported action");
  if (![step.x, step.y].every(Number.isFinite)) throw Error("Invalid position");
  const point = {
    ...step,
    x: x + (step.x * w) / 1000,
    y: y + (step.y * h) / 1000,
  };
  if (mark) {
    point.w = Math.min((step.w * w) / 1000, 1000 - point.x);
    point.h = Math.min((step.h * h) / 1000, 1000 - point.y);
  } else if (
    !inside(point.x, x, w, bounds?.width) ||
    !inside(point.y, y, h, bounds?.height)
  ) {
    throw Error("Invalid position");
  }
  return point;
}

/**
 * Holds the current screenshot binding and at most three close-up inspections.
 * Each read consumes the prior one-use action binding; a close-up result must
 * be a distinct image/frame and its actual crop region is verified before the
 * model sees it. A close-up action is translated and sent through the bound
 * full-screen Guard dispatcher, never through a separate unguarded executor.
 */
class View {
  #client;
  #source;
  #run;
  #bounds;
  #last;

  /** Store the provider/Guard client and initialize the per-request zoom count. */
  constructor(client) {
    this.#client = client;
    this.count = 0;
  }

  /**
   * Read a full frame or one detailed crop for the current request.
   *
   * Drop the previous one-use binding first. A requested close-up requires the
   * original full-screen data URL and invokes client.zoom(); an outdated target
   * falls back to a fresh full-screen frame with an explicit prompt. Validate
   * returned image/frame distinction and crop geometry, associate the image
   * with client.observe(), then create the next bound action dispatcher.
   */
  async read(current, box) {
    const client = this.#client;
    // Drop the previous one-use binding before requesting any new image.
    const bound = this.#run;
    this.#run = null;
    this.#bounds = null;
    const source = this.#source;
    this.#source = null;
    if (!current()) return;
    let frame, image, region, shot, outdated;
    if (box) {
      if (!inline(source)) throw Error("Missing screen image.");
      try {
        shot = await client.zoom(box, source, bound);
      } catch (error) {
        // Nothing was sent. A page that moves on while the AI thinks is no
        // reason to end the request, but it never gets an outdated close-up.
        if (!error?.outdated) throw error;
        outdated = true;
        box = undefined;
      }
      if (!current()) return;
    }
    if (box) {
      if (
        !inline(shot?.image) ||
        !inline(shot.frame) ||
        shot.image === shot.frame ||
        shot.image === source
      )
        throw Error("Missing screen image.");
      ({ frame, image, region } = shot);
      this.#bounds = shot.bounds;
      if (!matchesCrop(box, region, this.#bounds))
        throw Error("Invalid region");
    } else {
      image = frame = await client.frame();
      if (!current()) return;
      if ((client.bind && !frame) || (client.zoom && !inline(frame)))
        throw Error("Missing screen image.");
    }
    const hint = client.observe && (await client.observe(frame, !box));
    if (!current()) return;
    this.#run = client.bind ? client.bind(frame) : (steps) => client.act(steps);
    if (typeof this.#run !== "function")
      throw Error("Paused · The target changed. Ask again.");
    if (!box && client.zoom) this.#source = frame;
    const prompt = box
      ? detailPrompt
      : outdated
        ? outdatedPrompt
        : this.region
          ? fullPrompt
          : "";
    this.region = region;
    // Full-screen control hints belong only with full-screen pictures.
    return { image, prompt, hint: box ? "" : hint };
  }

  /**
   * Resolve a provider tool batch into either a local zoom request or validated
   * action steps. Zoom must be a single effect:none step, on a full-screen view,
   * with a valid region and fewer than three prior close-ups. Actions produced
   * from a close-up must be one step and are translated back into full-screen
   * coordinates before normal command validation.
   */
  resolve(batch) {
    if (Array.isArray(batch) && batch.some((s) => s?.action === "zoom")) {
      const step = batch[0];
      if (
        batch.length !== 1 ||
        this.region ||
        !this.#source ||
        this.count >= 3 ||
        step.effect !== "none" ||
        Object.keys(step).some(
          (k) => !["action", "x", "y", "w", "h", "effect"].includes(k),
        ) ||
        !validRegion(step)
      )
        throw Error("Invalid region");
      this.count++;
      const { x, y, w, h } = step;
      return { box: { x, y, w, h } };
    }
    const checked = modelSteps(
      batch,
      this.#client,
      this.region ? null : this.#run,
    );
    if (!this.region) return { steps: checked };
    if (checked.length !== 1) throw Error("Unsupported action");
    return {
      steps: validate([translate(checked[0], this.region, this.#bounds)]),
    };
  }

  // Preserve Guard/reference comparison semantics when a zoom frame is active.
  forComparison(steps) {
    return this.#run?.forComparison?.(steps) ?? steps;
  }

  // Whether those steps may come again, because they werengt sent. See lookAgain
  // in guard.js.
  // Expose whether the previous bound dispatcher sent no native action.
  get unsent() {
    return !!this.#last?.unsent?.();
  }

  /**
   * Consume the current one-use dispatcher and hand it the validated actions.
   * Clear the screenshot source/binding before invoking so it cannot be replayed
   * after success, error or a late model response.
   */
  act(steps) {
    const run = this.#run;
    this.#run = this.#source = null;
    if (typeof run !== "function")
      throw Error("Paused · The target changed. Ask again.");
    this.#last = run;
    return run(steps);
  }
}

module.exports = { View, desktopTool, validRegion, zoomInstructions };
