export type NativeProbeStatus = "not_queried" | "not_implemented" | "not_initialized";

export type NativePermissionStatus =
  | "not_queried"
  | "ready"
  | "needs_permission"
  | "denied"
  | "restricted"
  | "unsupported"
  | "runtime_failure";

export interface NativePermissionReadiness {
  screenCapture: NativePermissionStatus;
  accessibility: NativePermissionStatus;
  microphone: NativePermissionStatus;
}

export interface NativeAdapterReadiness {
  screenCapture: NativeProbeStatus;
  accessibility: NativeProbeStatus;
  input: NativeProbeStatus;
  microphone: NativeProbeStatus;
  browser: NativeProbeStatus;
}

export interface NativeRuntimeDiagnostics {
  appVersion: string;
  operatingSystem: string;
  architecture: string;
  shellStatus: "running";
  coreNetwork: "not_initialized";
  permissionReadiness: NativePermissionReadiness;
  adapters: NativeAdapterReadiness;
  localDatabase: "not_initialized";
}

export type NativeRuntimeState =
  | { status: "browser_preview" }
  | { status: "loading" }
  | { status: "available"; diagnostics: NativeRuntimeDiagnostics }
  | { status: "unavailable"; code: "runtime_diagnostics_unavailable" };
