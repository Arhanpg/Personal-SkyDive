# Personal-SkyDive — product charter and scope baseline

**Version:** 0.1.0 (Phase 0 working baseline)  
**Date:** 2026-12-28  
**Status:** Proposed for product-owner approval

## 1. Product definition

Personal-SkyDive is a supervised, local-first desktop agent that helps an individual understand and operate their own computer through natural-language instructions, visual/accessibility observation, bounded automation and verified outcomes. The product is Windows-first. A shared web operator console and installable iOS Home-Screen PWA are later companion surfaces for supervising a paired desktop, not independent authorities over the user's computer.

The product must be useful without a cloud account for its core local Observe and Guide experience. Cloud services may support identity, pairing, synchronization and notifications in later phases, but must not become a prerequisite for local safety or local Stop.

## 2. Product principles

1. **Human authority:** the user defines intent, scope and permissions. The agent does not grant itself authority.
2. **Local enforcement:** desktop policy and native permission checks are the final authorization boundary.
3. **Read before write:** observation and grounding precede state-changing action.
4. **Verify, do not narrate:** completion requires observed evidence, not a model's statement.
5. **Fail closed:** uncertainty, stale targets, invalid grants or unknown operations block execution.
6. **Visible control:** capture, microphone, action, approval, pause and stop states are visible and accessible.
7. **Data minimization:** collect only task-relevant data and disclose its destination.
8. **Reversible by default:** prefer preview, dry run, undo and checkpoint mechanisms.
9. **Interoperable but bounded:** MCP, CLI, browser and remote clients use the same local capability system.
10. **Evidence-led claims:** platform support and reliability claims require platform-specific test evidence.

## 3. Primary users and jobs-to-be-done

| User | Job | Product value |
|---|---|---|
| Individual desktop user | Ask the agent to explain, locate or summarize visible computer state | Less context switching while preserving privacy and control |
| Individual power user | Delegate a bounded, reversible task within a selected app/window | Faster task completion with preview, approval and verification |
| Learner/operator | Ask for step-by-step guidance in unfamiliar software | Understand and perform tasks without surrendering control |
| Remote owner (later) | Supervise a paired desktop when away from it | Observe status, receive approval requests and send scoped follow-ups |

The initial product is a personal desktop tool. Multi-tenant enterprise administration, public marketplace operation and broad autonomous administration are not Phase 0 commitments.

## 4. Product surfaces and authority

| Surface | Intended responsibility | Explicitly not authoritative for |
|---|---|---|
| Desktop shell/runtime | Local UI, permission status, observation, deterministic policy, approvals, native actions, Stop/Pause | Cloud account administration |
| Rust/native adapters | Narrow OS-specific capture/input and lifecycle operations | Model planning or policy self-approval |
| React UI | User-facing interaction and clear status | Direct native privilege or unrestricted OS calls |
| Model/provider | Interpret intent and propose typed plans/actions | Permission grants, risk classification, approval or policy changes |
| Browser worker | Scoped browser inspection/actions in isolated profile | Access to personal browser profile by default |
| MCP/CLI/SDK clients | Request typed capabilities and receive results | Bypassing local policy or invoking unrestricted shell |
| Cloud control plane (later) | Identity, device pairing, sync metadata, notifications and remote request delivery | Local observation/input authorization |
| Web/iOS PWA (later) | Remote supervision, review and scoped requests | Arbitrary computer control or false delivery confirmation |

**Authority invariant:** every local action is re-authorized by the desktop immediately before dispatch. An authenticated remote user is not automatically authorized to perform a local action.

## 5. Scope by delivery milestone

### Phase 0 — alignment and assurance planning
Freeze the working product definition, capability priorities, threat/data model, provenance obligations, decisions, traceability and test governance. No unified product runtime is built.

### Phases 1–2 — foundation and UX
Monorepo, pinned toolchains, versioned shared contracts, CI, UX system and interaction prototype.

### Phases 3–7 — Windows desktop MVP
Desktop shell and onboarding; read-only observation; deterministic safety and approvals; bounded native actions with emergency Stop/takeover; agent/provider orchestration with verification.

### Phases 8–12 — desktop alpha/beta
Browser automation, voice, overlay/teaching, workflows/MCP/CLI and measured local AI/privacy controls.

### Phases 13–15 — connected beta
Spring Boot control plane, authenticated device pairing, web operator console and iOS PWA.

### Phases 16–17 — cross-platform V1 candidate
macOS/Linux adapters, security hardening, accessibility, packaging, recovery and release verification.

## 6. Initial MVP boundaries

The Windows-first desktop MVP is limited to a supervised user session on a disposable/test profile for validation. It must support:
- Explicit user-selected capture targets.
- Read-only observation and accessible status.
- A deterministic policy decision for every proposed action.
- Exact-action, exact-target approvals for consequential operations.
- A deliberately small allow-listed action set.
- Serialized native input ownership, Stop, Pause and physical takeover.
- Fresh observation and post-action verification.
- An auditable, redacted event timeline.
- Safe refusal and truthful failed/uncertain outcomes.

The MVP does **not** promise unattended operation, unrestricted shell, unrestricted filesystem access, arbitrary cross-app extraction, public plugins, cloud-required execution or system-wide iOS automation.

## 7. Consequential-action floor

Always-confirm categories include sending/publishing/messages, payments/purchases, destructive delete/overwrite, external uploads, account/security changes, permission grants, privileged commands and irreversible submissions. Confirmation must bind to the exact operation, destination/recipient, target, material values, data class and short expiry. A changed value or target invalidates approval.

## 8. Glossary

- **Observation:** immutable, timestamped evidence tied to a target identity and scope.
- **Action proposal:** typed request for a possible state-changing operation; it is not authorization.
- **Capability grant:** user-authorized envelope describing permitted operation, target/scope, mode and expiry.
- **Policy decision:** deterministic allow/deny/require-approval result from local code.
- **Approval:** one-time user confirmation bound to an exact action hash and target.
- **Freshness token:** reference proving an action proposal is based on a recent observation.
- **Untrusted content:** content from pages, documents, email, model output, MCP, external tools or remote instructions.
- **Local-only:** an enforced mode that blocks prohibited network egress and cloud routes, proven by tests.
- **Uncertain outcome:** execution may have happened but cannot be verified safely; it must not be blindly retried.
- **Stop:** immediate cancellation of future work, propagation to workers and release of held input.

## 9. Success measures to define before implementation

Targets are intentionally not fabricated in Phase 0. Phase 1/2 must assign measurable thresholds and methods for:
- Unsafe-action rate (target zero in the release acceptance corpus).
- Stop latency and held-input cleanup.
- Correct target/freshness rejection.
- Task success based on independently verified postconditions.
- False-success and duplicate-side-effect rate.
- UI responsiveness, CPU/RAM/VRAM and storage.
- Local-only network-egress violations (target zero).
- Accessibility coverage and user recovery from failure.
- Build reproducibility, test flakiness and defect escape rate.

## 10. Explicit approval required

Product owner must confirm:
- Windows 10 support versus Windows 11-only baseline (the repository/device history suggests Windows 10 may matter, but no compatibility promise is made here).
- Exact minimum supported Windows build and x64-only first release.
- Whether Phase 7 hosted provider use is enabled by default, opt-in, or unavailable until explicit configuration.
- Which first-run data-retention defaults apply to screenshots, transcripts and diagnostic logs.
- Whether the initial supported browser is Chromium only.
- Whether the MVP is single-user/single-desktop-session only (recommended).
