package io.personal.skydive.controlplane.contracts;

import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Compile-time Java mirrors for packages/contracts/schemas/v1.
 * JSON Schema is authoritative; do not add server behavior to this contract container.
 */
public final class Contracts {
    private Contracts() {}

    public static final String VERSION = "1.0.0";

    public enum SessionMode { OBSERVE, GUIDE, ASSIST, ACT, BACKGROUND, PRIVATE }

    public enum ActionStatus {
        ACCEPTED, COMPLETED, REFUSED, FAILED, TIMED_OUT, CANCELLED, UNCERTAIN;
        public String wireValue() { return name().toLowerCase(); }
    }

    public enum ErrorCode {
        INVALID_ARGUMENT, UNAUTHENTICATED, FORBIDDEN, NOT_FOUND, CONFLICT,
        STALE_OBSERVATION, APPROVAL_REQUIRED, APPROVAL_EXPIRED, POLICY_DENIED,
        RATE_LIMITED, PROVIDER_UNAVAILABLE, TIMEOUT, CANCELLED, UNCERTAIN_OUTCOME, INTERNAL
    }

    public record TargetIdentity(String kind, String identity, Integer processId, String processStartIdentity) {}
    public record SessionRequest(
        String schemaVersion, UUID requestId, String goal, SessionMode mode, TargetIdentity target,
        List<String> requestedOperations, UUID clientCorrelationId, String locale
    ) {}
    public record SessionEvent(
        String schemaVersion, UUID eventId, UUID sessionId, long sequence, String occurredAt,
        String actor, String eventType, String payloadSchemaVersion, UUID correlationId,
        boolean redacted, String dataClass, Map<String, Object> payload
    ) {}
    public record Observation(
        String schemaVersion, UUID observationId, String capturedAt, TargetIdentity target,
        String scopeKind, String scopeId, boolean privateScope, String freshnessToken,
        List<String> sources, List<Map<String, Object>> controls, boolean secureFieldsExcluded,
        String mediaReference, String dataClass
    ) {}
    public record ActionProposal(
        String schemaVersion, UUID actionId, UUID sessionId, String actionName, String targetReference,
        UUID observationId, Map<String, Object> arguments, String effectClass, String deadlineAt,
        String proposedBy, String idempotencyKey
    ) {}
    public record ApprovalScope(String actionHash, String targetReference, String expiresAt) {}
    public record PolicyDecision(
        String schemaVersion, UUID decisionId, UUID actionId, String outcome, String reasonCode,
        String policyVersion, String evaluatedAt, ApprovalScope requiredApprovalScope, String reasonDetail
    ) {}
    public record ApprovalRequest(
        String schemaVersion, UUID approvalId, UUID actionId, String actionHash, String targetDescription,
        String consequence, String destination, String dataRoute, String expiresAt, UUID nonce,
        String status, String requestedAt
    ) {}
    public record ActionResult(
        String schemaVersion, UUID actionId, ActionStatus status, String startedAt, String finishedAt,
        String nativeResultCode, String postconditionEvidenceRef, boolean retryable,
        ErrorCode errorCode, String errorMessage
    ) {}
    public record TargetScope(String kind, String identity) {}
    public record CapabilityGrant(
        String schemaVersion, UUID grantId, String subjectId, TargetScope targetScope,
        List<String> operations, List<SessionMode> modes, String issuedAt, String expiresAt,
        boolean revoked, String revocationReason
    ) {}
    public record WorkflowInput(String name, String type, boolean required, Integer maxLength) {}
    public record WorkflowStep(
        String stepId, String actionName, Map<String, Object> arguments,
        List<String> preconditions, List<String> postconditions
    ) {}
    public record WorkflowDefinition(
        String schemaVersion, UUID workflowId, int version, String name, String description,
        List<WorkflowInput> inputs, List<WorkflowStep> steps, TargetScope targetScope,
        String createdAt, String updatedAt
    ) {}
    public record RequestedScope(SessionMode mode, String targetReference, List<String> operations) {}
    public record DeviceCommand(
        String schemaVersion, UUID commandId, UUID deviceId, UUID sessionId, String commandType,
        Map<String, Object> payload, String issuedAt, String expiresAt, UUID nonce,
        String idempotencyKey, UUID requestingUserId, RequestedScope requestedScope
    ) {}
    public record ErrorEnvelope(
        String schemaVersion, UUID requestId, ErrorCode code, String message,
        boolean retryable, String occurredAt, Map<String, Object> details
    ) {}
}
