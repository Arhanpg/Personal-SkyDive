import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
const schemaDir = path.join(root, "packages", "browser-obscura", "schemas", "v1");

async function readSchema(file) {
  return JSON.parse(await readFile(path.join(schemaDir, file), "utf8"));
}

test("browser request schema is strict and requires an authorization reference", async () => {
  const schema = await readSchema("browser-read-request.schema.json");
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.equal(schema.additionalProperties, false);
  for (const field of ["schemaVersion", "requestId", "sessionId", "grantId", "origin", "operation", "deadlineAt"]) {
    assert.ok(schema.required.includes(field), `missing required field ${field}`);
  }
  for (const forbidden of ["endpoint", "bearerToken", "cookie", "profilePath", "javascript"]) {
    assert.equal(Object.hasOwn(schema.properties, forbidden), false, `request schema must not accept ${forbidden}`);
  }
  assert.deepEqual(schema.properties.operation.enum, ["navigate_and_snapshot", "snapshot_current_page"]);
});

test("browser result schema classifies visible page text as untrusted C2 evidence", async () => {
  const schema = await readSchema("browser-read-result.schema.json");
  assert.equal(schema.additionalProperties, false);
  assert.equal(schema.properties.provider.const, "obscura");
  assert.equal(schema.properties.mode.const, "read_only");
  assert.equal(schema.properties.dataClass.const, "C2");
  assert.equal(schema.properties.contentIsUntrusted.const, true);
  assert.ok(schema.properties.text.maxLength <= 100000);
});

test("Obscura capability remains non-routable until host integration is proven", async () => {
  const manifestPath = path.join(root, "capability-manifests", "obscura-browser-readonly.v1.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assert.equal(manifest.service_id, "personal-skydive.desktop");
  assert.equal(manifest.capability_id, "browser.obscura.readonly");
  assert.equal(manifest.readiness, "PLANNED");
  assert.equal(manifest.health.status, "UNKNOWN");
  assert.deepEqual(manifest.transports, ["INTERNAL"]);
  assert.equal(manifest.endpoints, undefined);
});
