/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/childEnv.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../src/core/scrub
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { minimalChildEnv } from "../src/core/scrub";

const source = { Path: "p", SystemRoot: "r", windir: "w", ComSpec: "c", My_Api_Key: "secret", random: "x" };

test("Windows child env matches names case-insensitively", () => {
  assert.deepEqual(minimalChildEnv(source, {}, "win32"), { Path: "p", SystemRoot: "r", windir: "w", ComSpec: "c" });
  assert.deepEqual(minimalChildEnv(source, {}, "linux"), {});
});
