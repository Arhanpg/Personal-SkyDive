# File-level code audit — Opensky (batch 74, MiniCPM, OpenAI Responses, options and overlay)

**Files reviewed:** `app/minicpm.js`, `app/openai.js`, `app/options.js` and `app/overlay.js`.

## ZIP source provenance

| Source | Bytes | ZIP SHA-256 |
|---|---:|---|
| `app/minicpm.js` | 5,640 | `19b94440a57cf720abff781d837464f5c5b95bcfe69693fb97f8d4b94d3b0902` |
| `app/openai.js` | 3,851 | `a675bc603f54dbdfcf44d63dbaaaacf2a1189f68040f02e48222d6b404ee8534` |
| `app/options.js` | 1,315 | `577589ad745e774cefb797b67c95720d311588d7afa843e657f860f7cf40378f` |
| `app/overlay.js` | 3,359 | `769e0f611de9546aa8f367d914bd4e8bbffc03b154f8e81b70fd81541b40c1e4` |

All four source bodies match the ZIP manifest byte count and SHA-256. Their raw Git blob SHA-1 values also match the upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e` blobs exactly; only the non-executable audit header was added.

## 1. `app/minicpm.js` — local MiniCPM Live caption client

**Declarations:** class `MiniCPM` with connection, audio, send, caption, interrupt, close and failure handlers.

- Performs a localhost health check before opening the local MiniCPM WebSocket. Redirects and per-message compression are disabled; maximum WebSocket payload is capped at 1 MiB.
- The audio callback accepts only 640-byte frames (20 ms at 16 kHz mono PCM16), accumulates 50 frames into one second, converts the input to float32 and sends it with the current JPEG screen frame.
- The outbound WebSocket backlog is capped at 512 KiB. The client stops when inference falls too far behind instead of building an unbounded queue.
- Only caption text is surfaced. The client has no desktop tool and its own comment explicitly says generated text must never become a desktop action. Caption accumulation is capped to 3,000 characters.

**Findings**
1. **Low — session lifecycle is intentionally one-shot.** `close()` aborts the controller used by `voiceReady()`; this instance cannot reconnect after close. Callers must create a new MiniCPM instance for a new session.
2. **Positive — output is isolated from command dispatch.** Captions are user-visible text only, and input is sent only after the local session handshake.

**Tests inspected:** `test/minicpm.test.js` and MiniCPM integration cases in `test/local.test.js`. The current focused run exercised the core protocol cases, including malformed frames, final-only replies, whitespace deltas and close handling.

## 2. `app/openai.js` — OpenAI Responses API adapter

**Declarations:** `input`, `readResponse`, classes `OpenAI` and `Google`.

- Maps the existing chat history into Responses API input items, including function-call outputs, user text/image parts and assistant output items such as reasoning.
- Uses `store: false`, low reasoning effort and `parallel_tool_calls: false`; the desktop function schema is supplied by the shared tool builder and omitted for dialogue-only turns.
- Reads SSE events through the shared bounded event parser. It emits text deltas, rejects failed/incomplete/error events, requires a completed response envelope and refuses to return a partial/uncompleted tool call.
- Keeps Google’s OpenAI-compatible endpoint in a separate adapter that uses the shared WhisperGateway request path.

**Findings**
1. **Medium — the adapter relies on the shared caller to validate tool semantics.** It converts Responses function calls into the common tool-call shape but does not itself check the exact tool name, duplicate IDs or action arguments. Preserve the validation in the calling gateway before any desktop execution.
2. **Positive — incomplete streaming output cannot be executed.** The stream parser and completion envelope are required before a tool call is returned.

**Tests inspected:** `test/openai.test.js`, `test/zoom.test.js` and `test/chat-stream.test.js`, covering payload conversion, non-persistence, reasoning replay, early/incomplete replies, cancellation, one-action policy and tool output handling.

## 3. `app/options.js` — preference allowlist and validators

**Declarations:** `flag`, `options` and `setOption`.

- Each accepted setting has a fixed type/enum/range validator. Unknown keys are rejected.
- The language value must round-trip through `languageCode`; pointer mode is accepted only when normalized by the shared input-guard helper; preferences are length-capped at 3,000 characters.
- The updated config is a shallow copy, so existing unrelated settings are retained. Switching review mode sets `asksLess` to true as an update-intent marker.

**Finding:** no major validation defect was identified. Since the result is a shallow copy, nested configuration objects are intentionally shared; callers should not mutate nested values after setting an option.

**Tests inspected:** `test/window-only.test.js`, `test/control-guard.test.js`, `test/connections.test.js` and `test/setup.test.js`.

## 4. `app/overlay.js` — renderer-only drawing surface

**Declarations:** `overlayPoint`, `place`, `add`, `drawBox`, `drawLine`, `movePointer`, `tapPointer` and `sky.on` handlers.

- Converts 0–1000 logical action coordinates to screen dimensions, or uses native pixel coordinates when provided.
- Draws bounding boxes, lines, pointer movement/tap animation, numbered markers and captions. Boxes are clipped to the overlay viewport.
- Dynamic label/caption content is passed to `placeLabel`/`placeCaption`, which render through `textContent`. The small inline SVG strings are fixed path literals.
- Clearing the overlay removes children; the next pointer movement recreates the peak when its previous element is no longer connected.

**Findings**
1. **Low — number markers trust caller geometry.** The number-marker branch assigns pixel `x/y` directly and does not clamp them. Its input is supplied by the main process, so bounds validation belongs there; keep the IPC shape restricted to validated screen coordinates.
2. **Low — platform detection uses `navigator.platform`.** The string is used only for visual styling, not security. It is deprecated in browsers but remains present in the targeted Electron Chromium runtime; consider passing a normalized platform flag from preload in a future refactor.
3. **Positive — dynamic text is not interpolated into SVG markup.** The only `innerHTML` values are hard-coded SVG fragments.

No dedicated DOM/overlay rendering test was found in the focused suite; `app/overlay.html`, the label helper and the main-process mark handlers were reviewed.

## Verification

- All four raw ZIP payloads match manifest SHA-256/byte counts and upstream Git blob identity.
- `node --check` passed for all four modules.
- Focused tests passed **84/84** across `test/minicpm.test.js`, `test/openai.test.js`, `test/window-only.test.js`, `test/control-guard.test.js` and `test/zoom.test.js`.
- Tests use fake WebSockets, mocked responses and synthetic view/control state. No live MiniCPM server, OpenAI/Google provider, screen capture or native desktop input was used.
- No full build or end-to-end desktop test was run.

## Batch conclusion

Four exact source files were imported. MiniCPM remains caption-only and bounded, the OpenAI adapter requires complete stream responses and delegates final tool validation to the shared caller, settings are allowlisted, and overlay rendering uses fixed SVG plus text-only dynamic labels.
