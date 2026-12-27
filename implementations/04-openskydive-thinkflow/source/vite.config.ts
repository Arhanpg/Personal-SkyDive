/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: vite.config.ts
 * Role: Configuration, settings, provider preferences or environment loading.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: vitest/config
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { defineConfig } from "vitest/config";

export default defineConfig({
  clearScreen: false,
  server: { port: 1420, strictPort: true },
  build: { target: "es2022", outDir: "dist" },
  test: { environment: "jsdom", include: ["tests/**/*.test.ts"] },
});
