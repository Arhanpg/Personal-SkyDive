/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/gemini-live.mjs
 * Role: LLM/provider integration, model selection, prompts or inference adapter.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: ./live/session.mjs, ./live/providers/gemini.mjs, ./live/tools.mjs
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Compatibility entry point for existing Gemini clients.
export * from './live/session.mjs'
export { LiveSession as GeminiLiveSession } from './live/session.mjs'
export * from './live/providers/gemini.mjs'
export {
  LIVE_TOOL_NAME,
  isSingleLiveInteraction,
  liveToolDeclarations,
  submitLiveProposal,
  formatToolOutcome,
} from './live/tools.mjs'
