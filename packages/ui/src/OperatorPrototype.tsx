/// <reference path="./assets.d.ts" />
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";
import {
  Badge, Button, Card, Divider, Field, Icon, Kbd, Notice, SectionHeader,
  SelectField, StatusBadge, TextAreaField, ToggleRow
} from "./components";
import {
  DEFAULT_SESSION, DEMO_OBSERVATION, HISTORY_ITEMS, INITIAL_EVENTS, MOCK_APPROVAL,
  STATE_DESCRIPTIONS, WORKFLOW_ITEMS
} from "./data";
import type { ApprovalPreview, DemoEvent, DemoSession, Mode, SessionState, ViewKey } from "./data";
import { SESSION_STATES, isActiveState, transitionSession } from "./session-machine.mjs";
import type { NativePermissionStatus, NativeProbeStatus, NativeRuntimeState } from "./native-runtime";
import "./tokens.css";
import "./prototype.css";

type Surface = "desktop" | "web";
type Theme = "dark" | "light";

const NAV: Array<{ key: ViewKey; label: string; icon: "home" | "plus" | "activity" | "clock" | "workflow" | "plug" | "shield" | "heart-pulse" | "settings" }> = [
  { key: "home", label: "Home", icon: "home" },
  { key: "new-task", label: "New task", icon: "plus" },
  { key: "live", label: "Live task", icon: "activity" },
  { key: "history", label: "History", icon: "clock" },
  { key: "workflows", label: "Workflows", icon: "workflow" },
  { key: "connections", label: "Connections", icon: "plug" },
  { key: "privacy", label: "Permissions & privacy", icon: "shield" },
  { key: "diagnostics", label: "Diagnostics", icon: "heart-pulse" },
  { key: "onboarding", label: "Device setup", icon: "settings" },
];

const TITLES: Record<ViewKey, { title: string; subtitle: string }> = {
  home: { title: "Your workspace", subtitle: "A calm place to start, supervise and review computer tasks." },
  "new-task": { title: "New task", subtitle: "Describe one bounded task. The operator previews a plan before any action." },
  plan: { title: "Review the plan", subtitle: "Check the goal, selected window, operating mode and protected steps." },
  live: { title: "Live task", subtitle: "Follow observations, decisions and verified outcomes in one timeline." },
  approval: { title: "Approval required", subtitle: "Review the exact action before the demonstration can proceed." },
  history: { title: "Task history", subtitle: "Completed, stopped and uncertain sessions with redacted evidence." },
  workflows: { title: "Workflows", subtitle: "Reusable recipes are not permission grants. Every run is checked again." },
  connections: { title: "Connections", subtitle: "Provider and integration routes, with local and hosted destinations clearly separated." },
  onboarding: { title: "Device setup", subtitle: "Review platform readiness, permission states and a safe starting mode." },
  privacy: { title: "Permissions & privacy", subtitle: "Capture scope, data routing and permissions remain explicit and inspectable." },
  diagnostics: { title: "Diagnostics", subtitle: "Prototype health, state catalogue and reproducible evidence boundaries." },
  components: { title: "Design system", subtitle: "Tokens, interaction patterns and accessible component variants." },
};

const MODES: Mode[] = ["Observe", "Guide", "Assist", "Act", "Private"];
const TARGETS = ["Demo browser window", "Demo notes window", "Selected region (synthetic)"];

function makeEvent(title: string, detail: string, type: DemoEvent["type"] = "neutral"): DemoEvent {
  return {
    id: `EVT-${Date.now().toString(36).toUpperCase()}`,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    title, detail, type, redacted: true,
  };
}

function nextObservation(previous: string): string {
  const suffix = Number(previous.split("-").at(-1) ?? "1") + 1;
  return `OBS-DEMO-${String(suffix).padStart(4, "0")}`;
}

function titleFor(view: ViewKey): string {
  return TITLES[view].title;
}

export function OperatorPrototype({ surface = "desktop", nativeRuntime }: { surface?: Surface; nativeRuntime?: NativeRuntimeState }) {
  const activeNativeRuntime: NativeRuntimeState = nativeRuntime ?? { status: "browser_preview" };
  const [view, setView] = useState<ViewKey>("home");
  const [session, setSession] = useState<DemoSession>(DEFAULT_SESSION);
  const [goal, setGoal] = useState("");
  const [draftGoal, setDraftGoal] = useState("");
  const [voicePreview, setVoicePreview] = useState(false);
  const [mode, setMode] = useState<Mode>("Observe");
  const [target, setTarget] = useState(TARGETS[0]);
  const [approval, setApproval] = useState<ApprovalPreview>(MOCK_APPROVAL);
  const [events, setEvents] = useState<DemoEvent[]>(INITIAL_EVENTS);
  const [theme, setTheme] = useState<Theme>("dark");
  const [highContrast, setHighContrast] = useState(false);
  const [connected, setConnected] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandValue, setCommandValue] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [historyFilter, setHistoryFilter] = useState("All");
  const [historySearch, setHistorySearch] = useState("");
  const [workflowItems, setWorkflowItems] = useState(WORKFLOW_ITEMS);
  const [workflowComposer, setWorkflowComposer] = useState(false);
  const [workflowName, setWorkflowName] = useState("");
  const [preferredProvider, setPreferredProvider] = useState("Local model (not connected)");
  const [excludedApps, setExcludedApps] = useState(["Password manager", "Banking app"]);
  const [retention, setRetention] = useState("7 days");
  const [showDemoData, setShowDemoData] = useState(true);
  const [diagnosticsCopied, setDiagnosticsCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const commandInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.contrast = highContrast ? "high" : "normal";
  }, [theme, highContrast]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && event.shiftKey && event.code === "Space") {
        event.preventDefault();
        setCommandOpen(open => !open);
      } else if (event.key === "Escape" && commandOpen) {
        event.preventDefault();
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen]);

  useEffect(() => {
    if (commandOpen) {
      window.setTimeout(() => commandInputRef.current?.focus(), 0);
    }
  }, [commandOpen]);

  const active = isActiveState(session.state);
  const currentTitle = titleFor(view);
  const appendEvent = useCallback((event: DemoEvent) => {
    setEvents(previous => [event, ...previous].slice(0, 30));
  }, []);

  const transitionTo = useCallback((next: SessionState, title: string, detail: string, type: DemoEvent["type"] = "neutral", patch: Partial<DemoSession> = {}) => {
    setSession(previous => transitionSession(previous, next, { ...patch, updatedAt: "Just now" }));
    appendEvent(makeEvent(title, detail, type));
  }, [appendEvent]);

  const resetSession = useCallback(() => {
    setSession(previous => {
      const reset = previous.state === "Idle" ? previous : transitionSession(previous, "Idle");
      return { ...DEFAULT_SESSION, sessionId: `PSK-DEMO-${String(Number(previous.sessionId.split("-").at(-1) ?? "2048") + 1)}`, observationId: nextObservation(previous.observationId), mode, target, updatedAt: "Just now", state: reset.state };
    });
    setApproval({ ...MOCK_APPROVAL, status: "pending" });
    setEvents(previous => [makeEvent("New session ready", "A fresh synthetic session was created. No native process was started."), ...previous]);
    setGoal("");
    setDraftGoal("");
    setVoicePreview(false);
    setView("new-task");
  }, [mode, target]);

  const startPlan = useCallback((instruction: string) => {
    const clean = instruction.trim();
    if (!clean) {
      setToast("Add a task instruction before previewing a plan.");
      return;
    }
    if (surface === "web" && !connected) {
      setToast("Task not started. The paired desktop is offline; no request was queued.");
      return;
    }
    if (active && !["Listening", "Completed", "Failed", "Stopped"].includes(session.state)) {
      setToast("A task is already active. Use follow-up steering or Stop before starting another.");
      return;
    }
    setGoal(clean);
    setDraftGoal(clean);
    setVoicePreview(false);
    setSession(previous => {
      const base = ["Completed", "Failed", "Stopped"].includes(previous.state)
        ? transitionSession(previous, "Idle")
        : previous;
      return transitionSession({ ...base, goal: clean, mode, target, sessionId: `PSK-DEMO-${Date.now().toString().slice(-4)}` }, "Planning", { updatedAt: "Just now" });
    });
    setApproval({ ...MOCK_APPROVAL, status: "pending" });
    appendEvent(makeEvent("Plan created", "A synthetic plan is ready for operator review. It has not executed any tools.", "success"));
    setCommandOpen(false);
    setView("plan");
  }, [active, appendEvent, connected, mode, session.state, surface, target]);

  const beginVoicePreview = useCallback(() => {
    if (surface === "web" && !connected) {
      setToast("Voice preview unavailable while the paired desktop is offline. No microphone was accessed.");
      return;
    }
    if (!["Idle", "Completed", "Stopped", "Failed"].includes(session.state)) {
      setToast("Finish or stop the current task before starting a voice-entry preview.");
      return;
    }
    setSession(previous => {
      const idle = ["Completed", "Stopped", "Failed"].includes(previous.state)
        ? transitionSession(previous, "Idle")
        : previous;
      return transitionSession({ ...idle, goal: "", mode, target }, "Listening", { updatedAt: "Just now" });
    });
    setDraftGoal("Please summarize the visible demo notes and prepare a draft for review.");
    setVoicePreview(true);
    appendEvent(makeEvent("Voice interaction preview started", "Simulated Listening state only. No microphone permission was requested and no audio was captured.", "neutral"));
    setToast("Listening state is simulated. No microphone was accessed.");
  }, [appendEvent, connected, mode, session.state, surface, target]);

  const switchVoiceToText = useCallback(() => {
    setVoicePreview(false);
    setSession(previous => previous.state === "Listening"
      ? transitionSession(previous, "Idle", { updatedAt: "Just now" })
      : previous);
    setToast("Text entry selected. Your instruction remains editable before plan preview.");
    appendEvent(makeEvent("Switched to text entry", "The simulated voice transcript remains in the editable task field; the listening preview was cancelled.", "neutral"));
  }, [appendEvent]);

  const beginObserving = useCallback(() => {
    const observationId = nextObservation(session.observationId);
    transitionTo("Observing", "Observation started", `Synthetic target: ${target}. Fresh fixture ${observationId} loaded; no screen was captured.`, "success", { observationId });
    setView("live");
  }, [session.observationId, target, transitionTo]);

  const requestApproval = useCallback(() => {
    if (session.state !== "Observing") {
      setToast("A fresh observation is required before a protected action can be reviewed.");
      return;
    }
    setApproval({ ...MOCK_APPROVAL, target: `${target} · Example Test Service`, status: "pending" });
    transitionTo("Awaiting Approval", "Approval requested", "The protected action is blocked. Review its exact target, consequence, data and expiry.", "warning");
    setView("approval");
  }, [session.state, target, transitionTo]);

  const approveAction = useCallback(() => {
    if (approval.status !== "pending" || session.state !== "Awaiting Approval") {
      setToast("This approval is no longer valid. Start from a fresh observation.");
      return;
    }
    setApproval(previous => ({ ...previous, status: "approved" }));
    setSession(previous => {
      const executing = transitionSession(previous, "Executing");
      const verifying = transitionSession(executing, "Verifying");
      return transitionSession(verifying, "Completed", { updatedAt: "Just now" });
    });
    setEvents(previous => [
      makeEvent("Task completed · simulated", "The synthetic postcondition matched. No form was submitted and no external data was sent.", "success"),
      makeEvent("Verification passed · synthetic", "A fresh mock observation matched the expected fixture state.", "success"),
      makeEvent("Execution simulated", "The approved action was not sent to a browser or operating system.", "neutral"),
      makeEvent("Exact-action approval recorded", "The approval applied only to the illustrative action hash and target shown in this preview.", "success"),
      ...previous,
    ].slice(0, 30));
    setToast("Demo approval recorded. No external action was performed.");
    setView("live");
  }, [approval.status, session.state]);

  const denyAction = useCallback(() => {
    if (approval.status !== "pending" || session.state !== "Awaiting Approval") return;
    setApproval(previous => ({ ...previous, status: "denied" }));
    transitionTo("Failed", "Action refused", "The operator denied this exact action. No execution took place.", "danger", { reason: "operator_denied" });
    setView("live");
  }, [approval.status, session.state, transitionTo]);

  const expireApproval = useCallback(() => {
    if (approval.status !== "pending" || session.state !== "Awaiting Approval") return;
    setApproval(previous => ({ ...previous, status: "expired" }));
    transitionTo("Failed", "Approval expired", "The one-time preview expired. A new observation and approval are required.", "warning", { reason: "approval_expired" });
  }, [approval.status, session.state, transitionTo]);

  const pauseOrResume = useCallback(() => {
    if (surface === "web" && !connected) {
      appendEvent(makeEvent("Pause not delivered", "The paired desktop is offline. Nothing was queued for later delivery.", "warning"));
      setToast("Pause not delivered. The desktop is offline; no delayed command was queued.");
      return;
    }
    if (session.state === "Paused") {
      const observationId = nextObservation(session.observationId);
      transitionTo("Observing", "Session resumed", `Resume started with a fresh observation ${observationId}; old coordinates and approvals were not replayed.`, "success", { observationId });
      return;
    }
    if (session.state === "Uncertain") { setToast("This outcome needs reconciliation. Stop remains available; do not resume or retry."); return; }
    if (!isActiveState(session.state)) return;
    transitionTo("Paused", "Session paused", "The demo state is paused. Resume will require a fresh observation.", "warning");
  }, [appendEvent, connected, session.observationId, session.state, surface, transitionTo]);

  const stopSession = useCallback(() => {
    if (surface === "web" && !connected) {
      appendEvent(makeEvent("Stop not delivered", "The paired desktop is offline. No future Stop command was queued.", "danger"));
      setToast("Stop not delivered. The desktop is offline; reconnect and query state before sending another command.");
      return;
    }
    if (!isActiveState(session.state)) return;
    transitionTo("Stopped", "Session stopped", "The prototype marked the session stopped. Native input was never active.", "danger", { reason: "operator_stop" });
    setView("live");
  }, [appendEvent, connected, session.state, surface, transitionTo]);

  const takeoverSession = useCallback(() => {
    if (surface === "web" && !connected) {
      appendEvent(makeEvent("Takeover not delivered", "The paired desktop is offline. No takeover request was queued.", "warning"));
      setToast("Takeover not delivered. The desktop is offline; no delayed command was queued.");
      return;
    }
    if (session.state === "Uncertain") {
      setToast("This outcome needs reconciliation before takeover or retry. Stop remains available.");
      return;
    }
    if (!isActiveState(session.state)) return;
    if (approval.status === "pending") setApproval(previous => ({ ...previous, status: "expired" }));
    transitionTo("Paused", "Operator took over", "A handoff was recorded in the prototype. Native input ownership is not active in Phase 2; the agent will not resume automatically.", "warning", { reason: "operator_takeover" });
    setToast("Demo takeover recorded. The native runtime and input arbiter arrive in later phases.");
    setView("live");
  }, [appendEvent, approval.status, connected, session.state, surface, transitionTo]);

  const addFollowUp = useCallback((instruction: string) => {
    const clean = instruction.trim();
    if (!clean) {
      setToast("Enter a follow-up instruction first.");
      return;
    }
    if (surface === "web" && !connected) {
      appendEvent(makeEvent("Follow-up not delivered", "The paired desktop is offline. The instruction was not queued for later delivery.", "warning"));
      setToast("Follow-up not delivered. The desktop is offline; no delayed instruction was queued.");
      return;
    }
    if (!isActiveState(session.state) || ["Stopped", "Completed", "Failed", "Uncertain", "Offline"].includes(session.state)) {
      setToast("This task cannot accept follow-up input in its current state.");
      return;
    }
    const revisedGoal = session.goal ? `${session.goal}\n\nFollow-up: ${clean}` : clean;
    if (session.state === "Awaiting Approval") {
      setApproval(previous => ({ ...previous, status: "expired" }));
      transitionTo("Observing", "Follow-up changed the plan", "The pending exact-action approval was invalidated. A fresh observation and new approval are required.", "warning", { goal: revisedGoal, observationId: nextObservation(session.observationId) });
    } else {
      setSession(previous => ({ ...previous, goal: revisedGoal, updatedAt: "Just now" }));
      appendEvent(makeEvent("Follow-up added", "A new operator instruction was appended. The plan and target scope must be re-evaluated before another action.", "neutral"));
    }
    setToast("Follow-up added to the current demo session. No action was executed.");
  }, [appendEvent, connected, session.goal, session.observationId, session.state, surface, transitionTo]);

  const simulateOffline = useCallback(() => {
    if (connected) {
      setConnected(false);
      if (isActiveState(session.state) && session.state !== "Paused" && session.state !== "Offline") {
        transitionTo("Offline", "Desktop disconnected", "Remote control is unavailable. Pause/Stop are not queued and no success is implied.", "warning");
      } else {
        appendEvent(makeEvent("Desktop disconnected", "The remote link is now simulated as offline.", "warning"));
      }
      setToast("Demo device disconnected. Remote Pause and Stop will report not delivered.");
    } else {
      setConnected(true);
      if (session.state === "Offline") {
        const observationId = nextObservation(session.observationId);
        transitionTo("Observing", "Desktop reconnected", `Connection restored. State was refreshed with ${observationId}; pending commands were not replayed.`, "success", { observationId });
      } else {
        appendEvent(makeEvent("Desktop reconnected", "The demo link is available again. No old commands were replayed.", "success"));
      }
      setToast("Demo link restored. Current state was refreshed.");
    }
  }, [appendEvent, connected, session.observationId, session.state, transitionTo]);

  const simulateUncertain = useCallback(() => {
    if (surface === "web" && !connected) {
      setToast("Cannot simulate an action while the paired desktop is offline.");
      return;
    }
    setSession(previous => {
      let base = previous;
      if (base.state === "Idle" || ["Completed", "Stopped", "Failed"].includes(base.state)) {
        if (base.state !== "Idle") base = transitionSession(base, "Idle");
        base = transitionSession({ ...base, goal: "Reconcile an example external submission", mode, target }, "Planning");
      }
      if (base.state === "Uncertain") base = transitionSession(base, "Stopped");
      if (base.state === "Stopped") base = transitionSession(base, "Idle");
      if (base.state === "Planning") base = transitionSession(base, "Observing");
      if (base.state === "Paused" || base.state === "Offline") base = transitionSession(base, "Observing", { observationId: nextObservation(base.observationId) });
      if (base.state === "Observing") base = transitionSession(base, "Awaiting Approval");
      if (base.state === "Awaiting Approval") base = transitionSession(base, "Executing");
      return transitionSession(base, "Uncertain", { reason: "response_lost_after_possible_dispatch", updatedAt: "Just now" });
    });
    setApproval(previous => ({ ...previous, status: "approved" }));
    appendEvent(makeEvent("Outcome uncertain", "The remote side effect may have committed, but confirmation was lost. Reconcile before retrying.", "warning"));
    setToast("Uncertain outcome displayed. Do not retry until the external state is reconciled.");
    setView("live");
  }, [appendEvent, connected, mode, surface, target]);

  const toggleExcludedApp = useCallback((app: string) => {
    setExcludedApps(previous => previous.includes(app) ? previous.filter(value => value !== app) : [...previous, app]);
  }, []);

  const saveWorkflow = useCallback(() => {
    const clean = workflowName.trim();
    if (!clean) {
      setToast("Enter a workflow name.");
      return;
    }
    setWorkflowItems(previous => [{ id: `WF-${Date.now().toString().slice(-4)}`, name: clean, description: "New local recipe · review scope and approval before each run.", scope: "Selected app/window", steps: 1, approval: "Re-check every run", updated: "Created just now" }, ...previous]);
    setWorkflowName("");
    setWorkflowComposer(false);
    setToast("Workflow recipe saved in this page's demo state. No permissions were granted.");
  }, [workflowName]);

  const runWorkflow = useCallback((name: string) => {
    startPlan(`Run the “${name}” workflow against the currently selected synthetic target. Show each step for review.`);
  }, [startPlan]);

  const copyDiagnostics = useCallback(async () => {
    const report = JSON.stringify({
      product: "Personal-SkyDive desktop operator",
      prototypeVersion: "0.3.0",
      surface,
      sessionState: session.state,
      mode: session.mode,
      target: session.target,
      observationId: session.observationId,
      connection: surface === "web" ? connected ? "demo-connected" : "demo-offline" : "local-prototype-only",
      nativeRuntime: activeNativeRuntime.status === "available" ? {
        status: "available",
        appVersion: activeNativeRuntime.diagnostics.appVersion,
        operatingSystem: activeNativeRuntime.diagnostics.operatingSystem,
        architecture: activeNativeRuntime.diagnostics.architecture,
        permissionReadiness: activeNativeRuntime.diagnostics.permissionReadiness,
        adapters: activeNativeRuntime.diagnostics.adapters,
        coreNetwork: activeNativeRuntime.diagnostics.coreNetwork,
        localDatabase: activeNativeRuntime.diagnostics.localDatabase,
      } : { status: activeNativeRuntime.status },
      note: "Read-only native metadata only. No process/window titles, paths, credentials, raw media, clipboard or user content.",
    }, null, 2);
    try {
      await navigator.clipboard.writeText(report);
      setDiagnosticsCopied(true);
      setToast("Redacted demo diagnostics copied.");
    } catch {
      setToast("Clipboard access was unavailable. No diagnostics were exported.");
    }
  }, [activeNativeRuntime, connected, session, surface]);

  const navigate = useCallback((next: ViewKey) => {
    setView(next);
    setMoreOpen(false);
  }, []);

  const filteredHistory = useMemo(() => HISTORY_ITEMS.filter(item => {
    const matchesFilter = historyFilter === "All" || item.state === historyFilter;
    const matchesSearch = `${item.title} ${item.id}`.toLowerCase().includes(historySearch.toLowerCase());
    return matchesFilter && matchesSearch;
  }), [historyFilter, historySearch]);

  const pageContent = (() => {
    switch (view) {
      case "home":
        return <HomeScreen
          session={session} events={events} connected={connected} surface={surface}
          onNew={() => navigate("new-task")} onViewLive={() => navigate("live")}
          onReviewApproval={() => navigate("approval")} onRunWorkflow={runWorkflow}
          onNavigate={navigate}
        />;
      case "new-task":
        return <NewTaskScreen
          goal={draftGoal} onGoal={setDraftGoal} mode={mode} onMode={setMode}
          target={target} onTarget={setTarget} onPreview={() => startPlan(draftGoal)}
          isVoicePreview={voicePreview} onVoicePreview={beginVoicePreview} onSwitchToText={switchVoiceToText}
        />;
      case "plan":
        return <PlanScreen
          goal={goal} mode={session.mode} target={session.target} state={session.state}
          onEdit={() => navigate("new-task")} onBegin={beginObserving}
        />;
      case "live":
        return <LiveScreen
          session={session} events={events} onReviewApproval={() => navigate("approval")}
          onRequestApproval={requestApproval} onNew={() => resetSession()}
          onFollowUp={addFollowUp}
        />;
      case "approval":
        return <ApprovalScreen
          approval={approval} state={session.state} onApprove={approveAction}
          onDeny={denyAction} onExpire={expireApproval} onBack={() => navigate("live")}
        />;
      case "history":
        return <HistoryScreen
          search={historySearch} onSearch={setHistorySearch} filter={historyFilter}
          onFilter={setHistoryFilter} items={filteredHistory} onOpen={() => navigate("live")}
        />;
      case "workflows":
        return <WorkflowsScreen
          items={workflowItems} composer={workflowComposer} onComposer={setWorkflowComposer}
          name={workflowName} onName={setWorkflowName} onSave={saveWorkflow} onRun={runWorkflow}
        />;
      case "connections":
        return <ConnectionsScreen
          preferred={preferredProvider} onPreferred={setPreferredProvider} connected={connected}
          onToggleConnection={simulateOffline} surface={surface}
        />;
      case "onboarding":
        return <OnboardingScreen nativeRuntime={activeNativeRuntime} mode={mode} onMode={setMode}
          onReviewPrivacy={() => navigate("privacy")} onStartTask={() => navigate("new-task")} />;
      case "privacy":
        return <PrivacyScreen
          excludedApps={excludedApps} onToggleExcluded={toggleExcludedApp}
          retention={retention} onRetention={setRetention} showDemoData={showDemoData} onShowDemo={setShowDemoData}
          nativeRuntime={activeNativeRuntime}
        />;
      case "diagnostics":
        return <DiagnosticsScreen nativeRuntime={activeNativeRuntime} connected={connected} surface={surface}
          onCopy={copyDiagnostics} copied={diagnosticsCopied} onSimulateOffline={simulateOffline}
          onUncertain={simulateUncertain} onOpenComponents={() => navigate("components")}
        />;
      case "components":
        return <ComponentGallery theme={theme} onTheme={setTheme} highContrast={highContrast} onContrast={setHighContrast} />;
      default:
        return <HomeScreen session={session} events={events} connected={connected} surface={surface}
          onNew={() => navigate("new-task")} onViewLive={() => navigate("live")}
          onReviewApproval={() => navigate("approval")} onRunWorkflow={runWorkflow} onNavigate={navigate} />;
    }
  })();

  return (
    <div className={`app-shell surface-${surface}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="sidebar" aria-label="Operator sidebar">
        <Brand />
        <div className="sidebar__workspace"><span className="workspace-avatar">S</span><span><strong>Personal workspace</strong><small>Local-first operator</small></span><Icon name="chevron-down" size={15} /></div>
        <nav className="side-nav" aria-label="Primary navigation">
          <div className="nav-group-label">WORKSPACE</div>
          {NAV.slice(0, 4).map(item => <NavButton key={item.key} item={item} active={view === item.key} onClick={() => navigate(item.key)} />)}
          <div className="nav-group-label nav-group-label--spaced">CONFIGURE</div>
          {NAV.slice(4).map(item => <NavButton key={item.key} item={item} active={view === item.key} onClick={() => navigate(item.key)} />)}
          {view === "approval" || view === "plan" || view === "components" ? <NavButton item={{ key: view, label: TITLES[view].title, icon: view === "approval" ? "shield" : view === "plan" ? "activity" : "heart-pulse" }} active onClick={() => navigate(view)} /> : null}
        </nav>
        <div className="sidebar__bottom">
          <div className="sidebar-prototype-note"><span className="status-dot status-dot--warning" />Interactive prototype</div>
          <button className="profile-button" type="button" onClick={() => navigate("privacy")}><span className="profile-avatar">OP</span><span><strong>Operator</strong><small>Demo profile · no account</small></span><Icon name="more" size={18} /></button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar__left">
            <div className="mobile-brand"><Brand compact /></div>
            <div className="breadcrumb"><span>Workspace</span><Icon name="chevron-down" size={13} /><strong>{currentTitle}</strong></div>
          </div>
          <div className="topbar__actions">
            {surface === "web" ? <Button size="sm" variant={connected ? "secondary" : "danger"} icon={connected ? "wifi" : "wifi-off"} onClick={simulateOffline}>{connected ? "Demo link online" : "Reconnect demo"}</Button> : <Badge tone="info" icon="monitor">Desktop prototype</Badge>}
            <Button size="sm" variant="quiet" icon={theme === "dark" ? "sun" : "moon"} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
            <Button size="sm" variant={highContrast ? "primary" : "quiet"} icon="eye" aria-label="Toggle high contrast" aria-pressed={highContrast} onClick={() => setHighContrast(value => !value)} />
            <Button size="sm" variant="secondary" icon="command" aria-label="Command" onClick={() => setCommandOpen(true)}><span className="command-button-label">Command</span></Button>
          </div>
        </header>

        <SafetyStrip session={session} onPause={pauseOrResume} onStop={stopSession} onTakeover={takeoverSession} connected={connected} surface={surface} />
        <main id="main-content" className="main-content" tabIndex={-1}>
          <div className="screen-heading">
            <div><div className="eyebrow">PERSONAL-SKYDIVE / {surface === "web" ? "REMOTE OPERATOR" : "DESKTOP OPERATOR"}</div><h1>{TITLES[view].title}</h1><p>{TITLES[view].subtitle}</p></div>
            <div className="screen-heading__actions">
              {view !== "new-task" && view !== "components" ? <Button variant="primary" icon="plus" onClick={() => navigate("new-task")}>New task</Button> : null}
            </div>
          </div>
          {pageContent}
          <footer className="page-footer"><span>Personal-SkyDive UX prototype · Phase 2</span><span>Synthetic data · No OS access · No external actions</span></footer>
        </main>
      </div>

      <div className="mobile-dock" role="navigation" aria-label="Mobile navigation">
        <MobileNavButton icon="home" label="Home" active={view === "home"} onClick={() => navigate("home")} />
        <MobileNavButton icon="activity" label="Live" active={view === "live" || view === "approval" || view === "plan"} onClick={() => navigate(session.state === "Awaiting Approval" ? "approval" : "live")} />
        <MobileNavButton icon="clock" label="History" active={view === "history"} onClick={() => navigate("history")} />
        <MobileNavButton icon="more" label="More" active={moreOpen || ["workflows", "connections", "privacy", "diagnostics", "components"].includes(view)} onClick={() => setMoreOpen(value => !value)} />
      </div>
      {moreOpen ? <nav className="mobile-more-menu" aria-label="More navigation">
        {NAV.slice(4).map(item => <button type="button" key={item.key} onClick={() => navigate(item.key)}><Icon name={item.icon} size={17} />{item.label}</button>)}
      </nav> : null}

      <button className="floating-command" type="button" aria-label="Open command bar" onClick={() => setCommandOpen(true)}><Icon name="sparkles" size={20} /></button>
      {commandOpen ? <CommandDialog
        dialogRef={dialogRef} inputRef={commandInputRef} value={commandValue}
        onValue={setCommandValue} onClose={() => setCommandOpen(false)}
        onSubmit={() => { const value = commandValue; setCommandValue(""); startPlan(value); }}
      /> : null}
      {toast ? <div className="toast" role="status" aria-live="polite"><Icon name="info" size={17} />{toast}</div> : null}
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return <div className={`brand ${compact ? "brand--compact" : ""}`}><span className="brand-mark"><Icon name="sparkles" size={19} /></span><span className="brand-wordmark">Personal<span>SkyDive</span><small>SUPERVISED COMPUTER USE</small></span></div>;
}

function NavButton({ item, active, onClick }: { item: { key: ViewKey; label: string; icon: "home" | "plus" | "activity" | "clock" | "workflow" | "plug" | "shield" | "heart-pulse" | "settings" }; active: boolean; onClick: () => void }) {
  return <button className={`nav-item ${active ? "is-active" : ""}`} type="button" aria-current={active ? "page" : undefined} onClick={onClick}><Icon name={item.icon} size={17} /><span>{item.label}</span>{active ? <span className="nav-item__active" /> : null}</button>;
}

function MobileNavButton({ icon, label, active, onClick }: { icon: "home" | "activity" | "clock" | "more"; label: string; active: boolean; onClick: () => void }) {
  return <button className={`mobile-dock__item ${active ? "is-active" : ""}`} type="button" aria-current={active ? "page" : undefined} onClick={onClick}><Icon name={icon} size={19} /><span>{label}</span></button>;
}

function SafetyStrip({ session, onPause, onStop, onTakeover, connected, surface }: { session: DemoSession; onPause: () => void; onStop: () => void; onTakeover: () => void; connected: boolean; surface: Surface }) {
  const isPaused = session.state === "Paused";
  const stateActive = isActiveState(session.state);
  return <section className="safety-strip" aria-label="Current session safety context">
    <div className="safety-strip__context">
      <span className="safety-strip__label">SESSION CONTEXT</span>
      <span className="safety-strip__item"><span className="safety-icon"><Icon name="shield-check" size={14} /></span><strong>{session.mode}</strong><span className="context-separator">·</span>{session.target}</span>
      <StatusBadge state={session.state} />
      {surface === "web" && !connected ? <span className="safety-strip__offline"><Badge tone="danger" icon="wifi-off">Not connected</Badge></span> : null}
    </div>
    <div className="safety-strip__controls">
      <Button size="sm" variant="secondary" icon={isPaused ? "play" : "pause"} onClick={onPause} disabled={!stateActive}>{isPaused ? "Resume" : "Pause"}</Button>
      <Button size="sm" variant="outline" icon="hand" onClick={onTakeover} disabled={!stateActive}>Take over</Button>
      <Button size="sm" variant="danger" icon="stop" onClick={onStop} disabled={!stateActive}>Stop</Button>
    </div>
  </section>;
}

function CommandDialog({ dialogRef, inputRef, value, onValue, onClose, onSubmit }: {
  dialogRef: RefObject<HTMLDivElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
  value: string; onValue: (value: string) => void; onClose: () => void; onSubmit: () => void;
}) {
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") { event.preventDefault(); onClose(); return; }
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); onSubmit(); return; }
    if (event.key === "Tab" && dialogRef.current) {
      const tabbables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[href],[tabindex]:not([tabindex="-1"])'));
      if (!tabbables.length) return;
      const first = tabbables[0];
      const last = tabbables[tabbables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  };
  return <div className="modal-scrim" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div ref={dialogRef} className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title" onKeyDown={onKeyDown}>
      <div className="command-dialog__top"><div><Badge tone="info" icon="sparkles">QUICK COMMAND</Badge><h2 id="command-title">What should SkyDive do?</h2><p>Describe a task. The prototype will create a plan for review only.</p></div><Button variant="quiet" size="sm" icon="close" aria-label="Close command bar" onClick={onClose} /></div>
      <label className="command-dialog__input-label" htmlFor="global-command">Task instruction</label>
      <input ref={inputRef} id="global-command" className="command-dialog__input" value={value} onChange={event => onValue(event.target.value)} placeholder="e.g. Review this page and prepare a summary…" />
      <div className="command-dialog__footer"><span><Kbd>Enter</Kbd> to continue · <Kbd>⌘</Kbd><Kbd>Enter</Kbd> to preview</span><Button variant="primary" icon="arrow-right" onClick={onSubmit} disabled={!value.trim()}>Preview plan</Button></div>
      <div className="command-dialog__hint"><Icon name="lock" size={14} /> No microphone, screenshot or external tools are connected in this prototype.</div>
    </div>
  </div>;
}

function HomeScreen({ session, events, connected, surface, onNew, onViewLive, onReviewApproval, onRunWorkflow, onNavigate }: {
  session: DemoSession; events: DemoEvent[]; connected: boolean; surface: Surface;
  onNew: () => void; onViewLive: () => void; onReviewApproval: () => void;
  onRunWorkflow: (name: string) => void; onNavigate: (view: ViewKey) => void;
}) {
  return <div className="screen-stack">
    <section className="welcome-panel">
      <div className="welcome-panel__copy"><Badge tone="good" icon="shield-check">Supervised by design</Badge><h2>Make the next task<br /><span>clear before it moves.</span></h2><p>Describe a task, review its plan, and keep the operator in control at every step.</p><div className="welcome-panel__actions"><Button variant="primary" size="lg" icon="plus" onClick={onNew}>Create a task</Button><Button variant="outline" size="lg" icon="activity" onClick={onViewLive}>Open live task</Button></div><div className="shortcut-note"><Icon name="command" size={15} /> Open command bar with <Kbd>Alt</Kbd><Kbd>⇧</Kbd><Kbd>Space</Kbd></div></div>
      <div className="welcome-graphic" aria-hidden="true"><div className="graphic-orbit graphic-orbit--one" /><div className="graphic-orbit graphic-orbit--two" /><div className="graphic-core"><Icon name="sparkles" size={34} /></div><span className="graphic-node graphic-node--a"><Icon name="eye" size={16} /></span><span className="graphic-node graphic-node--b"><Icon name="shield-check" size={16} /></span><span className="graphic-node graphic-node--c"><Icon name="check-circle" size={16} /></span><span className="graphic-caption">Observe · Decide · Verify</span></div>
    </section>

    {session.state === "Awaiting Approval" ? <Card className="approval-banner" padding="md"><div className="approval-banner__copy"><Badge tone="warning" icon="alert">Operator attention</Badge><h3>A protected action is waiting for your decision.</h3><p>Review the exact destination, data and expiry before approving.</p></div><Button variant="primary" icon="arrow-right" onClick={onReviewApproval}>Review approval</Button></Card> : null}

    <div className="metric-grid">
      <MetricCard label="Active session" value={isActiveState(session.state) ? session.state : "None"} caption={isActiveState(session.state) ? session.sessionId : "Ready for a new task"} icon="activity" />
      <MetricCard label="Operating mode" value={session.mode} caption="Permission boundaries stay explicit" icon="shield" />
      <MetricCard label={surface === "web" ? "Paired desktop" : "Runtime"} value={surface === "web" ? connected ? "Demo online" : "Offline" : "Not connected"} caption={surface === "web" ? "No live connection is established" : "Native runtime arrives in Phase 3"} icon={surface === "web" && !connected ? "wifi-off" : "monitor"} />
    </div>

    <div className="content-grid content-grid--home">
      <section className="panel-section">
        <SectionHeader title="Recent activity" description="A redacted preview of the latest session events." action={<Button variant="quiet" size="sm" iconAfter="arrow-right" onClick={() => onNavigate("history")}>View history</Button>} />
        <Card padding="sm"><Timeline events={events.slice(0, 3)} compact /></Card>
      </section>
      <section className="panel-section">
        <SectionHeader title="Pinned workflows" description="Recipes to start a reviewed task." action={<Button variant="quiet" size="sm" iconAfter="arrow-right" onClick={() => onNavigate("workflows")}>All workflows</Button>} />
        <div className="workflow-mini-list">{WORKFLOW_ITEMS.slice(0, 2).map(item => <button className="workflow-mini" type="button" key={item.id} onClick={() => onRunWorkflow(item.name)}><span className="workflow-mini__icon"><Icon name="workflow" size={17} /></span><span className="workflow-mini__copy"><strong>{item.name}</strong><small>{item.steps} steps · {item.scope}</small></span><Icon name="arrow-up-right" size={17} /></button>)}</div>
      </section>
    </div>

    <section className="panel-section"><SectionHeader title="Built around operator control" description="The prototype makes important boundaries visible before the native runtime exists." />
      <div className="principle-grid"><Principle icon="eye" title="Observe first" description="Selected target, freshness and redaction are visible." /><Principle icon="shield-check" title="Authorize explicitly" description="Protected actions require a decision bound to the exact proposal." /><Principle icon="stop" title="Stop is always visible" description="Pause and Stop live in the session context, not a hidden menu." /></div>
    </section>
  </div>;
}

function MetricCard({ label, value, caption, icon }: { label: string; value: string; caption: string; icon: "activity" | "shield" | "monitor" | "wifi-off" }) {
  return <Card className="metric-card" padding="md"><div className="metric-card__top"><span>{label}</span><span className="metric-card__icon"><Icon name={icon} size={17} /></span></div><strong>{value}</strong><small>{caption}</small></Card>;
}

function Principle({ icon, title, description }: { icon: "eye" | "shield-check" | "stop"; title: string; description: string }) {
  return <div className="principle"><span className="principle__icon"><Icon name={icon} size={19} /></span><div><strong>{title}</strong><p>{description}</p></div></div>;
}

function NewTaskScreen({ goal, onGoal, mode, onMode, target, onTarget, onPreview, isVoicePreview, onVoicePreview, onSwitchToText }: { goal: string; onGoal: (value: string) => void; mode: Mode; onMode: (value: Mode) => void; target: string; onTarget: (value: string) => void; onPreview: () => void; isVoicePreview: boolean; onVoicePreview: () => void; onSwitchToText: () => void }) {
  return <div className="content-grid content-grid--task">
    <div className="screen-stack">
      <Card padding="lg" className="task-composer">
        <div className="composer-icon"><Icon name="sparkles" size={22} /></div>
        <div className="eyebrow">TASK INSTRUCTION</div>
        <h2>What do you want to accomplish?</h2>
        <div className="voice-preview-row"><div className="voice-preview-copy"><span className={`voice-indicator ${isVoicePreview ? "is-listening" : ""}`} aria-hidden="true" /><div><strong>{isVoicePreview ? "Listening · simulated" : "Voice entry preview"}</strong><small>{isVoicePreview ? "A sample transcript is shown below. No microphone is active." : "Try the voice interaction design without granting microphone access."}</small></div></div><div className="voice-preview-actions"><Button size="sm" variant={isVoicePreview ? "secondary" : "outline"} icon="mic" onClick={onVoicePreview} disabled={isVoicePreview}>{isVoicePreview ? "Listening preview" : "Preview voice"}</Button>{isVoicePreview ? <Button size="sm" variant="quiet" icon="keyboard" onClick={onSwitchToText}>Use text</Button> : null}</div></div>
        <TextAreaField id="task-goal" label="Describe the task" rows={5} value={goal} onChange={event => onGoal(event.target.value)} placeholder="Example: Review the project notes in the selected window and prepare a concise summary for me to review." hint="Keep the request specific. The plan will show the selected app/window and any protected steps." />
        <div className="example-prompts"><span>Try:</span><button type="button" onClick={() => onGoal("Review this documentation page and list the three most important issues.")}>Review a page</button><button type="button" onClick={() => onGoal("Prepare a draft weekly project update using the visible sample notes. Do not send it.")}>Prepare a draft</button><button type="button" onClick={() => onGoal("Inspect this settings screen and explain the available options without changing anything.")}>Explain a screen</button></div>
        <Divider />
        <div className="task-options">
          <SelectField label="Operating mode" id="task-mode" value={mode} onChange={event => onMode(event.target.value as Mode)}>
            {MODES.map(value => <option key={value} value={value}>{value}</option>)}
          </SelectField>
          <SelectField label="Target scope" id="task-target" value={target} onChange={event => onTarget(event.target.value)}>
            {TARGETS.map(value => <option key={value}>{value}</option>)}
          </SelectField>
        </div>
        <div className="mode-explainer"><Icon name="shield-check" size={17} /><span>{modeDescription(mode)}</span></div>
        <div className="task-submit"><span className="muted-note"><Icon name="lock" size={14} /> Preview only · no tools will run</span><Button variant="primary" size="lg" icon="arrow-right" onClick={onPreview} disabled={!goal.trim()}>Preview plan</Button></div>
      </Card>
      <Notice title="No implicit permissions" tone="info">Choosing a mode or target here does not grant OS permissions or authorize actions. The native permission broker and safety engine are introduced in later phases.</Notice>
    </div>
    <div className="screen-stack">
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="shield" size={18} /></span><div><h3>Before you begin</h3><p>Operator checklist</p></div></div><Checklist items={["Choose one app, window or region.", "Review the operating mode and its limits.", "Inspect the plan before state-changing steps.", "Approve each protected action separately."]} /></Card>
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="eye" size={18} /></span><div><h3>Data and destination</h3><p>Current prototype routing</p></div></div><div className="route-summary"><div><span>Observation source</span><strong>Synthetic fixture</strong></div><div><span>Default data route</span><strong>Local only</strong></div><div><span>Secure fields</span><strong>Excluded / redacted</strong></div><div><span>External tools</span><strong>Not connected</strong></div></div></Card>
    </div>
  </div>;
}

function modeDescription(mode: Mode): string {
  const descriptions: Record<Mode, string> = {
    Observe: "Read-only inspection. No UI changes are allowed.",
    Guide: "Explain and highlight the selected interface. No input is allowed.",
    Assist: "Scoped harmless actions are proposed; protected actions always require approval.",
    Act: "Visible and scoped action mode. Protected action classes still always require confirmation.",
    Private: "Bound-app/window scope only. No background operation and protected actions always require approval.",
  };
  return descriptions[mode];
}

function Checklist({ items }: { items: string[] }) {
  return <ul className="checklist">{items.map(item => <li key={item}><Icon name="check-circle" size={16} /><span>{item}</span></li>)}</ul>;
}

function PlanScreen({ goal, mode, target, state, onEdit, onBegin }: { goal: string; mode: Mode; target: string; state: SessionState; onEdit: () => void; onBegin: () => void }) {
  const steps = [
    { number: "01", title: "Inspect the selected target", detail: "Load a fresh synthetic observation and confirm the window identity.", risk: "Read-only", state: "Ready" },
    { number: "02", title: "Identify relevant controls", detail: "Use redacted accessible labels and mock control references.", risk: "Read-only", state: "Ready" },
    { number: "03", title: "Prepare the requested result", detail: "Create a draft or recommendation for operator review.", risk: "Reversible", state: "Planned" },
    { number: "04", title: "Request approval before protected action", detail: "Show the exact action, destination, data route and expiry. No automatic submission.", risk: "Always confirm", state: "Approval gate" },
    { number: "05", title: "Verify the final state", detail: "Re-observe the synthetic fixture. An unconfirmed side effect remains uncertain.", risk: "Verification", state: "Planned" },
  ];
  return <div className="content-grid content-grid--plan">
    <div className="screen-stack">
      <Card padding="lg">
        <div className="plan-overview__top"><Badge tone="info" icon="sparkles">PLAN PREVIEW · DEMO</Badge><span className="muted-note">{state}</span></div>
        <h2 className="plan-goal">{goal || "Review the selected screen and prepare a summary."}</h2>
        <p className="muted-note">This plan is a UX fixture. It is not sent to an agent or native adapter.</p>
        <div className="plan-meta"><div><span>Mode</span><strong>{mode}</strong></div><div><span>Target scope</span><strong>{target}</strong></div><div><span>Data route</span><strong>Local only</strong></div></div>
        <Divider />
        <div className="eyebrow">PROPOSED STEPS</div>
        <div className="plan-step-list">{steps.map(step => <div className="plan-step" key={step.number}><span className="plan-step__number">{step.number}</span><div className="plan-step__copy"><strong>{step.title}</strong><p>{step.detail}</p><div className="plan-step__meta"><Badge tone={step.risk === "Always confirm" ? "warning" : "neutral"}>{step.risk}</Badge><span>{step.state}</span></div></div></div>)}</div>
        <div className="plan-actions"><Button variant="outline" onClick={onEdit}>Edit task</Button><Button variant="primary" icon="eye" onClick={onBegin}>Begin observation</Button></div>
      </Card>
      <Notice title="The plan cannot authorize itself" tone="warning">The model and plan preview are untrusted proposals. Every state-changing action must be re-evaluated by the local safety engine immediately before dispatch.</Notice>
    </div>
    <div className="screen-stack">
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="shield-check" size={18} /></span><div><h3>Safety summary</h3><p>Applied to this task</p></div></div><Checklist items={["Target scope is explicit.", "Freshness is checked before action.", "Protected actions require exact approval.", "Stop and Pause remain visible.", "Verification is required for completion."]} /></Card>
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="info" size={18} /></span><div><h3>Scope reminder</h3><p>No silent expansion</p></div></div><p className="body-copy">The task can only reference <strong>{target}</strong>. If that target disappears or changes identity, the future desktop runtime must stop rather than widen to the full screen.</p></Card>
    </div>
  </div>;
}

function LiveScreen({ session, events, onReviewApproval, onRequestApproval, onNew, onFollowUp }: { session: DemoSession; events: DemoEvent[]; onReviewApproval: () => void; onRequestApproval: () => void; onNew: () => void; onFollowUp: (instruction: string) => void }) {
  const [followUp, setFollowUp] = useState("");
  const statusText = STATE_DESCRIPTIONS[session.state];
  return <div className="live-layout">
    <div className="live-left screen-stack">
      <Card padding="md" className="live-observation">
        <div className="card-heading"><span className="card-heading__icon"><Icon name="monitor" size={18} /></span><div><h3>Observation preview</h3><p>{session.target} · {session.observationId}</p></div><Badge tone="info">Synthetic</Badge></div>
        <div className="fake-window">
          <div className="fake-window__bar"><span className="fake-window__dots"><i /><i /><i /></span><span>example.test / register</span><Badge tone="warning">Fixture only</Badge></div>
          <div className="fake-window__body">
            <div className="fake-browser-card"><div className="fake-browser-mark"><Icon name="globe" size={21} /></div><span>EXAMPLE TEST SERVICE</span><h3>Create your account</h3><p>Complete the sample form to continue.</p><div className="fake-form-row"><span>Full name</span><strong>••••••••••••</strong><Badge tone="neutral">Redacted</Badge></div><div className="fake-form-row"><span>Email address</span><strong>••••••••••••</strong><Badge tone="neutral">Redacted</Badge></div><div className="fake-submit"><span>Submit registration</span><Badge tone="warning">Approval required</Badge></div></div>
          </div>
          <div className="fake-window__footer"><Icon name="lock" size={13} /> No screen capture performed · illustration only</div>
        </div>
        <div className="observation-meta"><div><span>Freshness</span><strong>Demo token · fresh</strong></div><div><span>Source</span><strong>Synthetic fixture</strong></div><div><span>Redaction</span><strong>Secure values excluded</strong></div></div>
      </Card>
      <Card padding="md">
        <div className="card-heading"><span className="card-heading__icon"><Icon name="eye" size={18} /></span><div><h3>Grounded controls</h3><p>Labels only · no click targets</p></div></div>
        <div className="control-list">{DEMO_OBSERVATION.controls.map((control, index) => <div className="control-row" key={control.name}><span className="control-row__index">{String(index + 1).padStart(2, "0")}</span><span className="control-row__copy"><strong>{control.name}</strong><small>{control.role}</small></span><Badge tone={control.state.includes("approval") ? "warning" : "neutral"}>{control.state}</Badge></div>)}</div>
      </Card>
    </div>
    <div className="live-right screen-stack">
      <Card padding="md">
        <div className="card-heading"><span className="card-heading__icon"><Icon name="activity" size={18} /></span><div><h3>Current task</h3><p>{session.sessionId}</p></div></div>
        <h4 className="live-goal">{session.goal || "No task instruction yet"}</h4>
        <div className="live-state-summary"><StatusBadge state={session.state} /><p>{statusText}</p></div>
        {session.state === "Awaiting Approval" ? <Notice title="Waiting for operator approval" tone="warning">The protected action is blocked. Review the exact destination and payload.</Notice> : null}
        {session.state === "Uncertain" ? <Notice title="Do not retry yet" tone="warning">Reconcile the external state before repeating an operation. This prototype does not contact any external service.</Notice> : null}
        {session.state === "Stopped" ? <Notice title="Session stopped" tone="danger">The demonstration will not resume automatically.</Notice> : null}
        {session.state === "Completed" ? <Notice title="Simulated completion" tone="success">A synthetic postcondition matched. No real action was taken.</Notice> : null}
        <div className="live-actions">
          {session.state === "Observing" ? <Button variant="primary" fullWidth icon="shield-check" onClick={onRequestApproval}>Request protected-action approval</Button> : null}
          {session.state === "Awaiting Approval" ? <Button variant="primary" fullWidth icon="arrow-right" onClick={onReviewApproval}>Review approval</Button> : null}
          {["Completed", "Failed", "Stopped"].includes(session.state) ? <Button variant="primary" fullWidth icon="plus" onClick={onNew}>Start a new task</Button> : null}
        </div>
        {isActiveState(session.state) && !["Offline", "Uncertain", "Stopped", "Completed", "Failed"].includes(session.state) ? <div className="follow-up-box">
          <TextAreaField id="live-follow-up" label="Steer this task" rows={2} value={followUp} onChange={event => setFollowUp(event.target.value)} placeholder="Add a clarification or change of direction…" hint="Follow-ups cannot widen the target scope. A changed plan invalidates pending approval." />
          <div className="follow-up-box__actions"><span className="muted-note">Instruction only · no action dispatch</span><Button size="sm" variant="secondary" icon="arrow-up-right" onClick={() => { onFollowUp(followUp); setFollowUp(""); }} disabled={!followUp.trim()}>Add follow-up</Button></div>
        </div> : null}
        {session.reason === "operator_takeover" ? <Notice title="Operator has taken control" tone="warning">The agent is paused. A later native input arbiter must release ownership and wait for an explicit resume decision.</Notice> : null}
      </Card>
      <Card padding="md">
        <div className="card-heading"><span className="card-heading__icon"><Icon name="clock" size={18} /></span><div><h3>Activity timeline</h3><p>Append-only demonstration events</p></div></div>
        <Timeline events={events.slice(0, 8)} />
      </Card>
    </div>
  </div>;
}

function Timeline({ events, compact = false }: { events: DemoEvent[]; compact?: boolean }) {
  if (!events.length) return <p className="muted-note">No events yet.</p>;
  return <ol className={`timeline ${compact ? "timeline--compact" : ""}`}>{events.map(event => <li className="timeline-item" key={event.id}><span className={`timeline-marker timeline-marker--${event.type}`} /><div className="timeline-item__body"><div className="timeline-item__top"><strong>{event.title}</strong><time>{event.time}</time></div><p>{event.detail}</p>{event.redacted ? <span className="timeline-redacted"><Icon name="lock" size={11} /> Redacted fixture</span> : null}</div></li>)}</ol>;
}

function ApprovalScreen({ approval, state, onApprove, onDeny, onExpire, onBack }: { approval: ApprovalPreview; state: SessionState; onApprove: () => void; onDeny: () => void; onExpire: () => void; onBack: () => void }) {
  const pending = approval.status === "pending" && state === "Awaiting Approval";
  return <div className="content-grid content-grid--approval">
    <div className="screen-stack">
      <Card className="approval-card" padding="lg">
        <div className="approval-card__header"><span className="approval-icon"><Icon name="shield-check" size={24} /></span><div><Badge tone={approval.status === "pending" ? "warning" : approval.status === "approved" ? "good" : "danger"}>{approval.status.toUpperCase()}</Badge><h2>{approval.status === "pending" ? "Review this exact action" : `Approval ${approval.status}`}</h2><p>Approval is one-time, short-lived and bound to the action shown below.</p></div></div>
        <div className="approval-detail"><span>PROPOSED ACTION</span><strong>{approval.action}</strong><p>{approval.control}</p></div>
        <div className="approval-grid">
          <div><span>Target application / window</span><strong>{approval.target}</strong></div>
          <div><span>Origin / destination</span><strong className="mono">{approval.origin}</strong></div>
          <div><span>Consequence</span><strong>{approval.consequence}</strong></div>
          <div><span>Data route</span><strong><Badge tone="info" icon="lock">{approval.route}</Badge></strong></div>
          <div><span>Action hash</span><strong className="mono">{approval.actionHash}</strong></div>
          <div><span>Expiry</span><strong>{approval.expiresAt}</strong></div>
        </div>
        <div className="approval-payload"><div className="eyebrow">DATA INCLUDED IN THIS PROPOSAL</div><ul>{approval.data.map(item => <li key={item}><Icon name="file" size={15} />{item}</li>)}</ul></div>
        {pending ? <Notice title="This confirmation applies only to the preview above" tone="warning">Changing the target, origin, action, data, destination or scope invalidates this approval. The prototype will not send the sample form.</Notice> : <Notice title={approval.status === "approved" ? "Recorded in demo state only" : "This approval cannot be used"} tone={approval.status === "approved" ? "success" : "danger"}>{approval.status === "expired" ? "The preview expired. Create a new observation and approval." : approval.status === "denied" ? "The action was refused. A new user decision would be required for any future proposal." : "This preview is no longer pending."}</Notice>}
        <div className="approval-actions">
          <Button variant="outline" onClick={onBack}>Back to live task</Button>
          {pending ? <><Button variant="danger" icon="x" onClick={onDeny}>Deny action</Button><Button variant="primary" icon="check" onClick={onApprove}>Approve this exact action</Button></> : <Button variant="primary" icon="plus" onClick={onBack}>Close review</Button>}
        </div>
        {pending ? <button className="expire-link" type="button" onClick={onExpire}>Simulate approval expiry for testing</button> : null}
      </Card>
      <Notice title="No implied consent" tone="info">Approval for one action never authorizes a different recipient, destination, amount, file, account or operation. An approval cannot be replayed against changed arguments.</Notice>
    </div>
    <div className="screen-stack">
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="shield" size={18} /></span><div><h3>Approval checklist</h3><p>Review before choosing</p></div></div><Checklist items={["Action and control match the intended task.", "Target window and origin are correct.", "Consequence is acceptable.", "Every field sent is listed and redacted.", "Data route and expiry are understood."]} /></Card>
      <Card padding="md"><div className="card-heading"><span className="card-heading__icon"><Icon name="alert" size={18} /></span><div><h3>Always-confirm categories</h3><p>Protected by the future policy engine</p></div></div><div className="category-list"><span>Send / publish / message</span><span>Payment / purchase / transfer</span><span>Delete / overwrite / submit</span><span>Account security / credentials</span><span>Permission grants / privileged commands</span></div></Card>
    </div>
  </div>;
}

function HistoryScreen({ search, onSearch, filter, onFilter, items, onOpen }: { search: string; onSearch: (value: string) => void; filter: string; onFilter: (value: string) => void; items: typeof HISTORY_ITEMS; onOpen: () => void }) {
  return <div className="screen-stack">
    <Card padding="md"><div className="history-toolbar"><div className="history-search"><Icon name="search" size={17} /><input aria-label="Search task history" value={search} onChange={event => onSearch(event.target.value)} placeholder="Search tasks or IDs" /></div><div className="filter-row" role="group" aria-label="Filter history">{["All", "Completed", "Stopped", "Failed", "Uncertain"].map(value => <button type="button" key={value} className={filter === value ? "filter-chip is-active" : "filter-chip"} aria-pressed={filter === value} onClick={() => onFilter(value)}>{value}</button>)}</div></div>
      <div className="history-list">{items.map(item => <button type="button" key={item.id} className="history-row" onClick={onOpen}><span className="history-row__icon"><Icon name="file" size={18} /></span><span className="history-row__copy"><strong>{item.title}</strong><small>{item.id} · {item.date}</small></span><span className="history-row__mode">{item.mode}</span><StatusBadge state={item.state} /><span className="history-row__duration">{item.duration}</span><Icon name="arrow-up-right" size={16} /></button>)}</div>
      {!items.length ? <div className="empty-state"><Icon name="search" size={23} /><strong>No matching sessions</strong><p>Try a different search or filter.</p></div> : null}
    </Card>
    <Notice title="History is synthetic and redacted" tone="info">No screenshots, credentials, transcripts or real computer activity are stored by this prototype.</Notice>
  </div>;
}

function WorkflowsScreen({ items, composer, onComposer, name, onName, onSave, onRun }: { items: typeof WORKFLOW_ITEMS; composer: boolean; onComposer: (value: boolean) => void; name: string; onName: (value: string) => void; onSave: () => void; onRun: (name: string) => void }) {
  return <div className="screen-stack">
    <div className="workflows-intro"><div><Badge tone="info" icon="workflow">LOCAL RECIPES</Badge><h2>Repeat the process, not the permission.</h2><p>Saved workflows describe steps and scope. Every run is rechecked against current grants and approvals.</p></div><Button variant="primary" icon="plus" onClick={() => onComposer(!composer)}>New workflow</Button></div>
    {composer ? <Card padding="md" className="workflow-composer"><SectionHeader title="Create a workflow recipe" description="A name and starting description are saved locally in demo state." /><div className="inline-form"><Field id="workflow-name" label="Workflow name" value={name} onChange={event => onName(event.target.value)} placeholder="e.g. Prepare a meeting brief" /><Button variant="primary" onClick={onSave} disabled={!name.trim()}>Save recipe</Button><Button variant="quiet" onClick={() => onComposer(false)}>Cancel</Button></div></Card> : null}
    <div className="workflow-grid">{items.map(item => <Card padding="md" key={item.id} className="workflow-card"><div className="workflow-card__top"><span className="workflow-card__icon"><Icon name="workflow" size={20} /></span><Badge tone="neutral">{item.id}</Badge></div><h3>{item.name}</h3><p>{item.description}</p><div className="workflow-card__meta"><div><span>Scope</span><strong>{item.scope}</strong></div><div><span>Steps</span><strong>{item.steps}</strong></div><div><span>Approval</span><strong>{item.approval}</strong></div></div><div className="workflow-card__bottom"><small>{item.updated}</small><Button size="sm" variant="secondary" icon="play" onClick={() => onRun(item.name)}>Review run</Button></div></Card>)}</div>
    <Notice title="A workflow is not a grant" tone="warning">Each run checks the current target, mode, capability grant, action scope and required approval. If the UI changes or a postcondition cannot be verified, the workflow must pause.</Notice>
  </div>;
}

function ConnectionsScreen({ preferred, onPreferred, connected, onToggleConnection, surface }: { preferred: string; onPreferred: (value: string) => void; connected: boolean; onToggleConnection: () => void; surface: Surface }) {
  const providers = [
    { name: "Local model endpoint", detail: "Ollama / LM Studio compatible", route: "Local", note: "No local runtime is connected in this prototype.", status: "Not connected" },
    { name: "OpenAI-compatible provider", detail: "Hosted text / vision model", route: "Cloud", note: "A real provider would require a secret reference in the OS credential store.", status: "Not connected" },
    { name: "Secondary hosted provider", detail: "Optional failover profile", route: "Cloud", note: "Fallback must never change a Local-only task into a cloud route.", status: "Not connected" },
  ];
  return <div className="screen-stack">
    <Notice title="Connection settings are mock-only" tone="info">No API key field is provided and no credential is collected. Real provider connections are introduced with the desktop runtime and credential broker.</Notice>
    <section className="panel-section"><SectionHeader title="Model providers" description="Choose a preferred route for future tasks. This does not connect or send data." /><div className="provider-grid">{providers.map(provider => <Card padding="md" className="provider-card" key={provider.name}><div className="provider-card__top"><span className="provider-icon"><Icon name={provider.route === "Local" ? "monitor" : "globe"} size={20} /></span><Badge tone="neutral">{provider.route}</Badge></div><h3>{provider.name}</h3><p className="provider-card__detail">{provider.detail}</p><div className="provider-card__status"><span className="status-dot status-dot--muted" />{provider.status}</div><p>{provider.note}</p><Button variant={preferred === provider.name ? "primary" : "outline"} size="sm" fullWidth onClick={() => onPreferred(provider.name)}>{preferred === provider.name ? "Preferred demo route" : "Set preferred route"}</Button></Card>)}</div></section>
    <section className="panel-section"><SectionHeader title="Integration boundaries" description="These adapters are not implemented until their planned phases." /><div className="integration-list"><IntegrationRow icon="globe" title="Browser profile" phase="Phase 8" detail="Dedicated isolated Chromium profile · not connected" /><IntegrationRow icon="terminal" title="Local MCP gateway" phase="Phase 11" detail="Local stdio/loopback boundary · not running" /><IntegrationRow icon="wifi" title="Paired desktop channel" phase="Phase 13" detail={surface === "web" ? connected ? "Demo state says online · no transport exists" : "Demo state says offline · commands are not delivered" : "No pairing or network listener exists"} /><IntegrationRow icon="shield" title="Credential vault" phase="Phase 3" detail="OS-protected secret references · not available in prototype" /></div></section>
    <Card padding="md"><ToggleRow title="Show a simulated connection state" description="Enables the UI demonstration of online/offline labels only." checked={connected} onChange={() => onToggleConnection()} tag="No network activity is created." /></Card>
  </div>;
}

function IntegrationRow({ icon, title, phase, detail }: { icon: "globe" | "terminal" | "wifi" | "shield"; title: string; phase: string; detail: string }) {
  return <div className="integration-row"><span className="integration-row__icon"><Icon name={icon} size={19} /></span><span className="integration-row__copy"><strong>{title}</strong><small>{detail}</small></span><Badge tone="neutral">{phase}</Badge></div>;
}

function OnboardingScreen({ nativeRuntime, mode, onMode, onReviewPrivacy, onStartTask }: {
  nativeRuntime: NativeRuntimeState;
  mode: Mode;
  onMode: (value: Mode) => void;
  onReviewPrivacy: () => void;
  onStartTask: () => void;
}) {
  const native = nativeRuntime.status === "available" ? nativeRuntime.diagnostics : null;
  const permission = (value?: NativePermissionStatus) => value ? nativePermissionLabel(value) : "Not queried";
  const platformStatus = nativeRuntime.status === "browser_preview"
    ? "Browser preview · native platform not queried"
    : nativeRuntime.status === "loading"
      ? "Checking native runtime…"
      : nativeRuntime.status === "unavailable"
        ? "Native diagnostics unavailable"
        : native?.operatingSystem === "windows"
          ? `Windows desktop detected · ${native.architecture} · version not queried`
          : `Native host detected · ${native?.operatingSystem ?? "unknown"} · not validated in this milestone`;
  const shellStatus = native ? "Native shell running" : nativeRuntime.status === "browser_preview" ? "Preview only" : "Unavailable";
  const localStore = native ? nativeProbeLabel(native.localDatabase) : "Not initialized";
  const networkStatus = native ? nativeProbeLabel(native.coreNetwork) : "Not initialized";
  const modes: Mode[] = ["Observe", "Guide", "Assist", "Act", "Private"];

  return <div className="screen-stack">
    <Card padding="lg">
      <Badge tone={native ? "good" : "warning"} icon="shield-check">First-run readiness checklist</Badge>
      <h2 className="section-title">Welcome to Personal-SkyDive</h2>
      <p className="muted-note">Review what this build can verify before starting a task. Setup never silently enables a permission or an action capability.</p>
      <div className="diagnostic-list">
        <div className="diagnostic-row"><span className="diagnostic-row__copy"><strong>Desktop runtime</strong><small>{platformStatus}</small></span><Badge tone={native ? "good" : "neutral"}>{shellStatus}</Badge></div>
        <div className="diagnostic-row"><span className="diagnostic-row__copy"><strong>Local database</strong><small>Local settings are not persisted by this Phase 3 onboarding slice.</small></span><Badge tone="neutral">{localStore}</Badge></div>
        <div className="diagnostic-row"><span className="diagnostic-row__copy"><strong>Native core network</strong><small>No provider or cloud connection is started by this setup flow.</small></span><Badge tone="neutral">{networkStatus}</Badge></div>
      </div>
    </Card>
    <Card padding="md">
      <SectionHeader title="Operating-system permissions" description="These are explicit broker outcomes. Phase 3 has not queried or requested any permission." />
      <div className="permission-list">
        <PermissionRow title="Screen capture" detail="No screen pixels or window content are collected during setup." status={permission(native?.permissionReadiness.screenCapture)} />
        <PermissionRow title="Accessibility / UI Automation" detail="No window tree, element metadata or accessibility stream is queried." status={permission(native?.permissionReadiness.accessibility)} />
        <PermissionRow title="Microphone" detail="No audio device is opened and no audio is recorded." status={permission(native?.permissionReadiness.microphone)} />
      </div>
      <Notice title="No permission request has been made" tone="info">A “not queried” result is not a grant. The permission broker will request access only in a later, explicit flow after the user reviews its purpose and scope.</Notice>
    </Card>
    <Card padding="md">
      <SectionHeader title="Choose a safe starting mode" description="This selection applies to the next task in this window. It is not persisted until local settings storage is implemented." />
      <div className="task-options">
        {modes.map(value => <button key={value} type="button" className={`task-option ${mode === value ? "is-selected" : ""}`} aria-pressed={mode === value} onClick={() => onMode(value)}>
          <span><strong>{value}</strong><small>{value === "Observe" ? "Read-only planning and observation." : value === "Guide" ? "You perform actions with step-by-step guidance." : value === "Assist" ? "Suggested actions remain under your approval." : value === "Act" ? "Higher-risk mode; authorization is still required." : "Prefer the local data route when it is available."}</small></span>
          {mode === value ? <Badge tone="good">Selected</Badge> : null}
        </button>)}
      </div>
      <div className="approval-actions">
        <Button variant="outline" icon="shield" onClick={onReviewPrivacy}>Review privacy controls</Button>
        <Button variant="primary" icon="arrow-right" onClick={onStartTask}>Continue to first task</Button>
      </div>
    </Card>
    <Notice title="Safe-by-default setup" tone="warning">This is a readiness checklist, not an authorization grant. No permission dialogs, capture, UI Automation, microphone, input injection, provider requests or cloud calls are started.</Notice>
  </div>;
}

function PrivacyScreen({ excludedApps, onToggleExcluded, retention, onRetention, showDemoData, onShowDemo, nativeRuntime }: { excludedApps: string[]; onToggleExcluded: (app: string) => void; retention: string; onRetention: (value: string) => void; showDemoData: boolean; onShowDemo: (value: boolean) => void; nativeRuntime: NativeRuntimeState }) {
  const native = nativeRuntime.status === "available" ? nativeRuntime.diagnostics : null;
  const permissionState = (value?: NativePermissionStatus) => value ? nativePermissionLabel(value) : nativeRuntime.status === "unavailable" ? "Bridge unavailable" : "Not queried";
  const permissionDetail = native ? "Read-only native status; this phase did not request or query the OS permission." : nativeRuntime.status === "browser_preview" ? "Browser preview · no native permission API is available." : nativeRuntime.status === "loading" ? "Connecting to the read-only native diagnostics command…" : "Native diagnostics unavailable; no permission is assumed granted.";
  return <div className="content-grid content-grid--privacy">
    <div className="screen-stack">
      <Card padding="md"><SectionHeader title="Permission readiness" description="Phase 3 reports only what the Rust diagnostics command actually knows." />
        <div className="permission-list"><PermissionRow title="Screen recording / capture" detail={permissionDetail} status={permissionState(native?.permissionReadiness.screenCapture)} /><PermissionRow title="Accessibility / UI Automation" detail={permissionDetail} status={permissionState(native?.permissionReadiness.accessibility)} /><PermissionRow title="Microphone" detail="Not queried or requested by the Phase 3 shell." status={permissionState(native?.permissionReadiness.microphone)} /><PermissionRow title="Browser profile" detail="Browser adapter is not implemented in Phase 3." status={native ? nativeProbeLabel(native.adapters.browser) : "Not connected"} /></div>
      </Card>
      <Card padding="md"><SectionHeader title="Excluded applications" description="These demo exclusions illustrate private-scope controls; they are not enforced by an OS adapter." />
        <div className="exclude-list">{["Password manager", "Banking app", "Private messaging", "Health records"].map(app => <ToggleRow key={app} title={app} description="Exclude from screen observation and model context." checked={excludedApps.includes(app)} onChange={() => onToggleExcluded(app)} />)}</div>
      </Card>
    </div>
    <div className="screen-stack">
      <Card padding="md"><SectionHeader title="Data routing" description="Raw media and credentials stay local by default in the target design." /><div className="route-list"><div><span className="route-bullet route-bullet--local" /><div><strong>Local-only</strong><p>Screen frames, transcript, observation and history remain on the device.</p></div><Badge tone="good">Default</Badge></div><div><span className="route-bullet route-bullet--cloud" /><div><strong>Hosted provider</strong><p>Only data explicitly approved for the selected provider should leave the device.</p></div><Badge tone="warning">Explicit route</Badge></div><div><span className="route-bullet route-bullet--cloud" /><div><strong>Cloud control plane</strong><p>Redacted metadata and commands are scoped and re-authorized locally.</p></div><Badge tone="neutral">Later phase</Badge></div></div></Card>
      <Card padding="md"><SectionHeader title="Retention and local data" description="Prototype preferences stay in page state and disappear on reload." /><SelectField id="retention" label="Preferred retention window" value={retention} onChange={event => onRetention(event.target.value)}><option>7 days</option><option>30 days</option><option>90 days</option><option>Keep until deleted</option></SelectField><div className="privacy-toggles"><ToggleRow title="Show synthetic redacted observations" description="Display placeholder observation cards in this prototype." checked={showDemoData} onChange={onShowDemo} /><ToggleRow title="Background mode" description="Unavailable until native emergency Stop and takeover are proven." checked={false} onChange={() => undefined} disabled tag="Disabled by design" /></div></Card>
    </div>
    <Notice title="Secure fields are excluded" tone="success">Password fields, credential values and sensitive contents are marked secure before extraction in the target architecture. This prototype only displays redacted fixture values.</Notice>
  </div>;
}

function nativePermissionLabel(status: NativePermissionStatus): string {
  switch (status) {
    case "not_queried": return "Not queried";
    case "ready": return "Ready";
    case "needs_permission": return "Permission needed";
    case "denied": return "Denied";
    case "restricted": return "Restricted by policy";
    case "unsupported": return "Unsupported";
    case "runtime_failure": return "Probe failed";
  }
}

function nativeProbeLabel(status: NativeProbeStatus): string {
  switch (status) {
    case "not_queried": return "Not queried";
    case "not_implemented": return "Not implemented";
    case "not_initialized": return "Not initialized";
  }
}

function PermissionRow({ title, detail, status }: { title: string; detail: string; status: string }) {
  return <div className="permission-row"><span className="permission-row__icon"><Icon name="lock" size={17} /></span><span className="permission-row__copy"><strong>{title}</strong><small>{detail}</small></span><Badge tone="neutral">{status}</Badge></div>;
}

function DiagnosticsScreen({ nativeRuntime, connected, surface, onCopy, copied, onSimulateOffline, onUncertain, onOpenComponents }: { nativeRuntime: NativeRuntimeState; connected: boolean; surface: Surface; onCopy: () => void; copied: boolean; onSimulateOffline: () => void; onUncertain: () => void; onOpenComponents: () => void }) {
  const native = nativeRuntime.status === "available" ? nativeRuntime.diagnostics : null;
  const shellLabel = native ? `Running · ${native.appVersion}` : nativeRuntime.status === "loading" ? "Connecting…" : nativeRuntime.status === "unavailable" ? "Diagnostics unavailable" : "Browser preview · no native shell";
  const checks = [
    ["UI prototype", "Available", "success"],
    ["Native desktop shell", shellLabel, native ? "success" : "neutral"],
    ["Operating system", native ? `${native.operatingSystem} · ${native.architecture}` : "Not available in browser preview", "neutral"],
    ["Screen permission", native ? nativePermissionLabel(native.permissionReadiness.screenCapture) : "Not queried", "neutral"],
    ["Accessibility permission", native ? nativePermissionLabel(native.permissionReadiness.accessibility) : "Not queried", "neutral"],
    ["Screen capture adapter", native ? nativeProbeLabel(native.adapters.screenCapture) : "Not implemented · Phase 4", "warning"],
    ["Input ownership / emergency Stop", "Not implemented · Phase 6", "warning"],
    ["Native core network", native ? nativeProbeLabel(native.coreNetwork) : "Not initialized", "neutral"],
    ["Local database", native ? nativeProbeLabel(native.localDatabase) : "Not initialized", "neutral"],
    ["Provider transport", "Not connected", "neutral"],
    ["Cloud pairing / realtime", "Not implemented · Phase 13", "neutral"],
  ] as const;
  return <div className="screen-stack">
    <div className="diagnostics-banner"><div><Badge tone={native ? "good" : "warning"} icon="info">{native ? "Native shell attached" : "Phase 3 diagnostics"}</Badge><h2>{native ? "Rust desktop shell is running." : "Native shell status is not available in this browser preview."}</h2><p>{native ? `Read-only snapshot · ${native.operatingSystem} · ${native.architecture}. Permission probes remain not queried and adapters are not initialized.` : "The Tauri-only command is not invoked in a browser. No OS permissions are requested or inferred."}</p></div><Button variant="outline" icon="copy" onClick={onCopy}>{copied ? "Copied" : "Copy redacted report"}</Button></div>
    <div className="content-grid content-grid--diagnostics">
      <Card padding="md"><SectionHeader title="System checks" description="Truthful status from the Phase 2 prototype." /><div className="diagnostic-list">{checks.map(([label, status, tone]) => <div className="diagnostic-row" key={label}><span className="diagnostic-row__copy"><strong>{label}</strong><small>{status}</small></span><Badge tone={tone === "success" ? "good" : tone === "warning" ? "warning" : "neutral"}>{tone === "success" ? "Available" : tone === "warning" ? "Blocked" : "Not checked"}</Badge></div>)}</div></Card>
      <Card padding="md"><SectionHeader title="Prototype controls" description="Exercise difficult UI states without connecting a real device." /><div className="diagnostic-controls"><div><span><strong>Remote link</strong><small>{surface === "web" ? connected ? "Demo connected" : "Demo offline" : "Local prototype only"}</small></span><Button variant="outline" size="sm" onClick={onSimulateOffline}>{connected ? "Simulate offline" : "Reconnect demo"}</Button></div><div><span><strong>Uncertain outcome</strong><small>Show reconciliation before retry.</small></span><Button variant="outline" size="sm" onClick={onUncertain}>Simulate uncertain</Button></div><div><span><strong>Design system</strong><small>Inspect tokens and components.</small></span><Button variant="outline" size="sm" icon="arrow-right" onClick={onOpenComponents}>Open UI kit</Button></div></div></Card>
    </div>
    <Card padding="md"><SectionHeader title="Session state catalogue" description="All states required by the roadmap are represented in the interaction prototype." /><div className="state-catalogue">{SESSION_STATES.map(state => <div className="state-catalogue__item" key={state}><StatusBadge state={state as SessionState} /><p>{STATE_DESCRIPTIONS[state as SessionState]}</p></div>)}</div></Card>
    <Notice title="Evidence boundary" tone="warning">These are mock UI checks only. Phase 2 does not certify Windows capture, UI Automation, keyboard/mouse Stop latency, browser isolation or provider connectivity. Those require their native implementation phases.</Notice>
  </div>;
}

function ComponentGallery({ theme, onTheme, highContrast, onContrast }: { theme: Theme; onTheme: (value: Theme) => void; highContrast: boolean; onContrast: (value: boolean) => void }) {
  return <div className="screen-stack">
    <div className="gallery-toolbar"><div><Badge tone="info">UI KIT · v0.2</Badge><p>Design tokens and primitives shared by desktop and web/PWA surfaces.</p></div><div><Button size="sm" variant="outline" icon={theme === "dark" ? "sun" : "moon"} onClick={() => onTheme(theme === "dark" ? "light" : "dark")}>{theme} theme</Button><Button size="sm" variant={highContrast ? "primary" : "outline"} onClick={() => onContrast(!highContrast)}>{highContrast ? "High contrast on" : "High contrast off"}</Button></div></div>
    <div className="content-grid content-grid--gallery">
      <Card padding="md"><SectionHeader title="Typography" description="Inter/system stack · flexible sizes · browser zoom respected." /><div className="type-samples"><span className="type-display">Display / page title</span><span className="type-heading">Heading / section title</span><span className="type-body">Body text for instructions, guidance and consequences.</span><span className="type-caption">Caption / metadata / timestamps</span><code className="mono">PSK-DEMO-2048 · OBS-DEMO-0001</code></div></Card>
      <Card padding="md"><SectionHeader title="Semantic states" description="State text and shape accompany semantic color." /><div className="badge-samples">{(["Idle", "Listening", "Planning", "Observing", "Awaiting Approval", "Executing", "Verifying", "Paused", "Stopped", "Completed", "Failed", "Offline", "Uncertain"] as SessionState[]).map(state => <StatusBadge key={state} state={state} />)}</div></Card>
      <Card padding="md"><SectionHeader title="Action hierarchy" description="One prominent action per surface; dangerous actions remain distinct." /><div className="button-samples"><Button variant="primary">Primary action</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="quiet">Quiet action</Button><Button variant="danger" icon="stop">Stop</Button><Button variant="success" icon="check">Verified</Button><Button disabled>Disabled</Button></div></Card>
      <Card padding="md"><SectionHeader title="Surfaces and elevation" description="Subtle borders and controlled elevation preserve hierarchy." /><div className="surface-samples"><span>Surface 0</span><span>Surface 1</span><span>Surface 2</span><span>Raised surface</span></div></Card>
      <Card padding="md"><SectionHeader title="Focus and keyboard" description="Every interactive element receives a visible focus ring." /><p className="body-copy">Use <Kbd>Tab</Kbd> to move through controls, <Kbd>Enter</Kbd> to activate and <Kbd>Esc</Kbd> to close the command bar.</p><Button variant="outline" icon="keyboard">Focusable example</Button></Card>
      <Card padding="md"><SectionHeader title="Input primitives" description="Labels, hints and semantic switches are explicit." /><Field id="gallery-field" label="Example field" placeholder="Visible label" hint="Assistive hint text." /><div className="gallery-switch"><ToggleRow title="Example setting" description="Switch has a name and checked state." checked={highContrast} onChange={onContrast} /></div></Card>
    </div>
    <Notice title="Motion and zoom" tone="info">All layout dimensions use scalable units. Reduced-motion preferences are respected through the shared token stylesheet. Browser zoom remains available without a fixed canvas.</Notice>
  </div>;
}
