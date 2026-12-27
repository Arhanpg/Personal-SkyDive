/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tests/asBridge.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: sentences
 * Imports/dependencies detected: ../bridge/openskydive_bridge/messages.json, ../src/core/protocol
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import messages from "../bridge/openskydive_bridge/messages.json";
import type { AgentEvent, Say } from "../src/core/protocol";

/** Every sentence of the bridge that takes no value, with its code. */
function sentences(node: object, path = ""): [string, string][] {
  return Object.entries(node).flatMap(([key, text]: [string, string | object]) =>
    typeof text === "string" ? [[text, path + key] as [string, string]] : sentences(text, `${path}${key}.`));
}
const CODES = new Map(sentences(messages));

/** The event as the bridge sends it: its own sentences come with their codes (`says` in messages.py). */
export function asBridge<Sent extends AgentEvent>(event: Sent): Sent {
  const say = Object.entries(event).flatMap(([field, text]): [string, Say][] => {
    const code = typeof text === "string" ? CODES.get(text) : undefined;
    return code === undefined ? [] : [[field, { code, values: {} }]];
  });
  return say.length === 0 ? event : { ...event, say: Object.fromEntries(say) };
}
