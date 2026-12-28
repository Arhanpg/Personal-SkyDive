# Phase 0 — Product alignment, source baseline and threat model

**Status:** Implemented as a documentation and governance baseline; awaiting product-owner review.  
**Baseline commit:** `main@ddb0402f42559a9ba543c1f762a3a790fae486e6269`  
**Blueprint:** [PR #5](https://github.com/Arhanpg/Personal-SkyDive/pull/5), merged 2026-12-28.

## Contents

| Document | Purpose |
|---|---|
| [Product charter and scope](PRODUCT_CHARTER.md) | Product definition, users, goals, non-goals, MVP boundary and glossary |
| [Software requirements specification](SOFTWARE_REQUIREMENTS_SPECIFICATION.md) | Functional, safety, privacy, platform, reliability and testability requirements |
| [Test strategy](TEST_STRATEGY.md) | Unit/white-box, black-box, integration, E2E, security, native and regression gates |
| [Capability register](CAPABILITY_REGISTER.csv) | Capability ID, priority, phase, platform, dependency, state, evidence and owner |
| [Threat model](THREAT_MODEL.md) | Assets, trust boundaries, adversaries, threats, mitigations and residual risks |
| [Data classification and flows](DATA_CLASSIFICATION_AND_FLOWS.md) | Data categories, sensitivity, storage, routing, retention and prohibited flows |
| [Abuse cases and safety requirements](ABUSE_CASES.md) | Misuse stories, expected fail-safe outcomes and verification evidence |
| [Source and licensing provenance](SOURCE_AND_LICENSING_BASELINE.md) | Imported-source provenance, attribution gates and unresolved legal checks |
| [Decision log](DECISION_LOG.md) | Phase 0 decisions, rationale, alternatives and review triggers |
| [Requirements traceability](REQUIREMENTS_TRACEABILITY.csv) | Requirement-to-capability-to-threat-to-test linkage |
| [Exit checklist](EXIT_CRITERIA.md) | Acceptance evidence, reviewer sign-off and outstanding decisions |
| [Documentation validator](../../scripts/validate_phase0.py) and [unit tests](../../scripts/tests/test_phase0_baseline.py) | Automated integrity/traceability checks; not application runtime tests |

## Baseline rules

1. Phase 0 creates the product baseline; it does not claim that the unified application exists.
2. Existing research snapshots, audit records and upstream patch proposals are retained. Phase 0 does not delete or rewrite them.
3. Desktop is the sole authority for local observation, policy authorization and native input.
4. Model output, page content, documents, email, tool results and remote commands are untrusted inputs.
5. Unknown operations deny by default. The UI/cloud/MCP layers cannot create or widen local capabilities.
6. State-changing consequential actions always require a fresh approval bound to the exact action and target.
7. Private mode never silently falls back to broader capture.
8. Runtime, OS, packaging and end-to-end tests are phase-specific. Phase 0 records review evidence only; it does not report runtime tests.
9. "Local-only" is an enforced network/data-routing policy, not a label or provider preference.
10. Any changed scope, trust boundary or data route must update requirements, threat model, data-flow, ADR and tests together.

## Review status

The documents are ready for review. Product-owner approval is still required for open decisions listed in [the decision log](DECISION_LOG.md). A PR merge is not implied by this status.
