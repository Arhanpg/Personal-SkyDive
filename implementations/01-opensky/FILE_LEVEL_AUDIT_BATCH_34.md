# File-level code audit — Opensky (batch 34, dependency function maps)

**Files covered:** No paths resolved from B31–B33.

This pass adds function-level navigation comments to the modules selected through main.js dependency passes 31–33. For each function, the comment records its actual signature, source-level operation categories detected inside its body and direct local call-site names. Those labels are static hints, not a substitute for manual control-flow review.



## Findings and limits

1. The comments are generated from the current source bodies and function signatures, not inferred from filenames alone.
2. Operation categories are keyword heuristics (filesystem, IPC, process, accessibility, audio, etc.) and should not be treated as a definitive permission or execution classification.
3. This is a structural navigation pass. A true semantic review still needs to trace branches, error paths, awaited operations and related tests.
4. The selected modules originate from the existing upstream snapshot import; their individual uploaded-ZIP blob hashes remain provenance-pending.
5. No runtime, test, native helper, network or GUI operation was executed.
