# F-08 — Valen bridge accepts weak explicit Bearer tokens

**Date:** 2026-12-28  
**Finding:** F-08 / P3 — configuration-hardening gap  
**Upstream:** [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive), branch `main`  
**Live package version reviewed:** 0.6.7  
**Imported source snapshot:** 0.6.5  
**Review branch:** [`patches/valen-f08-strong-env-bridge-token`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/valen-f08-strong-env-bridge-token)

## Finding

The bridge module already defines `TOKEN_PATTERN = /^[\x21-\x7e]{32,256}$/` and uses it when parsing discovery records. That enforces a minimum of 32 printable ASCII characters for a token read from `bridge.json`.

The current live upstream runtime does not apply the same rule when a bridge starts. `createBridgeHttpServer()` only checks that the token is a non-empty string before hashing it for Bearer authentication. The explicit environment-token route passes `SKYDIVE_MCP_TOKEN` directly to this function. The newer private IPC path also calls the same `createBridgeHttpServer()` core after its transport-specific endpoint and peer checks. Thus a one-character token, whitespace-containing token, or overlong token can pass the shared runtime guard even though discovery-record parsing rejects it.

This is a configuration-hardening gap, not a claim that the default discovery token is weak. Generated tokens are 32 random bytes, and the documentation explicitly instructs environment users to run `openssl rand -hex 32`. The weakness arises because the runtime does not enforce that requirement when a user or deployment supplies its own token. On a multi-user host, a weak token may allow another local process/account to guess a loopback bridge's Bearer secret; the exact exploitability depends on OS/network isolation. Loopback binding alone is not an authentication boundary between all local users.

## Proposed remediation

The patch applies the existing `TOKEN_PATTERN` at the shared `createBridgeHttpServer()` boundary. This covers:
- explicit environment-variable HTTP bridge startup;
- discovery-backed HTTP bridge startup;
- private IPC bridge startup, because `startPrivateBridge()` delegates to the same core.

The patch does not introduce a second token policy. It reuses the existing 32–256 printable ASCII contract. Regression tests reject missing, short, 31-character, 257-character, whitespace and embedded-control-character values, verify that a short `SKYDIVE_MCP_TOKEN` fails during controller startup, and confirm that both allowed boundaries (32 and 256 characters) are accepted.

## Current upstream evidence

| File | Current upstream blob |
|---|---|
| `desktop/bridge.mjs` | `818127373f396dfa70a16a4d2e5ba3b4b8fba51b` |
| `desktop/private-bridge.mjs` | `844493b85dd5a7f362a2b22e8b98cb8c33c1d29d` |
| `tests/bridge.test.mjs` | `62bc7e7fc73336c514339d0d1069ed5ee0d69e96` |
| `docs/mcp.md` | `64cb0109db4926c50f4e1451585274664cf5ca17` |
| `package.json` | `053865e6158fe88feb3d6790dc0a30f09c8f4489` |

The source import in Personal-SkyDive is v0.6.5, while the live current `main` fetched for this finding reports v0.6.7. The proposed patch is based on those freshly fetched current live files, not on blindly editing the older imported snapshot.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/F08-strong-env-bridge-token.patch)
- [Patch notes](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/README.md)
- [Four-case Node patch-contract harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/valen-f08-strong-env-bridge-token/upstream-patches/valen/f08-strong-env-bridge-token.test.mjs)

## Validation completed

- The patch changes two files and contains two unified-diff hunks.
- Both old-side hunk blocks match the latest fetched upstream source at exact old-line offsets.
- Hunk counts are consistent: `desktop/bridge.mjs` 9 → 11 lines; `tests/bridge.test.mjs` 9 → 48 lines.
- The shared private-bridge call into `createBridgeHttpServer()` was verified from the live `desktop/private-bridge.mjs`.
- An in-session semantic check evaluated eight example token values: empty, short, 31 characters, 257 characters, whitespace-containing, embedded-control, 32-character boundary and 256-character boundary. Rejection/acceptance matched the intended regex.
- The companion Node harness declares four tests but was **not** run with `node --test`. The upstream `npm test`, formatting/lint checks, and multi-user OS integration were **NOT RUN**.

The connected GitHub account has read-only permission on upstream Valen-Team/open-skydive. The patch and report are staged in Personal-SkyDive only; no upstream code or release was modified.

**Status: CONFIRMED CONFIGURATION-HARDENING GAP; PATCH PROPOSED.** Apply to a writable fork and run `node --test tests/bridge.test.mjs` on supported Linux, macOS and Windows CI.

## References

- [Open Skydive bridge implementation](https://github.com/Valen-Team/open-skydive/blob/main/desktop/bridge.mjs)
- [Open Skydive private bridge implementation](https://github.com/Valen-Team/open-skydive/blob/main/desktop/private-bridge.mjs)
- [Open Skydive MCP setup guidance](https://github.com/Valen-Team/open-skydive/blob/main/docs/mcp.md)
