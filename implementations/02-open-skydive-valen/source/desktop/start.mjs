/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/start.mjs
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: electron, ./mcp.mjs, ./main.mjs
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Select the stdio transport before any desktop imports or single-instance lock.
if (process.argv.includes('--skydive-mcp')) {
  const { app } = (await import('electron')).default
  app.dock?.hide()
  const { createMcpServer } = await import('./mcp.mjs')
  const server = createMcpServer({
    env: { ...process.env, SKYDIVE_MCP_BRIDGE_ONLY: '1' },
    capture: async () => { throw Error('A shared desktop bridge is required') },
  })
  server.startStdio(process.stdin, process.stdout, () => app.exit(0))
} else {
  await import('./main.mjs')
}
