/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/commonMain/kotlin/inc/fun/opendive/editor/EditorPolicy.kt
 * Role: Shared types, utilities, schemas, logging or common support routines.
 * Declarations: callables: sensitive
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.editor

/**
 * Platform editor policy. On Android this checks InputType variations; the iOS
 * actual will use UITextField/UITextView secure-text traits.
 */
expect object EditorPolicy {
    /** True for password, visible password, web password, and numeric password fields. */
    fun sensitive(inputType: Int): Boolean
}
