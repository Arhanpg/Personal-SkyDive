import test from "node:test";
import assert from "node:assert/strict";
import { SESSION_STATES, canTransition, isActiveState, isStateChanging, transitionSession } from "../src/session-machine.mjs";

test("the catalogue exposes all thirteen specified session states", () => {
  assert.equal(SESSION_STATES.length, 13);
  assert.deepEqual(SESSION_STATES, [
    "Idle", "Listening", "Planning", "Observing", "Awaiting Approval",
    "Executing", "Verifying", "Paused", "Stopped", "Completed", "Failed", "Offline", "Uncertain"
  ]);
});

test("the normal supervised flow is valid", () => {
  let session = { state: "Idle", sessionId: "demo-1", mode: "Assist" };
  for (const next of ["Planning", "Observing", "Awaiting Approval", "Executing", "Verifying", "Completed"]) {
    session = transitionSession(session, next);
    assert.equal(session.state, next);
  }
});

test("denial and stop remain explicit terminal outcomes", () => {
  const denied = transitionSession({ state: "Awaiting Approval" }, "Failed", { reason: "operator_denied" });
  assert.equal(denied.state, "Failed");
  assert.equal(denied.reason, "operator_denied");
  const stopped = transitionSession({ state: "Executing" }, "Stopped");
  assert.equal(stopped.state, "Stopped");
});

test("invalid transitions fail closed", () => {
  assert.equal(canTransition("Idle", "Executing"), false);
  assert.throws(() => transitionSession({ state: "Idle" }, "Executing"), /Invalid session transition/);
  assert.equal(canTransition("Stopped", "Executing"), false);
});

test("paused resumes through a fresh observation state, never directly to execution", () => {
  assert.equal(canTransition("Paused", "Observing"), true);
  assert.equal(canTransition("Paused", "Executing"), false);
});

test("activity and state-changing classifications are explicit", () => {
  assert.equal(isActiveState("Paused"), true);
  assert.equal(isActiveState("Completed"), false);
  assert.equal(isStateChanging("Awaiting Approval"), true);
  assert.equal(isStateChanging("Observing"), false);
});

test("voice preview can be cancelled back to idle before text entry", () => {
  const listening = transitionSession({ state: "Idle" }, "Listening");
  const idle = transitionSession(listening, "Idle");
  assert.equal(idle.state, "Idle");
  assert.equal(canTransition("Listening", "Executing"), false);
});
