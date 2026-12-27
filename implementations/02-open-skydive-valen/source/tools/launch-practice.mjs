/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/launch-practice.mjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: openPractice
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Keep test launches in the practice canvas until the caller explicitly
// configures a disposable desktop. Language changes can reload the renderer.
export async function openPractice(page) {
  await page.waitForSelector('body[data-ready=yes]')
  if (await page.locator('#macIntro').isVisible()) await page.locator('#macMore').click()
  if (await page.locator('#macBar').isVisible()) await page.locator('#macMenu').click()
  if (await page.locator('body.standby').count()) await page.locator('#launchBack').click()
  const launch = page.locator('#macPractice:visible, #launchPractice:visible')
  if (await launch.isVisible()) await launch.click()
  await page.locator('#prompt').waitFor({ state: 'visible' })
}
