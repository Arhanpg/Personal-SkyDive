/*
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 83 | file 11 of 41
 * File: demo/label.js
 * Purpose: Places text-only target labels relative to requested coordinates and clamps them within viewport bounds.
 * ZIP manifest SHA-256: befb384fa4006bd18a2fd59ace001bcfa4e6b5890158ed30a153b12eb9c95a4a
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md
 * Original source body preserved unchanged.
 */

function placeLabel(el, step) {
  const label = document.createElement("span");
  label.dir = "auto";
  label.textContent = step.text;
  el.replaceChildren(label);
  const x = (step.x * innerWidth) / 1000;
  const y = (step.y * innerHeight) / 1000;
  const w = label.offsetWidth;
  const h = label.offsetHeight;
  const offset = 32;
  const below = y < h + offset + 8 && y < innerHeight / 2;
  el.classList.toggle("below", below);
  const clamp = (value, max) => Math.max(8, Math.min(value, max - 8));
  label.style.left = clamp(x - w / 2, innerWidth - w) - x + "px";
  label.style.top =
    clamp(below ? y + offset : y - offset - h, innerHeight - h) - y + "px";
}
