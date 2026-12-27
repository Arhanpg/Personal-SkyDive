/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/costs.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, node:fs, ../scripts/costs, ../scripts/reference-data
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { hourly, geminiHourly, scenarios, table } = require("../scripts/costs");
test("published spending examples match the calculator", () => {
  const doc = fs.readFileSync(
    require("../scripts/reference-data")("docs/costs.md"),
    "utf8",
  );
  assert(doc.includes(table()));
  const regular = hourly(scenarios[1]);
  assert.equal(regular.realtime.toFixed(2), "1.33");
  assert.equal(regular.gateway.toFixed(2), "0.92");
  assert.equal(regular.router.toFixed(2), "0.55");
  assert.equal(regular.deepseek.toFixed(2), "0.02");
  assert.equal(geminiHourly(scenarios[1]).toFixed(2), "0.63");
  assert.equal(geminiHourly(scenarios[1], 120).toFixed(2), "3.08");
  assert.equal(hourly(scenarios[1], 0).realtime.toFixed(2), "2.55");
});
