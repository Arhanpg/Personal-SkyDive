# Phase 0 decision log

**Status:** Working decisions; product-owner confirmation is outstanding where marked.

| ID | Decision | Rationale | Alternatives considered | Status / revisit trigger |
|---|---|---|---|---|
| D-001 | Build a new unified product; do not turn the ten research snapshots into one runtime by copying wholesale | Snapshots use different architectures, runtimes, licenses and safety assumptions | Fork one project; merge codebases | Accepted as working baseline; revisit only with provenance and technical evidence |
| D-002 | Windows-first desktop is the primary execution product | Desktop is the user-visible, local authority and initial supported target | Web-first/cloud agent; mobile-first | Proposed; confirm minimum Windows version/build |
| D-003 | Tauri 2 + Rust core + React/TypeScript UI | Narrow native boundary, typed IPC and shared UI; consistent with blueprint ADR | Electron-only; Python desktop core | Proposed; Phase 1 spike may revise based on native capability evidence |
| D-004 | Desktop owns policy, approvals, observation and native input | Avoid privileged cloud/UI/model bypass | Cloud-authoritative execution | Non-negotiable |
| D-005 | Core Observe/Guide must work without a cloud account | Local-first privacy and availability | Cloud required for all tasks | Non-negotiable |
| D-006 | Read-only observation precedes native input | Minimizes early safety risk and enables grounded actions | Build input and perception simultaneously | Non-negotiable |
| D-007 | Deny-by-default deterministic authorization; model never authorizes | LLM output is untrusted and non-deterministic | Model confidence/risk label controls action | Non-negotiable |
| D-008 | Consequential operations always require exact-action approval | Prevents silent external and irreversible effects | Blanket user consent; broad session approval | Non-negotiable |
| D-009 | SQLite local-first; PostgreSQL later for cloud metadata | Offline local operation and relational cloud metadata separation | Single cloud database; local-only database | Proposed; revisit at Phase 13 |
| D-010 | Playwright/CDP with isolated browser profile | Semantic browser control while protecting personal profile | Reuse personal browser profile; screenshot-only | Proposed; confirm Chromium-first support |
| D-011 | iOS companion is PWA supervision, not arbitrary iOS computer control | Platform API limits and desktop authority model | Native system-wide iOS automation promise | Accepted boundary |
| D-012 | Hosted providers are adapters, not policy engines | Allows choice while preserving local enforcement | Provider-specific direct actions | Non-negotiable |
| D-013 | Remote requests are locally reauthorized; offline means not delivered | Prevents remote authority bypass and false success | Server-authorized actions / optimistic delivery | Non-negotiable |
| D-014 | Keep historical source/audit material and patch proposals intact | Maintains evidence/provenance and avoids destructive migration | Clean repository rewrite | Accepted; Phase 0 creates docs alongside existing material |
| D-015 | Do not claim runtime tests or security certification for a design-only phase | Honest evidence boundary | Treat static/source checks as runtime proof | Non-negotiable |
| D-016 | Phase exits require automated tests plus documented manual/native evidence | OS integration cannot be proven by unit tests alone | Unit-test-only release gate | Proposed; refine in test governance |

## Product-owner decisions still open

1. **Platform support:** Is Windows 10 a required supported baseline, or may the first supported release be Windows 11 only? Specify minimum build and x64/ARM64.
2. **Hosted AI routing:** Should hosted providers be disabled by default, enabled only after explicit configuration, or unavailable until an explicit task-level opt-in?
3. **Media retention:** Should screenshot/transcript persistence remain off by default (recommended), with task-scoped memory only?
4. **Browser:** Is Chromium/Edge the first supported semantic browser, with other browsers deferred?
5. **MVP user model:** Confirm single-user, one active desktop session initially (recommended).
6. **Data export:** Should telemetry and diagnostic upload be fully opt-in and previewed (recommended)?

Do not quietly resolve these decisions in code. Record the owner's choice and any requirement/threat/architecture/test changes in a follow-up decision entry.
