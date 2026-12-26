# File-level code audit — Opensky (batch 76, tray presence, proxy, realtime and TrustedRouter)

**Files reviewed:** `app/presence.js`, `app/proxy.js`, `app/realtime.js` and `app/trustedrouter.js`.

## ZIP provenance

All four bodies were verified against the ZIP manifest's original byte count and SHA-256 and the upstream Git object at `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`. Raw archive-body Git blob SHA-1 parity was confirmed.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/presence.js` | 10,082 | `c6d5397ecbd039186c842d584f9e6614af441ce9ade1534185fe371a42cab9ca` |
| `app/proxy.js` | 3,953 | `59c9a0f56ba69109c1c809159c8a373356d6d1832f37a74791c643c64907833d` |
| `app/realtime.js` | 16,694 | `b891171b26dd350b0eb7bdad8a8d8f8fc71cc0927ab8cad346784bbc53ef0f9a` |
| `app/trustedrouter.js` | 1,265 | `ad4d714dcd6c41d1c57e0a699742f41a67d60d010f599139b8135535589cc620` |

The imported code bodies are exact ZIP/upstream matches. Only static audit headers were added.

## 1. `app/presence.js` — tray, Dock/taskbar and popup lifecycle

- Owns the Electron tray/native menu surface, menu item model and renderer popup window. Platform-specific logic creates the appropriate taskbar/Dock/window representation.
- A selection is accepted only from the current popup's main-frame WebContents and only when its ID is in the currently offered item set.
- The popup renderer is isolated and sandboxed; navigation and popups are denied. Window recreation/close behavior is guarded against stale WebContents.

**Finding — Low/medium:** the popup height is received through the `menu:size` IPC message and used for placement/layout. The renderer reports the measured height, but the main-process boundary should enforce a maximum (the coach height is clamped elsewhere). A compromised or malformed menu renderer could request an excessively large popup. Clamp to a small expected range, e.g. 120–320 CSS pixels, before setting window bounds.

**Call sites/tests inspected:** menu preload and renderer, `app/main.js`, `test/presence.test.js` (popup creation, allowed menu item IDs, stale renderers, recreation and layout lifecycle).

## 2. `app/proxy.js` — system proxy discovery and outbound transport

- Resolves system proxy settings per destination and leaves loopback/local endpoints direct. Explicit proxy environment variables take precedence for child processes.
- Applies proxy settings to the Node global fetch path where the runtime supports the global-proxy API, and exposes a WebSocket wrapper for realtime provider traffic.
- Proxy lookup is bounded; unsupported or unavailable OS proxy APIs fail safely rather than blocking a request indefinitely.

**Findings**
1. **Compatibility note:** one proxy integration test requires a newer Node runtime API than Node 22.16.0 in this test host. The test was skipped by its explicit runtime capability check; this is not a failed assertion.
2. **Positive:** local endpoints are excluded from upstream proxy handling, avoiding an accidental route of localhost model/speech traffic through an external proxy.

**Tests inspected/executed:** `test/proxy.test.js`, including environment precedence, direct local traffic, proxy setting application and provider WebSocket integration.

## 3. `app/realtime.js` — OpenAI Realtime session and desktop tool guard

- Maintains a realtime WebSocket session, audio request pacing, screen update flow, response lifecycle and interruption handling.
- Tracks generation/turn identity and rejects late replies after Stop or a replacement request. Queued work and audio uploads are bounded.
- Tool calls must use the expected desktop function and are validated by the shared command/model-step validators. Each completed input batch is followed by an updated screen before the next action. A final reply does not implicitly trigger another action.
- Provider error handling uses fixed/sanitized messages rather than raw transport exceptions; the API key is sent in the authorization header.

**Finding:** no high-severity issue identified. Keep the shared tool validator and generation identity checks in place; the protocol adapter must not become a direct unvalidated input path.

**Related modules inspected:** `app/commands.js`, `app/zoom.js`, `app/chat-stream.js` and `app/proxy.js`.

## 4. `app/trustedrouter.js` — TrustedRouter model adapter

- Fetches the model listing over HTTPS with redirect refusal and a short timeout.
- Checks the expected data array and uses shared provider model/capability filters before exposing models to Settings.
- Inherits the standard chat/voice gateway transport, so key handling and local transcription remain centralized.

**Finding — Low:** response size is not explicitly capped, although the service endpoint is fixed and the list is filtered. A small body-size limit at the shared catalogue fetch layer would make this consistent with other gateway metadata calls.

**Tests inspected/executed:** `test/trustedrouter.test.js` exercises the model catalogue, capability filtering and adapter payload.

## Verification

- Four archive SHA-256 values and original byte counts match; raw archive Git blob IDs also match upstream file blobs.
- `node --check` passed for all four modules.
- Focused tests: **39 passed, 1 skipped** across `test/presence.test.js`, `test/proxy.test.js`, `test/realtime.test.js` and `test/trustedrouter.test.js`.
- The single skip is the runtime-dependent proxy API test on Node 22.16.0. Other tests use mocked Electron, sockets and provider responses.
- No live proxy, realtime provider, microphone, native tray or desktop input was exercised.

## Batch conclusion

Four exact source modules were imported. The main actionable hardening is a strict main-process popup-height cap. The realtime call path has strong turn/screen/tool validation, and local traffic remains direct rather than going through the configured system proxy.
