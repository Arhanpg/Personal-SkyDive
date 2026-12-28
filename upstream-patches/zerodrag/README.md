# F-05 — PowerShell execution must remain abort-aware

## Source-backed finding

The Windows injector already has an abort-aware helper, `interruptible()`, which re-checks emergency-abort and physical-takeover state every 30 ms and checks again when the work future completes. The shared `ensure_safe()` predicate reads both `SafetyHookState::is_aborted()` and `user_takeover`. Existing wait/readiness paths use this helper, and a regression test already proves Stop interrupts a pending automation wait.

The `RunPowershellSafe` action does not use that helper. It calls `tokio::time::timeout(Duration::from_secs(5), command.output())` directly after enabling `kill_on_drop(true)`. That gives it a five-second operation timeout, but a double-Esc abort, Stop request or user takeover is not polled by this action while PowerShell is running. Consequently the script can continue until it exits or the five-second timeout fires.

The action is still subject to important positive controls: the SafetyGate unconditionally requires confirmation for `RunPowershellSafe`, including in Turbo mode; the app pins the pending command text to an action ID and waits for a physical F8 approval. This finding is not a confirmation bypass and does not mean PowerShell is silently executed without approval.

## Proposed immediate fix

The patch wraps the five-second output future in the existing `self.interruptible(...)` helper. This makes double-Esc, Stop and physical takeover observable during execution, using the existing 30 ms polling policy. Dropping the in-flight Tokio output future works with the already-configured `kill_on_drop(true)` to terminate the direct PowerShell child.

A Rust regression test is added alongside the existing `stop_interrupts_pending_automation` test to ensure that a long-running future passed through `interruptible()` is stopped when `SafetyHookState` receives a Stop request.

## Residual process-tree limitation

Tokio documents `kill_on_drop` as killing the associated child process when its child handle is dropped; it is not a process-tree supervisor. A PowerShell script can start a separate child process (for example, via Start-Process) which is not automatically guaranteed to die with the PowerShell parent. Windows Job Objects are the OS facility for managing groups of processes and can terminate all processes assigned to the job when the last job handle closes with `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE`. Therefore this proposal restores prompt abort of the direct PowerShell host, but does not claim descendant-process cleanup. A follow-up process-tree supervisor should create PowerShell suspended in a kill-on-close Job Object before resuming it, using the same atomic Job List mechanism proposed for F-04.

## Upstream baseline

- `crates/zerodrag-win/src/input.rs` blob: `8e2e2ed3a7a39b0b0560df0cb16fbd733474b538`
- PowerShell execution block: lines 887–914
- Shared abort-aware helper: lines 210–265
- Existing Stop interruption test: `stop_interrupts_pending_automation` in the same file

## Staged files

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/F05-powershell-abort-aware.patch)
- [Patch notes and limitations](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/README.md)
- [Node semantic / patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/f05-powershell-abort.test.mjs)

## Validation boundary

The patch old-side hunk contexts must match the freshly fetched upstream file. The companion Node harness covers the cancellation contract, source structure and unified-diff line counts. Rust formatting, compilation, Cargo tests and native Windows tests remain NOT RUN because no Rust toolchain or Windows runner is available here. The upstream GitHub repository is read-only for this integration; no third-party source is modified.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** The immediate abort-awareness change is proposed; full process-tree termination remains a separate hardening requirement.


## F-05 review and validation boundary

The existing `interruptible()` wrapper checks abort and physical takeover every 30 ms. The PowerShell branch now uses that wrapper in the proposed patch while preserving the separate five-second timeout and `kill_on_drop(true)`. Both source-context hunks match upstream `input.rs` with correct counts (23 → 29 and 18 → 34).

Seven tests are declared in the committed Node harness, but the harness has not been run with `node --test`. Three semantic cancellation scenarios passed in the in-session validator. Rust/Cargo and native Windows validation remain NOT RUN. Descendant-process cleanup is not guaranteed by Tokio's direct-child kill-on-drop behaviour; a Job Object remains necessary for tree-wide cleanup.


## F-05 validation-scope correction (2026-12-28)

The added Rust test `stop_interrupts_long_running_process_future` exercises the generic `WinInputInjector::interruptible()` wrapper with a 15-second sleep. It does **not** launch a real PowerShell child process, observe `tokio::process::Command::output()` cancellation, or verify OS process termination. Therefore it demonstrates cancellation polling semantics but is not a process-lifecycle regression test.

Before F-05 can be marked tested, add a Windows-only integration test that launches a controlled, harmless child process through the same `RunPowershellSafe` path, injects Stop and physical takeover, and verifies the direct child exits promptly. A separate descendant-process case must verify the documented limitation: `kill_on_drop(true)` alone is not a process-tree guarantee. Do not claim descendant cleanup until PowerShell is placed in a kill-on-close Job Object and a native process-tree test passes.

F-05 remains **CONFIRMED OPEN; PATCH PROPOSED**. The companion Node harness and semantic model do not substitute for this Windows integration test.
