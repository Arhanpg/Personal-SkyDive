/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/debug/kotlin/inc/fun/opendive/DebugInjectReceiver.kt
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: types/classes: DebugInjectReceiver; callables: onReceive
 * Imports/dependencies detected: android.content.BroadcastReceiver, android.content.Context, android.content.Intent, android.util.Log
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

/** Debug-only hook for driving a live text turn from adb during latency tests. */
internal class DebugInjectReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != "inc.fun.opendive.DEBUG_SEND_TEXT") return
        val text = intent.getStringExtra("text")?.trim().orEmpty()
        if (text.isEmpty()) return
        val ok = SkydiveForeground.active?.debugSendText(text) == true
        Log.i("Opendive", "Debug text inject ok=$ok len=${text.length}")
    }
}
