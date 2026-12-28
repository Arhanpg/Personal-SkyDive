# Shared contracts — v1

## Source of truth

- `schemas/v1/*.schema.json` contains strict JSON Schema Draft 2020-12 contracts.
- `openapi/control-plane.v1.yaml` references those schemas for the future cloud API.
- `src/v1/contracts.ts`, `crates/contracts` and `services/control-plane` are typed language mirrors.
- `fixtures/v1` contains portable examples. Invalid fixtures demonstrate fail-closed validation.

Contract version: **1.0.0**. Reject unknown top-level fields. Action-specific payloads must be validated against the action's own registered schema; envelope acceptance does not grant permission to execute.

## Compatibility rules

1. Additive optional fields may be introduced only in a compatible minor contract revision after checking every consumer.
2. Removing or changing the meaning/type/enum of a field requires a new major contract version.
3. Approval hashes cover canonical action bytes and every target/destination/value/scope field. Changing any bound field invalidates approval.
4. Remote commands are requests only. The desktop performs local authentication, capability checks, policy evaluation and approval.
5. An HTTP `202 accepted` means accepted for delivery, never completed locally.
6. Unknown actions and unknown enum values are rejected.
7. Generate/update all language mirrors and fixtures in the same PR; CI fails when a mirror or OpenAPI reference is missing.

## Status and error vocabulary

Action result statuses: `accepted`, `completed`, `refused`, `failed`, `timed_out`, `cancelled`, `uncertain`.

Error codes: `INVALID_ARGUMENT`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `STALE_OBSERVATION`, `APPROVAL_REQUIRED`, `APPROVAL_EXPIRED`, `POLICY_DENIED`, `RATE_LIMITED`, `PROVIDER_UNAVAILABLE`, `TIMEOUT`, `CANCELLED`, `UNCERTAIN_OUTCOME`, `INTERNAL`.

See [the Phase 1 contracts guide](../../docs/PHASE_1/CONTRACTS_GUIDE.md).
