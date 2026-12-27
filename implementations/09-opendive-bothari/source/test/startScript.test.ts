/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/startScript.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, node:path, node:url, ../src/config
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { pathToFileURL } from "node:url";
import { findRepoRoot } from "../src/config";

const root = findRepoRoot();

test("start script has no POSIX-only inline env assignment", () => {
  const pkg = require(path.join(root, "package.json")) as { scripts: Record<string, string> };
  assert.doesNotMatch(pkg.scripts.start, /(^|&&\s*)[A-Z_]+=\S+\s/);
});

test("launcher keeps the Linux flags and drops them on Windows", async () => {
  const url = pathToFileURL(path.join(root, "scripts", "start.mjs")).href;
  // tsc would rewrite import() to require(), which cannot load an .mjs file.
  const load = new Function("u", "return import(u)") as (u: string) => Promise<{
    launchPlan: (platform: string, env: Record<string, string>) => { args: string[]; env: Record<string, string> };
  }>;
  const { launchPlan } = await load(url);

  const linux = launchPlan("linux", { A: "1" });
  assert.deepEqual(linux.args, ["--ozone-platform=x11", "--class=Opendive", "--no-sandbox", "dist/src/electron/main.js"]);
  assert.deepEqual(linux.env, { A: "1", ELECTRON_OZONE_PLATFORM_HINT: "x11" });

  const windows = launchPlan("win32", { A: "1" });
  assert.deepEqual(windows.args, ["dist/src/electron/main.js"]);
  assert.deepEqual(windows.env, { A: "1" });
});
