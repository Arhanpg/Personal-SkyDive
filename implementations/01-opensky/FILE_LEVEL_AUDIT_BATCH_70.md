# File-level code audit — Opensky (batch 70, diagnostics, downloads, examples and gateway URLs)

**Files reviewed:** `app/diagnostics.js`, `app/download.js`, `app/examples.js` and `app/gateway-url.js`. Each source body was reviewed with its relevant call sites and regression tests.

## ZIP provenance

The four archived source bodies were checked by removing only the generated static-audit header and comparing the original bytes, SHA-256 digest and Git blob identity against the archive manifest and upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| Source | Bytes | ZIP SHA-256 | Git blob parity |
|---|---:|---|---|
| `app/diagnostics.js` | 3,350 | `bdf6f2295b2d0b77bbe77eb116148bf64f7cac38648dee953a3950165be36352` | Exact |
| `app/download.js` | 4,705 | `0e9e807a505efd5310e494e1a6f86f488baba617fc197364b3ca75c6e46b44b8` | Exact |
| `app/examples.js` | 2,965 | `1d4109ff92a0a9dae1383880f434dad7e04e8d20803c355b943baf1f94ab9ca3` | Exact |
| `app/gateway-url.js` | 2,143 | `87af4f954aca1471312a83a1a3ac6837078b441157f30082d18255c66ce1b55c` | Exact |

For each file, the Git blob SHA-1 computed from the extracted raw ZIP body matches the GitHub upstream blob SHA. The GitHub import therefore preserves the exact archive executable body; only the non-executable audit header is added.

## 1. `app/diagnostics.js` — privacy-preserving computer checks

**Declarations:** `desktopCommand`, `computerCheck`, `probe`, `add`, and `available`.

- `desktopCommand()` normalizes a spoken command and recognizes only the complete “use this window” and “check my computer” intents. Prefixes followed by extra words are explicitly refused instead of being treated as partial matches.
- `computerCheck()` probes screen capture, display geometry, keyboard focus, pointer location and voice readiness. It returns fixed diagnostic labels and display dimensions/scale, not raw probe exceptions, window identities, pointer coordinates or image bytes.
- Every probe checks the supplied AbortSignal before and after the OS call; probe failures are converted to a failed row so one failure does not hide other results.
- Restricted one-window mode skips screen tests, and the no-focus-API path is reported as skipped rather than a false pass.

**Findings**
1. **Low — a probe with no completion bound can hold the diagnostic open.** Cancellation is checked, but the module relies on the caller to provide a signal/deadline and each supplied OS probe to settle. Consider a per-probe timeout at the boundary.
2. **Low — input contract is caller-owned.** `desktopCommand` calls `trim()`; the caller must keep the text/string contract. The diagnostic permission object is also expected to be populated by the caller.

**Call sites/tests inspected:** `app/main.js`, `app/headless/cli.js`, `test/diagnostics.test.js`. The tests cover fixed labels, privacy redaction, per-probe failure, restricted mode, cancellation, platform-specific instructions and exact command parsing.

## 2. `app/download.js` — resumable and checksum-verified file downloads

**Declarations:** `DownloadError`, `download`, `attempt`, `saved` and the retry/stall handlers.

- Downloads stream to a sibling `.part` file, use HTTP Range to resume partial bytes, enforce an expected maximum size and reject non-HTTPS final URLs.
- A 30-second no-progress timer distinguishes a stalled connection from a merely slow transfer. Retries use increasing delays and require meaningful new progress.
- The part file is hashed using the caller's expected algorithm/digest. Only after the digest matches is it renamed to the final path.
- Aborts are translated into a bounded `DownloadError`, partial files are cleaned after overlong or digest-mismatched content, and disk space is checked before transfer.

**Finding — High: cached final files are trusted by size alone.**

At the beginning of `attempt()`, if the final file exists and its size equals the expected size, the code calls the progress callback and returns the file without hashing it. This bypasses the digest check used for newly downloaded files. A same-size corrupted or locally replaced cache can therefore be accepted as a valid pinned model/archive.

This was reproduced locally: a file containing deliberately incorrect bytes but exactly the expected length was returned immediately, the mocked network request was never called, and the incorrect bytes remained in place. Recommended correction: hash any existing final file before reuse; delete/re-download it when the digest does not match. Keep the existing streaming digest check for new downloads.

**Additional note:** redirects are followed by the default fetch behavior and the code checks only that the final URL is HTTPS. The pinned digest protects the final contents, but a stricter same-origin redirect policy would reduce surprise in the network trust boundary.

**Tests inspected/executed:** download cases in `test/setup.test.js`, covering partial resume, checksum mismatch, changed/oversized responses, retry/backoff, cancellation, disk-space failures and cached model behavior. The existing suite does not test a same-size bad final cache; the local reproduction above exposed that gap.

## 3. `app/examples.js` — static setup illustrations

**Declarations:** `box`, `paper` and `examples`.

- The module defines fixed SVG snippets and captions used by the “Things you can say” setup content.
- Data is compile-time literal content; nothing from the screen, a model response or a user-controlled value is interpolated into the illustrations.
- The only dynamic fragments are fixed arrays of numeric rectangle positions and fixed color values.

**Finding:** no material defect was identified. Keep these SVG fragments constant if they are inserted as markup; do not extend this pattern to provider/user text.

## 4. `app/gateway-url.js` — custom API base-URL policy

**Declarations:** `isLoopback`, `isPrivateHost`, `normalizeBaseUrl` and `chatCompletionsPath`.

- Normalization rejects missing or malformed URLs, non-HTTP(S) schemes, whitespace, backslashes, credentials, queries and fragments.
- HTTPS is required for remote endpoints. HTTP is permitted only for loopback, RFC1918 private IPv4, IPv6 ULA/link-local and `.local` hostnames.
- A pasted `/chat/completions` suffix is removed so callers can use one canonical base URL. Azure OpenAI has its own path mapping.
- The same normalized root is used for settings preview, credential association and actual requests.

**Findings**
1. **Low/medium — DNS and local-network semantics are not fully established by string validation.** A `.local` hostname is intended for the local network, but the module cannot itself prove how the system resolver routes it. Continue to reject redirects and keep the local endpoint/authentication policy at the request boundary.
2. **Caller responsibility:** this helper validates the supplied URL but does not itself perform a DNS pinning/rebinding defense. It also relies on the modern `URL.parse` runtime API included by the project's supported Node line.

**Tests inspected:** `test/custom-gateway.test.js` covers remote HTTPS, loopback HTTP, invalid credentials/query/fragment, local/private destination matching, credential binding and redirect refusal using a local HTTP server.

## Verification

- All four original ZIP source bodies match their SHA-256 manifest rows and upstream Git blob bodies.
- `node --check` passed for all four modules.
- Focused tests passed **24/24**: 17 diagnostics/custom-gateway tests plus 7 selected downloader/connector cases from `test/setup.test.js`.
- Node.js 22.16.0; HTTP/provider/download requests in tests were mocked or run against a local test server. No public provider or download endpoint was contacted.
- No full application build, desktop launch or end-to-end test was run.

## Batch conclusion

Four exact source files were imported. The principal actionable finding is the size-only cache trust in `download.js`: the expected digest must also be checked for an already-existing final file. No runtime logic was modified in this audit batch; the code import has only the static audit header.
