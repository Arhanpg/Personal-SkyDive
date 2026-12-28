# F-06 — ZeroDrag MCP tool calls do not cancel in-flight work after Stop

**Date:** 2026-12-28  
**Finding:** F-06 / P2  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Review branch:** [`patches/zerodrag-f06-mcp-inflight-abort`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f06-mcp-inflight-abort)

## Finding

The MCP server shares a `SafetyHookState` with its global Stop/double-Esc hooks. The MCP startup path does not set `agent_driving`, so its separate physical-user-takeover detector is not armed. `handle_mcp_line` captures `abort_gen()` before executing a tool and checks the flag/generation after `execute_tool` finishes. However, it awaits `execute_tool` directly and does not select against the abort state while that future is pending.

That means a pending MCP operation can remain active until it completes or hits its own timeout, after the shared safety state has already changed. The Workspace HTTP client uses a 15-second timeout. This is most relevant to `gmail_create_draft` and `sheets_update_range`, but the same handler is used for all MCP tool calls.

## Positive controls and scope

The review confirmed that:
- Guide and Dry-Run modes are limited to the read-only tool whitelist.
- Workspace writes are permitted only in Drive/Background with `PermissionMode::Turbo`; otherwise MCP refuses because a stdio client cannot complete the interactive approval flow.
- Desktop fast-path actions are checked with `SafetyGate`, excluded-app policy and abort checks before each action; the injector itself also uses its abort-aware polling.
- UIA snapshots re-check the foreground window and filter password elements.
- Gmail tool semantics are draft-only; the tool does not automatically send mail.

This is not an MCP authorization bypass. It is a post-authorization cancellation gap for a tool that has already been allowed by the selected execution mode and permission setting.

## Proposed remediation

The patch adds `await_with_abort`, which pins the pending tool future and uses `tokio::select!` to poll it against the shared `is_aborted()` and monotonic `abort_gen()` every 30 ms. When Stop or double-Esc changes the abort flag/generation, the helper returns early and drops the pending work future. `handle_mcp_line` maps this cancellation to the existing MCP "Aborted" result. Its original post-completion generation check remains as a final race check.

Two Rust tests are included in the proposal:
1. A Drop guard proves that a long-running pending future is dropped after Stop changes the safety state.
2. A normal-completion test proves the helper returns a completed tool result when no abort occurs.

## Remote-write caveat

Dropping an in-flight reqwest future is best-effort client-side cancellation. It does **not** roll back a Gmail or Sheets operation that the remote API has already accepted. A request may have reached the service and committed before the client observes Stop or before the response arrives. The caller returns "Aborted" to mark local workflow cancellation, but the remote outcome may be uncertain in that race. The patch must not be described as transactional rollback.

For a deterministic integration test, run a local HTTP test server that delays its response, start an MCP write request, trigger Stop while the response is pending, and verify that the local request future is dropped promptly. Add a separate server-side marker case to demonstrate and document the accepted-before-cancel boundary.

## Current upstream evidence

| File | Upstream blob |
|---|---|
| `crates/zerodrag-app/src/mcp.rs` | `723ed0fc15540095485b5822dbf015c7b00c43e3` |
| `crates/zerodrag-app/src/workspace.rs` | `caacab8a954f63ec54432601d4aa654d04950770` |
| `crates/zerodrag-core/src/safety.rs` | `f379069282ede6b2f9d712833326c10d620e7954` |
| `crates/zerodrag-app/src/main.rs` | `0648cbe274cdd1213f811fccb7dcbbc58b429fba` |

Workspace `HTTP_TIMEOUT` is 15 seconds. The MCP handler checks abort before and after execution, but the original pre-patch body awaited `execute_tool` directly.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/F06-mcp-inflight-abort.patch)
- [Patch README and remote-write caveat](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/README.md)
- [Eight-case Node cancellation / patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/f06-mcp-abort.test.mjs)

## Validation completed

- All three unified-diff hunk counts are consistent: `mcp.rs` old/new ranges `10 → 38`, `8 → 16`, and `5 → 48`.
- All three old-side hunk contexts match the freshly fetched upstream `mcp.rs` at their exact line offsets.
- Three in-session semantic scenarios passed: Stop aborts pending work within one poll interval, ordinary completion is preserved, and Stop wins a same-tick completion race in the model.
- The committed Node harness declares eight tests but has **not** been executed with `node --test`.
- Rust compilation, `cargo fmt`, `cargo test -p zerodrag-app`, complete-project `git apply --check`, and live MCP / Google API tests remain **NOT RUN** because the integration cannot write to upstream and no Rust toolchain is available here.

The upstream GitHub repository is read-only for this integration. No upstream source, tag or release was modified.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Apply in a writable fork, run the Rust test suite, and verify delayed-request cancellation using a local HTTP server. Retain the remote accepted-before-cancel caveat in user-facing results.
