/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/transport/tauriShell.ts
 * Role: Local service, inter-process bridge, network transport, MCP or session protocol.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: @tauri-apps/api/core, @tauri-apps/api/event, ./tauriTransport
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import type { Shell } from "./tauriTransport";

/** The real desktop shell. Thin by design: everything it does is a call into Tauri. */
export const tauriShell: Shell = {
  invoke: (command, args) => invoke(command, args),
  listen(event, handler) {
    const pending = listen<string>(event, (message) => handler(message.payload));
    return () => void pending.then((unlisten) => unlisten());
  },
};

/** Listens for `event`; the promise settles once the listener is in place. */
export function listenJson<T>(event: string, handler: (payload: T) => void): Promise<void> {
  return listen<T>(event, (message) => handler(message.payload)).then(() => undefined);
}

export const inTauri = (): boolean => "__TAURI_INTERNALS__" in window;
