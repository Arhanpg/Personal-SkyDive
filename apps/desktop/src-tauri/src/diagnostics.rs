use serde::Serialize;

// Keep the shared wire vocabulary explicit: not_queried, not_implemented and not_initialized.
// `NotQueried` is part of the stable readiness contract but is not emitted by this phase's adapter inventory.
#[allow(dead_code, clippy::enum_variant_names)]
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum ReadinessStatus {
    NotQueried,
    NotImplemented,
    NotInitialized,
}

// Future OS-probe outcomes stay in the wire enum before the permission broker can construct them.
// The current snapshot must remain `NotQueried` until a native probe provides evidence.
#[allow(dead_code)]
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum PermissionStatus {
    NotQueried,
    Ready,
    NeedsPermission,
    Denied,
    Restricted,
    Unsupported,
    RuntimeFailure,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PermissionReadiness {
    pub screen_capture: PermissionStatus,
    pub accessibility: PermissionStatus,
    pub microphone: PermissionStatus,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AdapterReadiness {
    pub screen_capture: ReadinessStatus,
    pub accessibility: ReadinessStatus,
    pub input: ReadinessStatus,
    pub microphone: ReadinessStatus,
    pub browser: ReadinessStatus,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeDiagnostics {
    pub app_version: &'static str,
    pub operating_system: &'static str,
    pub architecture: &'static str,
    pub shell_status: &'static str,
    pub core_network: ReadinessStatus,
    pub permission_readiness: PermissionReadiness,
    pub adapters: AdapterReadiness,
    pub local_database: ReadinessStatus,
}

impl RuntimeDiagnostics {
    pub fn snapshot() -> Self {
        Self {
            app_version: env!("CARGO_PKG_VERSION"),
            operating_system: std::env::consts::OS,
            architecture: std::env::consts::ARCH,
            shell_status: "running",
            // Phase 3 does not initialize the native core's network client.
            core_network: ReadinessStatus::NotInitialized,
            // No OS permission APIs are queried or requested by this phase.
            permission_readiness: PermissionReadiness {
                screen_capture: PermissionStatus::NotQueried,
                accessibility: PermissionStatus::NotQueried,
                microphone: PermissionStatus::NotQueried,
            },
            // Actual capture/UIA/input/browser adapters arrive in later phases.
            adapters: AdapterReadiness {
                screen_capture: ReadinessStatus::NotImplemented,
                accessibility: ReadinessStatus::NotImplemented,
                input: ReadinessStatus::NotImplemented,
                microphone: ReadinessStatus::NotImplemented,
                browser: ReadinessStatus::NotImplemented,
            },
            local_database: ReadinessStatus::NotInitialized,
        }
    }
}

#[tauri::command]
pub fn get_runtime_diagnostics() -> RuntimeDiagnostics {
    RuntimeDiagnostics::snapshot()
}

#[cfg(test)]
mod tests {
    use super::{PermissionStatus, ReadinessStatus, RuntimeDiagnostics};

    #[test]
    fn permission_state_never_claims_a_grant_before_a_native_probe_exists() {
        let snapshot = RuntimeDiagnostics::snapshot();

        assert_eq!(
            snapshot.permission_readiness.screen_capture,
            PermissionStatus::NotQueried
        );
        assert_eq!(
            snapshot.permission_readiness.accessibility,
            PermissionStatus::NotQueried
        );
        assert_eq!(
            snapshot.permission_readiness.microphone,
            PermissionStatus::NotQueried
        );
    }

    #[test]
    fn privileged_adapters_and_local_storage_are_not_reported_as_ready() {
        let snapshot = RuntimeDiagnostics::snapshot();

        assert_eq!(
            snapshot.adapters.screen_capture,
            ReadinessStatus::NotImplemented
        );
        assert_eq!(
            snapshot.adapters.accessibility,
            ReadinessStatus::NotImplemented
        );
        assert_eq!(snapshot.adapters.input, ReadinessStatus::NotImplemented);
        assert_eq!(
            snapshot.adapters.microphone,
            ReadinessStatus::NotImplemented
        );
        assert_eq!(snapshot.adapters.browser, ReadinessStatus::NotImplemented);
        assert_eq!(snapshot.local_database, ReadinessStatus::NotInitialized);
        assert_eq!(snapshot.core_network, ReadinessStatus::NotInitialized);
    }

    #[test]
    fn runtime_snapshot_contains_only_non_sensitive_platform_metadata() {
        let snapshot = RuntimeDiagnostics::snapshot();

        assert_eq!(snapshot.shell_status, "running");
        assert!(!snapshot.operating_system.is_empty());
        assert!(!snapshot.architecture.is_empty());
        assert_eq!(snapshot.app_version, env!("CARGO_PKG_VERSION"));
    }
    #[test]
    fn permission_broker_vocabulary_covers_explicit_terminal_and_pending_states() {
        let states = [
            PermissionStatus::NotQueried,
            PermissionStatus::Ready,
            PermissionStatus::NeedsPermission,
            PermissionStatus::Denied,
            PermissionStatus::Restricted,
            PermissionStatus::Unsupported,
            PermissionStatus::RuntimeFailure,
        ];
        assert_eq!(states.len(), 7);
        assert_eq!(
            RuntimeDiagnostics::snapshot()
                .permission_readiness
                .screen_capture,
            PermissionStatus::NotQueried
        );
    }
}
