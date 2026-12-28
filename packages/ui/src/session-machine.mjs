export const SESSION_STATES = Object.freeze([
  "Idle",
  "Listening",
  "Planning",
  "Observing",
  "Awaiting Approval",
  "Executing",
  "Verifying",
  "Paused",
  "Stopped",
  "Completed",
  "Failed",
  "Offline",
  "Uncertain",
]);

const TRANSITIONS = Object.freeze({
  "Idle": ["Listening", "Planning", "Observing", "Offline"],
  "Listening": ["Idle", "Planning", "Paused", "Stopped", "Failed", "Offline"],
  "Planning": ["Observing", "Awaiting Approval", "Paused", "Stopped", "Failed", "Offline"],
  "Observing": ["Planning", "Awaiting Approval", "Executing", "Paused", "Stopped", "Failed", "Completed", "Offline"],
  "Awaiting Approval": ["Executing", "Observing", "Paused", "Stopped", "Failed", "Offline"],
  "Executing": ["Verifying", "Paused", "Stopped", "Failed", "Uncertain", "Offline"],
  "Verifying": ["Observing", "Completed", "Failed", "Paused", "Stopped", "Uncertain", "Offline"],
  "Paused": ["Observing", "Stopped", "Offline"],
  "Stopped": ["Idle"],
  "Completed": ["Idle"],
  "Failed": ["Idle"],
  "Offline": ["Idle", "Observing", "Paused", "Stopped", "Failed", "Uncertain"],
  "Uncertain": ["Offline", "Observing", "Failed", "Stopped"],
});

export function canTransition(from, to) {
  return Boolean(TRANSITIONS[from]?.includes(to));
}

export function transitionSession(session, nextState, patch = {}) {
  if (!canTransition(session.state, nextState)) {
    throw new Error(`Invalid session transition: ${session.state} → ${nextState}`);
  }
  return { ...session, ...patch, state: nextState };
}

export function isActiveState(state) {
  return ["Listening", "Planning", "Observing", "Awaiting Approval", "Executing", "Verifying", "Paused", "Offline", "Uncertain"].includes(state);
}

export function isStateChanging(state) {
  return ["Planning", "Awaiting Approval", "Executing", "Verifying", "Uncertain"].includes(state);
}
