# Regression finding reproduction and remediation plan

**Repository:** `Arhanpg/Personal-SkyDive`  
**Date:** 2026-12-28  
**Scope:** Follow-up validation of F-01 through F-04 from regression batches 1–3.  
**Boundary:** This follow-up does not modify any of the ten upstream implementation repositories. The changes here are audit evidence and proposed remediation guidance only.

## Executive result

| Finding | Current upstream source | Reproduction / validation | Upstream test execution |
|---|---|---|---|
| F-01 Opendive stop-marker startup race | Confirmed in current `main` | **REPRODUCED** with a minimal Node harness implementing the exact watcher startup semantics | NOT RUN |
| F-02 Freefall Escape watcher spawn failure ignored | Confirmed in current `main` | Source-level failure path identified; Windows thread-spawn injection remains required | NOT RUN |
| F-03 ZeroDrag loopback hostname prefix false positives | Confirmed in current `main` | **REPRODUCED** with the current prefix predicate and parsed-host comparison | NOT RUN |
| F-04 ZeroDrag Job Object supervision can be skipped | Confirmed in current `main` | Source-level failure path identified; native Windows Job Object injection remains required | NOT RUN |

**No upstream issue is marked fixed.** The two minimal reproductions validate the control-flow defect in the source logic; they are not substitutes for running the upstream test suites or applications.

## F-01 — Opendive Windows stop-marker startup race (P2)

### Current source and test seam

- [`src/electron/main.ts`](https://github.com/BOT-HARI-01/opendive/blob/main/src/electron/main.ts#L6267-L6274), current blob `3053984346e5ec42b30b51ae51b44a475fe35fdf`: `writePidFile()` executes before `watchStopRequests(...)`.
- [`src/core/stopRequest.ts`](https://github.com/BOT-HARI-01/opendive/blob/main/src/core/stopRequest.ts#L19-L29), current blob `6e6b44de89a64938241097dd42938ca56744b2c6`: watcher startup unconditionally removes `stop.request`.
- [`test/stopRequest.test.ts`](https://github.com/BOT-HARI-01/opendive/blob/main/test/stopRequest.test.ts), current blob `13cf6b42d1532aba13e3af59a55158c57e9f1a24`: covers the ordinary watcher-then-request path, but not a stop request written after PID publication and before watcher initialization.

### Reproduction performed

A temporary Node harness used the same relevant operations and ordering as the current upstream code:

1. Create `stop.request` using the current process PID (equivalent to the CLI after it reads the published PID).
2. Start `watchStopRequests`.
3. Wait across multiple polling intervals and observe callback count and marker existence.

Observed result:

| Observation | Result |
|---|---:|
| Request created before watcher activation | Yes |
| Marker exists after watcher initialization | No |
| Stop callback count | 0 |
| Lost request reproduced | **Yes** |

This deterministically demonstrates the loss window once the PID is externally visible. It does not execute Electron itself.

### Recommended remediation

Use startup ordering as the primary fix:

1. Remove any stale PID file left by an earlier process.
2. On Windows, arm `watchStopRequests` (including its stale-marker cleanup).
3. Only after the watcher is active, publish the new PID file.
4. Preserve the normal shutdown cleanup.

This closes the exact race: a caller cannot learn the new PID from the PID file until the watcher is ready. Keep the watcher’s stale-marker cleanup because it is still useful for crash recovery.

### Regression tests to add upstream

- **Critical ordering test:** inject a stop request immediately after PID publication; assert it is delivered exactly once.
- **Stale-state test:** a stale marker from a previous process is removed before the new PID becomes visible.
- **Happy-path test:** watcher starts, then a current-PID request arrives and is delivered once.
- **Wrong-PID test:** a marker for another PID must not stop this process.
- **Cleanup test:** closing the watcher stops future polling.

Suggested upstream command after adding the test: `npm run build && node --test dist/test/stopRequest.test.js`.

## F-02 — Freefall Windows Escape watcher spawn failure ignored (P2)

### Current source and test seam

- [`session_worker.rs`](https://github.com/voyager67/freefall-windows/blob/main/clients/windows-app/src-tauri/src/session_worker.rs#L45-L83), current blob `3012719223faa7419fb4b353f5882b8d5fc6d156`: the result of spawning `freefall-esc-watcher` is discarded with `let _ = ...spawn(...)`.
- [`lib.rs`](https://github.com/voyager67/freefall-windows/blob/main/clients/windows-app/src-tauri/src/lib.rs#L368-L379), current blob `9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5`: application setup calls `spawn_worker` synchronously.

### Validation

The source-level failure path is direct: if the OS refuses to create the Escape-watcher thread, execution proceeds to create the ordinary session worker and returns a usable `SessionHandle`. There is no watcher readiness signal or failure result at the call site.

**Not reproduced at runtime:** forcing `std::thread::Builder::spawn` to fail is platform/resource dependent and requires an injected thread-spawner seam or a Windows-specific test build. No such injection was run in this pass.

### Recommended remediation

- Extract Escape-watcher creation behind a small helper that returns `io::Result` and accepts an injectable spawn function in tests.
- Make `spawn_worker` return `Result<SessionHandle, String>` (or an equivalent typed error).
- Signal readiness from inside the watcher thread before considering startup complete.
- Propagate startup failure through the Tauri `setup` path; do not expose an active autonomous session when the emergency stop path is unavailable.
- Ensure any partially created thread can be stopped if later session-worker startup fails.

### Regression tests to add upstream

- Inject thread-spawn failure and assert `spawn_worker` returns an error.
- Assert the normal session worker is not exposed after Escape-watcher startup failure.
- Assert successful startup waits for the watcher-ready signal.
- Assert the application displays/records a startup error rather than silently degrading.

Suggested Windows command: `cargo test --manifest-path clients/windows-app/src-tauri/Cargo.toml`.

## F-03 — ZeroDrag loopback URL classifier accepts remote prefix lookalikes (P3)

### Current source and test seam

- [`gemini.rs`](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/gemini.rs#L331-L347), current blob `882e79f1d752189530e7ff17b3f776bbaac5b2ce`.
- [`anthropic.rs`](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/anthropic.rs#L250-L266), current blob `aa31594f93552134d93ecedf22f2565eefd55d14`.

Both use the same three string-prefix checks before applying `reqwest::ClientBuilder::no_proxy()`. Each file already has a Rust unit-test module, so the helper can be tested without live provider traffic.

### Reproduction performed

The current prefix predicate was exercised against normal loopback URLs and remote-looking authorities. The parsed URL hostname is shown alongside the predicate result:

| Input | Current predicate | Parsed hostname | Assessment |
|---|---:|---|---|
| `http://localhost:11434` | true | `localhost` | Expected loopback |
| `http://127.0.0.1:11434` | true | `127.0.0.1` | Expected loopback |
| `http://[::1]:11434` | true | `[::1]` | Expected loopback |
| `http://localhost.attacker.example/v1` | true | `localhost.attacker.example` | **False positive** |
| `http://127.0.0.1.attacker.example/v1` | true | `127.0.0.1.attacker.example` | **False positive** |

The false positives are caused by prefix classification before parsing the URL authority. The effect is that these remote hostnames can be given the no-proxy transport configuration.

### Recommended remediation

Create one shared helper in `zerodrag-llm` and call it from both providers:

- Parse with the URL type already available through the HTTP client dependency (or an explicit URL crate dependency).
- Require the intended scheme (`http`, matching the current behavior).
- Read the parsed host, not the raw URL prefix.
- Treat exact `localhost` (and any explicitly supported special-use localhost subdomains) as local.
- Parse IP literals as `IpAddr` and use `is_loopback()`.
- Return false for parse failures, remote domains and hostname lookalikes.

### Regression tests to add upstream

Positive cases: `localhost`, `127.0.0.1`, another address within IPv4 `127.0.0.0/8`, and `[::1]`, with and without ports.

Negative cases: `localhost.attacker.example`, `127.0.0.1.attacker.example`, user-info authorities such as `http://localhost@attacker.example`, a non-loopback IP, HTTPS (unless intentionally supported), and malformed URLs.

Test the shared helper once, then assert both provider clients use the same classification path. Suggested commands: `cargo test -p zerodrag-llm` and a focused test filter for the helper.

## F-04 — ZeroDrag UIA worker can run without confirmed Job Object supervision (P3)

### Current source and test seam

- [`uia.rs`](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-win/src/uia.rs#L741-L793), current blob `8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3`.
- The same file has a unit-test module at approximately line 1229, but its existing tests cover UIA sanitization, control matching and bounds—not Job Object setup or child lifetime.

### Validation

The current sequence is:

1. `create_kill_on_close_job()` can return `None`; the caller converts this to handle value `0` and proceeds.
2. If a handle exists, the result of `AssignProcessToJobObject` is discarded.
3. The child process and reader thread are then returned as though setup succeeded.

Ordinary `Drop` calls `child.kill()` and `child.wait()`, but Rust destructors do not run if the parent process is forcibly terminated. If Job Object creation/configuration or assignment failed, the child is not guaranteed to be collected on abrupt parent termination.

**Not reproduced at runtime:** these failure paths require Windows Job Object API failure injection and a native child-process lifecycle test. They were not run here.

### Recommended remediation

- Make Job Object creation and configuration a required, checked prerequisite for a worker advertised as supervised.
- Check `AssignProcessToJobObject`; on failure, kill and wait for the child, close the Job Object handle, and return an error.
- Store the handle in an RAII owner so every early-return path closes it.
- Do not return a `SupervisedWorker` until the child is confirmed to belong to the configured Job Object.
- Also check the stdout-reader thread spawn result. The same function currently discards it; if creation fails, the child’s stdout will not be drained and requests can repeatedly time out. Treat worker process, Job Object and reader-thread startup as one atomic initialization.

### Regression tests to add upstream

- Inject Job Object creation failure; assert worker startup fails and no orphan child remains.
- Inject Job Object configuration failure; assert the created handle is closed and startup fails.
- Inject process-assignment failure; assert child kill/wait and handle cleanup occur.
- Inject stdout-reader thread creation failure; assert child and Job Object are cleaned up.
- Windows integration: start a fixture worker, confirm it belongs to the Job Object, terminate the parent process without normal Rust teardown, and verify the child exits.

Suggested commands on Windows: `cargo test -p zerodrag-win` and `cargo test -p zerodrag-llm`.

## Verification record and scope limits

- F-01 minimal semantic reproduction: **PASS — defect reproduced** (request marker deleted; callback count remained zero).
- F-03 minimal predicate matrix: **PASS — false-positive hostname cases reproduced**.
- F-02 thread-spawn failure injection: **NOT RUN — Windows-specific**.
- F-04 Job Object creation/configuration/assignment failure injection: **NOT RUN — Windows-specific**.
- Upstream test suites and builds: **NOT RUN**.
- Upstream implementation changes: **NONE**.
- Personal-SkyDive ZIP source-import counts: unchanged (Opensky 278/671; the other nine full source imports remain pending).

The two minimal reproductions copy the relevant current source semantics into a temporary local harness. They are intentionally reported as logic reproductions, not as upstream application tests. All fixes remain recommendations until implemented and tested in the upstream project repositories.

## Recommended execution order

1. Fix and test F-01 first: the reproduction is deterministic and the startup ordering change is narrowly scoped.
2. Fix and test F-02 next: this is the strongest safety concern because the global emergency stop can be absent while the app remains operational.
3. Fix F-03 with one shared parser and table-driven cases.
4. Fix F-04 with fail-closed worker initialization and native Windows child-lifecycle tests.
5. Re-audit each upstream default branch and update finding status only after the corresponding tests pass.
