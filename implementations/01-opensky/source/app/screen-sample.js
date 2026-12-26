/**
 * Shared pixel-space crop and JPEG encoding helpers for Electron and Linux.
 * Region edges are rounded inward so a close-up never includes pixels outside
 * the normalized area that was authorized for the model.
 */
// Both Electron's video frame and the Linux compositor supply native pixels.
// Keep the two edges inside the requested rectangle and return what we drew.
/**
 * Convert a normalized 0..1000 crop request to an integer pixel rectangle.
 * Left/top use ceil and right/bottom use floor; invalid, empty or out-of-frame
 * regions throw. Returns pixel geometry and its exact normalized equivalent.
 */
function detailRect(width, height, { x, y, w, h }) {
  const left = Math.ceil((width * x) / 1000);
  const top = Math.ceil((height * y) / 1000);
  const wide = Math.floor((width * (x + w)) / 1000) - left;
  const tall = Math.floor((height * (y + h)) / 1000) - top;
  if (!(
    wide > 0 &&
    tall > 0 &&
    left >= 0 &&
    top >= 0 &&
    left + wide <= width &&
    top + tall <= height
  ))
    throw Error("Invalid region");
  return {
    rect: { x: left, y: top, width: wide, height: tall },
    region: {
      x: (left * 1000) / width,
      y: (top * 1000) / height,
      w: (wide * 1000) / width,
      h: (tall * 1000) / height,
    },
  };
}

/**
 * Draw the selected source rectangle to a capped canvas and encode JPEG.
 * The longest output edge is at most 1440 pixels; overview quality is 0.78 and
 * close-up detail quality is 0.92. Source pixels are cropped before resizing.
 */
function drawScreen(canvas, source, rect, detail = false) {
  const { x, y, width, height } = rect;
  const scale = Math.min(1, 1440 / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  canvas.getContext("2d").drawImage(source, x, y, width, height, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", detail ? 0.92 : 0.78);
}

// Freeze just this frame while encoding both images. Only the close-up goes
// to the model. The overview stays local for focus and later click checks.
/**
 * Freeze one VideoFrame while generating both a full overview and a close-up.
 * The overview remains local for focus/target verification; the crop is the
 * image intended for model inspection. VideoFrame is always closed in finally.
 */
function detailSample(canvas, video, box) {
  const sample = new VideoFrame(video, { timestamp: 0 });
  try {
    const { displayWidth: width, displayHeight: height } = sample;
    const { rect, region } = detailRect(width, height, box);
    return {
      frame: drawScreen(canvas, sample, { x: 0, y: 0, width, height }),
      image: drawScreen(document.createElement("canvas"), sample, rect, true),
      region,
    };
  } finally {
    sample.close();
  }
}
if (typeof module !== "undefined")
  module.exports = { detailRect, drawScreen, detailSample };
