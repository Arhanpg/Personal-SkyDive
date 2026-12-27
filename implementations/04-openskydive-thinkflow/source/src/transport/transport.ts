/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/transport/transport.ts
 * Role: Local service, inter-process bridge, network transport, MCP or session protocol.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: ../core/protocol
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import type { AgentCommand, AgentEvent } from "../core/protocol";

export type EventListener = (event: AgentEvent) => void;

/** How the overlay talks to an agent. The overlay knows nothing about who is behind it. */
export interface AgentTransport {
  send(command: AgentCommand): void;
  /** Subscribes to events; the returned function unsubscribes. */
  onEvent(listener: EventListener): () => void;
}
