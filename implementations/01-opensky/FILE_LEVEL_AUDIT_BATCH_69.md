# File-level code audit — Opensky (batch 69, provider connections, connector installation and conversation routing)

**Files reviewed:** `app/connections.js`, `app/connector.js`, `app/conversation.js` and `app/deepseek.js`. Each full module was read, with its caller/callee relationships and relevant test sections inspected. These are the next four sorted, previously untracked application modules after batch 68.

## ZIP source provenance

Each uploaded annotated file has the generated static-audit header removed, including the blank separator line, before checking the source payload. All four remaining payloads match both `original_bytes` and `sha256_before` in `implementations/01-opensky/FILE_AUDIT.csv`. The same exact bodies were independently found at upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| Source path | Original bytes | Verified SHA-256 |
|---|---:|---|
| `app/connections.js` | 10,372 | `2a0beaf109fd8803a2848ea4312f703add3d74b932fb18651bb225602ed3bd7c` |
| `app/connector.js` | 6,486 | `41b58a706cc915bf4dfb6fa364e8cf4e495d1badb92d29ac3f50a3b8c837f23c` |
| `app/conversation.js` | 2,311 | `6294e68fd9a172785a10c0eeb1073f41678671d9ae0d67b8ac465e39d2234b64` |
| `app/deepseek.js` | 1,084 | `564ad3300509e66279c1af2f28d3ece3a77caa0400756ac4ce824340d3d7806c` |

The imported code bodies match those original ZIP hashes. Only the non-executable audit headers differ from the original source payloads. Unlike the two version-divergent files noted in batch 68, all four batch-69 imports have exact ZIP/upstream source parity.

## 1. `app/connections.js` — provider key checks and custom-server discovery

**Declarations:** `Refused`, `Unusable`, `googleRejection`, `checkKey`, `likelySighted`, `unlikely`, `serverRequest`, `look`, `answer`, `localServer` and `inspectServer`.

**How it works**

- `checks` maps provider connection IDs to provider-specific key-check routes. Aliases are added for OpenAI, Google and OpenRouter. A normal API-key check sends the key to the selected provider using the appropriate authorization header and rejects redirects.
- `checkKey()` uses a 10-second abort deadline and translates common status codes into key-safe user errors. It does not put the submitted key into those error messages. Google's special 400 response is read through a 4 KiB limit so a location/availability refusal can be distinguished without buffering an arbitrary error body.
- TrustedRouter uses a minimal chat-completions request because its model listing is public and cannot authenticate a key. That check sends a one-token request with the text `Hi`; this is a real provider request, not a free local validation.
- For a custom OpenAI-compatible server, `normalizeBaseUrl()` validates the URL and `serverRequest()` uses a timeout and `redirect: "error"`. `look()` tests image capability with a fixed synthetic red/blue test picture, not the user's screen. A result is accepted only through `wholeMessage()` and only when it is normal text with no tool calls.
- `inspectServer()` can test a typed model name directly. For local/private servers, it defers image requests and returns a bounded selection list; this avoids starting/loading a potentially very large local model just to populate the picker. Hosted catalogues test up to four likely vision models and leave additional entries unverified.
- `likelySighted()` and `unlikely()` are catalogue heuristics, not a guarantee that a model supports vision. A successful probe is the stronger signal.

**Findings and recommendations**

1. **Medium — custom model catalogue responses have no explicit size/entry cap.** `serverRequest()` calls `response.json()` directly. `inspectServer()` maps, filters, deduplicates and sorts the full `data` list before returning at most 200 entries. A user-selected but malformed or unexpectedly huge custom endpoint could consume excessive memory/CPU. Add a bounded response reader and an early maximum catalogue-entry count.
2. **Low/medium — broad 400 retry can duplicate a probe.** `look()` retries without `max_tokens` on any HTTP 400. The code comment explains compatibility with providers that reject this parameter, but the status-only error object does not distinguish that case from a wrong model, malformed request or other 400. A retry can repeat a request to the same endpoint and may incur another charge. Prefer retrying only when the provider error clearly identifies the unsupported token-limit parameter.
3. **Operational note — credential checks have different cost semantics.** Provider-specific key endpoints are mostly read-only, but TrustedRouter's fallback sends a real minimal chat request. Keep this visible in product copy and provider tests so users are not led to believe every key check is a zero-cost local operation.
4. **Positive — local-server safeguards are explicit.** HTTP is accepted only for loopback/private hosts by `gateway-url.js`; local/private model discovery defers expensive image probes; remote requests reject redirects; typed names are bounded and checked before being used. Tests cover the intended LAN/loopback distinctions.

**Call sites inspected:** `app/main.js` connection selection and `inspectServer`/model-list handlers; `app/gateway-url.js`, `app/chat-stream.js`, `app/providers.js`, `app/trouble.js` and `app/ai.js`.

## 2. `app/connector.js` — pinned Codex CLI and desktop-host installation

**Declarations:** `Extract`, `useConnectorFolder`, `installed`, `connectorPath`, `extract`, `installConnector` and `install`.

**How it works**

- The module pins Codex package version `0.178.0` and provides separate platform/architecture entries with the upstream tarball target, expected archive size and SHA-512 digest.
- `install()` selects only a supported platform build, downloads through `app/download.js`, and relies on the downloader's HTTPS-only transport, byte-size bounds and SHA-512 verification before extraction.
- `Extract` is a streaming gzip/tar reader. It parses 512-byte headers, caps a member size at 2 GB, skips non-target members and does not join archive-supplied paths to a filesystem directory. It writes only the exact expected regular-file member to a `.new` path, then renames it into place.
- The installer obtains both the Codex CLI executable and its desktop tool host, removes the temporary archive, and removes older version directories only after the new install loop succeeds.
- `installConnector()` coalesces concurrent calls behind one promise so overlapping setup actions do not concurrently write the same archive or executable directory.

**Findings and recommendations**

1. **Medium — cached executable integrity is presence-only.** `installed()` checks that a path is a non-empty regular file, and `connectorPath()` accepts both executables on that basis. The SHA-512 check validates the downloaded package before extraction, but installed binaries are not re-hashed on subsequent launches. Because the directory is under the user's writable application-data folder, accidental corruption or same-user tampering can leave a modified executable accepted as the installed connector. Consider recording and validating per-binary hashes (or an authenticated install manifest) when reusing cached files.
2. **Low — shared installation means shared cancellation.** Concurrent callers receive the same in-flight promise. This correctly prevents competing writers, but the first call's `signal` and progress callback effectively govern the shared install for all callers. Keep that behavior documented or separate shared installation cancellation from individual caller cancellation.
3. **Positive — archive path traversal is prevented structurally.** Member names are compared to a fixed expected package path; they never become output paths. Symlink/hardlink entries are not accepted as the target, duplicate target entries are rejected, and the complete source archive is digest-checked before it reaches the extractor.
4. **Maintenance requirement — package updates must be atomic.** The version, six platform sizes, six SHA-512 digests and tar member paths must be updated together. A stale digest correctly causes installation to fail closed.

**Tests inspected:** the connector-specific cases in `test/setup.test.js`, including path traversal, non-regular tar entries, missing target, disk-full cleanup, existing-file preservation, concurrent installation and simulated Windows/macOS/Linux builds.

## 3. `app/conversation.js` — explicit follow-up classifier

**Declaration:** `conversation`; supporting cue lists `followUps`, `visual` and `action`.

**How it works**

- The helper trims and normalizes the user's text (case, curly apostrophe and repeated whitespace) and returns nothing when there is no history.
- It takes the conversation-only route only for a list of explicit follow-up/correction cues, such as asking what was said or correcting a misunderstanding.
- Visual references and action verbs take precedence over the follow-up cues. Requests about a screen, link, button, visible error, or any desktop action return to the normal pipeline so a fresh observation/action-safety path can run.
- On a match, it constructs a text-only system/history/user message array. The system message says to use the latest correction, ask when history is insufficient, and not use the current screen or desktop actions.

**Findings**

1. **Low — cue recognition is English-only.** The regular expressions encode English phrases even though the rest of the app supports translated UI and speech. Non-English conversational corrections may fail to take this short text-only route and fall back to the normal screen-aware request. Consider localized cue sets or a conservative language-independent classifier, with tests for false positives.
2. **Positive — explicit visual/action exclusions run first.** A follow-up sentence containing a visual reference or action is deliberately not treated as a text-only conversation turn. Tests exercise corrections followed by a new visual request and confirm that no discussion response dispatches desktop input.
3. **Caller contract:** `history` is expected to be an array and `preferences` is caller-controlled text. The helper does not bound or sanitize these itself; the chat client owns history retention and preference collection.

**Call sites inspected:** `app/chat-completions.js` and `app/local-vision.js`.

## 4. `app/deepseek.js` — DeepSeek vision model catalogue and streaming adapter

**Declarations:** `deepseekModels` and `DeepSeek`.

**How it works**

- `deepseekModels()` makes an authenticated request to the DeepSeek `/models` endpoint, rejects redirects, uses an eight-second timeout and returns no models without a key.
- It filters the returned IDs through the shared provider validator and retains only models whose declared input modalities include images. Results are mapped to simple ID objects and sorted.
- `DeepSeek` inherits the shared `WhisperGateway` chat transport, uses the DeepSeek chat-completions endpoint, enables streaming and disables thinking by default to avoid a reasoning-content round-trip mismatch.

**Findings and recommendations**

1. **Low/medium — model-list response shape is assumed.** The function destructures `data` and calls `.filter()` without first checking that it is an array. A non-conforming/error-shaped 200 response becomes a raw TypeError in the settings model-list flow. It also has no explicit response byte or entry limit. Validate the shape and bound the catalogue before filtering.
2. **Positive — capability filtering is shared.** The module does not infer image support from model-name substrings; it uses the provider's shared modality/capability helpers.
3. **Operational note:** the adapter relies on the shared base transport for stream parsing, tool-call completion, cancellation, screen refresh, correction limits and action validation. Those inherited safeguards are covered by the DeepSeek integration tests rather than duplicated here.

**Call sites inspected:** `app/main.js` model-list handler; `app/providers.js`, `app/vercel.js`, `app/chat-completions.js` and `app/commands.js`.

## Verification performed

- Four archived source bodies matched their ZIP catalogue SHA-256 values and original byte counts.
- `node --check` passed for all four archived modules on Node.js 22.16.0.
- Focused unit tests: **47/47 passed** across `test/connections.test.js` (17), `test/connection-save.test.js` (12), `test/conversation.test.js` (5) and `test/deepseek.test.js` (13).
- Connector tests: **5/5 passed** from `test/setup.test.js` using the name filter for archive extraction and connector installation.
- The uploaded ZIP does not contain `node_modules`. A temporary inert test-only `ws` stub was supplied because imported modules load the proxy module; the stub throws if a real socket is constructed. All requests, provider responses and installer downloads in these tests were mocked.
- The connector tests ran on a Linux host with platform/architecture identifiers simulated for Windows x64, macOS arm64, Linux x64 and Linux arm64. They validate the module's mocked file/install logic, not actual OS-level binary execution.
- No real Codex CLI, provider API, API key, browser, microphone, screen capture or desktop input was used. No full application build or full repository test suite was run.

## Batch conclusion

Four previously untracked source modules were reviewed and imported, with exact ZIP/upstream body parity and provenance recorded. The review found concrete hardening opportunities around bounded remote model catalogues, status-only HTTP 400 retries, and validating cached connector executables. No production behavior was changed; the source files received only non-executable audit headers. The passing tests are focused mocked unit tests, not an end-to-end desktop safety certification.
