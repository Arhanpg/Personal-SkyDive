# Source, licensing and provenance baseline

**Version:** 0.1.0 | **Status:** Review register; not legal advice

## 1. Repository baseline

The current repository is a research/audit workspace plus a proposed new product. It contains ten imported implementation snapshots under `implementations/`, their project/file/function audit sidecars, supplemental regression/audit documents and upstream patch proposals. These snapshots remain separate research artifacts; Phase 0 does not merge them into the new runtime or imply that source-present capabilities have been validated.

The README records 3,953 readable text source files committed, 449 binary/non-UTF-8 assets inventoried but not uploaded, and 296 pre-existing paths whose byte identity against original ZIP members was not certified. The source-import report and manifest remain the authority for those counts; do not silently change them.

## 2. Provenance principles

- Keep each source snapshot, original license file and copyright notice intact.
- Do not copy files from imported implementations into the unified product until project-specific license and provenance gates are satisfied.
- Record upstream repository URL, commit/tag, archive date/hash, license expression, notices, modifications and destination paths for every reused file.
- Preserve derivative attribution, patent notices and third-party notices.
- Do not treat an audit header or repository presence as proof of authorship or license compatibility.
- Treat binaries, fonts, models, datasets, icons, screenshots and other assets as separate licensing objects.
- Keep patch proposals in `upstream-patches/` distinct from production code and upstream contributions.

## 3. Known review gates from current repository records

| ID | Source | Known issue / caveat | Gate before reuse or redistribution |
|---|---|---|---|
| L-01 | OpenDive / elreco | Uploaded LICENSE attribution discrepancy against Opensky is recorded in existing SECURITY_REVIEW.md | Resolve exact origin, authorship and license with upstream evidence; do not redistribute copied code pending review |
| L-02 | Freefall for Windows | Derivative lineage and attribution need confirmation | Verify base project, derivative license and retained notices |
| L-03 | All ten snapshots | Source imports include readable text; binary/non-UTF-8 assets are separately inventoried | Review each asset license, provenance and hash before use |
| L-04 | All ten snapshots | Source-present capability does not prove current runtime behavior or platform compatibility | Revalidate code, dependencies, tests and OS support before adapting |
| L-05 | Imported dependencies | Historical dependency manifests may be outdated or vulnerable | Re-resolve versions, advisories and license obligations before product adoption |
| L-06 | Fonts/icons/models/media | Non-code assets can have independent terms | Keep asset-level source, license and modification records |

## 4. Required reuse record

For each proposed reused component, capture:
- component ID and exact file(s);
- upstream project, canonical URL and immutable commit;
- original license and applicable notice text;
- copyright holders/authors;
- dependency and transitive asset obligations;
- modifications and generated/AI-assisted portions;
- compatibility/security review;
- target repository path;
- approver and review date.

## 5. Phase 0 disposition

No upstream implementation source has been copied into a unified application in this Phase 0 change. Existing source snapshots, audit histories and patch proposals are preserved. Product implementation phases must use clean-room design where provenance is uncertain and obtain human/legal review before redistributing disputed material.

This register is a project engineering control, not a legal opinion.
