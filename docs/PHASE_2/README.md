# Phase 2 — UX system and interaction prototype

**Status:** Implementation complete; all automated Phase 2 CI gates passed on the latest verified PR head.  
**Product baseline:** Phase 0 SRS and product requirements.  
**Foundation:** Phase 1 monorepo and shared contracts merged to `main`.  
**Branch:** `phase2/ux-system-interaction-prototype`.
**Pull request:** [#13 — Phase 2 UX system and interaction prototype](https://github.com/Arhanpg/Personal-SkyDive/pull/13) — open, not merged.

**Latest verified CI:** [Phase 2 run #78](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375712033) passed Linux and Windows typecheck/build, Chromium desktop/mobile E2E (**20 passed**), and axe WCAG A/AA audits. [Phase 1 run #62](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375711758) and [Phase 0 run #43](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375711917) also passed. The generated lockfile is committed on this branch; Playwright evidence and CycloneDX SBOM artifacts were uploaded by CI.

## Goal

Specify and exercise the operator experience before privileged desktop commands exist. Phase 2 creates a shared React/TypeScript operator UI for the desktop shell and remote web/iOS PWA surface. It is a runnable browser prototype using deterministic synthetic data; it is not yet a Tauri/native desktop application.

## Delivered surfaces

1. Home — new task entry, recent activity, pinned workflow recipes and system state.
2. New Task — natural-language text, mode/target selection, push-to-talk interaction preview and explicit data-routing guidance.
3. Plan Preview — bounded steps, target scope, operating mode and protected-action gate.
4. Live Task — synthetic observation, redacted controls, session state, activity timeline and follow-up steering.
5. Approval — exact action/control, target, origin/destination, consequence, redacted fields, route, action hash and expiry; approve, deny and expiry simulation.
6. History — search/filter by outcome and redacted session summaries.
7. Workflows — reusable recipes, local prototype creation and review-before-run semantics.
8. Connections — local/hosted provider selection, browser/MCP/device connection boundaries and no credential entry.
9. Permissions & Privacy — capture permission readiness, excluded-app controls, data route and retention preferences.
10. Diagnostics — honest adapter status, session-state catalogue, simulated offline/uncertain fault injection and redacted diagnostics.
11. Component Gallery — tokens, button/badge variants, typography, surfaces, focus and theme controls.

## Shared implementation

- `packages/ui/src/tokens.css`: design tokens, light/dark themes, semantic colors and reduced-motion defaults.
- `packages/ui/src/components.tsx`: typed React primitives for buttons, badges, cards, fields, notices, status, switches and icons.
- `packages/ui/src/OperatorPrototype.tsx`: shared screen system and user interactions.
- `packages/ui/src/session-machine.mjs`: explicit thirteen-state session machine with typed declaration.
- `apps/desktop/`: desktop operator Vite shell.
- `apps/web/`: responsive operator Vite shell, PWA manifest, icons and safe app-shell service worker.
- `playwright.config.ts` and `tests/e2e/`: desktop and mobile browser regression suite.

## Safety and honesty boundaries

- All screen/accessible-tree samples are synthetic and redacted.
- The UI never calls Screen Capture, UI Automation, input injection, microphone APIs, native messaging, model providers, credential stores, cloud APIs or browser control.
- “Approve” only advances the demonstration state; it does not submit the example form or contact a destination.
- The voice preview simulates a Listening state and sample transcript; it does not request microphone permission.
- Take over and Stop/Pause are UI-state simulations. Actual input release, native input ownership and emergency-stop latency are unimplemented until Phases 3–6.
- Web offline behavior is a simulated paired-device state. It explicitly refuses remote Pause, Stop, takeover and follow-up as not delivered and never queues them.
- The PWA service worker caches only the static app shell and approved static asset extensions. It does not cache JSON/API, task events, approvals, screen observations, credentials or user content.
- This phase does not implement login, pairing, realtime transport, Web Push delivery, API services or remote device control.

## Run locally

Prerequisites: Node.js 26.13.0 and pnpm 12.31.0.

```bash
pnpm install --frozen-lockfile
pnpm desktop:dev
```

In a second terminal:

```bash
pnpm web:dev
```

Production builds:

```bash
pnpm ui:typecheck
pnpm ui:build
```

Automated checks:

```bash
pnpm contracts:check
pnpm toolchain:check
pnpm contracts:test
pnpm ui:unit
pnpm ui:e2e
```

The web PWA should be served over HTTPS for install testing. On iOS, use Safari's Add to Home Screen interaction. Native app permissions and device pairing are not part of this prototype.

## Documents

- [Screen and interaction specification](SCREEN_SPECIFICATION.md)
- [Design system and tokens](DESIGN_SYSTEM.md)
- [Accessibility and responsive behavior](ACCESSIBILITY_AND_RESPONSIVE.md)
- [Test strategy and evidence](TEST_STRATEGY.md)
- [Requirement-to-test traceability](REQUIREMENT_TRACEABILITY.csv)
- [Phase 2 exit criteria](EXIT_CRITERIA.md)

## Validation evidence

- **Phase 2 workflow run #77:** all three jobs passed — Linux typecheck/build/Playwright, Windows typecheck/build, and lockfile regeneration/frozen validation.
- **Phase 1 workflow run #58:** Node frozen-install/contract checks on Windows and Linux, Rust formatting/tests/Clippy on Windows and Linux, Java 25/Gradle contract smoke test all passed on the same lockfile-backed baseline before the final UI-only accessibility refinement.
- **Phase 0 documentation workflow run #39:** documentation/traceability validator and unit tests passed.
- Playwright screenshot/report evidence is uploaded as the `phase2-playwright-evidence` artifact for Phase 2 run #77; the generated dependency graph is committed as `pnpm-lock.yaml`.

## Evidence rule

A passing unit test or browser test validates the UI prototype and fixture state machine only. It does not prove native observation, OS permissions, actual input takeover, cloud authorization, screen redaction at the OS boundary or real iOS remote control. Those remain platform-phase acceptance criteria. Automated Phase 2 exit gates are green; product-owner visual/interaction review and manual merge of PR #13 remain outstanding.
