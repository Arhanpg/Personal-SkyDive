# Phase 0 exit criteria and evidence checklist

Phase 0 is complete only when all mandatory evidence has been reviewed and the product owner has accepted the baseline. A documentation commit or PR merge alone does not constitute sign-off.

## Mandatory deliverables

- [x] Product charter and initial scope baseline authored.
- [x] Existing blueprint, capability catalogue, requirements and architecture identified as source-of-truth working documents.
- [x] Capability register created from the blueprint's capability catalogue and roadmap.
- [x] Threat model and safety invariants authored.
- [x] Data classification and logical data-flow model authored.
- [x] Abuse cases mapped to future verification evidence.
- [x] Source/provenance and known license review gates recorded.
- [x] Decision log and unresolved product-owner choices recorded.
- [x] Requirement/capability/threat/test traceability matrix created.
- [x] SRS and phase-by-phase test strategy authored.
- [x] Documentation integrity validator, unit tests and GitHub Actions workflow added.
- [x] Existing repository baseline and merged blueprint status reconciled in root README.
- [ ] Product owner approves charter, scope and open decisions.
- [ ] Security reviewer approves threat model and residual-risk acceptance.
- [ ] Licensing reviewer resolves L-01/L-02 before any affected source reuse.
- [ ] Architecture reviewer verifies all data flows and trust boundaries against the target architecture.
- [ ] Phase 0 documentation validation workflow passes on the final PR head.

## Validation performed for this documentation baseline

- Repository identity and default branch read from GitHub.
- Current `main` SHA recorded: `ddb0402f42559a9ba543c1f762a3a790fae486e6269`.
- PR #5 verified as merged; the blueprint documents exist on `main`.
- Existing repository source/audit files were retained; this change adds Phase 0 documents and fixes stale root index/status.
- Automated documentation-validation tests: **added; local execution and CI result pending**. These validate CSV/document integrity only. Application/runtime tests: **not applicable / not run**; Phase 0 creates no application runtime.
- Threat-model review, legal review and product-owner sign-off: **pending**.

## Evidence policy

Every future test record must state: test ID, requirement/threat IDs, exact command/environment, fixture or target, expected result, observed result, pass/fail/skip, artifact/log link, timestamp, commit SHA and limitations. Never combine mocked tests with native OS tests or describe static inspection as black-box runtime validation.
