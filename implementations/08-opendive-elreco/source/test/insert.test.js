/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/insert.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: setup
 * Imports/dependencies detected: node:test, node:assert/strict, ../app/controls/guard
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
function setup(read) {
  let active = 1;
  const guard = new Guard({
    active: () => active,
    windowTarget: (id) => ({ pid: 42, window_id: id }),
    access: { close() {} },
    bounds: () => null,
    read: () => read(() => active++),
  });
  return { guard, change: () => active++ };
}
test("Inserting a reply binds the restored window and checks it again at dispatch", async () => {
  const { guard, change } = setup(() => "frame");
  await guard.bindInsertion();
  assert.deepEqual(guard.keyboardTarget(), { pid: 42, window_id: 1 });
  change();
  assert.throws(() => guard.keyboardTarget(), /window changed/);
});
test("A window transition or Stop during reply insertion never selects a replacement", async () => {
  const { guard } = setup((change) => {
    change();
    return "stale";
  });
  await assert.rejects(guard.bindInsertion(), /Nothing was typed/);
  const stopped = setup(() => {
    stopped.guard.reset();
    return "late";
  });
  await assert.rejects(stopped.guard.bindInsertion(), { name: "AbortError" });
});
