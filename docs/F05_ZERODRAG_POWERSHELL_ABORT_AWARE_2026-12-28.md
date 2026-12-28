# F-05 — ZeroDrag PowerShell execution bypasses abort-aware polling

**Date:** 2026-12-28  
**Finding:** F-05 / P2  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Review branch:** [`patches/zerodrag-f05-powershell-abort-aware`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f05-powershell-abort-aware)

## Finding

The Windows input injector has an abort-aware helper `interruptible()`. It calls `ensure_safe()` before and after the work and polls it every 30 ms while the future is pending. `ensure_safe()` checks both the shared emergency-abort flag and physical user-takeover state.

The `RunPowershellSafe` branch does not use this helper. It awaits `tokio::time::timeout(Duration::from_secs(5), command.output())` directly. Therefore a running PowerShell action does not observe a double-Esc abort, Stop request or physical user takeover until the command exits or the five-second timeout finishes. Other injector operations use `interruptible()` for work that must respond to these controls.

## Positive controls — not an approval bypass

The source review also confirmed that:

- `SafetyGate::evaluate_with_permission` unconditionally returns `RequireConfirm` for `RunPowershellSafe`, including Turbo mode.
- The app stores the exact pending command line in `PendingAction { id, line, target }`.
- `approve_pending_action` validates the action ID and waits for the armed physical F8 approval sequence, with a ten-second deadline and abort-generation checks.

The finding is therefore about cancellation after an explicitly approved PowerShell action starts. It is not evidence that PowerShell is launched without user approval.

## Proposed immediate remediation

The patch wraps the existing five-second `command.output()` future in `self.interruptible(...)`. This reuses the injector's 30 ms Stop / double-Esc / takeover polling. It retains `command.kill_on_drop(true)`; when abort causes the in-flight output future and its child handle to be dropped, Tokio's configured kill-on-drop behavior terminates the direct PowerShell child. A new Rust regression test exercises Stop while a long-running future is inside `interruptible()`.

## Residual process-tree limitation

Tokio documents `kill_on_drop` in terms of killing the associated child process when its `Child` handle is dropped. It does not guarantee termination of processes that the script may have launched separately. Windows Job Objects are specifically designed to manage groups of processes and can terminate all processes in a job when the last job handle closes with `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE`.

A follow-up hardening pass should run PowerShell inside a kill-on-close Job Object, ideally using `CREATE_SUSPENDED` plus `PROC_THREAD_ATTRIBUTE_JOB_LIST` before resuming the initial thread. This is distinct from the immediate abort-aware patch staged here. The patch does **not** claim that descendant processes are cleaned up.

## Current upstream evidence

| File | Upstream blob |
|---|---|
| `crates/zerodrag-win/src/input.rs` | `8e2e2ed3a7a39b0b0560df0cb16fbd733474b538` |
| `crates/zerodrag-win/src/hooks.rs` | `937499c7c3aa557e218e6d6a8c9593201ff444c4` |
| `crates/zerodrag-core/src/safety.rs` | `f379069282ede6b2f9d712833326c10d620e7954` |
| `crates/zerodrag-app/src/main.rs` | `0648cbe274cdd1213f811fccb7dcbbc58b429fba` |

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/F05-powershell-abort-aware.patch)
- [Patch README and residual-risk notes](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/README.md)
- [Seven-case Node regression / patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/f05-powershell-abort.test.mjs)

## Validation completed

- Both unified-diff hunks have consistent counts: `input.rs` line range 895, 23 old lines → 29 new lines; test range 1425, 18 old lines → 34 new lines.
- Both old-side hunk contexts match the freshly fetched upstream `input.rs` at their exact source offsets.
- The committed Node harness declares seven tests. It was **not** executed using `node --test` in this session.
- Three in-session semantic cancellation scenarios passed: Stop observed within the first polling interval, takeover observed while work is pending, and the independent five-second timeout remains as a separate ceiling.
- Rust compilation, `cargo fmt`, Cargo tests, full checkout `git apply --check` and native Windows tests remain **NOT RUN**.

The connected GitHub account has read-only permission on upstream ZeroDrag. The diff and report are staged in Personal-SkyDive only; no upstream files or releases were modified.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Apply to a writable upstream fork and verify the Rust test on Windows. Track process-tree cleanup separately before describing abort as terminating all PowerShell-descended work.

## References

- [Tokio `Command::kill_on_drop`](https://docs.rs/tokio/latest/tokio/process/struct.Command.html)
- [Tokio process cancellation behavior](https://docs.rs/tokio/latest/tokio/process/)
- [Microsoft — Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects)
