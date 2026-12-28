# F-04 — ZeroDrag atomic Job Object launch patch proposal

**Date:** 2026-12-28  
**Finding:** F-04 / P3  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Review branch:** [`patches/zerodrag-f04-atomic-job-list-launch`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-atomic-job-list-launch)

## Why this supersedes the incremental proposal

The earlier F-04 proposal made Job Object setup and `AssignProcessToJobObject` failures fatal, but it still used `std::process::Command::spawn()`, which starts the child before explicit assignment. That leaves a window in which the worker's initial code could execute outside the Job Object. This new proposal replaces that sequence.

## Current upstream evidence

The source files were freshly fetched from upstream `main` before creating the patch:

| File | Upstream blob |
|---|---|
| `crates/zerodrag-win/src/uia.rs` | `8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3` |
| `crates/zerodrag-win/Cargo.toml` | `28ad9237bf7361daae0ecac9fe08818f9203fe27` |

The manifest already enables `Win32_System_JobObjects` and `Win32_System_Threading`. The patch adds the `Win32_Security` and `Win32_System_Pipes` features needed for inheritable stdio pipes.

## Strict launch sequence in the proposal

1. Create and configure a kill-on-close Job Object; all failures abort before process creation.
2. Create stdin/stdout pipes and a NUL stderr handle. Clear inheritance on the parent-side pipe handles.
3. Build `STARTUPINFOEXW` with a `PROC_THREAD_ATTRIBUTE_HANDLE_LIST` containing only the child's stdin-read, stdout-write and stderr handles.
4. Add `PROC_THREAD_ATTRIBUTE_JOB_LIST` containing the newly created Job Object.
5. Call `CreateProcessW` with `CREATE_SUSPENDED` and `EXTENDED_STARTUPINFO_PRESENT`. The explicit executable path is passed separately, and the mutable command-line buffer is correctly writable.
6. Verify the created process is a member of the expected Job Object with `IsProcessInJob`.
7. Start the stdout-reader thread while the primary thread is still suspended.
8. Call `ResumeThread` only after membership verification and reader startup succeed.

The important improvement is the use of `PROC_THREAD_ATTRIBUTE_JOB_LIST`: Microsoft documents it as the process-creation attribute for assigning the child to a specified Job Object, supported on Windows 10 and newer. The Windows API guidance explains that the Job Object association is established before the initial thread is allowed to run. The project lists Windows 11 as its Windows target, which is within the documented support floor.

## Handle inheritance boundary

The explicit handle list restricts which inheritable handles are copied into this worker. The three handles in the list are created/set as inheritable, and the parent-side pipe endpoints have their inherit flag cleared. This avoids inheriting every inheritable handle into the worker.

There is still a process-wide concurrency consideration: during the short setup-to-`CreateProcessW` interval, the three child-side stdio handles are marked inheritable. Another thread that concurrently launches a process *without its own explicit handle list* could inherit those handles. Microsoft has documented this general handle-inheritance race. The application should audit all concurrent process launchers and ensure they also use explicit handle lists or a shared process-launch synchronization policy. The current proposal narrows the scope for this worker, but does not claim to solve every process launcher in the application.

## Staged files

- [Atomic Job List patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-atomic-job-list-launch/upstream-patches/zerodrag/F04-atomic-job-list-launch.patch)
- [Patch README and Windows test plan](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-atomic-job-list-launch/upstream-patches/zerodrag/README.md)
- [Eight-case launch-contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-atomic-job-list-launch/upstream-patches/zerodrag/f04-atomic-job-list-launch.test.mjs)

## Validation completed

- Eight semantic launch-contract scenarios passed in the in-session JavaScript validation: setup failures before process creation, CreateProcessW failure, membership failure, reader startup failure, ResumeThread failure, success-path ordering, and explicit handle-list scope.
- Both unified-diff hunk counts are consistent: `Cargo.toml` 47 → 49 lines and `uia.rs` 113 → 440 lines.
- Both old-side hunks match the exact current upstream files at their expected source offsets.
- The patch changes only the UIA worker block and the Windows feature list.

The committed Node test file is a reproducible companion harness, but it was **not** run through `node --test` in this execution. The semantic validation above was executed separately. No full-checkout `git apply --check` was run.

## Not yet validated

Rust formatting, Rust compilation, Windows-target compilation, Cargo tests, a native Windows 11 run, first-instruction instrumentation, Job Object descendant termination, handle-list tracing and concurrent process-launch testing remain **NOT RUN**. A Windows runner and the Rust toolchain are required.

The GitHub integration has read-only permission on `GeekLuffy/ZeroDrag`; the upstream source and releases remain unchanged. This proposal is staged only in Personal-SkyDive.

**Status: CONFIRMED OPEN; STRICT PATCH PROPOSED.** Do not mark F-04 PATCHED or FIX VERIFIED until a writable fork applies the patch and native Windows validation passes, including the cross-launcher handle-inheritance check.

## Microsoft API references

- [UpdateProcThreadAttribute — `PROC_THREAD_ATTRIBUTE_JOB_LIST` and `PROC_THREAD_ATTRIBUTE_HANDLE_LIST`](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute)
- [CreateProcessW — extended startup information, handle inheritance and mutable command line](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw)
- [Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects)
- [Handle inheritance](https://learn.microsoft.com/en-us/windows/win32/procthread/inheritance)
- [Additional notes on concurrent process handle inheritance](https://devblogs.microsoft.com/oldnewthing/20260511-00/?p=112313)
