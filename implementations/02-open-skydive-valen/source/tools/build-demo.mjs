/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tools/build-demo.mjs
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: callables: bundle
 * Imports/dependencies detected: ./field-guide.mjs, esbuild, node:fs/promises, node:crypto
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { fieldGuide } from './field-guide.mjs'
import { build } from 'esbuild'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
const bundle = async (entry) =>
  (
    await build({
      entryPoints: [entry],
      bundle: true,
      minify: true,
      format: 'esm',
      platform: 'browser',
      write: false,
      charset: 'utf8',
      target: 'es2022',
      define: { 'window.sky': 'undefined' },
    })
  ).outputFiles[0].text
const js = await bundle('ui/app.mjs')
const style = await bundle('ui/style.css')
const hash = createHash('sha256').update(js).digest('base64')
const license = await readFile('LICENSE', 'utf8')
const html = (await readFile('ui/index.html', 'utf8'))
  .replace('<!doctype html>', () => `<!doctype html>\n<!-- Open Skydive\n${license}-->\n`)
  .replace('<link rel="stylesheet" href="./style.css">', () => '<style>' + style + '</style>')
  .replace(
    '<script type="module" src="./app.mjs"></script>',
    () => '<script type="module">' + js + '</script>',
  )
  .replace("default-src 'self';", "default-src 'none'; connect-src 'none'; script-src 'sha256-" + hash + "';")
if (html.includes('AUTH_TOKEN') || html.includes('OPENAI_API_KEY'))
  throw Error('Unexpected configuration in demo')
await mkdir('out', { recursive: true })
await writeFile('out/open-skydive.html', html)
console.log('Wrote out/open-skydive.html (' + Buffer.byteLength(html) + ' bytes)')

// Only the two field guides are checked into docs/.
if (process.argv.includes('--docs')) {
  for (const zh of [false, true]) {
    const name = zh ? 'field-guide-zh' : 'field-guide'
    await writeFile('docs/' + name + '.html', await fieldGuide(zh))
  }
}
