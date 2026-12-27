/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/commonTest/kotlin/inc/fun/opendive/voice/VoiceGateTest.kt
 * Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
 * Declarations: types/classes: VoiceGateTest
 * Imports/dependencies detected: kotlin.test.Test, kotlin.test.assertFalse, kotlin.test.assertTrue
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.voice

import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

class VoiceGateTest {
    @Test
    fun `quiet input trains the floor and is rejected`() {
        val gate = VoiceGate()
        assertFalse(gate.accept(-60.0, 0))
        assertFalse(gate.accept(-59.0, 20))
    }

    @Test
    fun `speech opens the gate and holdover keeps the tail`() {
        val gate = VoiceGate()
        repeat(10) { gate.accept(-60.0, it * 20L) }
        assertTrue(gate.accept(-30.0, 200L))
        // Still within the 400 ms hangover: above the noise floor, below speech.
        assertTrue(gate.accept(-44.0, 500L))
        // After the hangover a quiet sample closes it again.
        assertFalse(gate.accept(-44.0, 700L))
    }
}
