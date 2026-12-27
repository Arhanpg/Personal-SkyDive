# Import the audited ZIP source snapshots

> **Current GitHub status (2026-12-28):** the readable source trees from all ten uploaded bundles have already been imported to main. The recursive tree confirms 3,953 text paths under the ten implementations/*/source/ directories. Do not run the historical bulk import script as a new import step unless you are reconstructing a clean local clone and have reviewed its staging output. The 449 binary/non-UTF-8 assets (292.39 MiB) are listed with hashes in SOURCE_BINARY_ASSET_MANIFEST.csv and were not uploaded in the source-text batches. See FULL_SOURCE_IMPORT_REPORT_2026-12-28.md for batch commits and coverage.


The audited source bundles were produced from the ten ZIP archives uploaded for this project. Download all ten project ZIPs from the ChatGPT response and extract each into a local clone of this repository's root. Each project archive already contains the complete upstream tree under implementations/<rank-id>/source/, its updated source README, PROJECT_AUDIT.md, FILE_AUDIT.md, FILE_AUDIT.csv, FUNCTION_AUDIT.csv and provenance/checksum notes.

## Windows PowerShell

1. Clone or update the repository:
```powershell
git clone https://github.com/Arhanpg/Personal-SkyDive.git
cd Personal-SkyDive
git pull --ff-only origin main
```
2. Extract each downloaded project ZIP into this directory, preserving the implementations/ folder structure. Allow replacement of the older placeholder UPSTREAM.md and UPSTREAM_COMMIT.txt files.
3. Extract the separate index/import-script ZIP into the repository root. It contains README.md, AUDIT_SUMMARY.md, SECURITY_REVIEW.md and the push script.
4. Run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\scripts\push-audited-sources.ps1
```

The script checks repository identity, main branch, all ten project audit manifests, GitHub's 100 MB single-file limit and whitespace errors. It then commits and pushes the audited source trees and audit documents. It never force-pushes.

## Important

The ZIP exports do not include Git metadata, so their exact originating commit SHA cannot be recovered from the ZIP alone. SHA-256 hashes are recorded in each UPSTREAM.md and UPLOADED_ZIP_CHECKSUMS.txt. Keep each upstream license and copyright notice. The source audit has not run the applications or their tests.