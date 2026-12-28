# Freefall F-02 patch handoff

**Target upstream:** voyager67/freefall-windows  
**Target branch:** main  
**Personal-SkyDive review branch:** patches/freefall-f02-escape-watcher-failure

## Source pins

- `clients/windows-app/src-tauri/src/session_worker.rs`: `3012719223faa7419fb4b353f5882b8d5fc6d156`
- `clients/windows-app/src-tauri/src/lib.rs`: `9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5`
- `clients/windows/src/win/monitor.rs`: `774b4f2ddd70b75da8a491ccb5b7f04811018db2` (read-only reference for `physical_escape_down()`)

## Defect

The current Windows-only `freefall-esc-watcher` calls `Builder::spawn()` and discards its `Result`. The session worker is then spawned and a `SessionHandle` is returned. A watcher-thread creation failure can therefore leave the app running without the dedicated Escape emergency watcher.

The separate low-level input-monitor thread has its own hook installation/readiness checks. F-02 specifically concerns the additional `physical_escape_down()` polling thread; it must not be conflated with that other monitor.

## Proposed patch behavior

1. `spawn_worker` returns `io::Result<SessionHandle>`; the Tauri setup closure propagates startup errors with `?`.
2. The dedicated Escape watcher is spawned first. It reports readiness only after its first hardware-state sample.
3. A five-second bounded readiness handshake prevents `SessionHandle` publication before the watcher is active.
4. Spawn failure, early thread exit, and readiness timeout are propagated. Timeout/early-exit paths request watcher shutdown and join it.
5. The watcher is owned by `SessionHandle` and is stopped/joined on drop.
6. If session-worker thread creation fails after the watcher is ready, the watcher owner is dropped and joined before the error returns.
7. The ordinary session worker's `expect()` is replaced with an `io::Result` error path.

## Tests added in the patch

Four cross-platform Rust unit tests exercise the injected thread-spawn seam: watcher spawn failure prevents session startup; session startup waits for readiness; session startup failure cleans up the watcher; and readiness timeout stops and joins the watcher. The physical key polling itself remains Windows-only and needs a Windows integration run.

## Patch application

From a fresh clone of the upstream repository:

```powershell
git switch -c fix/f02-escape-watcher-startup
git apply --check path\to\F02-escape-watcher-failure.patch
git apply path\to\F02-escape-watcher-failure.patch
cargo fmt --check --manifest-path clients\windows-app\src-tauri\Cargo.toml
cargo test --manifest-path clients\windows-app\src-tauri\Cargo.toml
cargo check --manifest-path clients\windows-app\src-tauri\Cargo.toml --target x86_64-pc-windows-msvc
```

Run the final two commands on Windows with the appropriate Rust target and Tauri/WebView2 build prerequisites. CI or another native Windows runner should execute the same tests.

## Acceptance criteria

- Startup returns an error if the Escape watcher cannot be spawned or does not become ready.
- The session worker is not started if watcher startup fails.
- `SessionHandle` is not returned until the watcher is ready and the session worker is successfully spawned.
- If session-worker startup fails, the watcher is stopped and joined.
- Dropping `SessionHandle` stops and joins the watcher.
- Existing Escape press behavior and the 25 ms polling interval are unchanged.
- The Windows build and all four Rust unit tests pass.

## Validation boundary

The proposal is based on the pinned live upstream source. It is not applied to `voyager67/freefall-windows`; the connected GitHub account has read-only permission there.

The patch has not been compiled or tested with Cargo in this environment because the Rust toolchain is unavailable. The companion Node.js harness validates the intended startup/readiness/cleanup contract and patch contents only; it does not substitute for the Rust unit tests, `cargo fmt`, `cargo test`, or a native Windows run.

F-02 remains **PATCH PROPOSED**, not PATCHED or FIX VERIFIED, until an upstream fork applies it and the required tests pass.


## Additional validation (2026-12-28)

- Re-fetched both live upstream target files; their blob SHAs still match the source pins above.
- Parsed the unified diff and verified both hunk line counts (57 old / 288 new lines in session_worker.rs; 8 / 8 lines in lib.rs).
- Matched every old-side line of both patch hunks as an exact contiguous sequence in the fetched upstream source. The session-worker hunk matched at source line 40; the Tauri setup hunk matched at source line 370.
- The companion Node harness is `f02-startup-contract.test.mjs`. Its five executable semantic tests cover spawn failure, readiness gating, rollback after session spawn failure, readiness timeout, and watcher disposal. Two additional tests inspect the adjacent patch file and validate its hunk counts; they run automatically when the patch and harness are placed side-by-side in a checkout.
- The local Node run passed all five semantic tests. The two patch-file tests are skipped in the isolated local harness folder because that folder contains only the harness, not the GitHub patch artifact; the patch checks were performed separately against the fetched branch file and upstream sources.

Still outstanding: a full local `git apply --check` in an upstream clone, Rust compilation, `cargo fmt`, `cargo test`, and native Windows validation.
