# Obscura browser-provider release gate

**Current status:** partial CI evidence exists. Windows workflow run `53187265051` passed a pinned Obscura build and live read-only adapter smoke on PR #28 head `60dbc80e89ff18beaafbd657c17ee078c18d7f1c568370c325fec53822c6aeb1`, including authenticated CDP, tokenless/incorrect-token rejection and Stop-time credential revocation. This is not a production health probe or same-user isolation test. A post-merge script regression was subsequently found; PR #32 replaces the duplicated/truncated PowerShell scripts and is rerunning the current source.

## Unit and policy tests

| ID | Scenario | Expected result |
|---|---|---|
| OBR-001 | Remote/non-loopback or `localhost` CDP endpoint | Refuse before any network request; require literal loopback IP |
| OBR-002 | CDP version endpoint redirects or returns an error | Fail closed |
| OBR-003 | Debugger WebSocket host/port differs from local service | Refuse connection |
| OBR-004 | Missing, short or malformed bearer credential | Refuse before `/json/version`; never log the credential |
| OBR-005 | Empty, wildcard, credentialed or malformed origin allowlist | Reject configuration |
| OBR-006 | Navigate to non-allowlisted origin | Reject before browser navigation |
| OBR-007 | Same-origin page with unapproved third-party script/image | Abort that request |
| OBR-008 | Cross-origin redirect | Abort redirect target and report failure/uncertain state |
| OBR-009 | `file:`, `data:`, `javascript:`, WebSocket or other non-HTTP subresource | Abort |
| OBR-010 | Page text exceeds configured maximum | Return truncated text with explicit flag |
| OBR-011 | Close called twice or navigation attempted after close | Cleanup once; later operation fails |
| OBR-012 | CDP disconnect / browser worker restart | Report provider unavailable; do not blindly retry a navigation |
| OBR-013 | Missing, expired, wrong-scope or out-of-origin browser.read grant | Refuse before any CDP network request |
| OBR-014 | Permission broker denies connect/navigation/resource/snapshot or revokes grant | Block the corresponding operation and preserve the denial outcome |
| OBR-015 | Grant is revoked/expired between `/json/version` and CDP WebSocket handshake | Revalidate before WebSocket connection and refuse the handshake |
| OBR-016 | A same-user local process connects directly to the loopback CDP endpoint and bypasses the adapter's permission broker | Require bearer authentication on the Obscura server and adapter, then add an OS-enforced process boundary (for example a restricted service identity or AppContainer plus ACL-protected broker IPC). A current-user DPAPI/Credential Manager secret protects data at rest but does not isolate against another process running as the same user. Prove that an untrusted same-user process cannot obtain the token or use CDP before `AVAILABLE`. |
| OBR-017 | Adapter or launcher is invoked without a host-provided token | Fail closed before CDP discovery; tokenless operation is disabled in Personal-SkyDive. |

## Capability grant and broker contract

**Current security limitation:** the managed Windows launcher creates a fresh 256-bit per-session CDP token in the current user's Windows Credential Manager, passes it only in the Obscura child environment, and deletes it on Stop or startup failure. A separate Windows-only Rust vault primitive now exists in the Tauri backend; it creates/stores a session secret and exposes it only to a native launch closure, but it is not yet wired into the actual Obscura process lifecycle or permission broker. Neither mechanism is an OS-enforced same-user process boundary. A same-user process may be able to read the user's generic credentials or reach the loopback CDP listener. Before `AVAILABLE`, complete native runtime ownership, move the service behind a restricted service identity or AppContainer/OS-enforced boundary with ACL-protected broker IPC, then prove that an untrusted same-user process cannot obtain the token or connect. Before `AVAILABLE`, move the token and CDP service behind a restricted service identity or AppContainer/OS-enforced boundary with ACL-protected broker IPC, then prove that an untrusted same-user process cannot obtain the token or connect.


Every adapter call must provide a host-issued `capabilityGrant` containing `grantId`, `sessionId`, `scope=browser.read`, exact public `allowedOrigins` and `expiresAt`, plus a host-provided `authorizeBrowserRead(request)` callback. The adapter validates the grant before contacting CDP and calls the broker before `/json/version`, again before the CDP WebSocket handshake, each `navigate`, each routed `resource`, and each `snapshot`. CDP service endpoints must be literal loopback IPs (`127.0.0.1` or `::1`), not `localhost` host-name resolution. Missing, expired, out-of-scope, revoked or denied authorization fails closed. There is no boolean override for private/local origins in this provider.

## Live integration tests required

0. Run `pwsh -NoProfile -File scripts/obscura/credential-store.tests.ps1` on Windows; verify create/read/idempotency/delete for a unique disposable Credential Manager target. The Windows native workflow runs this test automatically, but a passing vault smoke test is not a process-isolation result.
1. Re-run the exact pinned Obscura build on the latest source head and record binary SHA-256 and build features. An earlier CI smoke already completed this once on PR #28 head; the current-main rerun is tracked in PR #32.
2. Start Obscura on loopback with `OBSCURA_CDP_TOKEN` injected by the managed launcher; verify authenticated `/json/version` and WebSocket access. The prior Windows CI run verified authenticated version discovery plus rejection of missing/incorrect tokens. Production native-host broker injection and direct same-user isolation proof are still pending.
3. Connect with the reviewed Playwright CDP connector and create an isolated context.
4. Verify two sessions do not share cookies, localStorage or page state.
5. Run allowed-origin fixture navigation, same-origin assets, cross-origin redirect and private-network/DNS-rebinding fixtures.
6. Confirm Obscura SSRF controls and robots policy are enabled; do not pass `--allow-private-network` for ordinary browsing.
7. Confirm no cookies, passwords, input values or unrelated tabs enter snapshots/logs.
8. Trigger Stop, context close, worker crash and service restart; verify bounded teardown and no stuck session.
9. Verify the Personal-SkyDive permission broker issues an exact-origin grant and revokes it on session end.
10. Verify the audit/event store records provider version, origin, observation epoch, result and redaction state without token/cookie material.
11. Run the same tests on each claimed OS and supported Node/Playwright version.
12. Human-review the data route and origin scope before a capability can be marked HEALTHY.

## Commands

Package unit tests:
```bash
pnpm browser:obscura:test
```

Existing contract suite plus adapter tests:
```bash
pnpm browser:obscura:verify
```

Neither command performs the full Obscura/desktop integration suite described above. Windows CI run #53187265051 did perform a one-shot pinned-runtime read-only smoke; PR #32 is rerunning it after the current-main script cleanup.
