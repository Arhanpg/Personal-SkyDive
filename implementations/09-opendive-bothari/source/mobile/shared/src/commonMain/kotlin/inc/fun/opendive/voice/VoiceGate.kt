/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/src/commonMain/kotlin/inc/fun/opendive/voice/VoiceGate.kt
 * Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
 * Declarations: types/classes: VoiceGate; callables: accept
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive.voice

/**
 * Adaptive voice activity gate. Mirrors opendive's LiveAudioGate idea: learn a
 * noise floor from quiet input and let speech through when the level rises
 * above it, with a short hangover so word tails are not cut off.
 */
class VoiceGate(
    private val floorDb: Double = -45.0,
    private val marginDb: Double = 6.0,
    private val hangoverMs: Long = 400,
) {
    private var noiseFloor = floorDb
    private var lastVoiceAt = 0L

    fun accept(levelDb: Double, nowMs: Long): Boolean {
        if (levelDb < floorDb) {
            noiseFloor = noiseFloor * 0.98 + levelDb * 0.02
            return false
        }
        val voice = levelDb >= noiseFloor + marginDb
        if (voice) lastVoiceAt = nowMs
        return voice || (nowMs - lastVoiceAt) <= hangoverMs
    }
}
