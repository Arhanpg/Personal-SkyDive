/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 84 | file 13 of 41
 * File: test/costs.test.js
 * ZIP original bytes: 819
 * ZIP original SHA-256: 934d5595201b1d95fddf819c8691aa40456f0b57db9c62a915f28880220f6b0c
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_84.md
 * Original source body preserved unchanged below.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { hourly, geminiHourly, scenarios, table } = require("../scripts/costs");
test("published spending examples match the calculator", () => {
  const doc = fs.readFileSync(require.resolve("../docs/costs.md"), "utf8");
  assert(doc.includes(table()));
  const regular = hourly(scenarios[1]);
  assert.equal(regular.realtime.toFixed(2), "1.33");
  assert.equal(regular.gateway.toFixed(2), "0.92");
  assert.equal(regular.router.toFixed(2), "0.55");
  assert.equal(regular.deepseek.toFixed(2), "0.02");
  assert.equal(geminiHourly(scenarios[1]).toFixed(2), "1.03");
  assert.equal(geminiHourly(scenarios[1], 120).toFixed(2), "5.09");
  assert.equal(hourly(scenarios[1], 0).realtime.toFixed(2), "2.55");
});
