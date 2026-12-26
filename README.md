# Personal SkyDive — Windows-first Skydive alternative research

This repository compares ten open-source desktop agents from the ZIP archives supplied for the project. Each project is preserved in its own ranked directory, with a copy of its original README extended by a Personal-SkyDive feature summary, a project audit and a file/function catalogue.

## Current repository structure

- `implementations/` — ten ranked implementation directories; the complete uploaded code trees are imported under each `source/` directory when the audited ZIP bundles are extracted.
- `docs/OPENAI_SKYDIVE_FEATURES.md` — the 20-point OpenAI Skydive capability benchmark.
- `docs/RESEARCH_NOTES.md` — repository research and ranking history.
- `docs/TEST_PLAN.md` — safe Windows test plan.
- `docs/IMPORT_AUDITED_SOURCES.md` — instructions for importing the audited source bundles.
- `scripts/push-audited-sources.ps1` — verifies and commits/pushes the imported source snapshots.

**Import status:** the ten full source trees are packaged in the companion audited ZIP downloads and are not yet committed into this GitHub repository. The documentation, provenance manifests, and import script are committed on `main`. Extract all ten project ZIPs plus the index/import ZIP into a local clone, then run the script below to commit/push the full source and audit sidecars.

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

The file-by-file source-first workflow has started in rank order. For each listed file, the unmodified source content was committed first; the same file was then updated with implementation-specific comments, and a separate file-level audit report was added.

| Implementation | Source files imported, then annotated | Detailed audit reports |
|---|---:|---|
| 01 Opensky | 59 / 671 | Batches 01–22 |
| 02–10 | Not started | Not started |

The six files currently present are under `implementations/01-opensky/source/app/` and `implementations/01-opensky/source/app/headless/`. The other 665 Opensky archive entries and all files from the remaining nine archives are still outstanding. A source-file entry here is not a claim that the whole ZIP has been imported.

See [Opensky batch 01](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_01.md), [batch 02](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_02.md), [batch 03](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_03.md), [batch 04](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_04.md), [batch 05](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_05.md), [batch 06](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_06.md), [batch 07](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_07.md), [batch 08](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_08.md), [batch 09](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_09.md), [batch 10](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_10.md), [batch 11](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_11.md), [batch 12](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_12.md), [batch 13](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_13.md), [batch 14](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_14.md), [batch 15](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_15.md), [batch 16](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_16.md), [batch 17](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_17.md), [batch 18](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_18.md), [batch 19](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_19.md), [batch 20](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_20.md), [batch 21](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_21.md) and [batch 22](implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_22.md) for per-file implementation details, test-source references, review observations and limitations.

## Import the ten audited source trees

Download the ten audited project ZIP bundles from the ChatGPT response and extract each into the root of a local clone of this repository. Also extract the separate index/import-script ZIP. Then run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\scripts\push-audited-sources.ps1
```

The script validates the project folders and file-size limit, stages the ten implementation trees and audit reports, then commits and pushes to `main` without force-pushing. Details are in `docs/IMPORT_AUDITED_SOURCES.md`.

## Audit status

- 4,402 files catalogued across the uploaded ZIPs.
- 3,093 readable source/config files received module-level audit comment headers.
- Each project contains `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv` and `FUNCTION_AUDIT.csv`.
- Python and JavaScript syntax checks were performed after annotation; no applications or tests were executed.
- Binary assets, JSON/JSONL, lockfiles and generated/vendored outputs were catalogued but not modified.

## Licensing and safety

Keep upstream licenses and all copyright attributions intact. See `docs/SECURITY_REVIEW.md` for the OpenDive/Opensky provenance discrepancy, derivative-project notices, bundled Windows binaries and provider data-flow cautions. Do not add API keys or `.env` secrets.