/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/transport/tauriTransport.ts
 * Role: Local service, inter-process bridge, network transport, MCP or session protocol.
 * Declarations: types/classes: TauriTransport
 * Imports/dependencies detected: ../core/protocol, ./transport
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { parseEvent, serializeCommand, type AgentCommand } from "../core/protocol";
import type { AgentTransport, EventListener } from "./transport";

/** The two things the transport needs from the desktop shell. */
export interface Shell {
  invoke(command: string, args?: Record<string, unknown>): Promise<unknown>;
  listen(event: string, handler: (payload: string) => void): () => void;
}

const EVENT = "agent-event";

/** Talks to the agent through the Rust core, which owns the bridge process. */
export class TauriTransport implements AgentTransport {
  constructor(private readonly shell: Shell) {}

  send(command: AgentCommand): void {
    void this.shell.invoke("send_command", { line: serializeCommand(command) });
  }

  onEvent(listener: EventListener): () => void {
    return this.shell.listen(EVENT, (line) => {
      const event = parseEvent(line);
      if (event !== null) listener(event);
    });
  }
}
