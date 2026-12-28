# Social-agent MCP fallback integration contract

**Status:** integration specification; the Personal-SkyDive desktop/browser implementation is not yet connected to either social agent.  
**Date:** 28 December 2026

## 1. Objective

YouTube-Agent and Instagram-Agent use their MCP/provider adapters as the primary interface. When a provider is temporarily unavailable, the agents may delegate a task to Personal-SkyDive only when the specific operation is explicitly registered as a supported browser/UI capability.

Personal-SkyDive is a fallback executor, not a second scraping provider and not a way to turn an unsupported platform endpoint into a supported one.

## 2. Routing state machine

```mermaid
flowchart TD
 A[Parent agent task] --> B[Resolve capability and account scope]
 B --> C[Primary MCP provider]
 C --> D{Result}
 D -->|Success| E[Verify and persist evidence]
 D -->|Transient outage| F[Check fallback registry]
 D -->|Unsupported / denied / challenge| G[Return unavailable or pause]
 F --> H{Exact UI capability registered?}
 H -->|No| G
 H -->|Yes| I[Create SkyDive task with same scope]
 I --> J[Fresh read-only observation]
 J --> K[Typed action proposal]
 K --> L[Deterministic validator]
 L --> M{Allowed and current?}
 M -->|No| G
 M -->|Yes| N[Execute one action]
 N --> O[Observe and verify postcondition]
 O --> P{Verified?}
 P -->|Yes| E
 P -->|No / uncertain| G
 E --> Q[Return unified result to parent MCP client]
```

## 3. Error classes and fallback rules

| Primary outcome | Retry | SkyDive fallback |
|---|---|---|
| Connection reset, DNS/TLS transient, 5xx | Bounded exponential retry with same idempotency key | Allowed only if exact operation appears in capability registry and no provider policy state indicates restriction |
| Rate limit / 429 | Honour retry-after and stop when budget expires | Never use browser or another helper to evade the limit |
| Login expiry, MFA, CAPTCHA, bot challenge, age/consent gate | Pause for user | SkyDive may only present the visible session for manual user resolution; no automated solver, credential extraction or session cloning |
| Permission denied / private target / unsupported API scope | No automatic provider switching | No fallback; return a typed denied/unavailable result |
| Unsupported Home/For You feed API endpoint | No API fallback; separate UI observation operation only | The social MCP tool can explicitly invoke a distinct, user-directed SkyDive visible-UI observation of a bounded number of rendered cards/screens. This is not an API fallback and must not inspect hidden endpoints, source code, background requests or off-screen content. |
| Media helper unavailable or corrupt media | One bounded integrity-safe retry if transient | No alternate downloader solely to get around provider/source restrictions |
| MCP transport unavailable | Client reconnect/backoff | A local agent may queue a job, but it must not silently switch to a different data-acquisition method |

## 4. Task envelope

Every handoff carries the same immutable task envelope:

- task_id, parent_job_id, platform, operation, source/target IDs;
- original user intent and normalized bounded plan;
- exact account identity and browser profile reference (never raw cookies);
- allowed domains, allowed action types, result count and time/resource budget;
- source/provenance expectations and requested output schema;
- capability grant reference, not a bearer credential;
- idempotency key, deadline, cancellation token and current checkpoint.

The model cannot widen the task envelope or grant itself additional origins, operations or permissions.

## 5. Browser execution contract

Use the Personal-SkyDive Observe → Propose → Validate → Act → Observe → Verify cycle. One action per cycle. Bind every action to a fresh observation ID, selected tab/window identity, URL origin, task ID and action hash. Stale observations, changed targets, unexpected dialogs and ambiguous controls stop the run.

Login and identity verification remain visible/manual. Never export browser cookies, local-storage tokens or passwords into MCP arguments, logs, model context or cloud state. MCP clients receive structured outcomes and redacted evidence references, not raw browser profiles.

## 6. Result envelope

Return:
- outcome: COMPLETED, PARTIAL, NEEDS_USER, UNSUPPORTED, DENIED, RATE_LIMITED, FAILED or UNCERTAIN;
- provider_path: PRIMARY_MCP or PERSONAL_SKYDIVE;
- source/action timestamps and observation freshness;
- canonical URLs and collected metadata, with per-field source labels;
- screenshot/AX evidence references where configured;
- postcondition verification and warnings;
- next cursor/checkpoint and retryability;
- audit-event ID and tool/runtime version.

Never return a guessed successful result after a timeout. State-changing actions are separate capability classes and need their exact-target approval and postcondition verification.

## 7. Observability and test cases

Record primary-provider attempt, sanitized status code, retry count, fallback eligibility decision, capability ID, SkyDive session/task IDs, action proposal/decision/result, verification, cancellation and final status. Redact secrets and private fields.

Required tests: transient-outage fallback; 429 no-fallback; forbidden/no-fallback; unsupported-home-feed/no-bulk-scrape; manual login checkpoint; action not in registry; stale observation; wrong account/window; provider returns after fallback queued; duplicate idempotency key; uncertain write; cancellation while browser action in flight; screenshot/AX permission denied; SkyDive unavailable; event replay after restart.

## 8. Consumer contract for YouTube-Agent and Instagram-Agent

Each agent should implement a small provider-neutral `FallbackExecutor` interface and call Personal-SkyDive's MCP/CLI only for tasks in this registry. Do not couple the social agent directly to Tauri UI internals. Use versioned JSON Schema over local loopback/stdio initially; authenticated paired transport only when remote supervision is implemented.