# Product Adoption, Value and Release Gates

**Purpose:** evaluate whether a local desktop/browser agent delivers repeatable user value and can be responsibly maintained or distributed. This is a product-quality and commercial-readiness guide, not a claim that any audited implementation is production-ready.

## 1. User and value definition
- Define primary user segments by legitimate workflow needs (e.g., repetitive desktop tasks, research assistance, accessibility support); avoid demographic stereotypes and sensitive-trait profiling.
- Describe the job, current workaround, frequency, failure cost and expected benefit.
- Benchmark against the real alternatives: native OS accessibility tools, automation tools, browser features, scripts and competing agents.
- Define measurable user outcomes such as successful task completion, time saved, recovery from errors, reduced repeated steps and user confidence.
- Do not invent demand or infer product-market fit from GitHub stars, downloads, social mentions or model-generated enthusiasm.

## 2. Validation and activation
Run moderated tests with permissioned participants and synthetic/disposable data:
- onboarding completion and time-to-first-successful-task;
- success rate across repeated, diverse tasks;
- intervention/takeover frequency and user trust;
- recovery from stale UI, wrong focus, network loss and ambiguous actions;
- stop/undo effectiveness and harmful-action prevention;
- setup friction, supported-app compatibility and accessibility outcomes.

Define an activation event as a completed user-valued workflow, not installation or opening the app. Report sample size, user/task profile, environment, version, device and limitations.

## 3. Retention and reliability
Use voluntary, privacy-preserving measures:
- repeat successful tasks by workflow category;
- weekly active usage only where telemetry is explicitly consented to;
- task completion and error/recovery rate;
- support incidents, update success and uninstall/opt-out feedback;
- resource use on declared hardware: CPU, RAM, GPU/VRAM, power and latency.

For local-first deployments, default to no analytics telemetry. Offer a clear opt-in diagnostic mode, explain fields and retention, and never upload screenshots/audio by default. Do not equate time-in-app or number of automated actions with value.

## 4. Packaging and sustainable operations
Before distribution:
- decide local-only, paid licence, open-source, enterprise or support-funded model based on user research;
- estimate installation, update, support, signing, code-signing certificate, crash triage and compatibility costs;
- inventory licences, notices, redistribution rights, model weights and bundled binaries;
- document supported operating systems, app controls and explicit non-goals;
- provide an update/rollback path and vulnerability-reporting contact;
- maintain a realistic maintenance budget and sunset/unsupported-version policy.

Never use a project's popularity estimate as proof of revenue. Model costs from measured support, hosting (if any), build/release infrastructure and development time.

## 5. Privacy, safety and legal readiness
- Keep browser profiles, credentials and local files scoped to the user-approved workspace.
- Never extract session cookies, passwords, MFA codes or private account data.
- Require explicit confirmation before posting, messaging, purchasing, deleting or changing settings.
- Preserve upstream licences and notices; resolve unclear provenance before redistribution.
- Review platform terms before automating an external app or browser service.
- For India release planning, review privacy, consumer, tax, entity and employment questions against the current BUSINESS- playbook and qualified advisers. Do not make legal-clearance claims.

## 6. Go/no-go evidence
A release proposal must include user problem/value thesis, validated use cases, benchmark results, supported hardware/software, rights/provenance, security findings, opt-in telemetry design, support/update plan, cost model, limitations and a human approval record. A static source audit is not a user validation or product release test.
