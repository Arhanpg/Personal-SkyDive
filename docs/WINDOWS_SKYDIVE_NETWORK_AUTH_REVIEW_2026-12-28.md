# Windows Skydive — custom network resolution and HTTP authorization review

**Date:** 2026-12-28  
**Upstream:** [DollarAkshay/Windows-Skydive](https://github.com/DollarAkshay/Windows-Skydive), branch `main`

## Finding

**No new confirmed defect promoted.** A fresh source review resolved the earlier question about whether a custom hostname could be validated against one IP and later re-resolved to a different address. It is not re-resolved at listener bind or per-connection time.

## Network selection and DNS behavior

`src/network.rs` validates custom host syntax and resolves a hostname through `ToSocketAddrs`. It accepts only an IPv4 address that is loopback or matches an active local adapter. It chooses one eligible result and returns that `Ipv4Addr`. `serve_desktop()` consumes that return value and calls `TcpListener::bind((ip, port))` directly. Consequently the listening socket is bound to the resolved numeric address; changing DNS after startup does not change the bound address.

The adapter enumerator filters down/up state and excludes loopback and unspecified adapter addresses. Tailscale identification requires both the 100.64.0.0/10 CGNAT address range and a description beginning with `Tailscale Tunnel`, rather than treating every CGNAT IP as a Tailscale interface.

The configuration is intentionally IPv4-oriented: custom IPv6 literals are rejected. That is a compatibility boundary, not a vulnerability by itself.

## Wildcard listener and request authorization

`custom:0.0.0.0` is explicitly supported as a wildcard listener. The bridge's `Destination` ConnectInfo captures the actual local destination IP/port of each accepted socket. The authorization middleware uses that per-connection destination when comparing the Host header; it does not blindly compare against a single advertised localhost string. It also rejects any request with an Origin header.

Authentication uses a per-install 32-byte random token rendered as hex. The token persists across restarts so already-configured clients keep working. The `Authorization` header is compared with `subtle::ConstantTimeEq`. The token is stored in the app's LocalAppData configuration directory and is written into the per-user Hermes client YAML.

MagicDNS aliases are only published when the Tailscale status JSON's `Self.TailscaleIPs` contains the exact adapter IP and the discovered DNS name passes the same host syntax validator. The Host middleware accepts the primary bound IP/port or the discovered MagicDNS names, and still requires the bearer secret.

## Existing regression tests inspected

`src/network.rs` includes tests for:
- custom IPv4/localhost parsing and rejecting protocol, port, malformed IPv4 and raw IPv6 input;
- resolving a saved adapter after its DHCP address changes;
- Tailscale MagicDNS names, including rejecting mismatched IP, malformed names and invalid JSON.

`src/tests.rs` includes tests for:
- exact loopback Host matching;
- wildcard listener Host matching against the accepted socket's actual destination;
- MagicDNS names/ports and rejection of arbitrary aliases;
- incorrect bearer token and Origin header rejection before desktop dispatch.

These tests were inspected but **NOT RUN** in this review. No native Windows adapter, DNS or multi-interface test was run.

## Current upstream source pins

| File | Blob |
|---|---|
| `src/network.rs` | `b7afcfffcbd69f43492fc9ab7d4cd82dc581f8e4` |
| `src/lib.rs` | `1f8741c30650fc0d2e94440c064faaaa3da661b6` |
| `src/tests.rs` | `c126c035d416821dd84decdb88a8c5ca2adf239b` |
| `desktop/src/main.rs` | `dc6d9a04861cd7406f30ec02f7ee5e47a7c1e76f` |
| `Cargo.toml` | `c817549c12b99e7858196f8010bff2f148258bac` |

## Remaining validation

Run the existing Rust test suite and a native Windows integration matrix covering DHCP changes, adapter disconnect/reconnect, Tailscale interface changes, hostnames returning both local and public A records, DNS changes after startup, wildcard binding across multiple interfaces, and per-user token-file ACLs. Keep the IPv4-only boundary explicit in UI and documentation. A hostname resolving to a public address only is rejected; if a hostname resolves to a mixture, only an allowed local IPv4 is selected and that numeric address is bound.

**Disposition: POSITIVE CONTROL; no patch proposed.** The current source binds the address it validated and applies per-connection Host checks plus constant-time bearer authentication. Full Rust and native Windows validation remain NOT RUN.