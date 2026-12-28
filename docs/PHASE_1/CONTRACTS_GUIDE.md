# Phase 1 — shared contract guide

## 1. Contract source of truth

The v1 wire contracts live at `packages/contracts/schemas/v1/*.schema.json` and use JSON Schema Draft 2020-12. Each envelope:
- has `schemaVersion: "1.0.0"`;
- rejects unknown top-level properties;
- includes explicit required fields, types, enums and length/range constraints;
- uses IDs, timestamps and hashes in a consistent representation;
- is accompanied by at least one positive fixture.

The Phase 1 contract set includes SessionRequest, SessionEvent, Observation, ActionProposal, PolicyDecision, ApprovalRequest, ActionResult, CapabilityGrant, WorkflowDefinition, DeviceCommand and ErrorEnvelope.

## 2. Language mirrors

- TypeScript: `packages/contracts/src/v1/contracts.ts`
- Rust: `crates/contracts/src/lib.rs`
- Java: `services/control-plane/src/main/java/io/personal/skydive/controlplane/contracts/Contracts.java`

The mirrors provide compile-time shape and shared enums. Runtime acceptance is still performed against JSON Schema and application-specific validators; TypeScript types, Rust structs and Java records alone do not validate hostile JSON.

## 3. OpenAPI

`packages/contracts/openapi/control-plane.v1.yaml` is an OpenAPI 3.1.1 contract for health, session request submission, remote device command delivery and redacted event retrieval.

The server URL uses the reserved `.invalid` domain to make it unambiguous that no production endpoint exists. The specification is not a deployed or authenticated service.

HTTP 202 means only "accepted for delivery". It must never be displayed as a completed local action. The desktop independently validates identity, freshness, scope, local grant, approval and policy immediately before execution.

## 4. Statuses and errors

Action outcomes:
- accepted
- completed
- refused
- failed
- timed_out
- cancelled
- uncertain

Standard error codes:
- INVALID_ARGUMENT
- UNAUTHENTICATED
- FORBIDDEN
- NOT_FOUND
- CONFLICT
- STALE_OBSERVATION
- APPROVAL_REQUIRED
- APPROVAL_EXPIRED
- POLICY_DENIED
- RATE_LIMITED
- PROVIDER_UNAVAILABLE
- TIMEOUT
- CANCELLED
- UNCERTAIN_OUTCOME
- INTERNAL

The distinction between `cancelled` and `uncertain` is essential: cancellation does not prove an external server did not already commit a side effect.

## 5. Approval binding

ApprovalRequest includes a 64-character SHA-256 action hash, action ID, target description, consequence, data route, expiry and one-time nonce. The eventual canonicalization algorithm must be versioned and deterministic across TypeScript, Rust and Java. Any change to action, target, recipient, destination, material value, privacy route or requested scope invalidates the old approval.

The schema is a shape contract, not proof that a hash is correct or that an approval is genuine. Phase 5 implements the cryptographic binding and one-time consumption.

## 6. Versioning policy

- Patch: documentation/clarification with no wire change.
- Minor: additive optional fields or new enum values only where consumers explicitly tolerate them; default strict consumers must be updated before deployment.
- Major: required field removal/type change, semantics change, enum removal, or incompatible serialization change.
- Each contract change updates JSON Schema, OpenAPI references, TypeScript, Rust, Java, fixtures and compatibility tests in one PR.
- Unknown fields/values at privileged boundaries are rejected, not silently ignored.
- Generated clients must be reproducible; generated output should not be hand-edited.

## 7. Tests

Run `pnpm contracts:check` and `pnpm contracts:test`. CI validates each positive fixture, confirms negative fixtures fail closed, compares language mirrors, checks status/error vocabulary and resolves OpenAPI schema references. Rust and Java smoke tests separately ensure their typed mirrors compile and preserve the wire vocabulary.
