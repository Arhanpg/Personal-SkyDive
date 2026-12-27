/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/internal-decisions.mjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: internalDecisions, jev
 * Imports/dependencies detected: ../desktop/decision-provider.mjs, ../desktop/jev-decision.mjs
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Source checkout only. Never add this module to the distribution manifest.
import { decisionsProvider, jevProvider } from '../desktop/decision-provider.mjs'
import { isJevModel } from '../desktop/jev-decision.mjs'

export function internalDecisions({ usesProxy, responses, token, dualDecider, goalDecider, decisionModel, jevModel }) {
  if (!usesProxy || !token) return
  const systemOne = new URL('systemone', responses)
  const jev = (model) => ({
    name: 'Jev · llm-proxy', model, endpoint: systemOne.origin,
    post: (init, send) => send(systemOne.href, {
      ...init, headers: { ...init.headers, Authorization: 'Bearer ' + token },
    }),
  })
  let dual
  if (dualDecider === 'jev-proxy') dual = jevProvider(jev(jevModel))
  if (dualDecider === 'proxy') {
    dual = isJevModel(decisionModel)
      ? jevProvider(jev(decisionModel))
      : decisionsProvider('llm-proxy', new URL('decisions', responses), token, decisionModel || 'valen-4b')
  }
  return { dual, goal: goalDecider === 'jev-proxy' ? jev(jevModel) : null }
}
