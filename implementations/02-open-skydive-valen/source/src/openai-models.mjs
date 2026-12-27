/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/openai-models.mjs
 * Role: LLM/provider integration, model selection, prompts or inference adapter.
 * Declarations: callables: isCodexEffort, codexEffortFor
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Presets support image input and JSON output on the OpenAI Responses API.
export const DEFAULT_OPENAI_MODEL = 'gpt-6.1-terra'
export const OPENAI_MODELS = [DEFAULT_OPENAI_MODEL, 'gpt-6-luna', 'gpt-6.2-sol']

// Codex CLI supplies the actual choices per model. Older versions may omit them.
export function isCodexEffort(value) {
  return typeof value === 'string' && /^[a-z][a-z0-9_-]{0,31}$/.test(value)
}

export function codexEffortFor(model, preferred = 'low') {
  const levels = model?.efforts
  if (!levels?.length || levels.includes(preferred)) return preferred
  return levels.includes(model.defaultEffort) ? model.defaultEffort : levels[0]
}
