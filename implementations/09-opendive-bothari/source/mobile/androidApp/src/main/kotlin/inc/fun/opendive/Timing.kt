/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/main/kotlin/inc/fun/opendive/Timing.kt
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

/**
 * Timing constants from joyride's `timing.json`. Keep them in one place so the
 * foreground service, gesture watchdog and overlays agree.
 */
internal object Timing {
    const val HOLD_MS = 10_000L
    const val DOUBLE_TAP_GAP_MS = 60L
    const val DOUBLE_TAP_LIMIT_MS = 220L
    const val HANDSHAKE_MS = 15_000L
    const val CALL_MS = 600_000L
    const val ANNOUNCEMENT_MS = 6_500L
}
