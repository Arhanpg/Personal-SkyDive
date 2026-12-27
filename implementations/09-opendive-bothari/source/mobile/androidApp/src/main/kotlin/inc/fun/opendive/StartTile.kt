/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/main/kotlin/inc/fun/opendive/StartTile.kt
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: types/classes: StartTile; callables: onClick, launch
 * Imports/dependencies detected: android.service.quicksettings.TileService
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

import android.service.quicksettings.TileService

class StartTile : TileService() {
    override fun onClick() {
        if (isLocked) unlockAndRun { launch() } else launch()
    }

    private fun launch() {
        startActivityAndCollapse(StartWidget.startIntent(this))
    }
}
