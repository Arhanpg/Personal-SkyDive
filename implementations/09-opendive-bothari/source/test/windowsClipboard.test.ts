/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/windowsClipboard.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: run
 * Imports/dependencies detected: node:test, node:assert/strict, node:child_process, ../src/platform/systemTools
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { utf8PowerShell } from "../src/platform/systemTools";

const skip = process.platform !== "win32" && "needs Windows PowerShell";

// Start from the stock US console code page, as on a default Windows install.
const OEM = "[Console]::InputEncoding = [Console]::OutputEncoding = [Text.Encoding]::GetEncoding(437); ";

/** Run a script behind the same wrapper the clipboard helpers use, without touching the clipboard. */
function run(script: string, input = ""): string {
  const res = spawnSync("powershell.exe", ["-NoProfile", "-Command", OEM + utf8PowerShell(script)], { input, encoding: "utf8" });
  assert.equal(res.status, 0, res.stderr);
  return res.stdout.replace(/\r?\n$/, "");
}

test("PowerShell receives stdin as UTF-8", { skip }, () => {
  assert.equal(run("([int[]][char[]][Console]::In.ReadToEnd()) -join ','", "é漢"), "233,28450");
});

test("PowerShell writes stdout as UTF-8", { skip }, () => {
  assert.equal(run("-join [char[]](233, 28450)"), "é漢");
});
