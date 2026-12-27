/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: ui/audio-worklet.js
 * Role: Audio processing, echo/noise handling or speech output.
 * Declarations: types/classes: Microphone
 * Imports/dependencies detected: none detected
 * Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// The AudioContext provides mono PCM at the rate chosen by the active backend.
class Microphone extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buffer = new Float32Array(Math.floor(sampleRate / 100))
    this.at = 0
  }
  process(inputs) {
    const samples = inputs[0]?.[0]
    if (samples)
      for (const sample of samples) {
        this.buffer[this.at++] = sample
        if (this.at === this.buffer.length) {
          this.port.postMessage(this.buffer)
          this.at = 0
        }
      }
    return true
  }
}
registerProcessor('microphone', Microphone)
