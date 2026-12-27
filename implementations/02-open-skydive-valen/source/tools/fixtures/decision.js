/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/fixtures/decision.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const form = document.querySelector('form')
const output = document.querySelector('output')
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const draft = Object.fromEntries(new FormData(form))
  const number = Number(draft.total.replace(/[^0-9.]/g, ''))
  if (!(number > 0) || !draft.vendor.trim() || !draft.rationale.trim()) {
    output.textContent = 'Check all three fields'
    return
  }
  draft.id = 'PO-142'
  draft.total = number
  localStorage.setItem('savedDraft', JSON.stringify(draft))
  output.textContent = 'Draft PO-142 saved · ' + draft.vendor + ' · $' + number.toFixed(2)
})
