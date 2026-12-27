/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/commonMain/kotlin/inc/fun/opendive/targeting/NavigationPolicy.kt
 * Role: Shared types, utilities, schemas, logging or common support routines.
 * Declarations: callables: allows
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.targeting

/** Android AccessibilityWindowInfo type constants used by the shared policy. */
object WindowType {
    const val APPLICATION = 1
    const val SYSTEM = 3
}

/**
 * Pure navigation policy: which windows Opendive may target.
 *
 * Mirrors joyride's navigationAllowed: only application windows and specific
 * System UI panels (notifications, quick settings, volume) are addressable;
 * permission controllers and package installers are never addressable.
 */
object NavigationPolicy {
    private val blockedPackages = setOf(
        "com.android.permissioncontroller",
        "com.google.android.permissioncontroller",
        "com.android.packageinstaller",
        "com.google.android.packageinstaller",
    )

    fun allows(type: Int, pkg: String, isNavigationPanel: Boolean): Boolean {
        if (type != WindowType.APPLICATION && type != WindowType.SYSTEM) return false
        if (pkg in blockedPackages) return false
        return when (pkg) {
            "com.android.systemui" -> isNavigationPanel
            else -> type == WindowType.APPLICATION
        }
    }
}
