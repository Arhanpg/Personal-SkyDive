/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/icons.mjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: playwright-core, node:fs/promises
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Render our vector logo at native sizes. For ICNS, run iconutil on the generated iconset on macOS.
import { chromium } from 'playwright-core'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const dir = 'out/AppIcon.iconset'
await mkdir(dir, { recursive: true })
const svg = await readFile('assets/icon.svg', 'utf8')
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH })
const sizes = [16, 32, 48, 64, 128, 256, 512, 1024]
const png = new Map()
try {
  const page = await browser.newPage()
  await page.setContent('<body style="margin:0">' + svg + '</body>')
  for (const width of sizes) {
    await page.setViewportSize({ width, height: width })
    await page.evaluate((w) => {
      const svg = document.querySelector('svg')
      svg.setAttribute('width', w)
      svg.setAttribute('height', w)
    }, width)
    png.set(width, await page.screenshot({ omitBackground: true }))
  }
} finally {
  await browser.close()
}
for (const n of [16, 32, 128, 256, 512]) {
  await writeFile(dir + '/icon_' + n + 'x' + n + '.png', png.get(n))
  await writeFile(dir + '/icon_' + n + 'x' + n + '@2x.png', png.get(n * 2))
}
await writeFile('assets/icon.png', png.get(512))
const win = sizes.filter((n) => n <= 256)
const header = Buffer.alloc(6 + 16 * win.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(win.length, 4)
let offset = header.length
win.forEach((n, i) => {
  const pos = 6 + i * 16
  header[pos] = header[pos + 1] = n % 256
  header.writeUInt16LE(1, pos + 4)
  header.writeUInt16LE(32, pos + 6)
  header.writeUInt32LE(png.get(n).length, pos + 8)
  header.writeUInt32LE(offset, pos + 12)
  offset += png.get(n).length
})
await writeFile('assets/icon.ico', Buffer.concat([header, ...win.map((n) => png.get(n))]))
