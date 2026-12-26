# File-level code audit — Opensky (batch 12)

**Files covered:** `app/controls/windows.js`, `app/controls/linux.js`, `app/controls/worker.js`.

All three raw source files were imported into the implementation directory before their comment-only documentation pass. Each original Git blob SHA-1 was compared with the uploaded ZIP member; all three matched before the import commit. This audit follows the complete JavaScript implementations and related test sources. No Windows helper, Python helper, accessibility service, OS input, app, or test was executed.

## 20. `app/controls/windows.js`

### Responsibility

Implements the Windows UI Automation adapter used by `controls/platform.js` and `Guard`. It communicates with the prebuilt `opensky-controls.exe` process over newline-delimited JSON. It supports sanitized accessibility snapshots, live identity checks and native button invocation. A separate persistent helper handles read-only foreground/focus information.

### Top-level validation helpers

- `roles` allows button, link, tab, checkbox, radio, menuitem, switch and listitem metadata.
- `token(value)` accepts only 64 lowercase hexadecimal characters. These are opaque helper-generated identities, not app names or filesystem paths.
- `item(value)` validates one native control record:
  - token-shaped ID and allowlisted role;
  - optional state must be boolean;
  - name must pass the shared `cleanName()` sanitizer;
  - x/y/width/height must be finite and within ±1,000,000;
  - width and height must each be at least one pixel.
  It returns only the permitted fields, dropping values/help/other native metadata.
- `snapshotData(value,named)` validates a whole response. It requires a valid window token and controls array; ordinary snapshots are capped at 96 entries, named walks at 512. A truncated property must be boolean. Every control is passed through `item()`; duplicate IDs reject the entire response. Only a true truncated marker is retained.
- `sameTarget(reply,window,expected)` requires the same window, exactly one returned control and equality of every expected field, including expected state.

### Helper location and process launch

- `helperFile` is the prebuilt `opensky-controls.exe`.
- `helperPath(arch,folder)` detects a packaged `app.asar` layout and resolves the signed helper in the adjacent resources/controls directory. Source layout resolves `vendor/controls/win-<arch>/opensky-controls.exe`.
- `openHelper(start)` launches it with no shell, hidden window, stdin/stdout pipes, ignored stderr, System32 working directory and a minimal environment containing only SystemRoot/WINDIR. The helper is not compiled dynamically from PowerShell or C# by this module.
- `maxStartupFailures` limits repeated early process-start failures to three, shared with the resident key reader.

### `createAdapter(start, options)`

Creates the one-shot `snapshot`, `matches` and `press` operations.

**Input preparation in internal `run(method,options)`:**

1. Snapshot failures are represented by null; match/press failures by false.
2. It refuses to start when no Windows start function exists, the request is already aborted or the shared startup failure count has reached three.
3. An unscoped named snapshot can be delegated to the persistent `names.snapshot()` reader. A point-bound/narrow request stays on the one-shot process.
4. A requested point must contain safe integers within ±1,000,000.
5. Non-snapshot requests validate the original control with `item()`, require a valid window token and, for press, require `role === "button"`. The request sent to the helper contains the control center and opaque ID/window but not its name.
6. A non-background match can use an already-running read-only `reader.probe()`. If that helper is not ready, the adapter falls through to the one-shot helper. A press never goes through the persistent read-only helper.

**Helper protocol and settlement:**

- The default timeout is 1,850 ms. The request begins a deadline before spawning the child.
- The helper first sends a `"ready"` handshake. This resets the shared early-startup failure count and starts a separate 600-ms stuck marker.
- Output is accumulated as UTF-8. A single response buffer is limited to 96 KiB for ordinary requests or 512 KiB for named snapshots. Interleaved/duplicate/oversized/malformed responses cancel the request.
- Snapshot output goes through `snapshotData()`.
- Match and press output must first pass `sameTarget()` against the original observed control.
- For a press, the optional async `check()` callback is awaited after target matching. This is where the caller rechecks physical takeover before invoking. A false result or cancellation ends the request before the native action.
- The helper may return `pointerOnly: true` (only a boolean is accepted), which returns the literal `"pointer"` so the caller can use a guarded pointer path when no native InvokePattern exists.
- Otherwise, if fewer than 400 ms remain before the deadline, the adapter returns `"unsent"` instead of issuing an action that cannot be verified in time.
- When time is sufficient, it sends the separate `invoke\n` message and waits for a final boolean reply. Once invocation may have happened, timeout/silence becomes false; it is never mapped to an instruction to click again.
- `finish()` is idempotent, clears timeout/listeners, kills a still-running child, resolves once and increments startup failure only for a pre-ready failure that was not caused by cancellation.
- `late(error)` distinguishes a delayed startup/permission problem from a ready helper that is stuck. EACCES/EPERM count as helper-launch failures.

Public adapter methods are thin wrappers for snapshot/matches/press; close disposes the optional named reader.

### `windowsFocus(value)`

Uses the shared `focusData()` sanitizer. When the raw outer frame and DWM visible frame are both present and the supplied focus frame exactly equals outer, it can replace frame with the visible rectangle only if that rectangle is fully inside the outer frame and the keyboard field (when provided) is fully inside visible. It does not invent a border allowance or clip an arbitrary frame to the display.

### `createKeys(start,idle,startup)`: persistent read-only helper

- Holds one helper process, a map of pending request IDs, a partial output buffer and an ID counter.
- `close(old)` clears its idle timer, resolves pending requests null, and kills only the specified helper generation. A stale helper's exit cannot clear a newer instance.
- `open()` starts/reuses the process, attaches error/close handlers, parses newline-delimited JSON and routes replies by ID. It imposes 4 KiB ordinary / 512 KiB named buffer limits, resets startup failures on first valid ready response, and unreferences the child.
- `ask(request,signal)` sends `{...request,follow:true,id}`; startup can take 30 seconds, while an already-ready but stuck request gets five seconds. Named-walk cancellation kills the helper to discard partial traversal state. Ordinary cancellation resolves null. It resets the idle timeout on activity; default idle lifetime is 600,000 ms (10 minutes).
- `warm(signal)` sends a no-window ready handshake; when a signal exists, it combines the signal with a 4.8-second startup deadline. Warmup itself does not inspect the desktop.
- `focus()` returns a validated focus result only if the helper is already ready. A cold helper is warmed in the background and the current call returns null rather than waiting on focus data from a potentially stale image.
- `snapshot(signal)` uses a fresh named traversal and validates the returned view.
- `probe(request,signal)` is read-only and uses the helper only when it is already ready; it does not launch a cold reader.
- `close({keepWarm})` preserves the process only when explicitly requested; `dispose()` always closes it.

### Findings

1. **The native helper is deliberately prebuilt and isolated.** The code launches a fixed executable with `shell:false`, no command-line arguments and a minimal environment. It does not compile a UIA script or dynamically invoke PowerShell.
2. **Control names are not sent back to the helper for target matching/invocation.** The process receives opaque IDs, a window token, point/center and operation flags. The original name/state/geometry are checked in the parent against the returned native control.
3. **Native activation is two-stage.** First the helper proves the current accessible control still matches. Then the takeover callback runs. Only afterward does the parent send `invoke`. This creates a deliberate boundary between target identification and action.
4. **Unknown is different from no.** Cold startup delay for a match yields `"late"`; cold startup delay for press yields `"unsent"`; snapshot yields null. Once the helper is ready and invocation could have happened, timeout is not a safe pointer fallback. This prevents duplicate actions.
5. **No press fallback is authorized by EACCES/EPERM.** The adapter treats denied helper launches as broken/false, not as permission to use an unguarded pointer click.
6. **The persistent helper is read-only by contract.** It can return focus and named maps; button presses stay on the one-shot helper. A warmed persistent reader can answer a background match probe without starting another helper.
7. **Named scans are allowed more entries but are explicitly bounded.** Snapshot validation permits 512 for named and 96 ordinary; output buffer sizes match those scales.
8. **Startup failures are shared across focus, named scans and one-shot checks.** After three unsuccessful starts the code stops launching more processes until the shared state is reset by a valid ready response/lifecycle.
9. **Potential persistent-reader abort retention:** For a non-named `ask()`, the AbortSignal callback resolves null but does not immediately delete its pending ID or remove its abort listener. A later reply/timeout/helper close eventually settles the stored entry. Named requests are handled more aggressively by killing the helper to discard an incomplete traversal. This is a small pending-request/lifecycle consideration when many read-only requests are repeatedly cancelled.
10. **The focus helper reports unknown while cold by design.** A caller must not interpret the immediate null as a stable focus result; it may warm the helper for a later request.
11. **Window border correction is narrow.** DWM visible bounds can replace an exact outer-frame match; it does not trim arbitrary field/window rectangles. The test checks partially clipped fields and off-screen windows remain unknown/unsafe.
12. **The module does not itself ensure the native binary is present/signed.** It resolves an expected path and spawns it. Packaging/release integrity must ensure the correct signed helper is installed beside the app or vendor tree.

### Related test source inspected

`test/windows-controls.test.js` uses a fake JSON-line child process and covers:

- process path, no shell, hidden window, no args and minimal environment;
- filtering sensitive/non-visible/invalid control labels and dropping private fields;
- exact full-control and window identity before matches/press;
- ordinary 96-control versus named 512-control limits, truncation and malformed/oversized/duplicate snapshots;
- background-display matching, stale/missing/ambiguous hit rejection and local toggle state;
- press restricted to button role; only explicit pointerOnly can request pointer path;
- no duplicate invocation after uncertainty, malformed response or timeout;
- helper startup vs ready/stuck timeout semantics (`late`/`unsent`/null), EACCES/EPERM denial, startup-failure counters and the three-failure stop;
- takeover check after helper startup and cancellation during async check;
- persistent focus helper warmup, focus metadata sanitation, key-destination privacy, cancellation, request-ID correlation, helper replacement and idle close;
- read-only probe behavior, helper sharing and no native press on the persistent reader;
- maximized-window visible-border correction and Guard's other-screen classification;
- conditional Windows-only smoke tests for the actual helper binary and its read-only protocol.

The tests instantiate fakes except tests explicitly skipped unless the host OS is Windows. The test file was read only; no test or build was executed here.

## 21. `app/controls/linux.js`

### Responsibility

Implements native Linux accessibility for X11 sessions by embedding a Python helper that speaks AT-SPI over D-Bus and uses Xlib for active-window/focus/stacking checks. It intentionally refuses Wayland and Hyprland because separate project paths handle those sessions.

### Python helper: process/window identity and D-Bus

- Imports D-Bus, Xlib, hashing, JSON, queue and timing libraries in an isolated Python process.
- Defines AT-SPI interfaces for Accessible, Component and Action, plus the registry root object.
- Uses numeric AT-SPI role/state constants for controls/windows, editable inputs, visibility, enabled/sensitive, defunct/iconified/stale and focus.
- `PRIVATE` filters URLs, email-like labels, long token-like strings, API/provider prefixes, bearer/OTP/password/passcode/secret/token/API-key/verification-code terms and six digit code patterns.
- `identity(*parts)` hashes a JSON serialization of the AT-SPI object identity and returns the first 32 hex characters. Native D-Bus owner/path values do not leave the helper.
- `focused()` reads the X11 active window and PID, rejects system/invalid PID, the Opensky process and windows whose WM class contains Opensky, then requires X input focus to be within the active window ancestry (up to eight levels).
- `unobstructed(wid,cx,cy)` walks the X11 stacking/child relationship around the control center; it returns true only when the target window is the topmost window found at that point.
- `call(...)` makes a blocking AT-SPI call with a 150-ms timeout. `prop()` wraps D-Bus property reads.
- `state(obj)` requires both visible/showing flags and excludes defunct, iconified, stale and editable nodes.
- `children(obj)` refuses child arrays above 512.
- `active_window(pid)` enumerates AT-SPI registry application owners, resolves each unique bus owner to a process ID, excludes Opensky, and returns only one active top-level dialog/frame/window for the active PID. Ambiguity returns None.
- `extents(obj)` reads screen-coordinate bounds from AT-SPI Component.

### Control hit-testing, filtering and snapshot

- `hit(win,target)` re-resolves the target independently through `GetAccessibleAtPoint` using the target center. It walks at most 32 child levels and compares the opaque ID; it never sends a caller-provided D-Bus object path into the helper and never substitutes a coordinate click.
- `describe(obj,role,bits,frame,wid)` only returns allowlisted roles (checkbox, menuitem, tab, button, radio and link/switch), enabled/sensitive nodes, positive bounds fully inside the active window and screen, unobstructed center and printable/sanitized names. It returns role/name/opaque ID/geometry and only selected boolean control states (checkbox/radio/switch checked, tab selected, expandable menuitem expanded); indeterminate states are omitted.
- `snapshot(win,frame,wid,named)` does a breadth-first traversal of the active window's accessible tree. Ordinary snapshots stop after 64 emitted controls. Traversal is limited to depth 32 and an overall 256-node visited/pending budget; named traversal over a child branch that exceeds remaining budget returns an empty truncated view. Each returned candidate must be the same object hit at its center, not simply a descendant with an accessible name.

### Focus and native activation

- `verify(win,frame,owner,target,press)` hit-tests the exact current control; for buttons it requires exactly one UIA Action method and a name of click/press/activate. Non-button controls cannot be pressed. It compares current description/geometry/state to the expected record and rechecks active window plus X input focus. Only then can `DoAction(0)` be called for press.
- `keyboard(win)` searches for a single focused descendant within 400 ms and 400 nodes. It returns only opaque ID and bounds. It rejects multiple focused candidates, missing/invalid geometry and never descends into editable text/password controls or returns their name/value.
- `main(request)` opens the X11 display, obtains the active window/PID and AT-SPI bus address, resolves one active AT-SPI window, creates an opaque token from owner+window and snapshots the frame. Snapshot/focus results are rechecked against current active window/focus before returning. For matches/press, the request's window token must match the current token and the target goes through `verify()`.

### Node wrapper: `createAdapter(options)`

- Determines support only when platform is Linux, DISPLAY and DBUS_SESSION_BUS_ADDRESS are present, WAYLAND_DISPLAY and HYPRLAND_INSTANCE_SIGNATURE are absent, and XDG_SESSION_TYPE is empty or `x11`.
- `run(request,signal)` executes `/usr/bin/python3 -I -B -c <helper>`; passes only display/auth/home/session-bus/runtime environment variables; sends JSON request on stdin; applies one-second timeout, SIGKILL, 256-KiB output ceiling and AbortSignal. Missing modules, stale objects, parse failures, timeouts and cancellation return null.
- Snapshot responses must contain a 32-hex window ID and controls array; detailed per-control sanitation is performed by the shared map module.
- `check(op,target)` validates the local window/control IDs, role/name/geometry/state and forces `role === "button"` for press. It sends only the projected target data through stdin and returns true only for literal helper JSON true.
- `focus()` runs focus request, applies shared `focusData()` sanitization and converts numeric X11 PID source to a string for cross-platform Guard identity.
- Exposes focus/snapshot/matches/press plus a default adapter instance.

### Findings

1. **The implementation is X11-only.** It rejects Wayland and Hyprland, which need their own capture/control adapters. This is explicit and safer than pretending AT-SPI+Xlib will work across all Linux desktops.
2. **Python is isolated and credentials are not inherited.** `-I -B` and a narrow environment avoid Python user-site injection, bytecode writes and leakage of API keys to the helper.
3. **The D-Bus request is bounded at two levels.** Each D-Bus call is limited to 150 ms and the overall Python helper process to one second with SIGKILL and a bounded stdout buffer. A hanging app is therefore converted to unknown rather than holding the agent indefinitely.
4. **The helper transmits neither accessible field contents nor window titles.** It reads names only for allowed controls and filters them; focus identifies only a hashed field ID and rectangle.
5. **Editable/password areas are treated as private.** Snapshot state excludes editable nodes; focused keyboard search doesn't traverse into text/password controls. The helper does not try to read text content to confirm typing.
6. **Active window ownership is checked twice.** X11 focus ancestry and process ID identify the current owner; AT-SPI then finds exactly one active top-level window for that PID. Snapshot/focus paths check ownership again before returning.
7. **Native press is not a coordinate click.** The helper re-hits the exact accessible target at its center, rechecks ID/role/name/state/geometry and focus, then invokes the target's single explicitly supported action. No input fallback is implemented here.
8. **Ambiguous focus is rejected.** More than one focused descendant, a too-slow walk, missing geometry or a stale/dead node returns null; the code does not choose one field based on order.
9. **Tree traversal has multiple limits.** D-Bus child lists are capped at 512, ordinary maps return at most 64 controls, named traversal has 256 visited/pending budget and 32 depth, and target hit testing is limited to 32 levels.
10. **The name privacy filter is heuristic.** It covers common credentials, URLs, e-mails and six-digit codes; it cannot prove that every ordinary-looking accessible name is non-sensitive.
11. **Potential helper source exposure:** the complete Python helper string is passed as the `-c` argument to the system process. Request data itself is passed via stdin, not interpolated into code; the test explicitly checks that a hostile control label does not appear in the process arguments.
12. **Node snapshot validation is intentionally split.** `run()` checks only response window token/controls array; each control is later sanitized by `map.controlMap()`. Callers must keep that second validation step before exposing names or using targets.
13. **A missing X11/DBus/Python helper is not a negative target match.** The adapter returns null for an unavailable/error snapshot and false for an invalid/unmatched control check; higher layers must treat null as unknown, not successful absence.

### Related test source inspected

`test/linux-controls.test.js` runs the actual Python helper against in-memory mocked Xlib and D-Bus modules (no real X11 or AT-SPI connection). It covers:

- requiring X11, DISPLAY, session bus, no Wayland/Hyprland and uncancelled requests;
- running Python in isolated mode, minimized environment and passing a hostile accessible label through stdin rather than source arguments;
- focused-window ownership, excludes Opensky, hidden/editable/password nodes, inaccessible/off-screen/covered/sensitive controls;
- target re-hit-testing, renamed/moved/disabled/ambiguous controls and no fallback invocation;
- unique action requirement and only explicit supported button action;
- local state for checkbox states and omission of indeterminate state;
- 64-control ordinary cap, named traversal past 64, duplicate labels, 256-node traversal bound/truncated behavior;
- keyboard focus identity without names/field content, ambiguous focus, foreign owners, stale/defunct/iconified/stale nodes, 400-ms/400-node limits.

These tests were read but not run. They use mock Xlib/DBus modules and an injected Python command; their results are not evidence of real desktop compatibility.

## 22. `app/controls/worker.js`

### Responsibility

A small Node worker-thread message bridge for the macOS Accessibility adapter. Native AX work stays outside the Electron/UI process.

### Code walkthrough

- Imports `parentPort` and the native macOS adapter module `./mac`.
- Listens for messages containing `method`, `target` and an `aborted` SharedArrayBuffer view.
- On `method === "close"`, calls optional `adapter.dispose()`, closes the worker port and returns.
- For normal requests, creates a signal-like object whose `aborted` getter reads the first shared atomic word via `Atomics.load(aborted,0)`.
- It calls `adapter[method]({...target,signal})` only if the shared abort flag is not set, then posts the returned value to the parent.
- Any thrown native/adapter error is converted to a null response.

### Findings

1. This worker does not implement the macOS accessibility operations; it delegates to `controls/mac.js`. The actual method allowlist/native FFI and retained object lifecycle must be reviewed in that file.
2. Cooperative cancellation is shared by memory rather than relying on a message queue, so the parent can set an atomic flag while the worker is inside a long native operation.
3. Parent `Access` serializes active operations and tears down a worker on abort/timeout. This worker itself does not correlate replies with request IDs; it relies on one operation at a time per worker instance.
4. The `method` is dynamically selected as `adapter[method]`. It is an internal worker protocol and must only be supplied by the trusted parent `platform.js`; do not expose this message interface directly to model or renderer input.
5. All exceptions are intentionally collapsed to null, which prevents a native exception from crashing the worker but removes diagnostic detail from the response.

### Related test source inspected

`test/mac-controls.test.js` covers the parent worker adapter's warmup, native target IDs, accessibility snapshot filtering, cancellation, focus-window identity and worker restart behavior. The worker file itself is small; the actual native implementation is in `controls/mac.js`, which remains to be reviewed.

## Batch conclusion

- Three original source files were imported first; each original ZIP member Git blob SHA matched the upstream file blob before import.
- Implementation-specific comments were then added to all three files without intentionally altering executable logic.
- All three annotated JavaScript files passed syntax parsing.
- No test, Python helper, Windows executable, accessibility service, screen reader, mouse or keyboard action was run.
- Next files to inspect in Opensky are the macOS native accessibility implementation and the Windows helper source/build pipeline, then the remaining app, renderer, provider, tests, docs, design, packaging, scripts and assets. The first archive still contains hundreds of unreviewed files.
