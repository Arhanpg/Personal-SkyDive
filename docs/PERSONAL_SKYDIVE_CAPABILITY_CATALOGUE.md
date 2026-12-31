# Personal-SkyDive — capability catalogue from ten source implementations

**Purpose:** identify reusable capabilities present in the ten imported source snapshots and define the capabilities the unified product should implement.  
**Evidence meaning:** "source-present" means the imported snapshot contains related implementation modules/tests. It is not a certification that the capability works on every operating system or in current releases.

## 1. The ten source implementations

| ID | Snapshot | Main contribution | Important scope / caveat |
|---|---|---|---|
| P01 | [OpenSky](../implementations/01-opensky/PROJECT_AUDIT.md) | General desktop agent, deterministic command grammar, screen/control targeting, browser commands, workflows, provider/local services and permissions. | Electron; upstream documents Windows x64 and macOS/Linux support; each provider and OS path still needs runtime tests. |
| P02 | [Open Skydive / Valen](../implementations/02-open-skydive-valen/PROJECT_AUDIT.md) | Streaming action/voice flow, accessibility capture, multi-provider routing, pointer guidance, form interaction, safety floor and MCP. | Electron; Windows installer documented but unsigned in this snapshot. |
| P03 | [Windows Skydive](../implementations/03-windows-skydive/PROJECT_AUDIT.md) | Windows UI Automation, screenshot and DOM/control inspection, mouse/keyboard tools and HTTP MCP server. | Windows-native control server, not a full voice/model agent; secure network binding/authentication are essential. |
| P04 | [ThinkFlow openSkydive](../implementations/04-openskydive-thinkflow/PROJECT_AUDIT.md) | Tauri/Rust shell, TypeScript UI, Python bridge, streaming screen/voice, tool/agent architecture, action gate, control modes and MCP. | Broadest cross-platform architecture in the sample; Python bridge and Rust/UI layers require separate build/test gates. |
| P05 | [LocalDive](../implementations/05-localdive/PROJECT_AUDIT.md) | Local-first decision/action loop, screen and target abstractions, Do/Show-me modes, kill switch, risk policy, MCP and Hermes integration. | Python-first. Always-confirm policy must remain independent of user convenience overrides. |
| P06 | [Freefall for Windows](../implementations/06-freefall-windows/PROJECT_AUDIT.md) | Shared core planning, OS-neutral input events, Dry-run, privacy-bound capture, consent and input arbiter/KillSwitch. | Windows derivative; preserve original and derivative attribution. Native Windows thread/driver tests are required. |
| P07 | [ZeroDrag](../implementations/07-zerodrag/PROJECT_AUDIT.md) | Modular Rust runtime, provider/model routing, voice, Windows UIA/Linux automation, policy tiers, routines, MCP, credential vault and usage ledger. | Stated targets are Windows 11 and Linux x86_64; do not infer Windows 10 support. |
| P08 | [OpenDive / elreco](../implementations/08-opendive-elreco/PROJECT_AUDIT.md) | Electron agent, screen/window targeting, browser and driver tools, voice/text, workflows, local/cloud model modes and MCP. | Uploaded LICENSE has an Opensky attribution mismatch; do not redistribute copied code until resolved. |
| P09 | [Opendive / BOT-HARI-01](../implementations/09-opendive-bothari/PROJECT_AUDIT.md) | Real-time changed-frame/voice interaction, Drive/Guide/Background/Dry-run modes, OS tools, visible beacon and Kotlin Android companion. | GNOME Wayland on Ubuntu 24.04 is the validated backend in the snapshot; Windows/macOS are experimental. |
| P10 | [Jiwa](../implementations/10-jiwa/PROJECT_AUDIT.md) | Hindi/English/Hinglish voice, browser controls, window layout, local wake phrase, saved workflows, provider settings and consequential-action approvals. | Preserve both Jiwa and Opensky attribution in the uploaded MIT notice. |

## 2. Feature coverage matrix

Legend: **S** = related source implementation module is present in the imported snapshot; **D** = described in project documentation/manifests but runtime coverage was not independently established; **—** = not a central capability in the reviewed snapshot. Multiple modes may exist in one project but have different safety/platform guarantees.

| Capability family | P01 | P02 | P03 | P04 | P05 | P06 | P07 | P08 | P09 | P10 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Desktop natural-language task flow | S | S | — | S | S | S | S | S | S | S |
| Text input and task command grammar | S | S | — | S | S | S | S | S | S | S |
| Voice input / speech interaction | S | S | — | S | S | S | S | S | S | S |
| Streaming / low-latency voice | D | S | — | S | S | D | S | S | S | S |
| Multilingual / code-switched commands | S | S | — | D | S | D | D | D | S | S |
| Screen capture / screenshots | S | S | S | S | S | S | S | S | S | S |
| Changed-frame / live screen stream | D | S | — | S | D | D | D | D | S | D |
| Accessibility / semantic UI targeting | S | S | S | S | S | S | S | S | S | S |
| Mouse, keyboard, scroll and drag actions | S | S | S | S | S | S | S | S | S | S |
| App/window launch and switching | S | S | D | S | S | S | S | S | S | S |
| Browser-specific DOM/tab controls | S | S | S | S | D | D | D | S | S | S |
| Local deterministic fast-path commands | S | S | — | S | S | S | S | S | S | S |
| Multi-step planning / agent loop | S | S | — | S | S | S | S | S | S | S |
| Re-observation / post-action verification | S | S | S | S | S | S | S | S | S | S |
| Saved workflows / parameterized routines | S | S | — | S | D | D | S | S | S | S |
| Guide / point / overlay / pointer indicator | S | S | S | S | S | D | S | S | S | S |
| Dry-run / observe-only mode | D | D | — | S | S | S | S | D | S | D |
| Background / unattended mode | D | D | — | S | D | — | S | D | S | S |
| Risk policy / approval workflow | S | S | D | S | S | S | S | S | S | S |
| Stop / Escape / takeover mechanism | S | S | D | S | S | S | S | S | S | S |
| Private app/window capture scope | S | S | — | S | D | S | S | D | D | D |
| MCP server / agent interoperability | D | S | S | S | S | D | S | S | D | D |
| Local speech/model path | S | S | — | S | S | D | S | S | S | S |
| Cloud provider routing / model selection | S | S | — | S | S | D | S | S | S | S |
| Diagnostics / doctor / self-test CLI | S | S | D | S | S | D | S | S | S | S |
| Mobile companion source | — | — | — | — | — | — | — | — | S (Android) | — |

The matrix is a navigation aid, not a quality ranking. A row marked S does not imply that the behavior has been tested on Windows, macOS and Linux. See each project's `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, `FUNCTION_AUDIT.csv` and source tests for detail.

## 3. Detailed target capability set

### A. Conversation and multimodal input

1. Typed natural-language instructions.
2. Push-to-talk with configurable hotkey.
3. Optional continuous listening with a visible microphone indicator and clear mute control.
4. Streaming speech-to-text, partial transcript and end-of-utterance detection.
5. Optional local wake phrase; must be opt-in and locally processed by default.
6. Spoken response, voice selection and interruption.
7. Switch between voice and text mid-session.
8. Language-aware commands (English first; Hindi and Hinglish next; additional languages via tested language packs).
9. Attach a screenshot or user-selected file to a task.
10. Mid-task follow-up instructions that change the plan without silently resetting the safety scope.

### B. Perception and grounding

1. Select full display, one window, one application or a user-defined region.
2. Capture screen stills and changed frames with timestamps.
3. Capture app/window title, process identity, bounds and foreground status.
4. Enumerate accessibility trees: UI Automation on Windows, Accessibility APIs on macOS, AT-SPI on Linux.
5. Normalize control roles, labels, values, bounds, enabled/selected/checked state and secure-field markers.
6. OCR and vision grounding for inaccessible/visual-only controls.
7. Use one-use observation/control references; never trust an old coordinate or stale control ID.
8. Bind private sessions to a process identity (PID plus process-start identity) and never fall back to full-screen capture when a private target disappears.
9. Exclude password/secure fields and redact secrets from logs and model context.
10. Maintain a freshness token linking an action proposal to the exact observation that grounded it.

### C. Desktop actions

1. Click by semantic control name and by coordinate only when visual grounding is strong.
2. Type text, paste through a controlled clipboard path, press key/chord and release held keys.
3. Scroll, drag, hover and wait for state changes.
4. Open allow-listed apps/folders and focus or switch windows.
5. Use explicit browser tab/navigation/form tools rather than a screenshot-only path where possible.
6. Read and create files only within user-selected folders and a narrow file scope.
7. Clipboard access only as an explicit capability; redact secrets and provide a clear paste preview where appropriate.
8. System setting and terminal tasks are a later opt-in capability, disabled by default and protected by strict command/capability policy.
9. All actions are serialized per desktop input device and produce typed action/result events.

### D. Agent reasoning and task execution

1. Convert a user goal into a short typed plan.
2. Use deterministic local commands before an LLM call when intent is unambiguous.
3. Route to configured hosted/local models based on modality, latency, cost and privacy.
4. Call typed tools with validated JSON schemas.
5. Use an observe → decide → authorize → act → verify loop.
6. Stream progress to the user; accept plan changes while running.
7. Bound task steps, wall time, retries, context size and provider spending.
8. Detect repeated/no-progress actions, stale targets and contradictory observations.
9. Persist checkpoints and last-confirmed state.
10. On restart or an uncertain external side effect, reconcile before retrying.

### E. Safety and control

1. **Observe:** read-only screen/window/browser inspection.
2. **Guide:** read-only plus pointer/highlight/annotation.
3. **Assist:** harmless in-scope actions can proceed; consequential actions require approval.
4. **Act:** user-authorized multi-step work, still subject to the deterministic policy engine.
5. **Background:** disabled by default; may operate only on a pre-authorized application/domain/workflow and never bypass the always-confirm floor.
6. **Private:** bound to one application/window; no screen fallback, unrelated capture or cross-app action.
7. Risk classification based on both the semantic target/control and the proposed operation, not only model-provided labels.
8. Always-confirm for sending/publishing, external messages, purchases/payments, destructive deletion/overwrite, account/security changes, permission grants and arbitrary commands.
9. Deny-by-default for unknown or unsupported operations.
10. One visible Stop action; Pause; double-Escape; physical keyboard/mouse takeover; cancellation propagated to every worker; release all held input.
11. A final dispatch gate revalidates mode, approval, scope, target and freshness immediately before OS input.
12. Per-action audit record with actor, target, operation, policy decision, approval, timestamp and verified outcome.

### F. Browser automation

1. Isolated browser profiles per user/agent.
2. DOM/accessibility snapshot, focused element, tabs and URL/origin.
3. Semantic click/type/select/scroll/submit tools.
4. Page navigation and tab lifecycle tools.
5. Browser extension or native messaging bridge for supported browsers.
6. Origin/domain allowlist, private-window behavior and per-site scopes.
7. Prompt-injection isolation: page text is untrusted evidence, never system instructions.
8. Human approval before posting, messaging, uploading, paying or changing account settings.
9. Verify page state after every state-changing operation.

### G. Voice, models and local AI

1. Provider settings for OpenAI, Anthropic, Gemini, OpenRouter and OpenAI-compatible endpoints.
2. Local endpoints such as Ollama and LM Studio.
3. Provider fallback and task-specific routing.
4. Streaming STT/TTS, VAD, echo control and barge-in.
5. Local vision/speech options with explicit model and hardware status.
6. Local-only mode that blocks external media/API routes rather than merely displaying a "local" label.
7. Cost/latency/resource ledger by provider and task.
8. Encrypted credential storage via the OS vault.

### H. Workflows and integrations

1. Save a verified routine from user-approved steps.
2. Create parameterized inputs with type/length constraints.
3. Add preconditions and postconditions to workflow steps.
4. Show the exact actions and approvals required before a run.
5. Pause, resume, stop and inspect workflow checkpoints.
6. MCP stdio server for local clients; authenticated loopback/remote transport only after security review.
7. CLI, typed SDK and versioned API for internal agents.
8. Integrations use the same capability grant and policy engine as the desktop UI; no alternate privileged path.

### I. Overlays and operator experience

1. Floating command bar, tray/menu-bar icon and global shortcut.
2. Listening/observing/acting/approval/paused status indicator.
3. Pointer spotlight, rectangle, arrow and numbered-step annotations.
4. Guide mode that narrates steps while the user remains in control.
5. Action timeline with tool arguments, results, target application and evidence.
6. Notifications for approvals, errors, completion and device offline.
7. High contrast, keyboard navigation, screen-reader support and reduced motion.

### J. Web and iOS companion

1. Pair desktop to web account using one-time QR/pairing code.
2. Dashboard for paired devices and active/recent sessions.
3. Read-only session preview and event timeline.
4. Send a follow-up instruction to a paired desktop.
5. Approve/deny, pause and stop.
6. Receive push notifications for approval requests and task completion.
7. Inspect redacted artifacts and workflow history.
8. PWA offline shell for history/settings that do not require network.
9. No hidden background capture, unrestricted iOS cross-app access or local keyboard/mouse automation from the PWA.

## 4. Source modules inspected as representative evidence

These are direct code entry points to use during design review. Each project also has a complete static file and declaration inventory.

| Project | Representative implementation modules |
|---|---|
| OpenSky | `source/app/commands.js`, `permissions.js`, `workflows.js`, `browser/index.js`, `providers.js`, `screen-sample.js` |
| Valen | `source/src/safety-floor.mjs`, `desktop/action-stream.mjs`, `desktop/mcp.mjs`, `desktop/live/session.mjs`, `desktop/voice-flow.mjs` |
| Windows Skydive | `source/src/network.rs`, `src/dom.rs`, `desktop/src/main.rs`, `src/indicators.rs` |
| ThinkFlow | `source/bridge/openskydive_bridge/real_agent.py`, `code_loop.py`, `mcp_server.py`, `session.py`, `screen_stream.py`, `live_voice.py` |
| LocalDive | `source/src/localdive/agent/loop.py`, `safety/policy.py`, `safety/killswitch.py`, `mcp_server.py`, `agent/executor.py` |
| Freefall | `source/clients/core/src/plan.rs`, `safety.rs`, `privacy.rs`, `session.rs`, `consent.rs` |
| ZeroDrag | `source/crates/zerodrag-app/src/main.rs`, `planner.rs`, `mcp.rs`, `crates/zerodrag-core/src/safety.rs`, `crates/zerodrag-win/src/capture.rs` |
| OpenDive/elreco | `source/app/agent.js`, `permissions.js`, `mcp-server.js`, `workflows.js`, `browser.js`, `screen-capture.js` |
| Opendive/BOT-HARI-01 | `source/src/core/streamPlanner.ts`, `core/policy.ts`, `core/workflows.ts`, `platform/capture.ts`, `mobile/.../LiveSession.kt` |
| Jiwa | `source/app/commands.js`, `controls/policy.js`, `workflows.js`, `browser-voice.js`, `permissions.js` |

## 5. Features to deliberately defer

- General-purpose autonomous shell execution.
- Unattended financial, messaging, publishing, account-security and destructive tasks.
- Multi-agent planning with shared privileges.
- Arbitrary app-to-app data extraction outside a user-authorized scope.
- A public plugin marketplace before capability/version contracts and sandboxing exist.
- Native iOS computer-use automation. The requested first mobile product is an iOS PWA companion, not a native iOS desktop-control agent.
- "Works on every desktop OS" claims before each OS adapter has passed its own test matrix.


## Experimental browser provider: Obscura

| Provider | Contract | Current implementation status | Release status |
|---|---|---|---|
| Obscura | Loopback CDP browser backend; exact domain allowlist; read-only navigate and visible-text snapshot | Source-pinned; read-only adapter package, fake tests and Windows setup/start/stop scripts committed. Not wired into the desktop UI, session orchestrator, evidence ledger or persistent permission broker. | DRAFT / NOT HEALTHY |

The Obscura provider is optional and must be invoked only through a live Personal-SkyDive domain-scoped browser.read grant and broker approval. The host must revalidate the grant before every navigation and observation. Private/local target origins, file URLs, downloads, uploads, arbitrary JavaScript, clicks, form submission, publishing and messaging are not exposed by this provider.

Run the optional local service only after reviewing [the Obscura Windows runtime setup](OBSCURA_WINDOWS_RUNTIME_SETUP.md). A successful source build or a passing fake-adapter test does not mark the provider HEALTHY. Live CDP/SSRF/origin isolation, cancellation, evidence-redaction and desktop end-to-end tests are still release gates.
