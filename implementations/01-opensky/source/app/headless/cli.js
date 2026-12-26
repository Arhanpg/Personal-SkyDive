/**
 * Command-line entry and orchestration layer for the Electron-free Opensky CLI.
 *
 * This module parses CLI flags, selects a configured model/provider, exposes a
 * session callback contract to model clients, coordinates local commands and
 * model-generated action batches, and manages stdin/SIGINT/session cleanup.
 * It wires together capture, target binding, approval and the headless runner;
 * it does not implement native pointer/keyboard operations itself.
 */
const { parseArgs } = require("node:util");
const { createInterface } = require("node:readline");
const { defaults, takeProviderEnvironment } = require("../providers");
const { LocalCommands } = require("../commands");
const { isWorkflow } = require("../workflows");
const { numberCommand } = require("../controls/numbers");
const { desktopCommand } = require("../diagnostics");
const { browserCommand } = require("../browser-commands");
const { languageCode, languageInstructions } = require("../languages");
const { watchMovement } = require("../input-guard");
const { needsReview } = require("../controls/guard");
const { supported } = require("./runner");
const { bindTarget, keyboard } = require("./target");
const { terminalApprover, printable } = require("./approve");

// Detected in this order. `env` both selects a provider and must be set to use
// it. Providers without `env` run only when chosen with --provider.
/**
 * Provider registry used by --provider and automatic environment detection.
 * Entries with env require the named credential; local/subscription providers
 * without env must be selected explicitly. Client constructors are lazy-loaded
 * so selecting local commands does not eagerly import every provider SDK.
 */
const providers = {
  openrouter: {
    env: "OPENROUTER_API_KEY",
    Client: () => require("../openrouter").OpenRouter,
  },
  vercel: {
    env: "AI_GATEWAY_API_KEY",
    Client: () => require("../vercel").Vercel,
  },
  custom: {
    env: "OPENSKY_CUSTOM_BASE_URL",
    key: "OPENSKY_CUSTOM_API_KEY",
    Client: () => require("../vercel").CustomGateway,
    options: (env) => ({ baseUrl: env.OPENSKY_CUSTOM_BASE_URL }),
  },
  ollama: { Client: () => require("../local-vision") },
  chatgpt: { Client: () => require("../codex").Subscription },
};

const usageError = (message) => Object.assign(Error(message), { exit: 2 });

/**
 * Render CLI help from the active provider registry.
 * The same function supports injected provider tables in tests/embedders.
 */
function usage(table = providers) {
  return `Usage: opensky-cli [--provider <id>] [--model <id>] [--json] [--slow] [request…]

Runs one request, or reads one request per line from stdin.
Progress goes to stderr and answers to stdout.

  --provider <id>  ${Object.keys(table).join(", ")}
  --model <id>     Model ID. Defaults depend on the provider.
  --json           Print NDJSON events on stdout.
  --slow           Move the pointer slowly.
  -h, --help       Show this help.

Ctrl+C cancels the current request. Press it again to exit.
`;
}

/**
 * Parse process arguments into flags plus one normalized positional request.
 * Node's parseArgs validates option types; failures are wrapped with exit=2
 * so main() can print usage guidance and return a command-line error code.
 */
function parse(argv) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        provider: { type: "string" },
        model: { type: "string" },
        json: { type: "boolean", default: false },
        slow: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
    });
  } catch (e) {
    throw usageError(e.message);
  }
  return {
    ...parsed.values,
    request: parsed.positionals.join(" ").trimStart(),
  };
}

/**
 * Select an explicit provider or the first configured env-backed provider.
 *
 * Validates provider IDs and required environment credentials, resolves the
 * model from CLI override/provider/default tables, and returns the client
 * constructor, credential and provider-specific options. When no provider is
 * configured, marks the error as unconfigured so deterministic local commands
 * can still run without an API key.
 */
function selectProvider(options, env = process.env, table = providers) {
  const id =
    options.provider ??
    Object.keys(table).find((name) => table[name].env && env[table[name].env]);
  if (!id) {
    const variables = Object.values(table)
      .filter((p) => p.env)
      .map((p) => (p.key ? `${p.env} (+ ${p.key})` : p.env));
    const local = Object.keys(table).filter((name) => !table[name].env);
    const error = usageError(
      "No provider configured. Set " +
        variables.join(", ") +
        ", or pass --provider " +
        local.join("|") +
        ".",
    );
    throw Object.assign(error, { unconfigured: true });
  }
  const entry = Object.hasOwn(table, id) ? table[id] : null;
  if (!entry)
    throw usageError(
      "Unknown provider " +
        id +
        ". Choose " +
        Object.keys(table).join(", ") +
        ".",
    );
  if (entry.env && !env[entry.env])
    throw usageError("Set " + entry.env + " to use " + id + ".");
  const model = options.model ?? entry.model ?? defaults[id] ?? "";
  if (id === "custom" && !model) {
    const error = usageError(
      "Pass --model with the model ID your gateway uses.",
    );
    // Only an auto-detected gateway may be ignored for local commands.
    if (options.provider === undefined && options.model === undefined)
      error.unconfigured = true;
    throw error;
  }
  return {
    id,
    model,
    key: env[entry.key ?? entry.env] || "",
    Client: entry.Client(),
    options: entry.options?.(env) ?? {},
  };
}

// Load the native OS input adapter only for the current platform.
function defaultDriver(platform = process.platform) {
  return platform === "linux"
    ? require("../linux").linux()
    : require("../native");
}

/**
 * Convert structured session events into concise human-readable progress text.
 * Action events list action types; marks include label text/coordinates; other
 * event types display their text field.
 */
function describe(event) {
  if (event.type === "action")
    return "Acting: " + event.steps.map((s) => s.action).join(", ");
  if (event.type === "mark")
    return (
      "Mark: " +
      event.action +
      (event.text ? " “" + event.text + "”" : "") +
      " at " +
      event.x +
      ", " +
      event.y
    );
  return event.text;
}

// Answers go to stdout, everything else to stderr. Streamed replies arrive as
// growing status text, so only the first fragment of a stream is printed.
/**
 * Create the session-event output handler.
 * In plain mode, final answers go to stdout and status/error/action output to
 * stderr. In JSON mode every event is emitted as newline-delimited JSON to
 * stdout. Growing status strings are de-duplicated to avoid printing the full
 * stream on each update; terminal control characters are escaped via printable.
 */
function reporter({ json, stdout, stderr }) {
  let previous = "";
  // Status, marks and replies carry model text, so escape what a terminal
  // would interpret.
  const print = (stream, text) => stream.write(printable(text) + "\n");
  return (event) => {
    if (json) return print(stdout, JSON.stringify(event));
    if (event.type === "done") {
      previous = "";
      return print(stdout, event.text);
    }
    if (event.type === "error") {
      previous = "";
      return print(stderr, event.message);
    }
    const text = describe(event);
    const skip =
      event.type === "status" && previous && text.startsWith(previous);
    previous = event.type === "status" ? text : "";
    if (!skip) print(stderr, text);
  };
}

/**
 * Create one stateful CLI session around a provider, screen adapter and driver.
 *
 * It serializes requests, tracks in-flight captures for cleanup, watches
 * physical pointer/typing takeover while the model is deciding, exposes the
 * callback API expected by provider clients, executes local commands directly,
 * and routes model actions through validation, target binding and approval.
 * Driver/screen/runner/approval/timing dependencies are injectable for tests.
 */
function createSession({
  provider,
  emit,
  slow = false,
  driver = defaultDriver(),
  createScreen = require("./capture").createScreen,
  createRunner = require("./runner").createRunner,
  approve = terminalApprover(),
  interval = 100,
  patience = 15000,
}) {
  // Captures can leave temporary files until their helper ends, so close()
  // waits for the ones still running.
  const pending = new Set();
  const track = (promise) => {
    pending.add(promise);
    const done = () => pending.delete(promise);
    promise.then(done, done);
    return promise;
  };
  const captured = createScreen();
  const screen = {
    ...captured,
    frame: (...args) => track(captured.frame(...args)),
    crop: (...args) => track(captured.crop(...args)),
  };
  const runner = createRunner({
    driver,
    screen,
    slow,
    onMark: (mark) => emit({ type: "mark", ...mark }),
  });
  const shortcuts = new LocalCommands();
  const language = languageCode();
  let client, current, monitor;
  // The batch of a cancelled request still unwinds. The next one waits for it.
  let acting;

  // Stop the periodic pointer-takeover monitor for the current model wait.
  function disarm() {
    clearInterval(monitor);
    monitor = null;
  }
  /**
   * Complete only the currently active request.
   * Clear monitor/current state, abort outstanding request work, emit one final
   * done/error event and resolve the request promise. Stale requests are ignored.
   */
  function settle(request, result) {
    if (!request || request !== current) return;
    current = null;
    disarm();
    request.controller.abort();
    emit(
      result.ok
        ? { type: "done", text: result.text }
        : { type: "error", message: result.message },
    );
    request.resolve(result);
  }
  /**
   * Interrupt the provider's active inference and settle the current request.
   * The provider client is interrupted before the AbortController is settled.
   */
  function halt(message, cancelled = false) {
    const request = current;
    if (!request) return;
    client?.interrupt();
    settle(request, { ok: false, message, cancelled });
  }
  // Only watch physical input while the model decides. The runner checks it
  // during actions.
  /**
   * Monitor cursor movement and physical typing only while the model is thinking.
   * The runner performs its own checks during input actions. The reading flag
   * prevents overlapping async cursor polls from the interval timer.
   */
  function arm() {
    disarm();
    if (!current) return;
    const moved = watchMovement();
    let reading = false;
    const id = (monitor = setInterval(async () => {
      if (reading) return;
      reading = true;
      try {
        const point = await screen.cursor();
        if (id === monitor && (moved(point) || driver.typing()))
          halt("Paused · You took control");
      } catch (e) {
        if (id === monitor) halt(e.message);
      } finally {
        reading = false;
      }
    }, interval));
  }
  /**
   * Contract passed into provider clients: status/model selection, screenshots,
   * action execution, cancellation and completion/error callbacks. Provider
   * clients call these instead of importing the CLI's internal session state.
   */
  const callbacks = {
    provider: provider.id,
    model: provider.model,
    ...provider.options,
    language,
    preferences: languageInstructions(),
    shortcuts,
    arm,
    cancel() {
      disarm();
      current?.controller.abort();
    },
    status(text) {
      if (current && text) emit({ type: "status", text });
    },
    selected: (model) => callbacks.status("Model: " + model),
    /**
     * Capture the current screen for this request only.
     * A late screenshot from an aborted/replaced request is discarded; only a
     * still-current request receives the image data URL.
     */
    async frame() {
      const request = current;
      if (!request) return "";
      const { signal } = request.controller;
      try {
        const image = await screen.frame(signal);
        return request === current ? image : "";
      } catch (e) {
        // A cancelled request gets nothing, as when its image comes too late.
        if (signal.aborted || request !== current) return "";
        throw e;
      }
    },
    act(steps, localOnly) {
      const work = perform(steps, localOnly);
      acting = work.catch(() => {});
      return work;
    },
    done: (text) => settle(current, { ok: true, text }),
    error(message) {
      client = null;
      if (provider.id === "chatgpt" && /Sign in with ChatGPT/.test(message))
        message += " Run codex login first.";
      settle(current, { ok: false, message });
    },
  };
  /**
   * Execute one ordered action batch.
   * Local deterministic commands bypass model approval. Model batches are
   * validated, classified for review, optionally bound to focus/target state,
   * approved, waited back onto the reviewed screen, then passed to runner.act.
   * A post-click target change can return a retarget step; the remaining suffix
   * is re-bound and approved as a new segment before it is executed.
   */
  async function perform(steps, localOnly) {
    const request = current;
    if (!request) throw Error("Cancelled");
    disarm();
    if (!localOnly) shortcuts.reset();
    emit({ type: "action", steps });
    const { signal } = request.controller;
    // Same review rule as the desktop, applied to the whole batch before any
    // step runs. Built-in commands skip it there too.
    if (localOnly) return runner.act(steps, { signal });
    supported(steps);
    const review = steps.some((s) => needsReview(s));
    // Model keys that need no prompt still must reach the window they were
    // meant for. If focus moves before one, stop there instead of asking.
    if (!review) {
      if (!steps.some((s) => keyboard(s.action)))
        return runner.act(steps, { signal });
      const target = await bindTarget(steps, screen, { signal, review });
      return runner.act(target.steps, {
        signal,
        verify: target.verify,
        bounds: target.bounds,
      });
    }
    // A click or open can change where later steps land. Then the rest of
    // the batch is bound to the new screen and asked about again.
    for (let rest = steps; ;) {
      const target = await bindTarget(rest, screen, { signal });
      await approve(target.steps, signal);
      await target.ready({
        patience,
        interval,
        onWait: () =>
          callbacks.status(
            "Allowed. Waiting until the target is visible and focused again…",
          ),
      });
      try {
        return await runner.act(target.steps, {
          signal,
          verify: target.verify,
          bounds: target.bounds,
        });
      } catch (e) {
        if (!e.retarget || signal.aborted) throw e;
        rest = target.steps.slice(target.steps.indexOf(e.retarget));
        callbacks.status(
          "The target changed after a click. Asking about the rest…",
        );
      }
    }
  }
  /**
   * Route one user request to a local command or the selected provider.
   * Local desktop/browser/workflow/numbered-control commands are explicitly
   * rejected here because those functions require the full desktop app. A
   * recognized local step executes without a model; other text is sent to a
   * lazily constructed/reused provider client. Stale ask() failures are ignored.
   */
  async function start(request, input) {
    // Match before trimming so the built-in type command keeps its payload.
    const step = shortcuts.match(input, language);
    const text = input.trimEnd();
    if (desktopCommand(text))
      return settle(request, {
        ok: false,
        message: "Type computer commands in the bar.",
      });
    // Also keeps an incomplete one out of an existing conversation.
    if (browserCommand(text))
      return settle(request, {
        ok: false,
        message: "Type browser commands in the bar.",
      });
    if (isWorkflow(text) || numberCommand(text) !== undefined) {
      return settle(request, {
        ok: false,
        message: "Workflows and numbered controls need the desktop app.",
      });
    }
    if (step) {
      const result = await callbacks.act([step], true);
      if (request !== current) return;
      shortcuts.completed(step);
      return settle(request, { ok: true, text: result || "Done" });
    }
    if (provider.missing) throw provider.missing;
    client ??= new provider.Client(provider.key, callbacks);
    const active = client;
    await active.ask(text).catch((e) => {
      // A cancelled request's late failure must not end the one after it.
      if (request === current && active === client) active.fail(e.message);
    });
  }
  return {
    get busy() {
      return !!current;
    },
    /**
     * Queue a request behind the previous action's unwind.
     * Each request gets its own AbortController and resolver; identity checks
     * prevent a stale completion/failure from settling a newer request.
     */
    run(text) {
      return new Promise((resolve) => {
        const request = (current = {
          controller: new AbortController(),
          resolve,
        });
        Promise.resolve(acting)
          .then(() => request === current && start(request, text))
          .catch((e) =>
            settle(request, { ok: false, message: e.message, exit: e.exit }),
          );
      });
    },
    cancel: () => halt("Cancelled", true),
    /**
     * Cancel the current request, close the provider client and wait for tracked
     * frame/crop operations to settle so temporary capture files can be removed.
     */
    close() {
      halt("Cancelled", true);
      client?.close();
      client = null;
      return Promise.allSettled(pending);
    },
  };
}

/**
 * Public CLI process entry point with injectable streams, signal emitter,
 * provider table and session dependencies.
 *
 * Handles help/parse/provider errors, chooses one-shot versus line-oriented
 * stdin mode, pauses stdin while the TTY approval prompt is active, maps the
 * first SIGINT to cancellation and a second to process exit, then always closes
 * the session and unregisters the signal listener.
 */
async function main({
  argv = process.argv.slice(2),
  env = process.env,
  stdin = process.stdin,
  stdout = process.stdout,
  stderr = process.stderr,
  signals = process,
  providers: table = providers,
  ...deps
} = {}) {
  // Read provider settings once, as the app does. Input helpers and launched
  // apps inherit what is left, and none of them needs a key.
  const settings = takeProviderEnvironment(env);
  let options, provider;
  try {
    options = parse(argv);
  } catch (e) {
    stderr.write(e.message + "\nRun opensky-cli --help for usage.\n");
    return 2;
  }
  if (options.help) {
    stdout.write(usage(table));
    return 0;
  }
  const emit = reporter({ json: options.json, stdout, stderr });
  try {
    provider = selectProvider(options, settings, table);
  } catch (e) {
    // Built-in commands need no model, so only a request that does fails.
    if (!e.unconfigured) {
      emit({ type: "error", message: e.message });
      return e.exit ?? 1;
    }
    provider = { missing: e };
  }
  const { approve = terminalApprover() } = deps;
  let session, input;
  try {
    session = createSession({
      provider,
      emit,
      slow: options.slow,
      ...deps,
      // When stdin is the terminal too, don't let it read the answer.
      async approve(...args) {
        const reading = input && !input.closed;
        if (reading) input.pause();
        try {
          return await approve(...args);
        } finally {
          if (reading && !input.closed) input.resume();
        }
      },
    });
  } catch (e) {
    stderr.write(e.message + "\n");
    return 1;
  }
  const oneShot = !!options.request;
  input = oneShot
    ? null
    : createInterface({ input: stdin, terminal: false, crlfDelay: Infinity });
  let code = 0,
    exiting = false,
    cancelledAt = -Infinity;
  // A second press exits, even when the next queued request has started.
  const interrupt = () => {
    if (session.busy && Date.now() - cancelledAt > 2000) {
      cancelledAt = Date.now();
      session.cancel();
      return;
    }
    exiting = true;
    session.cancel();
    input?.close();
  };
  signals.on("SIGINT", interrupt);
  try {
    for await (const line of input ?? [options.request]) {
      if (exiting) break;
      const text = line.trimStart();
      if (!text) continue;
      const result = await session.run(text);
      if (!result.ok)
        code = result.exit ?? (result.cancelled && oneShot ? 130 : 1);
    }
  } finally {
    // A second Ctrl+C during cleanup must not kill the process before it.
    await session.close();
    signals.off("SIGINT", interrupt);
  }
  return exiting ? 130 : code;
}

module.exports = { main, parse, selectProvider, createSession, providers };
