/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/workflow-learning.js
 * Role: Local workflow-learning command parser and privacy-preserving step-template builder.
 * Declarations: learningCommand, phrases, shortcuts, WorkflowLesson (field, template, add, draft).
 * Imports/dependencies: ./commands local shortcut parser, maxSteps and command-prefix normalizer.
 * Trust boundary: Only a fixed vocabulary of safe shortcuts is learned; typed values become placeholders and clicks become fresh control-name placeholders. Raw coordinates, screen labels, input text and model responses are not stored.
 * Provenance: exact uploaded ZIP payload SHA-256 10445953a9623b75109ea0925c2dd78e3a409fb8b919adf101cdfe06d8ba55f8; upstream Git blob body c24d5d2bd1d029607cfb2f714d37e6bf5eb9b98a from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_79.md
 */
const { local, maxSteps, withoutCommandPrefix } = require("./commands");

// Reserve malformed requests too. Only a typed request from the bar can
// change what is being learned. Other entry points just recognize the prefix.
function learningCommand(text) {
  const line = withoutCommandPrefix(text.trim());
  const match = /^(learn|review|cancel)\s+workflows?\b/i.exec(line);
  if (!match) return;
  if (/^cancel\s+workflow$/i.test(line)) return { action: "cancel" };
  if (/^review\s+workflow$/i.test(line)) return { action: "review" };
  const learn = /^learn\s+workflow\s+([a-z][a-z0-9 -]*)$/i.exec(line);
  const name = learn?.[1].toLowerCase().replace(/ +/g, "-");
  if (!name || name.length > 48) return { action: "invalid" };
  return { action: "learn", name };
}

// Select phrases from a fixed vocabulary. Even a valid key such as a single
// digit can be part of a private value. Never reconstruct text from keys.
const phrases = [
  "find on page",
  "new tab",
  "next tab",
  "previous tab",
  "last tab",
  "address bar",
  "go back",
  "go forward",
  "zoom in",
  "zoom out",
  "reset zoom",
  "page up",
  "page down",
  "select all",
  "scroll to the top",
  "scroll to the bottom",
  "press tab",
  "press shift+tab",
  "press enter",
  "press escape",
  "press up",
  "press down",
  "press left",
  "press right",
];
const shortcuts = new Map(
  phrases.map((phrase) => [local(phrase, "auto").text, phrase]),
);

class WorkflowLesson {
  constructor(name) {
    this.name = name;
    this.lines = [];
    this.fields = { text: 0, control: 0 };
  }

  field(kind) {
    const count = ++this.fields[kind];
    return "{{" + kind + (count === 1 ? "" : count) + "}}";
  }

  // Called only with normalized desktop actions after the executor returns.
  // Store neither requests nor screen data. A click needs a fresh unique
  // control name at replay, never the old coordinates or a recorded label.
  template(step) {
    switch (step.action) {
      case "type":
        return "type " + this.field("text");
      case "click":
        return "click " + this.field("control");
      case "press":
        return shortcuts.get(step.text);
      case "open": {
        const command = "open " + step.text;
        const parsed = local(command, "auto");
        if (parsed?.action === "open" && parsed.text === step.text)
          return command;
        break;
      }
      case "scroll":
        if (
          step.x == null &&
          step.y == null &&
          Number.isInteger(step.dy) &&
          step.dy &&
          Math.abs(step.dy) <= 3000
        )
          return (
            (step.dy < 0 ? "scroll up " : "scroll down ") + Math.abs(step.dy)
          );
        break;
      case "wait":
        return "wait";
    }
  }

  add(steps) {
    if (this.failed) return;
    for (const step of steps) {
      const line = this.template(step);
      if (!line || this.lines.length === maxSteps) {
        // Dropping one step might turn the next key into a different action.
        this.lines = [];
        this.failed = true;
        return;
      }
      this.lines.push(line);
    }
  }

  draft() {
    if (this.failed || !this.lines.some((line) => line !== "wait")) return;
    return "save workflow " + this.name + " " + JSON.stringify(this.lines);
  }
}

module.exports = { learningCommand, WorkflowLesson };
