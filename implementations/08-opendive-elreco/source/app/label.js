/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/label.js
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: callables: placeLabel, clamp
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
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
