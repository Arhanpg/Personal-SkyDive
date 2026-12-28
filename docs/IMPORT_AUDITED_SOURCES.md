# Audited source import — completed

**Completed:** 2026-12-28  
**Target:** `Arhanpg/Personal-SkyDive:main`

All ten ranked source snapshots are committed under `implementations/<rank-id>/source/`. A recursive Git-tree check confirms that all 3,953 readable text files in the original source trees are present and that every project contains the required audit catalogues.

## Committed project content

Each of the ten project directories contains the upstream source snapshot and the project's audit sidecars: `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, `FUNCTION_AUDIT.csv`, `UPSTREAM.md`, and the upstream README/license material.

- **10/10** source trees committed.
- **3,953** readable source/configuration/documentation files under the ten `source/` directories.
- **71** readable audit/provenance sidecars in the supplied bundles.
- **4,024** total readable text transfer records.
- **150** selected upstream commits audited across the ten projects.
- **Four** source-level regression findings (F-01–F-04) documented; all remain PATCH PROPOSED.

The exact ZIP/version/license/file-count table is [SOURCE_INDEX.csv](SOURCE_INDEX.csv). The per-project Git commit record, binary boundary and source-count reconciliation are in [FULL_SOURCE_IMPORT_REPORT_2026-12-28.md](FULL_SOURCE_IMPORT_REPORT_2026-12-28.md).

## Binary and non-UTF-8 boundary

The original ten ZIP archives contain 4,402 files. **449 binary/non-UTF-8 files** (306,596,520 bytes; 292.39 MiB) are inventoried in [SOURCE_BINARY_ASSET_MANIFEST.csv](SOURCE_BINARY_ASSET_MANIFEST.csv), with exact project-relative paths, byte sizes, SHA-256 hashes, extensions and MIME types. They are not stored as raw Git blobs in this import. Most are demo videos, raster assets, GIFs, audio samples and packaged runtime assets; the nested Windows `hcu.zip` remains opaque and was not executed.

The ZIPs do not contain `.git` metadata, so exact upstream commit SHAs cannot be reconstructed from the exports. Each ZIP checksum is recorded in `SOURCE_INDEX.csv` and the project provenance notes.

## Verify the imported snapshot

From a local clone on Windows:

```powershell
.\scripts\verify-source-import.ps1
```

The verifier checks all ten text-source path counts, the five required audit sidecars per project, the source-index aggregate counts and the binary-manifest row/byte totals. It does not install dependencies or run the applications.

**Runtime boundary:** the source and static audit material are committed; application builds, test suites, desktop automation, Windows failure injection, and cross-platform runtime testing have not been performed as part of this Git import.


## Byte-for-byte source archive reconciliation

To verify that the imported source files still match their original uploaded ZIP snapshots, use [SOURCE_ARCHIVE_RECONCILIATION.md](SOURCE_ARCHIVE_RECONCILIATION.md) and run `scripts/reconcile_source_archives.py`. The tool checks original `sha256_before` values from each project's `FILE_AUDIT.csv`, compares local files after removing the inserted audit header in memory, and recognizes omitted binary assets only when their hashes match `SOURCE_BINARY_ASSET_MANIFEST.csv`. It is read-only and does not extract or overwrite source files. Its 14 focused unit tests are in `scripts/tests/test_reconcile_source_archives.py`.

The original ZIP files are required for the actual comparison. Until they are supplied and the report is run, the 296 pre-existing paths remain path-covered but not byte-for-byte reconciled.
