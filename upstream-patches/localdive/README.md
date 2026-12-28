# LocalDive — allow_risky always-confirm regression

Upstream: https://github.com/EschatiaLabs/localdive  
Branch: main  
Pinned test file: tests/test_mcp_server.py  
Pinned blob SHA: 3ea197eb2aae2360c726f47b870b1e2b827a056b

## Purpose

Add an explicit MCP regression for the policy floor that must survive allow_risky=True: password fields and payment actions remain confirmation-required. With a client that cannot elicit approval, both operations must return needs_user and must not reach the actuator.

The live source currently supports this behavior through SafetyPolicy._ALWAYS, _policy(allow_risky), _action_confirmation() and use_desktop(); this patch adds the missing combined regression test rather than changing implementation.

## Files

- R01-allow-risky-always-confirm.patch — one test-only hunk in tests/test_mcp_server.py.
- r01-allow-risky-always-confirm.test.mjs — patch-contract harness for the test content and hunk counts.

## Validation boundary

The new patch's old-side context and line counts were checked against the current live upstream test file. The Python test itself, pytest tests/test_mcp_server.py, the full upstream test suite and platform tests were NOT RUN. This branch changes only the Personal-SkyDive review package; no upstream LocalDive file was modified.
