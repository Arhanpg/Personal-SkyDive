# File-level code audit — Opensky (batch 27, IPC execution map)

**File covered:** `app/main.js` (additional pass; not counted again).

This pass inspects each literal main-process IPC registration and extracts its callback body/call-site names. It adds channel-specific comments above the registrations to make the privileged boundary searchable. The callback classification is heuristic and based on channel names/body identifiers; it does not replace a manual review of all condition branches.

## IPC handler inventory

Extracted 11 IPC registrations.

| Source line | Kind | Channel | Detected scope | Callback call sites | First body statement |
|---:|---|---|---|---|---|
| 2500 | on | `result` | window/bar/focus | fromBar, get | `if (fromBar(event)) requests.get(id)?.(value, error);` |
| 3954 | handle | `settings` | general application IPC | ours, settings | `if (ours(event)) return settings();` |
| 3972 | on | `resize` | browser/web automation, workflow/numbered controls, window/bar/focus | isDestroyed, isFinite, position | `if (` |
| 3984 | on | `stop` | microphone/audio, browser/web automation, window/bar/focus | failedTrial, stop | `if (setup?.trial) return setup.failedTrial();` |
| 3991 | on | `quit` | browser/web automation, window/bar/focus | quit | `if (event.sender === bar?.webContents) app.quit();` |
| 3995 | on | `hide` | window/bar/focus | stop, isDestroyed, hideBar | `stop();` |
| 4000 | on | `audio` | microphone/audio, approval/review | audio, reviewing | `if (setup?.trial) return setup.audio(bytes);` |
| 4008 | handle | `voice` | screen/display capture, microphone/audio, approval/review, browser/web automation, window/bar/focus | requestMicrophone, then, failedTrial, startListening, stop | `if (event.sender !== bar?.webContents) return;` |
| 4122 | on | `warm` | microphone/audio, provider/configuration | configured, provider, connect, report, close | `if (lesson \|\| waylandOnly) return;` |
| 4491 | on | `command` | browser/web automation, workflow/numbered controls, window/bar/focus, desktop input/actions | fromBar, trim, waylandCommand, manageLearning, desktopCommand, computerCommand, browserCommand, end, tr, runBrowser, rememberRequest, run | `if (!fromBar(event) \|\| typeof input !== "string") return;` |
| 4514 | on | `next` | screen/display capture, microphone/audio, approval/review, browser/web automation, workflow/numbered controls, window/bar/focus, desktop input/actions | write, change, later, page, restart, isFocused, reviewing, focusCoach, startsWith, open, slice, ui | `if (event.sender !== bar?.webContents \|\| typeof act !== "string") return;` |

## Security review checklist for these channels

1. **Sender origin:** verify each event's `sender` belongs to the expected bar/webContents and is not an arbitrary secondary renderer.
2. **Payload type/shape:** renderer strings, numbers, file paths, coordinates and option objects are untrusted. Validate ranges/enums and reject extra fields where the channel performs privileged work.
3. **Current request:** callbacks should check the active request/turn and AbortSignal before starting expensive/native actions and again after awaited calls.
4. **Target freshness:** actions that use a screenshot, control ref or foreground window must be bound to the latest Guard observation; a later result must not use stale coordinates.
5. **Permission boundary:** microphone, screen capture, clipboard, app launch, browser, filesystem and OS-input channels must not infer permission from a renderer boolean or visual state.
6. **Event delivery:** main-to-renderer events should use the expected webContents and discard stale/closed-window recipients.
7. **Lifecycle:** Stop/close/quit channels should be idempotent and release streams/workers/timers; a late async result must not re-open a stopped session.

## Findings and limits

- The source now has channel-specific comments for each literal `ipcMain.handle/on/once` registration.
- The inventory reports 11 handlers; it also records first statement/call-site hints to make the next manual trace more efficient.
- Categories such as "screen/display capture" or "desktop input/actions" are automatic keyword classifications. Confirm actual semantics from the handler body before treating them as guarantees.
- Dynamic channel strings/registrations may not be present in this literal inventory.
- This pass does not claim to have tested renderer spoofing, payload validation or native side effects.
- `main.js` syntax is checked separately. No Electron app, IPC channel, native helper, provider request or user desktop was run.

## Next step

Continue with the request lifecycle: trace how bar commands reach provider clients, how a tool response reaches Guard/runner, how Stop/AbortController invalidates each layer and how cleanup runs when the last window/app quits. Then inspect the bar-preload API against this channel table.
