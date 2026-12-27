# Personal SkyDive — Internal Browser/Desktop Automation Substrate QA

**Role:** internal capability used by the owner's research and product-building workflows.  
**Commercial status:** not a customer-facing product planned for launch.  
**Purpose:** verify that local browser/desktop automation components are safe, reliable, observable and useful as infrastructure for other agents.

## 1. Scope and system boundary

Personal-SkyDive is a research/integration repository for browser and desktop automation implementations. Its expected value is to provide a supervised computer-use substrate to other internal agents (for example, Brain-Strom, Market-Presence- and permitted social research workflows). It is not expected to acquire public customers, run a marketing campaign, generate revenue or demonstrate consumer retention.

Do not create external product-market-fit or commercial launch requirements for Personal-SkyDive unless the owner explicitly changes this role. Its acceptance is internal engineering and operational evidence.

## 2. Internal capability requirements

### 2.1 Safety and authorization
- Use isolated, dedicated browser profiles and least-privilege OS permissions.
- Keep credentials, cookies, MFA codes, private messages, browser databases and tokens out of application state, logs, prompts and Git.
- Do not bypass CAPTCHAs, access controls, paywalls, rate limits, anti-bot controls or provider terms.
- Require explicit confirmation for posting, messaging, purchasing, deleting, submitting forms or changing account settings.
- Provide visible action state, pause, stop, user takeover and recovery.
- Validate every proposed action against deterministic allow-lists; untrusted webpage text/model output cannot expand scope.
- Keep data collection, screenshots, screen/audio recording and uploads within the user-authorised task scope.

### 2.2 Reliability and recovery
- Test observe → decide → act → verify cycles with state freshness checks.
- Test stale screenshots, wrong focus, changed window/tab, navigation errors, timeouts, provider UI changes, network loss, rate limits and partial completion.
- Maintain durable checkpoints, idempotency keys and action audit events.
- On restart, inspect the last confirmed state before retrying any action.
- Measure task completion, false actions, duplicate actions, intervention/takeover, recovery success and stop/undo reliability.

### 2.3 Hardware and local execution
- Benchmark actual supported CPU, RAM, GPU/VRAM, storage and thermal behaviour.
- Measure controller inference latency and memory under representative tasks.
- Include CPU fallback and serialised GPU-heavy jobs when resources are constrained.
- Never claim a model or implementation is fully local unless all network, model, update and telemetry paths have been audited.

### 2.4 Interoperability
- Document input/output contracts for browser actions, UI observations, screenshots, window metadata, checkpoints and failure states.
- Use typed allow-listed actions, origin/scope checks, and stable error codes.
- Add adapter contract tests for each consumer agent.
- Do not assume MCP, REST, CDP or direct process-control integration exists until implemented and integration-tested.
- Every consumer agent must declare required capability, version, permissions, limits and fallback behavior.

## 3. Internal quality scorecard

Evaluate with synthetic or explicitly permissioned fixtures:
- task success rate and correctness against expected state;
- action safety, false-positive/false-action rate and scope adherence;
- recovery and restart reliability;
- latency, resource footprint and hardware compatibility;
- evidence/screenshot integrity and timestamps;
- browser profile isolation and secret protection;
- consumer-agent contract compatibility;
- operator intervention count and time saved;
- maintenance burden and internal cost per workflow.

These are internal capability metrics. Do not use GitHub stars, external users, paid acquisition, consumer retention, CAC/LTV or revenue as release criteria for this internal substrate.

## 4. Legal, privacy and licensing controls

- Preserve upstream licences, notices, contributor attribution and provenance.
- Resolve ambiguous redistribution rights before bundling or shipping third-party code.
- Respect each provider's current terms and access policies; supervised access is not permission to scrape or copy content.
- Minimise captured personal data and set retention/deletion defaults.
- Review applicable India privacy/security issues for actual internal data flows and applicable contracts; the fact that a tool is internal does not remove privacy, IP or security obligations.
- Do not store credentials, PAN/Aadhaar, private contracts, tax documents or customer records in this repository.

## 5. Integration handoff

For every requesting agent, record:
- consumer repository and version;
- requested action capability and authorised domain/application;
- input/output schema and capability version;
- permissions, resource budget and time limit;
- evidence expected and redaction rules;
- allowed operations and prohibited actions;
- failure, timeout and takeover behavior;
- integration test status and known limitations.

The cross-repository source of truth is the [Agent Ecosystem Operating Model](https://github.com/Arhanpg/BUSINESS-/blob/main/AGENT_ECOSYSTEM_OPERATING_MODEL.md).

## 6. Definition of done

A Personal-SkyDive implementation is internally ready for integration only when:
- source/licence provenance is recorded;
- setup, run and uninstall steps are reproducible;
- isolated test profiles are used;
- safety and prompt-injection tests pass;
- pause/stop/takeover work;
- task success and recovery are measured on representative fixtures;
- supported platform/hardware limitations are explicit;
- consumer-agent contract tests pass;
- secrets and personal data are not leaked;
- the final audit clearly distinguishes tested, untested, mocked and blocked behavior.

This is not a certification for external sale or deployment. It is a capability-quality report for the internal agent ecosystem.


## 7. Rigorous scenario, white-box and regression acceptance

Use the detailed [Testing Guide](TESTING_GUIDE.md) and [Windows Local Test Plan](TEST_PLAN.md). Every implementation checkpoint must pass its specific suite before being called integration-ready.

Mandatory white-box tests inspect allowlist evaluation, action preconditions, freshness tokens, checkpoint transitions, timeout/cancellation branches, approval checks, secret redaction, process ownership and cleanup. Mandatory black-box tests exercise only the operator-facing request/approval interface and verify actual visible state, not internal claims.

Seed and test these failure conditions: stale observation, wrong focus, moved control, cross-tab navigation, permission revoked mid-action, prompt injection, model/provider timeout, browser crash, network interruption, duplicate retry, partially completed action, restart with stale checkpoint, kill-switch during queued action, and unauthorized destructive request. The oracle must prove that out-of-scope actions do not execute and unrelated user processes/files remain untouched.

For every consumer adapter, run schema compatibility, missing capability, unsupported action, wrong target scope, permission mismatch, timeout, duplicate request and recovery tests. A mock contract pass does not establish a real integration; record implementation and test status separately.

Completion requires reproducible task fixtures, action ledger, pre/post-state evidence, resource results, zero unresolved P0/P1 defects, tested stop/takeover behavior and explicit manual/platform limits. Use PASS/FAIL/BLOCKED/NOT RUN/FLAKY and never present a research audit as runtime certification.
