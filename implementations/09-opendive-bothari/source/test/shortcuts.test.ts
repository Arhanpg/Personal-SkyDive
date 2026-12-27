/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/shortcuts.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../src/core/shortcuts
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { shortcutLabels, stopAccelerator } from "../src/core/shortcuts";

test("emergency stop avoids the Task Manager chord on Windows only", () => {
  assert.equal(shortcutLabels("win32").stop, "Ctrl+Alt+Escape");
  assert.equal(stopAccelerator("win32"), "CommandOrControl+Alt+Escape");
  for (const platform of ["linux", "darwin"] as const) {
    assert.equal(shortcutLabels(platform).stop, "Ctrl+Shift+Escape");
    assert.equal(stopAccelerator(platform), "CommandOrControl+Shift+Escape");
  }
});
