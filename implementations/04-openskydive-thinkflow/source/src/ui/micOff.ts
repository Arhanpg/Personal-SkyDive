/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/ui/micOff.ts
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: callables: saveMicOff
 * Imports/dependencies detected: ../core/overlayState
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import type { OverlayState, Preferences } from "../core/overlayState";

/** That the person turned the mic off in the panel, kept while the app runs: a page loaded again leaves it off. */
const KEY = "openskydive.micOff";

export const loadMicOff = (storage: Pick<Storage, "getItem">): Preferences =>
  storage.getItem(KEY) === "yes" ? { micOn: false, micAtOpen: true } : {};

export function saveMicOff(storage: Pick<Storage, "setItem">, { micOn, micTaken, micAtOpen }: OverlayState): void {
  const off = micAtOpen && !micOn && !micTaken;
  storage.setItem(KEY, off ? "yes" : "no");
}
