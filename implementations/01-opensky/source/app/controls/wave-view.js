/**
 * Minimal renderer-side bridge for the approval panel's microphone meter.
 * The preload dispatches only numeric level events; this view animates the
 * waveform and has no access to transcript text or the approval decision.
 */
// Draws the microphone level on the question. It has no access to the answer.
// Bind the packaged Wave visualizer to the fixed approval-panel canvas/container.
const view = new Wave(document.getElementById("wave"));
// Each level event starts/updates the meter; it does not authorize Allow.
document.addEventListener("level", (event) => {
  view.start();
  view.set(event.detail);
});
