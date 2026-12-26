/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 2 of 41
 * File: scripts/screen-fixture.js
 * ZIP original bytes: 574
 * ZIP original SHA-256: c0dc382d2780eec35e9abf186954dd5e3f5e7de2ce196659ddc566f459990b0b
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

// The source order is deliberately different from the display order.
// Only the main screen has an ID in the capture list.
function twoScreens(main) {
  const { bounds } = main;
  const second = {
    ...main,
    id: main.id === 42 ? 43 : 42,
    label: "Video editor",
    bounds: { ...bounds, x: bounds.x + bounds.width },
  };
  return {
    displays: [main, second],
    sources: [
      { id: "screen:0:0", name: "Screen 1", display_id: "" },
      { id: "screen:1:0", name: "Screen 2", display_id: String(main.id) },
    ],
  };
}

module.exports = { twoScreens };
