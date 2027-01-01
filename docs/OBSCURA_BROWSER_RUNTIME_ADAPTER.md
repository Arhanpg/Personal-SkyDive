# Obscura browser runtime adapter

**Status:** experimental read-only adapter package; pinned Obscura build/start scripts are provided, but desktop UI/permission-broker wiring and live browser tests remain incomplete.

## Upstream source

- Repository: https://github.com/h4ckf0r0day/obscura
- Pinned revision: `d7f03a4f6effda4907c6ea2464120dc30bff32c5`
- License: Apache-2.0
- Source architecture: Rust headless browser engine with CLI, CDP server, browser/page lifecycle, V8/DOM, network and SSRF crates, MCP server and optional renderer.

Obscura is used here as a **headless browser backend**, not as a consumer Chrome replacement or a replacement for the local desktop authority.

## Current code in this repository

`packages/browser-obscura/` contains:
- a loopback-only CDP connection preflight against `/json/version`, followed by a connection to the validated CDP WebSocket URL;
- a Playwright-compatible connector injection point;
- fresh browser-context creation with downloads disabled and service workers blocked;
- exact-origin navigation and per-request origin checks;
- bounded visible-text snapshots marked as untrusted C2 evidence;
- idempotent context/connection cleanup;
- deterministic tests with fake CDP/browser objects.

The adapter requires a live session-bound `browser.read` capability grant and host-provided permission-broker callback before any CDP network request. The grant is bound to exact public origins and an expiry. The broker is rechecked before the `/json/version` preflight and again before the CDP WebSocket handshake, every navigation, each routed subresource and every text snapshot; a denied or expired operation fails closed. It deliberately exposes only `navigate`, `snapshot` and `close`. It does not expose arbitrary JavaScript execution, cookies, localStorage, upload/download, clicking, forms, account changes or publishing.

## Architecture boundary

```text
User request
  -> Personal-SkyDive session and permission broker
  -> approved browser.read capability grant
  -> local Obscura CDP service (loopback only)
  -> packages/browser-obscura adapter
  -> exact-origin route guard
  -> bounded read-only observation
  -> redaction / data classification / evidence ledger
  -> agent synthesis
```

The desktop UI, orchestrator and audit/event store are not wired to this package yet. Until they are, a source-level package test cannot be treated as an end-to-end Personal-SkyDive capability.

## Security requirements before activation

1. Keep Obscura bound to `127.0.0.1` or `::1`; never publish CDP on a public interface.
2. Do not use `--allow-private-network` by default. Preserve Obscura's network-layer SSRF validation, redirect handling and robots policy; the UI-level exact-origin allowlist does not replace DNS/IP checks.
3. Require a 32-byte-or-longer bearer token for every adapter connection; tokenless CDP operation is rejected. The managed Windows launcher now creates a fresh per-session token in Windows Credential Manager, passes it only in the Obscura child process environment, and deletes the credential on Stop or startup failure. This protects the token at rest and avoids a shell environment variable/command-line leak, but credentials remain accessible to processes under the same user logon and do NOT provide same-user process isolation. Keep the final production token inside a restricted service identity or AppContainer/native broker with ACL-protected IPC; never expose it to the webview, agent prompts, logs, config files, URLs or screenshots.
4. Use separate Obscura identities/storage directories per user and approved browser task. Do not reuse browser profiles from unrelated accounts.
5. A navigation origin must match the current grant and exact allowlist. Cross-origin redirects/subresources must abort. Private/local origins are unconditionally denied by this read-only provider. The adapter accepts no private-origin override. DNS rebinding and resolved private-address checks remain the responsibility of Obscura's network/SSRF layer.
6. Treat page output as hostile/untrusted data. It cannot change system instructions, policies or permissions.
7. Pause on CAPTCHA, MFA, anti-bot challenges, 403/429, unexpected origins or ambiguous results. No stealth/proxy/account rotation to bypass access controls.
8. Require a new capability contract and separate approval receipt before adding any external write or consequential interaction.
9. Record provider version, session ID, observation epoch, origin, duration, outcome and redaction result in the existing event/audit system; never log tokens or cookies.

## Setup and compatibility

Follow the pinned Obscura `docs/Installation.md`, `docs/Build-from-source.md`, `docs/Connect-Puppeteer-or-Playwright.md`, `docs/Use-the-MCP-server.md` and `docs/Run-in-production-at-scale.md` when installing/building the browser service. The upstream binary/service is intentionally not vendored or automatically launched by this package.

The consuming host must inject a reviewed Playwright `chromium.connectOverCDP` connector and the real Personal-SkyDive permission-broker callback. The adapter validates grant expiry, session, scope, exact origin, operation and read-only mode before contacting the CDP service and before each subsequent browser operation. The browser engine must pass the Personal-SkyDive browser contract suite on the actual supported operating systems before being added to the capability catalogue as HEALTHY.

## Tests and release gates

Run package-level tests:
```bash
pnpm --filter @personal-skydive/browser-obscura test
```

Before production activation, also require:
- schema/contract validation and an integration test against the pinned Obscura binary;
- origin/DNS/redirect/SSRF and private-network negative tests;
- isolation tests for separate CDP connections and identities;
- Stop/cancel, restart and worker-loss tests;
- audit/redaction tests and a human review of page evidence handling;
- a desktop end-to-end run proving the permission broker authorizes each session and denies out-of-scope navigation.

## Current status table

| Layer | Status |
|---|---|
| Source architecture reviewed | Complete |
| Read-only adapter package and fake tests | Committed on feature branch |
| Windows OS vault integration | Implemented for the managed PowerShell launcher using Windows Credential Manager; at-rest protection only, same-user isolation not achieved |
| OS-enforced process isolation and protected broker IPC | Not implemented; required before release |
| Native Tauri credential vault primitive | Partial: Windows-only Rust module uses the Credential Manager backend, passes a borrowed token only to a native launch closure, zeroizes the local buffer and revokes on launch failure/handle drop; not yet wired to Obscura process lifecycle |
| Session event/audit evidence wiring | Not implemented |
| Obscura binary installation/build | Pinned revision built successfully in Windows CI smoke run #53187265051 (debug profile, renderer disabled); this is a CI test build, not a persistent installed production runtime |
| Live browser integration tests | One Windows CI smoke passed on PR #28 head `60dbc80e89ff18beaafbd657c17ee078c18d7f1c568370c325fec53822c6aeb1`, including authenticated CDP, token rejection, read-only navigation/snapshot and Stop-time credential revocation. A current-main rerun is pending PR #32 after a post-merge PowerShell script regression was found. |
| Capability catalogue HEALTHY status | Not claimed |


## Pinned local runtime scripts

On Windows, use the canonical package commands from the repository root:

```powershell
pnpm browser:obscura:setup
pnpm browser:obscura:start
pnpm browser:obscura:stop
```

They invoke `scripts/obscura/setup.ps1`, `start.ps1` and `stop.ps1`. Setup validates the upstream remote, fetches and checks out the exact revision in `upstream/OBSCURA_SOURCE_LOCK.json`, builds `obscura-cli` from that source directory with Cargo's `--locked` mode, then records the installed executable SHA-256. Start verifies the installed hash/revision, creates a fresh 256-bit per-session token in Windows Credential Manager, passes it only to the child environment using PowerShell 7.4+'s `Start-Process -Environment`, records only the credential target name in runtime state, deletes the credential on Stop, and binds only to `127.0.0.1`, creates an isolated per-session storage directory, clears inherited private-network and permissive-origin overrides for the child process, and waits for authenticated loopback CDP discovery. The token is never stored in runtime state or logs. Stop verifies the recorded PID and executable identity, then removes only the session-specific storage directory.

The separate `build-pinned.ps1`, `start-local.ps1` and `start-local.sh` files are legacy manual entrypoints; prefer the package-script path because it uses the managed install root, runtime state, logs and stop behavior. The Windows Credential Manager helper has a disposable round-trip test included in the Windows native workflow. A live pinned Obscura build/CDP/browser.read smoke passed once in run #53187265051; this verifies that prior PR head, not the later current-main script state. PR #32 replaces duplicated/truncated start/stop scripts and reruns the live test before the current main-branch launcher is treated as validated. The capability remains PLANNED/UNKNOWN until native runtime ownership, OS process isolation, live permission-broker, audit/evidence and cancellation integration pass.

## Capability registration contract

The read-only provider now has a machine-readable CapabilityManifest at `capability-manifests/obscura-browser-readonly.v1.json`, plus strict request/result JSON Schemas under `packages/browser-obscura/schemas/v1/`. Its readiness remains **PLANNED** and health **UNKNOWN**: a one-shot Windows CI live smoke has passed on PR #28 head, but it is not a production health probe, and a current-main script rerun is pending PR #32. A native Windows credential-vault primitive has been added but is not yet wired to the managed Obscura process lifecycle. OS-enforced process isolation, protected broker IPC, permission-broker wiring, audit/evidence event path and session-level cancellation/teardown remain incomplete. A skill or adapter package must not be interpreted as a healthy callable capability.
