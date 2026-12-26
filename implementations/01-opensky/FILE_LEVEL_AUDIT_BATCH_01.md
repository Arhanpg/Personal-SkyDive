# File-level code audit — Opensky (batch 1)

This report is based on direct reading of the three source files committed under `implementations/01-opensky/source/app/`, plus their relevant callers/tests in the uploaded Opensky snapshot. The source files were first committed in their original form, then updated with explanatory comments. The comments describe observed behavior and do not alter executable statements.

**Scope of this batch:** 3 code files reviewed and annotated out of 671 files in the Opensky archive. This is a partial batch, not a claim that the archive is fully audited. Test cases and other callers referenced below were inspected in the uploaded snapshot; they have not yet all been imported into the GitHub `source/` tree.

## 1. `app/preload.js`

**Role and execution:** Electron preload script. It runs in the isolated preload context and exposes a constrained `window.sky` object to renderer code through Electron's `contextBridge`.

**Implementation, function by function:**

- Imports `contextBridge` and renames `ipcRenderer` to `ipc`. No Node or Electron object is exposed directly to the page.
- `on(name, fn)`: allows subscriptions only to `ui`, `mark` and `clear`; registers an `ipc.on` listener and removes the privileged Electron event argument before passing the remaining payload to the renderer callback.
- `send(name, ...args)`: allows one-way messages only on `resize`, `stop`, `hide`, `result`, `audio`, `command`, `next` and `warm`. Unknown names are ignored.
- `invoke(name, ...args)`: allows request/response IPC only on `voice`, `settings`, `set`, `connect`, `models`, `permissions`, `testAccess`, `shortcut`, `startAtLogin`, `checkUpdates`, `openLink` and `openSetup`. It returns the underlying `ipc.invoke` promise for accepted channels; unknown names return `undefined`.

**Security interpretation:** The allowlists reduce the renderer's available IPC surface and prevent the renderer from selecting arbitrary channel names. They do not validate payload types, payload sizes, URL destinations or callback types. Those checks must live in the main-process handlers and any deeper operation they call. `on` does not expose a matching unsubscribe function, so repeated subscriptions can retain listeners for the preload lifetime.

**Related test source inspected:** `test/preload.test.js` creates a VM context with a recording fake Electron bridge. It checks that only the `sky` object and its three methods are exposed, that unapproved channel names/directions are ignored, and that UI callbacks do not receive the raw Electron event object. This is a source-level description of assertions; no test command was run in this audit batch.

**Change made:** Added module and method comments explaining the actual bridge boundary and its limits. No executable statements changed.

## 2. `app/permissions.js`

**Role and execution:** Provides OS permission/readiness state and a narrow macOS permission-reset helper used by setup/onboarding flows. It does not implement desktop input or screen capture itself.

**Implementation, function by function:**

- Imports `execFile`, filesystem access/read functions and path utilities.
- `available(file)`: searches each current `process.env.PATH` directory, checks the named entry with `accessSync(..., X_OK)`, and returns true on the first executable match. Empty PATH entries and filesystem errors are treated as unavailable.
- `permissions(platform, system, hypr, env, has, gnome)`: returns the permission state object used by the UI.
  - macOS: uses Electron's Accessibility trust check; reads Screen Recording and microphone access statuses; translates them into `ready`, `allow`, `settings` or `restricted`.
  - Windows: reports keyboard/mouse input as `ready`, while screen and mic are `test`; the message explicitly says elevated windows are protected.
  - GNOME: checks for `python3`; when found, both input and screen are `test`, otherwise they become `help`. Microphone remains a runtime test.
  - Other Linux sessions: checks Hyprland's `hyprctl`, `wtype` and `wlrctl`, or X11's `xdotool`. It flags a Wayland session without the Hyprland path as unsupported. Hyprland screen capture additionally needs `grim`.
  - `env` and `has` are injectable to make some platform states deterministic in tests.
- `requestMicrophone(system, openSettings)`: returns immediately when macOS reports microphone access as granted; throws a policy-specific error for restricted access; otherwise asks macOS for permission unless it was already denied. When denied, it optionally calls `openSettings`, then throws the remediation message so the user must enable access and restart.
- `OldAccess.constructor(plist, run, read)`: stores the Info.plist path and injectable command/file functions, and creates a per-instance set of attempted reset kinds.
- `OldAccess.clear(kind)`: accepts only the fixed internal kinds `input`, `screen` and `mic`; prevents a second attempt for the same kind during this instance's lifetime; reads the application's `CFBundleIdentifier`; refuses to run if an app-like ID cannot be extracted; then calls the fixed `/usr/bin/tccutil` binary with the corresponding fixed TCC service and bundle ID. A five-second timeout and catch-to-false behavior make failures non-fatal.

**Security interpretation:** The reset operation does not build a shell command string; it invokes a fixed executable with an argument array and restricts the TCC service to a constant map. Refusing a missing bundle identifier is important because a reset without a target identifier could affect permissions for all applications. The method marks a kind as attempted before parsing/running, so a failure is not retried in the same process.

**Review observations:**

1. The injected `env` object is used for the Wayland check, but the default `available()` reads the real `process.env.PATH`, not `env.PATH`. Tests can inject `has` to avoid this, but passing only a synthetic `env.PATH` does not isolate command discovery. This is a testability/consistency observation, not proof of an operational defect.
2. Bundle ID extraction uses a regular expression over the plist's XML text. A binary plist or materially different serialization will fail closed and skip the reset rather than invoke `tccutil`.
3. `OldAccess.clear` intentionally does not retry after a failed attempt in the same object instance because the kind is added to `done` before file and command operations.
4. Platform permission strings are readiness/UI hints. In particular, Windows screen and microphone are explicitly deferred to runtime testing; `ready` does not guarantee an elevated target can be controlled.

**Related test source inspected:** `test/onboarding.test.js` contains assertions for macOS/Windows/Linux permission states, microphone grant/denial/restriction flows and old-access reset behavior. `test/i18n.test.js` and `test/gnome.test.js` also exercise GNOME/Linux status branches. Those suites were not run in this audit.

**Change made:** Added a module-level explanation and documentation for the exported helpers/class/method, including the PATH-injection detail and the scoped TCC reset. No executable statements changed.

## 3. `app/headless/runner.js`

**Role and execution:** Electron-free action executor used by the headless CLI. It receives an already parsed action list and injected screen/input adapters. It does not create the model plan; it validates and executes the steps passed to it.

**Imports and dependencies:**

- Uses Node's promise-based timer for pacing.
- Imports `validate` from `app/commands.js`.
- Imports pointer-mode/takeover helpers and platform-specific typing helpers from `app/input-guard.js`.
- Imports Windows wheel timing from `app/pointer.js`.
- Imports the platform-specific app/folder opener from `app/headless/open.js`.

**Implementation, function by function:**

- `toScreen(bounds, {x,y})`: converts normalized 0–1000 model coordinates into desktop pixels while accounting for the screen origin and capping the far right/bottom edge at width/height minus one. Lower-bound and numeric validation are provided upstream by `validate()` when invoked through the runner.
- `supported(steps)`: runs the shared full-batch validator before execution and rejects `copy_region` and `record`, which require Electron capture/clipboard facilities unavailable to this headless runner.
- `createRunner(options)`: constructs a runner with injected `driver`, `screen`, platform, opener, marker callback, pacing mode, pointer policy and delay function. It chooses stricter exact-pointer behavior for Windows/Linux because those drivers click at the current cursor position.
- Nested `align(target, current, ...)`: repositions the actual pointer when the observed point differs from the intended target; it retries only when the pointer-mode helper does not classify the movement as user takeover, then throws on persistent mismatch.
- Nested `execute(steps, signal, verify, geometry)`: implements the sequential action loop. It uses caller-provided approved screen geometry when available, otherwise reads current bounds; defines cancellation, cursor read, delay and takeover-check helpers; captures the Windows foreground target before keyboard steps; and routes all actual input through `send()`.
- Nested `send(method, ...args)`: calls the external `verify(step, method)` callback before each driver operation, checks AbortSignal state, confirms the pointer has not moved off the intended point for exact clicks/positioned scrolls, checks Windows foreground-window identity for key input, invokes the selected driver method and checks cancellation again.
- Nested `check()`: compares the observed cursor with the last successfully requested cursor location using the platform-specific tolerance mode and checks `driver.typing()`; any user takeover throws a pause error.
- Action branches: `label`/`box`/`line` are forwarded to `onMark`; `open` delegates to the opener; `wait` pauses for a fixed 400 ms; positioned pointer actions map coordinates and move; click variants dispatch left/right and single/double counts; scroll sends `dy`; press sends a key/chord; type is divided by platform, using the Windows focus-aware helper, one Unicode code point per Linux iteration, or Mac-specific chunks from `macText()`. Each ordinary step is paced at 55 ms, or 250 ms in slow mode.
- `act(steps, options)`: validates before taking the busy lock; rejects overlapping work on the same runner instance; always releases the lock in `finally`; and returns an empty string after successful completion.
- Exports `createRunner`, `supported` and `toScreen` for desktop/CLI reuse and tests.

**Safety and correctness observations:**

1. Whole-batch validation happens before any driver input, so an invalid or headless-unsupported later step prevents earlier steps from running. The validator also normalizes open-app names and key chords on the supplied step objects.
2. The runner uses both an abort signal and a per-input `verify` callback, and re-checks takeover after waits/reads. This creates multiple stop points around asynchronous driver calls.
3. On Windows, the active foreground target is captured for a press/type step and compared again before each key operation. A focus change stops the step rather than typing into the newly focused window.
4. Windows/Linux clicks require exact cursor placement; positioned scrolls are also checked because wheel events are delivered at the real cursor. The Mac path relies on its driver accepting an explicit click point.
5. The exported `toScreen` can be called independently without validation. Its normal runner path is protected by `supported()`, but callers using the helper directly should supply valid bounds and 0–1000 coordinates.
6. The `wait` action is a fixed delay, not a condition-based wait for a UI element.
7. A runner instance serializes only its own `act()` calls; separate runner instances are not coordinated by this module.

**Related tests inspected:** `test/headless-runner.test.js` builds fake drivers/screens and asserts coordinate mapping, far-edge clamping, batch prevalidation, cursor takeover, tolerated jitter, exact-click enforcement, scroll realignment, Stop/target/takeover handling, typing interruption and cancellation. The broader `test/headless-cli.test.js` injects the runner into CLI session tests. These tests were read as source but not executed.

**Change made:** Added file-level, public-function and key nested-helper comments that explain the actual control flow and guard conditions. No executable statements changed.

## Batch verification and limits

- The first/original versions of these three files were committed before annotation; their subsequent annotated replacements were then committed separately.
- Static review confirms the comments describe the visible implementation and imported helper contracts; helper internals outside these three files remain queued for later file-level review.
- No Node test, Electron app, OS input, microphone, screenshot, model provider, installer, or GitHub Actions workflow was run.
- Next Opensky batch should inspect `app/commands.js`, `app/input-guard.js` and `app/headless/cli.js`, including their related tests, before moving to another ZIP.
