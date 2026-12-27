#!/usr/bin/env node
/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/doctor.mjs
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:path, node:url, ../desktop/config.mjs, ../desktop/doctor.mjs
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadConfig } from '../desktop/config.mjs'
import { runDoctor } from '../desktop/doctor.mjs'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const config = loadConfig(join(root, '.env'))
const report = await runDoctor({ config })

if (process.argv.includes('--json')) {
  const checks = report.checks.map(({ id, status }) => ({ id, status }))
  console.log(JSON.stringify({ platform: report.platform, ok: report.ok, checks }, null, 2))
} else {
  const badges = { ok: '[OK]     ', warn: '[WARN]   ', missing: '[MISSING]' }
  console.log(`Open Skydive Doctor (${report.platform})\n`)
  for (const item of report.checks) {
    console.log(`${badges[item.status]} ${item.label}: ${item.detail}`)
    if (item.fix) console.log(`          -> ${item.fix}`)
  }
}
if (!report.ok) process.exitCode = 1
