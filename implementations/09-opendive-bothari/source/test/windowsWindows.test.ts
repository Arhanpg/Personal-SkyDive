/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/windowsWindows.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../src/platform/systemTools
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { createPlatformSystemBackend } from "../src/platform/systemTools";

const skip = process.platform !== "win32" && "Win32 window APIs";

test("Windows lists open windows without wmctrl", { skip }, async () => {
  const windows = await createPlatformSystemBackend().listWindows();
  for (const w of windows) {
    assert.match(w.id, /^\d+$/);
    assert.ok(w.title.length > 0);
  }
});

test("Windows focus and close reject anything but a window handle", { skip }, async () => {
  const backend = createPlatformSystemBackend();
  await assert.rejects(backend.focusWindow("1; Stop-Computer"), /window id/);
  await assert.rejects(backend.closeWindow("$(calc)"), /window id/);
  // Handle 1 never names a window, so nothing is touched.
  await assert.rejects(backend.focusWindow("1"), /no open window/);
  await assert.rejects(backend.closeWindow("1"), /no open window/);
});
