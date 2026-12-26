/**
 * Local command grammar and model desktop-action schema/validator.
 *
 * This module converts short spoken/text commands into deterministic actions,
 * normalizes app/key names, tracks safe scroll follow-ups, defines the model's
 * desktop tool contract and validates every proposed action before execution.
 * It also contains the controlled-reference path for providers that support
 * one-use control references rather than raw screen coordinates.
 */
const { quickCommand, withoutTrailingPunctuation } = require("./languages");
const { shortcut } = require("./shortcuts");
const { windowsApps } = require("./windows-apps");
const folders = ["desktop", "downloads", "documents", "pictures", "videos"];
const programs = {
  calendar: ["Calendar", "outlookcal:"],
  mail: ["Mail", "mailto:"],
  calculator: ["Calculator", "calc.exe"],
  notes: ["Notes", "notepad.exe"],
  files: ["Finder", "explorer.exe"],
  browser: ["Safari", "https://www.google.com"],
  settings: ["System Settings", "ms-settings:"],
  music: ["Music", "spotify:"],
  camera: ["Photo Booth", "microsoft.windows.camera:"],
  spotify: ["Spotify", "spotify:"],
  chrome: ["Google Chrome"],
  slack: ["Slack", "slack:"],
  discord: ["Discord", "discord:"],
  textedit: ["TextEdit", "notepad.exe"],
  notepad: ["TextEdit", "notepad.exe"],
};
const appNames = [...Object.keys(programs), ...folders];
if (process.platform === "win32")
  for (const name of windowsApps)
    if (!appNames.includes(name)) appNames.push(name);
// Names models often use for the same programs.
const aliases = {
  safari: "browser",
  "web browser": "browser",
  "default browser": "browser",
  "google chrome": "chrome",
  "microsoft edge": "edge",
  "microsoft word": "word",
  "microsoft excel": "excel",
  "microsoft teams": "teams",
  "visual studio code": "vscode",
  "vs code": "vscode",
  finder: "files",
  "file explorer": "files",
  "system settings": "settings",
  "system preferences": "settings",
  "photo booth": "camera",
  "apple music": "music",
};
// "Chrome", "Google Chrome.app" and "Safari" mean listed programs.
/**
 * Normalize an application/folder phrase to the internal registry key.
 * Whitespace/case and a trailing .app suffix are normalized before alias lookup.
 * This does not authorize an app; callers must still check appNames/programs.
 */
function appName(text) {
  const name = text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\.app$/, "");
  return Object.hasOwn(aliases, name) ? aliases[name] : name;
}
// Keep the initial instructions and first-call correction in sync.
const openHint =
  "Use open only for listed app and folder names. It cannot search. For an unlisted app, use a clearly identified icon on the current screen or explain the limitation. Never substitute a different app. For a website, open browser, press primary+l, type its address and press enter.";
const shortcutHint =
  "Use press for one key or chord such as down, enter, primary+l or primary+c. Modifiers (primary for Cmd or Ctrl, ctrl, alt, shift, meta) cannot be pressed alone.";

// Every desktop driver accepts these chords.
const chordPattern =
  "(?:(?:primary|ctrl|alt|shift|meta)\\s*\\+\\s*){0,4}(?:[a-z0-9,./=[\\]-]|space|enter|tab|escape|backspace|delete|home|end|left|right|up|down|pageup|pagedown)";
const chordOnly = new RegExp("^" + chordPattern + "$", "i");
// Models and people spell the same keys many ways. Map every alias onto a
// canonical chord the drivers and chordPattern already accept.
const aliasKeys = {
  control: "ctrl",
  ctl: "ctrl",
  cmd: "primary",
  command: "primary",
  win: "meta",
  windows: "meta",
  super: "meta",
  os: "meta",
  gui: "meta",
  option: "alt",
  opt: "alt",
  return: "enter",
  cr: "enter",
  esc: "escape",
  del: "delete",
  bs: "backspace",
  spacebar: "space",
  "space bar": "space",
  arrowup: "up",
  arrow_up: "up",
  "arrow up": "up",
  arrowdown: "down",
  arrow_down: "down",
  "arrow down": "down",
  arrowleft: "left",
  arrow_left: "left",
  "arrow left": "left",
  arrowright: "right",
  arrow_right: "right",
  "arrow right": "right",
  pgup: "pageup",
  page_up: "pageup",
  "page up": "pageup",
  prior: "pageup",
  pgdn: "pagedown",
  page_down: "pagedown",
  "page down": "pagedown",
  next: "pagedown",
  equal: "=",
  equals: "=",
  minus: "-",
  dash: "-",
  hyphen: "-",
  comma: ",",
  period: ".",
  dot: ".",
  slash: "/",
  forwardslash: "/",
  bracketleft: "[",
  leftbracket: "[",
  bracketright: "]",
  rightbracket: "]",
};
// Empty components stay in the result so chordOnly and the drivers reject
// "+delete", "ctrl++a" and "ctrl+enter+" instead of dropping them. A literal
// plus stays unsupported: unshifted "=" types "=" on a US layout.
/**
 * Canonicalize human/spoken key names and chord separators.
 * Known aliases map to driver vocabulary (e.g. command→primary and esc→escape).
 * Empty plus-separated components are retained so the final chord regex rejects
 * malformed expressions instead of repairing them into a different shortcut.
 */
function normalizeShortcut(value) {
  return value
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s*\+\s*/g, "+")
    .split("+")
    .map((part) => (Object.hasOwn(aliasKeys, part) ? aliasKeys[part] : part))
    .join("+");
}

// Workflows also accept these prefixes but their values are case-sensitive.
// Whisper can write the greeting as a sentence, such as “Hey Opensky. Scroll down.”
/**
 * Remove recognized wake/greeting/polite prefixes from a spoken instruction.
 * The remaining command text is preserved; this helper does not interpret it.
 */
function withoutCommandPrefix(input) {
  return input
    .replace(/^(?:hey,?\s+)?open\s*sky[,.!]?\s+/i, "")
    .replace(/^(?:please,?\s+)?(?:can|could)\s+you\s+/i, "")
    .replace(/^please,?\s+/i, "");
}
/**
 * Normalize user speech for local command matching: lowercase, trim outer
 * whitespace/punctuation, collapse internal whitespace and remove trailing
 * "please" after stripping the supported wake phrase.
 */
function spoken(input) {
  const text = withoutTrailingPunctuation(input.trim().toLowerCase())
    .trim()
    .replace(/\s+/g, " ");
  return withoutCommandPrefix(text).replace(/,? please$/, "");
}
/**
 * Remove trailing sentence punctuation from ASR text without destroying
 * literal punctuation-key shortcuts (notably primary+.) or the final "with"
 * marker in a run-workflow command whose following argument may arrive later.
 */
function cleanTranscript(input, language) {
  const line = input.trim();
  // A literal period can be the key in an otherwise complete shortcut.
  if (/[+\s]\.$/.test(line)) {
    const step = local(line, language);
    if (step?.action === "press" && step.text.endsWith(".")) return line;
  }
  const cleaned = line.replace(/[.!?。]+$/u, "").trimEnd();
  // Dropping the entire input in "run workflow note with ..." would
  // turn the argument marker into part of a different name, "note-with".
  if (
    /\swith$/i.test(cleaned) &&
    /^run\s+workflow\s+/i.test(withoutCommandPrefix(cleaned))
  )
    return line;
  return cleaned;
}
// Chinese command forms are enabled in auto/Chinese language modes.
const chineseCommands = (language = "auto") =>
  ["auto", "zh", "zh-Hans", "zh-Hant"].includes(language);
const arrows = { 左: "left", 右: "right", 上: "up", 下: "down" };

/**
 * Parse deterministic commands before involving a model.
 *
 * Supports literal "type" and "label", selected Chinese Chrome/arrow-key
 * commands, allowlisted app/folder opening, the shared shortcut grammar,
 * canonical "press" chords, bare click, short recording requests and finally
 * the shared quickCommand language grammar. Unrecognized phrases return the
 * quickCommand result (often null) rather than guessing a target coordinate.
 */
function local(input, language, platform = process.platform) {
  const typed = /^type ([\s\S]+)$/i.exec(input.trimStart());
  if (typed && typed[1].trim()) return { action: "type", text: typed[1] };
  const label = /^label ([\s\S]+)$/i.exec(input.trim());
  if (label) return { action: "label", text: label[1], x: 500, y: 400 };
  if (chineseCommands(language)) {
    if (
      /^(?:打开|打開|开启|開啟) *(?:Google +)?Chrome[。！.!]?$/i.test(
        input.trim(),
      )
    )
      return { action: "open", text: "chrome" };
    const arrow = /^按下?向([左右上下])[键鍵][。！.!]?$/.exec(input.trim());
    if (arrow) return { action: "press", text: arrows[arrow[1]] };
  }
  const text = spoken(input);
  // "Open up Safari", "open the calculator app" and "open my pictures folder".
  const open =
    /^open (?:up )?(?:(?:my|the) )?([a-z ]+?)(?: (app|folder))?$/.exec(text);
  if (open) {
    const name = appName(open[1]);
    const kind = open[2];
    if (
      (kind !== "app" && folders.includes(name)) ||
      (kind !== "folder" &&
        (Object.hasOwn(programs, name) ||
          (platform === "win32" && windowsApps.includes(name))))
    )
      return { action: "open", text: name };
  }
  const step = shortcut(text, platform);
  if (step) return step;
  // Keep punctuation keys (press primary+.) intact and accept key aliases.
  // Normalize and validate each candidate in order: the raw text, then
  // prefixes stripped with the literal period kept, then the spoken form.
  // An invalid candidate falls through, so negations and added actions that
  // merely contain "press ..." stay rejected.
  const key = /^press ([\s\S]+)$/i;
  const spaced = input.trim().replace(/\s+/g, " ");
  for (const candidate of [input.trim(), withoutCommandPrefix(spaced), text]) {
    const chord = key.exec(candidate);
    if (!chord) continue;
    // Speech often omits the plus signs. Only split leading modifiers,
    // leaving names like "page down" and the model's grammar intact.
    let press = normalizeShortcut(chord[1]);
    if (!press.includes("+") && press.includes(" ")) {
      const words = press.split(" ");
      const modifiers = [];
      while (modifiers.length < 4 && words.length > 1) {
        const key = normalizeShortcut(words[0]);
        if (!/^(primary|ctrl|alt|shift|meta)$/.test(key)) break;
        modifiers.push(key);
        words.shift();
      }
      press = [...modifiers, normalizeShortcut(words.join(" "))].join("+");
    }
    if (chordOnly.test(press)) return { action: "press", text: press };
  }
  if (text === "click") return { action: "click" };
  const record = /^record (\d+)(?: seconds?)?$/.exec(text);
  if (record) return { action: "record", seconds: +record[1] };
  return quickCommand(input, language);
}

// Exact navigation commands can run locally after a short pause.
/**
 * Identify deterministic navigation-only actions eligible for the local fast
 * path. This deliberately excludes typing, clicking and arbitrary coordinates.
 */
function navigation(step) {
  return (
    step?.action === "scroll" ||
    step?.action === "open" ||
    (step?.action === "press" &&
      /^(?:primary\+[0-9tfl=-]|ctrl\+(?:shift\+)?tab|pageup|pagedown|left|right|up|down)$/.test(
        step.text,
      ))
  );
}

// Resolve a short follow-up only after a successful local scroll. Never infer
// clicks, target coordinates, or a direction from a model's previous actions.
/**
 * Track the last successful local scroll so a short "a little more" follow-up
 * can repeat only its direction. It never infers click targets or remembers
 * arbitrary model actions.
 */
class LocalCommands {
  constructor(now = () => performance.now()) {
    this.now = now;
  }
  reset() {
    this.previous = null;
  }
  match(input, language) {
    const step = this.peek(input, language);
    this.reset();
    return step;
  }
  // The same answer, without using up the follow-up.
  /**
   * Resolve the same command as match() without consuming the scroll context.
   * The follow-up window is 15 seconds; repeated scroll magnitude is fixed at
   * 200 units and direction is copied from the last successful scroll.
   */
  peek(input, language = "auto") {
    const { previous } = this;
    if (
      previous &&
      this.now() - previous.at < 15000 &&
      (/^(?:a little more|a bit more|scroll a little more)$/.test(
        spoken(input),
      ) ||
        (chineseCommands(language) &&
          /^(?:再滚动一点|再滾動一點|再捲動一點)[。！？.!?]?$/.test(
            input.trim(),
          )))
    )
      return { action: "scroll", dy: previous.direction * 200 };
    return local(input, language);
  }
  /**
   * Record context only for a non-zero scroll that actually completed.
   * A zero scroll or any other action leaves no new follow-up context.
   */
  completed(step) {
    if (step.action === "scroll" && step.dy)
      this.previous = { at: this.now(), direction: Math.sign(step.dy) };
  }
}
const actions = [
  "open",
  "move",
  "click",
  "double_click",
  "right_click",
  "scroll",
  "press",
  "type",
  "label",
  "box",
  "line",
  "copy_region",
  "record",
  "wait",
];
const { effects } = require("./controls/cost");
const number = { type: "number", minimum: 0, maximum: 1000 };
const maxSteps = 8;
// An AI that never finishes would click and cost money forever. Each request
// gets this many rounds. Then the person decides if it should go on.
const maxRounds = 20;
const longPause =
  "Paused · This is taking a while. Check the screen, then carry on if it’s going well.";
const tool = {
  type: "function",
  name: "desktop",
  description: `Perform 1–${maxSteps} ordered actions per call, including waits. All positions and dimensions use 0 to 1000 on each axis. For copy_region give x, y, w and h of the requested image. To copy text, use the app's Copy command. Inspect the new screen before the next batch.`,
  parameters: {
    type: "object",
    required: ["steps"],
    properties: {
      steps: {
        type: "array",
        minItems: 1,
        maxItems: maxSteps,
        items: {
          type: "object",
          required: ["action", "effect"],
          properties: {
            action: { type: "string", enum: actions },
            x: number,
            y: number,
            w: number,
            h: number,
            text: {
              type: "string",
              description:
                "Literal typing, label, shortcut or app name: " +
                appNames.join(", "),
            },
            dy: {
              type: "integer",
              minimum: -3000,
              maximum: 3000,
              description:
                "Scroll by an integer from -3000 to 3000. Positive scrolls down. In a small list, use less than its height so nothing is skipped.",
            },
            seconds: {
              type: "number",
              description: "Recording length, 1–15 seconds",
            },
            effect: {
              type: "string",
              enum: effects,
              description:
                "What this step itself causes. pay: buys, books or orders. delete: removes anything. send: sends, posts, publishes or shares. move: moves or renames files. run: runs a command. agree: accepts terms, installs or grants access. Otherwise none. Opensky asks the person first.",
            },
          },
        },
      },
    },
  },
};
// Only these validation errors may request a new plan before dispatch. The hint
// tells the model what to change. A reference to a control, a view boundary or a
// driver failure must never request another click.
/**
 * Structured validation error that can carry a corrective hint for the model.
 * Only locally classified invalid plans should be eligible for regeneration;
 * runtime target/driver failures are different and must not trigger retries.
 */
class InvalidPlan extends Error {
  constructor(message, hint) {
    super(message);
    this.hint = hint;
  }
}
// Position failures tell the model to use the latest 0..1000 screen coordinates.
class InvalidPosition extends InvalidPlan {
  constructor(message) {
    super(
      message,
      "Give x and y from 0 to 1000 on the latest image. For copy_region give x, y, w and h of the requested image. To copy text, use the app's Copy command. If the target is unclear, ask the user.",
    );
  }
}
// Raised when a desktop call has zero steps or more than maxSteps.
class InvalidStepCount extends InvalidPlan {}
// Raised when a model step omits or misclassifies its declared consequence.
class InvalidEffect extends InvalidPlan {
  constructor(message) {
    super(
      message,
      "Give every step an effect from the list, also a label or a box. Use none if it causes nothing.",
    );
  }
}
// Raised for an app/shortcut that is outside the fixed supported vocabulary.
class UnsupportedCommand extends InvalidPlan {}

// Each call needs its own picture. If several come at once, the first one runs,
// and the AI hears this about the others.
const oneAtATime =
  "Not sent. Send one call at a time and inspect the new screen before the next one.";

// The same actions in nearly the same places.
/**
 * Detect a repeated action batch to prevent loops against an unchanged screen.
 * Action/ref/text/scroll delta must match; coordinates may differ by at most
 * 25 normalized units per axis. Both arrays must have equal length/order.
 */
const repeats = (before, now) =>
  before.length === now.length &&
  now.every((step, i) => {
    const old = before[i];
    return (
      step.action === old.action &&
      step.ref === old.ref &&
      step.text === old.text &&
      step.dy === old.dy &&
      Math.abs((step.x ?? 0) - (old.x ?? 0)) <= 25 &&
      Math.abs((step.y ?? 0) - (old.y ?? 0)) <= 25
    );
  });

// Only a client with the person's permission and a one-use observation can
// resolve a reference. Raw references must never reach the input executor.
/**
 * Require the opt-in provider capability plus observe() and bind() before
 * permitting control references. A raw model-supplied ref alone is not trusted.
 */
const supportsReferences = (client) =>
  client?.controlRefs === true &&
  typeof client.observe === "function" &&
  typeof client.bind === "function";
const usesReference = (s) =>
  s?.action === "click_control" || (s != null && Object.hasOwn(s, "ref"));
/**
 * Validate the special single-step control-reference form.
 * References must be one click_control step, carry a provider-issued-looking
 * c<12 hex>-<1..99> token and a valid effect, and contain no extra fields.
 * Misplaced/unsupported references throw a plain Unsupported action error so
 * providers cannot "repair" them into ordinary coordinate-based clicks.
 */
function referenceStep(steps) {
  // A misplaced reference isn't an ordinary batch-size mistake. It must
  // never trigger the provider's automatic correction of malformed lists.
  if (usesReference(steps)) throw Error("Unsupported action");
  if (!Array.isArray(steps) || !steps.some(usesReference)) return null;
  const [step] = steps;
  if (
    steps.length !== 1 ||
    step?.action !== "click_control" ||
    typeof step.ref !== "string" ||
    !/^c[0-9a-f]{12}-[1-9][0-9]?$/.test(step.ref) ||
    !effects.includes(step.effect) ||
    Object.keys(step).some((k) => !["action", "ref", "effect"].includes(k))
  )
    throw Error("Unsupported action");
  return step;
}
/**
 * Validate normal model steps or allow a controlled-reference step only when
 * the client exposes the reference protocol and the caller supplies binding().
 */
function modelSteps(steps, client, binding) {
  if (!referenceStep(steps)) return validateModel(steps);
  if (!supportsReferences(client) || typeof binding !== "function")
    throw Error("Unsupported action");
  return steps;
}
/**
 * Produce the desktop tool schema suited to one provider.
 * The base schema is reused when no optional capabilities are needed; otherwise
 * it is cloned before appending zoom and/or click_control/ref properties.
 */
function modelTool(client, zoomInstructions = "") {
  const refs = supportsReferences(client);
  if (!refs && !zoomInstructions) return tool;
  const { steps } = tool.parameters.properties;
  const { action } = steps.items.properties;
  const properties = {
    ...steps.items.properties,
    action: { ...action, enum: [...action.enum] },
  };
  if (zoomInstructions) properties.action.enum.push("zoom");
  if (refs) {
    properties.action.enum.push("click_control");
    properties.ref = {
      type: "string",
      description:
        "Only for click_control. Copy the exact ref from the latest full view. Use that step alone with effect and no coordinates.",
    };
  }
  return {
    ...tool,
    description: tool.description + zoomInstructions,
    parameters: {
      ...tool.parameters,
      properties: {
        steps: { ...steps, items: { ...steps.items, properties } },
      },
    },
  };
}
/**
 * Validate and normalize one ordered desktop-action batch before execution.
 *
 * Enforces batch count, supported action names, required text, app allowlists,
 * canonical shortcuts, scroll/record ranges and normalized positions/regions.
 * It mutates the accepted step objects only to normalize open app names and
 * shortcut text. Reference steps are rejected here and handled separately.
 */
function validate(steps) {
  if (!Array.isArray(steps) || !steps.length || steps.length > maxSteps)
    throw new InvalidStepCount(`Expected 1–${maxSteps} actions`);
  for (const s of steps) {
    if (usesReference(s)) throw Error("Unsupported action");
    if (!s || !actions.includes(s.action))
      throw new InvalidPlan(
        "Unsupported action",
        "Use only the actions that the tool lists.",
      );
    const { action: a, x, y, w, h } = s;
    if (
      ["open", "type", "press", "label"].includes(a) &&
      (typeof s.text !== "string" || !s.text || s.text.length > 5000)
    )
      throw new InvalidPlan(
        "Invalid text",
        "open, type, press and label need text, up to 5000 characters.",
      );
    if (a === "open") {
      const name = appName(s.text);
      if (!appNames.includes(name))
        throw new UnsupportedCommand("Unsupported app", openHint);
      s.text = name;
    }
    if (a === "press") {
      s.text = normalizeShortcut(s.text);
      if (!chordOnly.test(s.text))
        throw new UnsupportedCommand("Unsupported shortcut", shortcutHint);
    }
    if (a === "scroll" && (!Number.isInteger(s.dy) || Math.abs(s.dy) > 3000))
      throw new InvalidPlan(
        "Invalid scroll amount",
        "Give dy as a whole number from -3000 to 3000.",
      );
    if (
      a === "record" &&
      (!Number.isInteger(s.seconds) || s.seconds < 1 || s.seconds > 15)
    )
      throw new InvalidPlan(
        "Record 1–15 seconds",
        "Give seconds as a whole number.",
      );
    if (
      ["move", "label", "line", "box", "copy_region"].includes(a) ||
      x != null ||
      y != null
    ) {
      if (![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1000))
        throw new InvalidPosition("Invalid position");
    }
    if (
      ["box", "line", "copy_region"].includes(a) &&
      (![w, h].every((n) => Number.isFinite(n) && n > 0) ||
        x + w > 1000 ||
        y + h > 1000)
    ) {
      if (a === "copy_region" && (w == null || h == null))
        throw new InvalidPosition("Invalid region");
      throw new InvalidPlan(
        "Invalid region",
        "Give x, y, w and h from 0 to 1000, with w and h above 0 and the whole region inside the image.",
      );
    }
  }
  return steps;
}
// Only model tool calls must declare an effect. Opensky's own commands
// are checked locally without a model supplying their consequences.
/**
 * Validate an ordinary model tool response and require a recognized effect
 * label on every step. Local deterministic commands use validate() directly
 * because the application—not the model—knows their effect classification.
 */
function validateModel(steps) {
  validate(steps);
  if (steps.some((step) => !effects.includes(step.effect)))
    throw new InvalidEffect("The model sent an invalid response.");
  return steps;
}
module.exports = {
  chineseCommands,
  cleanTranscript,
  spoken,
  withoutCommandPrefix,
  local,
  navigation,
  normalizeShortcut,
  LocalCommands,
  programs,
  folders,
  InvalidPlan,
  InvalidPosition,
  InvalidStepCount,
  InvalidEffect,
  UnsupportedCommand,
  oneAtATime,
  openHint,
  shortcutHint,
  supportsReferences,
  usesReference,
  repeats,
  referenceStep,
  modelSteps,
  modelTool,
  validate,
  validateModel,
  tool,
  maxSteps,
  maxRounds,
  longPause,
};
