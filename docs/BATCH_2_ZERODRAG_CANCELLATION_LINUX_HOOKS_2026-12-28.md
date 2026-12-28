# Batch 2 — ZeroDrag cancellation and Linux MCP hook revalidation

Date: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Scope: F-05 PowerShell abort awareness, F-06 in-flight MCP cancellation, and F-07 Linux headless MCP safety hooks.

## Executive result

All three staged ZeroDrag proposals were fetched from their Personal-SkyDive review branches and compared against the current upstream default-branch source. All **8/8** unified-diff hunks have consistent old/new line counts, and all **8/8** old-side contexts match the live upstream files.

A combined deterministic Node.js contract-model suite passed **17/17** tests. The suite checks abort/takeover polling, timeout preservation, abort-generation races, remote-write uncertainty, mutating-mode fail-closed startup, and the difference between Linux physical-evdev and X11 hook capabilities.

These checks do not compile or execute ZeroDrag. They do not replace Rust unit tests, Cargo tests, HTTP integration, or native Windows/Linux testing. F-05, F-06 and F-07 remain **CONFIRMED OPEN; PATCH PROPOSED**. No upstream third-party source was modified.

## Live upstream pins and patch compatibility

| Finding | Upstream file | Current blob SHA | Hunk result |
|---|---|---|---:|
| F-05 | crates/zerodrag-win/src/input.rs | 8e2e2ed3a7a39b0b0560df0cb16fbd733474b538 | 2/2 |
| F-06 | crates/zerodrag-app/src/mcp.rs | 723ed0fc15540095485b5822dbf015c7b00c43e3 | 3/3 |
| F-07 | crates/zerodrag-app/src/main.rs | 0648cbe274cdd1213f811fccb7dcbbc58b429fba | 3/3 |
| F-07 capability review | crates/zerodrag-win/src/linux/hooks.rs | 35f133ad60437e8dbed8af9c12e316a80a102de1 | Source review |

The proposed patch reports on their review branches:
- F-05: upstream-patches/zerodrag/F05-powershell-abort-aware.patch
- F-06: upstream-patches/zerodrag/F06-mcp-inflight-abort.patch
- F-07: upstream-patches/zerodrag/F07-mcp-requires-linux-hooks.patch

F-05 hunk counts: 23→29 and 18→34.  
F-06 hunk counts: 10→38, 8→16 and 5→48.  
F-07 hunk counts: 7→21, 6→5 and 5→25.

Every old-side block matched a contiguous sequence in the currently fetched upstream file.

## Finding-by-finding review

### F-05 — PowerShell cancellation

The patch routes RunPowershellSafe through the existing WinInputInjector interruptible() wrapper, which checks Stop and physical takeover every 30 ms. The existing five-second timeout and kill_on_drop(true) remain.

**Important test-scope correction:** the proposed Rust regression test stop_interrupts_long_running_process_future runs a generic 15-second sleep inside interruptible(). It does not launch a real PowerShell child, test cancellation of Command::output(), or assert that the OS process exits. The proposed code's Tokio child handle is configured with kill_on_drop(true), but direct-child termination still needs a Windows process test.

The patch does not guarantee descendant-process termination. A PowerShell script can spawn a child that may outlive the PowerShell host. The handoff now explicitly requires:
1. a controlled Windows integration test that launches a harmless child through the actual PowerShell path;
2. Stop and takeover injection with a prompt direct-child exit assertion; and
3. a separate descendant-process test after a kill-on-close Job Object is implemented.

F-05 remains **CONFIRMED OPEN; PATCH PROPOSED**.

### F-06 — MCP in-flight cancellation

The patch adds await_with_abort(), which checks both the shared abort flag and monotonic abort generation every 30 ms while an MCP tool future is pending. handle_mcp_line() uses it around execute_tool() and returns an Aborted response when the pending future is cancelled. The proposed Rust tests cover dropping the pending future and preserving normal completion.

**Remote side-effect caveat:** dropping the local HTTP/Reqwest future is client-side cancellation, not a transaction rollback. If Gmail or Sheets has already accepted a write before Stop is observed, the remote operation may still have committed even though MCP returns Aborted. The caller must treat that outcome as uncertain and reconcile with the remote service before retrying; otherwise a repeated request can create a duplicate or overwrite state.

The MCP source was also checked: actions classified RequireConfirm are refused as unconfirmed by the headless MCP path, and workspace writes retain their separate mode/permission gate. The F-06 scope is Stop/double-Esc cancellation; it does not claim physical-takeover cancellation for this MCP path.

F-06 remains **CONFIRMED OPEN; PATCH PROPOSED**.

### F-07 — Linux headless MCP safety hooks

The patch resolves MCP mode before hook startup and makes Linux Drive/Background exit before stdio MCP starts if HookHandle::spawn() fails. Guide/DryRun remain read-only and can start without a mutating-mode hook source. Windows retains its existing fail-closed hook startup.

**Linux source-capability distinction:**
- Physical evdev is preferred and can report Escape, Right Ctrl and physical F8.
- If evdev is unavailable and the process is on X11 (not Wayland) with a working DISPLAY, the X11 keymap fallback can still provide Escape and Right Ctrl state.
- The X11 fallback deliberately reports F8 as unavailable. The source comments explain that X11 keymap state cannot distinguish XTest-generated key state from a physical key, so it must not be treated as a physical approval source.
- If neither physical evdev nor a usable X11 source is available, hook startup fails. In particular, Wayland without readable physical /dev/input/event* devices must refuse mutating MCP startup.

This is a reduced-capability X11 stop source, not an F8 approval path. The MCP path does not invoke the GUI's approve_pending_action() flow; SafetyDecision::RequireConfirm actions are returned as refused-unconfirmed rather than being silently approved. Workspace writes still use the separate permission gate.

F-07 remains **CONFIRMED OPEN; PATCH PROPOSED** until native Linux/X11/Wayland behavior is exercised.

## Local deterministic validation

Environment: Node.js v22.16.0.

| Test group | Result | What it models |
|---|---:|---|
| F-05 | 5 passed | Stop/takeover polling, five-second timeout, post-completion safety check, direct-child vs descendant boundary |
| F-06 | 5 passed | Abort flag, generation change, normal completion, Stop/completion race, remote-write uncertainty |
| F-07 | 7 passed | Mode policy, fail-closed startup, evdev/X11 capabilities, unconfirmed-action refusal and Windows policy |
| **Total** | **17 passed / 0 failed** | Deterministic models only |

The test file is scripts/tests/batch2_zerodrag_contracts.test.mjs.

## Outstanding execution requirements

- F-05: run cargo fmt, compile the Windows target, execute the Rust tests, and add native Windows tests for a real PowerShell child and descendants. Direct-child kill_on_drop must not be described as process-tree cleanup.
- F-06: run cargo fmt, cargo test -p zerodrag-app, and a deterministic local HTTP server test that stops an in-flight request before-send, during-send, and after simulated remote commit.
- F-07: run Rust/Linux tests and actual headless MCP smoke tests on physical evdev, X11-only fallback, and Wayland with /dev/input access denied. Confirm Drive/Background refuses startup on hook failure while Guide/DryRun remains read-only.
- All three: apply each patch in a full writable upstream checkout, run git apply --check, inspect the resulting diff, compile, and execute project-specific tests.
- No third-party upstream repository was modified. All three statuses remain proposed, not patched or fix-verified.

## Reusable local test command

    node --test scripts/tests/batch2_zerodrag_contracts.test.mjs

This command runs the deterministic contract models, not the upstream Rust implementation.
