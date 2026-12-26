/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 8 of 41
 * File: scripts/pointing.js
 * ZIP original bytes: 1071
 * ZIP original SHA-256: db6b73719d95a52192549b4eb1b69d1b06f42ca1ea2905360ccf7716239b7592
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

// Published scores use these exact pixels. The live gallery changes with
// the app window and must never be used to re-score a historical run.
const path = require("node:path");
const fixture = (name) =>
  path.join(__dirname, "../docs/benchmarks/screenshots", name + ".png");
const controls = [
  ["permissions", "Start listening button", [644, 1039, 884, 1115]],
  ["connect", "Permissions tab", [348, 196, 613, 262]],
  ["preferences", "Slower mouse movement checkbox", [844, 664, 877, 697]],
  ["gemini", "Get a key link", [750, 463, 884, 490]],
  ["openrouter", "Skip for now button", [100, 922, 275, 957]],
  ["command", "Settings sliders icon", [768, 67, 800, 98]],
  ["listening", "Stop button with the square icon", [750, 49, 818, 116]],
];

function score(png, box, point) {
  if (!point) return { hit: false };
  const [x, y] = point.map((n, i) =>
    Math.round((n * png.readUInt32BE(16 + 4 * i)) / 1000),
  );
  return {
    x,
    y,
    hit: x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3],
  };
}
module.exports = { controls, score, fixture };
