/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/verify-sources.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: fixture, check
 * Imports/dependencies detected: node:test, node:assert/strict, node:fs, node:os, node:path, @electron/asar, ../scripts/verify-sources
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { tmpdir } = require("node:os");
const { dirname, join } = require("node:path");
const asar = require("@electron/asar");
const { verifySources } = require("../scripts/verify-sources");

async function fixture(t, extra) {
  const dir = fs.mkdtempSync(join(tmpdir(), "opendive-package-"));
  const project = join(dir, "source");
  const archive = join(dir, "app.asar");
  t.after(() => {
    asar.uncache(archive);
    fs.rmSync(dir, { recursive: true, force: true });
  });
  fs.mkdirSync(join(project, "app", "controls"), { recursive: true });
  fs.mkdirSync(join(project, "assets"));
  fs.writeFileSync(join(project, "app", "controls", "review.js"), "original");
  fs.writeFileSync(join(project, "app", "helper.py"), "original");
  fs.writeFileSync(join(project, "assets", "icon.png"), Buffer.from([0, 255]));
  if (extra) fs.writeFileSync(join(project, extra), "fixture");
  await asar.createPackageWithOptions(project, archive, { unpack: "**/*.py" });
  return { project, archive, verify: () => verifySources(archive, project) };
}

test("packaging detects missing, added and same-size changed files", async (t) => {
  const { project, verify } = await fixture(t);
  assert(verify().includes("/app/controls/review.js"));
  const file = join(project, "app", "controls", "review.js");
  fs.writeFileSync(file, "modified");
  assert.throws(verify, /differs from source/);
  fs.writeFileSync(file, "original");
  const missing = join(project, "app", "second.js");
  fs.writeFileSync(missing, "new");
  assert.throws(verify, /Missing application file/);
  fs.unlinkSync(missing);
  fs.unlinkSync(join(project, "assets", "icon.png"));
  assert.throws(verify, /Unexpected packaged source/);
});

test("packaging checks the bytes of the unpacked helper", async (t) => {
  const { archive, verify } = await fixture(t);
  const helper = join(archive + ".unpacked", "app", "helper.py");
  assert(fs.existsSync(helper));
  fs.writeFileSync(helper, "modified");
  assert.throws(verify, /differs from source/);
});

test("packaging rejects private files even when present in the source", async (t) => {
  for (const file of ["app/credentials.json", "assets/signing.PFX"]) {
    const { verify } = await fixture(t, file);
    assert.throws(verify, /Private file in package/);
  }
});

test("packaging verifies external resources against the build inputs", async (t) => {
  const { archive, project } = await fixture(t);
  const output = join(dirname(archive), "opendive.lua");
  const source = join(project, "opendive.lua");
  const check = () => verifySources(archive, project, ["opendive.lua"]);
  fs.writeFileSync(source, "original");
  fs.copyFileSync(source, output);
  check();
  fs.writeFileSync(output, "modified");
  assert.throws(check, /External resource differs/);
});
