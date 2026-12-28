# OpenDive (elreco) — observation expiry and in-flight MCP lifecycle regressions

Upstream: https://github.com/elreco/opendive  
Branch: main  
Pinned test file: test/mcp-server.test.js  
Pinned blob SHA: d6bdeba6742588a9a31b8754ab3d60f1f962ed46

## Purpose

Add three focused tests around the stdio MCP lifecycle:

1. Trigger the exact 30-second observation timer with a deterministic fake timer, then verify the expired UUID cannot authorize desktop_act.
2. Stop while desktop.act() is still pending, then verify the late result is refused and the observation cannot be replayed.
3. Disconnect the client while desktop.act() is pending, then verify the server's onclose lifecycle calls Stop and closes the desktop adapter.

The current implementation already contains the expiry timer and onclose cleanup; this is test-only hardening.

## Files

- R02-observation-expiry-inflight-stop.patch — test-only hunk in test/mcp-server.test.js.
- r02-observation-expiry-inflight-stop.test.mjs — patch-contract harness for timer, Stop, disconnect and diff structure.

## Validation boundary

The old-side context and unified-diff counts were checked against the current live upstream test file. The new Node tests, npm run test:mcp, the full node --test suite and a real stdio/desktop smoke test were NOT RUN. The branch contains review material only; no upstream OpenDive file was modified.
