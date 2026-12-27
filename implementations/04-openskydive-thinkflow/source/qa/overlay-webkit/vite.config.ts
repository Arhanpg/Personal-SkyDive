/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: qa/overlay-webkit/vite.config.ts
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: vite
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { defineConfig } from "vite";

// Builds the harness page into a folder the Swift driver serves from memory (no server).
export default defineConfig({
  root: new URL("./page", import.meta.url).pathname,
  base: "./",
  publicDir: new URL("../../public", import.meta.url).pathname,
  logLevel: "warn",
  build: {
    target: "es2022",
    outDir: process.env["QA_OUT"] ?? "../../../dist/qa-overlay-webkit",
    emptyOutDir: true,
    rolldownOptions: { input: ["index.html", "setup.html", "screens.html"].map((page) => new URL(`./page/${page}`, import.meta.url).pathname) },
  },
});
