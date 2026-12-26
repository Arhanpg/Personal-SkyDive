# File-level code audit — Opensky (batch 32, main dependency pass)

**Selection:** the next four direct `require()` dependencies of `app/main.js` that existed in the imported application tree and were not on the earlier manually completed list.



## Review status

- Each source receives a module-level comment marking it as a main-process dependency and reminding that renderer input must remain untrusted.
- This is an import/dependency navigation pass. A separate function-level semantic review and related-test inspection are still required before each selected file can be marked deeply audited.
- Source-version note: these files were present in the imported upstream snapshot; their individual raw ZIP hashes were not independently verified in this pass. Treat them as provenance-pending until compared to the archive.
- No Electron app, native helper, provider, microphone, screenshot or automated test was run.
