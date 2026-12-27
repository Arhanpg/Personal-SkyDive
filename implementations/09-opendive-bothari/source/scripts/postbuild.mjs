/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: scripts/postbuild.mjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:fs, node:path, node:url
 * Execution context: Developer/build/test/release helper; run only via the matching README/package script.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Cross-platform post-build step: copy renderer assets into dist/.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const from = resolve(root, "src/electron/renderer");
const to = resolve(root, "dist/src/electron/renderer");

mkdirSync(dirname(to), { recursive: true });
cpSync(from, to, { recursive: true });
console.log("copied renderer assets to dist/src/electron/renderer");
