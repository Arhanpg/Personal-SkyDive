/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: demo/showcase/voice.cjs
 * Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
 * Declarations: callables: render
 * Imports/dependencies detected: kokoro-js, node:path, node:os
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// The speaker is the person asking. OpenDive's replies appear on screen.
const { KokoroTTS } = require("kokoro-js");
const path = require("node:path");
const tmp = process.env.TEMP || require("node:os").tmpdir();
const requests = [
  "Check my Amazon orders.",
  "Add the delivered studio gear to my expense sheet, then draft a reimbursement email.",
  "Don't send it.",
  "Press space.",
  "Press right.",
];
async function render() {
  const tts = await KokoroTTS.from_pretrained(
    "onnx-community/Kokoro-82M-v1.0-ONNX",
    { dtype: "q8", device: "cpu" },
  );
  for (const [i, line] of requests.entries()) {
    const wav = await tts.generate(line, { voice: "af_heart", speed: 1.04 });
    await wav.save(path.join(tmp, "voice-" + i + ".wav"));
    console.log(line, wav.audio.length / wav.sampling_rate);
  }
}
render().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
