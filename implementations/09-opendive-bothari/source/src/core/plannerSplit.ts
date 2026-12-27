/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/plannerSplit.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: chooseExecutionLane, isLocalDeciderBackend
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/**
 * Planner vs tiny-decider split. The large vision planner is reserved for
 * requests that actually need screen reasoning; deterministic local commands
 * run first and small yes/no or choice judgments stay with the offline
 * decider whenever possible.
 */

export type ExecutionLane = "local" | "decider" | "planner";

export interface LaneRouteInput {
  /** A deterministic local command matched the utterance before any model call. */
  hasLocalCommand: boolean;
  /** The request depends on the current screen or other visual state. */
  needsVision: boolean;
  /** The request is an ambiguous yes/no or choice question rather than a task. */
  ambiguous: boolean;
  /** The action or question is consequential and must keep the full policy gate. */
  risky: boolean;
  /** A decider backend is configured and reachable without a live audio call. */
  deciderAvailable: boolean;
}

export interface LaneRouteDecision {
  lane: ExecutionLane;
  reason: string;
}

export function chooseExecutionLane(input: LaneRouteInput): LaneRouteDecision {
  if (input.hasLocalCommand) return { lane: "local", reason: "deterministic local command" };
  if (input.ambiguous && !input.needsVision && input.deciderAvailable && !input.risky) {
    return { lane: "decider", reason: "small decision without screen reasoning" };
  }
  if (input.needsVision) return { lane: "planner", reason: "vision reasoning needed" };
  if (input.risky) return { lane: "planner", reason: "consequential request keeps the policy gate" };
  return { lane: "planner", reason: "no deterministic shortcut matched" };
}

export function isLocalDeciderBackend(backend: string): boolean {
  return String(backend || "").trim().toLowerCase() === "local";
}
