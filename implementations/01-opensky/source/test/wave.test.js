/**
 * PERSONAL SKYDIVE — SOURCE-FIRST TEST AUDIT
 * Batch 83 | file 41 of 41
 * Test file: test/wave.test.js
 * Coverage: PCM16 waveform level calculation, buffer offsets, complete-sample handling and empty inputs.
 * ZIP manifest SHA-256: e54eb4cb0b1f872688826abe0081263eeed0e2e97e50c985864fe228ca98454b
 * Full review and execution status: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md
 * Test source preserved unchanged.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const { loudness } = require("../app/wave");

test("the meter ignores loud samples outside the microphone slice", () => {
  const storage = Buffer.alloc(1024, 0x7f);
  const quiet = storage.subarray(100, 740).fill(0);
  assert.equal(loudness(quiet), 0);
  assert.equal(loudness(new Int16Array(storage.buffer, 100, 320)), 0);
});

test("unaligned views measure only complete little-endian PCM16 samples", () => {
  // +1024 and -1024 have the same power. The last byte is half a sample.
  const bytes = Uint8Array.of(127, 0, 4, 0, 252, 127, 127);
  const level = loudness(Uint8Array.of(0, 4).buffer);
  assert.ok(level > 0 && level < 1);
  assert.equal(loudness(bytes.subarray(1, 5)), level);
  assert.equal(loudness(new DataView(bytes.buffer, 1, 5)), level);
});

test("the meter reads zero without a complete sample", () => {
  assert.equal(loudness(new ArrayBuffer(0)), 0);
  assert.equal(loudness(Buffer.alloc(0)), 0);
  assert.equal(loudness(Uint8Array.of(255)), 0);
});
