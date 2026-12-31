export type Mode = "Observe" | "Guide" | "Assist" | "Act" | "Private";
export type SessionState =
  | "Idle" | "Listening" | "Planning" | "Observing" | "Awaiting Approval"
  | "Executing" | "Verifying" | "Paused" | "Stopped" | "Completed"
  | "Failed" | "Offline" | "Uncertain";

export type ViewKey =
  | "home" | "new-task" | "plan" | "live" | "approval" | "history"
  | "workflows" | "connections" | "privacy" | "diagnostics" | "components" | "onboarding";

export interface DemoEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  type: "neutral" | "success" | "warning" | "danger";
  redacted?: boolean;
}

export interface DemoSession {
  state: SessionState;
  goal: string;
  mode: Mode;
  target: string;
  sessionId: string;
  observationId: string;
  updatedAt: string;
  reason?: string;
}

export interface ApprovalPreview {
  status: "pending" | "approved" | "denied" | "expired";
  action: string;
  control: string;
  target: string;
  origin: string;
  consequence: string;
  data: string[];
  route: "Local only" | "Hosted provider" | "Cloud control plane";
  actionHash: string;
  expiresAt: string;
}

export const DEFAULT_SESSION: DemoSession = {
  state: "Idle",
  goal: "",
  mode: "Observe",
  target: "Demo browser window",
  sessionId: "PSK-DEMO-2048",
  observationId: "OBS-DEMO-0001",
  updatedAt: "Just now",
};

export const INITIAL_EVENTS: DemoEvent[] = [
  { id: "EVT-014", time: "10:42:18", title: "Session opened", detail: "Synthetic session metadata loaded. No operating-system access.", type: "neutral", redacted: true },
  { id: "EVT-013", time: "10:42:17", title: "Target scope selected", detail: "Demo browser window · process identity is synthetic.", type: "neutral", redacted: true },
  { id: "EVT-012", time: "10:42:16", title: "Observation fixture ready", detail: "OBS-DEMO-0001 · screenshot bytes and secure-field values are omitted.", type: "success", redacted: true },
];

export const HISTORY_ITEMS = [
  { id: "PSK-2037", title: "Prepare a project status draft", date: "Today · 10:18", state: "Completed" as SessionState, duration: "4m 12s", mode: "Assist" },
  { id: "PSK-2031", title: "Review a documentation page", date: "Today · 09:42", state: "Stopped" as SessionState, duration: "1m 08s", mode: "Guide" },
  { id: "PSK-2024", title: "Organize sample research notes", date: "Yesterday · 17:06", state: "Failed" as SessionState, duration: "2m 31s", mode: "Observe" },
  { id: "PSK-2016", title: "Inspect a settings screen", date: "Yesterday · 15:23", state: "Uncertain" as SessionState, duration: "0m 52s", mode: "Assist" },
];

export const WORKFLOW_ITEMS = [
  { id: "WF-001", name: "Research brief", description: "Collect sources and prepare a reviewable outline.", scope: "Approved domains only", steps: 5, approval: "Confirm external sharing", updated: "Updated today" },
  { id: "WF-002", name: "Weekly project update", description: "Gather local notes and prepare a draft update.", scope: "Selected project window", steps: 4, approval: "Draft only · no send", updated: "Updated yesterday" },
  { id: "WF-003", name: "Documentation review", description: "Inspect a page and summarize visible issues.", scope: "Current browser tab", steps: 6, approval: "Read-only", updated: "Updated 2 days ago" },
];

export const STATE_DESCRIPTIONS: Record<SessionState, string> = {
  Idle: "No task is active. The operator is ready for a new instruction.",
  Listening: "Voice capture is active in this prototype; no microphone is accessed.",
  Planning: "A bounded plan is being prepared for operator review.",
  Observing: "The selected synthetic target is being inspected read-only.",
  "Awaiting Approval": "A protected action is blocked until the operator decides.",
  Executing: "A previously approved demonstration action is running.",
  Verifying: "A new synthetic observation is checking the proposed postcondition.",
  Paused: "Work is paused. Resume requires a fresh observation.",
  Stopped: "The demonstration session has stopped. No further action will run.",
  Completed: "The goal has a simulated verified result; no real external action occurred.",
  Failed: "The task did not complete. The reason remains visible in the event history.",
  Offline: "The paired desktop is disconnected. Remote commands are not delivered or queued.",
  Uncertain: "A side effect cannot be confirmed. Reconciliation is required before retrying.",
};

export const MOCK_APPROVAL: ApprovalPreview = {
  status: "pending",
  action: "Submit the prepared registration form",
  control: "Primary action · “Submit registration”",
  target: "Demo browser window · Example Test Service",
  origin: "https://example.test/register",
  consequence: "Send the visible sample name and email fields to the example destination. The prototype never submits them.",
  data: ["Sample name: [REDACTED]", "Email address: [REDACTED]", "Form intent: registration request"],
  route: "Local only",
  actionHash: "sha256: 8F1C…4A92 (illustrative)",
  expiresAt: "Expires in 01:58",
};

export const DEMO_OBSERVATION = {
  id: "OBS-DEMO-0001",
  capturedAt: "10:42:16",
  target: "Demo browser window",
  source: "Synthetic fixture",
  freshness: "Fresh · demo token",
  redaction: "Secure-field values removed before rendering",
  controls: [
    { role: "heading", name: "Create your account", state: "Visible" },
    { role: "text field", name: "Full name", state: "Value redacted" },
    { role: "text field", name: "Email address", state: "Value redacted" },
    { role: "button", name: "Submit registration", state: "Requires approval" },
  ],
};
