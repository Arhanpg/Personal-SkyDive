/**
 * Display-bound zoom/detail helpers for model control references.
 *
 * A detailed crop is valid only for the exact screenshot observation and
 * display configuration that produced it. The guard's one-use bind closure,
 * review counter and display identity prevent a late zoom request from reading
 * a newer or differently configured screen.
 */
const { validRegion } = require("../zoom");
const { detailRect } = require("../screen-sample");
const changed = "Paused · The target changed. Ask again.";

/**
 * Encode a compositor image as a JPEG data URL.
 * Downscale only when its longest dimension exceeds edge, preserving aspect
 * ratio. quality is passed directly to the native image encoder.
 */
function jpeg(img, quality = 78, edge = 1440) {
  const { width, height } = img.getSize();
  if (Math.max(width, height) > edge)
    img = img.resize(width >= height ? { width: edge } : { height: edge });
  return "data:image/jpeg;base64," + img.toJPEG(quality).toString("base64");
}

/**
 * Produce both the full context frame and a high-quality zoomed crop.
 * detailRect() validates/maps the requested normalized box against the image
 * dimensions; the response includes the crop's normalized region metadata.
 */
function compositorDetail(img, box) {
  const { width, height } = img.getSize();
  const { rect, region } = detailRect(width, height, box);
  return { frame: jpeg(img), image: jpeg(img.crop(rect), 92), region };
}

/**
 * Serialize the display properties that affect screen-coordinate mapping.
 * A changed display ID, scale, rotation or rectangle invalidates a screenshot-
 * bound request even when the captured pixel contents happen to look identical.
 */
function displayKey({ id, scaleFactor, rotation, bounds }) {
  const { x, y, width, height } = bounds;
  return [id, scaleFactor, rotation, x, y, width, height].join("/");
}

// `display` is the one in the picture. It can be another one by now.
/**
 * Bind action dispatch and zoom reads to one screenshot and one display.
 *
 * The returned callable delegates ordinary actions to Guard.bind() and checks
 * display identity immediately before dispatch. Its zoom() companion consumes
 * the same observation, rejects invalid regions and any concurrent review or
 * review-count change, captures through the media("zoom") provider, verifies
 * that the original region still visually matches, then associates the new
 * detail frame with Guard's focus/observation cache.
 *
 * `frame` identity—not image equality—is the authorization anchor; this keeps
 * late/replayed zoom calls from silently borrowing an otherwise identical
 * newer screenshot.
 */
function bindScreen(
  frame,
  {
    guard,
    act,
    shared,
    display = shared(),
    reviewing,
    reviewCount,
    media,
    patchMatches,
  },
) {
  const key = displayKey(display);
  const reviews = reviewCount();
  const ensureDisplay = (current) => {
    current();
    if (displayKey(shared()) !== key) throw Error(changed);
  };
  const bound = guard.bind(frame, (steps, current) => {
    const check = () => ensureDisplay(current);
    check();
    return act(steps, false, check);
  });
  // Both closures consume the same one-use observation. Never grant a late
  // zoom request access to a newer screen, even one with identical pixels.
  const read = guard.bind(frame, async (_, current, box) => {
    const check = () => {
      ensureDisplay(current);
      if (reviewing() || reviewCount() !== reviews) throw Error(changed);
    };
    check();
    if (!validRegion(box)) throw Error("Invalid region");
    const hands = guard.hands();
    const shot = await media("zoom", box);
    check();
    if (!shot?.image) throw Error(changed);
    // Something else is there now. The AI decides from the whole screen again.
    if (!patchMatches(frame, shot.frame, { action: "wait" }, box))
      throw Object.assign(Error(changed), { outdated: true });
    guard.saw(shot.frame, hands);
    const { width, height } = display.bounds;
    return { ...shot, bounds: { width, height } };
  });
  bound.zoom = (box) => read([], box);
  return bound;
}
module.exports = { bindScreen, jpeg, compositorDetail };
