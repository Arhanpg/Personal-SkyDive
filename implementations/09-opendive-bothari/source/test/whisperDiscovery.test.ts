/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/whisperDiscovery.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, node:path, ../src/config
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { whisperServerCandidates } from "../src/config";

test("whisper discovery looks for whisper-server.exe on Windows only", () => {
  const win = whisperServerCandidates("data", "repo", "", "win32");
  assert.deepEqual(win, [path.join("data", "whisper-server.exe"), path.join("repo", "whisper", "whisper-server.exe")]);
  const linux = whisperServerCandidates("data", "repo", "/opt/ws", "linux");
  assert.deepEqual(linux, ["/opt/ws", path.join("data", "whisper-server"), path.join("repo", "whisper", "whisper-server")]);
});
