/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/ui/firstUse.ts
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: types/classes: FirstUse
 * Imports/dependencies detected: ../core/overlayState
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { isDemoActive, type OverlayState } from "../core/overlayState";

const KEY = "openskydive.taskDone";

/** Whether no task of the person's was ever done here: the panel then shows examples and tips. */
export class FirstUse {
  private over: boolean;

  constructor(private readonly storage: Pick<Storage, "getItem" | "setItem">) {
    this.over = this.read();
  }

  get now(): boolean {
    return !this.over;
  }

  update(state: OverlayState): void {
    if (this.over || state.phase !== "done" || state.fromAgent || isDemoActive(state)) return;
    this.over = true;
    try {
      this.storage.setItem(KEY, "true");
    } catch (error) {
      console.warn("Could not save that a task was done; the examples show again after a restart", error);
    }
  }

  private read(): boolean {
    try {
      return this.storage.getItem(KEY) !== null;
    } catch (error) {
      console.warn("Could not read whether a task was done", error);
      return false;
    }
  }
}
