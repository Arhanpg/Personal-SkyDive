/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/modelRef.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: formatModelRef
 * Imports/dependencies detected: none detected
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const DEMO = "demo";

export interface ModelRef {
  provider: string;
  model: string;
}

/** The scripted Demo: no model runs, nothing is sent over the network, and nothing is clicked. */
export const DEMO_MODEL: ModelRef = { provider: DEMO, model: "scripted" };

export const isDemoModel = (ref: ModelRef): boolean => ref.provider === DEMO;

export function formatModelRef(ref: ModelRef): string {
  return `${ref.provider}/${ref.model}`;
}
