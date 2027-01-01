# Native Obscura credential vault — implementation boundary

**Status (2027-01-02):** a native-only Rust credential-vault primitive is present in the Windows Tauri backend. It is built around the Windows Credential Manager backend provided by the Rust keyring crate. It is not yet wired to the Obscura child-process lifecycle or the Personal-SkyDive permission broker.

## Implemented primitive

Source: `apps/desktop/src-tauri/src/obscura_credentials.rs`

- Creates a fresh random session identifier and 256-bit lowercase-hex bearer token.
- Stores the token as a binary secret in the native platform keyring; on Windows this is Windows Credential Manager.
- Invokes a native child-launch closure with a borrowed token and a non-secret session identifier. This keeps the token out of the Tauri command payloads and webview.
- Holds the token in a `Zeroizing` buffer so normal return and panic unwinding clear it.
- Uses a cleanup guard so a failed launch, panic or early return attempts to delete the Credential Manager entry.
- Deletes the Credential Manager entry when child launch fails.
- Returns a handle containing only the session identifier. Explicit revoke deletes the entry; Drop performs best-effort cleanup as a final guard.
- Windows-only unit tests cover the token length/format, vault round-trip, failed-launch cleanup, explicit revoke and Drop cleanup.

The Rust dependency lockfile has been regenerated and committed with the Windows keyring backend, OS RNG and zeroization dependencies. It is now the authoritative locked dependency graph for this PR.

## Deliberate limits

This is a native vault primitive, not a complete browser broker:

- The existing PowerShell launcher remains the operational Obscura start/stop path; it does not yet call this Rust module.
- No Tauri command exposes the token or starts a browser session. The frontend command allowlist remains diagnostics-only.
- The module does not yet launch Obscura, perform the authenticated CDP readiness probe, own adapter sessions, enforce host grants, or write audit/evidence records.
- Credential Manager is scoped to the interactive user's vault. It does not prevent another process under the same user from retrieving the credential or reaching a same-user loopback listener.
- No restricted service identity/AppContainer, protected broker IPC or same-user negative test is implemented by this change.

## Required next integration

1. Move Obscura launch, authenticated readiness and Stop into a native runtime manager that owns the credential handle.
2. Add a restricted service identity or AppContainer boundary and ACL-protected IPC before any capability promotion.
3. Keep CDP token bytes out of Tauri commands, webview state, logs, telemetry, parent-agent messages and general runtime state.
4. Wire exact-origin permission grants, per-operation checks, redaction/audit and cancellation/teardown.
5. Run real Windows tests proving an untrusted process under the interactive user cannot read the token, open the protected broker channel or connect to CDP.

Until those gates pass, the capability remains `PLANNED` with health `UNKNOWN`; Boss-Agent must continue blocking dispatch.
