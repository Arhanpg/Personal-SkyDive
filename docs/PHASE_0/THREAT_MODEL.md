# Personal-SkyDive — threat model

**Version:** 0.1.0 | **Status:** Working baseline for security review  
**Method:** asset inventory, trust-boundary analysis, abuse cases and STRIDE-inspired threat enumeration. This is a design threat model, not a penetration-test report or security certification.

## 1. Security objectives

- Prevent unauthorized, unintended or out-of-scope local actions.
- Prevent untrusted content from changing system instructions, capabilities or policy.
- Keep private data within user-approved task scope and declared destinations.
- Preserve immediate local Stop/Pause/takeover even during provider, network or UI failure.
- Prevent stale, duplicated, replayed or mis-targeted actions.
- Make failures, refusals, partial completion and uncertainty truthful and auditable.
- Protect credentials, session tokens, logs, artifacts and local configuration.
- Keep local authority independent of cloud availability and authenticated remote requests.

## 2. Assets and security properties

| Asset | Confidentiality | Integrity | Availability / safety |
|---|---|---|---|
| Screen frames, OCR, accessibility tree | High | High | Capture must be scoped and stoppable |
| Audio and transcripts | High | High | Mic must be explicit, interruptible |
| Credentials, cookies, tokens | Critical | Critical | Must not enter model context/logs |
| Capability grants and approvals | Critical | Critical | Must be exact, expiring, revocable |
| Input device ownership / held keys | Medium | Critical | Cleanup and Stop are safety-critical |
| Action/session journal | High | High | No false success; tamper-evident design later |
| Browser profile and page state | High | High | Isolated profile; untrusted content |
| Local database and settings | High | High | Migration, backup and corruption recovery |
| Cloud pairing and device metadata | Medium/High | Critical | Revocation, replay protection, tenant isolation |
| Model/provider requests and outputs | High | High | Treat outputs as untrusted; bounded and validated |
| Build, signing and update pipeline | Medium | Critical | Supply-chain integrity; signed release artifacts |

## 3. Trust boundaries

1. **TB-1 User ↔ application UI:** UI state may be stale, spoofed or manipulated; UI cannot itself authorize native actions.
2. **TB-2 UI/WebView ↔ Rust core:** IPC must use narrow typed commands, explicit allowlists and runtime validation; no arbitrary shell/eval.
3. **TB-3 Rust core ↔ OS adapters:** OS results may be incomplete, raced or misidentified. Recheck target identity and permissions at dispatch.
4. **TB-4 Desktop ↔ model/provider:** prompts, media and responses may leak or be malicious. Provider routing is explicit; model output has zero authority.
5. **TB-5 Desktop ↔ browser/content:** page/document/email/terminal content is attacker-controlled evidence, never policy.
6. **TB-6 Desktop ↔ MCP/CLI/SDK:** clients may be compromised, malicious or buggy. Authentication, schemas, capabilities, quotas and cancellation required.
7. **TB-7 Desktop ↔ cloud control plane:** network messages may be delayed, replayed, reordered or forged. Desktop re-authorizes every request.
8. **TB-8 Web/iOS PWA ↔ cloud:** credentials, sessions and remote commands require authentication, CSRF/origin protections and least privilege.
9. **TB-9 Build/dependency/update pipeline:** dependency, registry, artifact or signing compromise can replace trusted code.
10. **TB-10 Local data ↔ backup/export/diagnostics:** exports may disclose screenshots, tokens, paths and transcripts; redact and minimize.

## 4. Threat actors and assumptions

| Actor | Capability | Assumption / limit |
|---|---|---|
| Malicious web page/document/email | Prompt injection, hostile links/forms, misleading UI | Content is untrusted even when displayed in a trusted app |
| Malicious/compromised MCP client | Sends malformed, repeated or over-scoped tool calls | Client is not trusted merely because it is local |
| Compromised model/provider | Returns unsafe plans, fabricated state, disclosure requests | Provider output never authorizes action |
| Malicious local process/user-space malware | Reads accessible files, races windows, injects UI | User-space app cannot defend against a fully compromised OS/admin |
| Stale/replayed remote sender | Resends delayed/duplicated commands | Network delivery is at-least-once/uncertain unless protocol proves otherwise |
| Accidental operator error | Wrong window, recipient, amount, scope or mode | Confirmation and target previews must be specific |
| Supply-chain attacker | Malicious dependency, build action or artifact | Pinning/scanning/reproducible provenance reduce but do not eliminate risk |

Assumptions: the operating system and hardware are not fully compromised; the user controls the local device; provider/cloud services may be unavailable or untrusted; network delivery is unreliable; imported source snapshots are not trusted production dependencies.

## 5. Threat register

| ID | Threat / abuse path | Impact | Likelihood | Priority | Required control / design response | Verification evidence |
|---|---|---|---|---|---|---|
| T-01 | Page/document injects instructions to reveal files or perform another task | Exfiltration or unauthorized action | High | P0 | Strict separation of system policy from untrusted content; typed tool allowlist; user scope; no content-driven grant changes | Prompt-injection adversarial corpus; black-box hostile fixture |
| T-02 | Model fabricates an approval or marks its own action safe | Unauthorized state change | Medium | P0 | Model risk labels ignored; local deterministic policy; approval UI owned by trusted app | White-box policy tests; forged tool-response tests |
| T-03 | Approval replay after target/value/recipient changes | Wrong or duplicate external effect | High | P0 | Bind approval to canonical action hash, target identity, scope, freshness, expiry and one-time nonce | Mutation/property tests for every bound field |
| T-04 | Stale screenshot/control ID used after UI changes | Wrong target/action | High | P0 | Observation expiry; process-start identity; final dispatch recheck; one-use control refs | Race tests, target-switch black-box tests |
| T-05 | Private window disappears and capture broadens to screen | Sensitive cross-app capture | Medium | P0 | Private scope fails closed; no fallback; explicit re-selection | Process/PID reuse and disappearance tests |
| T-06 | MCP/CLI client calls privileged or malformed operation | Local compromise or unintended action | Medium | P0 | Typed schemas, capability checks, authentication, strict parsing, quotas, cancellation; no generic shell | Malformed/unknown tool fuzzing and policy tests |
| T-07 | Remote request is replayed, reordered or acknowledged before delivery | Duplicate action or false Stop success | High | P0 | Nonce, expiry, idempotency key, session/device binding, local reauthorization, truthful delivery states | Replay/reorder/offline integration tests |
| T-08 | Provider receives media/transcript unexpectedly | Privacy breach | Medium | P0 | Destination preview, explicit cloud route, data minimization, enforced local-only egress block | Network-egress audit and proxy black-box test |
| T-09 | Stop does not cancel an in-flight worker or release held input | Uncontrolled continued action | Medium | P0 | Out-of-band local Stop, cancellation propagation, single input owner, cleanup on every exit | Fault injection during queued/in-flight/held input |
| T-10 | Browser profile shares personal cookies/storage | Account compromise/data leakage | Medium | P1 | Dedicated profile and explicit host/domain grants | Profile isolation test; inspect storage boundaries |
| T-11 | Secrets appear in crash logs, traces, OCR or exported diagnostics | Credential/privacy breach | Medium | P0 | Redaction at source, secure-field exclusion, no secret in model context; safe export allowlist | Canary-secret scans across logs/artifacts |
| T-12 | Dependency/update/build pipeline is compromised | Arbitrary code execution | Medium | P0 | Lockfiles, provenance, SBOM, signature verification, least-privilege CI, release review | CI policy tests, SBOM and signature verification |
| T-13 | Local database corruption or interrupted migration loses grants/history | Fail-open state or data loss | Low/Medium | P1 | Transactional migrations, backups, integrity checks; corrupt state disables actions | Migration rollback/corruption recovery tests |
| T-14 | Repeated retry after uncertain external effect duplicates submission | Duplicate message/payment/order | Medium | P0 | Explicit uncertain state; reconcile external state; no blind retry; idempotency where supported | Disconnect-after-submit fault-injection test |
| T-15 | UI overlay is spoofed, hidden or fails to expose capture/action | User unaware of automation | Medium | P1 | Trusted visible status, accessibility labels, OS indicator where available | UI automation and manual accessibility test |
| T-16 | Local-only mode is a UI label but cloud routes remain active | Privacy breach | Medium | P0 | Central route enforcement and network deny policy | Egress tests across all providers/adapters |
| T-17 | Browser redirect/popup escapes allowed domain | Cross-site action/data leakage | Medium | P1 | Revalidate origin on navigation, popup and final dispatch | Redirect/popup hostile-site tests |
| T-18 | Resource exhaustion or runaway agent loop prevents Stop/desktop usability | Denial of service | Medium | P1 | Bounded queues, step/time/token budgets, cancellation priority, resource guardrails | Load/soak and cancellation-under-load tests |

## 6. Safety invariants

These are non-negotiable requirements for later implementation:

- **SI-01 Deny by default:** unknown, malformed or unsupported actions never execute.
- **SI-02 No model authority:** model output cannot set permissions, risk tier, approval state or verified success.
- **SI-03 Exact approval:** an approval applies to one canonical action, target, destination/value and scope only.
- **SI-04 Fresh target:** every input action references a recent observation and revalidated target/process identity.
- **SI-05 Private scope:** loss of the private target stops observation; it never broadens capture.
- **SI-06 Local Stop:** local Stop is independent of network/provider and cancels workers/held inputs.
- **SI-07 Single input owner:** no concurrent agent writers to native input.
- **SI-08 Honest outcome:** unverified state is uncertain, not completed; uncertain side effects are not blindly retried.
- **SI-09 No hidden egress:** every media/transcript route is known and visible; local-only blocks prohibited egress.
- **SI-10 Same policy path:** desktop UI, browser, MCP, CLI, SDK and remote request all converge on local authorization.
- **SI-11 Secret exclusion:** credentials and secure fields never enter model context or ordinary logs.
- **SI-12 Scope cannot widen silently:** follow-up instructions, redirects and identity changes require reauthorization.

## 7. Residual risks and explicit limitations

- A fully compromised OS, administrator, kernel, firmware or physical device is outside the protection boundary.
- OCR/vision can misread controls. Confidence thresholds and semantic grounding reduce but do not eliminate errors.
- Accessibility APIs differ by application and OS. Unsupported surfaces must degrade to read-only or request user interaction.
- Cloud identity compromise can issue malicious requests, but local policy must still prevent unauthorized effects.
- User approval can be mistaken. Specific previews, short expiry and high-risk confirmation reduce but do not eliminate social engineering.
- A process kill or OS failure can make an external effect uncertain; the system must reconcile rather than claim cancellation reversed it.
- This threat model needs independent security review and revision when architecture, data routes, adapters or capabilities change.

## 8. Review checklist

- [ ] Each P0 threat has a named design owner and a concrete test in the test plan.
- [ ] No data flow bypasses the policy engine or privacy routing boundary.
- [ ] Trust boundaries are reflected in the architecture diagram and contracts.
- [ ] Residual risks and unsupported assumptions are accepted explicitly.
- [ ] Security reviewer signs the threat model before Phase 1/2 approval.
