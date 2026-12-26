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
| 01 Opensky | 89 / 671 | 671 | Batch 74 |
| 02–10 | Not yet imported as complete source trees | 3,731 combined | Pending detailed source-first review |

The current GitHub source import remains limited to the Opensky files explicitly committed under `implementations/01-opensky/source/`; most source files from that ZIP and all source trees from the other nine ZIPs remain in the companion bundles. Do not interpret the batch number as a completed-file count. A recursive Git tree recount after batch 69 verified 69 Opensky source paths; the 20 imports in batches 70–74 bring the tracked count to 89 of 671. Eighteen imported source bodies are exact ZIP/upstream blob matches. Two (batch 73 `app/local-vision.js` and `app/menu.html`) are clearly labelled upstream snapshots that differ from the ZIP members; their archive SHA-256 values are still recorded in the report.

**Latest detailed checkpoint:** [Opensky batch 74](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_74.md) reviews `app/minicpm.js`, `app/openai.js`, `app/options.js` and `app/overlay.js`. This consolidated push also adds batches [70](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_70.md), [71](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_71.md), [72](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_72.md) and [73](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_73.md). The 20 modules cover diagnostics, downloads, gateway policy, Gemini Live, OCR/local services, login startup, local vision, menu rendering, MiniCPM, OpenAI Responses and overlay/option handling. Eighteen source bodies are exact ZIP/upstream blob matches; two batch-73 snapshots are explicitly labelled as differing from the ZIP members. The tracked Opensky source import is now 89 of 671 paths; 582 Opensky paths and all other project files remain pending.

Earlier batch reports are retained in `implementations/01-opensky/`, including batches 63–69. Batches 70–74 ran 253 focused mocked unit tests in total. Their reports distinguish ZIP/source hash verification, exact import parity, known findings and untested runtime boundaries. No full desktop application build, live provider session or end-to-end desktop test was run.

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
- Batches 70–74 ran 253 focused unit tests: downloader/diagnostics/gateway, Gemini/shortcuts, local services/login/OCR worker, local vision/menu lifecycle, MiniCPM/OpenAI/option/zoom guards. Tests used mocked sockets, local-service responses, temporary files and synthetic desktop state. No live provider, actual model inference, screen capture, browser session or native desktop input was exercised.

## Licensing and safety

Keep upstream licenses and all copyright attributions intact. See `docs/SECURITY_REVIEW.md` for the OpenDive/Opensky provenance discrepancy, derivative-project notices, bundled Windows binaries and provider data-flow cautions. Do not add API keys or `.env` secrets.
