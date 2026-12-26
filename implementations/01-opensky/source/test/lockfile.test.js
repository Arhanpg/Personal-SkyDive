/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 84 | file 29 of 41
 * File: test/lockfile.test.js
 * ZIP original bytes: 1955
 * ZIP original SHA-256: f243a2f4c7c171f0a76b0e3a85ad3afda56b526c3815b19618056207b11219f8
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_84.md
 * Original source body preserved unchanged below.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { checkLockfile, checkProject } = require("../scripts/check-lockfile");

const resolved = "https://registry.npmjs.org/@example/tool/-/tool-1.2.3.tgz";
const integrity = "sha512-" + Buffer.alloc(64).toString("base64");

function fixture(changes = {}) {
  return {
    lockfileVersion: 3,
    packages: {
      "": {},
      "node_modules/parent/node_modules/@example/tool": {
        version: "1.2.3",
        resolved,
        integrity,
        ...changes,
      },
    },
  };
}

test("the project and nested scoped registry packages pass before install", () => {
  checkProject();
  checkLockfile({}, fixture());
});

test("a dependency must match its own registry tarball and digest format", () => {
  for (const change of [
    { resolved: "file:../tool" },
    { resolved: resolved.replace(".org/", ".org.example/") },
    { resolved: resolved.replace("@example/", "@other/") },
    { resolved: resolved + "?extra" },
    { version: "1.2.4" },
    { link: true },
    { integrity: undefined },
    { integrity: "sha512-short" },
    { integrity: integrity.replace("sha512", "sha1") },
  ])
    assert.throws(() => checkLockfile({}, fixture(change)), /registry tarball/);
});

test("project and transitive install hooks require explicit review", () => {
  for (const hook of ["preinstall", "postinstall", "prepare"])
    assert.throws(
      () => checkLockfile({ scripts: { [hook]: "echo test" } }, fixture()),
      /project install hook/,
    );
  assert.throws(
    () => checkLockfile({}, fixture({ hasInstallScript: true })),
    /dependency install hook/,
  );
});

test("a missing package map or older lockfile cannot skip the checks", () => {
  assert.throws(
    () => checkLockfile({}, { lockfileVersion: 3 }),
    /root package/,
  );
  assert.throws(
    () => checkLockfile({}, { ...fixture(), lockfileVersion: 2 }),
    /v3 lockfile/,
  );
});
