# Personal-SkyDive — product requirements and UX specification

**Document type:** Product requirements  
**Priority labels:** P0 = safety/MVP blocker; P1 = core daily-use feature; P2 = expansion; P3 = optional advanced feature.

## 1. Intended users and usage

Personal-SkyDive is a personal productivity/computer-use agent first. A single operator uses the desktop app to complete bounded computer tasks and uses the web/iOS companion to supervise paired sessions remotely. The architecture should not assume a public multi-tenant SaaS launch in the first release, but it must not block multi-user identity/device separation later.

Primary tasks:
- navigate a browser and retrieve or organize information;
- work between supported desktop applications;
- fill forms and create drafts under operator review;
- create notes and manipulate non-sensitive local documents;
- demonstrate or teach a UI procedure using highlights and a narrated plan;
- run saved, parameterized workflows;
- connect other internal agents through a typed, permission-scoped tool API.

## 2. Interaction requirements

| ID | Requirement | Priority | Acceptance |
|---|---|---:|---|
| UX-001 | Text task entry in a compact command bar and full dashboard | P0 | Enter a task, start/cancel it and see its state without opening developer tools. |
| UX-002 | Push-to-talk with live transcript | P1 | Partial transcript and clear mic state; Stop/mute works during capture. |
| UX-003 | Voice/text switching | P1 | Add text while voice task is active and resume voice without creating a second uncontrolled session. |
| UX-004 | Follow-up steering | P1 | New user instruction is appended to the current session and updates the plan visibly. |
| UX-005 | Plan preview | P0 | User sees goal, steps, app/window scope, mode and approval requirements before consequential actions. |
| UX-006 | Live activity timeline | P0 | Every tool proposal/result, approval, refusal, retry and verification is visible. |
| UX-007 | Pause, Stop and user takeover | P0 | All workers are cancelled, held input is released and the state becomes visibly stopped/paused/taken-over. |
| UX-008 | Accessibility and flexible layout | P1 | Keyboard navigation, screen reader labels, zoom, high contrast, reduced motion and responsive layout. |
| UX-009 | Multilingual command packs | P2 | Language packs include deterministic grammar, tests and explicit unsupported phrases. |
| UX-010 | Optional voice personality/voice selection | P3 | Changes voice only; cannot change policy or execution permissions. |

## 3. Agent capability requirements

### Observation — P0

- User can choose a display or supported window; capture state is visible.
- Observation records include timestamp, display ID, app/process/window identity, bounds, capture scope and freshness token.
- Screen and accessibility data are minimized to the task's scope.
- Accessibility tree and screenshots are separate observation channels with explicit fallback reasons.
- Password/secure fields are excluded from text extraction and the model prompt.
- If a private target closes, changes process identity or becomes unobservable, the agent stops private capture. It never silently widens to full-screen capture.
- A stale observation cannot authorize an action. The dispatcher rechecks the target immediately before input.

### Actions — P0/P1

P0 actions: click, type, keypress/chord, scroll, focus supported window, wait, inspect, screenshot, open a known app, stop/pause. All are allow-listed and schema-validated.

P1 actions: drag, select, browser navigation, tab management, form controls, save/open file through a scoped dialog, clipboard with explicit capability, supported window arrangement.

P2 actions: broader system settings and terminal tasks. Disabled by default, separately permissioned and audited. No action can invoke a shell command just because a model produced a string.

For every action:
- include action ID, session ID, target reference, observation ID, scope, typed arguments, policy result and deadline;
- check current mode and approval at final dispatch;
- serialize keyboard/mouse input;
- maintain ownership of all held keys/buttons;
- release on every success/error/timeout/cancel/shutdown path;
- re-observe and verify postconditions;
- return an honest status such as confirmed, refused, failed, timed-out or uncertain.

### Agent loop — P0

`UserGoal → Observe → Plan → PolicyCheck → Approval (if needed) → Dispatch → Verify → Continue/Finish`.

- LLM output is untrusted input and is parsed into a typed schema.
- A deterministic planner handles a small set of common commands.
- Limit steps, wall-clock time, provider calls, tokens, retry count and tool concurrency.
- A no-progress detector stops loops.
- A plan revision cannot broaden permissions without a new user decision.
- A tool error must not be hidden by a model-generated success statement.
- At restart, inspect the last confirmed state before resuming.
- External effects are treated as uncertain if the local process loses the response after dispatch.

## 4. Safety mode specification

| Mode | Read screen / accessibility | Highlight / explain | Harmless UI actions | Consequential actions | Background |
|---|---:|---:|---:|---:|---:|
| Observe | Yes | Yes | No | No | No |
| Guide | Yes | Yes | No | No | No |
| Assist | Yes | Yes | Yes, scoped | Always confirm | No |
| Act | Yes | Yes | Yes, scoped | Always confirm for protected classes | Only while visible/active |
| Background | Only pre-authorized scope | Limited | Allowlisted only | Block or require explicit foreground confirmation | Yes, after separate enablement |
| Private | Bound app/window only | Bound app/window only | Bound app/window only | Always confirm for protected classes | No by default |

The terms "Assist", "Act" and "Background" must be defined by this policy; UI labels alone do not create permission. Background is disabled until the native Stop/takeover mechanism is proven on that platform.

### Always-confirm / deny policy

Always require a separate, fresh confirmation for sending messages, publishing, making purchases/payments, deleting/overwriting, submitting irreversible forms, changing credentials/account security, granting OS permissions, transferring funds, installing/uninstalling software and running privileged/arbitrary commands.

Deny by default for unknown actions, unsupported platforms, missing safety hooks, stale targets, ambiguous targets, expired approvals or invalid tool schemas.

A confirmation is bound to the exact action and target and expires quickly. A prior approval for a goal or application cannot silently authorize a different recipient, destination, amount, account, file or destructive operation.

### Prompt-injection boundary

- Website, email, document, terminal output and clipboard contents are untrusted data.
- Only user-authored task instructions and explicit policy/configuration can grant permissions.
- Untrusted text must never be allowed to call tools directly or alter system prompts.
- A model may summarize untrusted instructions, but the policy engine re-evaluates every proposed action independently.

## 5. Browser and workflow requirements

### Browser — P1

- Launch or attach to a dedicated isolated profile.
- Capture origin, tab identity, DOM/accessibility and visible screenshot.
- Tool schemas cover navigation, tab switching, finding controls, input, select and scrolling.
- Domain allowlist and per-site permissions are visible.
- Never mix user personal browsing profile with unattended automation by default.
- Human approval for external communication, uploads, purchases, publishing or destructive operations.
- Verify the exact origin/recipient/destination before submit.

### Workflows — P1

Workflow definitions contain:
- user-facing name and description;
- typed input schema;
- allowed apps/domains and action classes;
- preconditions, steps and postconditions;
- approval policy;
- timeout and retry policy;
- checkpoint format and last confirmed step;
- version, author, creation/update date and test fixtures.

A saved workflow is a recipe, not a permanent permission grant. Every run is checked against current permissions. If a UI changes, target is ambiguous or a step cannot be verified, pause and ask rather than improvising.

## 6. Model/provider requirements

- Provider profiles contain endpoint, model, modality, secret reference, limits and privacy classification.
- Credentials live in Windows Credential Manager/DPAPI, macOS Keychain or a Linux Secret Service-compatible store; cloud sync stores encrypted references/metadata, not plaintext keys.
- Model routing may select fast vs reasoning/vision models, but policy and tool validation are outside the model.
- Fallback must be visible and must not silently change a local-only session to a cloud provider.
- Show estimated/actual usage, latency and errors per provider.
- Local-model mode fails closed if the requested task requires a capability unavailable locally; do not silently upload screen/audio.

## 7. Web and iOS PWA requirements

The mobile companion is a paired-session remote console.

P0 mobile:
- login/device pairing;
- list paired desktop devices;
- show connection/session/mode state;
- view task goal, transcript and redacted action timeline;
- approve/deny an exact action;
- Pause/Stop;
- show a disconnected/offline state and never queue a Stop as a delayed future action.

P1 mobile:
- push notifications for approval/completion/failure;
- send a follow-up user instruction;
- view permitted low-resolution live session preview;
- view task history/workflow metadata.

P2 mobile:
- create/edit workflow templates;
- upload user-selected task attachments;
- optional native app only if PWA capability boundaries prove insufficient.

**Mobile safety rule:** if the desktop device is offline, the mobile UI must say that Pause/Stop could not be delivered. It must not show a false success state. Any reconnect sends status queries before pending operations; the app must not replay stale remote actions.

## 8. Non-functional requirements

| Area | Requirement |
|---|---|
| Security | Least privilege, authenticated device pairing, exact scopes, encrypted secrets, signed/update-verified binaries, dependency scanning. |
| Privacy | Local by default, clear cloud route, capture scope, redaction and configurable retention. |
| Reliability | Idempotency keys, checkpoint state, typed failures, stale-target checks, explicit uncertain side effects. |
| Latency | Instrument time-to-first-observation, time-to-first-useful-action, action dispatch, Stop propagation and end-to-end completion. Set platform targets after baseline measurements. |
| Resource use | Adjustable capture FPS/resolution, bounded frame queue, CPU/GPU budget, serial model-heavy tasks and CPU fallback. |
| Compatibility | Explicit per-OS and per-browser capability matrix; unsupported capability is disabled, not silently emulated. |
| Accessibility | WCAG-oriented web UI, native screen-reader labels, keyboard focus order, contrast and reduced motion. |
| Maintainability | Modular adapters, typed contracts, versioned policy, integration tests and ADRs for major design changes. |
| Observability | Structured logs, action ledger, correlation IDs, health checks and redacted support bundle. |
| Release | Signed builds, staged rollout, rollback, migration tests and reproducible build metadata. |

## 9. Out-of-scope for first release

- General autonomous shell/process control.
- Autonomous social posting/messaging, payments, banking, account-security changes or purchases.
- Hidden microphone/screen monitoring.
- CAPTCHA/MFA/anti-bot/access-control bypass.
- Unrestricted browser-profile access.
- Public multi-tenant plugin marketplace.
- Native iOS system-wide computer-use control.

## 10. Phase 2 UX implementation mapping

The Phase 2 browser prototype is the first executable realization of the interaction requirements. It provides a shared desktop/web operator interface, all ten named screens, a component gallery, the thirteen-state session catalogue, synthetic redacted observations, approval/denied/expired screens, follow-up steering, Pause/Take over/Stop, history/workflow/provider/privacy/diagnostic views, dark/light/high-contrast themes, keyboard support and responsive mobile layouts.

The implementation and test mapping is maintained in [Phase 2 requirement traceability](PHASE_2/REQUIREMENT_TRACEABILITY.csv). The browser suite distinguishes:
- **Implemented prototype behavior:** task entry, plan review, redacted sample data, history filtering, workflow recipe UI, themes, layout and keyboard controls.
- **Simulated behavior:** voice capture state, approval outcome, execution/verification, device connectivity and native takeover.
- **Deferred runtime behavior:** OS capture/UIA, microphone/audio, native input, true approval cryptography, cloud pairing, remote transport, notifications and arbitrary iOS automation.

The Phase 2 test suite validates only the prototype. It must not be cited as evidence that the deferred native/cloud functions work.
