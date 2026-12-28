> **Superseded for strict-launch use (2026-12-28):** this is the historical incremental proposal. It makes job creation, assignment and reader startup fail closed, but still uses `Command::spawn()` before Job Object assignment. Use the newer [atomic Job List launch proposal](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-atomic-job-list-launch), which uses `PROC_THREAD_ATTRIBUTE_JOB_LIST` during process creation plus `CREATE_SUSPENDED`, membership verification and a final `ResumeThread` step.

F-04 — ZeroDrag Windows UIA worker supervision patch proposal

Finding
The current Windows UIA worker startup path does not fail closed. Job Object creation/configuration can return None and become a zero sentinel, process assignment errors are ignored, and the stdout-reader thread spawn result is ignored. A child can therefore be returned without the supervision and output-reader setup expected by the calling code. Error paths after the process is spawned also need explicit process and handle cleanup.

Patch design
- Wrap the Job Object handle in an RAII owner.
- Make Job Object creation and JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE configuration return Result; do not start the child if either fails.
- Retain a ChildStartupGuard immediately after spawning so any later startup failure kills and waits for the child.
- Propagate AssignProcessToJobObject errors rather than returning a superficially supervised worker.
- Require stdin/stdout pipe acquisition and propagate reader-thread creation errors.
- Transfer the child and reader-thread handle into SupervisedWorker only after all required startup steps succeed.
- During worker disposal, kill/wait the direct child, close the Job Object to terminate job members, and join the reader only if it has already finished. Dropping a still-running JoinHandle detaches it rather than blocking teardown indefinitely on a pipe held by a descendant.

Important residual risk
This is an incremental fail-closed startup patch, not a strict process-containment fix. std::process::Command::spawn starts the child before AssignProcessToJobObject is called. The child can execute during that brief interval. A strict guarantee needs a native Windows launch sequence such as CreateProcessW with CREATE_SUSPENDED, assign the process to the Job Object, then ResumeThread. The patch adds this limitation as a code comment so reviewers do not mistake the incremental hardening for a complete race-free containment guarantee.

Upstream baseline
Repository: GeekLuffy/ZeroDrag, branch main.
File: crates/zerodrag-win/src/uia.rs
Current blob: 8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3
Current relevant source range: lines 717–829 (113 lines).
Crate manifest: crates/zerodrag-win/Cargo.toml, blob 28ad9237bf7361daae0ecac9fe08818f9203fe27. Its Windows feature list already includes JobObjects and Threading; no new crate dependency is proposed.

Review commands
From a fresh clone at the pinned upstream revision:
  git apply --check F04-job-object-fail-closed.patch
  git apply F04-job-object-fail-closed.patch
  cargo fmt --all -- --check
  cargo test -p zerodrag-win --target x86_64-pc-windows-msvc

Run Windows failure-injection tests for CreateJobObjectW, SetInformationJobObject, child spawn, AssignProcessToJobObject, stdio pipe acquisition and reader-thread spawn. Add a separate integration test for the strict CREATE_SUSPENDED → assign → ResumeThread launch sequence before claiming full containment.

Validation boundary
The Node harness exercises a fault-injection model and checks patch structure; it is not the Rust implementation. A local synthetic-file git apply --check was run against a fixture containing the exact 113-line upstream source block at its original line offset, and the applied block matched the proposed replacement. This is not a full-project apply check, Windows compile, Cargo test or native process-supervision test. Those remain NOT RUN. The GitHub integration has read-only permission on GeekLuffy/ZeroDrag, so no upstream source was changed.

Status: CONFIRMED OPEN; PATCH PROPOSED. The residual process-start-before-assignment race is explicitly retained and requires a stronger native launcher.
