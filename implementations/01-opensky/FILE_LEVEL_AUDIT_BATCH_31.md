# File-level code audit — Opensky (batch 31, main dependencies)

**Selection rule:** first four relative require() dependencies from the imported `app/main.js` that already exist in the remote source tree and were not listed as manually audited earlier.

No additional existing unreviewed relative dependencies were identified by this import scan.

## Review note

- Each selected file received a module-level dependency comment explaining its relationship to main.js and the privilege/request boundary.
- This first dependency-following pass is a navigation/documentation step. The next pass should inspect each file's actual functions and tests before treating it as semantically audited.
- Files already included in earlier batches were excluded from the unique count.
- Any path already present in the repository but absent from the original manual completed list may be an earlier source import; verify its provenance manifest before relying on it as ZIP-exact.
- No application, provider, native helper or test was executed.
