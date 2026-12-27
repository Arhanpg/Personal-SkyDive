/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: scripts/clean.mjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:fs, node:path, node:url
 * Execution context: Developer/build/test/release helper; run only via the matching README/package script.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
rmSync(resolve(root, "dist"), { recursive: true, force: true });
console.log("removed dist/");
