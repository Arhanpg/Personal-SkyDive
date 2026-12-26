# File-level code audit — Opensky (batch 33, main dependency index)

**Selection:** up to four direct relative imports of `app/main.js` that exist in the imported application tree and are not covered by the earlier manual file list or dependency passes in batches 31–32.



## Findings and limits

1. Each module received a main-process dependency boundary comment.
2. Import and declaration lists were generated from the actual committed source content.
3. The current import is an upstream snapshot already present in the working repository; exact ZIP member hash comparison for these four files is not complete. Treat provenance as pending.
4. This is a structural/index pass, not a full semantic audit of the functions shown. Review each file's side effects and related tests before closing it.
5. No app, provider, browser, OS permission, native helper or test was executed.
