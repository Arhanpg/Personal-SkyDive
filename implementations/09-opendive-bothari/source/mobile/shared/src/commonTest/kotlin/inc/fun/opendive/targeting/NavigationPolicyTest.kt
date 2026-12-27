/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/commonTest/kotlin/inc/fun/opendive/targeting/NavigationPolicyTest.kt
 * Role: Shared types, utilities, schemas, logging or common support routines.
 * Declarations: types/classes: NavigationPolicyTest
 * Imports/dependencies detected: kotlin.test.Test, kotlin.test.assertFalse, kotlin.test.assertTrue
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.targeting

import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

class NavigationPolicyTest {
    @Test
    fun `application windows are addressable`() {
        assertTrue(NavigationPolicy.allows(WindowType.APPLICATION, "com.android.chrome", false))
        assertTrue(NavigationPolicy.allows(WindowType.APPLICATION, "com.google.android.gm", false))
    }

    @Test
    fun `system ui is only addressable when it is a navigation panel`() {
        assertTrue(NavigationPolicy.allows(WindowType.SYSTEM, "com.android.systemui", true))
        assertFalse(NavigationPolicy.allows(WindowType.SYSTEM, "com.android.systemui", false))
    }

    @Test
    fun `permission controllers and installers are never addressable`() {
        for (pkg in listOf(
            "com.android.permissioncontroller",
            "com.google.android.permissioncontroller",
            "com.android.packageinstaller",
            "com.google.android.packageinstaller",
        )) {
            assertFalse(NavigationPolicy.allows(WindowType.APPLICATION, pkg, false))
            assertFalse(NavigationPolicy.allows(WindowType.SYSTEM, pkg, true))
        }
    }

    @Test
    fun `other system windows are not addressable`() {
        assertFalse(NavigationPolicy.allows(WindowType.SYSTEM, "com.android.phone", false))
        assertFalse(NavigationPolicy.allows(4, "com.example.app", false))
    }
}
