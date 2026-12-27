/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/windows-extended-keys.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../app/native
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");

// Load the Windows driver against a recording user32.dll. Each test file runs
// in its own process, so the platform override stays here.
Object.defineProperty(process, "platform", { value: "win32" });

let obstruction;
const raised = [];
const user32 = {
  func: (signature) =>
    signature.includes("GetWindowRect")
      ? (_, buffer) => {
          buffer.writeInt32LE(-400, 0);
          buffer.writeInt32LE(300, 12);
          return 1;
        }
      : signature.includes("GetAncestor")
        ? (win, mode) => (mode === 2 ? win : null)
        : signature.includes("WindowFromPoint")
          ? (p) => (obstruction?.(p) ? 2n : 1n)
          : signature.includes("SetWindowPos")
            ? (...args) => raised.push(args)
            : () => 1,
};
const koffi = require.resolve("koffi");
require.cache[koffi] = {
  id: koffi,
  filename: koffi,
  loaded: true,
  exports: { load: () => user32, struct: (fields) => fields },
};
const driver = require("../app/native");
test("The Windows guard has no input injection methods", () => {
  for (const method of ["move", "click", "press", "type", "scroll"])
    assert(!Object.hasOwn(driver, method));
});
test("Windows checks approval visibility at the preview and buttons and raises without focus", () => {
  assert.equal(driver.reviewExposed(1n), true);
  for (const block of [
    (p) => p.y < 80,
    (p) => p.y > 100 && p.y < 200,
    (p) => p.y > 250 && p.x < -300,
    (p) => p.y > 250 && p.x > -100,
  ]) {
    obstruction = block;
    assert.equal(driver.reviewExposed(1n), false);
  }
  obstruction = null;
  assert.equal(driver.raiseReview(1n), true);
  assert.deepEqual(raised, [[1n, -1, 0, 0, 0, 0, 0x213]]);
});
