# File-level code audit — Opensky (batch 71, Gemini Live and global shortcut handling)

**Files reviewed:** `app/gemini-wire.js`, `app/gemini.js`, `app/helper.js` and `app/hotkey.js`. Each full module was read and its key call sites and regression tests were inspected.

## ZIP provenance

| Source | Bytes | ZIP SHA-256 |
|---|---:|---|
| `app/gemini-wire.js` | 7,636 | `7ea591fbc0a00b45d65a9db27201b506c65073356d6139f1b6468f775fb59883` |
| `app/gemini.js` | 25,837 | `f0b18ec530f53295ab2486b7c869c3432a4033a76b6f029663438862af46d6f0` |
| `app/helper.js` | 1,339 | `6b218aed5d376337d75b3393aaacd386fcfcad494d30e2ec31482fe37cbfa80a` |
| `app/hotkey.js` | 5,489 | `d353639af773c6bc746f587b6c83488cab708d48a089f6068ad34f7522258dfc` |

After removal of only the generated source-audit header, every archived payload matches its manifest hash and byte count. The Git blob SHA-1 computed from each raw ZIP source also matches the upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e` blob. Only a non-executable audit header is added to the imported source.

## 1. `app/gemini-wire.js` — Gemini Live and OpenRouter realtime protocols

**Declarations:** `prompt`, `google`, `router`, `nextStep` and `spokenAgain`.

- The Google adapter uses Google's Gemini Live WebSocket protocol and places the Google key in the query string required by that endpoint; OpenRouter uses its own endpoint and bearer header. Their audio rates, image messages, tool responses and event envelopes are kept separate.
- Google sends a typed command and its screen image in one ordered user turn; follow-up tool output can wait for a full-size screen image rather than accepting a low-resolution thumbnail.
- The OpenRouter adapter maps realtime input/audio events and parses completed function-call arguments. Both adapters expose a normalized event shape to `Gemini`.
- System instructions explicitly prohibit action based on screen changes alone and require the model to wait for tool results/new screen state.

**Finding — credential redaction remains a critical transport contract.** The Google key is part of the WebSocket URL. The connection/proxy and diagnostic layers must continue to avoid logging raw URLs or emitting raw transport errors. `gemini.js` currently converts those errors to fixed, credential-safe text. Keep this as a regression boundary.

## 2. `app/gemini.js` — live voice, screen freshness and tool control

**Declarations:** `finalReply`, `openingFailure`, `ScreenStream` and `Gemini` with connection, turn, receive, execute, interruption and cleanup methods.

- `ScreenStream` allows one capture at a time, skips unchanged frames and ties the result after an action to a fresh screen. Inline image mode preserves the exact screen associated with a typed request.
- The connection state machine uses a bounded handshake, known-code error classification, one retry only for pre-session connection reset or HTTP 503, and no action replay after a session is established.
- Audio chunk size is validated; the outbound socket backlog is capped at 1 MiB. Barge-in aborts the turn, cancels pending work and restores listening state.
- Tool calls must be the named `desktop` tool with valid IDs and arguments. Calls are checked against the current turn, display version and single-step constraints. Duplicate action batches are suppressed; each successful multi-step batch is followed by a fresh observation.
- A point request is restricted to a marker/label. Transcript text alone never initiates input.

**Findings**
1. **Low — per-session duplicate ID memory grows for the session lifetime.** `this.seen` retains every seen tool-call ID until the client is discarded. The model turn is bounded by action rounds, so ordinary growth is limited, but a long-lived realtime session can accumulate entries. A per-session cap or turn-scoped bounded history would make this explicit.
2. **Low — capture callback cancellation is indirect.** `ScreenStream.close()` aborts its internal signal, but the supplied `frame()` callback does not receive that signal. A capture operation that never settles can leave `update()` awaiting it. It will not send a stale result once it resolves, but callers should continue to bound capture latency.
3. **Positive — tool execution is guarded by screen freshness and schema validation.** Keep the caller binding and display-version check; do not allow protocol parsing to become an action-dispatch path.

**Related modules inspected:** `app/commands.js`, `app/pointing.js`, `app/speech.js`, `app/providers.js`, `app/trouble.js` and `app/proxy.js`.

## 3. `app/helper.js` — macOS permission helper renderer

- The page exposes fixed `drag`, `reveal` and `later` actions through the preload `sky` bridge.
- It updates two permission pips from the access event and displays the setup-specific copy with `textContent`.
- The setup kind and preferences are fetched on load; no privilege-granting call is made directly by this renderer.

**Finding — low: initialization has no rejection path.** The `sky.invoke("setup", "helperKind").then(...)` and nested settings fetch have no `.catch()`. A failed IPC call may leave an empty helper and an unhandled promise rejection. Add a safe failure/retry state if this surface is expected to recover in place.

No dedicated direct renderer unit test for this small page was found; the setup helper contract was reviewed against the preload and setup-window call sites.

## 4. `app/hotkey.js` — global shortcut parser and safe replacement

**Declarations:** `parse`, `labels`, `systemShortcuts`, `conflict`, `Hotkey`.

- The parser restricts keys and modifiers, rejects duplicate modifiers, disallows typing-only Shift shortcuts and platform-reserved modifier combinations.
- macOS conflicts are checked against the system symbolic hotkey list using a fixed command with a two-second timeout. If the system list cannot be read, a conservative shipped-default set is retained.
- `start()` tries the saved shortcut then safe fallbacks. `change()` restores the old binding before checking the new binding, registers the replacement before persisting it and rolls back the new registration if the settings write fails.

**Finding:** no high-severity issue was identified. A system shortcut that is absent from the fallback default table may still only be caught by Electron's final native registration response, which is the last safety check; preserve that result handling.

## Verification

- All four ZIP bodies match their ZIP SHA-256 rows and upstream Git blob bodies exactly.
- `node --check` passed for all four modules.
- Focused tests passed **67/67**: `test/gemini.test.js` (55), plus 12 selected shortcut/system-conflict/save/recording tests from `test/setup.test.js`.
- Tests use mocked WebSocket/event streams and shortcut registration; no live Gemini/OpenRouter socket, account, microphone, display capture or native key injection was used.
- No full desktop build or live provider test was run.

## Batch conclusion

Four exact source files were imported. The major trust boundaries are the URL-based Google credential and the current-screen binding for desktop actions. The helper renderer's missing rejection handler is a small reliability improvement. No production code was behaviorally changed.
