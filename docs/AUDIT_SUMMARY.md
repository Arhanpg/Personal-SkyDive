# Uploaded ZIP source audit — summary

This report describes the ten ZIP archives uploaded for Personal-SkyDive. Each archive was safely extracted, inventoried and reviewed statically. The project source code and audit sidecars are packaged in ten separate ZIPs supplied with this response; the full source payload is **not yet committed to GitHub**. The index/import archive contains the Windows script to import and push those directories into this repository.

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
- **38,427** function/class/type declaration records appear in the FUNCTION_AUDIT.csv catalogues.
- **1,080** Python files passed `ast.parse` after annotation.
- **1,182** JavaScript/MJS/CJS files passed `node --check` after annotation.
- Each implementation has `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, `FUNCTION_AUDIT.csv`, `UPSTREAM.md` and `UPLOADED_ZIP_CHECKSUMS.txt` (the project ZIP also retains source README and upstream LICENSE).

## What the audit means

Every archived file is catalogued with file type, size, an inferred purpose, detected imports/declarations and whether an inline comment was added. The source comment header summarizes module role, execution context and detected symbols. It does not explain every statement or provide a verified line-by-line explanation of every function. The function catalogue lists declarations, line numbers and signatures where the scanner can recover them; Python rows additionally include argument names, first-line docstrings, direct call names and counts of awaits/returns/raises. Dynamic dispatch, reflection, generated bindings and runtime registration can evade static extraction.

JSON/JSONL data, lockfiles, generated/minified/vendored content, media, binaries and opaque files are catalogued but not modified. Windows Skydive's nested `bin/hcu.zip` contains Windows executables and a DLL; none were executed. No project was installed, built or runtime-tested.

## Upload and GitHub status

- The GitHub `main` branch contains the updated top-level README, feature/research/test documentation, security/import docs, source manifests and the `push-audited-sources.ps1` script.
- The ten full source trees and all per-file audit artifacts are available in the ten companion project ZIP downloads. To place them in GitHub, extract all ten archives and the companion index/import ZIP into a local clone, then run the script. See `docs/IMPORT_AUDITED_SOURCES.md`.
- The ZIP contents do not include `.git` metadata, so the exact source commit SHA is unrecoverable from the ZIP alone. Each archive's SHA-256 is recorded in its manifest.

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
