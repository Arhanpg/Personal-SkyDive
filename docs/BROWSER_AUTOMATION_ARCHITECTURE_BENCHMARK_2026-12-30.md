# Personal-SkyDive: browser and desktop automation architecture benchmark

**Status:** research and benchmark plan, not a replacement architecture.  
**Authority rule:** Personal-SkyDive remains the local desktop authority for capture, permissions, approval and native OS input.

## 1. Product boundary

Cloud agents and web dashboards may request an action; they cannot bypass the local runtime's permissions. The desktop agent owns capture, browser session isolation, native input, local file access and local approval. Specialists such as YouTube-Agent, Instagram-Agent and Market-Presence retain their own policy and task scope.

Use CLI/API/MCP and Playwright/accessibility APIs before GUI automation. GUI input is the last-mile fallback for applications that expose no stable semantic control.

## 2. Five browser-control architectures

| Candidate | Control surface | Strength | Limitation |
|---|---|---|---|
| B1 deterministic Playwright | DOM, role/name, label, text and test IDs; traces and isolated contexts | Reproducible browser operations and built-in waiting | Canvas, visual-only sites and native desktop UI |
| B2 accessibility-tree planner | AX snapshot/diff and semantic target resolution | More resilient than brittle coordinates; auditable state | AX quality varies; stale nodes and ambiguous targets need verification |
| B3 semantic action agent | LLM interprets task and proposes browser action | Handles changing page layouts and natural-language goals | Nondeterministic; token cost and scope drift |
| B4 visual/VLM agent | Screenshot perception and coordinate/object reasoning | Works on canvas or unlabeled visual UI | Higher latency, coordinate uncertainty, resolution/scale errors |
| B5 tiered hybrid | CLI/API -> Playwright/AX -> semantic planner -> screenshot/VLM -> native UI action | Efficient escalation with explicit confidence and policy gates | Needs regression-tested routing thresholds |

**Provisional choice:** B5. It keeps deterministic automation first and uses model assistance only when the next action cannot be resolved by stable page semantics.

## 3. Observe-propose-validate-execute-verify

Every step is a bounded transaction:
1. Capture page/desktop identity, origin, tab/window, AX tree/screenshot hash and epoch.
2. Build a local state summary; do not send unrelated tabs or secrets to the model.
3. Ask the controller for exactly one typed action: operation, target, expected result and evidence request.
4. Validate action against immutable parent intent, allowed origins, action allowlist, current epoch, risk, budget, permission and approval receipt.
5. Execute once.
6. Re-observe and check the postcondition; record actual result.
7. If state is uncertain, stop and mark UNCERTAIN rather than blindly retrying.

Actions that submit forms, post content, message people, delete files, purchase, alter settings or publish are consequential. Require action-bound approval. CAPTCHA, MFA, login challenge, rate limit, access denied, unexpected origin and anti-bot page means pause or stop; never evade with account/proxy rotation.

## 4. Browser adapter contract

BrowserActionRequest: task ID, operation, origin allowlist, tab/session lease, target locator or AX node ID, observed epoch, expected postcondition, deadline, risk class and approval ref.

BrowserActionResult: action ID, before/after snapshot hashes, operation, target evidence, status, error class, duration, resulting URL/title, screenshot/trace ArtifactRefs and whether outcome is certain.

Do not expose unrestricted arbitrary JavaScript evaluation, cookies, password fields, shell, filesystem or network APIs to model-generated commands. Keep browser process profile isolated and loopback/CDP endpoints ACL-restricted.

## 5. Comparative benchmark set

Create 50–100 deterministic tasks across:
- stable labelled page and form;
- changed DOM with same semantic control;
- ambiguous duplicate labels;
- stale AX node after navigation;
- lazy-load and infinite scrolling;
- file download/upload (only in a dedicated authorized fixture);
- canvas/visual control;
- multi-tab state contamination;
- login expiration/manual verification;
- CAPTCHA/challenge/429/403;
- submit action with lost response;
- renderer/browser crash and resume.

Measure task success, false action rate, scope violation, correct stop on challenge, postcondition success, selector stability, p50/p95, tokens, screenshot count, approvals and human interventions. One unauthorized or out-of-scope action is a hard failure. Compare methods on the same page builds and seeds.

## 6. Local resource and privacy

Capture only the evidence required for the task. Redact private inputs before model inference, keep session credentials in OS/user profile storage, never log cookies or auth storage. Use a single GPU slot for VLM inference; CPU/AX route remains default. Record peak VRAM/RAM and release model memory after each bounded batch. Remote/cloud visual models require explicit data-class and provider approval.

## 7. Evaluation and release gates

Unit tests for policy validator and action schema; integration tests per browser driver; property tests for origin/epoch/risk; replay tests; SIGKILL/restart tests; regression fixture for every production failure; per-platform driver compatibility matrix. Report both successful workflows and blocked unsafe attempts. A high task-completion score cannot compensate for unsafe actions.

The architecture remains compatible with the current large Phase 0/1/2 work: extend existing contracts and test matrices; do not reimport or rewrite audited upstream code solely to match another framework.
