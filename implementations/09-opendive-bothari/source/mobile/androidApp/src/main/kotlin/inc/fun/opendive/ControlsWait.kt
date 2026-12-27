/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/main/kotlin/inc/fun/opendive/ControlsWait.kt
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: types/classes: ControlsWait, class; callables: ControlsWait, begin, advance
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

/** One Start tap can resume once, even if Android sends several service callbacks. */
internal class ControlsWait(var deadline: Long = 0L) {
    enum class Result { IDLE, ENABLE, WAIT, READY, TIMEOUT }

    fun begin(now: Long) {
        deadline = now + RECONNECT_MS
    }

    fun advance(now: Long, connected: Boolean, enabled: Boolean): Result {
        val result = when {
            deadline == 0L -> Result.IDLE
            !enabled -> Result.ENABLE
            now >= deadline -> Result.TIMEOUT
            connected -> Result.READY
            else -> Result.WAIT
        }
        if (result != Result.WAIT) deadline = 0L
        return result
    }

    private companion object {
        const val RECONNECT_MS = 5_000L
    }
}
