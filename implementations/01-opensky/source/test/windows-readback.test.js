/**
 * PERSONAL SKYDIVE — SOURCE-FIRST TEST AUDIT
 * Batch 82 | per-file commit 35 of 41
 * Test: test/windows-readback.test.js
 * Coverage intent: Windows post-action readback and verification before considering a desktop operation successful.
 * ZIP original SHA-256: 41399f37ac24ecd361ef92cfa34b386fee4e674864d62672fabc0c3abb300ca1
 * Detailed analysis and actual test-run status: FILE_LEVEL_AUDIT_BATCH_82.md.
 * Test contents are unchanged from the verified ZIP snapshot.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const { typeInField } = require("../scripts/windows-typing-fixture");

// No browser, native bindings, child process or desktop events.
function fixture() {
  const state = { active: 1n, field: "editor", value: "", other: "" };
  const guard = new Guard({
    access: {
      close() {},
      focus: () => ({
        window: "primary",
        frame: { x: 0, y: 0, width: 800, height: 600 },
        field: { id: state.field, x: 5, y: 5, width: 150, height: 40 },
      }),
    },
    bounds: () => ({ x: 0, y: 0, width: 1280, height: 800 }),
    clicks: () => 0,
    strokes: () => 0,
  });
  const driver = {
    active: () => state.active,
    pressing: () => false,
    typing: () => false,
    type: (value) => {
      if (state.active === 1n) state.value += value;
      else state.other += value;
    },
  };
  state.run = (mode) =>
    typeInField({
      guard,
      driver,
      mode,
      target: 1n,
      focused: () => state.active === 1n,
      async checkField() {
        state.onCheck?.();
        return state.active === 1n && !state.moved;
      },
      async checkText(expected) {
        assert.equal(state.value, expected);
      },
      async switchWindow() {
        state.active = 2n;
      },
      delay: async () => {},
    });
  return state;
}

test("the hosted fixture reads back both fixed commands once", async () => {
  const editor = fixture();
  await editor.run("editor");
  assert.equal(editor.value, "A harmless sentence.");
  const address = fixture();
  await address.run("address");
  assert.equal(address.value, "https://example.invalid/");
});

test("a second window or Stop interrupts the real Windows typing loop", async () => {
  for (const mode of ["switch", "stop"]) {
    const desk = fixture();
    await desk.run(mode);
    assert.equal(desk.value, "A ha");
    assert.equal(desk.other, "");
  }
});

test("the fixture detects an unstable identity and refuses input after losing focus", async () => {
  const changed = fixture();
  changed.onCheck = () => {
    if (changed.value.length === 3) changed.field = "other";
  };
  await assert.rejects(changed.run("editor"), /identity/);
  assert.equal(changed.value, "A ha");
  const field = fixture();
  field.onCheck = () => {
    if (field.value.length === 2) field.moved = true;
  };
  await assert.rejects(field.run("editor"), /Lost the test field/);
  assert.equal(field.value, "A ");
  const moved = fixture();
  moved.onCheck = () => {
    if (moved.value.length === 2) moved.active = 2n;
  };
  await assert.rejects(moved.run("editor"));
  assert.equal(moved.value, "A ");
  assert.equal(moved.other, "");
});
