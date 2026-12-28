# Phase 2 — screen and interaction specification

## 1. Global application frame

All screens share:
- workspace identity and active surface (desktop vs remote operator);
- a current session context showing mode, target scope and session state;
- persistent Pause, Take over and Stop controls (disabled if no task is active);
- global command-bar keyboard shortcut design (Alt+Shift+Space in the browser prototype);
- theme and high-contrast controls;
- responsive mobile navigation and a floating command affordance;
- clear phase/prototype and synthetic-data boundary notices.

The browser command shortcut is not a native OS-wide shortcut. The native global shortcut/tray integration belongs to Phase 3.

## 2. Home

**Purpose:** orient the operator and make a new task the primary action.

**Required content:** task entry, live task shortcut, active session state, operating mode, runtime/paired-device status, recent redacted activity, pinned workflow recipes and observe/authorize/takeover principles.

**Interaction:** create task, open current live task, open approval, navigate to history/workflows.

**Empty/idle:** shows no active task and keeps Pause/Take over/Stop disabled.

## 3. New Task

**Purpose:** capture bounded intent before planning.

**Fields:** user instruction, operating mode (Observe, Guide, Assist, Act, Private), target scope (synthetic application/window/region).

**Voice/text interaction:** push-to-talk preview transitions to Listening and displays a sample transcript; the user can edit the transcript or switch to text. No microphone API is invoked. Cancelling the voice preview returns the state machine to Idle.

**Guidance:** describe the task clearly, show local/cloud route, synthetic observation source, secure-field redaction and external-tool boundary. A mode selector is not a permission grant.

## 4. Plan Preview

Shows the goal, selected target, mode, data route, ordered steps, risk class and the step that requires a fresh approval. User can edit or begin read-only synthetic observation.

The screen explicitly says that model/plan output is a proposal, not authorization.

## 5. Live Task

**Purpose:** supervise the active state machine.

**Left panel:** synthetic observation fixture, window illustration, secure-field redaction, observation ID, freshness, source and normalized control labels.

**Right panel:** task goal, session ID/state, state description, approval/warning/uncertain/completed notice, protected-action affordance, follow-up steering and activity timeline.

**Follow-up rules:** instruction is appended to the visible goal. A follow-up while approval is pending invalidates that exact approval and returns to observation. A follow-up while the remote device is offline is not delivered and not queued. Changing task intent never authorizes a new target or operation.

## 6. Approval

The approval panel names:
- exact action and control;
- target application/window;
- origin/destination;
- consequence;
- exact data class/fields (sensitive sample values redacted);
- data route (local/provider/cloud);
- illustrative action hash and expiry.

The operator may approve, deny or use a test-only expiry control. Approval is bound to this visible proposal only. The demo approve action moves through Executing and Verifying to a synthetic Completed state. It does not submit the form or perform a real external effect.

## 7. History

Search and filter by outcome. Each row contains a synthetic session ID, title, time, mode, outcome and duration. No screenshots, secrets, raw transcripts or personal browsing history are stored.

## 8. Workflows

Cards describe reusable recipes, steps, target scope and approval behavior. Adding a workflow only stores page-local demo state. Starting a workflow opens a plan; a saved recipe is never treated as a capability grant.

## 9. Connections

Shows local model endpoint, hosted provider profiles, isolated browser, future local MCP, paired-device transport and credential vault. No API key, password or token field exists. Provider routing must remain explicit and local-only sessions must never silently fall back to cloud.

## 10. Permissions & Privacy

Displays permissions as unknown/not queried until the native permission broker exists. Excluded-app switches and retention preferences are prototype UI state only. Background mode remains disabled. Data routes distinguish local-only, hosted provider and cloud control-plane metadata.

## 11. Diagnostics

Lists prototype availability and deliberately unimplemented native capabilities. Offers simulated offline/uncertain state controls, redacted diagnostics copy and the full thirteen-state catalogue.

## 12. Component Gallery

Documents typography, colors, semantic states, button hierarchy, surfaces/elevation, form primitives, switches, keyboard focus, themes and high contrast.

## 13. Session state catalogue

The exact state set is:
`Idle`, `Listening`, `Planning`, `Observing`, `Awaiting Approval`, `Executing`, `Verifying`, `Paused`, `Stopped`, `Completed`, `Failed`, `Offline`, `Uncertain`.

The state machine rejects illegal transitions. Resuming from Paused or Offline requires a new synthetic observation. Uncertain is not silently retried. Completed/Failed/Stopped return to Idle before a new task.
