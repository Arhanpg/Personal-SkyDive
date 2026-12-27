/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/live/providers/gemini.mjs
 * Role: LLM/provider integration, model selection, prompts or inference adapter.
 * Declarations: callables: normalizeGeminiLiveModel
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

export const GEMINI_LIVE_ORIGIN = 'https://generativelanguage.googleapis.com'
export const GEMINI_LIVE_ENDPOINT =
  'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent'
export const DEFAULT_GEMINI_LIVE_MODEL = 'gemini-live-1'

export function normalizeGeminiLiveModel(value = DEFAULT_GEMINI_LIVE_MODEL) {
  const raw = typeof value === 'string' ? value.trim().replace(/^models\//i, '') : ''
  if (!raw || !/^[a-z0-9][a-z0-9._-]{0,127}$/i.test(raw)) {
    throw Error('Gemini Live 模型名称无效')
  }
  return raw
}
