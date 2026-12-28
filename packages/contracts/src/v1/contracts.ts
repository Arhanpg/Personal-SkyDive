/** TypeScript mirrors for packages/contracts/schemas/v1/*.schema.json.
 * JSON Schema is authoritative. Update schemas, fixtures and all language mirrors together.
 */
export const CONTRACT_VERSION = "1.0.0" as const;

export type SessionMode = "observe" | "guide" | "assist" | "act" | "background" | "private";
export type ActionStatus =
  | "accepted" | "completed" | "refused" | "failed"
  | "timed_out" | "cancelled" | "uncertain";
export type ErrorCode =
  | "INVALID_ARGUMENT" | "UNAUTHENTICATED" | "FORBIDDEN" | "NOT_FOUND"
  | "CONFLICT" | "STALE_OBSERVATION" | "APPROVAL_REQUIRED" | "APPROVAL_EXPIRED"
  | "POLICY_DENIED" | "RATE_LIMITED" | "PROVIDER_UNAVAILABLE" | "TIMEOUT"
  | "CANCELLED" | "UNCERTAIN_OUTCOME" | "INTERNAL";
export type UUID = string;
export type DateTime = string;
export type JsonObject = Record<string, unknown>;

export interface TargetIdentity {
  kind: "display" | "window" | "application" | "region";
  identity: string;
  processId?: number;
  processStartIdentity?: string;
}
export interface SessionRequest {
  schemaVersion: typeof CONTRACT_VERSION; requestId: UUID; goal: string; mode: SessionMode;
  target: TargetIdentity; requestedOperations?: string[]; clientCorrelationId: UUID; locale?: string;
}
export interface SessionEvent {
  schemaVersion: typeof CONTRACT_VERSION; eventId: UUID; sessionId: UUID; sequence: number;
  occurredAt: DateTime; actor: "user" | "agent" | "system" | "provider" | "remote_operator";
  eventType: string; payloadSchemaVersion: string; correlationId: UUID; redacted: boolean;
  dataClass: "C0" | "C1" | "C2" | "C3"; payload: JsonObject;
}
export interface Observation {
  schemaVersion: typeof CONTRACT_VERSION; observationId: UUID; capturedAt: DateTime;
  target: TargetIdentity;
  scope: { kind: "display" | "window" | "application" | "region"; scopeId: string; private: boolean };
  freshnessToken: string; sources: Array<"screenshot" | "accessibility_tree" | "ocr" | "vision">;
  controls?: Array<{ controlId: string; role: string; name: string;
    bounds: { x: number; y: number; width: number; height: number }; secure: boolean }>;
  secureFieldsExcluded: true; mediaReference?: string; dataClass: "C1" | "C2";
}
export interface ActionProposal {
  schemaVersion: typeof CONTRACT_VERSION; actionId: UUID; sessionId: UUID; actionName: string;
  targetReference: string; observationId: UUID; arguments: JsonObject;
  effectClass: "read_only" | "reversible" | "consequential" | "destructive" | "privileged";
  deadlineAt: DateTime; proposedBy: "agent" | "user" | "remote_operator"; idempotencyKey?: string;
}
export interface PolicyDecision {
  schemaVersion: typeof CONTRACT_VERSION; decisionId: UUID; actionId: UUID;
  outcome: "allow" | "deny" | "require_approval"; reasonCode: string; policyVersion: string;
  evaluatedAt: DateTime;
  requiredApprovalScope?: { actionHash: string; targetReference: string; expiresAt: DateTime };
  reasonDetail?: string;
}
export interface ApprovalRequest {
  schemaVersion: typeof CONTRACT_VERSION; approvalId: UUID; actionId: UUID; actionHash: string;
  targetDescription: string; consequence: string; destination?: string;
  dataRoute: "local" | "hosted_provider" | "cloud_control_plane"; expiresAt: DateTime;
  nonce: UUID; status: "pending" | "approved" | "denied" | "expired" | "consumed"; requestedAt: DateTime;
}
export interface ActionResult {
  schemaVersion: typeof CONTRACT_VERSION; actionId: UUID; status: ActionStatus; startedAt: DateTime;
  finishedAt: DateTime; nativeResultCode?: string; postconditionEvidenceRef?: string;
  retryable: boolean; errorCode?: ErrorCode; errorMessage?: string;
}
export interface CapabilityGrant {
  schemaVersion: typeof CONTRACT_VERSION; grantId: UUID; subjectId: string;
  targetScope: { kind: "application" | "window" | "domain" | "display" | "region"; identity: string };
  operations: string[]; modes: SessionMode[]; issuedAt: DateTime; expiresAt: DateTime;
  revoked: boolean; revocationReason?: string;
}
export interface WorkflowDefinition {
  schemaVersion: typeof CONTRACT_VERSION; workflowId: UUID; version: number; name: string; description: string;
  inputs: Array<{ name: string; type: "string" | "number" | "boolean"; required: boolean; maxLength?: number }>;
  steps: Array<{ stepId: string; actionName: string; arguments: JsonObject;
    preconditions: string[]; postconditions: string[] }>;
  targetScope: { kind: "application" | "window" | "domain"; identity: string };
  createdAt: DateTime; updatedAt: DateTime;
}
export interface DeviceCommand {
  schemaVersion: typeof CONTRACT_VERSION; commandId: UUID; deviceId: UUID; sessionId: UUID;
  commandType: "observe" | "pause" | "stop" | "resume" | "submit_instruction"; payload: JsonObject;
  issuedAt: DateTime; expiresAt: DateTime; nonce: UUID; idempotencyKey: string;
  requestingUserId: UUID;
  requestedScope: { mode: SessionMode; targetReference: string; operations: string[] };
}
export interface ErrorEnvelope {
  schemaVersion: typeof CONTRACT_VERSION; requestId: UUID; code: ErrorCode; message: string;
  retryable: boolean; occurredAt: DateTime; details?: JsonObject;
}
