# OpenDive (elreco) — MCP lifecycle and approval-boundary second review

**Date:** 2026-12-28  
**Upstream:** [elreco/opendive](https://github.com/elreco/opendive), branch `main`  
**Upstream package:** v1.11.6  
**Imported snapshot:** v1.11.6

## Scope

Second source-level review of the current stdio MCP server, Electron desktop adapter, shared Guard approval path, and the dedicated MCP tests and launcher.

## Positive controls confirmed in current source

1. **No network listener.** `app/mcp-server.js` uses the official MCP SDK with `StdioServerTransport`; it does not create an HTTP/TCP listener.
2. **One in-flight request.** The common tool-registration wrapper rejects a second pending request before it reaches the desktop adapter.
3. **Abort and Stop propagation.** The MCP request `AbortSignal` is connected to the local Stop function. Stop clears the observation, increments a generation, marks the session paused and calls the desktop Stop adapter. The desktop Stop path aborts the Guard signal and retires the active MCP task.
4. **One-use observation capabilities.** `desktop_observe` returns a random UUID. `desktop_act` requires the current UUID and clears it before dispatch, preventing reuse. A new observation replaces the prior capability.
5. **Expiry.** The observation timer calls Stop after 30 seconds. This invalidates the UUID and pauses the session.
6. **Explicit observation consent.** The desktop adapter asks the local Guard to approve sharing one full primary-screen image and foreground application name. The prompt says the image may be forwarded to a remote model.
7. **Action consent is not weakened by the ordinary review setting.** The main-process Guard forces review mode to `all` while the active task belongs to MCP. The shared action batch sets `requireReview` for MCP, so click/type and other reviewed actions still reach the local approval UI even if the user selected automatic review for ordinary desktop work. Launch has an explicit review callback and scroll has an additional MCP confirmation.
8. **No replay on resume.** Resume asks for fresh local permission. It does not restore an old observation or replay an action. Errors returned to the MCP client are generic rather than raw exceptions.
9. **Close cleanup.** Closing the MCP server invokes Stop and closes the desktop adapter. The Electron adapter quits the local app process. The launcher forwards stdio over a private parent/child IPC channel and disconnects the child on parent EOF or signal.

## Existing regression coverage in current upstream

`test/mcp-server.test.js` contains three focused tests:

- Strict schemas, supported tool catalog, stale UUIDs, one-use observations, and fresh observations for follow-on actions.
- Local and remote Stop, declined approval, generic error responses and no replay of a previous action.
- An overlapping pending observation request, Stop during pending work, and refusal to return a late screenshot.

`scripts/check-mcp.js` is a separate real stdio smoke script. It launches the app in an isolated profile, checks tool registration and initial status, calls Stop, and verifies that observation is denied while paused. Its own comments explicitly state that it does not approve a request, access the desktop, or contact a provider.

## Remaining validation

- The three Node MCP tests and the real stdio smoke script were inspected but **NOT RUN** in this review.
- The earlier imported-snapshot custom-gateway test attempt was blocked before assertions because `eventsource-parser` was missing (`MODULE_NOT_FOUND`). This is an environment/dependency blocker, not a failing test.
- The 30-second observation expiry is present in code but is not exercised by a fake-clock/timer test in the reviewed MCP test file.
- A client disconnect while `desktop_act` is pending and a successful interactive approval for each supported action still need runtime coverage.
- Run the approval flow on Windows, macOS and supported Linux desktops. The stdio smoke test alone does not verify the interactive approval surface.

## Source pins

| File | Current upstream blob |
|---|---|
| `app/mcp-server.js` | `67d08a733ee7d1329cb792037a9c15a9dbee8f77` |
| `app/main.js` | `4981a655b91bea0c20e1218e319855473a1a8a8f` |
| `app/controls/guard.js` | `a80f4d0e660279c617c7e4bac3b0575ba094f1e3` |
| `test/mcp-server.test.js` | `d6bdeba6742588a9a31b8754ab3d60f1f962ed46` |
| `scripts/check-mcp.js` | `9323051004a171458331b2443214f2c5e3ccf246` |
| `bin/opendive.cjs` | `0f6b0e88ed95f644fbb5a460f87129555a6f7093` |
| `package.json` | `700be35a8cb95e98da11224b6dd2eac8d0206513` |

## Disposition

**No new confirmed defect promoted in this second review.** The source enforces the intended one-request/one-observation lifecycle and keeps desktop mutations behind the local Guard approval path. Preserve these positive controls with regression tests for 30-second expiry, disconnect cancellation, and the local approval flow. No upstream source was modified.