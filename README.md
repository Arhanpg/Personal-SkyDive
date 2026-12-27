# Personal SkyDive — Windows-first Skydive alternative research

This repository compares ten open-source desktop agents from the ZIP archives supplied for the project. Each project is preserved in its own ranked directory, with its original README, project-level research, and file/function catalogues retained in the companion audited source bundles.

## Current repository structure

- `implementations/` — ten ranked implementation directories. The complete uploaded code trees remain in the companion audited ZIP bundles; only the source files explicitly imported so far are committed under the GitHub implementation folders.
- `docs/OPENAI_SKYDIVE_FEATURES.md` — the 20-point OpenAI Skydive capability benchmark.
- `docs/RESEARCH_NOTES.md` — repository research and ranking history.
- `docs/TEST_PLAN.md` — safe Windows test plan.
- `docs/IMPORT_AUDITED_SOURCES.md` — instructions for importing the audited source bundles.
- `scripts/push-audited-sources.ps1` — verifies and commits/pushes the imported source snapshots.

**Import status:** the ten full source trees are packaged in the companion audited ZIP downloads and are not yet fully committed into this GitHub repository. The documentation, provenance manifests, and import script are committed on `main`. Extract all ten project ZIPs plus the index/import ZIP into a local clone, then run the script below to commit/push the full source and audit sidecars.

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

The source-first process has two separate measures: (1) source files actually imported into GitHub, and (2) numbered review reports. A numbered batch is a review checkpoint, **not** the number of files imported or a claim that every file in a ZIP is complete.

| Implementation | Source files imported into GitHub | ZIP catalogue size | Review checkpoint |
|---|---:|---:|---|
| 01 Opensky | 278 / 671 | 671 | Batch 85 |
| 02–10 | Not yet imported as complete source trees | 3,731 combined | Pending detailed source-first review |

The current GitHub source import remains limited to the Opensky files explicitly committed under `implementations/01-opensky/source/`; most source files from that ZIP and all source trees from the other nine ZIPs remain in the companion bundles. Do not interpret the batch number as a completed-file count. A recursive Git tree recount before batches 75–80 verified 89 Opensky source paths. Those six checkpoints added 21 new unique paths and refreshed three previously tracked X11 paths to exact ZIP source bodies, bringing the tracked total to 110 of 671. All 24 source bodies in those batches were matched to their archive manifest hashes and upstream Git blobs. Batch 81 added four new unique UI assets (the command-bar stylesheet/markup, setup coach markup and action-review stylesheet), bringing the count to 114 of 671; all four raw bodies match their ZIP manifest and upstream Git blob identities. The two earlier batch-73 exceptions (`app/local-vision.js` and `app/menu.html`) remain labelled upstream snapshots that differ from the ZIP members. Batch 82 added 41 new unique paths in 41 separate commits: 12 UI/CLI assets and 29 focused regression test sources. All 41 raw bodies match the ZIP manifest's original byte counts and SHA-256 values (621,070 bytes total), and were checked against the pinned upstream snapshot before import. The tracked Opensky count after Batch 82 was 155 of 671, with 516 catalogue paths not yet imported. Five additional snapshot mismatches (`app/i18n.js`, `test/headless-cli.test.js`, `test/pointer.test.js`, `test/setup.test.js` and `test/approval.test.js`) were deliberately excluded rather than replaced with differing upstream files. Batch 83 added 41 further unique paths in 41 one-file commits: 18 demo/benchmark assets and 23 test suites. All 41 source bodies matched the ZIP manifest's original byte counts and SHA-256 values (302,659 bytes total). The tracked Opensky count is now 196 of 671; 475 catalogue paths remain unimported. Batch 84 added 41 further unique test and verification paths in 41 separate commits (483,801 original source bytes). Each imported source body was matched to the ZIP manifest's original byte count and SHA-256. Three candidate paths whose pinned upstream snapshots differed from the ZIP were excluded and replaced with other verified ZIP paths. The tracked Opensky count after Batch 84 was 237 of 671, with 434 catalogue paths remaining. Batch 85 added 41 unique build/runtime helpers, verification scripts and regression fixtures in 41 individual commits (131,315 original source bytes). Every committed source body was re-fetched from GitHub and matched to its ZIP manifest byte count and SHA-256. The tracked Opensky count is now 278 of 671, with 393 catalogue paths remaining. The Batch 85 focused regression run completed 66 TAP cases: 66 passed, zero skipped and zero failed. JavaScript syntax checks passed for 42 files and the X11 Python fixture passed `py_compile`; platform-bound integration limitations are documented in [the Batch 85 report](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md). Batch 84's local test workspace reported 510 cases in total (508 passed, two skipped, zero failed), with exclusions and integration limitations documented in [the Batch 84 report](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_84.md). The two replacement test files were not included in that initial runtime test run.

**Latest detailed checkpoint:** [Opensky batch 85](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md) reviews 31 build/runtime and verification scripts plus 10 regression/fixture sources, each imported in an individual commit. [Batch 84](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_84.md) reviews 41 regression, provider, desktop and verification test assets, each imported in an individual commit. [Batch 83](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md) reviews 18 demo/benchmark assets and 23 regression suites, each imported in an individual commit. [Batch 82](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_82.md) reviews 12 UI/CLI assets and 29 regression test files, each committed in a separate change. [Batch 81](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_81.md) reviews `app/bar.css`, `app/bar.html`, `app/coach.html` and `app/controls/review.css`. Batch 80 reviews `app/workflows.js`, `app/x11-idle.js`, `app/x11-keys.js` and `app/x11.js`. This consolidated push also adds individual reports for [batch 75](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_75.md), [76](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_76.md), [77](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_77.md), [78](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_78.md) and [79](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_79.md). The 21 newly added source paths and three refreshed X11 paths cover local model downloads, clipboard/OCR, tray/proxy/realtime, speech/Whisper/Vercel, setup/settings/updater, workflow learning/replay and local X11 helpers. The tracked Opensky source import is now 278 of 671 paths; 393 Opensky paths and all other project files remain pending.

Earlier batch reports are retained in `implementations/01-opensky/`, including batches 63–74. Batches 75–85 ran focused regression suites as documented individually. Batches 76 and 77 each include one runtime/platform-dependent skip; batch 80 repeated 28 workflow tests already counted in batch 79 and added eight X11 tests. The tests used mocked services, sockets, temporary files, synthetic controls and simulated local X servers. No full desktop application build, live provider session or end-to-end desktop test was run. Batch 81's focused bar/preload suites passed 58/58; the optional broader design suite could not start because the extracted environment lacked Prettier. Batch 82's 28 fully completed test files reported 690 TAP cases: 685 passed, five skipped and zero failed. The separate Linux AT-SPI helper test file passed its first two cases, but its third multi-process Python fixture did not complete within 180 seconds, so that suite is not marked fully green. Batch 82's temporary `ws`/`koffi` module-resolution stubs existed only in the local test workspace and were not committed. Batch 83's 23 focused test files completed 227 TAP cases: 224 passed, three platform/version-gated skips and zero failures. Static checks also passed for the test JavaScript, demo JS/inline script, Python scripts, shell rebuild script and C++17 wallpaper source. Test doubles for `ws` and `koffi` were confined to the temporary workspace. No Electron app, real desktop input, live provider/model request or media export was run. Batch 85's nine focused JavaScript regression files completed 66/66 passing TAP cases, with no skips or failures. Syntax checks passed for 42 JavaScript files and `test/x11-fields.py` passed `py_compile`. The tests use synthetic UI, loopback X11 servers and mocked desktop/provider paths; actual Windows/macOS input, a real Tk/Xvfb session, model downloads, ASAR packaging and live provider requests were not run.

## Import the ten audited source trees

Download the ten audited project ZIP bundles from the ChatGPT response and extract each into the root of a local clone of this repository. Also extract the separate index/import-script ZIP. Then run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\scripts\push-audited-sources.ps1
```

The script validates the project folders and file-size limit, stages the ten implementation trees and audit reports, then commits and pushes to `main` without force-pushing. Details are in `docs/IMPORT_AUDITED_SOURCES.md`.

## Audit status

- 4,402 files catalogued across the ten uploaded ZIPs.
- 3,093 readable source/config files received static audit comment headers in the packaged bundle.
- Each project bundle contains `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv` and `FUNCTION_AUDIT.csv`.
- The aggregate package reports Python AST parsing and JavaScript syntax checks after annotation. Those are syntax checks only, not runtime or security certification.
- Binary assets, JSON/JSONL, lockfiles and generated/vendored outputs were catalogued but not modified.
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


### Upstream patch proposals for F-01 to F-04

A follow-up proposal converts all four findings into scoped upstream remediation plans and regression-test requirements. It includes code sketches for the stop-watcher ordering change, fail-closed Escape watcher startup, shared parsed-URL loopback classification, and fail-closed Windows Job Object supervision. The document is a proposal only: upstream repositories remain untouched, and Windows-specific failure injection plus upstream builds/tests remain pending. See [upstream patch proposals F-01 to F-04](docs/UPSTREAM_PATCH_PROPOSALS_F01_F04_2026-12-28.md).
