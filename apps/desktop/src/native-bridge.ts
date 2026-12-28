import { invoke, isTauri } from "@tauri-apps/api/core";
import type { NativePermissionStatus, NativeRuntimeDiagnostics, NativeRuntimeState } from "@personal-skydive/ui";

function isReadinessStatus(value: unknown): value is "not_queried" | "not_implemented" | "not_initialized" {
  return value === "not_queried" || value === "not_implemented" || value === "not_initialized";
}

function isPermissionStatus(value: unknown): value is NativePermissionStatus {
  return value === "not_queried" || value === "ready" || value === "needs_permission" ||
    value === "denied" || value === "restricted" || value === "unsupported" ||
    value === "runtime_failure";
}

function isDiagnostics(value: unknown): value is NativeRuntimeDiagnostics {
  if (!value || typeof value !== "object") return false;
  const result = value as Record<string, unknown>;
  const permissions = result.permissionReadiness as Record<string, unknown> | undefined;
  const adapters = result.adapters as Record<string, unknown> | undefined;

  return (
    typeof result.appVersion === "string" &&
    typeof result.operatingSystem === "string" &&
    typeof result.architecture === "string" &&
    result.shellStatus === "running" &&
    isReadinessStatus(result.coreNetwork) &&
    isReadinessStatus(result.localDatabase) &&
    !!permissions &&
    isPermissionStatus(permissions.screenCapture) &&
    isPermissionStatus(permissions.accessibility) &&
    isPermissionStatus(permissions.microphone) &&
    !!adapters &&
    isReadinessStatus(adapters.screenCapture) &&
    isReadinessStatus(adapters.accessibility) &&
    isReadinessStatus(adapters.input) &&
    isReadinessStatus(adapters.microphone) &&
    isReadinessStatus(adapters.browser)
  );
}

export async function readNativeRuntime(): Promise<NativeRuntimeState> {
  if (!isTauri()) return { status: "browser_preview" };

  try {
    const payload: unknown = await invoke("get_runtime_diagnostics");
    if (!isDiagnostics(payload)) {
      return { status: "unavailable", code: "runtime_diagnostics_unavailable" };
    }
    return { status: "available", diagnostics: payload };
  } catch {
    // Never forward raw IPC errors to the UI or diagnostic export.
    return { status: "unavailable", code: "runtime_diagnostics_unavailable" };
  }
}
