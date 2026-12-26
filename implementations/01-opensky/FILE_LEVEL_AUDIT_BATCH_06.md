# File-level code audit — Opensky (batch 6)

**File covered:** `app/headless/cli.js`.

The source was imported into the GitHub implementation path before the explanatory-comment pass. The audit below follows the real CLI orchestration module and the uploaded `test/headless-cli.test.js` source. No CLI process, provider API, native driver or GitHub workflow was executed.

## 11. `app/headless/cli.js`

### Responsibility

This file is the composition layer for the Electron-free Opensky CLI. It does not itself perform native mouse/keyboard input or implement image capture. It selects the platform adapters, creates a session, gives provider clients a callback API, classifies local versus model requests, applies review and target checks, and handles terminal I/O and process signals.

### Provider registry and command-line arguments

- `providers` registers five provider IDs:
  - `openrouter`: requires `OPENROUTER_API_KEY`, lazy-loads the OpenRouter client.
  - `vercel`: requires `AI_GATEWAY_API_KEY`, lazy-loads the Vercel gateway client.
  - `custom`: requires `OPENSKY_CUSTOM_BASE_URL`, optionally uses `OPENSKY_CUSTOM_API_KEY`, and passes the base URL as client options.
  - `ollama`: local vision client, no environment key required but must be chosen explicitly.
  - `chatgpt`: Codex subscription client, also explicitly selected.
- `usageError(message)` tags argument/configuration errors with CLI exit code 2.
- `usage(table)` renders help dynamically from the injected provider registry.
- `parse(argv)` uses Node `parseArgs`; accepts provider/model string flags, JSON/slow booleans and help; joins positionals into one request after trimming only the leading positional whitespace. Parse failures become usageError.

### Provider selection and driver selection

- `selectProvider(options, env, table)` uses an explicit `--provider` or selects the first env-backed provider with its required env value, following registry order. It checks that the ID exists and required env is present, resolves model from CLI override/provider/default map, and returns provider ID/model/key/client constructor/options.
- For `custom`, the model is mandatory. An automatically detected custom gateway with no model is tagged `unconfigured`, so local commands remain available; an explicitly selected or explicitly modelled custom gateway fails before any request is run.
- If nothing is configured, the error lists the required environment variable names and the local providers that can be chosen with `--provider`. This error is tagged unconfigured for the local-command path.
- `defaultDriver(platform)` loads the Linux-specific driver for Linux and the native driver for other supported desktop platforms.

### Event reporting

- `describe(event)` renders action summaries, visual marks and other text events.
- `reporter({json,stdout,stderr})` returns the output callback used by the session:
  - plain mode prints final answers to stdout and progress/errors/actions to stderr;
  - JSON mode emits one NDJSON event per line on stdout;
  - duplicate growing status prefixes are suppressed in plain mode;
  - all terminal-directed model text is passed through `printable()` from the approval module to escape terminal control/format characters.

### Session construction and lifecycle

`createSession(options)` is the main orchestration function.

1. It tracks in-flight frame/crop promises in a `pending` set so `close()` can wait for capture helpers and their temporary files to unwind.
2. It constructs the screen adapter, wraps frame/crop calls with `track()`, then creates the action runner with the selected platform driver, screen, slow-mode flag and an onMark callback.
3. It creates `LocalCommands` and captures the language code for this session.
4. It holds mutable session state: current provider client, current request, the pointer monitor and the most recent action promise (`acting`).

Internal lifecycle helpers:

- `disarm()` clears the current pointer monitor interval.
- `settle(request,result)` only settles the request if it is still current. It clears current/monitor state, aborts the request controller, emits exactly one done/error event and resolves the request promise. Stale request completions are ignored.
- `halt(message,cancelled)` interrupts the active provider client and then settles the current request as failed/cancelled.
- `arm()` starts periodic cursor and typing checks only while a model request is active. It prevents concurrent interval reads and pauses/interupts the model when pointer movement or physical typing indicates takeover. During actual actions the runner owns the tighter per-input checks.

### Provider callback contract

The `callbacks` object passed into provider clients contains:

- provider/model/options and language/preferences metadata;
- `shortcuts` state for exact deterministic follow-up commands;
- `arm()` and `cancel()` for model-wait takeover monitoring and interruption;
- `status(text)` and `selected(model)` for progress events;
- `frame()` to capture a screenshot for the current request, discarding it if the request is aborted or replaced before capture completes;
- `act(steps,localOnly)` to route an action batch through `perform()` while retaining its promise in `acting`;
- `done(text)` and `error(message)` to resolve/fail the current request. ChatGPT subscription errors matching the sign-in message append a `codex login` hint.

### Action execution and target reapproval

`perform(steps,localOnly)`:

- Requires a current request, disarms the model-wait monitor, resets local shortcut context for model-generated work and emits an action event.
- Built-in local commands (`localOnly`) bypass the model-review branch and go straight to `runner.act`.
- Model-generated steps first pass the headless runner's `supported()` validation.
- `needsReview()` classifies whether the batch requires approval.
- If approval is not required and there are no keyboard actions, the runner is called directly. If keyboard actions are present, the batch is still bound through `bindTarget()` so the intended foreground window is captured and verified before typing/pressing.
- If approval is required, the full remaining batch is bound to screen/focus/target state; the terminal approver is called; `target.ready()` waits for the reviewed target and focus to reappear after the terminal prompt; then the runner executes with the target's verifier and captured geometry.
- If a click/open changes what a later step targets, the runner/target verifier can throw a `retarget` marker. The CLI slices the remaining suffix from that step, reports that it is asking again, binds it to the new screen and requests a fresh approval. It does not simply continue with stale coordinates.

### User request routing

`start(request,input)`:

1. Calls `shortcuts.match(input,language)` before trimming. This preserves the literal spacing after a built-in `type` command.
2. Rejects desktop commands, browser commands, workflows and numbered UI controls because these require the full desktop app. The CLI does not send those potentially sensitive commands to the model.
3. Runs a recognized local command directly with `callbacks.act([step],true)`; on success it records the scroll follow-up context and completes the request.
4. If a provider is missing/unconfigured and the request was not local, it throws that provider error.
5. Lazily creates and reuses a provider client. Late errors from a cancelled/replaced request are ignored unless both the request and client are still current.

### Session public API

- `busy` reflects whether a request is active.
- `run(text)` creates an AbortController/request resolver and waits for the previous action's unwind before starting the next request. Request identity checks prevent an old request's late completion from settling a newer one.
- `cancel()` halts the current request.
- `close()` cancels work, closes the provider client and waits for the tracked frame/crop promises via `Promise.allSettled(pending)`.

### Process entry and signals

`main(options)` is fully dependency-injectable for tests/embedders (argv, environment, streams, signal emitter, provider table and other session dependencies).

- Calls `takeProviderEnvironment(env)` once at startup, separating provider credentials from the remaining environment inherited by input helpers/launched apps.
- Parses args; invalid args print usage guidance and exit 2, while help prints to stdout and exits 0.
- Selects provider. An unconfigured-provider condition is retained in the session so local built-ins can still run; explicit invalid provider/configuration errors are emitted and exit before any action.
- Wraps the approver so stdin is paused while the TTY approval prompt is active, preventing the line reader from consuming the approval code as a subsequent command.
- Uses one-shot mode when a positional request was provided; otherwise creates a line-oriented readline interface over stdin.
- First SIGINT while busy cancels the current request. A second SIGINT (including during the next queued request or cleanup) marks the CLI exiting and closes input.
- In finally it awaits session.close() and removes the SIGINT listener. Exit 130 denotes interrupt; ordinary request errors return 1 unless a more specific code exists.

### Review observations

1. **Local commands can work with no configured model provider.** The unconfigured flag is deliberately distinct from explicit invalid provider/model selections. A recognized built-in command is matched before provider.missing is thrown.
2. **Typed command whitespace is preserved intentionally.** Matching before trim and only trimming the request's right edge later allows literal trailing spaces inside the type payload; ordinary model prompts are normalized separately.
3. **The stdin/TTY approval collision is handled.** While approval reads the controlling terminal, the CLI pauses its stdin reader and resumes it in finally; piped stdin is not used as an approval source.
4. **The target binding path distinguishes no-prompt keyboard input from no-prompt pointer-only input.** Keyboard actions still require a readable foreground target even when no user approval prompt is necessary.
5. **The reapproval loop is targeted.** Only an explicit retarget marker from the guarded runner/target layer causes the remaining action suffix to be rebound and reviewed. Other failures propagate without requesting the model to click again.
6. **Late asynchronous results are identity-checked.** Both `settle()` and provider ask error handling compare the request/client against current state, reducing the risk that an older aborted request reports an error for a newer request.
7. **Session cleanup waits for capture promises, not all arbitrary background promises.** The `pending` set explicitly tracks frame/crop work. Provider `close()` is called but its return value is not awaited here; check provider client implementations before assuming all client shutdown work has completed when `close()` resolves.
8. **Pointer monitoring is model-wait-only by design.** `arm()` needs to be called by the provider client when inference/decision work starts; actual action execution uses the runner's more granular checks. A client that does not arm callbacks would not get this periodic model-wait watch.
9. **The provider registry is security-sensitive configuration.** Credentials are extracted with `takeProviderEnvironment()`; the test source explicitly asserts the caller environment is reduced to PATH before helpers run. Do not add logging of the selected key or full environment.
10. **An early action event is emitted before supported() validation.** This is only a reporting event and does not inject input, but a malformed batch may appear in progress output before the runner rejects it.
11. **One-shot mode is based on whether the positional request is non-empty.** A CLI call with flags only enters stdin/interactive mode; the documented no-argument case is line-oriented input.

### Related test source inspected

`test/headless-cli.test.js` directly imports the CLI and checks:

- CLI and provider clients load without Electron;
- CLI process networking setup behavior;
- argument parsing, provider selection precedence, required keys, custom gateway URL/model, local providers and unconfigured-provider errors;
- deterministic built-in commands running without any provider;
- preservation of literal type-command spacing from argv/stdin;
- output channel separation, NDJSON event ordering and escaped terminal control characters;
- failed request behavior and continuing through stdin after one request fails;
- blocking desktop/browser/workflow/numbered-control commands from model routing;
- SIGINT cancellation, second interrupt exit, capture cancellation and temp-file cleanup;
- pointer/typing takeover monitoring, slow mode and runner wiring;
- requiring real terminal approval for guarded actions, refusing when no TTY exists and sending no input on denial;
- focus/target binding, restoring target visibility after approval, focus changes, safe keyboard routing, post-click reapproval and retargeting;
- preventing new captures/prompts/input after cancellation and ensuring the next request waits for an earlier batch to unwind.

The tests use fake providers, fake desks, streams and injected capture/input adapters. Test source was inspected; none of these tests were executed.

## Batch conclusion

- `app/headless/cli.js` is present under `implementations/01-opensky/source/`.
- Comments now document its actual provider, session, callback, approval, target and signal lifecycle.
- The associated test file was read to understand integration expectations; no provider/network request, CLI run or test was launched.
- Syntax parsing is a separate check; runtime correctness remains unverified.
- Next review should inspect the imported dependencies and test cases implicated by this flow, beginning with the provider environment filter and controls/guard review policy, then continue through every remaining archive entry.
