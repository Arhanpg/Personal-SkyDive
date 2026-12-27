/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/stopTooltip.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, node:fs, node:path, ../src/config
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import { findRepoRoot } from "../src/config";

test("the static bar markup names no platform-specific stop shortcut", () => {
  const html = fs.readFileSync(path.join(findRepoRoot(), "src", "electron", "renderer", "bar.html"), "utf8");
  assert.doesNotMatch(html, /Ctrl\+Shift\+Esc/i);
});
