//! Rust mirrors for the language-neutral v1 JSON Schema contracts.
//! JSON Schema remains authoritative; keep this module in sync with all other clients.

/// Current contract version.
pub const CONTRACT_VERSION: &str = "1.0.0";

/// Permitted session modes.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SessionMode {
    Observe,
    Guide,
    Assist,
    Act,
    Background,
    Private,
}

/// Terminal and in-flight action states.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ActionStatus {
    Accepted,
    Completed,
    Refused,
    Failed,
    TimedOut,
    Cancelled,
    Uncertain,
}

impl ActionStatus {
    /// Stable wire representation.
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::Accepted => "accepted",
            Self::Completed => "completed",
            Self::Refused => "refused",
            Self::Failed => "failed",
            Self::TimedOut => "timed_out",
            Self::Cancelled => "cancelled",
            Self::Uncertain => "uncertain",
        }
    }
}

/// Stable cross-service error codes.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ErrorCode {
    InvalidArgument,
    Unauthenticated,
    Forbidden,
    NotFound,
    Conflict,
    StaleObservation,
    ApprovalRequired,
    ApprovalExpired,
    PolicyDenied,
    RateLimited,
    ProviderUnavailable,
    Timeout,
    Cancelled,
    UncertainOutcome,
    Internal,
}

impl ErrorCode {
    /// Stable wire representation.
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::InvalidArgument => "INVALID_ARGUMENT",
            Self::Unauthenticated => "UNAUTHENTICATED",
            Self::Forbidden => "FORBIDDEN",
            Self::NotFound => "NOT_FOUND",
            Self::Conflict => "CONFLICT",
            Self::StaleObservation => "STALE_OBSERVATION",
            Self::ApprovalRequired => "APPROVAL_REQUIRED",
            Self::ApprovalExpired => "APPROVAL_EXPIRED",
            Self::PolicyDenied => "POLICY_DENIED",
            Self::RateLimited => "RATE_LIMITED",
            Self::ProviderUnavailable => "PROVIDER_UNAVAILABLE",
            Self::Timeout => "TIMEOUT",
            Self::Cancelled => "CANCELLED",
            Self::UncertainOutcome => "UNCERTAIN_OUTCOME",
            Self::Internal => "INTERNAL",
        }
    }
}

/// Common target identity. `process_start_identity` protects against PID reuse.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct TargetIdentity {
    pub kind: String,
    pub identity: String,
    pub process_id: Option<u32>,
    pub process_start_identity: Option<String>,
}

/// User-originated request to begin a bounded desktop session.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct SessionRequest {
    pub schema_version: String,
    pub request_id: String,
    pub goal: String,
    pub mode: SessionMode,
    pub target: TargetIdentity,
    pub requested_operations: Vec<String>,
    pub client_correlation_id: String,
    pub locale: Option<String>,
}

/// Append-only session event envelope.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct SessionEvent {
    pub schema_version: String,
    pub event_id: String,
    pub session_id: String,
    pub sequence: u64,
    pub occurred_at: String,
    pub actor: String,
    pub event_type: String,
    pub payload_schema_version: String,
    pub correlation_id: String,
    pub redacted: bool,
    pub data_class: String,
    pub payload_json: String,
}

/// Immutable observation envelope with explicit scope and freshness.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Observation {
    pub schema_version: String,
    pub observation_id: String,
    pub captured_at: String,
    pub target: TargetIdentity,
    pub scope_kind: String,
    pub scope_id: String,
    pub private_scope: bool,
    pub freshness_token: String,
    pub sources: Vec<String>,
    pub secure_fields_excluded: bool,
    pub media_reference: Option<String>,
    pub data_class: String,
}

/// Model/user proposal; it is not an authorization.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ActionProposal {
    pub schema_version: String,
    pub action_id: String,
    pub session_id: String,
    pub action_name: String,
    pub target_reference: String,
    pub observation_id: String,
    pub arguments_json: String,
    pub effect_class: String,
    pub deadline_at: String,
    pub proposed_by: String,
    pub idempotency_key: Option<String>,
}

/// Deterministic result of local policy evaluation.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct PolicyDecision {
    pub schema_version: String,
    pub decision_id: String,
    pub action_id: String,
    pub outcome: String,
    pub reason_code: String,
    pub policy_version: String,
    pub evaluated_at: String,
    pub approval_action_hash: Option<String>,
    pub approval_target_reference: Option<String>,
    pub approval_expires_at: Option<String>,
    pub reason_detail: Option<String>,
}

/// One-time confirmation bound to one canonical action hash and target.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ApprovalRequest {
    pub schema_version: String,
    pub approval_id: String,
    pub action_id: String,
    pub action_hash: String,
    pub target_description: String,
    pub consequence: String,
    pub destination: Option<String>,
    pub data_route: String,
    pub expires_at: String,
    pub nonce: String,
    pub status: String,
    pub requested_at: String,
}

/// Native execution outcome with evidence and retry semantics.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ActionResult {
    pub schema_version: String,
    pub action_id: String,
    pub status: ActionStatus,
    pub started_at: String,
    pub finished_at: String,
    pub native_result_code: Option<String>,
    pub postcondition_evidence_ref: Option<String>,
    pub retryable: bool,
    pub error_code: Option<ErrorCode>,
    pub error_message: Option<String>,
}

/// Narrow, expiring capability grant; never issued by a model.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct CapabilityGrant {
    pub schema_version: String,
    pub grant_id: String,
    pub subject_id: String,
    pub target_scope_kind: String,
    pub target_scope_identity: String,
    pub operations: Vec<String>,
    pub modes: Vec<SessionMode>,
    pub issued_at: String,
    pub expires_at: String,
    pub revoked: bool,
    pub revocation_reason: Option<String>,
}

/// Versioned reusable routine; saved steps do not themselves grant permission.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct WorkflowDefinition {
    pub schema_version: String,
    pub workflow_id: String,
    pub version: u32,
    pub name: String,
    pub description: String,
    pub inputs_json: String,
    pub steps_json: String,
    pub target_scope_kind: String,
    pub target_scope_identity: String,
    pub created_at: String,
    pub updated_at: String,
}

/// Remote request envelope; the desktop must re-authorize locally.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct DeviceCommand {
    pub schema_version: String,
    pub command_id: String,
    pub device_id: String,
    pub session_id: String,
    pub command_type: String,
    pub payload_json: String,
    pub issued_at: String,
    pub expires_at: String,
    pub nonce: String,
    pub idempotency_key: String,
    pub requesting_user_id: String,
    pub requested_mode: SessionMode,
    pub target_reference: String,
    pub operations: Vec<String>,
}

/// Standard error envelope used by APIs and clients.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ErrorEnvelope {
    pub schema_version: String,
    pub request_id: String,
    pub code: ErrorCode,
    pub message: String,
    pub retryable: bool,
    pub occurred_at: String,
    pub details_json: Option<String>,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wire_statuses_match_the_contract() {
        let actual = [
            ActionStatus::Accepted.as_str(),
            ActionStatus::Completed.as_str(),
            ActionStatus::Refused.as_str(),
            ActionStatus::Failed.as_str(),
            ActionStatus::TimedOut.as_str(),
            ActionStatus::Cancelled.as_str(),
            ActionStatus::Uncertain.as_str(),
        ];
        assert_eq!(
            actual,
            [
                "accepted",
                "completed",
                "refused",
                "failed",
                "timed_out",
                "cancelled",
                "uncertain",
            ]
        );
    }

    #[test]
    fn wire_error_codes_match_the_contract() {
        let actual = [
            ErrorCode::InvalidArgument.as_str(),
            ErrorCode::Unauthenticated.as_str(),
            ErrorCode::Forbidden.as_str(),
            ErrorCode::NotFound.as_str(),
            ErrorCode::Conflict.as_str(),
            ErrorCode::StaleObservation.as_str(),
            ErrorCode::ApprovalRequired.as_str(),
            ErrorCode::ApprovalExpired.as_str(),
            ErrorCode::PolicyDenied.as_str(),
            ErrorCode::RateLimited.as_str(),
            ErrorCode::ProviderUnavailable.as_str(),
            ErrorCode::Timeout.as_str(),
            ErrorCode::Cancelled.as_str(),
            ErrorCode::UncertainOutcome.as_str(),
            ErrorCode::Internal.as_str(),
        ];
        assert_eq!(actual.len(), 15);
        assert_eq!(actual[0], "INVALID_ARGUMENT");
        assert_eq!(actual[13], "UNCERTAIN_OUTCOME");
    }

    #[test]
    fn contract_version_is_stable() {
        assert_eq!(CONTRACT_VERSION, "1.0.0");
    }
}
