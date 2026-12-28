# F-06 — MCP tools should drop in-flight work after Stop

## Source-backed finding

ZeroDrag's MCP server creates shared `SafetyHookState` and installs its global safety hooks. Tool execution checks abort state before work, and `handle_mcp_line` records `abort_gen` before calling `execute_tool`, then checks it after the call completes. The gap is that it awaits `execute_tool` directly: a Stop/double-Esc during a pending async operation does not cancel that future. The MCP request can remain active until the underlying operation completes or its own timeout fires; only then is the response rewritten to "Aborted".

This matters most for network tools such as Gmail draft creation and Sheets range updates. The HTTP client has a 15-second timeout. Workspace write tools are already restricted to Drive/Background plus `PermissionMode::Turbo`, because an MCP stdio client cannot complete the interactive confirmation flow. Guide/Dry-Run are read-only. This is therefore not an authorization bypass; it is a cancellation responsiveness gap after a write has been allowed by the configured policy.

## Proposed remediation

The patch introduces `await_with_abort`, which pins the in-flight tool future and polls shared abort state / generation every 30 ms. When Stop, double-Esc or physical takeover changes the state, it returns early and drops the pending future. For pending reqwest calls, this drops the client-side request future instead of awaiting the remainder of the 15-second HTTP timeout. The existing post-call abort-generation check remains as a final race check.

The new Rust tests verify both that a pending future is dropped after a Stop request and that normal completion still returns its result.

## Non-transactional remote-write caveat

Dropping a client-side HTTP future is best-effort cancellation. It does **not** roll back an operation that Gmail or Sheets has already accepted. A Stop can prevent the caller from waiting on a still-pending request, but it cannot guarantee that a remote service has not committed a request already delivered to it. The tool must not report this as transactional cancellation. The MCP response is "Aborted" to indicate local workflow cancellation; the remote write outcome can be uncertain if the request was already sent.

## Upstream baseline

- `crates/zerodrag-app/src/mcp.rs` blob: `723ed0fc15540095485b5822dbf015c7b00c43e3`
- `handle_mcp_line`: captures abort generation, awaits `execute_tool` directly, then checks abort after completion.
- `crates/zerodrag-app/src/workspace.rs` blob: `caacab8a954f63ec54432601d4aa654d04950770`
- Workspace HTTP client timeout: 15 seconds.
- Workspace writes are `gmail_create_draft` (draft-only) and `sheets_update_range` with `valueInputOption=RAW`.

## Staged files

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/F06-mcp-inflight-abort.patch)
- [Patch notes and remote-write caveat](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/README.md)
- [Node cancellation / patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/f06-mcp-abort.test.mjs)

## Validation boundary

Old-side patch contexts and hunk counts are checked against the current upstream file. The companion Node harness models cancellation and verifies the changed call path and diff integrity. The Rust tests are included in the diff but have not run. `cargo fmt`, `cargo test -p zerodrag-app`, full-checkout `git apply --check`, and live MCP/Google API integration tests remain NOT RUN because the upstream repository is read-only and this environment has no Rust toolchain. No upstream file was changed.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Apply in a writable fork and test cancellation with a deterministic local HTTP server; verify the remote-write uncertainty is surfaced correctly.


## F-06 validation and remote-write boundary

The proposed handler wrapper checks abort flag and generation every 30 ms and drops the pending tool future when Stop is observed. Three diff hunks match the live upstream source at exact offsets and have valid counts (10→38, 8→16, 5→48). Three in-session semantic scenarios passed. The committed Node harness declares eight tests but has not been run through `node --test`; Rust/Cargo and local HTTP integration remain NOT RUN.

Dropping a reqwest future is best-effort client cancellation only. It cannot roll back a Gmail/Sheets operation that the remote API has already accepted, so the remote outcome may be uncertain when Stop races with commit.


## F-06 ZeroDrag MCP in-flight cancellation (2026-12-28)

The MCP handler captured an abort generation but directly awaited `execute_tool`, meaning Stop/double-Esc was only reflected in the reply after an in-flight async tool finished. A patch now stages an `await_with_abort` wrapper that polls the abort flag/generation every 30 ms and drops pending tool futures.

- [F-06 report](docs/F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md)
- [Review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f06-mcp-inflight-abort)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/F06-mcp-inflight-abort.patch)
- [Eight-case Node harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/f06-mcp-abort.test.mjs)

The three patch hunks match current upstream source exactly and have consistent line counts (10→38, 8→16, 5→48); three in-session semantic scenarios passed. The committed Node harness declares eight tests but was not run with `node --test`; Rust tests and full application validation remain NOT RUN. Scope is Stop/double-Esc only, not physical user takeover. Dropping a client request cannot roll back a Google write already accepted by the service, so remote outcome may be uncertain. Upstream is unchanged; status remains **CONFIRMED OPEN; PATCH PROPOSED**.
