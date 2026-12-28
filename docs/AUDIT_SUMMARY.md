# Uploaded ZIP source audit — summary

This report describes the ten ZIP archives uploaded for Personal-SkyDive. Each archive was safely extracted, inventoried and reviewed statically. All 3,953 readable text files from the ten project source trees are now committed under implementations/ on GitHub main, along with the readable audit sidecars. The 449 binary/non-UTF-8 assets are itemized in the committed source binary asset manifest and were not uploaded in the text-source pass.

| Rank | Project | Files | Commented source/config files | Declarations inventoried | Main stack / focus | Important qualification |
|---:|---|---:|---:|---:|---|---|
| 1 | Opensky | 671 | 347 | 2,407 | Electron/JavaScript desktop assistant | Windows x64 installer documented; local and hosted AI modes |
| 2 | Open Skydive (Valen) | 461 | 338 | 3,117 | Electron/MJS, voice/screen agent, MCP | Windows installer documented but unsigned |
| 3 | Windows Skydive | 64 | 32 | 246 | Rust/Tauri, Windows accessibility and MCP | Native Windows control server, not a full standalone voice/model assistant |
| 4 | openSkydive (ThinkFlowLab) | 1,017 | 805 | 15,898 | Tauri/Rust, TypeScript UI, Python bridge | Windows installer documented; separate bridge/UI/build layers |
| 5 | localdive | 361 | 237 | 4,727 | Python, local-first voice and desktop tools | Risky-action overrides are documented; test default safety behavior |
| 6 | Freefall for Windows | 468 | 414 | 6,169 | Python brain, Rust/Tauri Windows shell | Community derivative of walidboulanouar/freefall |
| 7 | ZeroDrag | 145 | 82 | 1,357 | Native Rust multi-crate desktop agent | Windows 11/Linux target; Windows 10 support not claimed |
| 8 | OpenDive (elreco) | 592 | 312 | 1,405 | Electron/JavaScript desktop agent | Uploaded LICENSE text retains Opensky copyright attribution |
| 9 | Opendive (BOT-HARI-01) | 234 | 189 | 1,335 | TypeScript/Electron plus Kotlin mobile companion | GNOME Wayland validated; Windows/macOS experimental |
| 10 | Jiwa | 389 | 337 | 1,766 | Electron/JavaScript voice assistant | MIT file includes Jiwa and Opensky attribution |

## Aggregate

- **4,402** archive files inventoried.
- **3,093** eligible readable source/config files received module-level static audit comment headers.
- **38,535** function/class/type declaration records appear in the FUNCTION_AUDIT.csv catalogues.
- **1,080** Python files passed `ast.parse` after annotation.
- **1,182** JavaScript/MJS/CJS files passed `node --check` after annotation.
- Each implementation has `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, `FUNCTION_AUDIT.csv`, `UPSTREAM.md` and `UPLOADED_ZIP_CHECKSUMS.txt` (the project ZIP also retains source README and upstream LICENSE).

## GitHub source import status (2026-12-28)

| Rank | Project | Readable text source paths in Git | Path coverage |
|---:|---|---:|---:|
| 01 | Opensky | 515 | 100% |
| 02 | Open Skydive (Valen) | 395 | 100% |
| 03 | Windows Skydive | 51 | 100% |
| 04 | openSkydive (ThinkFlowLab) | 966 | 100% |
| 05 | localdive | 342 | 100% |
| 06 | Freefall for Windows | 447 | 100% |
| 07 | ZeroDrag | 123 | 100% |
| 08 | OpenDive (elreco) | 522 | 100% |
| 09 | Opendive (BOT-HARI-01) | 223 | 100% |
| 10 | Jiwa | 369 | 100% |
| | **Total** | **3,953** | **100%** |

The import processed 4,024 readable text files in total (3,953 source-tree files and 71 audit sidecars). It added 3,728 new paths and retained 296 existing paths unchanged. Coverage is path-level; byte-for-byte equivalence of those 296 pre-existing blobs with the current ZIP snapshot has not been certified. The complete per-project commit ledger and source path counts are in FULL_SOURCE_IMPORT_REPORT_2026-12-28.md. The 449 binary/non-UTF-8 assets remain inventoried, not imported, in SOURCE_BINARY_ASSET_MANIFEST.csv.

## What the audit means

Every archived file is catalogued with file type, size, an inferred purpose, detected imports/declarations and whether an inline comment was added. The source comment header summarizes module role, execution context and detected symbols. It does not explain every statement or provide a verified line-by-line explanation of every function. The function catalogue lists declarations, line numbers and signatures where the scanner can recover them; Python rows additionally include argument names, first-line docstrings, direct call names and counts of awaits/returns/raises. Dynamic dispatch, reflection, generated bindings and runtime registration can evade static extraction.

JSON/JSONL data, lockfiles, generated/minified/vendored content, media, binaries and opaque files are catalogued but not modified. Windows Skydive's nested `bin/hcu.zip` contains Windows executables and a DLL; none were executed. No project was installed, built or runtime-tested.

## Upload and GitHub status

- All ten readable source trees are committed on main; the recursive Git tree contains 3,953 paths under the ten project source directories.
- The 71 readable audit sidecars packaged alongside the source payload are included; prior project audit reports and historical Opensky batches remain in place.
- Ten project-level import commits added 3,728 new paths. 296 pre-existing paths were left unchanged rather than overwritten.
- The 449 binary/non-UTF-8 asset files (292.39 MiB) are not in the source-text import; every omitted path, size, extension, MIME type and SHA-256 is recorded in SOURCE_BINARY_ASSET_MANIFEST.csv.
- See FULL_SOURCE_IMPORT_REPORT_2026-12-28.md for per-project counts, commit IDs and validation boundaries.
- The original ZIPs do not contain .git metadata, so exact original upstream source commit IDs are only available where separately recorded in provenance files; each archive's SHA-256 remains recorded in its manifest.

## Licensing and provenance

Preserve each upstream license and copyright notice. Freefall for Windows is a derivative. elreco OpenDive's uploaded LICENSE has Opensky copyright attribution. Jiwa's MIT license includes Jiwa and Opensky attribution. Consult `docs/SECURITY_REVIEW.md` before redistributing.

## Supplemental cross-repository regression review (2026-12-28)

A separate source-backed commit sample reviewed 50 recent commits (five from each of the ten ranked implementations). It identifies two actionable source-level reliability findings: the Windows Opendive stop-file marker can be removed during watcher startup, and Freefall ignores failure to spawn its global Escape watcher. It also records project-specific regression watchpoints and all reviewed commit SHAs. No runtime test suite was executed and no upstream implementation source was modified in this pass. The review is documented in [REGRESSION_AUDIT_50_COMMITS_2026-12-28.md](REGRESSION_AUDIT_50_COMMITS_2026-12-28.md). This review does not change the ZIP-source import counters or certify runtime behavior.


## Supplemental regression batch 2 (2026-12-28)

A further 50 upstream commits (five per ranked project) were reviewed, bringing the two documented commit samples to 100. One P3 source-level issue was recorded in ZeroDrag: Gemini and Anthropic loopback URL helpers classify hostnames by string prefix and can mistakenly disable configured HTTP proxies for remote hostnames beginning with localhost or 127.0.0.1. Regression cases and all reviewed commit SHAs are in [REGRESSION_AUDIT_BATCH_2_50_COMMITS_2026-12-28.md](REGRESSION_AUDIT_BATCH_2_50_COMMITS_2026-12-28.md). No runtime tests or upstream source fixes were performed; ZIP source-import counts remain unchanged.

 
## Supplemental regression batch 3 (2026-12-28)

A third 50-commit sample (five per ranked project) brings the three documented samples to 150 unique upstream commit SHAs. Batch 3 adds F-04/P3: the ZeroDrag Windows UIA worker can continue without confirmed Job Object process supervision if Job Object creation/configuration or process assignment fails. F-01, F-02 and F-03 remain open in the current upstream source snapshots. Four source-level findings are now tracked across the three reports (two P2, two P3). The sample register, current-source blob SHAs, scope caveats and platform-test limitations are in [REGRESSION_AUDIT_BATCH_3_50_COMMITS_2026-12-28.md](REGRESSION_AUDIT_BATCH_3_50_COMMITS_2026-12-28.md). No runtime tests or upstream source fixes were performed. ZIP source-import counters remain unchanged.


## Finding reproduction and remediation follow-up (2026-12-28)

F-01 was reproduced with a minimal Node harness: a current-PID stop marker created before watcher activation was deleted at watcher startup and never delivered. F-03 was reproduced with the current hostname-prefix predicate: remote-looking authorities `localhost.attacker.example` and `127.0.0.1.attacker.example` were both classified as loopback. These are logic reproductions, not runs of the upstream application/test suites. F-02 thread creation failure and F-04 Job Object failure remain source-confirmed but NOT RUN because the required failure injection is Windows-specific. The new report contains precise remediation strategies, regression test cases and suggested upstream test commands: [FINDING_REPRODUCTION_AND_REMEDIATION_2026-12-28.md](FINDING_REPRODUCTION_AND_REMEDIATION_2026-12-28.md). No upstream implementation code was changed; ZIP source-import counts are unchanged.


## Upstream patch proposals for F-01 to F-04 (2026-12-28)

The follow-up proposal records scoped remediation and regression-test plans for all four findings. F-01: arm the stop watcher before PID publication. F-02: propagate Escape watcher creation failure and gate SessionHandle publication on readiness. F-03: replace hostname-prefix checks with a shared parsed-URL loopback classifier. F-04: make Job Object creation/configuration/assignment and stdout-reader startup mandatory, with child cleanup on failure. The F-04 proposal also documents the remaining spawn-before-assignment race and the stronger suspended-process launch needed for a strict guarantee. These are proposals only; no upstream source was changed and no upstream test/build was run. See [UPSTREAM_PATCH_PROPOSALS_F01_F04_2026-12-28.md](UPSTREAM_PATCH_PROPOSALS_F01_F04_2026-12-28.md).


**Finding status register:** F-01, F-02, F-03 and F-04 are now **PATCH PROPOSED**: remediation and regression-test plans are documented, but upstream source remains unchanged. None is marked PATCHED or FIX VERIFIED. The Windows-specific failure-injection tests for F-02 and F-04 remain NOT RUN.


## F-01 concrete patch staged for upstream application (2026-12-28)

A focused unified-diff patch for Opendive's stop-marker startup race is staged on the separate [Personal-SkyDive review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/opendive-f01-stop-watcher-race/upstream-patches/opendive). The patch includes watcher-before-PID ordering, before-quit watcher disposal and two regression tests (immediate stop request after PID publication; watcher cleanup on PID-publication failure). A minimal Node semantic harness passed 2/2 checks and diff hunk counts were validated. GitHub denied creation of a branch in BOT-HARI-01/opendive (HTTP 403), and runtime network/DNS prevented cloning it, so the upstream TypeScript build and test suite remain NOT RUN. No upstream code was changed; F-01 status remains PATCH PROPOSED.

The staged F-01 patch was additionally checked against fresh upstream file contents: all seven old-side patch hunk contexts matched, and all seven hunk counts were valid. This is not a full local git apply, TypeScript build or upstream runtime test; those remain pending because the integration cannot create an upstream branch (403) and the runtime could not resolve github.com for cloning.


## Reproducible import inventory and verifier

The canonical ten-row archive/version/license/count table is in [SOURCE_INDEX.csv](SOURCE_INDEX.csv). Run [verify-source-import.ps1](../scripts/verify-source-import.ps1) from Windows PowerShell to check the 10 source-tree counts, the project audit sidecars, the source-index totals and the binary manifest. This verifier performs no application builds or runtime tests.


## Ten-repository implementation audit batch 1 (2026-12-28)

A new focused implementation audit reviewed safety, permissions, local bridges, network endpoint classification and worker lifecycle across all ten imported projects. It re-confirmed F-01 (Opendive stop-marker startup race), F-02 (Freefall Escape watcher spawn failure ignored), F-03 (ZeroDrag loopback hostname-prefix false positives), and F-04 (ZeroDrag UIA worker can return without confirmed Job Object and reader-thread setup). The current upstream source blob identifiers, per-project observations, risk/watchpoint distinctions and next regression tests are recorded in [TEN_REPOSITORY_IMPLEMENTATION_AUDIT_BATCH_1_2026-12-28.md](TEN_REPOSITORY_IMPLEMENTATION_AUDIT_BATCH_1_2026-12-28.md), with machine-readable coverage in [SAFETY_REGRESSION_MATRIX_2026-12-28.csv](SAFETY_REGRESSION_MATRIX_2026-12-28.csv).

Positive controls documented include Valen's protected local bridge and safety floor, ThinkFlow's scoped per-run authorization/confirmation system, LocalDive's stop/pause and high-risk policy, and elreco OpenDive's stdio MCP lifecycle with expiring observations and explicit stop invalidation.

Focused test outcomes in this batch: ThinkFlow confirmation/action-gate tests 488 passed; LocalDive safety tests 550 passed in an isolated run with temporary stubs for unrelated optional imports; F-01 semantic harness 3 passed. Elreco's custom-gateway suite was blocked before assertions because eventsource-parser was unavailable. Full project suites and native Windows failure-injection tests remain unrun. No upstream repository was modified.

The prior source import counters are unchanged: 3,953/3,953 source paths remain present. The 296 pre-existing paths have not yet been byte-hash reconciled against their original ZIP members because the original ZIP archive bytes were not available in the current Library search results.


## Source archive integrity tooling (2026-12-28)

Added a read-only ZIP-to-manifest/source reconciliation utility at `scripts/reconcile_source_archives.py`, with 14 regression tests at `scripts/tests/test_reconcile_source_archives.py`. The tool checks original archive members against the pre-annotation SHA-256 values in each `FILE_AUDIT.csv`, compares imported files after removing only the inserted audit header in memory, and validates intentionally omitted binary assets against the binary asset manifest. It rejects traversal and symlink paths and never extracts or edits repository source files. The 14 tests pass locally, including mismatch detection and a check that an existing differing local file remains untouched.

Usage and status definitions are documented in [SOURCE_ARCHIVE_RECONCILIATION.md](SOURCE_ARCHIVE_RECONCILIATION.md). The original ZIP bytes are not available in the current working files, so the reconciler has not yet been run against the ten real archives. The 296 pre-existing paths therefore remain explicitly **unreconciled**, rather than being reported as matching.


## F-02 Freefall Escape watcher remediation (2026-12-28)

The dedicated Escape polling thread's spawn result remains ignored in the live upstream source. A concrete patch proposal is staged on the Personal-SkyDive review branch `patches/freefall-f02-escape-watcher-failure`. The proposed change returns startup errors from `spawn_worker`, requires a bounded readiness handshake after an initial physical-Escape sample, retains an RAII watcher owner in `SessionHandle`, cleans up on timeout or later session-thread spawn failure, and propagates the error through Tauri setup. Four Rust regression tests are included in the diff. The detailed report is [F02_FREEFALL_ESCAPE_WATCHER_PATCH_2026-12-28.md](F02_FREEFALL_ESCAPE_WATCHER_PATCH_2026-12-28.md).

Validation: five Node semantic tests passed; both patch hunks match exact contiguous old-side context in the current fetched upstream files and their unified-diff line counts are consistent. Rust/Cargo tests, complete clone-based git apply validation, and native Windows failure injection remain unrun. Upstream repository permission is read-only; no third-party source was changed. F-02 remains PATCH PROPOSED, not FIX VERIFIED.


## F-03 ZeroDrag parsed loopback URL patch staged (2026-12-28)

The live Gemini and Anthropic provider implementations were re-fetched from ZeroDrag `main`. Both still use raw string-prefix predicates for local-host proxy bypass, so remote hostnames beginning with `localhost` or `127.0.0.1` are false positives. A concrete unified-diff proposal now replaces those duplicated checks with one shared `url::Url`/parsed-host classifier, restricts the classification to HTTP, defines the `.localhost` suffix policy, and rebuilds the provider HTTP client when `with_base_url` changes. The proposal also adds a table-driven Rust regression test and a direct `url` dependency (already present in the lockfile transitively).

The patch, apply notes and Node harness are staged on [`patches/zerodrag-f03-parsed-loopback-url`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f03-parsed-loopback-url). Seven Node harness tests passed; all eight hunk counts and all eight old-side source contexts match the freshly fetched upstream blobs. Rust/Cargo execution, complete-checkout `git apply --check`, and actual proxy-environment integration remain NOT RUN. GitHub permissions on `GeekLuffy/ZeroDrag` are read-only, and no upstream source was modified. F-03 remains **CONFIRMED OPEN; PATCH PROPOSED**. See [F03_ZERODRAG_PARSED_LOOPBACK_URL_PATCH_2026-12-28.md](F03_ZERODRAG_PARSED_LOOPBACK_URL_PATCH_2026-12-28.md).


## F-04 ZeroDrag UIA worker supervision — historical incremental patch (superseded)

The first review branch made Job Object creation/configuration and post-spawn assignment mandatory, added a child rollback guard and checked reader startup, but retained a `Command::spawn()`-before-assignment interval. It is kept as historical incremental hardening only. **It is superseded for strict-launch use** by the atomic Job List proposal documented below and in [F04_ZERODRAG_ATOMIC_JOB_LIST_LAUNCH_2026-12-28.md](F04_ZERODRAG_ATOMIC_JOB_LIST_LAUNCH_2026-12-28.md).

## F-04 strict ZeroDrag UIA worker launch staged (2026-12-28)

The earlier incremental proposal still allowed the worker's initial code to run between `Command::spawn()` and `AssignProcessToJobObject`. A stronger proposal is now staged on [`patches/zerodrag-f04-atomic-job-list-launch`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-atomic-job-list-launch). It creates the worker with `CREATE_SUSPENDED` and `PROC_THREAD_ATTRIBUTE_JOB_LIST`, verifies membership with `IsProcessInJob`, starts the stdout reader, and calls `ResumeThread` last. It uses `PROC_THREAD_ATTRIBUTE_HANDLE_LIST` for the three child stdio handles and adds the corresponding Win32 Security/Pipes features.

Eight semantic launch-contract scenarios passed in the validation pass. Both diff hunk counts and exact old-side source contexts match the fresh upstream blobs. The companion Node test harness is staged but was not run through `node --test`; complete-checkout apply validation, Rust compilation/Cargo tests and native Windows tests remain NOT RUN. A process-wide handle-inheritance concurrency caveat is documented: any other concurrent process launchers must use explicit handle lists or a shared synchronization policy. GitHub upstream permission remains read-only, and no ZeroDrag source was modified. See [F04_ZERODRAG_ATOMIC_JOB_LIST_LAUNCH_2026-12-28.md](F04_ZERODRAG_ATOMIC_JOB_LIST_LAUNCH_2026-12-28.md). The earlier incremental F-04 branch is historical and is superseded for strict-launch use.

### F-04 strict-launch second source/API review (2026-12-28)

The atomic Job List proposal received a further source-level correction pass. The PROCESS_INFORMATION type is now imported from Win32::System::Threading, partial CreatePipe output handles are closed on failure, and worker teardown avoids an unbounded reader-thread join (it joins only if already finished; otherwise it detaches after job teardown). The application entry point was checked: --uia-worker is parsed and routed to run_uia_worker_stdio(), matching the new CreateProcessW arguments.

The final proposal now has 11 declared tests in its companion Node harness (not run through node --test), while eight semantic launch-contract scenarios passed in the separate in-session JavaScript validator. Both exact source blocks match the latest fetched upstream blobs, with consistent hunk counts: Cargo 47 → 49, UIA 113 → 456. Rust formatting/compilation, full checkout apply, Cargo tests and native Windows validation remain NOT RUN.
### F-04 process-launcher surface review

A further GitHub code-search pass returned no additional direct Win32 CreateProcessW/CreateProcessA call sites. It did return standard-library and Tokio process-launch paths across app configuration, PowerShell integration and Explorer actions. This narrows the apparent cross-launcher inheritable-handle race, but is not proof of absence: a complete local checkout scan for raw CreateProcess/FFI wrappers and inherited-handle launchers is still required. The strict proposal continues to document the HANDLE_LIST concurrency caveat until that scan and Windows validation are complete.


## F-05 ZeroDrag PowerShell abort-awareness finding (2026-12-28)

Fresh source review of `crates/zerodrag-win/src/input.rs` found that `RunPowershellSafe` awaited `tokio::time::timeout(..., command.output())` directly. The same injector's `interruptible()` helper checks `SafetyHookState::is_aborted()` and physical `user_takeover` every 30 ms, but the PowerShell branch did not use it. Therefore an active PowerShell command could continue despite double-Esc, Stop or user takeover until it exited or reached its five-second timeout.

Positive controls remain in place: `SafetyGate` unconditionally requires confirmation for `RunPowershellSafe`, including Turbo; the app stores the exact pending command line under an action ID and awaits a physical F8 approval sequence. This is not a confirmation bypass.

A patch is staged on [`patches/zerodrag-f05-powershell-abort-aware`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f05-powershell-abort-aware). It routes the PowerShell output future through `interruptible()`, retaining `kill_on_drop(true)` for the direct child, and adds a Rust Stop-interruption test. Both patch hunks match the live upstream source at exact offsets and have consistent line counts; three in-session semantic cancellation scenarios passed. The committed Node harness declares seven tests but was not run through `node --test`; Rust/Cargo and native Windows tests remain NOT RUN.

**Residual limitation:** Tokio's child-drop kill setting does not promise descendant process-tree termination. A confirmed PowerShell script can start a child process that outlives the PowerShell host. Follow-up hardening should run PowerShell inside a kill-on-close Job Object using a suspended/atomic Job List launch. F-05 remains **CONFIRMED OPEN; PATCH PROPOSED** until upstream application and Windows tests pass. See [F05_ZERODRAG_POWERSHELL_ABORT_AWARE_2026-12-28.md](F05_ZERODRAG_POWERSHELL_ABORT_AWARE_2026-12-28.md).


## F-06 ZeroDrag MCP in-flight cancellation finding (2026-12-28)

The MCP handler shares the global `SafetyHookState`, captures `abort_gen()` before each `tools/call`, and checks the generation after `execute_tool`. However, the original handler awaited the entire tool future without selecting against Stop. Workspace requests have a 15-second HTTP timeout, so an allowed Gmail draft or Sheets write can remain in flight after Stop until completion/timeout; only then does the handler respond "Aborted". Workspace writes are still limited to Drive/Background plus Turbo because the MCP stdio client cannot provide an interactive confirmation flow. This is a cancellation responsiveness gap, not an authorization bypass.

The F-06 proposal stages an `await_with_abort` wrapper polling the shared abort flag/generation every 30 ms and drops the pending tool future on Stop. A Rust Drop-guard test and normal-completion test are included. The three diff hunks match exact upstream source contexts and have valid counts (10→38, 8→16, 5→48); three in-session semantic scenarios passed. The committed Node harness declares eight tests but has not run with `node --test`; Cargo/build/live API tests remain NOT RUN.

**Remote side-effect caveat:** dropping an HTTP future does not undo a Google API operation already accepted by the service. The remote result may be uncertain if it committed before the client observed Stop. F-06 remains **CONFIRMED OPEN; PATCH PROPOSED**. See [F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md](F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md).


## ZeroDrag MCP metadata / policy alignment — positive control (2026-12-28)

The current nine-tool MCP surface was cross-checked between tool annotations and `execute_tool`'s runtime read-only whitelist. All six read-only tools advertise `readOnlyHint: true`, and all three mutators advertise false. The other boolean hints align with the operation classes: broad desktop action is destructive/non-idempotent; Gmail draft creation is mutating/non-idempotent but draft-only; Sheets range update is destructive and idempotent for an identical replacement payload; Workspace calls are open-world. Runtime controls also enforce read-only Guide/Dry-Run, SafetyGate checks for fast actions, and Drive/Background + Turbo for workspace writes. No present metadata/enforcement mismatch was identified. Source-level only; Rust tests/build were not run. See [ZERODRAG_MCP_POLICY_METADATA_REVIEW_2026-12-28.md](ZERODRAG_MCP_POLICY_METADATA_REVIEW_2026-12-28.md).


## F-06 ZeroDrag MCP in-flight cancellation finding (2026-12-28)

The live `crates/zerodrag-app/src/mcp.rs` captures abort generation for each MCP `tools/call`, invokes `execute_tool` with a direct `.await`, and only checks `is_aborted()/abort_gen()` after the operation completes. Therefore Stop/double-Esc during an async MCP tool does not drop its pending future. This is most visible for Google Workspace network tools, whose shared reqwest client has a 15-second timeout. Workspace writes remain correctly restricted to Drive/Background plus Turbo (no interactive confirmation is possible from stdio), Gmail creates drafts only, and Sheets writes use RAW input.

A patch is staged on [`patches/zerodrag-f06-mcp-inflight-abort`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f06-mcp-inflight-abort). It adds a 30 ms abort-aware wrapper around the in-flight tool future, checks both abort flag and generation, and adds Rust tests for dropping pending work and preserving normal completion. All three old-side patch hunks match live upstream exactly and counts are consistent (10→38, 8→16, 5→48); three in-session semantic scenarios passed. The committed Node harness declares eight tests but was not run with `node --test`; Rust/Cargo/native and deterministic HTTP tests remain NOT RUN.

**Remote-write limitation:** dropping the client future cannot roll back a Gmail/Sheets write already accepted remotely. MCP gets a local "Aborted" result, but remote outcome can be uncertain. The MCP path does not currently set `agent_driving`, so the patch does not claim physical-takeover cancellation; scope is Stop/double-Esc. No upstream source was modified. See [F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md](F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md). Status is **CONFIRMED OPEN; PATCH PROPOSED**.


## F-07 Linux headless MCP safety-hook startup finding (2026-12-28)

Linux `require_hooks()` logs a warning and returns `None` when it cannot establish the global keyboard source. That can be acceptable for the GUI, which retains an on-screen Stop button, but `run_mcp()` is a headless stdio process. It originally ignored the optional hook result and continued after resolving Drive/Background/Guide mode. The Linux hook source can fail when no usable physical evdev device can be opened and no X11 fallback is available (for example, Wayland without physical keyboard-device permissions). Drive/Background can still authorize mutating MCP operations, so the headless process can run without its intended global Stop/double-Esc hook.

A patch is staged on [`patches/zerodrag-f07-mcp-requires-linux-hooks`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f07-mcp-requires-linux-hooks). It moves hook setup after mode resolution and makes Linux Drive/Background exit with status 1 if hooks cannot start; Guide/Dry-Run remain read-only and can start without hooks. Windows fail-closed behavior and GUI fallback remain unchanged. Three source hunks match the current upstream exactly; eight in-session mode-policy scenarios passed. The committed Node harness declares eight tests but has not been run with `node --test`; Rust/Cargo and Linux/Wayland runtime tests remain NOT RUN. No upstream source was modified. See [F07_ZERODRAG_MCP_LINUX_HOOKS_REQUIRED_2026-12-28.md](F07_ZERODRAG_MCP_LINUX_HOOKS_REQUIRED_2026-12-28.md). Status: **CONFIRMED OPEN; PATCH PROPOSED**.


## F-08 Valen bridge token-strength enforcement (2026-12-28)

Current live upstream `Valen-Team/open-skydive` main (package version 0.6.7) defines `TOKEN_PATTERN = /^[\\x21-\\x7e]{32,256}$/` for discovery records, but the shared `createBridgeHttpServer()` only rejects empty tokens. Explicit `SKYDIVE_MCP_TOKEN` values reach this same validator, and `desktop/private-bridge.mjs` delegates to the same core, so the HTTP and private IPC runtime paths accept weak non-empty environment tokens. Documentation tells users to generate a 32-byte random token, but this contract is not enforced.

A review patch is staged on [`patches/valen-f08-strong-env-bridge-token`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/valen-f08-strong-env-bridge-token). It reuses TOKEN_PATTERN at the shared server boundary and adds regression tests for short, overlong, whitespace/control-character and environment-supplied tokens, plus the 32/256 boundaries. Both patch hunks match live upstream source exactly; eight in-session token examples passed the semantic pattern check. The Node harness declares four tests but was not run with `node --test`; upstream `npm test`, formatting and OS integration were not run. Priority P3: configuration hardening for explicitly selected environment credentials on a loopback service, not a default-token vulnerability. No upstream source changed. See [F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md](F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md).

## OpenDive (elreco) MCP lifecycle second review (2026-12-28)

Current upstream main was re-reviewed against the imported v1.11.6 snapshot. The stdio MCP server creates no network listener, permits one in-flight tool request, validates strict bounded action schemas, requires a current one-use UUID observation, expires it after 30 seconds and invalidates it on Stop. MCP request cancellation reaches the same Stop function; closing the server stops the desktop task and closes the app adapter. Resume asks for fresh local permission and never restores a screenshot or replays an action.

The local Electron adapter requires explicit consent for screenshot sharing. While an MCP task is active, the Guard overrides the user's ordinary review preference to all and the shared action batch sets requireReview for MCP. Click/type and other reviewed actions therefore retain the local approval UI even if ordinary desktop review is automatic. Launch has an explicit review callback and scroll has an MCP-specific confirmation. Three upstream MCP unit tests cover schema/stale/one-use behaviour, local and remote Stop, declined approval/error redaction, and overlapping requests with no late screenshot. A real stdio smoke script verifies startup, tool catalog and paused-state refusal. These tests were inspected but NOT RUN in this review. The 30-second expiry and disconnect during desktop_act should receive explicit runtime coverage. No new defect promoted. See OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md.
## Windows Skydive network binding and authorization second review (2026-12-28)

Current upstream main was re-reviewed. The custom hostname resolver chooses one IPv4 loopback or active-adapter address, and `serve_desktop()` binds that numeric address directly. There is no second hostname resolution at listener start or connection time, so the earlier DNS-rebinding concern is not supported by the source. Explicit wildcard `0.0.0.0` binding derives Host authorization from each accepted socket's actual destination IP/port. The bridge also rejects Origin headers and compares a persisted per-install 32-byte random bearer token in constant time. MagicDNS publication is tied to the exact adapter IP in Tailscale status.

Existing network tests cover custom address syntax, DHCP updates and MagicDNS matching; HTTP tests cover loopback Host, wildcard destination Host, MagicDNS name/port, bad tokens, Origin and no unauthorized dispatch. These source tests were inspected but NOT RUN; native Windows adapter/DNS/ACL tests were not run. No new defect promoted. See [WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md](WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md).
## ThinkFlowLab/openSkydive Authorizer and Python execution second review (2026-12-28)

Fresh source review confirmed the end-to-end chain: driver.run_step → code_check.check → per-run Authorizer → final before_dispatch → code_loop.limited. Gate checks mode, scope, background-input policy and confirmation; the Authorizer tracks holds/withdrawals and revalidates immediately before dispatch. CodeCheck whitelists syntax/imports and refuses dynamic execution, introspection, file/native access, threads and subprocess escapes. `limited()` bounds input calls to 15 seconds and read calls to 60 seconds, cancels on Stop/Pause, requests a driver reset and drains the pending call. Worker reset is retried and unconfirmed state is exposed to the user/model.

Reset-failure nuance is explicit: Guide/Dry-Run are withheld when a reset remains unconfirmed, while Act mode can continue after the retry with a fresh authorization path. Existing tests assert this. The remaining high-value integration test is a real-driver proof that an old worker task cannot dispatch input in a later Act call after a failed/late reset. Current live upstream Python tests were inspected but NOT RUN. The earlier 488 focused tests pass only on the imported captured snapshot. No new confirmed defect promoted. See [THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md](THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md).
## LocalDive KillSwitch, policy and MCP consent second review (2026-12-28)

Current upstream LocalDive v0.3.0 was re-reviewed across KillSwitch, SafetyPolicy, API, session duplex/backend, MCP, input actuator and tests. Slow provider/model calls wrapped in KillSwitch.during() cannot be killed, so late replies are discarded; the session keeps a cancelled request active and blocks the next until its backend worker ends, preventing a reset/new-task overlap. MCP uses a desktop lock and waits for the shielded worker to exit before releasing it. Input holds are tracked and released in finally; hard Stop is checked while keys/buttons are held.

SafetyPolicy judges the action/control/target/foreground app. Payments, password/payment fields and card numbers remain confirmation-required even under yolo; recognized system permission/password dialogs are forbidden even under yolo. The MCP --allow-risky path cannot turn an always-confirm action into silent approval: without overlay its `_NOT_REQUIRED` callback raises ConfirmationUnavailable when the sensitive step asks; with overlay it asks locally. MCP run_task has a disclosed one-time goal-scoped elicitation that accepts the risky/low-confidence confirmations for that stated goal without repeated prompts. This is a broader batch-consent model than per-action MCP calls; deployments requiring separate approval at each sensitive step should use direct tools or request a dedicated sensitive-step prompt. No new confirmed defect promoted.

Current upstream tests were inspected but NOT RUN. The earlier 550/550 safety test result is from the captured import snapshot with optional dependency stubs, not current upstream. Highest-value new test: run_task with `--allow-risky` must still refuse a payment/password action without overlay/elicitation; also prove goal-level acceptance and describe its scope. See [LOCALDIVE_SAFETY_KILLSWITCH_MCP_REVIEW_2026-12-28.md](LOCALDIVE_SAFETY_KILLSWITCH_MCP_REVIEW_2026-12-28.md).
## OpenSky custom gateway, proxy and OS-permission second review (2026-12-28)

Live upstream OpenSky v0.9.19 was reviewed across gateway URL parsing, provider credentials, connection requests, system proxy routing and permissions. The custom gateway uses WHATWG URL parsing, rejects credentials/query/fragment/whitespace, permits HTTP only for parsed loopback/private address classes, and binds the saved secret to the normalized root. A root change clears its key and auto-listening. Key verification and server requests reject redirects. Provider credential metadata exposes no key values; helper processes receive a filtered environment.

The proxy resolver is per-destination with a timeout that preserves current settings, and the test suite includes simultaneous destinations using different routes. Permissions query macOS system status, treat GNOME portal input as `test`, return `help` for unsupported Wayland, check Hyprland/X11 tools and mark Windows standard-app-only input separately from elevated windows. Current custom-gateway, proxy, onboarding and GNOME tests were inspected but NOT RUN. No new defect promoted. See [OPENSKY_GATEWAY_PROXY_PERMISSIONS_REVIEW_2026-12-28.md](OPENSKY_GATEWAY_PROXY_PERMISSIONS_REVIEW_2026-12-28.md).
## Jiwa gateway and platform-permission second review (2026-12-28)

Current upstream Jiwa v0.9.5 was reviewed across gateway URL normalization, provider credentials, connection checks and OS permissions. It retains the parsed URL policy from OpenSky: plain HTTP only for loopback/private/local address classes, URL credentials/query/fragment rejected, remote gateway HTTPS required, and saved custom keys bound to the normalized root. Root changes clear the key and auto-listening; connection checks reject redirects.

Jiwa does not contain the newer OpenSky `app/proxy.js` layer, so proxy-specific findings from OpenSky do not apply. Its permission vocabulary is version-specific: macOS uses real TCC/Accessibility status plus a bundle-ID-scoped OldAccess repair; GNOME uses a portal test state; unsupported Wayland reports help; Hyprland/X11 check helper tools; Windows labels standard-app input ready but explicitly excludes elevated windows, and microphone/screen remain test states. Current custom-gateway, connections, onboarding and GNOME tests were inspected but NOT RUN. No new defect promoted. See [JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md](JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md).
## Ten-repository second-pass status consolidation (2026-12-28)

A single status report consolidates the second-pass review of all ten projects, F-01 through F-08, review-branch patch status, historic captured-snapshot test results, in-session semantic/source-context checks and remaining NOT RUN validation. It records which findings have proposals, which projects have positive-control reviews, and explicitly states that no third-party upstream source was changed. F-04 incremental patch is historical; the atomic suspended-process proposal is the current strict-launch proposal. See [SECOND_PASS_AUDIT_STATUS_2026-12-28.md](SECOND_PASS_AUDIT_STATUS_2026-12-28.md).

## Jiwa action-approval and secret-handling second review (2026-12-28)

The current upstream desktop dispatcher calls `Guard.before()` before eligible input and `Guard.after()` for visible-effect verification. Stop/cancel aborts the guard controller, resets the observation and increments the task epoch. Approval is bound to the active app/window, exact accessibility target and captured frame; after consent the dispatcher rechecks cancellation, app/window and the target/frame before dispatch. Approved-target changes are refused, uncertain native presses are not retried as pointer clicks, and repeated unverified clicks are blocked.

Intent policy requires request-scoped permission for send/pay/delete/upload/grant/run consequences. Locally detected risk is additive and cannot be cleared by the model's supplied effect. In hands-free mode, an explicitly requested non-permanent delete may go to Trash without a separate prompt; permanent deletion and other irreversible consequences still ask. Default review mode is `never` (an explicit hands-free product choice); `all` remains available for users who want every action reviewed.

Passwords, OTPs, PINs, card numbers, Aadhaar and PAN are handed back to the user rather than typed; focused secure fields are also detected via the native accessibility layer. README warns that consequence detection can fail and asks users to type passwords/codes themselves. The control-guard regression tests cover exact target/window binding, approval invalidation, no retry of failed/uncertain clicks, stale/late observation handling and sensitive workflow overrides. These live upstream tests were inspected but NOT RUN. No new defect promoted. Native UI coverage remains required for elevated Windows windows, secure-field detection and unfamiliar/unlabelled irreversible controls. See [JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md](JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md).


## Batch 1 verification update — 2026-12-28

The staged F-01, F-02 and strict F-04 proposals were rechecked against live default-branch source. All 11 old-side diff hunk contexts matched the corresponding upstream files and all hunk counts were consistent. An independent local Node.js contract-model suite passed 16/16 cases across the three findings. A new read-only patch-context validator was added, with five Python unit tests passing. Python bytecode compilation also passed.

These results are additional deterministic model/tooling evidence only. They do not constitute application builds, upstream test-suite results or native Windows verification. F-01, F-02 and F-04 remain PATCH PROPOSED. No third-party upstream repository was modified.

See [Batch 1 live-source recheck](BATCH_1_LIVE_SOURCE_RECHECK_2026-12-28.md), [patch-context validator](../scripts/validate_patch_contexts.py), [validator tests](../scripts/tests/test_validate_patch_contexts.py) and [Batch 1 contract models](../scripts/tests/batch1_contract_model.test.mjs).


## Batch 2 verification checkpoint — ZeroDrag F-05/F-06/F-07 (2026-12-28)

The three staged ZeroDrag proposals were rechecked against current upstream source. All eight diff hunks matched their exact old-side source context and had consistent line counts. A local deterministic Node.js contract-model suite passed 17/17 cases.

The review also recorded two material limitations: F-05's proposed Rust test exercises the interruptible future but does not launch a real PowerShell process or prove descendant cleanup; F-06 cancellation cannot roll back a remote Gmail/Sheets write already accepted by the service. F-07's Linux X11 fallback provides Escape/Right Ctrl state but no physical F8 approval; the MCP path refuses actions that require interactive confirmation.

These are source-compatibility and model-test results, not Rust/Cargo or native platform passes. All three findings remain PATCH PROPOSED, and no upstream third-party source was modified.

- [Batch 2 revalidation report](docs/BATCH_2_ZERODRAG_CANCELLATION_LINUX_HOOKS_2026-12-28.md)
- [17-case deterministic contract suite](scripts/tests/batch2_zerodrag_contracts.test.mjs)


## Batch 3 verification checkpoint — F-03 and F-08 (2026-12-28)

The current ZeroDrag and Valen upstream files were re-fetched. F-03's eight patch hunks match exact source contexts; F-08's revised three-file patch has three of three matching hunks. F-08's Personal-SkyDive review branch now includes a direct private-IPC short-token rejection regression in tests/ipc.test.mjs, in addition to the HTTP/controller regression.

A local deterministic Node.js contract-model suite passed 18/18 cases covering parsed loopback URL policy, proxy-client reconfiguration, token boundaries, whitespace normalization, and the shared HTTP/private-IPC token policy. The discovery validator and runtime guard both apply TOKEN_PATTERN to token.trim(), so leading/trailing whitespace normalization is consistent; embedded whitespace remains rejected.

These results are source-compatibility and model-test evidence only. Rust/Cargo, upstream Node suites, full-checkout patch application and native multi-user/platform validation remain NOT RUN. F-03 and F-08 remain PATCH PROPOSED; no third-party upstream source was modified.

- [Batch 3 revalidation report](docs/BATCH_3_URL_AND_BRIDGE_TOKEN_2026-12-28.md)
- [18-case deterministic contract suite](scripts/tests/batch3_url_and_bridge_token_contracts.test.mjs)


## Batch 4 positive-control revalidation — 2026-12-28

The six positive-control repositories were re-fetched and reviewed with their focused test files: OpenSky, Windows Skydive, ThinkFlow, LocalDive, OpenDive/elreco and Jiwa. No new confirmed defect was promoted. The source review verified gateway/credential/proxy boundaries, network binding and bearer authorization, final dispatch checks and worker reset, MCP goal-scoped consent and KillSwitch behavior, single-use MCP observations and Stop handling, plus stale-target approval revalidation.

The review also records three specific regression improvements: make ThinkFlow's optional computer-use reset integration a dedicated CI job; add a LocalDive allow_risky password/payment negative-path test; and add OpenDive fake-clock observation-expiry and in-flight Stop/disconnect tests. Current upstream project suites and native platform checks were inspected but not executed in this environment.

- [Batch 4 positive-control revalidation report](docs/BATCH_4_POSITIVE_CONTROL_REVALIDATION_2026-12-28.md)
- [Six-repository machine-readable test matrix](docs/BATCH_4_POSITIVE_CONTROL_TEST_MATRIX_2026-12-28.csv)


## Batch 5 regression-hardening proposals — 2026-12-28

Two test-only regression proposals are staged on separate Personal-SkyDive review branches. LocalDive R01 adds an MCP test proving that password-field typing and payment actions remain refused when `allow_risky=True` and the client cannot elicit approval; the test asserts no actuator input. OpenDive R02 adds deterministic 30-second observation-expiry coverage plus Stop/disconnect tests while `desktop_act` is in flight, including no replay of an uncertain action.

Both patch hunks were checked against the current live upstream test-file blobs: LocalDive 5→46 lines with exact context at line 1022; OpenDive 10→107 lines with exact context at line 128. These are patch-integrity checks only. The upstream Python and Node tests, patch application in writable forks, full suites and desktop smoke tests remain NOT RUN. No third-party source was modified.

The positive-control review also clarified two runtime gates: ThinkFlow intentionally permits a later Act call after a failed/unconfirmed reset retry (covered by `test_a_run_that_may_click_still_runs`), so a native driver test must prove old worker input cannot overlap the fresh authorization path; OpenSky's real global-proxy integration test skips unless `http.setGlobalProxyFromEnv` is available in the selected Node/Electron runtime.

- [Batch 5 regression-hardening proposals and validation limits](docs/BATCH_5_REGRESSION_HARDENING_PROPOSALS_2026-12-28.md)
- [LocalDive R01 review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/localdive-allow-risky-always-confirm-tests/upstream-patches/localdive)
- [OpenDive R02 review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/opendive-observation-expiry-inflight-stop-tests/upstream-patches/opendive)

## Batch 6 — ThinkFlow driver-backed MCP CI proposal (2026-12-28)

R03 is staged on [patches/thinkflow-driver-reset-ci-coverage](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/thinkflow-driver-reset-ci-coverage). It adds a CI step after the pinned computer-use setup to run `bridge/tests/test_code_loop_mcp.py`, and includes that test path in the `linux-remote-start` job selector. The purpose is to prevent the test module's `pytest.importorskip("computer_use_agent.connection")` guard from silently skipping the integration where CI already has the driver installed.

The local contract harness passed **5/5** checks; the patch has two structurally valid hunks and exact old-side context checks against upstream blobs at head `996823fbbc30996ec81050c121cf8740115e74bd`. The upstream test and workflow were NOT RUN or modified. R03 only enables existing cut/Pause/Stop integration tests; failed/late-reset overlap across a subsequent Act call remains a separate unverified native-driver requirement. Full details: [BATCH_6_THINKFLOW_DRIVER_CI_PROPOSAL_2026-12-28.md](BATCH_6_THINKFLOW_DRIVER_CI_PROPOSAL_2026-12-28.md).

