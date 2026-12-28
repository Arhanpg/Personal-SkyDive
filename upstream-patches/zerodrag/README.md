# F-03 — parsed loopback URL classification (ZeroDrag)

## Finding

The current Gemini and Anthropic provider modules classify proxy-bypass endpoints by checking whether the raw URL string starts with `http://localhost`, `http://127.0.0.1`, or `http://[::1]`. This is not a host-boundary check. For example, `http://localhost.attacker.example` and `http://127.0.0.1.attacker.example` satisfy the prefix predicate even though the parsed destination host is remote. Because the matching branch calls `reqwest::ClientBuilder::no_proxy()`, these URLs can cause configured HTTP proxies to be bypassed unexpectedly. This is a routing/configuration defect; it is not evidence that credentials are automatically disclosed.

## Proposed remediation

- Add one shared `is_loopback_http_url` helper in `zerodrag-llm` using the existing `url` ecosystem dependency directly.
- Parse the complete absolute URL before inspecting its destination host.
- Restrict the special proxy bypass to `http` URLs; malformed URLs and other schemes fail closed.
- Treat `localhost` and names inside the reserved `.localhost` namespace as local.
- Use parsed IPv4/IPv6 address types and their loopback predicates, rather than IP text prefixes.
- Have both Gemini and Anthropic call the shared helper.
- Rebuild each provider's HTTP client on every `with_base_url` change. This also prevents a client created for a loopback URL with `.no_proxy()` from retaining that setting when the same provider is subsequently pointed at a remote URL (and vice versa).
- Add a shared table-driven Rust regression test covering loopback literals, hostname suffix policy, userinfo, remote lookalikes, malformed URLs and non-HTTP schemes.

The `.localhost` suffix policy is intentional: `api.localhost` remains a local endpoint, while `localhost.attacker.example` is remote. The parser separates userinfo from the destination host.

## Files and upstream baselines

- `crates/zerodrag-llm/Cargo.toml` — blob `90fd5895df5345b779c0141863f98342a8e6b390`
- `Cargo.lock` — blob `6fbf48f990b584606bbfee85492ac813dfb972e3`
- `crates/zerodrag-llm/src/lib.rs` — blob `661ce17e4e31f8e99dce3e3dc2dbc6bc947cf2f6`
- `crates/zerodrag-llm/src/gemini.rs` — blob `882e79f1d752189530e7ff17b3f776bbaac5b2ce`
- `crates/zerodrag-llm/src/anthropic.rs` — blob `aa31594f93552134d93ecedf22f2565eefd55d14`

The reviewed upstream repository is `GeekLuffy/ZeroDrag`, branch `main`. Its repository permissions are read-only for this integration, so the proposal is staged in the Personal-SkyDive repository only.

## Review / apply commands

From a fresh clone of the pinned upstream revision:

```sh
git apply --check F03-parsed-loopback-url.patch
git apply F03-parsed-loopback-url.patch
cargo fmt --all -- --check
cargo test -p zerodrag-llm
```

Run provider-specific request construction tests as well, and add a proxy-config integration test that verifies a local base URL bypasses proxies while switching the same client back to a remote base URL restores ordinary proxy behavior. This last integration check is not replaced by the predicate unit test.

## Validation boundary

The companion Node harness checks the regression matrix's URL semantics and the patch's unified-diff hunk counts. Hunk old-side context is separately checked against the current fetched upstream blobs. This environment did not have a Rust toolchain, and no writable upstream checkout was available. Therefore `git apply --check` on a complete clone, `cargo fmt`, Rust compilation, Cargo tests, and a live proxy integration test remain **NOT RUN**. No upstream source or release artifact was modified.
