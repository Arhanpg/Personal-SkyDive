# Personal SkyDive — Windows-first Skydive alternative research

This repository compares ten open-source desktop agents from the ZIP archives supplied for the project. Each project is preserved in its own ranked directory, with its original README, project-level research, and file/function catalogues retained in the companion audited source bundles.


## Unified Personal-SkyDive product blueprint

The ten imported projects are research inputs for a new, unified Personal-SkyDive application. The proposed product combines a **Windows-first Tauri/Rust desktop agent**, a shared **React/TypeScript web console**, and an installable **iOS Home-Screen PWA** for supervising a paired desktop. The local desktop remains the authority for screen capture, OS permissions, approvals and input execution; the cloud/web/mobile layers cannot bypass its policy engine.

The product blueprint was accepted as the working baseline in [PR #5](https://github.com/Arhanpg/Personal-SkyDive/pull/5), merged into `main` on 2026-12-28. Phase 0 implementation and review materials are maintained in [`docs/PHASE_0/`](docs/PHASE_0/README.md).

- [Product blueprint and design direction](docs/PERSONAL_SKYDIVE_PRODUCT_BLUEPRINT.md)
- [Ten-project capability catalogue](docs/PERSONAL_SKYDIVE_CAPABILITY_CATALOGUE.md)
- [Product requirements and UX specification](docs/PERSONAL_SKYDIVE_PRODUCT_REQUIREMENTS.md)
- [Target architecture and trust boundaries](docs/PERSONAL_SKYDIVE_TARGET_ARCHITECTURE.md)
- [Technology stack decision record](docs/PERSONAL_SKYDIVE_STACK_DECISION_RECORD.md)
- [18-phase implementation roadmap](docs/PERSONAL_SKYDIVE_PHASED_IMPLEMENTATION_ROADMAP.md)
- [YouTube/Instagram MCP fallback integration contract](docs/SOCIAL_MCP_FALLBACK_INTEGRATION.md)
- [Feature-to-source traceability matrix](docs/PERSONAL_SKYDIVE_FEATURE_TRACEABILITY.csv)
- [Phase 0 product charter, threat model and baseline](docs/PHASE_0/README.md)
- [Phase 0 software requirements specification](docs/PHASE_0/SOFTWARE_REQUIREMENTS_SPECIFICATION.md)
- [Phase 0 test strategy and evidence plan](docs/PHASE_0/TEST_STRATEGY.md)
- [Phase 1 monorepo, toolchain and shared contracts](docs/PHASE_1/README.md)
- [Phase 1 monorepo layout](docs/PHASE_1/MONOREPO_LAYOUT.md)
- [Phase 1 toolchain baseline](docs/PHASE_1/TOOLCHAIN_BASELINE.md)
- [Phase 1 contract guide](docs/PHASE_1/CONTRACTS_GUIDE.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)
- [Phase 2 UX system and interaction prototype](docs/PHASE_2/README.md)
- [Phase 2 screen specification](docs/PHASE_2/SCREEN_SPECIFICATION.md)
- [Phase 2 design system](docs/PHASE_2/DESIGN_SYSTEM.md)
- [Phase 2 accessibility and responsive behavior](docs/PHASE_2/ACCESSIBILITY_AND_RESPONSIVE.md)
- [Phase 2 automated test strategy](docs/PHASE_2/TEST_STRATEGY.md)
- [Phase 2 requirement traceability](docs/PHASE_2/REQUIREMENT_TRACEABILITY.csv)
- [Phase 3 native desktop shell](docs/PHASE_3/README.md)
- [Phase 3 native IPC/capability boundary](docs/PHASE_3/NATIVE_IPC_AND_CAPABILITIES.md)
- [Phase 3 Windows developer setup](docs/PHASE_3/DEVELOPER_SETUP.md)
- [Phase 3 native shell test strategy](docs/PHASE_3/TEST_STRATEGY.md)

**Implementation and validation status:** Phase 0 and Phase 1 are merged. Phase 2 was merged through [PR #13](https://github.com/Arhanpg/Personal-SkyDive/pull/13); its verified CI included **20/20 Chromium browser tests and axe WCAG A/AA audits**. The Phase 3 Tauri native-shell implementation is in [PR #15](https://github.com/Arhanpg/Personal-SkyDive/pull/15), which remains open for mainline integration. The first CI run on the earlier PR head exposed a Rust formatting issue and a TypeScript navigation-icon type mismatch; both fixes are now committed on the branch and await a fresh run after mainline reconciliation. The native shell currently provides a least-privilege desktop lifecycle and read-only diagnostics only. It does not yet perform actual OS permission probes/prompts, screen capture, UI Automation, input injection, microphone capture, or local SQLite persistence. The Device setup screen is present, but its safe-start selection is session-only and its permission states remain `not_queried`. Manual Windows tray/WebView2 acceptance also remains outstanding. The Obscura browser provider is a separate experimental read-only adapter; it has not yet been built/launched or wired to the desktop permission broker, session/event store, or Boss-Agent, and is not marked HEALTHY/BOSS_READY.

- `apps/desktop/src-tauri/` contains the initial Windows-first Tauri shell, Rust-owned tray lifecycle, a single read-only diagnostics command and a narrow generated main-window capability. No capture/UIA/input command exists yet.
- The native shell remains deliberately unprivileged: permissions are `not_queried`, screen/UIA/input/microphone/browser adapters are `not_implemented`, and local DB/core network remain `not_initialized`.

## Current development foundation

- `apps/desktop/` and `apps/web/` are now runnable Vite/React shells sharing `packages/ui/`; the browser-based operator prototype is built in Phase 2.
- `packages/ui/` includes the design tokens, reusable accessible components, all operator screens, the thirteen-state session machine and synthetic redacted fixtures.
- `apps/web/` contains a responsive PWA manifest/icon and an app-shell service worker restricted to static assets; it does not cache JSON/API or task data.
- `packages/contracts/` holds JSON Schema v1, OpenAPI, fixtures and TypeScript mirrors. `crates/contracts/` and `services/control-plane/` contain Rust and Java mirrors.
- `toolchain.versions.json`, `rust-toolchain.toml`, `.nvmrc`, `.java-version` and the Gradle wrapper pin build tools and framework baselines.
- Phase 1 contract CI is merged. Phase 2 Linux/Windows typecheck and production builds, all five Phase 1 contract matrix jobs, Phase 0 documentation checks, PWA policy tests and the 20-case Chromium desktop/mobile regression suite passed on the verified PR head. Playwright screenshots/traces and the generated lockfile were uploaded as CI artifacts.
- The UI remains a synthetic prototype: no native desktop listener, OS capture/input, microphone, model provider, credential vault, cloud service or device pairing is started.

See [Phase 2 exit criteria](docs/PHASE_2/EXIT_CRITERIA.md) for the completed engineering gates and the remaining product-owner sign-off.

## Current repository structure

- `implementations/` — ten ranked implementation directories with all 3,953 readable text source-tree files committed under their original project-relative paths; project audit sidecars and prior Opensky batch reviews are retained.
- `docs/OPENAI_SKYDIVE_FEATURES.md` — the 20-point OpenAI Skydive capability benchmark.
- `docs/RESEARCH_NOTES.md` — repository research and ranking history.
- `docs/TEST_PLAN.md` — safe Windows test plan.
- `docs/IMPORT_AUDITED_SOURCES.md` — original local import-script instructions.
- `docs/FULL_SOURCE_IMPORT_REPORT_2026-12-28.md` — verified ten-project text-source import counts, commits, coverage and limitations.
- `docs/SOURCE_BINARY_ASSET_MANIFEST.csv` — SHA-256 inventory of 449 binary/non-UTF-8 assets not included in the text import.
- `scripts/push-audited-sources.ps1` — verifies and commits/pushes the imported source snapshots.

**Import status:** all ten readable source trees are now committed on `main`: 3,953/3,953 text source files. Ten project-level commits added 3,728 new paths; 296 already-present paths were preserved. The 449 binary/non-UTF-8 assets (292.39 MiB) remain inventoried but not uploaded; see the [binary asset manifest](docs/SOURCE_BINARY_ASSET_MANIFEST.csv) and [full import report](docs/FULL_SOURCE_IMPORT_REPORT_2026-12-28.md).

## Ranked implementations

| Rank | Project | Files in uploaded ZIP | Windows evidence / qualification |
|---:|---|---:|---|
| 1 | Opensky | 671 | Windows x64 installer documented; full cross-platform desktop assistant |
| 2 | Open Skydive (Valen Team) | 461 | Windows x64 installer documented; unsigned |
| 3 | Windows Skydive | 64 | Windows-native UIA/MCP control server, not a full assistant |
| 4 | openSkydive (ThinkFlowLab) | 1,017 | Windows installer documented; Tauri + Python bridge |
| 5 | localdive | 361 | Local-first, Windows support claimed |
| 6 | Freefall for Windows | 468 | Windows 10/11 community edition derived from Freefall |
| 7 | ZeroDrag | 145 | Windows 11/Linux; native Rust |
| 8 | OpenDive (elreco) | 592 | Cross-platform; uploaded license attribution needs review |
| 9 | Opendive (BOT-HARI-01) | 234 | GNOME Wayland is validated; Windows/macOS are experimental |
| 10 | Jiwa | 389 | Windows/macOS voice assistant; Hindi/English/Hinglish |

Detailed review notes are available for the first two snapshots: [Opensky](implementations/01-opensky/DETAILED_REVIEW.md) and [Open Skydive (Valen Team)](implementations/02-open-skydive-valen/DETAILED_REVIEW.md). These notes distinguish directly inspected modules from the remaining file-by-file semantic review.

All counts and platform notes were checked against the uploaded archives and their own README/manifests. The ranking is a research priority, not a runtime quality score.

## Source-first audit progress

The source import and the review batches are separate measures. A review batch is not a source-file count, and a source import does not imply that the project was built or runtime-tested.

| Rank | Implementation | Readable source paths tracked in Git | Readable source paths in bundle | Path coverage |
|---:|---|---:|---:|---:|
| 01 | Opensky | 515 | 515 | 100% |
| 02 | Open Skydive (Valen) | 395 | 395 | 100% |
| 03 | Windows Skydive | 51 | 51 | 100% |
| 04 | openSkydive (ThinkFlowLab) | 966 | 966 | 100% |
| 05 | localdive | 342 | 342 | 100% |
| 06 | Freefall for Windows | 447 | 447 | 100% |
| 07 | ZeroDrag | 123 | 123 | 100% |
| 08 | OpenDive (elreco) | 522 | 522 | 100% |
| 09 | Opendive (BOT-HARI-01) | 223 | 223 | 100% |
| 10 | Jiwa | 369 | 369 | 100% |
| | **Total** | **3,953** | **3,953** | **100%** |

The ten transfer bundles contained 4,024 readable text files: 3,953 files within the ten `source/` trees plus 71 audit-sidecar files. Ten project-level imports added 3,728 new paths; 296 paths already existed and were left unchanged. The 100% figure is path coverage: byte-for-byte equivalence of those 296 pre-existing blobs with the current ZIP members has not been certified. The current recursive Git tree is recorded in [the full import report](docs/FULL_SOURCE_IMPORT_REPORT_2026-12-28.md). The original 4,402-file catalogue also contains 449 binary/non-UTF-8 assets; those 449 assets (292.39 MiB) are individually inventoried by path, size, type and SHA-256 in [SOURCE_BINARY_ASSET_MANIFEST.csv](docs/SOURCE_BINARY_ASSET_MANIFEST.csv), but were not uploaded in this text-source batch.

This source import does not change the earlier OpenSky review checkpoints (batches 01–85) or the 150-commit cross-repository regression sampling. Those are audit/review records, not file-import counters. Existing upstream mismatch/provenance paths were preserved rather than overwritten. No upstream third-party repository was modified by this import.

## Source import and local reproduction

All ten readable source trees are now committed under `implementations/`. The original `scripts/push-audited-sources.ps1` and [import notes](docs/IMPORT_AUDITED_SOURCES.md) remain available for a local reconstruction or a separately reviewed asset-import pass. Do not rerun the original bulk importer over the populated tree without first checking its staging list and current Git status.

For coverage, project-level commit SHAs, retained pre-existing paths, and test limitations, see [FULL_SOURCE_IMPORT_REPORT_2026-12-28.md](docs/FULL_SOURCE_IMPORT_REPORT_2026-12-28.md). For omitted raster, audio, video, archive and other binary files, see [SOURCE_BINARY_ASSET_MANIFEST.csv](docs/SOURCE_BINARY_ASSET_MANIFEST.csv).

## Audit status

- 4,402 original files catalogued across the ten uploaded ZIPs; all 3,953 readable text source-tree files are now committed, with 449 binary/non-UTF-8 assets recorded separately.
- 3,093 readable source/config files received static audit comment headers in the packaged bundle.
- Each project bundle contains `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv` and `FUNCTION_AUDIT.csv`.
- The aggregate package reports Python AST parsing and JavaScript syntax checks after annotation. Those are syntax checks only, not runtime or security certification.
- Binary assets and non-UTF-8 payloads were catalogued but not modified in the bulk text import. The complete 449-entry manifest is committed at `docs/SOURCE_BINARY_ASSET_MANIFEST.csv`.
- Batches 75–85 focused test results: B75 125 passed; B76 39 passed and 1 runtime-dependent skip; B77 93 passed and 1 platform-dependent skip; B78 92 passed; B79 40 passed; B80 36 passed (28 workflow tests repeated from B79 and eight additional X11 tests); B81 58 bar-preview/preload tests passed. The B81 optional design suite could not start because Prettier was absent. Tests used mocked services, temporary directories, synthetic controls and simulated local X servers. No live provider, actual model inference, real X11/AT-SPI session or physical desktop input was used. Batch 82 is a source/audit checkpoint, not a full Electron build or complete Opensky test certification. Batch 83's 23 test files reported 227 TAP cases: 224 passed, three skipped on platform/version gates and zero failed. Static checks passed for the demo JavaScript, inline renderer script, Python, shell and C++17 assets. No full Electron build or video-render export was run. Batch 84's local test workspace reported 510 combined cases (508 passed, two skipped, zero failed): 460 TAP cases and 50 Python unit tests. The replacement `whisper-download.test.js` and `workflows.test.js` were not included in the initial runtime run; blocked Prettier/ASAR/GTK/PowerShell/WebSocket integration checks and all other limitations are listed in the Batch 84 report. Batch 85's nine focused JavaScript test files reported 66 TAP cases: 66 passed, zero skipped and zero failed. Syntax checks passed for 42 JavaScript files and the Python X11 fields fixture passed `py_compile`. Its Windows/X11 tests use fake windows and local synthetic servers; actual platform input, a real Xvfb/Tk GUI, local model download/build, provider requests and ASAR verification remain unrun.

## Licensing and safety

Keep upstream licenses and all copyright attributions intact. See `docs/SECURITY_REVIEW.md` for the OpenDive/Opensky provenance discrepancy, derivative-project notices, bundled Windows binaries and provider data-flow cautions. Do not add API keys or `.env` secrets.


## Internal capability quality and integration readiness
Personal-SkyDive is an internal browser/desktop automation substrate, not a product planned for external launch. Use [Internal Browser/Desktop Automation Substrate QA](docs/INTERNAL_AGENT_CAPABILITY_QA.md) to evaluate reliability, safety, resource use, interoperability and operator utility. The full commercial validation requirements apply to the target apps built using this ecosystem, not to this agent.


## Testing and quality gates

See [Scenario-based browser/desktop QA guide](docs/TESTING_GUIDE.md) for required scenarios, execution evidence, regression and phase-exit rules. The phase roadmap and [ecosystem testing governance](https://github.com/Arhanpg/BUSINESS-/blob/main/AGENT_TESTING_GOVERNANCE.md) are mandatory.


## Supplemental regression review

A separate commit-level review of **50 recent upstream commits across all ten implementations** was added on 2026-12-28. It records two source-level stop/safety reliability findings, project-specific regression watchpoints, the exact reviewed commit SHAs, and clear runtime-testing limitations: [50-commit regression audit](docs/REGRESSION_AUDIT_50_COMMITS_2026-12-28.md). This supplemental review does not change the ZIP-exact source-import counts above.


### Supplemental regression batch 2

A second commit-level sample reviewed 50 additional upstream commits (five from each ranked implementation), bringing the two documented samples to 100 reviewed commits. It records one source-level P3 network-routing finding in ZeroDrag and further regression watchpoints. This does not change the ZIP-exact source-import counters. See [batch 2 — 50-commit regression audit](docs/REGRESSION_AUDIT_BATCH_2_50_COMMITS_2026-12-28.md).

 
### Supplemental regression batch 3

A third sample reviewed 50 additional upstream commits (five per ranked implementation), bringing the three documented samples to **150 unique commit SHAs**. It records one additional P3 ZeroDrag UIA worker-supervision finding; the three earlier findings remain open on current upstream sources. The sample includes code-bearing, test-only, merge and documentation commits, and it explicitly notes that Freefall's sample window contains only one substantive code-bearing commit. No runtime tests or upstream implementation fixes were performed. ZIP source-import counters remain unchanged. See [batch 3 — 50-commit regression audit](docs/REGRESSION_AUDIT_BATCH_3_50_COMMITS_2026-12-28.md).


### Finding reproduction and remediation

A follow-up validation reproduced F-01's lost stop request and F-03's hostname-prefix false positives using temporary minimal harnesses based on the current upstream source semantics. F-02 and F-04 remain source-confirmed but require Windows-specific thread/Job Object failure injection. The new report records deterministic regression tests, proposed fixes, commands and strict NOT RUN boundaries: [finding reproduction and remediation plan](docs/FINDING_REPRODUCTION_AND_REMEDIATION_2026-12-28.md). No upstream source was modified.


### Original upstream patch proposals — F-01 to F-04

This is the initial proposal set for the first four findings: stop-watcher ordering, fail-closed Escape-watcher startup, parsed-URL loopback classification, and Windows Job Object supervision. It remains useful historical design material. The register has since expanded to F-01 through F-08, with separate patch branches and reports for F-05 to F-08; see the [current ten-repository audit](docs/TEN_REPOSITORY_IMPLEMENTATION_AUDIT_BATCH_1_2026-12-28.md) and [second-pass status](docs/SECOND_PASS_AUDIT_STATUS_2026-12-28.md). These are review proposals only: no third-party upstream repository was modified.


## Ten-repository source import — completed

The ten audited source snapshots are committed under `implementations/<rank-id>/source/`. A recursive Git tree check verifies **3,953/3,953 readable source files** across all ten repositories, with all ten projects' project/file/function audit sidecars present.

The original archives contain 4,402 files. The remaining **449 binary/non-UTF-8 assets** (292.39 MiB) are not stored as Git blobs; every omitted file is recorded with SHA-256 and byte size in [SOURCE_BINARY_ASSET_MANIFEST.csv](docs/SOURCE_BINARY_ASSET_MANIFEST.csv). The ten-archive provenance/version/license/count ledger is [SOURCE_INDEX.csv](docs/SOURCE_INDEX.csv), and the detailed batch/commit reconciliation is [FULL_SOURCE_IMPORT_REPORT_2026-12-28.md](docs/FULL_SOURCE_IMPORT_REPORT_2026-12-28.md).

Run [verify-source-import.ps1](scripts/verify-source-import.ps1) from Windows PowerShell to verify all ten source counts and audit sidecars, source-index totals, and binary-manifest totals. This verifier does not build or run the upstream applications.

**Testing boundary:** source import and static audit catalogues are complete. The current audit tracks findings F-01 through F-08; proposals and harnesses are staged in Personal-SkyDive review branches only. No third-party upstream fix is claimed. Historical captured-snapshot tests and in-session semantic checks are listed separately from unrun upstream Node/Python/Rust/Cargo suites and native Windows/Linux desktop tests. The 296 pre-existing file paths also remain unreconciled byte-for-byte against the original ZIPs.


## Ten-repository implementation audit — batch 1 (2026-12-28)

A subsystem-level review and a second cross-file pass now cover all ten source trees. Eight source-backed findings (F-01 through F-08) are tracked across Opendive BOT-HARI-01, Freefall, ZeroDrag and Open Skydive/Valen. The other six projects received current-upstream positive-control reviews with explicit residual test requirements. The master report distinguishes staged proposals, executed semantic checks, and native/project test work that remains unrun.

- [Ten-repository implementation audit — batch 1](docs/TEN_REPOSITORY_IMPLEMENTATION_AUDIT_BATCH_1_2026-12-28.md)
- [Safety regression matrix](docs/SAFETY_REGRESSION_MATRIX_2026-12-28.csv)

Validation remains bounded: captured-snapshot ThinkFlow confirmation/gate tests 488/488 and LocalDive safety tests 550/550 passed; the F-01 semantic harness passed 3/3. In-session proposal checks passed for F-05 (3 cancellation scenarios), F-06 (3), F-07 (8 mode-policy cases) and F-08 (8 token cases); F-02 had five semantic startup scenarios and F-03 had seven Node harness tests pass. The F-04 harness is declared but not run. F-05–F-08 committed Node harness files were not run with node --test; Rust/Cargo, complete upstream suites, native OS tests and the 296-path ZIP byte-hash reconciliation remain pending. No third-party upstream repository was modified.


## Original ZIP integrity reconciliation

A read-only verifier and regression suite are now available to compare the original uploaded ZIPs, each project's `FILE_AUDIT.csv` pre-annotation hashes, and the imported source tree. It strips only injected audit headers in memory and validates intentionally omitted binary assets against the binary manifest. It does not extract or modify files.

- [Original ZIP reconciliation instructions](docs/SOURCE_ARCHIVE_RECONCILIATION.md)
- [Read-only reconciliation script](scripts/reconcile_source_archives.py)
- [Reconciliation unit tests](scripts/tests/test_reconcile_source_archives.py)

The 14 unit tests pass locally. The actual ten ZIP reconciliation has **not** yet been run because the original archive bytes were not available in the current working files; therefore the 296 pre-existing file blobs remain unreconciled until those original archives are supplied.


## F-02 Freefall Escape watcher patch proposal (2026-12-28)

The current upstream Freefall source was re-fetched and the ignored Escape-watcher thread-spawn failure remains present. A reviewable patch is staged on [patches/freefall-f02-escape-watcher-failure](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/freefall-f02-escape-watcher-failure). It adds a checked startup result, a bounded watcher-readiness handshake, owned watcher cleanup, Tauri error propagation, and four proposed Rust regression tests.

- [F-02 patch report and validation boundary](docs/F02_FREEFALL_ESCAPE_WATCHER_PATCH_2026-12-28.md)
- [Review patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/freefall-f02-escape-watcher-failure/upstream-patches/freefall/F02-escape-watcher-failure.patch)
- [Node startup-contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/freefall-f02-escape-watcher-failure/upstream-patches/freefall/f02-startup-contract.test.mjs)

Five Node semantic tests passed. Both unified-diff hunks match the current fetched upstream source contexts, and hunk line counts are consistent. Rust compilation, Cargo tests, full git apply validation in an upstream clone, and native Windows tests remain outstanding. F-02 remains **PATCH PROPOSED**; no third-party source has been changed.


## F-03 ZeroDrag parsed loopback URL patch proposal (2026-12-28)

The current Gemini and Anthropic providers use string-prefix tests to classify loopback URLs for proxy bypass. Remote hosts such as `localhost.attacker.example` can satisfy those tests even though the parsed destination is not local. A shared parsed-host helper and provider-client rebuild change are now staged on the [F-03 review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f03-parsed-loopback-url).

- [F-03 report and validation boundary](docs/F03_ZERODRAG_PARSED_LOOPBACK_URL_PATCH_2026-12-28.md)
- [Unified upstream patch proposal](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f03-parsed-loopback-url/upstream-patches/zerodrag/F03-parsed-loopback-url.patch)
- [Node URL and patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f03-parsed-loopback-url/upstream-patches/zerodrag/f03-loopback-url.test.mjs)

Seven Node harness tests passed; all eight patch hunk counts and all eight old-side contexts match the current fetched upstream files. Rust formatting, compilation, Cargo tests, a full clone-based `git apply --check`, and proxy-config integration remain NOT RUN. The upstream repository is read-only for this integration, so no ZeroDrag source was changed. F-03 remains **PATCH PROPOSED**, not PATCHED or FIX VERIFIED.


## F-04 ZeroDrag UIA worker supervision — historical incremental proposal (superseded)

The first review branch made Job Object creation/configuration and post-spawn assignment fail closed, but it retained a race because `std::process::Command::spawn()` starts the worker before Job Object assignment. This branch is kept as historical incremental hardening only; it is **superseded for strict-launch use** by the atomic Job List proposal below.

- [Historical incremental report](docs/F04_ZERODRAG_JOB_OBJECT_SUPERVISION_PATCH_2026-12-28.md)
- [Historical incremental review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-job-object-fail-closed)

## F-04 strict ZeroDrag UIA worker launch — superseding proposal (2026-12-28)

The incremental Job Object patch left a spawn-before-assignment interval. A stricter proposal is now staged on [`patches/zerodrag-f04-atomic-job-list-launch`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f04-atomic-job-list-launch). It uses `CREATE_SUSPENDED` plus `PROC_THREAD_ATTRIBUTE_JOB_LIST`, verifies membership with `IsProcessInJob`, starts the stdout reader, then resumes the worker. It also uses `PROC_THREAD_ATTRIBUTE_HANDLE_LIST` to limit inherited stdio handles.

- [F-04 strict-launch report](docs/F04_ZERODRAG_ATOMIC_JOB_LIST_LAUNCH_2026-12-28.md)
- [Atomic launch patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-atomic-job-list-launch/upstream-patches/zerodrag/F04-atomic-job-list-launch.patch)
- [11-case Node regression harness (not executed with node --test)](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f04-atomic-job-list-launch/upstream-patches/zerodrag/f04-atomic-job-list-launch.test.mjs)

Eight semantic launch-contract scenarios passed in the validation pass; both diff hunk counts and exact old-side source contexts were checked. The companion Node harness was committed but not executed with `node --test`. Rust/Cargo and native Windows validation remain NOT RUN. The explicit handle list narrows inheritance for this worker, but all concurrent process launchers should use their own explicit handle lists or shared synchronization to avoid the platform-wide inheritable-handle race. No upstream source was modified.


## F-05 ZeroDrag PowerShell abort-aware execution (2026-12-28)

The Windows injector's `RunPowershellSafe` branch waited on a five-second `tokio::process::Command::output()` timeout directly, even though the same injector provides an `interruptible()` wrapper that checks emergency abort and physical takeover every 30 ms. This meant Stop/double-Esc/takeover was not polled while the PowerShell host was running. The SafetyGate still requires confirmation for all PowerShell actions, including Turbo, and the app pins the approved command to an action ID and physical F8 signal; this is not an approval bypass.

A focused patch now wraps the PowerShell output future in the same abort-aware wrapper and adds a Rust Stop-interruption regression test.

- [F-05 report and validation boundary](docs/F05_ZERODRAG_POWERSHELL_ABORT_AWARE_2026-12-28.md)
- [F-05 review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f05-powershell-abort-aware)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/F05-powershell-abort-aware.patch)
- [Seven-case Node harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f05-powershell-abort-aware/upstream-patches/zerodrag/f05-powershell-abort.test.mjs)

The patch's two hunk counts and old-side source contexts passed checks; three in-session semantic cancellation scenarios passed. The committed Node harness declares seven tests but has not been run with `node --test`; Rust/Cargo and native Windows tests remain NOT RUN. Tokio's `kill_on_drop(true)` kills the associated direct child, not a guaranteed descendant process tree, so a kill-on-close Job Object remains a separate hardening requirement. No upstream source was modified; F-05 remains **CONFIRMED OPEN; PATCH PROPOSED**.


### ZeroDrag MCP metadata and policy alignment review (2026-12-28)

A source-level cross-check found the MCP `readOnlyHint` values match the runtime read-only whitelist across all nine tools. Destructive/idempotent/open-world hints also align with the actual local and Workspace operation classes. Workspace writes are restricted to Drive/Background + Turbo, desktop fast actions pass SafetyGate, and Gmail creation is draft-only. No annotation/enforcement mismatch was found. See [MCP tool metadata and policy review](docs/ZERODRAG_MCP_POLICY_METADATA_REVIEW_2026-12-28.md). This is a static review; upstream Rust tests/build were not run.


## F-06 ZeroDrag MCP in-flight cancellation (2026-12-28)

The MCP handler captured an abort generation but directly awaited `execute_tool`, meaning Stop/double-Esc was only reflected in the reply after an in-flight async tool finished. A patch now stages an `await_with_abort` wrapper that polls the abort flag/generation every 30 ms and drops pending tool futures.

- [F-06 report](docs/F06_ZERODRAG_MCP_INFLIGHT_ABORT_2026-12-28.md)
- [Review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f06-mcp-inflight-abort)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/F06-mcp-inflight-abort.patch)
- [Eight-case Node harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f06-mcp-inflight-abort/upstream-patches/zerodrag/f06-mcp-abort.test.mjs)

The three patch hunks match current upstream source exactly and have consistent line counts (10→38, 8→16, 5→48); three in-session semantic scenarios passed. The committed Node harness declares eight tests but was not run with `node --test`; Rust tests and full application validation remain NOT RUN. Scope is Stop/double-Esc only, not physical user takeover. Dropping a client request cannot roll back a Google write already accepted by the service, so remote outcome may be uncertain. Upstream is unchanged; status remains **CONFIRMED OPEN; PATCH PROPOSED**.


## F-07 Linux MCP startup must require safety hooks for mutating modes (2026-12-28)

Linux `require_hooks()` returns `None` after logging a warning when the global keyboard source is unavailable. That fallback is reasonable for the GUI, which has an on-screen Stop button, but `run_mcp()` is a headless stdio server and originally ignored the optional result before starting Drive/Background mode.

A patch now makes Linux MCP Drive/Background fail closed when `HookHandle::spawn()` cannot start; Guide/Dry-Run remain read-only and may start without hooks. Windows keeps its existing fail-closed path; GUI behavior is unchanged.

- [F-07 report](docs/F07_ZERODRAG_MCP_LINUX_HOOKS_REQUIRED_2026-12-28.md)
- [Review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f07-mcp-requires-linux-hooks)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/F07-mcp-requires-linux-hooks.patch)
- [Eight-case Node policy harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/f07-mcp-linux-hooks.test.mjs)

Three patch hunks match exact live upstream source contexts and counts; eight in-session policy scenarios passed. The companion Node harness declares eight cases but was not run with `node --test`; the Rust unit test, build and Linux/Wayland runtime tests remain NOT RUN. No upstream source was modified. F-07 remains **CONFIRMED OPEN; PATCH PROPOSED**.


## F-08 Valen bridge enforces the existing token-strength contract (2026-12-28)

The current live Open Skydive v0.6.7 source defines a 32–256 printable-ASCII token pattern for discovery records, but the shared `createBridgeHttpServer()` runtime path only checks that a supplied token is non-empty. Both environment-driven HTTP startup and private IPC startup ultimately use this shared path. The docs recommend a 32-byte random secret, but the runtime currently accepts weaker user-supplied values.

A patch is staged on [`patches/valen-f08-strong-env-bridge-token`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/valen-f08-strong-env-bridge-token). It reuses the existing TOKEN_PATTERN at the shared validation boundary and adds tests for short, overlong, whitespace/control-character tokens, environment startup, and the 32/256-character boundaries.

- [F-08 report](docs/F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/F08-strong-env-bridge-token.patch)
- [Four-case patch-contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/f08-strong-env-bridge-token.test.mjs)

Both patch hunks match the current upstream source exactly and counts are consistent (9→11 and 9→48); eight in-session token cases passed the semantic pattern check. The Node harness declares four tests but was not run with `node --test`; upstream tests and multi-user OS tests remain NOT RUN. This is a configuration-hardening finding, not a claim that the generated discovery token is weak or that arbitrary remote hosts can connect. Upstream remains unchanged.

## OpenDive (elreco) MCP lifecycle second review (2026-12-28)

A current-upstream review confirms the stdio-only MCP server uses one pending request, single-use observation IDs, 30-second expiry, Stop/AbortSignal invalidation and close cleanup. The Electron adapter forces Guard review mode to all for MCP and routes desktop actions through requireReview, preserving local confirmation even if ordinary desktop review is set to automatic. Three unit tests and a real stdio smoke script exist but were inspected, not run. Remaining validation: fake-clock expiry, disconnect during desktop_act, and interactive approval tests across supported operating systems. No new defect promoted.

- [Detailed MCP lifecycle review](docs/OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md)
## Windows Skydive network binding/auth review (2026-12-28)

A live-source review confirms custom hostnames resolve once to a loopback/active-local IPv4 address and the returned numeric IP is bound directly; no second DNS lookup changes the listener. The explicit wildcard 0.0.0.0 mode uses the accepted socket's actual destination IP/port for Host matching. Requests require a 32-byte random bearer token compared in constant time, and Origin headers are rejected. Existing Rust tests cover custom address parsing, DHCP changes, MagicDNS, exact loopback/wildcard Host checks, credentials and Origin. The tests were inspected but not run; native Windows network/ACL tests remain outstanding. No new defect promoted.

- [Detailed network/auth review](docs/WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md)
## ThinkFlow Authorizer and Python execution review (2026-12-28)

A current-upstream source review verifies the full chain: AST-based CodeCheck → per-run Authorizer → final dispatch admission → bounded driver call. CodeCheck restricts syntax/imports and blocks thread/process/native/dynamic-code escape paths; Gate enforces mode, scope and confirmation; Pause/Stop cancel and reset the worker. Input calls are bounded at 15s, read calls at 60s. An unconfirmed reset is retried; Guide/Dry-Run are withheld, while Act can proceed after fresh authorization, a behavior covered by tests. No new defect promoted. Current upstream tests were inspected but not run; the required native integration case is proving an old worker cannot dispatch during a later Act call after a failed/late reset.

- [Detailed Authorizer/code-execution review](docs/THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md)
## LocalDive safety and MCP lifecycle second review (2026-12-28)

A live-upstream review confirms serialized cancellation: the session keeps a cancelled backend request active until its thread finishes, and the MCP desktop lock waits for cancelled thread work before allowing another desktop call. Input holds are released in `finally`. Payments/password fields/card numbers remain always-confirm under yolo; system permission/credential dialogs are forbidden. MCP `--allow-risky` does not silently authorize those always-confirm operations. One nuance is that `run_task` explicitly asks for goal-scoped approval of all confirmations arising within that task, rather than per-sensitive-action elicitation. Current upstream tests were inspected but not run; the earlier 550/550 result is from the imported snapshot only. No new defect promoted.

- [Detailed LocalDive review](docs/LOCALDIVE_SAFETY_KILLSWITCH_MCP_REVIEW_2026-12-28.md)
## OpenSky gateway, proxy and permissions second review (2026-12-28)

Current live OpenSky v0.9.19 source was re-reviewed across URL normalization, key binding, redirects, system proxy routing and OS permissions. Custom HTTP gateways are restricted to loopback/private host classes; saved keys are bound to the normalized base URL and redirects are rejected. Proxy resolution is per destination, with a concurrency regression test. Permission UI differentiates macOS, GNOME, unsupported Wayland, Hyprland, X11 and Windows standard/elevated targets. Existing tests were inspected but not run; no new defect promoted.

- [Detailed OpenSky review](docs/OPENSKY_GATEWAY_PROXY_PERMISSIONS_REVIEW_2026-12-28.md)
## Jiwa gateway and permissions second review (2026-12-28)

Current live Jiwa v0.9.5 source retains parsed custom URL policy, HTTPS for remote gateways and custom keys bound to the normalized root. Redirects are rejected on connection checks. There is no separate `app/proxy.js` proxy-routing layer in Jiwa; its review remains distinct from OpenSky. Permissions are platform-specific; Windows input is ready for standard apps only, with elevated windows protected, and mic/screen are test states. Tests were inspected but not run; native Windows/macOS/Linux integration remains outstanding. No new defect promoted.

- [Detailed Jiwa review](docs/JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md)
## Ten-repository second-pass audit status (2026-12-28)

The second source-review pass covers all ten imported projects. Four projects carry tracked remediation proposals (F-01 through F-08 across Opendive, Freefall, ZeroDrag and Valen); six projects received positive-control reviews with explicit residual test requirements. The F-04 incremental proposal is labelled historical and superseded by the atomic suspended-launch proposal.

- [Second-pass audit status — all ten projects, eight findings and test ledger](docs/SECOND_PASS_AUDIT_STATUS_2026-12-28.md)

Jiwa's action-guard path was also reviewed: approvals bind to the active app/window, exact target and screenshot; the dispatcher rechecks after consent; Stop invalidates pending approvals; uncertain clicks are not retried; passwords/codes/card/ID values are handed back to the user. Its default `never` review mode is intentional hands-free behavior with a request-scoped consequence policy; the README warns that classification can fail. The stricter `all` mode remains available. Live control-guard tests were inspected but not run; native Windows elevated/secure-field tests remain outstanding.


## Batch 1 verification checkpoint (2026-12-28)

The first remediation-verification batch rechecked F-01, F-02 and strict F-04 against the live upstream source. All 11 patch hunks matched and all hunk line counts were consistent. A local Node.js contract-model suite passed 16/16 tests; the new Python patch-context validator passed 5/5 unit tests. Native Windows and upstream project validation are still outstanding, and the findings remain proposed rather than fixed.

- [Batch 1 live-source recheck, source SHAs, test results and limitations](docs/BATCH_1_LIVE_SOURCE_RECHECK_2026-12-28.md)
- [Read-only patch-context validator](scripts/validate_patch_contexts.py)
- [Validator unit tests](scripts/tests/test_validate_patch_contexts.py)
- [Batch 1 deterministic contract models](scripts/tests/batch1_contract_model.test.mjs)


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

## Batch 6 — ThinkFlow driver-backed MCP CI coverage proposal (2026-12-28)

A third positive-control regression-hardening item is staged on [patches/thinkflow-driver-reset-ci-coverage](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/thinkflow-driver-reset-ci-coverage). R03 adds a CI step that runs the existing optional `bridge/tests/test_code_loop_mcp.py` module after the pinned computer-use agent has been installed, and updates the CI path selector so changes to that test trigger the driver-equipped Linux job. Its local contract harness passed **5/5** tests; both patch hunk counts and old-side contexts were checked against ThinkFlow upstream head `996823fbbc30996ec81050c121cf8740115e74bd` (2026-12-28).

This proposal makes the cut/Pause/Stop integration tests run rather than silently skip when the driver dependency is missing. It does **not** prove the separate failed/late-reset Act overlap case, which still needs a deterministic driver-level test. The upstream module, full ThinkFlow suite and CI were NOT RUN; no third-party source was modified. See [Batch 6 report](docs/BATCH_6_THINKFLOW_DRIVER_CI_PROPOSAL_2026-12-28.md), [R03 patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/thinkflow-driver-reset-ci-coverage/upstream-patches/thinkflow/R03-driver-backed-mcp-reset-ci.patch), and [R03 harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/thinkflow-driver-reset-ci-coverage/upstream-patches/thinkflow/r03-driver-backed-mcp-reset-ci.test.mjs).

**Current overall completion:** all ten readable source trees are imported (3,953/3,953 source paths), static annotation and the second-pass ten-project review are complete, 150 unique upstream commits have been sampled, and 18 subsystem rows are recorded. Eight findings (F-01–F-08) plus three regression/CI proposals (R01–R03) are staged for upstream review. This does not mean the applications are fully verified: upstream suites/native tests and patch application remain outstanding, 296 pre-existing paths still await ZIP byte reconciliation, and 449 binary/non-UTF-8 assets remain inventoried but not imported.


## Ecosystem architecture alignment

See [the research-backed ecosystem alignment](docs/ECOSYSTEM_ALIGNMENT_2026-12.md) for cross-repository interfaces, governance and validation gates.


## Research-grade browser automation architecture

The target is a **tiered hybrid**, not an unconstrained visual agent: deterministic CLI/API first, Playwright and accessibility-tree actions next, semantic action planning only when needed, screenshot/VLM fallback for visual-only interfaces, and native desktop input through Personal-SkyDive as the final authority.

Every action follows observe → propose one typed operation → deterministic scope/origin/epoch/risk/budget check → execute → verify postcondition. A stale page, uncertain external effect, MFA/CAPTCHA, rate limit or access-denied state pauses rather than blindly retrying or evading controls.

The comparison suite covers Playwright-only, AX planning, semantic agents, visual agents and the tiered hybrid, with false-action rate and scope violations as hard quality metrics.

See [Browser automation architecture benchmark](docs/BROWSER_AUTOMATION_ARCHITECTURE_BENCHMARK_2026-12-30.md).


## Shared task and action contracts

For future Boss integration, the shared v1 contracts provide TaskEnvelope, CapabilityManifest, ApprovalReceipt, TaskEvent and ArtifactRef. Local desktop/OS permission remains authoritative; a shared approval record does not bypass SkyDive's local policy engine. See [the shared contract adoption matrix](https://github.com/Arhanpg/New-Architecture-/blob/main/docs/SHARED_CONTRACT_ADOPTION_MATRIX_2026-12-30.md).


## Repository execution plan

Follow the [Independent execution plan](docs/INDEPENDENT_EXECUTION_PLAN_2026-12-31.md) for phase-by-phase standalone development, prerequisites, exit criteria and Boss integration readiness.


## Project-owned skill

- [skills/personal-skydive-control/SKILL.md](skills/personal-skydive-control/SKILL.md) — Native-permission and safe desktop/browser control skill.
- [SkillManifest](skills/personal-skydive-control/skill-manifest.json) — draft metadata; implementation/evaluation state remains documented/planned until tested.
- Generic skill dependencies and cross-repository routing are documented in [the ecosystem skill matrix](https://github.com/Arhanpg/Skills.md-/blob/main/docs/ECOSYSTEM_SKILL_ROUTING_MATRIX_2026-12-31.md).


## Skills and future phase architecture

- [Repository phase SkillPack](skill-packs/phase-skill-pack.v1.json)
- [Proposed append-only post-roadmap phases](docs/POST_ROADMAP_ARCHITECTURE_EXTENSIONS_2027.md)

The SkillPack is a selection proposal, not proof of runtime installation or capability readiness. Preserve this repository's current architecture and phase numbering.


See [Phase 20: remote workspace and SSH architecture research](docs/PERSONAL_SKYDIVE_PHASED_IMPLEMENTATION_ROADMAP.md#phase-20--remote-workspace-and-ssh-session-architecture-reference) for the Motty source pin and SkyDive security boundaries.


## Additional upstream architecture references

- [Motty selective source snapshot](upstream/motty-source/README.md) — 30 original Apache-2.0 files covering terminal/Mosh design, AI session/redaction, SSH known-host verification, monitoring, session multiplexing and port forwarding.
- [Motty import manifest](upstream/motty-source/IMPORT_MANIFEST.json) — exact source pin, imported files, exclusions and runtime safety boundary.
- [Motty architecture audit and Phase 20](docs/MOTTY_SOURCE_AUDIT_2027-01-02.md) — adoption decision and non-adoption constraints.
