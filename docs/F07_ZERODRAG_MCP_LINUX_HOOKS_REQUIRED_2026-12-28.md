# F-07 — Linux MCP mutating modes start even when safety hooks fail

**Date:** 2026-12-28  
**Finding:** F-07 / P2  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`  
**Review branch:** [`patches/zerodrag-f07-mcp-requires-linux-hooks`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f07-mcp-requires-linux-hooks)

## Finding

Linux `require_hooks()` returns `Option<HookHandle>`. When `HookHandle::spawn()` fails, it logs a warning and returns `None`, which is useful for GUI startup because the GUI still has its on-screen Stop control. But `run_mcp()` is a headless stdio server: it called `require_hooks()`, ignored the optional result, and continued to parse and launch the configured MCP mode.

The Linux hook implementation can fail to establish a global keyboard source. It first attempts usable physical `/dev/input/event*` devices; it uses an X11 fallback only when a non-Wayland X display is available. In Wayland without permission to read physical keyboard devices, or in other headless environments without either source, `HookHandle::spawn()` returns an error. The Linux helper then logs "Use the on-screen Stop button", but no such UI is provided by the MCP stdio process.

The MCP mode parser still allows Drive and Background. These modes can authorize desktop fast-path operations and, when permission mode is Turbo, Workspace writes. Thus a Linux MCP server can start in a mutating mode with no global Stop/double-Esc keyboard hook.

## Positive controls

- Windows `require_hooks()` already exits if its safety hooks fail.
- Linux GUI behavior remains intentionally different because it has an on-screen Stop fallback.
- MCP Guide/Dry-Run remain read-only.
- MCP fast actions and Workspace writes still pass their existing mode/permission gates.
- This is a conditional startup fail-open path when Linux hook initialization fails, not a bypass of the existing `SafetyGate` or Turbo permission checks.

## Proposed remediation

The staged patch moves MCP hook initialization until after the effective mode has been resolved. On Linux:
- Drive and Background require `HookHandle::spawn()` to succeed. If it fails, MCP logs an error and exits with status 1 before starting the stdio server.
- Guide and Dry-Run remain usable without global hooks because they cannot perform desktop mutations.
- A small policy helper and unit test pin the modes that require hooks.

Windows continues to use its current fail-closed `require_hooks()` path. GUI and headless-demo hook behavior is unchanged.

## Current upstream evidence

| File | Upstream blob |
|---|---|
| `crates/zerodrag-app/src/main.rs` | `0648cbe274cdd1213f811fccb7dcbbc58b429fba` |
| `crates/zerodrag-win/src/hooks.rs` | `937499c7c3aa557e218e6d6a8c9593201ff444c4` |
| `crates/zerodrag-win/src/linux/hooks.rs` | `35f133ad60437e8dbed8af9c12e316a80a102de1` |

Relevant code:
- Linux `require_hooks()` logs failure and returns `None`.
- Linux `Source::open()` tries physical evdev and then X11, otherwise returns a hook-unavailable error.
- Linux `HookHandle::spawn()` propagates source initialization failure to the caller.
- `run_mcp()` resolves Guide/Drive/Background after the original optional-hook call.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/F07-mcp-requires-linux-hooks.patch)
- [Patch README and Linux test plan](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/README.md)
- [Eight-case policy / patch-integrity harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/f07-mcp-linux-hooks.test.mjs)

## Validation completed

- The patch changes one file and has three unified-diff hunks.
- All three old-side hunk contexts match the live upstream `main.rs` at exact offsets.
- Hunk counts are consistent: helper and regression test insertion `7 → 21`, optional call removal `6 → 5`, and post-mode hook policy insertion `5 → 25`.
- Eight in-session policy scenarios passed: Drive/Background require hooks; Guide/Dry-Run do not; and failed hook startup blocks the mutating modes.
- The committed Node harness declares eight cases, but it was **not** executed with `node --test`.
- The Rust unit test is staged but **NOT RUN**. Rust formatting, `cargo test -p zerodrag-app`, actual Linux/Wayland permission tests, Windows regression tests and full checkout `git apply --check` remain **NOT RUN**.

The connected GitHub account has read-only permission on upstream ZeroDrag. The patch and report are staged in Personal-SkyDive only; no upstream code or releases were changed.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Apply to a writable fork and verify both Wayland without `/dev/input` access and a normal evdev-capable Linux desktop.

## References

- [ZeroDrag Linux hook implementation](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-win/src/linux/hooks.rs)
- [Linux evdev documentation](https://docs.kernel.org/input/input.html)
- [Wayland security model](https://wayland.freedesktop.org/docs/html/ch04.html)
