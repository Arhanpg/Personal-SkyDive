# F-07 — Linux MCP mutating modes can start without global safety hooks

## Finding

On Linux, `require_hooks()` returns `Option<HookHandle>`: if `HookHandle::spawn()` fails, it logs a warning and returns `None`. The GUI can retain an on-screen Stop fallback, but `run_mcp()` is a headless stdio server. It called `require_hooks()` and ignored the optional result, then continued into the configured MCP mode.

The Linux hook source can fail to initialize when it cannot find usable physical `/dev/input/event*` devices and cannot use the X11 fallback (for example, in Wayland without permissions to read physical keyboard devices). The hook startup waits for initialization and returns an error when unavailable.

In Guide mode the MCP server is read-only. In Drive/Background, however, it permits desktop fast actions and (subject to Turbo permission) Workspace writes. A headless server with no global Esc/Stop hook has no in-process on-screen Stop alternative, yet can still run in those mutating modes.

## Positive controls

- Windows `require_hooks()` already exits if safety hook initialization fails.
- Linux GUI behavior is intentionally different because the GUI has an on-screen Stop button.
- MCP Guide/Dry-Run modes are read-only; mutating actions are otherwise permission/mode gated.
- The issue is specifically the Linux MCP startup policy, not a generic failure of the Linux hook implementation.

## Proposed fix

The patch moves MCP hook setup until after the effective mode is resolved. On Linux:
- Drive and Background require `HookHandle::spawn()` to succeed; failure logs an error and exits before the MCP server begins reading tool calls.
- Guide/DryRun remain available without hooks because they cannot perform desktop mutations.
- A small policy helper and unit test pin which modes require hooks.

Windows continues to use its existing fail-closed `require_hooks()` path. GUI and headless-demo hook behavior is unchanged.

## Test plan

Run `cargo fmt --all -- --check` and `cargo test -p zerodrag-app linux_mcp_requires_hooks_for_mutating_modes_only` on Linux. Then test two runtime configurations:
1. Wayland / no `/dev/input` permission + MCP Drive/Background: process must exit non-zero before accepting tools.
2. Same host + MCP Guide: server starts and only read-only tools remain available.

Also test with working evdev hooks: Drive/Background starts and physical double-Esc remains effective. On Windows, verify the existing fail-closed hook requirement is unchanged. No GUI Stop behavior should change.

## Current upstream evidence

- `crates/zerodrag-app/src/main.rs` blob: `0648cbe274cdd1213f811fccb7dcbbc58b429fba`
- `crates/zerodrag-win/src/linux/hooks.rs` blob: `35f133ad60437e8dbed8af9c12e316a80a102de1`
- Linux `require_hooks()` logs and returns `None` on failure.
- Linux `HookHandle::spawn()` fails if `Source::open()` cannot establish a keyboard source or the source becomes unavailable during startup.
- `run_mcp()` accepts Drive/Background/Guide modes from environment/config; no UI Stop surface exists in this stdio path.

## Staged artifacts

- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/F07-mcp-requires-linux-hooks.patch)
- [Patch notes and Linux test plan](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/README.md)
- [Eight-case policy / diff harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/f07-mcp-linux-hooks.test.mjs)

## Validation boundary

Both old-side source contexts and hunk counts must match the freshly fetched upstream file. The Node harness checks the mode policy and diff integrity. The Rust unit test is included but NOT RUN; Rust formatting/build, Linux runtime tests, Wayland/evdev permission tests and full-project `git apply --check` remain NOT RUN. GitHub access to upstream ZeroDrag is read-only, so no upstream source was changed.

**Status: CONFIRMED OPEN; PATCH PROPOSED.** Apply to a writable fork and verify with an actual Linux/Wayland environment where physical keyboard access is denied.


## F-07 Linux MCP startup must require safety hooks for mutating modes (2026-12-28)

Linux `require_hooks()` returns `None` after logging a warning when the global keyboard source is unavailable. That fallback is reasonable for the GUI, which has an on-screen Stop button, but `run_mcp()` is a headless stdio server and originally ignored the optional result before starting Drive/Background mode.

A patch now makes Linux MCP Drive/Background fail closed when `HookHandle::spawn()` cannot start; Guide/Dry-Run remain read-only and may start without hooks. Windows keeps its existing fail-closed path; GUI behavior is unchanged.

- [F-07 report](docs/F07_ZERODRAG_MCP_LINUX_HOOKS_REQUIRED_2026-12-28.md)
- [Review branch](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f07-mcp-requires-linux-hooks)
- [Unified patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/F07-mcp-requires-linux-hooks.patch)
- [Eight-case Node policy harness](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/zerodrag-f07-mcp-requires-linux-hooks/upstream-patches/zerodrag/f07-mcp-linux-hooks.test.mjs)

Three patch hunks match exact live upstream source contexts and counts; eight in-session policy scenarios passed. The companion Node harness declares eight cases but was not run with `node --test`; the Rust unit test, build and Linux/Wayland runtime tests remain NOT RUN. No upstream source was modified. F-07 remains **CONFIRMED OPEN; PATCH PROPOSED**.


## Linux hook-source capability note (2026-12-28)

The Linux hook implementation prefers readable physical evdev keyboard devices. When none are available, it may use an X11 keymap fallback if the process is not running under Wayland and has a working `DISPLAY`. The X11 fallback reports Escape and Right Ctrl state but explicitly sets physical F8 to unavailable: X11 keymap state cannot distinguish XTest-generated key state from a physical key, so it must not be treated as a physical approval source.

This means F-07's requirement is for a working global emergency-stop source in mutating headless MCP modes; it does not claim that every accepted source provides physical F8 approval. This is consistent with the current MCP path: actions that return `SafetyDecision::RequireConfirm` are refused as unconfirmed, and the headless MCP server has no GUI approval channel. Workspace writes remain governed by the separate workspace-write gate.

Native validation must cover both an X11-only host (Escape/Right Ctrl available, F8 unavailable) and Wayland without readable `/dev/input/event*` devices (hook startup must fail, so Drive/Background MCP refuses to start). Guide/DryRun must remain read-only and may start without a mutating-mode hook source.

F-07 remains **CONFIRMED OPEN; PATCH PROPOSED**. No upstream source was changed.
