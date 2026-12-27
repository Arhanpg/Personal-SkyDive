# Upstream patch proposals for F-01 to F-04

Prepared: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Scope: Actionable remediation proposals for four source-confirmed findings. This document changes no upstream code. The examples below are proposals and have not been compiled or tested in those projects.

## Summary

| Finding | Project | Priority | Proposed change |
|---|---|---:|---|
| F-01 | BOT-HARI-01/opendive | P2 | Arm the Windows stop watcher before publishing the current PID. Retain and close the watcher on shutdown. |
| F-02 | voyager67/freefall-windows | P2 | Make Escape watcher creation mandatory, propagate spawn errors, and return no session handle before watcher readiness. |
| F-03 | GeekLuffy/ZeroDrag | P3 | Replace two URL-prefix predicates with one parsed-URL loopback helper shared by Gemini and Anthropic. |
| F-04 | GeekLuffy/ZeroDrag | P3 | Require checked Job Object setup and process assignment; handle reader-thread failure and clean up all partial startup state. |

Recommended order: F-01, F-02, F-03, then F-04. F-04 requires the most invasive Windows-specific work.

---

## F-01 - Opendive stop-marker startup race (P2)

### Current source

- [main.ts startup order](https://github.com/BOT-HARI-01/opendive/blob/main/src/electron/main.ts#L6267-L6274), blob 3053984346e5ec42b30b51ae51b44a475fe35fdf.
- [stopRequest.ts watcher initialization](https://github.com/BOT-HARI-01/opendive/blob/main/src/core/stopRequest.ts#L19-L29), blob 6e6b44de89a64938241097dd42938ca56744b2c6.
- [stopRequest.test.ts](https://github.com/BOT-HARI-01/opendive/blob/main/test/stopRequest.test.ts), blob 13cf6b42d1532aba13e3af59a55158c57e9f1a24.

The current startup publishes the PID file before starting the watcher. Watcher initialization then unconditionally removes stop.request before installing its polling interval. A CLI can read the published PID, create a stop marker, and have that marker deleted during watcher initialization.

### Proposed patch

Keep the stale-marker cleanup in watchStopRequests. Reverse the startup ordering:

1. Start watchStopRequests. Its synchronous cleanup completes and its polling interval is installed before it returns.
2. Publish the current PID only after the watcher call returns.
3. Store the returned disposer and invoke it during before-quit.

Proposed main-process shape:

~~~ts
let stopRequestWatcher: (() => void) | undefined;

// Inside app.whenReady():
if (process.platform === "win32") {
  stopRequestWatcher = watchStopRequests(
    cfg.configDir,
    () => void stopActive("Stopped from CLI"),
  );
}
writePidFile();

// Inside app.on("before-quit"):
stopRequestWatcher?.();
stopRequestWatcher = undefined;
~~~

Preserve any existing stale-PID handling in writePidFile. Do not add blind PID-file deletion that could affect another live process. The invariant is: the current PID is not externally visible until its stop watcher is armed.

### Tests and acceptance

Add a deterministic startup-order regression test. The test should publish the PID through a callback that immediately creates a current-PID stop request; assert that the watcher delivers it exactly once. Also test stale-marker removal, wrong-PID rejection, ordinary delivery, and watcher disposal.

Suggested command:

~~~powershell
npm run build
node --test dist/test/stopRequest.test.js
~~~

Acceptance: watcher-ready happens before PID-published, the immediate-request regression passes, and normal stop/shutdown behavior remains intact.

---

## F-02 - Freefall Escape watcher spawn failure ignored (P2)

### Current source

- [session_worker.rs](https://github.com/voyager67/freefall-windows/blob/main/clients/windows-app/src-tauri/src/session_worker.rs), blob 3012719223faa7419fb4b353f5882b8d5fc6d156.
- [lib.rs Tauri setup call site](https://github.com/voyager67/freefall-windows/blob/main/clients/windows-app/src-tauri/src/lib.rs#L368-L379), blob 9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5.

The Windows Escape watcher discards the Result from Builder::spawn. The ordinary session worker is still started and SessionHandle is returned. The ordinary session worker spawn also uses expect rather than propagating an error.

### Proposed patch

Change spawn_worker to return std::io::Result<SessionHandle>. Start the Escape watcher first and propagate its creation error. Do not start or expose the ordinary session worker when the Escape watcher cannot be created. Replace the ordinary worker's expect with error propagation too.

For complete lifecycle handling, keep the watcher in a small RAII owner stored in SessionHandle. The owner should contain a stop flag and JoinHandle; Drop should request termination and join the watcher. The watcher loop should check the stop flag. If normal worker startup subsequently fails, dropping the local watcher owner should stop and join the watcher.

Use a readiness channel if startup must prove the watcher has entered its polling loop before returning SessionHandle. Use a bounded wait. Add an injectable thread-spawn seam so tests can force a spawn error without exhausting system resources.

At the Tauri setup call site, propagate the error before app.manage(runtime). Convert the IO error to the error type accepted by the setup closure. Do not register a partially initialized AppRuntime.

### Tests and acceptance

- Inject Escape watcher thread creation failure; spawn_worker must return Err.
- Assert that no SessionHandle is returned and the ordinary session worker is not started.
- Assert successful startup observes watcher readiness before returning.
- Inject ordinary session worker spawn failure after watcher startup; assert the watcher owner stops and joins.
- Verify the successful path still exposes both command senders.

Suggested Windows command:

~~~powershell
cargo test --manifest-path clients/windows-app/src-tauri/Cargo.toml
~~~

Acceptance: no operational session handle exists without a successfully started Escape watcher; startup errors are propagated instead of ignored or panicked.

---

## F-03 - ZeroDrag loopback URL prefix false positives (P3)

### Current source

- [gemini.rs predicate and client builder](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/gemini.rs#L331-L347), blob 882e79f1d752189530e7ff17b3f776bbaac5b2ce.
- [anthropic.rs predicate and client builder](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/anthropic.rs#L250-L266), blob aa31594f93552134d93ecedf22f2565eefd55d14.
- [zerodrag-llm Cargo.toml](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/Cargo.toml), blob 90fd5895df5345b779c0141863f98342a8e6b390.
- [zerodrag-llm lib.rs](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/lib.rs), blob 661ce17e4e31f8e99dce3e3dc2dbc6bc947cf2f6.

Gemini and Anthropic duplicate a string-prefix predicate. Remote authorities such as localhost.attacker.example pass the check and cause no_proxy() to be applied.

### Proposed patch

Create a crate-private src/loopback_url.rs helper, register it in lib.rs, and add a direct url crate dependency to zerodrag-llm/Cargo.toml.

Proposed helper:

~~~rust
use url::{Host, Url};

pub(crate) fn is_loopback_http_url(raw: &str) -> bool {
    let Ok(url) = Url::parse(raw) else {
        return false;
    };

    if url.scheme() != "http" {
        return false;
    }

    match url.host() {
        Some(Host::Ipv4(address)) => address.is_loopback(),
        Some(Host::Ipv6(address)) => address.is_loopback(),
        Some(Host::Domain(domain)) => {
            let domain = domain.trim_end_matches('.');
            domain.eq_ignore_ascii_case("localhost")
                || domain.to_ascii_lowercase().ends_with(".localhost")
        }
        None => false,
    }
}
~~~

Remove both provider-local predicates and import this shared helper in gemini.rs and anthropic.rs. Keep the existing builder behavior: call no_proxy() only when the parsed URL is an HTTP loopback URL.

The proposed .localhost subdomain policy is explicit. If the maintainers intend to treat only the exact localhost hostname as local, remove the suffix rule. IP literals should use is_loopback(), which covers IPv4 127.0.0.0/8 and IPv6 ::1.

### Tests and acceptance

Add table-driven tests beside the shared helper.

Positive: http://localhost, localhost with port, 127.0.0.1, another address in 127.0.0.0/8, [::1], and foo.localhost only if that policy is retained.

Negative: localhost.attacker.example, 127.0.0.1.attacker.example, localhost@attacker.example, a non-loopback IP, HTTPS localhost (preserving current HTTP-only behavior), malformed URLs, and URLs without a host.

Add a provider-level assertion or test seam to ensure both clients use the shared helper.

Suggested command:

~~~powershell
cargo test -p zerodrag-llm
~~~

Acceptance: both demonstrated remote-host false positives return false, valid loopback URLs remain supported, and both providers share the same classifier.

---

## F-04 - ZeroDrag UIA worker without confirmed Job Object supervision (P3)

### Current source

- [uia.rs Job Object setup and assignment](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-win/src/uia.rs#L741-L793), blob 8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3.
- [zerodrag-win Cargo.toml Windows features](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-win/Cargo.toml), blob 28ad9237bf7361daae0ecac9fe08818f9203fe27.

The current code converts Job Object creation/configuration failure to a zero handle, ignores AssignProcessToJobObject failure, and discards stdout-reader thread-spawn failure. SupervisedWorker can be returned although required supervision or communication components were not initialized. Ordinary Drop kills the child, but Rust destructors do not run after forced parent termination.

### Proposed patch

Treat worker startup as an all-or-nothing operation. Do not return SupervisedWorker until:

1. A kill-on-job-close Job Object is created and configured.
2. The child is created.
3. The child is confirmed as a member of the Job Object.
4. stdin and stdout are acquired.
5. The stdout-reader thread is created successfully.

Replace the raw isize Job Object field with a typed RAII owner whose Drop closes the handle. Make create_kill_on_close_job return Result, not Option. Do not convert failure into a zero handle.

Use a child startup guard that kills and waits for the child unless ownership is transferred to SupervisedWorker. Cover process assignment, pipe extraction, and reader-thread creation failures. Check every Win32 API and thread-spawn result.

The SupervisedWorker should retain the reader JoinHandle. During ordinary Drop, terminate/wait for the child, join the reader, and then allow the RAII Job Object owner to close. If reader creation fails, clean up the child and Job Object and return an error.

Important race qualification: checking AssignProcessToJobObject is the minimum correction, but Command::spawn starts the child before the assignment call. A small interval remains in which the child is running but not yet assigned. For a strict guarantee that it cannot execute outside supervision, use a narrow Win32 launcher that creates the process suspended, assigns it to the configured Job Object, and only then resumes its primary thread. Do not claim an absolute crash-on-startup guarantee if the implementation retains an unsuspended spawn-then-assign sequence.

### Tests and acceptance

Add an injectable adapter for deterministic failure tests:

- Job Object creation failure: startup returns Err before exposing a child.
- Job Object configuration failure: startup returns Err and closes the handle.
- Process assignment failure: child is terminated/waited and the Job Object handle is closed.
- stdin/stdout extraction failure: child and Job Object are cleaned up.
- stdout-reader spawn failure: child is terminated/waited and no SupervisedWorker is returned.
- Success: the worker is returned only after assignment and reader startup are confirmed.

Add a Windows integration test with a fixture child: start it using the supervised launcher, confirm Job Object membership, terminate the parent without running Rust Drop, and verify that the child exits when the OS closes the kill-on-job-close handle.

Suggested Windows commands:

~~~powershell
cargo test -p zerodrag-win
cargo test -p zerodrag-llm
~~~

Acceptance: every setup failure is propagated, no partially supervised worker is returned, cleanup is verified, and the forced-parent-termination test proves the Windows guarantee.

---

## Patch application and status protocol

These are proposals, not ready-to-apply unified diffs. Upstream maintainers should adapt types, names and test placement to their conventions. F-04's suspended-process launcher needs native Windows API review and a Windows test runner.

Track finding states as follows:

- OPEN: source defect confirmed; no accepted upstream fix.
- PATCH PROPOSED: remediation documented; upstream source unchanged.
- PATCHED / TEST PENDING: upstream code changed; required tests are not yet green.
- FIX VERIFIED: upstream commit and required regression evidence are recorded.
- REOPENED: a later source snapshot reintroduces the behavior or invalidates the fix.

## Verification and boundaries

- Current upstream source files were re-fetched; the exact blob SHAs are listed above.
- F-01 and F-03 retain their earlier minimal-harness reproductions in [the reproduction report](FINDING_REPRODUCTION_AND_REMEDIATION_2026-12-28.md).
- F-02 and F-04 remain static source-path confirmations; Windows failure injection has not been run.
- No upstream source files were edited.
- No upstream build or test command was run while preparing this proposal.
- Source-import counts are unchanged: Opensky 278/671; the other nine full source trees remain pending.

Before applying any patch, re-fetch the relevant upstream default branch and confirm the source blob still matches. Update finding status only after the actual upstream patch and required tests have been verified.


## F-01 concrete patch artifact (2026-12-28)

A complete unified-diff patch and handoff guide are now committed on the review branch [patches/opendive-f01-stop-watcher-race](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/opendive-f01-stop-watcher-race/upstream-patches/opendive):

- [F01-stop-request-startup-order.patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/opendive-f01-stop-watcher-race/upstream-patches/opendive/F01-stop-request-startup-order.patch)
- [Patch handoff and apply/test instructions](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/opendive-f01-stop-watcher-race/upstream-patches/opendive/README.md)

The patch adds a watcher-before-PID-publication helper, uses it in the Windows Electron startup path, retains the watcher disposer for before-quit cleanup, and adds two upstream regression tests: immediate stop delivery after PID publication and watcher cleanup when PID publication throws. Unified-diff hunk counts were mechanically checked and all hunk counts match their content.

A minimal Node semantic harness passed **2/2** checks for the corresponding behavior. This is not the upstream TypeScript build or application test suite. Direct branch creation in BOT-HARI-01/opendive was rejected by GitHub with HTTP 403, and cloning the public repository from the runtime failed because github.com could not be resolved. Therefore the patch is staged in the Personal-SkyDive review branch only; no upstream file was modified, and upstream tests remain NOT RUN. F-01 remains **PATCH PROPOSED**, not PATCHED or FIX VERIFIED.


The patch was subsequently re-checked against the fetched upstream files: all seven old-side hunk contexts matched exactly and all seven unified-diff hunk counts matched. This is an API-content/context check, not a full local git apply or project build.
