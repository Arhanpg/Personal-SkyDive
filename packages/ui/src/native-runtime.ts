export type NativeProbeStatus = "not_queried" | "not_implemented" | "not_initialized";

export interface NativePermissionReadiness {
  screenCapture: NativeProbeStatus;
  accessibility: NativeProbeStatus;
  microphone: NativeProbeStatus;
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
