# Batch 3 — ZeroDrag URL classification and Valen bridge-token enforcement

Date: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Scope: F-03 parsed loopback URL classification in ZeroDrag and F-08 strong bridge-token enforcement in Valen.

## Executive result

Both staged proposals were fetched again and compared with the current upstream default-branch source. F-03 has **8/8** matching patch hunks. F-08 now has **3/3** matching patch hunks across three files; the proposal was strengthened in this batch with a direct private-IPC regression case in tests/ipc.test.mjs.

A deterministic local Node.js contract-model suite passed **18/18** cases. It covers loopback host parsing, remote lookalike rejection, userinfo handling, scheme boundaries, proxy-client reconfiguration, token bounds, embedded whitespace/control rejection, token normalization, and shared HTTP/private-IPC policy.

These are patch-context and contract-model results, not upstream Rust/Node test results. F-03 and F-08 remain **PATCH PROPOSED**. No third-party upstream source was modified.

## Live upstream pins and patch compatibility

### F-03 — GeekLuffy/ZeroDrag

| Upstream file | Current blob SHA | Hunk result |
|---|---|---:|
| crates/zerodrag-llm/Cargo.toml | 90fd5895df5345b779c0141863f98342a8e6b390 | 1/1 |
| Cargo.lock | 6fbf48f990b584606bbfee85492ac813dfb972e3 | 1/1 |
| crates/zerodrag-llm/src/lib.rs | 661ce17e4e31f8e99dce3e3dc2dbc6bc947cf2f6 | 2/2 |
| crates/zerodrag-llm/src/gemini.rs | 882e79f1d752189530e7ff17b3f776bbaac5b2ce | 2/2 |
| crates/zerodrag-llm/src/anthropic.rs | aa31594f93552134d93ecedf22f2565eefd55d14 | 2/2 |
| **Total** | | **8/8** |

The shared helper uses url::Url to parse the complete absolute URL, checks for HTTP, and examines the parsed destination host. It treats localhost and the reserved .localhost namespace as local, checks parsed IPv4/IPv6 values with loopback predicates, and fails closed for malformed/non-HTTP URLs. Both Gemini and Anthropic delegate to this helper.

The provider with_base_url methods now rebuild their HTTP client after every base URL change. This is important because a client configured with no_proxy for a local endpoint must not retain that bypass when the same provider is later pointed at a remote endpoint.

The patch's Rust table test covers canonical localhost, localhost subdomains, the 127/8 range, IPv6 loopback, userinfo, malicious lookalike hostnames, malformed URLs and non-HTTP schemes.

### F-08 — Valen-Team/open-skydive

| Upstream file | Current blob SHA | Hunk result |
|---|---|---:|
| desktop/bridge.mjs | 818127373f396dfa70a16a4d2e5ba3b4b8fba51b | 1/1 |
| tests/bridge.test.mjs | 62bc7e7fc73336c514339d0d1069ed5ee0d69e96 | 1/1 |
| tests/ipc.test.mjs | 6bd2822f61626596e2240a867e74343bd80e8f59 | 1/1 |
| **Total** | | **3/3** |

The shared createBridgeHttpServer() boundary now applies the existing TOKEN_PATTERN. That boundary is called by the ordinary HTTP bridge and by startPrivateBridge(), so the same strong-token rule applies to both transports.

The F-08 proposal was expanded in this batch. In addition to the HTTP/controller regression in tests/bridge.test.mjs, it now adds a direct private-IPC test in tests/ipc.test.mjs. That test starts the private bridge with a deliberately short token and asserts that the shared token guard rejects before the private socket is opened.

### F-08 whitespace-normalization clarification

The review also checked the suspected leading/trailing whitespace edge case. The existing discovery-record validator already applies TOKEN_PATTERN to token.trim(), and the shared runtime proposal uses the same normalization. Therefore leading/trailing whitespace is normalized consistently by both discovery and runtime validation; embedded spaces/control characters remain rejected. This is not a new mismatch or an additional finding.

## Deterministic local validation

Environment: Node.js v22.16.0.

| Area | Cases passed |
|---|---:|
| F-03 URL/host parsing and proxy-client reconfiguration models | 10/10 |
| F-08 token policy and HTTP/private-IPC contract models | 8/8 |
| **Total** | **18/18** |

The committed suite is scripts/tests/batch3_url_and_bridge_token_contracts.test.mjs.

These tests model policy and expected transitions. They do not compile the Rust url crate, execute reqwest client construction, open the Valen bridge, or run the complete upstream applications.

## Review-branch updates

F-08's Personal-SkyDive review branch was strengthened with three commits:
- Updated unified patch: adds direct private-IPC token rejection coverage.
- Updated Node patch-contract harness: checks the new IPC test and the shared trim-normalization contract.
- Updated README: reconciles the three-file/three-hunk patch, current source pins and validation boundary.

F-03 remains staged on its existing review branch. Neither upstream project was modified.

## Outstanding execution requirements

- F-03: apply the patch in a full writable ZeroDrag checkout; run git apply --check, cargo fmt --all -- --check and cargo test -p zerodrag-llm. Add a proxy integration test that creates a local client with proxy bypass, switches that same provider to a remote URL, and confirms ordinary proxy routing is restored.
- F-08: apply the patch in a writable Valen fork; run node --test tests/bridge.test.mjs tests/ipc.test.mjs, the complete npm test suite and formatting/lint checks. Run private-IPC token rejection on supported Linux, macOS and Windows environments, including multi-user/ACL checks.
- Both findings: full-checkout patch application and upstream test execution remain NOT RUN; the connected GitHub integration has read-only access to the third-party repositories.
- No upstream source was changed. F-03 and F-08 remain PATCH PROPOSED, not FIX VERIFIED.

## Reusable local test command

    node --test scripts/tests/batch3_url_and_bridge_token_contracts.test.mjs

This runs deterministic contract models only, not the upstream Rust or Node applications.
