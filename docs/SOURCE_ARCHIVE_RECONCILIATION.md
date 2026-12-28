# Original ZIP source reconciliation

The source import is currently verified at the **path-coverage** level (3,953/3,953 readable source paths). The original import report explicitly leaves 296 pre-existing Git paths unchanged; their byte identity against the uploaded ZIP snapshots has not yet been proven. This verifier performs that comparison without changing the repository.

## What it checks

For each supplied original archive, the script:

1. Reads the archive root folder from that project's `UPLOADED_ARCHIVE.txt`.
2. Maps ZIP member paths to the project-relative paths in `FILE_AUDIT.csv`.
3. Checks the ZIP member SHA-256 against the original `sha256_before` value.
4. Checks the imported file against the archive. When the audit process inserted a `PERSONAL SKYDIVE — STATIC FILE AUDIT` header, the verifier removes only that header **in memory** before comparing.
5. Allows a source file to be absent from the text tree only when its archive hash is also recorded in `docs/SOURCE_BINARY_ASSET_MANIFEST.csv`.

It does not extract archives, execute source, modify repository files, or overwrite an existing report. It rejects traversal, drive-style paths, symlinks, duplicate paths and unexpected archive members.

## Run the tests

From the repository root:

```powershell
python -m unittest discover -s scripts/tests -p "test_reconcile_source_archives.py" -v
```

The included isolated unit suite covers audit-header removal, Python docstrings, binary bytes, ZIP root mapping, path traversal, symlinks, annotated/unannotated file comparisons, mismatches, omitted binary assets, and manifest/archive discrepancies.

## Reconcile all ten original ZIPs

Place the *original uploaded ZIPs* in one folder. The names below are taken from each project's `UPLOADED_ARCHIVE.txt`; use the exact original files, not newly downloaded versions.

```powershell
$zip = "D:\\Personal-SkyDive-Original-Zips"

python scripts/reconcile_source_archives.py `
  --archive "01-opensky=$zip\\opensky-main.zip" `
  --archive "02-open-skydive-valen=$zip\\open-skydive-main.zip" `
  --archive "03-windows-skydive=$zip\\Windows-Skydive-master.zip" `
  --archive "04-openskydive-thinkflow=$zip\\openSkydive-main.zip" `
  --archive "05-localdive=$zip\\localdive-main(1).zip" `
  --archive "06-freefall-windows=$zip\\freefall-windows-main(1).zip" `
  --archive "07-zerodrag=$zip\\ZeroDrag-main(1).zip" `
  --archive "08-opendive-elreco=$zip\\opendive-main.zip" `
  --archive "09-opendive-bothari=$zip\\opendive-main (1)(1).zip" `
  --archive "10-jiwa=$zip\\jiwa-main(1).zip" `
  --report-csv "$env:TEMP\\personal-skydive-source-reconciliation.csv"
```

The script also supports a partial run with any one or more `--archive PROJECT_ID=ZIP_PATH` arguments. It returns exit code 0 when no critical mismatches are found and 2 when an input or integrity error is detected.

## Status meanings

| Status | Meaning |
|---|---|
| `MATCH_UNMODIFIED` | Local file bytes exactly match the original ZIP member. |
| `MATCH_AFTER_HEADER_STRIP` | Removing the injected audit header in memory makes the local file match the ZIP member. |
| `BINARY_MANIFESTED_NOT_IMPORTED` | The binary is intentionally absent from the text import and its hash matches the binary manifest. |
| `LOCAL_HASH_MISMATCH` | ZIP and original manifest agree, but the current imported file differs. This is particularly relevant to the 296 pre-existing paths. |
| `ARCHIVE_HASH_MISMATCH` | The supplied ZIP member does not match the original `sha256_before` value; check that the correct original ZIP was supplied. |
| `ARCHIVE_MEMBER_MISSING` | A manifest path is absent from the supplied ZIP. |
| `LOCAL_FILE_MISSING` | A manifest/ZIP text file is absent from the imported source tree and is not validated as an omitted binary. |
| `UNMANIFESTED_ARCHIVE_MEMBER` | A file exists inside the source root in the supplied ZIP but has no corresponding audit-manifest row. |
| `UNSAFE_*` / `DUPLICATE_*` | The verifier rejected a path or duplicate rather than following it or silently accepting it. |

A successful reconciliation is evidence of content identity for the supplied archive snapshot. It is not a build, runtime, security or license certification.
