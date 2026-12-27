/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/androidMain/kotlin/inc/fun/opendive/editor/EditorPolicy.android.kt
 * Role: Shared types, utilities, schemas, logging or common support routines.
 * Declarations: callables: sensitive
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.editor

actual object EditorPolicy {
    // InputType.TYPE_MASK_CLASS | InputType.TYPE_MASK_VARIATION
    private const val MASK = 0x0000000f or 0x00000ff0

    actual fun sensitive(inputType: Int): Boolean = when (inputType and MASK) {
        0x81, // text | password
        0x91, // text | visible password
        0xe1, // text | web password
        0x12, // number | numeric password
        -> true
        else -> false
    }
}
