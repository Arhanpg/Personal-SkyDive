# Ten-repository implementation audit — batch 1

**Prepared:** 2026-12-28  
**Repository:** Arhanpg/Personal-SkyDive  
**Review type:** subsystem-focused static audit, source-backed finding verification, and selected isolated tests

## Executive summary

This batch audits control-plane behavior across all ten preserved implementations, focusing on desktop action authorization, local bridge security, emergency stop, process supervision, network endpoint classification, and testability.

Four previously tracked defects were re-confirmed against the current upstream default-branch files:

| ID | Project | Finding | Priority | Current upstream status |
|---|---|---|---:|---|
| F-01 | Opendive — BOT-HARI-01 | Stop marker can be deleted between PID publication and watcher initialization | P2 | OPEN; patch proposal staged in Personal-SkyDive |
| F-02 | Freefall for Windows | Escape-watcher thread creation failure is ignored while the session worker starts | P2 | OPEN; Windows failure injection pending |
| F-03 | ZeroDrag | Hostname-prefix checks can classify remote hostname lookalikes as loopback | P3 | OPEN; parsed-URL remediation proposed |
| F-04 | ZeroDrag | UIA worker can be returned without confirmed Job Object assignment or reader-thread startup | P3 | OPEN; native Windows lifecycle testing pending |

**No fifth high-confidence defect was promoted in this batch.** That is not a claim that the other six projects are defect-free. Several received positive control-pattern reviews and explicit regression watchpoints rather than a vulnerability finding.

Focused tests passed from the captured source snapshots: ThinkFlow confirmation/action-gate tests **488/488**, LocalDive safety tests **550/550** under an isolated test setup with temporary stubs for unrelated GUI/runtime imports, and the independent F-01 semantic harness **3/3**. Elreco's custom-gateway test could not start because the environment lacks eventsource-parser. No complete application build, complete test suite, or native Windows failure-injection run is claimed.

## Scope, evidence, and limitations

The ten implementations directories are audited source copies imported from the uploaded ZIP snapshots. Their UPSTREAM.md files record archive names, SHA-256 checksums, package versions where available, file counts, and licensing notes. Most archives do not contain .git metadata, so their exact originating upstream commit cannot be inferred from the ZIP alone.

For F-01 through F-04, the relevant source files were additionally re-fetched from the live upstream repositories' default branches on 2026-12-28. The upstream blob identifiers are included below. The upstream repositories were readable but the connected GitHub account did not have push permission to those three repositories. No third-party upstream source was changed.

An inline audit header is navigation metadata, not a line-by-line code explanation. This report records what was inspected and the tests that were actually run; inferred behavior and proposed test cases are labelled accordingly.

The original source ZIP binaries were not present in the available Library search results during this batch; only source-transfer JSONL/CSV exports were available. Therefore the earlier **296 pre-existing repository paths** remain path-covered but not byte-for-byte reconciled against the original ZIP members. This batch does not claim to close that integrity gap.

## Project-by-project review

### 01 — Opensky (saadkamal/opensky)

**Inspected:** implementations/01-opensky/source/app/gateway-url.js, with adjacent proxy and permissions paths reviewed in the imported source snapshot.

The gateway utility parses the supplied URL and applies an explicit HTTP policy. Plain HTTP is accepted only for the exact loopback allowlist or hosts classified as private; remote gateways must use HTTPS. The current loopback allowlist is deliberately narrow (localhost, 127.0.0.1, and [::1]). This is fail-closed for other valid addresses in 127.0.0.0/8 rather than a remote-host false positive.

**No confirmed defect promoted.** Retain tests for hostname lookalikes, credentials in URLs, invalid ports, IPv6 literals, and proxy bypass behavior. Verify that only parsed loopback addresses—not strings which merely begin with a loopback-looking prefix—can bypass a configured proxy. Test the permission UI against actual platform capability checks rather than treating a helper executable's presence as proof that input or screen capture works.

**Next validation:** run gateway/proxy and permissions tests on Windows, macOS, X11, and supported Wayland sessions. Include localhost.attacker.example, 127.0.0.1.attacker.example, and IPv6 loopback cases.

### 02 — Open Skydive (Valen Team)

**Inspected:** implementations/02-open-skydive-valen/source/src/safety-floor.mjs and implementations/02-open-skydive-valen/source/desktop/bridge.mjs.

The safety floor distinguishes ordinary actions from sensitive fields, dangerous key presses, messages, and high-risk operations. Its comments and control flow explicitly avoid treating the absence of a risky keyword as proof that an action is safe. Turbo-send behavior is constrained by session context, and sensitive drafts or fields still trigger review paths.

The local bridge has several strong defensive controls: 32-byte random bridge tokens, Bearer authorization, constant-time digest comparison, bounded request/discovery sizes, structured discovery-record validation, PID liveness checks, stale-record handling, symlink rejection, and restrictive filesystem permissions. On POSIX it verifies user ownership and directory/file modes (0700/0600) and opens the discovery file without following symlinks where supported. On Windows it validates the DACL against the current user plus approved system principals and refuses to write a discovery file if privacy cannot be established.

**F-08 remains confirmed as a configuration-hardening gap.** The live current upstream main (v0.6.7) applies the existing 32–256 printable-ASCII TOKEN_PATTERN to discovery records, but the shared createBridgeHttpServer() path only requires a non-empty string. Explicit SKYDIVE_MCP_TOKEN values and private IPC both reach that shared path. A patch reuses TOKEN_PATTERN at the shared boundary and adds tests for weak, malformed, environment-supplied and boundary-length tokens. Both patch hunks match exact live upstream source and eight in-session token cases passed the semantic pattern check. The committed Node harness declares four tests but was not run with node --test; npm, Windows ACL and multi-user OS integration remain NOT RUN. This is not a claim that the randomly generated discovery token is weak. See [F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md](F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md).

**Next validation:** run bridge and safety-floor tests with injected fake ACL/process adapters, explicitly test weak environment tokens on HTTP and private IPC, then run Windows ACL tests on a real Windows runner.

### 03 — Windows Skydive (DollarAkshay/Windows-Skydive)

**Inspected live upstream:** DollarAkshay/Windows-Skydive main. `src/network.rs` blob b7afcfffcbd69f43492fc9ab7d4cd82dc581f8e4; `src/lib.rs` blob 1f8741c30650fc0d2e94440c064faaaa3da661b6; `src/tests.rs` blob c126c035d416821dd84decdb88a8c5ca2adf239b; `desktop/src/main.rs` blob dc6d9a04861cd7406f30ec02f7ee5e47a7c1e76f.

The current resolver constrains host syntax, resolves a custom hostname once, and returns only a loopback IPv4 or an IPv4 present on an active local adapter. `serve_desktop()` then binds the returned IP directly with `TcpListener::bind((ip, port))`; the hostname is not re-resolved at accept time, so a later DNS answer change does not redirect the existing listener. Adapter enumeration excludes loopback/unspecified addresses and Tailscale recognition requires both the CGNAT range and the Tailscale tunnel adapter description.

The explicit `custom:0.0.0.0` mode is a deliberate wildcard listener. Its authorization middleware derives the actual destination IP/port from each accepted socket and requires the Host header to match that destination. Every request also needs the persisted 32-byte random bearer secret (hex-encoded), compared in constant time. Requests carrying an Origin header are rejected before dispatch. MagicDNS names are separately constrained to the current Tailscale DNS name/port, and wrong host/token requests are tested not to reach the desktop queue.

**Current upstream regression coverage inspected:** `src/network.rs` tests custom address syntax, DHCP address changes and Tailscale MagicDNS name matching. `src/tests.rs` tests exact loopback Host matching, wildcard destination Host checks, MagicDNS name/port restrictions, wrong bearer credentials, Origin rejection and no unauthorized dispatch. Tests were inspected but NOT RUN in this review; no native Windows adapter or network test was run.

**No new confirmed defect promoted.** This resolves the earlier DNS-rebinding validation question at source level: the validated address is the address actually bound. Keep the supported configuration IPv4-oriented unless a complete IPv6 listener/auth design is added. Remaining runtime validation should cover DHCP/VPN transitions, a hostname with mixed public/local A records, a DNS answer changing after startup, wildcard binding on multiple interfaces, and token-file ACL behavior on a real Windows account. See [WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md](WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md).

### 04 — openSkydive (ThinkFlowLab)

**Inspected:** imported source snapshot plus current upstream `ThinkFlowLab/openSkydive` main: `authorizer.py` blob `6ae8136f7900ecd5c3e4d4fcf9b746a2fa4ec373`, `gate.py` blob `520d913b4d78cfbeaff47048be162c2c84198296`, `code_check.py` blob `a6d5b95a746a06f18312fcda08060bf74c839a7c`, `code_loop.py` blob `006a69d4efa0c6f16c7803ae7470cd460c8d9b6e`, `driver.py` blob `6e4d99a75121f732a44e2572965f7b889f0f470b`, `session.py` blob `791e277dc9c20db44ef21ae3ff386b18e01a4502`, `test_code_check.py` blob `1a5760a7d60f044e0a17d229e01ad77a1384d487`, `test_code_loop.py` blob `6aa22f90804b594962610c31b4613ff6057d8238`, `test_gate.py` blob `cbcf4a4a474bb97276ed9d8138679390be792c4a`, and `test_confirmation.py` blob `4e242d50fff136517a7d42d1842320e20e1908e6`.

Cross-file execution path: `driver.run_step()` invokes `code_check.check()` before the per-run `Authorizer`; only if both allow does it recheck dispatch admission and pass the call to `code_loop.limited()`. `Gate` refuses all input in Guide/Dry-Run, applies app scope, background-input restrictions and configurable confirmation policy. `Authorizer` tracks pause/stop epochs and confirmation withdrawal, rechecks immediately before dispatch, and invalidates a pending approval if a hold/revocation occurs. Confirmation IDs are unique and late/duplicate answers cannot approve a newer step.

`code_check.py` parses model-written Python against a syntax whitelist; limits imports and module members; refuses private/dunder introspection, dynamic code execution, native loading, thread/process/event-loop escapes and file access; and follows aliases of the Computer object. `code_loop.py` bounds input-capable calls to 15 seconds and read calls to 60 seconds. It races every call against Pause/Stop; on cancellation/timeout it requests a driver reset and drains the pending call before another step. The `Worker` also resets between calls on Pause/Stop and at task end when leftover work is suspected.

**Reset-failure nuance:** `Worker.reset()` records an unconfirmed state if the driver does not acknowledge reset, retries before the next call, and tells the user/model that prior code may still be running if confirmation remains unavailable. Tests explicitly withhold Guide/Dry-Run calls under that condition. Act mode is intentionally allowed to proceed after the retry but still goes through fresh CodeCheck, per-step authorization and the driver's per-call SDK boundary. This deserves a real-driver integration test that proves an old worker task cannot dispatch input in a later call after a failed/late reset; the source comments describe this boundary but the fake-driver tests do not fully substitute for a native driver test.

**Existing regression coverage inspected:** `test_code_check.py` covers refused threads and out-of-SDK execution, aliases/indirect calls, allowed-module member lists and worker resets; `test_code_loop.py` covers limits, Pause/Stop cancellation, reset timeouts, and late/reset races; `test_gate.py` covers dynamic input detection, aliases and mode/scope policy; `test_confirmation.py` covers unique IDs, late answers and duplicate answers. These current upstream tests were inspected but **NOT RUN** in this review. The earlier captured snapshot had 488 focused confirmation/gate tests pass under Python 3.13; that historical result is not a run of the current upstream files.

**No new confirmed defect promoted.** Risk/title classification remains heuristic, so retain `confirm_all` for environments that require every input to be reviewed. Remaining validation: real-driver reset-failure integration across Windows/macOS/Linux, late reset answers, pause/resume races during the approval UI, and actual tests from current upstream with project dependencies installed. See [THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md](THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md).

### 05 — localdive (EschatiaLabs/localdive)

**Inspected:** implementations/05-localdive/source/src/localdive/safety/killswitch.py, safety/policy.py, and implementations/05-localdive/source/tests/test_safety.py.

The KillSwitch uses separate stop and pause events. A stop wakes paused work, check() raises a dedicated stop/pause exception, and wait() returns when control resumes or raises when the task is stopped. The policy evaluates the control being pressed, the target, the current window, and the deed being performed; it does not rely only on a window title. Payment and credential decisions remain confirm-required even when the risky-action override (yolo) is enabled. System permission/password dialogs are forbidden to the agent even under that override. The test module contains multilingual risky-control cases, system-dialog fixtures, shortcut aliases, card-number checks, and safe-action counterexamples.

**Focused test result:** test_safety.py — **550 passed, 0 failed** using a copied isolated test module. Temporary import stubs were supplied for unrelated optional GUI/screen-capture/config-serialization packages absent from the environment (PySide6, mss, and tomli_w). The safety logic and test cases came from the captured source snapshot; no real desktop was accessed. This is not the complete LocalDive test suite.

**No confirmed defect promoted.** Risk labels remain heuristic and should be regression-tested for new locales, unfamiliar UI controls, ambiguous labels, coordinates without a verified target, and new URI/file-launch schemes. Verify that stop checks bracket every long-running or irreversible action and are not skipped after retries/timeouts.

### 06 — Freefall for Windows (voyager67/freefall-windows)

**Inspected live upstream:** clients/windows-app/src-tauri/src/session_worker.rs blob 3012719223faa7419fb4b353f5882b8d5fc6d156; Tauri setup call site clients/windows-app/src-tauri/src/lib.rs blob 9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5.

**F-02 remains confirmed and OPEN.** The Windows-only freefall-esc-watcher thread uses Builder::spawn(...) but discards its Result. The ordinary freefall-session worker is then started and the SessionHandle is returned. Thus an Escape-watcher startup failure can be silent while the runtime is registered. The ordinary worker's own spawn uses expect, which can panic rather than allowing setup to return a structured error.

The repository has a separate Windows input-monitor path with stronger readiness/error handling; do not mistake that separate hook monitor for the dedicated physical_escape_down() Escape thread tracked by F-02.

**Required correction:** make worker startup return Result, propagate the Escape-thread spawn error, signal watcher readiness before exposing the session handle, own the watcher with a stop flag and join handle, and clean it up if session-worker startup fails.

**Next validation:** inject watcher-thread creation failure and session-thread creation failure; prove no SessionHandle is published unless both required workers are ready. Run on native Windows because the failure and keyboard polling path are platform-specific. No native test was run in this batch.

### 07 — ZeroDrag (GeekLuffy/ZeroDrag)

**Inspected live upstream:**

- crates/zerodrag-llm/src/gemini.rs blob 882e79f1d752189530e7ff17b3f776bbaac5b2ce
- crates/zerodrag-llm/src/anthropic.rs blob aa31594f93552134d93ecedf22f2565eefd55d14
- crates/zerodrag-win/src/uia.rs blob 8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3

**F-03 remains confirmed and OPEN.** Gemini and Anthropic each use duplicated string-prefix logic for loopback URLs. Remote authorities such as localhost.attacker.example and 127.0.0.1.attacker.example satisfy those prefixes even though their parsed hosts are not loopback. The consequence is incorrect no_proxy() selection for a remote endpoint; do not overstate that as an automatic credential leak. Replace both predicates with one parsed-URL helper that checks the scheme and parsed host/IP, then test that the provider builders use the shared helper.

**F-04 remains confirmed and OPEN.** Job Object creation/configuration can return None, the caller converts that to handle 0, process assignment errors are ignored, and the stdout-reader thread spawn result is discarded. The function can return SupervisedWorker without confirmed OS supervision or a reader. Errors after process creation also need explicit child termination/wait cleanup. Even checking AssignProcessToJobObject is insufficient for an absolute guarantee because the current Command::spawn() starts the process before assignment. Strict supervision requires a suspended child, assignment, then resume.

**Next validation:** table-driven URL classification tests for both providers; injectable failure tests for Job Object creation/configuration/assignment, pipe extraction and reader-thread spawn; then a native Windows parent-termination integration test. No ZeroDrag Rust build or native Windows test was run in this batch.

### 08 — OpenDive (elreco/opendive)

**Inspected:** imported snapshot v1.11.6 and current upstream main: app/mcp-server.js, app/main.js, app/controls/guard.js, test/mcp-server.test.js, scripts/check-mcp.js, and bin/opendive.cjs.

The MCP server uses stdio only; it creates no network listener. It allows one in-flight tool request, validates strict bounded action schemas, requires a current one-use observation UUID, expires it after 30 seconds, and invalidates it on Stop. Request AbortSignal and local Stop reach the desktop stop path. Close also stops the session and closes the desktop adapter. Resume requires fresh local permission and never restores a screenshot or replays an action.

The Electron adapter requires local approval to share a full-screen observation. While an MCP task is active, the Guard overrides the user's ordinary review preference to all, and the shared action batch sets requireReview for MCP. Click/type and other reviewed actions therefore retain the local approval UI even when ordinary desktop review is set to automatic. Launch has an explicit review callback and scroll has an MCP-specific confirmation.

**Current upstream tests inspected:** test/mcp-server.test.js contains three tests for strict schemas/stale/one-use observations, local and remote Stop plus declined approval/error redaction, and overlapping requests with no late screenshot. scripts/check-mcp.js adds a real stdio handshake/tool-catalog/Stop smoke test. These files were inspected but **NOT RUN** in this review; the smoke script does not approve a request or access the desktop.

**No new confirmed defect promoted.** Remaining coverage should exercise the 30-second expiry with a fake clock, client disconnect during desktop_act, and actual local approval for click/type/scroll/launch across supported operating systems. The earlier imported-snapshot custom-gateway test remains BLOCKED before assertions by missing eventsource-parser (MODULE_NOT_FOUND), not a failing assertion. See [OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md](OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md).

### 09 — Opendive (BOT-HARI-01/opendive)

**Inspected live upstream:** src/core/stopRequest.ts blob 6e6b44de89a64938241097dd42938ca56744b2c6; src/electron/main.ts blob 3053984346e5ec42b30b51ae51b44a475fe35fdf.

**F-01 remains confirmed and OPEN.** Electron startup publishes the PID file before calling the Windows stop-request watcher. Watcher initialization then synchronously removes stop.request before starting its polling interval. A CLI can therefore observe the newly published PID, create a valid stop marker, and have that marker deleted during watcher initialization.

**Patch state:** a reviewable unified-diff proposal and handoff guide are staged on branch patches/opendive-f01-stop-watcher-race in Personal-SkyDive. A standalone stop-request-order.test.mjs harness was added to that branch. It passed **3/3** checks: reproduction of the original ordering, delivery exactly once with watcher-before-PID publication, and watcher cleanup when PID publication throws. The harness models the source contract and does not execute the upstream TypeScript project. Upstream npm run build and npm test remain NOT RUN.

**Required correction:** clear stale markers and arm the watcher before publishing the PID; retain and dispose the watcher on shutdown; stop it if PID publication fails. Do not delete a PID belonging to another live process.

### 10 — Jiwa (AryaBandhu/jiwa)

**Inspected:** implementations/10-jiwa/source/app/gateway-url.js and app/permissions.js.

The gateway helper has a parsed URL boundary and does not use the ZeroDrag-style raw-prefix check. It allows plain HTTP only for exact loopback or classified private/local hosts (RFC1918 IPv4, selected private/link-local IPv6 ranges, and .local names); remote custom gateways require HTTPS. The permissions helper reports platform-specific capabilities and includes an explicit macOS old-permission repair path.

**No confirmed defect promoted.** There is a sibling-product consistency question: Jiwa reports Windows input as ready, while the inspected elreco OpenDive permissions helper reports Windows input as test. That may be intentional version-specific UX, but the readiness vocabulary should be documented and tested so ready never implies a real input probe when only platform support was inferred.

**Next validation:** test the gateway allow/deny matrix, private-host parsing boundaries, IPv6 and .local cases, and Windows input readiness against a real elevated/non-elevated desktop.

## Cross-project patterns to preserve

1. **Do not publish readiness before safety mechanisms are armed.** F-01 and F-02 are both startup-order/readiness failures: a process/session becomes discoverable before a required stop mechanism is actually active.
2. **A safety resource must be all-or-nothing.** F-04 shows why a worker should not be called supervised when job creation, assignment, pipes, or reader startup has not succeeded.
3. **Parse network authorities; do not classify them with string prefixes.** The ZeroDrag false positive is avoidable with standard URL/IP parsing.
4. **Consent must be bound to a particular request and scope.** ThinkFlow's per-request confirmation IDs, LocalDive's sensitive-operation rules, and Elreco's observation UUID/expiry are useful patterns.
5. **A stop must invalidate pending work and stale capabilities.** Elreco's stop/close behavior and LocalDive's KillSwitch are useful references for cancellation and cleanup.
6. **Permission state should reflect tested capability, not just OS support or helper presence.** Keep ready, test, allow, help, and restricted semantics consistent.

## Test execution ledger

| Test group | Source snapshot | Result | Qualification |
|---|---|---:|---|
| F-01 semantic harness | Reconstructed harness in Personal-SkyDive review branch | 3 passed / 0 failed | Isolated Node.js model; not upstream TypeScript |
| ThinkFlow test_confirmation.py + test_gate.py | Captured ThinkFlow source snapshot | 488 passed / 0 failed | Focused Python tests only |
| LocalDive test_safety.py | Captured LocalDive source snapshot | 550 passed / 0 failed | Isolated test module; unrelated optional imports stubbed; no desktop |
| Elreco test/custom-gateway.test.js | Captured elreco source snapshot | BLOCKED before test execution | Missing eventsource-parser dependency |
| Freefall F-02 Windows injection | Live upstream source | NOT RUN | Requires Windows thread-failure injection |
| ZeroDrag F-03/F-04 | Live upstream source | NOT RUN | Rust provider tests and native Windows lifecycle tests pending |
| Other complete project suites | Ten source snapshots | NOT RUN in this batch | Import/static coverage is not runtime certification |

## Priorities for the next engineering batch

1. **F-01:** apply the patch to a writable upstream fork, then run the upstream focused test and full test script.
2. **F-02:** prepare a Rust Result-returning startup change with an injectable spawn seam and readiness ownership.
3. **F-03:** implement the shared parsed-URL classifier and provider tests; keep the allowed .localhost suffix policy explicit.
4. **F-04:** design the suspended-process launcher and RAII cleanup before writing the Windows integration test.
5. **Integrity:** obtain the original ZIP archives again and reconcile the 296 pre-existing blobs by archive member path and pre-annotation SHA-256.

The companion safety regression matrix records subsystem, evidence, disposition, and next test for all ten projects. The four finding-specific reproduction and remediation documents remain the canonical detailed defect records.
