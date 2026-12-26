/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/audio.js
 * Role: Audio processing, echo/noise handling or speech output.
 * Declarations: types/classes: PCM
 * Imports/dependencies detected: none detected
 * Execution context: Electron main app starts at app/main.js; scripts/start.js wires desktop launch; bin/opensky-cli.js is the CLI. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

class PCM extends AudioWorkletProcessor {
  constructor() {
    super();
    // Send 20 ms blocks at the AudioContext's native rate for this provider.
    this.chunk = new Int16Array(sampleRate / 50);
    this.offset = 0;
  }
  process(inputs) {
    for (const sample of inputs[0][0] || []) {
      this.chunk[this.offset++] = Math.max(-1, Math.min(1, sample)) * 32767;
      if (this.offset === this.chunk.length) {
        this.port.postMessage(this.chunk.buffer);
        this.offset = 0;
      }
    }
    return true;
  }
}
registerProcessor("pcm", PCM);
