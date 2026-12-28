export type SessionMachineState =
  | "Idle" | "Listening" | "Planning" | "Observing" | "Awaiting Approval"
  | "Executing" | "Verifying" | "Paused" | "Stopped" | "Completed"
  | "Failed" | "Offline" | "Uncertain";

export const SESSION_STATES: readonly SessionMachineState[];
export function canTransition(from: SessionMachineState, to: SessionMachineState): boolean;
export function transitionSession<T extends { state: SessionMachineState }>(
  session: T,
  nextState: SessionMachineState,
  patch?: Partial<T>
): T;
export function isActiveState(state: SessionMachineState): boolean;
export function isStateChanging(state: SessionMachineState): boolean;
