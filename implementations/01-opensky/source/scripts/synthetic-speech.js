/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 5 of 41
 * File: scripts/synthetic-speech.js
 * ZIP original bytes: 833
 * ZIP original SHA-256: 54eb19e85f74a3ce4d9256c900bdccf827baec70ae4f9f8000df3dc9d37f8709
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { tmpdir } = require("node:os");

function speech(rate, prompt, voice) {
  const dir = fs.mkdtempSync(path.join(tmpdir(), "opensky-speech-"));
  try {
    const raw = path.join(dir, "voice.aiff"),
      wav = path.join(dir, "voice.wav");
    execFileSync("/usr/bin/say", [
      ...(voice ? ["-v", voice] : []),
      "-o",
      raw,
      prompt,
    ]);
    execFileSync("/usr/bin/afconvert", [
      raw,
      "-f",
      "WAVE",
      "-d",
      "LEI16@" + rate,
      "-c",
      "1",
      wav,
    ]);
    const bytes = fs.readFileSync(wav);
    return bytes.subarray(bytes.indexOf("data") + 8);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
module.exports = speech;
