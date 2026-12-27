/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tests/modelRef.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: vitest, ../src/core/modelRef
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { describe, expect, it } from "vitest";
import { DEMO_MODEL, formatModelRef, isDemoModel } from "../src/core/modelRef";

describe("the Demo model", () => {
  it("is demo/scripted", () => {
    expect(DEMO_MODEL).toEqual({ provider: "demo", model: "scripted" });
    expect(isDemoModel(DEMO_MODEL)).toBe(true);
    expect(isDemoModel({ provider: "ollama", model: "llama3" })).toBe(false);
  });
});

describe("formatModelRef", () => {
  it("joins the provider and a model id that itself contains a slash", () => {
    expect(formatModelRef({ provider: "openrouter", model: "anthropic/claude-haiku-5.5" })).toBe(
      "openrouter/anthropic/claude-haiku-5.5",
    );
  });
});
