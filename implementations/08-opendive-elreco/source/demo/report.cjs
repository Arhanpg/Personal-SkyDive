/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: demo/report.cjs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: median, summarize
 * Imports/dependencies detected: ./results/cues.json, node:fs, node:path
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Recompute the first visible answer or validated action from the recorded clock.
const cues = require("./results/cues.json");
const fs = require("node:fs");
const path = require("node:path");
function median(values) {
  const a = [...values].sort((a, b) => a - b);
  if (!a.length) return null;
  return (a[Math.floor((a.length - 1) / 2)] + a[Math.floor(a.length / 2)]) / 2;
}
function summarize(events) {
  const rows = cues.map((cue, i) => {
    const turn = events.filter(
      (e) => e.t >= cue.start && e.t < (cues[i + 1]?.start ?? 60),
    );
    const question = cue.text.endsWith("?");
    const actions = turn.filter((e) => e.kind === "act");
    const output = question
      ? turn.find((e) => e.kind === "preview" || e.kind === "done")
      : actions[0];
    const ms = output
      ? (output.ms ?? Math.round(output.t * 1000) - cue.lastSpeechMs)
      : null;
    const label = cue.text.startsWith("Point");
    const correct = question
      ? !actions.length &&
        turn.some(
          (e) =>
            ["status", "done"].includes(e.kind) &&
            (cue.text.includes("flour") ? /\b500\b|500g/ : /\b250\b|250g/).test(
              e.value,
            ),
        )
      : actions.length === 1 &&
        (label
          ? output.value.action === "label" &&
            turn.some((e) => e.kind === "hit" && e.value === true)
          : cue.text.startsWith("Press")
            ? output.value.action === "press" &&
              /^space$/i.test(output.value.text)
            : output.value.action === "scroll" &&
              output.value.dy === (cue.text.includes("up") ? -600 : 600));
    return { command: cue.text, ms, correct, vision: label || question };
  });
  const complete = rows.filter((r) => r.ms != null);
  return {
    rows,
    correct: rows.filter((r) => r.correct).length,
    median: median(complete.map((r) => r.ms)),
    visual: median(complete.filter((r) => r.vision).map((r) => r.ms)),
  };
}
if (require.main === module) {
  for (const name of process.argv.slice(2).length
    ? process.argv.slice(2)
    : fs
        .readdirSync(__dirname + "/results")
        .filter((n) => n != "cues.json" && n.endsWith(".json"))
        .map((n) => __dirname + "/results/" + n)) {
    const { rows, correct, median, visual } = summarize(
      JSON.parse(fs.readFileSync(name)),
    );
    console.log(
      path.basename(name),
      rows.map((r) => r.ms ?? "missed").join(" "),
      { correct, median, visual },
    );
  }
}
module.exports = { summarize };
