/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/ui/voiceSound.ts
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/** The speaker button's choice, kept in the overlay window's storage: on unless it was turned off. */
const KEY = "openskydive.voiceSound";

export const loadVoiceSound = (storage: Pick<Storage, "getItem">): boolean => storage.getItem(KEY) !== "off";
export const saveVoiceSound = (storage: Pick<Storage, "setItem">, on: boolean): void => storage.setItem(KEY, on ? "on" : "off");
