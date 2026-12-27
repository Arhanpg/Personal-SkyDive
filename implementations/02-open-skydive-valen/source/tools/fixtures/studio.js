/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/fixtures/studio.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const form = document.querySelector('form')
const slots = [...document.querySelectorAll('.slots button')]
let selected
for (const slot of slots)
  slot.onclick = () => {
    selected = slot.id
    for (const other of slots) other.setAttribute('aria-pressed', String(slot === other))
    document.querySelector('#picked').textContent = 'Selected: ' + slot.textContent
  }
form.onsubmit = (event) => {
  event.preventDefault()
  if (!selected) return
  const draft = { slot: selected, title: new FormData(form).get('title') }
  localStorage.setItem('agenda', JSON.stringify(draft))
  document.querySelector('output').textContent = 'Agenda saved · ' + selected
}
