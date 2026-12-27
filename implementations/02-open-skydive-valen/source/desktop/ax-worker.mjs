/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: desktop/ax-worker.mjs
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: loadDefaultBackend, runAxWorker, ensureBackend
 * Imports/dependencies detected: node:worker_threads, ./ax-macos.mjs, ./ax-linux.mjs, ./ax-windows.mjs
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { parentPort, workerData } from 'node:worker_threads'

async function loadDefaultBackend(platform = process.platform) {
  if (platform === 'darwin') {
    const { createMacAxReader } = await import('./ax-macos.mjs')
    return createMacAxReader()
  }
  if (platform === 'linux') {
    const { createLinuxAxReader } = await import('./ax-linux.mjs')
    return createLinuxAxReader()
  }
  if (platform === 'win32') {
    const { createWindowsAxReader } = await import('./ax-windows.mjs')
    return createWindowsAxReader()
  }
  return null
}

export function runAxWorker(port, config = {}, createBackend = loadDefaultBackend) {
  let backend = null
  let backendInit = null
  let closed = false

  async function ensureBackend() {
    if (backend) return backend
    if (!backendInit) {
      backendInit = Promise.resolve(createBackend(config.platform ?? process.platform))
        .then((b) => {
          if (closed) {
            b?.close?.()
            return null
          }
          backend = b
          return b
        })
        .catch((err) => {
          backendInit = null
          throw err
        })
    }
    return backendInit
  }

  port.on('message', async (msg) => {
    if (!msg || typeof msg !== 'object') return
    if (msg.type === 'close') {
      closed = true
      try {
        backend?.close?.()
      } finally {
        port.close()
      }
      return
    }
    if (closed) return
    if (msg.type === 'warmup') {
      try {
        const reader = await ensureBackend()
        if (!closed) port.postMessage({ type: 'ready', ok: Boolean(reader) })
      } catch {
        if (!closed) port.postMessage({ type: 'ready', ok: false })
      }
      return
    }
    const { id, type, request = {} } = msg
    if (type !== 'snapshot' && type !== 'hitTest') return

    const budgetMs = Math.max(15, request.budgetMs ?? 150)
    const sentAt = Number.isFinite(request.sentAt) ? request.sentAt : Date.now()
    const queueDelayMs = Math.max(0, Date.now() - sentAt)
    if (queueDelayMs >= budgetMs - 5) {
      port.postMessage({
        id,
        result: {
          ok: false,
          reason: 'timeout',
          stats: { elapsedMs: queueDelayMs, queueDelayMs, budgetExceeded: true },
        },
      })
      return
    }

    try {
      const reader = await ensureBackend()
      if (closed) return
      if (!reader) {
        port.postMessage({
          id,
          result: { ok: false, reason: 'unsupported_platform', stats: { elapsedMs: 0, queueDelayMs } },
        })
        return
      }
      const afterLoadDelayMs = Math.max(0, Date.now() - sentAt)
      const remainingMs = budgetMs - afterLoadDelayMs
      if (remainingMs <= 5) {
        port.postMessage({
          id,
          result: {
            ok: false,
            reason: 'timeout',
            stats: { elapsedMs: afterLoadDelayMs, queueDelayMs: afterLoadDelayMs, budgetExceeded: true },
          },
        })
        return
      }
      const scoped = { ...request, budgetMs: remainingMs }
      const result = type === 'snapshot' ? await reader.snapshot(scoped) : await reader.hitTest(scoped)
      if (closed) return
      if (result?.stats) result.stats.queueDelayMs = afterLoadDelayMs
      port.postMessage({ id, result })
    } catch {
      if (!closed) {
        port.postMessage({
          id,
          result: { ok: false, reason: 'backend_error', stats: { elapsedMs: Math.max(0, Date.now() - sentAt) } },
        })
      }
    }
  })
}

if (parentPort) runAxWorker(parentPort, workerData)
