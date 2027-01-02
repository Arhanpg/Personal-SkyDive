# Personal-SkyDive — post-roadmap architecture extensions (2027)

**Status:** PROPOSED, append-only architecture horizon.  
**Current canonical roadmap:** the repository's existing roadmap and `docs/INDEPENDENT_EXECUTION_PLAN_2026-12-31.md`.  
**Current programme scope:** Windows-first native operator, browser and supervision surfaces.

## 1. Preservation rule

Do not renumber, delete, reorder or silently redefine any existing phase. The additions below are proposed after the current canonical phase sequence (ending at Phase 17 where numbered) and must be approved as the next roadmap increment before implementation. They do not mark any phase complete. Existing architecture decisions remain binding unless changed through a new ADR with evidence and owner approval.

The companion `skill-packs/phase-skill-pack.v1.json` is a workflow overlay. Its `PHASE_AUDIT`, `PHASE_DESIGN`, `PHASE_IMPLEMENTATION`, `PHASE_VERIFICATION`, `PHASE_RELEASE` and `BOSS_HANDOFF_READINESS` identifiers are lifecycle steps, not replacements for these numeric phases.

## 2. Proposed append-only horizon

### Phase 18 — Native permission and identity hardening

Bind approvals to user, device, session, exact action, target and expiry. Add revocation, secure-field exclusion and device identity tests; desktop policy remains the final authority.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

### Phase 19 — Multimodal observation and artifact lineage

Standardize time-stamped screen/AX/DOM observations with redaction, checksums, frame references and source-device metadata. Keep observation distinct from action and persist only permitted artifacts.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

### Phase 20 — Durable workflow recovery

Add checkpoints, action reconciliation, session leases and restart-safe pause/resume. Unknown outcomes must enter a reconciliation state rather than repeat an input action.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

### Phase 21 — Resource-aware local orchestration

Schedule browser, CPU, GPU, voice and capture tasks under explicit memory/VRAM/concurrency budgets. Add queue back-pressure and safe degradation when local resources are constrained.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

### Phase 22 — Operational telemetry and diagnostics

Add privacy-minimized action traces, policy-decision logs, cancellation latency, stale-target rates, failure classification and diagnostics that do not record secrets or page contents by default.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

### Phase 23 — Companion federation and release lifecycle

Version desktop, browser extension, web/PWA and mobile companion contracts. Add pairing rotation, compatibility negotiation, signed release evidence and controlled migration of existing paired devices.

**Exit evidence:** versioned design/contract where relevant, implementation or governance artifact, positive and negative tests, failure/recovery checks, exact commit and reproducible verification record.

## 3. Execution protocol

For each proposed phase:
1. Audit the latest commit, canonical roadmap, source tree and actual test/runtime evidence.
2. Confirm prerequisites, phase scope, ownership and compatibility impact.
3. Load required skills from the local SkillPack and verify the exact SkillManifest version and owner path.
4. Design the change and acceptance matrix before implementation.
5. Implement in the repository's existing architecture; avoid adding a new service when a library, CLI, schema or worker is sufficient.
6. Run unit, integration, contract, negative, security/rights, cancellation/recovery and domain evaluation tests appropriate to the change.
7. Update status, architecture decisions, migration/rollback, runbooks and evidence.
8. Evaluate Boss readiness separately. A successful standalone phase does not imply `BOSS_READY`.

## 4. Release and stop conditions

A phase remains `PLANNED` until the owner approves it. It can become `PASS` only with the exact commit SHA, environment/toolchain, test commands, outputs and retained evidence. Stop on an unresolved authorization/rights issue, schema incompatibility, destructive migration without rollback, unbounded retry/resource use, missing approval, or a material regression.

**No automatic deployment, publication, spend, merge or destructive data action is authorized by this proposal.**

## 5. Relationship to ecosystem architecture

Use the shared SkillManifest and SkillPack definitions in [New-Architecture-](https://github.com/Arhanpg/New-Architecture-/tree/main/schemas/skills/v1), the shared domain contracts in [schemas/ecosystem/v1](https://github.com/Arhanpg/New-Architecture-/tree/main/schemas/ecosystem/v1), and the ecosystem adoption guide in [Skills.md-](https://github.com/Arhanpg/Skills.md-/blob/main/docs/SKILL_ADOPTION_AND_PHASE_EXTENSION_2026-12-31.md). Keep this repository's domain algorithms and data authoritative here; Boss only orchestrates the verified interface.


## 6. Media and social-data local operator extension (proposed)

MoneyPrinterTurbo shows useful local-operation patterns around CLI/desktop packaging, private configuration, task progress, safe workspace paths and artifact retention. Monid's public setup offers either a remote MCP endpoint or CLI skill; adding it locally must not silently install software or create credentials.

### Personal-SkyDive phases 24–29 (append-only)
- **Phase 24:** Approved local media workspace/install roots and verified tool-source/release intake.
- **Phase 25:** User-visible MCP/CLI setup proposal with exact filesystem/network effects and scoped credential storage.
- **Phase 26:** Job monitor for queued/running/failed/completed/cancelled local or remote runs, with safe resume and stop semantics.
- **Phase 27:** Media/social artifact staging, hashes, metadata and retention controls; no arbitrary-path writes.
- **Phase 28:** Cost/rights summary and separate approval for paid runs, account sign-in and external publishing.
- **Phase 29:** Local-operation audit evidence and adversarial tests for workspace confinement, secret redaction and prompt-injection resistance.

Preserve SkyDive's permission model and browser-first boundaries owned by other specialists. No unattended posting or arbitrary shell execution is introduced.


## Personal-SkyDive phases 30–31 — browser-engine research and dependency trust

### Phase 30 — Browser runtime comparison and compatibility boundary

Record a comparative evaluation of the current OS-provided WebView/browser runtime against a standalone engine such as [Ladybird](https://github.com/LadybirdBrowser/ladybird). Compare standards coverage, Windows support, media/codecs, accessibility, security patch cadence, process isolation, extension model, download/cookie/session controls, memory footprint, startup cost and update mechanism. Keep the browser engine behind a narrow runtime adapter. Do not replace the accepted Tauri/WebView architecture unless reproducible evidence and a new owner-approved ADR justify it.

**Source:** Ladybird archive (BSD-2-Clause, 66,093 files, 302,429,193 uncompressed bytes; uploaded twice with identical SHA-256). It is a browser engine, not a drop-in desktop agent or small embedded component. No engine code is imported.

### Phase 31 — Browser runtime supply-chain and isolation gate

For the selected runtime, pin the exact runtime version and OS channel, verify publisher/integrity, record patch/update source, test renderer/network/process isolation and validate download/session paths. Keep local desktop policy as the authority for screen capture, credentials, approvals and input execution. A browser renderer or page cannot grant itself additional filesystem/network permissions. Test prompt injection in page content, malicious downloads, cross-origin redirects, cookie isolation, DNS/IP rebinding, renderer crash and upgrade rollback.

**Reference:** central `security.skill-supply-chain-review`. Exit evidence includes a versioned compatibility matrix, threat-model delta, pinned runtime source and negative isolation tests.

Phases 30–31 are proposals only. Do not fetch/build the full Ladybird tree, install a new browser engine, change WebView settings or modify runtime without a separately approved evaluation.
