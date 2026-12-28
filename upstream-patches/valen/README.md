# F-08 — Require strong tokens for every local bridge transport

## Source-backed finding

The current upstream defines TOKEN_PATTERN = /^[\\x21-\\x7e]{32,256}$/ and uses it when validating discovery-file records. However, the shared runtime bridge entrypoint createBridgeHttpServer() only checks that the token is a non-empty string before hashing it for Bearer authentication.

That shared function is used both by the HTTP loopback bridge and by startPrivateBridge() for the newer private IPC transport. Consequently, the same runtime accepts a one-character or otherwise weak environment-supplied token even though the discovery path rejects tokens shorter than 32 printable ASCII characters. The docs recommend openssl rand -hex 32 (64 hex characters), but the server doesn't enforce the advertised minimum.

On a multi-user host, another local account/process may be able to connect to a loopback TCP endpoint, depending on OS/network isolation. A low-entropy token can be brute-forced or guessed; loopback binding alone is not a shared-host authentication boundary. For private IPC, ACL/peer-identity and session checks are additional protections, but a low-entropy bearer secret is still an avoidable weak credential.

## Proposed remediation

The patch uses the existing TOKEN_PATTERN at the shared createBridgeHttpServer() boundary. This makes HTTP and private IPC enforce the same 32–256 printable ASCII token contract, regardless of whether the token came from environment variables or generated discovery.

Tests added:
- Reject missing, short, 31-character, over-256-character, embedded-space and embedded-control-character tokens before opening a listener.
- Reject a short SKYDIVE_MCP_TOKEN when the HTTP controller starts from environment variables.
- Accept the documented lower and upper token boundaries (32 and 256 printable ASCII characters).
- Directly call startPrivateBridge() with a weak token and verify that the shared core rejects it before a private socket starts.

The private IPC path calls the same createBridgeHttpServer() core, so the single validation guard also protects startPrivateBridge(). Both discovery and runtime validators intentionally apply TOKEN_PATTERN to token.trim(); leading/trailing whitespace is normalized consistently, while embedded whitespace is rejected.

## Current upstream evidence

| File | Upstream blob |
|---|---|
| desktop/bridge.mjs | 818127373f396dfa70a16a4d2e5ba3b4b8fba51b |
| tests/bridge.test.mjs | 62bc7e7fc73336c514339d0d1069ed5ee0d69e96 |
| tests/ipc.test.mjs | 6bd2822f61626596e2240a867e74343bd80e8f59 |
| desktop/private-bridge.mjs | 844493b85dd5a7f362a2b22e8b98cb8c33c1d29d |

- Existing discovery-record validation: TOKEN_PATTERN at bridge module scope.
- Shared runtime entrypoint: createBridgeHttpServer(), currently validates token only as non-empty.
- The current private IPC implementation calls createBridgeHttpServer() after transport-specific endpoint/peer validation.
- docs/mcp.md recommends a 32-byte random environment token via openssl rand -hex 32.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/F08-strong-env-bridge-token.patch)
- [Patch notes](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/README.md)
- [Node patch-contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/f08-strong-env-bridge-token.test.mjs)

## Validation boundary

The three patch hunks across desktop/bridge.mjs, tests/bridge.test.mjs and tests/ipc.test.mjs are checked against freshly fetched upstream blobs, including the live TOKEN_PATTERN declaration and the shared private-bridge call path. All three old-side contexts and hunk counts match. The five-case companion Node harness checks the patch contract, token normalization, private-IPC coverage and diff counts. The actual upstream Node test suite, npm test, lint/format checks, and multi-user OS integration tests remain NOT RUN here. Upstream GitHub access is read-only; no upstream source was modified.

**Status: CONFIRMED CONFIGURATION-HARDENING GAP; PATCH PROPOSED.** Apply to a writable fork and run node --test tests/bridge.test.mjs on supported Linux, macOS and Windows CI.

## F-08 live upstream review — strong bridge token enforcement

Current Valen Team upstream main identifies package version 0.6.7 (the Personal-SkyDive imported archive is 0.6.5). The shared bridge HTTP core rejects only an empty token, while the existing discovery TOKEN_PATTERN requires 32–256 printable ASCII characters. The private bridge also delegates to this same core. The proposal applies TOKEN_PATTERN at that shared point.

Patch evidence: bridge.mjs 9→11, tests/bridge.test.mjs 9→48, and tests/ipc.test.mjs 3→19; all three old-side contexts match the current live upstream. Eight token-pattern examples were checked in-session. The five-case patch-contract harness is committed but not run with node --test; the upstream bridge/ipc suites, npm and OS tests remain NOT RUN. The finding is P3 configuration hardening for explicitly supplied environment credentials; generated discovery tokens are already random and correctly sized.


## F-08 private-IPC regression coverage addition

The review patch now adds a dedicated case in tests/ipc.test.mjs in addition to the HTTP/controller case in tests/bridge.test.mjs. It calls startPrivateBridge() with a weak token and asserts that the shared createBridgeHttpServer() token guard rejects before the private socket starts. This tests the private-transport call path directly rather than relying only on static evidence that it delegates to the same core.

The token policy intentionally mirrors the existing discovery validator: both apply TOKEN_PATTERN to token.trim(). Thus leading/trailing whitespace is normalized consistently by both routes, while embedded whitespace/control characters are rejected. This is an explicit normalization rule, not a mismatch between discovery and runtime validation.

The patch now contains three file sections and three hunks. Full upstream Node tests and cross-platform private-IPC tests remain NOT RUN.
