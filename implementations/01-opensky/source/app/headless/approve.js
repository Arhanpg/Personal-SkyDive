// The desktop reviews guarded steps in its own window. Headless, the only
// channel the model and a pipe can't answer is the controlling terminal, so
// approval is read from /dev/tty and never from stdin. Each prompt shows a new
// code, so keys typed before it appeared, including by the model, don't count.
/**
 * Human-in-the-loop approval adapter for the headless CLI.
 *
 * A guarded batch is approved only through the controlling terminal opened
 * independently from stdin. It prints a fresh one-use random numeric code and
 * accepts only an exact match within 24 seconds. This prevents model output,
 * piped request input or text in a launched application from approving actions.
 */
const fs = require("node:fs");
const tty = require("node:tty");
const { randomInt } = require("node:crypto");
const { createInterface } = require("node:readline");

/**
 * Open the current controlling terminal read/write and verify it is a real TTY.
 * Returns a dedicated ReadStream and synchronous writer; returns null for a
 * missing path, file, pipe or non-terminal descriptor. Never falls back to stdin.
 */
function openTerminal(file = "/dev/tty") {
  let fd;
  try {
    fd = fs.openSync(file, "r+");
  } catch {
    return null;
  }
  if (!tty.isatty(fd)) {
    fs.closeSync(fd);
    return null;
  }
  return {
    input: new tty.ReadStream(fd),
    write: (text) => fs.writeSync(fd, text),
  };
}

// Escape control and format characters so model text can't move the cursor,
// clear a line or reorder what the terminal shows. Newlines and tabs stay.
// Render a UTF-16 code unit as a reversible JSON-style escape sequence.
const escapeCodeUnit = (u) =>
  "\\u" + u.charCodeAt(0).toString(16).padStart(4, "0");
/**
 * Escape Unicode control/format characters before model-supplied text reaches
 * the terminal. Newlines/tabs are retained; supplementary-plane characters
 * are emitted as two valid surrogate escapes instead of malformed code points.
 */
const printable = (text) =>
  String(text).replace(/(?![\n\t])\p{C}/gu, (c) =>
    c.length === 1
      ? escapeCodeUnit(c)
      : escapeCodeUnit(c[0]) + escapeCodeUnit(c[1]),
  );
// Match the desktop approval's hidden characters. Keep the quoted text
// reversible, including a literal backslash followed by an escape.
/**
 * JSON-quote literal text for the approval prompt, then escape Unicode line/
 * paragraph separators and invisible Hangul fillers so the displayed text is
 * unambiguous while JSON.parse(displayed) still reconstructs the same string.
 */
const quote = (text) =>
  printable(JSON.stringify(text)).replace(
    /[\p{Zl}\p{Zp}\u115f\u1160\u3164\uffa0]/gu,
    escapeCodeUnit,
  );
// Actions whose coordinate fields are meaningful to the headless runner.
const pointer = (a) => a === "move" || a.includes("click") || a === "scroll";

// Only the fields the runner uses for this action, already validated.
/**
 * Summarize only the fields the runner will use for this validated action.
 * Irrelevant extra fields are omitted so hidden text cannot masquerade as
 * additional instructions in the terminal prompt.
 */
function describe({ action, x, y, dy, text }) {
  return [
    action.replaceAll("_", " "),
    pointer(action) && x != null && `at ${x / 10}% across, ${y / 10}% down`,
    action === "scroll" && `by ${dy}`,
    ["type", "press", "open", "label"].includes(action) && quote(text),
  ]
    .filter(Boolean)
    .join(" ");
}

// As long as the app waits. No answer means no.
const wait = 24000;

// Null if nobody answered in time.
/**
 * Wait for one terminal line, close, AbortSignal or 24-second deadline.
 * It records wall-clock start as well as using a timer because the computer may
 * sleep and the timer can fire late; an answer received after the deadline is
 * still rejected. Every settlement path removes listeners and clears timer.
 */
function answer(lines, signal) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const asked = Date.now();
    const timer = setTimeout(() => finish(resolve, null), wait);
    const cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
      lines.removeListener("line", onLine);
      lines.removeListener("close", onClose);
    };
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      fn(value);
    };
    // After the computer slept, an answer can come before the timer runs.
    const onLine = (line) =>
      finish(resolve, Date.now() - asked < wait ? line : null);
    const onClose = () => finish(resolve, "");
    const abort = () => finish(reject, Error("Cancelled"));
    if (signal?.aborted) return abort();
    signal?.addEventListener("abort", abort, { once: true });
    lines.once("line", onLine);
    lines.once("close", onClose);
  });
}

/**
 * Create the CLI's approval callback with injectable terminal/code sources.
 * Each call checks cancellation before opening /dev/tty, prints the complete
 * validated action summary and a fresh four-digit code, and requires the exact
 * code followed by Enter. Any other input, terminal close, timeout or abort
 * rejects. If a TTY is unavailable, it fails closed before the runner sends
 * input. The terminal stream is always closed/destroyed in finally.
 */
function terminalApprover({

  open = openTerminal,
  code = () => String(randomInt(1000, 10000)),
} = {}) {
  return async function approve(steps, signal) {
    // A cancelled batch must not show its prompt over the next request's.
    if (signal?.aborted) throw Error("Cancelled");
    const terminal = open();
    if (!terminal)
      throw Error(
        "Paused · Clicks and typing need approval in a terminal. Nothing was sent.",
      );
    // Generate a fresh code for every approval prompt; old terminal input cannot reuse it.
    const expected = code();
    const lines = createInterface({ input: terminal.input, terminal: false });
    try {
      terminal.write(
        "\nOpensky wants to:\n" +
          steps.map((s) => "  " + describe(s) + "\n").join("") +
          `Type ${expected} and press Enter to allow, anything else to refuse: `,
      );
      // A code is accepted only within the live prompt's 24-second validity window.
      const reply = await answer(lines, signal);
      if (reply === null)
        throw Error("Action cancelled. Nobody answered within 24 seconds.");
      if (reply.trim() !== expected) throw Error("Action cancelled");
    } finally {
      lines.close();
      terminal.input.destroy();
    }
  };
}

module.exports = { terminalApprover, openTerminal, describe, printable };
