# Ten-project source import report — 2026-12-28

## Executive result

All ten audited source bundles are now represented in this repository's `implementations/` tree. The import covered **all 3,953 readable text files inside the ten project `source/` directories**, together with the readable audit sidecars that accompanied the ZIPs.

The ten ZIPs contain 4,402 catalogue files. A further 71 audit-sidecar files are present in the supplied bundles, producing 4,473 extracted files in total. The text import contained 4,024 files (3,953 source-tree files + 71 sidecars). The remaining **449 binary/non-UTF-8 assets (292.39 MiB)** are inventoried, with per-file SHA-256 and size, in [SOURCE_BINARY_ASSET_MANIFEST.csv](SOURCE_BINARY_ASSET_MANIFEST.csv). They were not pushed in this source-text batch. The manifest includes large demo videos, raster assets, audio samples, a nested Windows binary archive and other opaque assets.

## Per-project source-tree coverage

Counts below are taken from the recursive Git tree on `main` after all ten source imports. The denominator is the readable source-tree payload in the corresponding uploaded ZIP, not the total ZIP catalogue (which also counts binary/media content).

| Rank | Project | Readable source-tree files in bundle | Tracked under `implementations/.../source/` | Text source coverage |
|---:|---|---:|---:|---:|
| 01 | Opensky | 515 | 515 | 100% |
| 02 | Open Skydive (Valen Team) | 395 | 395 | 100% |
| 03 | Windows Skydive | 51 | 51 | 100% |
| 04 | openSkydive (ThinkFlowLab) | 966 | 966 | 100% |
| 05 | localdive | 342 | 342 | 100% |
| 06 | Freefall for Windows | 447 | 447 | 100% |
| 07 | ZeroDrag | 123 | 123 | 100% |
| 08 | OpenDive (elreco) | 522 | 522 | 100% |
| 09 | Opendive (BOT-HARI-01) | 223 | 223 | 100% |
| 10 | Jiwa | 369 | 369 | 100% |
| | **Total** | **3,953** | **3,953** | **100%** |

## Git import batches

Each project was committed as one project-level import commit. Existing paths were preserved rather than overwritten. The counts below are the actual source-transfer rows and new paths added by the import process.

| Batch | Project | Text transfer rows | New paths committed | Existing paths left unchanged | Commit |
|---:|---|---:|---:|---:|---|
| 01 | Opensky | 522 | 242 | 280 | [8fd4d036](https://github.com/Arhanpg/Personal-SkyDive/commit/8fd4d0369fbc2f8fc118084305eb6884c0c52bec5c6b9fd7c2bb199761fafb0b) |
| 02 | Open Skydive (Valen) | 402 | 400 | 2 | [ec6c9aad](https://github.com/Arhanpg/Personal-SkyDive/commit/ec6c9aad3f9e8505987b403fabb2fd0b238a1cd3ff7e6743f81fd767904ac5b1) |
| 03 | Windows Skydive | 59 | 57 | 2 | [49469a89](https://github.com/Arhanpg/Personal-SkyDive/commit/49469a89ddaff5c30d2b0d4689ed7abae32b9c03502dbbccb02ecea911d380a0) |
| 04 | ThinkFlow openSkydive | 973 | 971 | 2 | [6a009890](https://github.com/Arhanpg/Personal-SkyDive/commit/6a00989004df64e703ba9ad702fef226c13d71cb40de9542f38c50ea7d27b579) |
| 05 | localdive | 349 | 347 | 2 | [4af80c33](https://github.com/Arhanpg/Personal-SkyDive/commit/4af80c33f85a92e417d19fa86648c2b8aa81344c9991fb749f8cf0b40c231b21) |
| 06 | Freefall for Windows | 454 | 452 | 2 | [56c31b1b](https://github.com/Arhanpg/Personal-SkyDive/commit/56c31b1b7f971d3e6dd684d35765ee99b90449ef4d175af4bafd9f3cccf2da9f) |
| 07 | ZeroDrag | 130 | 130 | 0 | [d54fc53c](https://github.com/Arhanpg/Personal-SkyDive/commit/d54fc53c22dfcfc72df46f70874f6b8469dc89784391b7cc5d645bc84f24167f) |
| 08 | OpenDive (elreco) | 529 | 527 | 2 | [e00b492c](https://github.com/Arhanpg/Personal-SkyDive/commit/e00b492cbb01c148c656fd43efe492b6fde16c012252b08ce9e8f6dcb14e4e4f) |
| 09 | Opendive (BOT-HARI-01) | 230 | 228 | 2 | [899fd042](https://github.com/Arhanpg/Personal-SkyDive/commit/899fd0424766222ddb2313bfbc3d2f2c4bf1b2d74a0d7555112d1b65339db269) |
| 10 | Jiwa | 376 | 374 | 2 | [c7f26253](https://github.com/Arhanpg/Personal-SkyDive/commit/c7f26253ea9dca3e100665c7e49630b67b115895af073653ae3a96acd5e8176) |
| | **Total** | **4,024** | **3,728** | **296** | |

The 296 existing paths were not replaced. This includes the previously imported Opensky source paths and previously present metadata/provenance files. The first project was already partially populated before this bulk import, which explains its higher existing-path count. The two provenance files that differed from the ZIP were left intact rather than overwritten.


## Path coverage versus byte identity

The recursive Git-tree count confirms that every readable source-tree path from the bundle is represented under the matching implementation directory. For the 3,728 newly created paths, the file content was transferred from the supplied text snapshot. For the 296 pre-existing paths, the importer deliberately left the existing Git blobs untouched. A separate hash-reconciliation pass is required before claiming that every one of those 296 pre-existing blobs is byte-for-byte identical to the uploaded ZIP member. This distinction is especially relevant to the older Opensky import history and provenance sidecars.

## Binary and non-text assets

The 449 excluded assets sum to approximately 292.39 MiB. The manifest preserves each exact project-relative path, byte size, SHA-256, extension and MIME type. Main categories:

| Type | Files | Approx. size |
|---|---:|---:|
| JPEG | 179 | 21.81 MiB |
| PNG | 148 | 16.78 MiB |
| MP4 | 39 | 134.65 MiB |
| GIF | 37 | 46.02 MiB |
| WAV | 16 | 0.73 MiB |
| WebP | 8 | 0.11 MiB |
| ICO | 7 | 0.26 MiB |
| WOFF2 | 3 | 0.09 MiB |
| PCM | 2 | 0.07 MiB |
| ICNS | 2 | 1.15 MiB |
| PPTX | 2 | 3.57 MiB |
| Other types (PDF, XLSX, ZIP, JAR, Lottie, theme) | 6 | remainder |

The nested `implementations/03-windows-skydive/source/bin/hcu.zip` is included in the manifest and was not unpacked or executed. The MP4/GIF/raster/audio resources were also not executed or rendered during import. These files should be added selectively in a separate asset-import batch after size, license and runtime necessity review; the manifest means none of their paths or hashes are lost.

## Audit and verification boundaries

- All ten uploaded ZIPs passed archive integrity checks before extraction.
- The repository tree was fetched recursively after the ten commits; the response was not truncated.
- The tree contains 3,953 paths under the ten `source/` directories.
- For each new path, the importer wrote UTF-8 content from the supplied bundle under the same relative path. Existing Git paths were not overwritten. The 296 existing paths were skipped; their byte-for-byte equivalence with the ZIP snapshot was not asserted in this pass. Therefore, the 100% values above mean path coverage, not a fresh hash-identity certification of every pre-existing blob.
- The per-project `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, `FUNCTION_AUDIT.csv`, README/provenance material and earlier detailed Opensky batch reports remain committed.
- This import operation did **not** run application builds or test suites. It should not be described as runtime certification.
- Existing bundle-level syntax/audit results remain those recorded in each project's audit sidecars. No new syntax, Rust, TypeScript, Electron, Python runtime or Windows integration tests were executed during the Git import.
- The separate cross-repository findings F-01 through F-04 remain open/proposed as recorded in the regression and remediation reports; none is marked fixed by this bulk import.

## Repository state

All ten readable source trees are now in `main`. The remaining asset work is explicitly bounded by [the binary asset manifest](SOURCE_BINARY_ASSET_MANIFEST.csv). See [AUDIT_SUMMARY.md](AUDIT_SUMMARY.md) for the consolidated audit record.
