/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/windowsShell.test.ts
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

const skip = process.platform !== "win32" && "Windows cmd.exe quoting";

test("run_command passes quoted arguments to cmd.exe unchanged", { skip }, async () => {
  const backend = createPlatformSystemBackend();
  const res = await backend.runCommand(`node -e "console.log('a b', 1)" && echo "c d"`);
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(res.stdout.trim().split(/\r?\n/), ["a b 1", '"c d"']);
});
