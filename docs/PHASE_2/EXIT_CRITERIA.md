# Phase 2 — exit criteria

## Product and screen coverage

- [x] Shared design token set for typography, spacing, surfaces, elevation, focus, semantic state and motion.
- [x] Light and dark themes.
- [x] High-contrast mode and semantic text labels.
- [x] Reduced-motion media preference.
- [x] Responsive desktop/tablet/mobile layout and safe-area spacing.
- [x] Home screen.
- [x] New Task and text/voice interaction preview.
- [x] Plan Preview.
- [x] Live Task and redacted synthetic observation.
- [x] Exact Approval screen with deny/expire/approve states.
- [x] History search and filters.
- [x] Workflow cards and local recipe composer.
- [x] Connections/provider/integration boundary screen.
- [x] Permissions/Privacy and excluded-app controls.
- [x] Diagnostics and state catalogue.
- [x] Component Gallery.
- [x] Browser command-bar shortcut and keyboard dialog interactions.
- [x] Persistent mode/target/state context, Pause, Take over and Stop.
- [x] Follow-up steering and approval invalidation when the plan changes.
- [x] Offline remote controls report not delivered; no delayed command queue.
- [x] PWA manifest, app icon, service-worker app-shell cache and HTTPS install instructions.

## Engineering

- [x] Shared UI package used by desktop and web apps.
- [x] Typed icon/component contracts and explicit session-state transition machine.
- [x] Deterministic, redacted fixtures and test data.
- [x] Unit tests for session transitions.
- [x] Service-worker privacy policy tests.
- [x] Playwright desktop and mobile browser scenarios.
- [x] CI workflow for Node/pnpm typecheck, production build and Chromium E2E.
- [x] Windows typecheck and production build CI job.
- [x] Generated pnpm lockfile committed and verified by frozen installs on Linux and Windows.
- [x] Linux and Windows typecheck/build CI passed on the verified PR head.
- [x] Linux Chromium desktop/mobile E2E suite passed (20/20 tests), including axe WCAG A/AA audits.
- [x] CI uploaded Playwright screenshots, traces and HTML report; accessibility/test limitations are documented in `ACCESSIBILITY_AND_RESPONSIVE.md` and `TEST_STRATEGY.md`.
- [ ] Product-owner visual review of the uploaded screenshots and interaction prototype.
- [ ] Product-owner visual/interaction sign-off.

## Explicitly not Phase 2 deliverables

- Tauri shell and native permission broker — Phase 3.
- Real screenshot capture and UI Automation — Phase 4.
- Real deterministic authorization and cryptographic approval enforcement — Phase 5.
- Real keyboard/mouse input, native user takeover and emergency Stop latency — Phase 6.
- Model/provider orchestration — Phase 7.
- Browser automation, real microphone, cloud services, authentication and device pairing — later roadmap phases.

All automated engineering exit criteria are met on the verified PR head. Product-owner visual review and manual merge of PR #13 remain pending. A successful UI simulation is not native OS validation; only the later native phases can satisfy the OS-level requirements.
