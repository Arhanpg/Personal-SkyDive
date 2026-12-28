# Batch 1 — live-source revalidation and deterministic contract checks

Date: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Scope: F-01 Opendive startup race, F-02 Freefall Escape-watcher startup, and strict F-04 ZeroDrag process containment.

## Executive result

The three staged proposals were rechecked against the current default-branch source files fetched from their upstream repositories. All 11 unified-diff hunks have internally consistent old/new line counts, and every old-side hunk context matched the corresponding live source file. The branch-pinned source blob IDs also match the current fetched blobs.

This validates patch/source compatibility at this checkpoint. It does not prove that the patches compile, apply cleanly in a full checkout, or pass the upstream project suites.

## Live upstream source pins

| Finding | Upstream file | Current blob SHA |
|---|---|---|
| F-01 | BOT-HARI-01/opendive: src/electron/main.ts | 3053984346e5ec42b30b51ae51b44a475fe35fdf |
| F-01 | BOT-HARI-01/opendive: src/core/stopRequest.ts | 6e6b44de89a64938241097dd42938ca56744b2c6 |
| F-01 | BOT-HARI-01/opendive: test/stopRequest.test.ts | 13cf6b42d1532aba13e3af59a55158c57e9f1a24 |
| F-02 | voyager67/freefall-windows: clients/windows-app/src-tauri/src/session_worker.rs | 3012719223faa7419fb4b353f5882b8d5fc6d156 |
| F-02 | voyager67/freefall-windows: clients/windows-app/src-tauri/src/lib.rs | 9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5 |
| F-04 | GeekLuffy/ZeroDrag: crates/zerodrag-win/Cargo.toml | 28ad9237bf7361daae0ecac9fe08818f9203fe27 |
| F-04 | GeekLuffy/ZeroDrag: crates/zerodrag-win/src/uia.rs | 8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3 |
| F-04 | GeekLuffy/ZeroDrag: crates/zerodrag-app/src/main.rs (entry-point cross-check) | 0648cbe274cdd1213f811fccb7dcbbc58b429fba |

## Patch context validation

| Finding | Hunk count | Exact old-side contexts | Result |
|---|---:|---:|---|
| F-01 | 7 | 7/7 | PASS |
| F-02 | 2 | 2/2 | PASS |
| F-04 | 2 | 2/2 | PASS |
| **Total** | **11** | **11/11** | **PASS** |

F-02's entry point still routes --uia-worker to run_uia_worker_stdio(). F-01's Windows startup patch still inserts watcher initialization before PID publication and retains its disposer for before-quit cleanup.

## Deterministic local tests

The following tests were executed locally with Node.js v22.16.0 and Python 3:

- Combined F-01/F-02/F-04 contract-model suite: 16 passed, 0 failed.
  - F-01: race reproduction, immediate request delivery, and disposer cleanup.
  - F-02: spawn failure, readiness gate, rollback, timeout cleanup, and disposal.
  - F-04: launch ordering, fail-closed setup errors, CreateProcess failure, membership failure, reader startup failure, ResumeThread failure, inherited-handle set and ordering.
- Patch-context validator unit tests: 5 passed, 0 failed.
- Python bytecode compilation of the validator and tests: passed.

The Node suite is an independent deterministic model of the contracts. It does not execute the committed upstream patch against Opendive, Freefall or ZeroDrag, and it does not replace their actual TypeScript/Rust tests. The Python tests validate the new read-only diff/context checker, not the Windows applications.

## F-04 Windows API review

The strict launch sequence uses CREATE_SUSPENDED and PROC_THREAD_ATTRIBUTE_JOB_LIST, checks the resulting membership with IsProcessInJob, starts the stdout reader, and only then calls ResumeThread. The command line is held in a writable UTF-16 buffer. The explicit handle list contains the intended child stdin-read, stdout-write and stderr handles; parent-side pipe endpoints have inheritance cleared.

Microsoft's API documentation confirms:
- PROC_THREAD_ATTRIBUTE_JOB_LIST assigns the process to the supplied Job Object list during process creation and is supported on Windows 10 and newer.
- PROC_THREAD_ATTRIBUTE_HANDLE_LIST requires the listed handles to be inheritable and CreateProcess to be called with bInheritHandles=TRUE.
- CreateProcessW may modify the command-line buffer, so lpCommandLine must be writable.

References:
- https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute
- https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw
- https://learn.microsoft.com/en-us/windows/desktop/procthread/inheritance

### Remaining F-04 concurrency caveat

A GitHub code-search pass found no additional direct CreateProcessW, CreateProcessA, CreateProcessAsUserW or bInheritHandles source matches. It did find std::process::Command and tokio::process::Command launch sites in configuration, PowerShell, Explorer and MCP paths. This search is not a complete checkout scan and does not close the inheritable-handle concurrency risk documented in the patch handoff. A complete local scan of all Windows launchers and a native multi-threaded handle-inheritance test are still required.

## Validation not performed

- F-01: full upstream TypeScript build and stopRequest test suite.
- F-02: cargo fmt, Rust compilation, Cargo tests and Windows thread-creation/readiness failure injection.
- F-04: cargo fmt, Windows-target Rust compilation, Cargo tests, real Job Object/handle tracing, process-tree termination and native Windows failure injection.
- Full local upstream clones and git apply --check. The local container could not resolve github.com, and the connected GitHub access remains read-only for these third-party repositories.
- No upstream third-party repository was modified. No finding is marked PATCHED or FIX VERIFIED.

## Reusable validation tooling

Added:
- scripts/validate_patch_contexts.py — read-only unified-diff hunk-count and exact old-side context checker.
- scripts/tests/test_validate_patch_contexts.py — five unit tests covering matching/stale context, hunk-count errors, multiple hunks and new-file hunks.
- scripts/tests/batch1_contract_model.test.mjs — the 16 deterministic F-01/F-02/F-04 contract-model checks.

Example usage from a local upstream checkout:

    python scripts/validate_patch_contexts.py --patch path/to/change.patch --source-root path/to/upstream

The tool does not apply patches or modify source files. A successful context check is a preflight result only; follow it with git apply --check, compilation and project-specific tests in a writable checkout.
