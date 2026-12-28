# F-03 — ZeroDrag loopback URL classification patch proposal

**Date:** 2026-12-28  
**Finding:** F-03 / P3  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Personal-SkyDive review branch:** [`patches/zerodrag-f03-parsed-loopback-url`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f03-parsed-loopback-url)

## Finding and impact

The current Gemini and Anthropic provider modules identify local HTTP endpoints using raw string-prefix checks for `http://127.0.0.1`, `http://localhost`, and `http://[::1]`. These checks do not verify the parsed destination host. Consequently, remote URLs such as `http://localhost.attacker.example` and `http://127.0.0.1.attacker.example` also match the prefix predicate.

The matching provider code calls `reqwest::ClientBuilder::no_proxy()`. A false-positive therefore changes routing by bypassing configured HTTP proxies for a remote destination. The source finding is limited to proxy classification/routing; it does **not** establish that credentials are automatically disclosed or that an attacker can execute code.

## Current upstream evidence

The files were fetched again from upstream `main` before the patch was staged:

| File | Current upstream blob |
|---|---|
| `crates/zerodrag-llm/src/gemini.rs` | `882e79f1d752189530e7ff17b3f776bbaac5b2ce` |
| `crates/zerodrag-llm/src/anthropic.rs` | `aa31594f93552134d93ecedf22f2565eefd55d14` |
| `crates/zerodrag-llm/src/lib.rs` | `661ce17e4e31f8e99dce3e3dc2dbc6bc947cf2f6` |
| `crates/zerodrag-llm/Cargo.toml` | `90fd5895df5345b779c0141863f98342a8e6b390` |
| `Cargo.lock` | `6fbf48f990b584606bbfee85492ac813dfb972e3` |

The lockfile already resolves `url` 2.5.9 as a transitive package. The proposal makes it a direct dependency of `zerodrag-llm` so the shared code can explicitly use the parsed `url::Url` and `url::Host` types. The URL crate exposes the parsed host as domain, IPv4 or IPv6 variants ([`Host` documentation](https://docs.rs/url/latest/url/enum.Host.html), [`Url::host`](https://docs.rs/url/latest/url/struct.Url.html#method.host)).

## Patch design

The staged diff:

1. Adds a shared `is_loopback_http_url` helper in `zerodrag-llm/src/lib.rs`.
2. Parses the full absolute URL before reading the host; invalid input and non-HTTP schemes return false.
3. Treats `localhost` and subdomains in the reserved `.localhost` namespace as local. A trailing DNS root dot is handled explicitly.
4. Uses the parsed IPv4/IPv6 address loopback predicates, not textual IP prefixes.
5. Routes both Gemini and Anthropic through the shared helper.
6. Rebuilds the provider HTTP client on every `with_base_url` change so a successfully rebuilt remote client does not retain a previous local `.no_proxy()` configuration.
7. Adds a table-driven Rust unit test covering local IPv4/IPv6, localhost suffix policy, ports, userinfo, remote lookalikes, private non-loopback addresses, other schemes and malformed inputs.

The suffix policy is deliberate: `api.localhost` is classified as local, while `localhost.attacker.example` is not.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f03-parsed-loopback-url/upstream-patches/zerodrag/F03-parsed-loopback-url.patch)
- [Patch README / apply instructions](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f03-parsed-loopback-url/upstream-patches/zerodrag/README.md)
- [Node regression and patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f03-parsed-loopback-url/upstream-patches/zerodrag/f03-loopback-url.test.mjs)

## Validation performed

- **7/7 Node harness tests passed** locally. They exercise the semantic URL cases, userinfo parsing, HTTP-only policy, hunk line counts, and patch-section grouping.
- **All eight unified-diff hunk counts are consistent.**
- **All eight old-side hunk contexts match** the current upstream files re-fetched from `main`.
- The lockfile already contains the `url` package at version 2.5.9.

## Not yet validated

No Rust toolchain was available in the local execution environment. A complete upstream checkout was not available for a full `git apply --check`. Accordingly, `git apply --check` against the complete project, `cargo fmt`, Rust compilation, `cargo test -p zerodrag-llm`, and a real proxy-environment integration test remain **NOT RUN**. In particular, the proposed local-to-remote `with_base_url` rebuild behavior should be tested with an actual proxy configuration after applying the patch.

The GitHub integration has read-only permission on `GeekLuffy/ZeroDrag`. The diff is staged for review in Personal-SkyDive only; no upstream files, tags or release artifacts were modified.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Do not mark F-03 PATCHED or FIX VERIFIED until the patch is applied to a writable upstream fork and the Rust and proxy integration tests pass.
