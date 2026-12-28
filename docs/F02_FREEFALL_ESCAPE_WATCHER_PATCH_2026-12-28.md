# F-02 — Freefall Escape watcher startup patch

**Prepared:** 2026-12-28  
**Upstream target:** voyager67/freefall-windows (main)  
**Review branch:** [patches/freefall-f02-escape-watcher-failure](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/freefall-f02-escape-watcher-failure)  
**Status:** PATCH PROPOSED — upstream remains unchanged

## Confirmed source defect

The live upstream source still contains the following failure path:

- In `clients/windows-app/src-tauri/src/session_worker.rs`, Windows startup calls `std::thread::Builder::spawn()` for the dedicated `freefall-esc-watcher` and discards its `Result`.
- Startup then launches the ordinary session worker and returns a `SessionHandle`.
- In `clients/windows-app/src-tauri/src/lib.rs`, the Tauri setup closure registers the resulting runtime immediately.

The dedicated Escape watcher polls `freefall_windows::win::monitor::physical_escape_down()`. The repository has a separate low-level keyboard/mouse input-monitor thread with its own hook setup/readiness handling. F-02 concerns the additional Escape polling thread, not the separate hook thread.

## Pinned current upstream source

| File | Current blob SHA |
|---|---|
| `clients/windows-app/src-tauri/src/session_worker.rs` | `3012719223faa7419fb4b353f5882b8d5fc6d156` |
| `clients/windows-app/src-tauri/src/lib.rs` | `9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5` |
| `clients/windows/src/win/monitor.rs` (read-only behavior reference) | `774b4f2ddd70b75da8a491ccb5b7f04811018db2` |

Both target source files were re-fetched from the upstream default branch during this batch and still match the pins above.

## Patch artifact

[Open F-02 unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/freefall-f02-escape-watcher-failure/upstream-patches/freefall/F02-escape-watcher-failure.patch)

[Open patch handoff and application guide](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/freefall-f02-escape-watcher-failure/upstream-patches/freefall/README.md)

[Open startup contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/freefall-f02-escape-watcher-failure/upstream-patches/freefall/f02-startup-contract.test.mjs)

The proposed patch:

1. Changes `spawn_worker` to return `std::io::Result<SessionHandle>`.
2. Starts the dedicated Escape watcher before the session worker.
3. Requires a readiness handshake after the first hardware-state sample, with a five-second bound.
4. Propagates thread-creation, early-exit and readiness-timeout errors.
5. Stops and joins the watcher on timeout or rollback.
6. Stores the watcher owner inside `SessionHandle`, so dropping the handle stops and joins it.
7. Replaces the ordinary session thread's `expect()` with propagated startup failure.
8. Propagates the startup error at the Tauri setup call site before AppRuntime registration.

Four cross-platform Rust unit tests are included in the proposed upstream diff: watcher spawn failure, readiness gating, cleanup after session-thread spawn failure, and readiness-timeout cleanup.

## Validation completed

- **Five Node.js semantic tests passed** locally: watcher spawn failure prevents session startup; session startup waits for readiness; session startup failure stops/joins the watcher; readiness timeout stops/joins; successful ownership disposes the watcher.
- **Patch structure checked:** both unified-diff hunk line counts are consistent (57 old / 288 new lines for the session-worker hunk; 8 / 8 lines for the setup hunk).
- **Old-side source context checked:** both patch hunks match as exact contiguous sequences in the current fetched upstream files (session-worker context at line 40, setup context at line 370).
- The companion Node harness includes two further tests which inspect the adjacent patch artifact and verify its hunk counts when run in the review-branch checkout.

## Not yet validated

The patch has not been applied in a complete local upstream clone. A full `git apply --check`, `cargo fmt`, `cargo test`, Windows-target compilation, and native Windows integration/failure-injection test have not been run. The Rust toolchain is unavailable in the current execution environment. The Node harness is a semantic model, not a Rust compiler or project test suite.

The connected GitHub account has read-only permission on `voyager67/freefall-windows`; no upstream branch or upstream source file was changed.

**Finding state remains PATCH PROPOSED.** Do not mark F-02 PATCHED or FIX VERIFIED until a writable upstream fork applies the patch and the Rust tests/build pass, including native Windows validation.
