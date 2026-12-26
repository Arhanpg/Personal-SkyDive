# File-level code audit — Opensky (batch 80, workflow replay and local X11 helpers)

**Files reviewed:** `app/workflows.js`, `app/x11-idle.js`, `app/x11-keys.js` and `app/x11.js`. `app/workflows.js` was reviewed with the complete workflow-learning/replay test suite; the three X11 helpers were reviewed with simulated local X servers and keyboard maps.

## ZIP provenance and source refresh

All four source bodies match their ZIP manifest original byte counts and SHA-256 values and their exact upstream Git blobs at `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/workflows.js` | 13,019 | `1a6a1a8fd7f2f6cd09e5dccd777fd2cbf025d0ef371e217db9a2b88d1e39060b` |
| `app/x11-idle.js` | 987 | `e1fd43791f025bdc17d7ba2f9fdb40f31f5d08d677aaf465d88644c9ed93b5bd` |
| `app/x11-keys.js` | 4,927 | `818f518a1a033a4d7ed5a9264dd38026c3f7168099fd632314fe365e01365481` |
| `app/x11.js` | 4,953 | `f2fd205ec6e4dd331196e4154623ebf6f0a9fbd41091ba9a2424fa60939edd0c` |

**Repository reconciliation:** the three X11 paths already existed from earlier structural-import checkpoints. Their previous repository bodies contained additional generated explanatory comments and did not match the archive source hashes. This batch replaces those three paths with the exact ZIP/upstream source bodies plus the current non-executable audit header. The executable source is therefore restored to the archived revision and is now byte-reproducible. Only `app/workflows.js` adds a new unique source path; the other three paths are refreshed in place.

## 1. `app/workflows.js` — secure local workflow definitions and replay

**Declarations:** `request`, `managesWorkflows`, `isWorkflow`, `json`, state-condition map, `compile`, `bind`, `save`, `pause`, `replay` and `workflow`.

- Reserves workflow-learning, save/delete/list/run prefixes even when malformed so a bad definition or missing workflow input is never sent to the model as an ordinary desktop request.
- Compiles each step through the shared local command parser and `validate()`. Only known action shapes and bounded step counts are accepted. State-based conditions are available only in versioned templates.
- Workflow input binding requires exactly the declared fields, each as a non-empty string under 5,000 characters. Click/wait/expect target names have an additional 96-character bound.
- Saves through an exclusive, random temporary file with mode 0600, then atomically renames it into place. A failed save removes only its own temporary path.
- Replay takes a guard signal and re-resolves named controls on the current screen. It binds state expectations to the original window/control identity, confirms native matches, rechecks after waits/approval and refuses stale, ambiguous or replaced targets.
- Stop/abort is checked around pauses, screenshots, map reads and native confirmation; a failed/unverified action stops remaining steps. Dynamic input values are data fields, not newly parsed workflow commands.

**Findings**
1. **Low — saved workflow store has no explicit file-size/entry-count ceiling.** Each individual workflow is step/line/value bounded, but the JSON file may accumulate many definitions across repeated saves. A corrupted or same-user modified file can make `readFileSync`/JSON.parse allocate arbitrarily large memory. Add a cap on file bytes and total definitions before parsing/accepting.
2. **Positive — atomic save and replay target binding are strong.** The workflow engine does not persist raw recorded coordinates, input text or model responses; replay requires fresh controls and revalidates the original window/native state.
3. **Caller contract:** the desktop executor injects `guard` and `run`; all actual input dispatch remains behind that executor. Keep the executor's shared lock and Stop checks around the resolver.

**Tests:** `test/workflows.test.js` covers command reservation, privacy of learned templates, input binding, edits, file permissions, state conditions, fresh-window/click checks, stale target rejection, stop/takeover and abort during waits.

## 2. `app/x11-idle.js` — idle-time query

- Queries only the `MIT-SCREEN-SAVER` X11 extension and returns its idle-millisecond counter.
- The extension opcode is obtained from the X server; the query is sent to the root window. If display/auth/extension is unsupported or the server is unresponsive, it returns `null`.
- It does not collect the pressed key, pointer location or user content.

**Finding:** no material issue identified. The helper relies on `app/x11.js` for local-display filtering, authentication and deadlines.

## 3. `app/x11-keys.js` — spare keycode management for Unicode typing

- Queries the current keymap, classifies known Unicode characters/scripts and selects only currently empty spare keycodes.
- Keeps one keycode unassigned for xdotool; if the text exceeds available spares, it reuses the oldest mapping only after the caller's type callback says which text to send.
- Sends X11 keymap requests and waits for the server to process changes before typing.
- Cleanup reads the keymap again and clears only mappings that still equal the symbol that this instance assigned. A user/OS keyboard-layout change is preserved.

**Finding — Low:** `later()` schedules asynchronous key cleanup after a timer. The expected `x11()` wrapper converts transport failures into null/fallback behavior, but defensive rejection capture at the timer callback would ensure future helper refactors cannot surface an unhandled promise rejection.

**Tests:** `test/x11-keys.test.js` covers Unicode, key exhaustion/reuse, keyboard layout changes, server absence, target recheck and Stop cancellation. The fake X server asserts that existing keys remain intact.

## 4. `app/x11.js` — minimal authenticated local X11 protocol client

**Declarations:** `padded`, `cookieName`, `displayOf`, `cookieFor` and `x11`.

- Accepts only local Unix-style DISPLAY strings and connects to the corresponding `/tmp/.X11-unix/Xn` Unix-domain socket; a hostname/TCP display is rejected.
- Reads the user's Xauthority file, selects a matching MIT-MAGIC-COOKIE-1 token (including the local-family fallback) and sends the X11 protocol handshake.
- The socket is unreferenced so it cannot hold the app open. Requests are serialized one-at-a-time, protocol events are skipped while awaiting replies and the connection is reset after an error or a deadline.
- It exposes only minimal request/answer helpers to local X11 features, not arbitrary host/port networking.

**Finding — Low/medium hardening:** the reply parser trusts the X server's length field when it decides how much more data to buffer, and the socket data handler appends chunks with `Buffer.concat`. The connection is local and authenticated and the 250 ms deadline bounds lifetime, but an X server returning an implausibly large reply length could still create a short-lived memory spike. Set an explicit maximum reply size suitable for the small keyboard/extension replies used here, rejecting and closing on a larger length.

**Related tests:** `test/x11-idle.test.js` simulates a local X server, cookie authentication, response fragmentation, unsupported extension, missing display, hung server and reconnection. `test/x11-keys.test.js` exercises the keyboard map operations against its own fake X server.

## Verification

- All four ZIP SHA-256/byte-count values and upstream Git blob identities match.
- `node --check` passed for all four modules.
- The combined focused run returned **36/36 passed**: 28 workflow tests, 4 X11 idle tests and 4 X11 keys tests. The 28 workflow tests had already been counted in batch 79; the eight X11 tests are new coverage attributable to this checkpoint.
- Tests use temporary workflow directories, synthetic accessibility maps and loopback fake X servers. No real X11 session, OS keyboard map, user display, screen capture or desktop input was changed.
- `test/x11-capture.test.js` was inspected but not part of this run; it tests a separate Xvfb screenshot-check script, not the four imported modules.

## Batch conclusion

Four modules were reviewed and aligned to the exact archive revision. One path (`app/workflows.js`) is a new unique source import; three prior X11 paths were refreshed from the earlier structurally annotated snapshots to the exact archived code, with prior differences documented. Recommended hardening is a total workflow-store size limit, reply-buffer cap in the X11 client, and rejection capture around delayed key cleanup.
