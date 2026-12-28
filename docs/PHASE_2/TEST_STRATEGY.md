# Phase 2 — automated test strategy and evidence

## Test layers

| Layer | Scope | Command / runner |
|---|---|---|
| Session state unit | Thirteen state catalogue, legal/illegal transitions, voice cancellation, pause/resume semantics | `pnpm ui:unit` |
| PWA service-worker policy | Static asset allowlist, app-shell fallback and no JSON/API caching | `pnpm pwa:unit` |
| Contract regression | Existing Phase 1 JSON Schema fixtures, language mirror and OpenAPI checks | `pnpm contracts:check`, `pnpm contracts:test` |
| Toolchain consistency | Exact runtime/framework/test-tool pins | `pnpm toolchain:check` |
| Shared UI typecheck | Shared components and typed state-machine declarations | `pnpm --filter @personal-skydive/ui typecheck` |
| Application typecheck | Desktop and web React entrypoints | `pnpm ui:typecheck` |
| Production build | Desktop and web static bundles | `pnpm ui:build` |
| Browser E2E | Desktop Chrome and mobile PWA Chrome | `pnpm ui:e2e` |
| Security hygiene | Product workspace secret-pattern scan | `pnpm security:secrets` |

## Browser regression scenarios

Desktop:
- Home state and persistent safety strip.
- Reachability of all primary screens and design-system gallery.
- New task → plan → observation → exact approval → synthetic verification.
- Approve, deny and expire approval outcomes.
- Pause → fresh observation → Stop.
- Voice preview and switch-to-text cancellation.
- Follow-up changes goal and invalidates pending approval.
- Take over leaves the session paused with an explicit handoff event.
- Command shortcut, dialog initial focus, keyboard navigation and Escape.
- Accessible names/labels on controls.
- Screenshot capture and horizontal-overflow checks at 1440, 1024, 768 and 390 CSS pixels.

Mobile PWA:
- Manifest and standalone display metadata.
- Bottom navigation and “More” menu.
- 390px viewport with no horizontal overflow.
- Offline remote Stop, Pause, takeover and follow-up are not delivered and are not queued.
- Reconnection refreshes state without replaying stale commands.
- Dark/light theme and high-contrast document state.

## Latest verified PR evidence

Verified against PR #13 head `c8aeb1b99e53f0292a91cfa22b73737dbcd484f85c2414624d1bae8ba3d8d14c` on December 29, 2026:

- [Phase 2 workflow run #78](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375712033): Linux typecheck/build and Chromium browser suite passed; Windows typecheck/build passed. Playwright summary: **20 passed (15.6s)**. The automated axe WCAG A/AA audit passed on both Home and Approval surfaces.
- [Phase 1 workflow run #62](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375711758): all five jobs passed — Node contracts on Ubuntu/Windows, Rust fmt/tests/Clippy on Ubuntu/Windows and Java/Gradle contract mirror.
- [Phase 0 workflow run #43](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52375711917): documentation validator and unit tests passed.
- CI uploaded the generated pnpm lockfile, Playwright screenshots/traces/HTML report and Linux CycloneDX toolchain SBOM. The workflow artifact retention windows are controlled by GitHub Actions.

## Evidence handling

- Playwright writes HTML report, screenshots and traces to ignored build directories.
- CI uploads screenshot/trace/report evidence as a 30-day artifact.
- CI uploads the generated pnpm lockfile as a review artifact until it is committed.
- Test environment, commit SHA, job conclusion and failure logs are recorded on the pull request.
- Synthetic UI tests do not prove actual desktop OS or iOS behavior.

## Known test boundaries

- Visual screenshots are captured and checked for non-empty output/overflow, but pixel-perfect baseline image diffs are not yet enforced.
- Browser coverage uses Chromium; cross-browser Firefox/WebKit checks can be added after the core prototype stabilizes.
- Automated accessibility smoke checks are implemented; full axe/WCAG and native screen-reader certification remain for Phase 17.
- Windows has typecheck and production build CI; full browser E2E is run on Linux Chromium at this stage.
- Native capture, real microphone, input ownership, provider, database, cloud transport and remote pairing tests are deferred to their implementation phases.
