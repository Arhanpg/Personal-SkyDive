# F-04 — ZeroDrag Windows UIA worker supervision patch proposal

**Date:** 2026-12-28  
**Finding:** F-04 / P3  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Personal-SkyDive review branch:** [`patches/zerodrag-f04-job-object-fail-closed`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-job-object-fail-closed)

## Finding and impact

The current Windows UIA worker path does not enforce all of the preconditions implied by its "supervised worker" contract:

- Job Object creation/configuration failures are converted to an absent/zero handle, after which the child still starts.
- The result of `AssignProcessToJobObject` is ignored.
- Failure to create the stdout-reader thread is ignored, so a worker can be returned without a reader.
- Errors while taking the child pipes occur after process launch and require explicit process and Job Object cleanup.

This weakens process lifecycle supervision and can leave the worker running without the expected containment or response-reader infrastructure. The finding is about reliability and containment; it does not establish arbitrary code execution or a demonstrated exploit.

## Current upstream evidence

The latest upstream `main` file was fetched again before preparing the diff:

| File | Blob |
|---|---|
| `crates/zerodrag-win/src/uia.rs` | `8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3` |
| `crates/zerodrag-win/Cargo.toml` | `28ad9237bf7361daae0ecac9fe08818f9203fe27` |

The exact target range is lines 717–829 (113 lines). The manifest already enables the Windows Job Object and Threading APIs, so the proposed patch does not add a crate dependency.

## Proposed changes

The review patch:

1. Wraps the Job Object handle in an RAII owner, ensuring it is closed if setup fails.
2. Changes Job Object creation and configuration to return errors; child startup stops if either operation fails.
3. Adds a child startup guard immediately after spawn. Any subsequent startup error kills and waits for the child.
4. Propagates `AssignProcessToJobObject` errors rather than silently continuing.
5. Treats stdin/stdout acquisition and stdout-reader thread creation as mandatory startup steps.
6. Transfers the child, Job Object and reader-thread handle into `SupervisedWorker` only after startup succeeds.
7. On teardown, kills/waits for the direct child and closes the Job Object. It joins the reader only if it has already finished; otherwise dropping the JoinHandle detaches rather than blocking teardown indefinitely on an inherited pipe held open by a descendant.

## Important residual race — not a complete containment guarantee

The patch intentionally retains the current `std::process::Command::spawn()` path. That API starts the child before `AssignProcessToJobObject` executes. The worker can therefore run briefly before it becomes a Job Object member.

The patch records this limitation in the code itself. A strict no-unsupervised-start guarantee requires a native Windows launch path that creates the worker suspended (for example, `CreateProcessW` with `CREATE_SUSPENDED`), assigns it to the Job Object, and only then resumes its primary thread with `ResumeThread`. That stronger launcher is not implemented by this proposal. A child that spawns descendants in the pre-assignment window could leave those descendants outside the Job Object; reader teardown therefore avoids an unconditional blocking join.

This patch is incremental fail-closed startup hardening, not a fix for the residual spawn-before-assignment race.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-job-object-fail-closed/upstream-patches/zerodrag/F04-job-object-fail-closed.patch)
- [Patch README and apply notes](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-job-object-fail-closed/upstream-patches/zerodrag/README.md)
- [Node failure-injection and patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-job-object-fail-closed/upstream-patches/zerodrag/f04-job-startup.test.mjs)

## Validation completed

- **8/8 Node tests passed** locally. They model Job Object creation/configuration failures, child creation failure, assignment failure, missing stdio pipes, reader-thread creation failure, success-path ordering, and patch/hunk consistency. These are semantic-model tests, not tests of the Windows Rust code.
- The patch has one file header and **six valid unified-diff hunks**.
- The exact 113-line target block was fetched again from the pinned upstream blob. A local synthetic file placed that exact block at its original line offset; `git apply --check` passed against the synthetic fixture, and applying the patch produced the proposed replacement block exactly.

## Not yet validated

The synthetic-file apply check does not equal a full project checkout apply check. A complete clone-based `git apply --check`, `cargo fmt`, Rust compilation, Windows-target compilation, Cargo tests, and native Windows failure-injection / abrupt-parent-termination tests remain **NOT RUN**. The environment does not have the Rust toolchain or a native Windows runner.

The GitHub integration has read-only permission on `GeekLuffy/ZeroDrag`. The proposal is staged in Personal-SkyDive only; no upstream source, tag or release artifact was modified.

**Status: CONFIRMED OPEN; PATCH PROPOSED (RESIDUAL SPAWN RACE).** Do not mark F-04 PATCHED or FIX VERIFIED until the residual launch gap is addressed and the Windows process-supervision tests pass.
