/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/complete.js
 * Role: fast local command-completion classifier for speech recognition.
 * Declarations: complete.
 * Imports/dependencies: local command parser and numbered navigation shortcuts.
 * Trust boundary: classifier only; it does not dispatch desktop input.
 * Source provenance: upstream saadkamal/opensky commit 6fb9c873135217752efc7925e1d62931d80c469e; this imported upstream snapshot is not byte-identical to the ZIP snapshot. See FILE_LEVEL_AUDIT_BATCH_68.md.
 */
const { navigation, spoken } = require("./commands");
const { numberCommand } = require("./controls/numbers");

// Are these words a whole built-in command, so Opensky can act after a short
// pause? This only decides how long to wait. It never runs anything.
// “Click” can go on with “the second tab”, and typed words or a pressed key
// may be only the start. Those wait, and so does anything for the AI.
function complete(text, shortcuts, language) {
  if (["show", "hide"].includes(numberCommand(text, false, language)))
    return true;
  const step = shortcuts.peek(text, language);
  if (["scroll", "open", "copy_region"].includes(step?.action)) return true;
  return (
    step?.action === "press" &&
    (navigation(step) || !/^press\b/.test(spoken(text)))
  );
}
module.exports = { complete };
