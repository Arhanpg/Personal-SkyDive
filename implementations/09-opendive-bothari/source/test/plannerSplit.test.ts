/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/plannerSplit.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../src/core/plannerSplit
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { chooseExecutionLane, isLocalDeciderBackend } from "../src/core/plannerSplit";

test("planner split: deterministic local commands always win", () => {
  const route = chooseExecutionLane({
    hasLocalCommand: true,
    needsVision: true,
    ambiguous: true,
    risky: true,
    deciderAvailable: true,
  });
  assert.equal(route.lane, "local");
  assert.match(route.reason, /deterministic/);
});

test("planner split: small non-visual decisions stay with an available decider", () => {
  const route = chooseExecutionLane({
    hasLocalCommand: false,
    needsVision: false,
    ambiguous: true,
    risky: false,
    deciderAvailable: true,
  });
  assert.equal(route.lane, "decider");
  assert.match(route.reason, /small decision/);

  // Missing decider or risky context escalates to the planner.
  assert.equal(
    chooseExecutionLane({
      hasLocalCommand: false,
      needsVision: false,
      ambiguous: true,
      risky: false,
      deciderAvailable: false,
    }).lane,
    "planner",
  );
  assert.equal(
    chooseExecutionLane({
      hasLocalCommand: false,
      needsVision: false,
      ambiguous: true,
      risky: true,
      deciderAvailable: true,
    }).lane,
    "planner",
  );
});

test("planner split: vision and unmatched requests use the planner", () => {
  const vision = chooseExecutionLane({
    hasLocalCommand: false,
    needsVision: true,
    ambiguous: true,
    risky: false,
    deciderAvailable: true,
  });
  assert.equal(vision.lane, "planner");
  assert.match(vision.reason, /vision/);

  const fallback = chooseExecutionLane({
    hasLocalCommand: false,
    needsVision: false,
    ambiguous: false,
    risky: false,
    deciderAvailable: true,
  });
  assert.equal(fallback.lane, "planner");
  assert.match(fallback.reason, /no deterministic shortcut/);
});

test("planner split: only an explicit local decider backend is local", () => {
  assert.equal(isLocalDeciderBackend("local"), true);
  assert.equal(isLocalDeciderBackend(" LOCAL "), true);
  assert.equal(isLocalDeciderBackend("structured"), false);
  assert.equal(isLocalDeciderBackend("ovh"), false);
  assert.equal(isLocalDeciderBackend(""), false);
});
