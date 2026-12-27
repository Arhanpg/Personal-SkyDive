/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/controls/confirmation-speech.js
 * Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
 * Declarations: callables: offlineConfirmation
 * Imports/dependencies detected: node:child_process, node:fs, node:path, ../whisper
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Fallback for Windows source builds without the optional local voice server.
// The command has no network endpoint. Audio is sent over stdin, never a file.
const { spawn } = require("node:child_process");
const { existsSync } = require("node:fs");
const { join, dirname } = require("node:path");
const { model } = require("../whisper");
function offlineConfirmation(root) {
  const program = join(root, "b5907", "Release", "whisper-cli.exe");
  const weights = join(root, model);
  if (!existsSync(program) || !existsSync(weights)) return null;
  return (wav, signal) =>
    new Promise((resolve) => {
      if (signal.aborted) return resolve("");
      const input = Buffer.from(wav.split(",")[1], "base64");
      if (input.length > 320000) return resolve("");
      const child = spawn(
        program,
        [
          "-m",
          weights,
          "-l",
          "auto",
          "-nt",
          "-np",
          "-ng",
          "-otxt",
          "-of",
          "-",
          "-f",
          "-",
        ],
        {
          cwd: dirname(program),
          windowsHide: true,
          stdio: ["pipe", "pipe", "ignore"],
          timeout: 7000,
          signal,
          env: {
            SystemRoot: process.env.SystemRoot,
            PATH: process.env.SystemRoot + "\\System32",
          },
        },
      );
      let output = "";
      child.on("error", () => resolve(""));
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (data) => {
        output += data;
        if (output.length > 512) child.kill();
      });
      child.stdin.on("error", () => resolve(""));
      child.once("close", (code) =>
        resolve(code === 0 && !signal.aborted ? output.trim() : ""),
      );
      child.stdin.end(input);
    });
}
module.exports = { offlineConfirmation };
