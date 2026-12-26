# File-level code audit — Opensky (batch 68, source review and test checkpoint)

**Files reviewed:** `app/chat-stream.js`, `app/coach.js`, `app/codex.js` and `app/complete.js`. All four ZIP source bodies were read in full; related tests and the important call sites were traced. They were the next four alphabetically ordered, unimported modules.

## Provenance and import boundary

The original archive bodies were checked against the Opensky `FILE_AUDIT.csv` manifest. The following SHA-256 values and byte counts match the ZIP catalogue:

| ZIP source path | ZIP bytes | ZIP SHA-256 | GitHub import |
|---|---:|---|---|
| `app/chat-stream.js` | 8,002 | `2b443d87db07a23382986b1a486eee27bb97e16010f0a08f1b7be32c43687356` | Imported ZIP-equivalent source body; audit header added |
| `app/coach.js` | 1,614 | `9d1d17d75b35539c9773dcde11288356db8032277b50ea5a603e3c8aa8187f13` | Imported ZIP-equivalent source body; audit header added |
| `app/codex.js` | 22,280 | `e1a6380f4487fb4011f328d640a5323ddefda66a24f1cf861f1f1466327ae06a` | Imported upstream snapshot from `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`; upstream body is 22,317 characters and is **not byte-identical** to the ZIP body |
| `app/complete.js` | 813 | `d199c1ee44a9ea3454bb981a1d9b4da3eef7c9f035bbe2b1b8d63e42292062c5` | Imported upstream snapshot from the same commit; upstream body is 805 characters and is **not byte-identical** to the ZIP body |

The hash checks apply to the archived files that were reviewed and tested. For transparency, the imported GitHub copies of `codex.js` and `complete.js` are the named upstream commit, not the exact ZIP versions. Their headers identify that provenance. Do not treat their mocked test results below as byte-for-byte validation of those two imported snapshots. A future source-transfer correction can replace them with the exact ZIP bodies once that transfer is available. No production behavior was intentionally edited in this batch.

## 1. `app/chat-stream.js` — JSON/SSE parsing and tool-call assembly

**Declarations:** `IncompleteResponseError`, `invalid`, `parse`, `object`, `events`, `appendTool`, `wholeMessage`, `readMessage`.

- `events(body, signal)` acquires a Web Streams reader and fatal UTF-8 decoder. It handles CR, LF and CRLF boundaries across chunks, joins multiple SSE data lines, ignores comments/other fields, recognizes provider error events and `[DONE]`, checks cancellation, caps stream bytes at 1 MiB, then cancels/releases the reader.
- `appendTool()` assembles streamed function calls by numeric index and rejects sparse/out-of-order indices, unsupported call types, conflicting IDs and non-string fragments. It preserves provider `extra_content` metadata for the next request.
- `wholeMessage()` validates the non-streaming response envelope, choice cardinality, finish reason, refusal/error conditions and tool-call structure.
- `readMessage()` chooses JSON or SSE handling by content type; streaming responses accumulate text/reasoning and tool-call deltas and are not returned as actionable until the terminal finish reason is valid.

**Findings**
1. **Medium — size-limit asymmetry:** the SSE branch enforces a 1 MiB cap, but the JSON branch calls `response.json()` without an equivalent body limit. The caller timeout does not itself bound memory use. Add a bounded JSON reader or an explicit trusted response-size ceiling.
2. **Low — caller owns the final tool policy:** the parser checks fragment structure and final JSON-object arguments but not the caller's expected tool name, duplicate per-turn IDs or one-tool-at-a-time policy. `chat-completions.js` performs those checks before action dispatch; preserve that boundary if this parser is reused.
3. **Positive:** abort/truncation handling prevents buffered terminal tool calls from escaping after cancellation and rejects incomplete streams.

**Tests/call sites inspected:** `test/chat-stream.test.js` (15 tests), `app/chat-completions.js`, `app/openai.js` and `app/connections.js`.

## 2. `app/coach.js` — renderer-side setup coach panel

**Declarations:** DOM lookup helper `$`, `tell`, `guide`, the `sky.on` message handler, bounded Tab-focus handler and `ResizeObserver` callback.

- `tell()` sends fixed coach IPC actions (`back` or `next`); `guide()` updates title/body using `textContent`, rebuilds buttons and progress pips, and applies focus handling.
- The IPC handler updates the current guide card and focus. The keyboard handler traps Tab/Shift+Tab within the coach panel and returns focus to the main bar at boundaries.
- A ResizeObserver reports panel height to the preload bridge. Initialization loads preferences, language/platform settings and the current setup card.

**Findings**
1. **Low — no initialization recovery UI:** the final `sky.invoke("settings").then(...)` chain has no rejection handler. Failed settings/setup IPC can leave a blank panel and create an unhandled rejection. Add a non-sensitive fallback/error state.
2. **Low — uncoalesced resize IPC:** each observer callback sends a height notification; coalescing would avoid redundant messages during rapid layout changes.
3. **Positive:** card copy uses `textContent`, and callbacks send fixed action identifiers rather than arbitrary DOM-derived commands.

**Related files inspected:** `app/coach.html`, `app/setup-window.js`, `app/setup-preload.js` and `app/setup.js`. No dedicated coach renderer test was found.

## 3. `app/codex.js` — Codex CLI transport and desktop subscription

**Declarations:** `Server`, `Subscription`, `macNode`, `command`, `tooOld`, `inspect`, `frameHash` and `correction`.

- `command()` locates packaged/installed Codex CLI binaries, treats npm JavaScript launchers separately and searches macOS Node locations when Finder-launched apps have a reduced PATH. It spawns with an argument array rather than a shell command string.
- The app-server is launched with restrictive settings: shell, apps, plugins, hooks, multi-agent, goals, memories, image-generation, sleep, skills instructions, web search and notifications are disabled for this session.
- `Server` creates a filtered environment (removing other provider API keys), applies proxy variables, uses a temporary working directory and exchanges JSON-RPC over stdin/stdout. Requests are correlated by IDs and time out after 30 seconds; unsupported server requests are refused.
- `Subscription.start()` checks account access, inspects model/configuration state, disables configured MCP servers for the ephemeral thread and supplies only the dynamic `desktop` tool. It does not enable shell/filesystem tools or delegate to other agents.
- `Subscription.ask()` handles local transcription/commands before requesting a model turn. Incoming calls are checked against thread/turn state, tool identity and action-round limits; actions are serialized, plans are resolved before dispatch, and the screen is re-read before a subsequent action batch.

**Findings**
1. **Medium — broad compatibility retry:** `thread/start` retries without the `agents` option after *any* rejection. That may mask a real authentication/network/server error or create a second ephemeral thread when the first response was lost. Restrict the fallback to a positively identified unsupported-configuration error; do not automatically retry ambiguous outcomes.
2. **Medium — unbounded child output:** readline buffers a complete JSON-RPC line before parsing, and the active response buffer appends model deltas without a byte ceiling. Add a maximum protocol-line size and per-turn reply limit, with a clear safe error.
3. **Positive — narrow desktop authority:** the app-server features are explicitly restricted, the thread is ephemeral/read-only, configured MCP servers are disabled and only one dynamic desktop tool is supplied. Calls are validated through `View.resolve()` before acting, and a fresh screen observation is required.
4. **Operational caveat:** operation depends on an installed/packaged Codex CLI and the user's ChatGPT sign-in. Mocked subprocess tests do not prove compatibility with every external CLI release or account state.

**Tests inspected:** `test/codex-command.test.js` (3), `test/codex-protocol.test.js` (7) and `test/codex-environment.test.js` (1). These test the archived ZIP code; see provenance note above for the GitHub import version difference.

## 4. `app/complete.js` — fast local command-completion classifier

**Declaration:** `complete`.

- Recognizes exact localized show/hide-number commands, then uses `shortcuts.peek()` without consuming a pending local follow-up.
- Treats whole built-in scroll/open/copy-region commands as complete. A press action is complete only for known navigation shortcuts or where the transcript is not an explicitly extendable `press ...` phrase.
- This is a timing/classification helper; it does not send input, execute a desktop action or clear previous-scroll state.

**Findings:** no correctness issue was identified in the archived helper. Its conservative boundary delays incomplete clicks, typing, key phrases and natural-language requests for a longer recognition pause. It assumes a string transcript and valid shortcuts object, provided by its caller.

**Tests inspected:** `test/early-transcription.test.js`, including English, Spanish and Chinese command examples, pending-follow-up preservation and negative cases.

## Verification performed

- ZIP byte-count and SHA-256 checks passed for all four archived source bodies against `FILE_AUDIT.csv`.
- `node --check` passed for the four archived source modules.
- `test/chat-stream.test.js`: **15/15 passed**.
- `test/early-transcription.test.js`: **53/53 passed**.
- Codex command/protocol/environment tests: **11/11 passed**.
- Node.js 22.16.0. The ZIP did not include `node_modules`; a temporary inert `ws` stub was used only to load the modules. It throws if a real WebSocket is opened; these tests used mocked transports/child processes and opened no real socket.
- No dependencies were installed. No real Codex CLI, user account, provider request, browser, microphone, screenshot capture or desktop input was exercised. No full build or end-to-end desktop test was run.

## Batch conclusion

Four modules received full source walkthroughs and associated test inspection. Four source paths and this report were added to GitHub, but the imported `codex.js` and `complete.js` are explicitly identified upstream snapshots rather than exact ZIP bodies. The ZIP source audit remains exact and independently hash-verified; the GitHub provenance distinction is documented so the two copies are not mistaken for a single identical revision. Static review and mocked unit tests are not runtime safety certification.
