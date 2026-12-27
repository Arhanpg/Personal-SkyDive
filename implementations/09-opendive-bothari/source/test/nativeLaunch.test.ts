/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/nativeLaunch.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../src/platform/native
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { nativeLaunchCommand } from "../src/platform/native";

test("Windows program names are launched, not opened as web addresses", () => {
  for (const name of ["notepad.exe", "mspaint.EXE", "services.msc", "setup.msi"]) {
    assert.deepEqual(nativeLaunchCommand("win32", name), { bin: "cmd", args: ["/c", "start", "", name] });
  }
  assert.equal(nativeLaunchCommand("win32", "example.com").bin, "rundll32");
  assert.equal(nativeLaunchCommand("win32", "example.com/setup.exe").bin, "rundll32");
});
