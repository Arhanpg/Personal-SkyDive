/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: scripts/verify-update.js
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: callables: read
 * Imports/dependencies detected: node:fs, node:path, node:crypto, node:assert/strict, js-yaml, ../app/updates, ../package.json
 * Execution context: Developer/build/test/release helper; run only via the matching README/package script.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Check the exact manifest consumed by Jiwa before uploading a build.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const assert = require("node:assert/strict");
const { load } = require("js-yaml");
const { verifyManifest } = require("../app/updates");
const { version } = require("../package.json");
const [, , platform, arch] = process.argv;
assert.ok(["win32", "darwin"].includes(platform));
const mac = platform === "darwin";
const file =
  "Jiwa-" +
  version +
  (mac ? "-mac-" + arch + ".zip" : "-win-" + arch + "-Setup.exe");
const manifest = mac ? "latest-mac.yml" : "latest.yml";
const read = (name) => fs.readFileSync(path.join("dist", name));
const info = load(read(manifest).toString("utf8"));
verifyManifest(info, { version, file });
assert.equal(info.path, file);
for (const entry of info.files) {
  const bytes = read(entry.url);
  assert.equal(bytes.length, entry.size);
  assert.equal(
    createHash("sha512").update(bytes).digest("base64"),
    entry.sha512,
  );
  console.log("Verified", entry.url);
}
