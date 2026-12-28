#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validate } from "../packages/contracts/test/schema-validator.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaDir = path.join(root, "packages/contracts/schemas/v1");
const fixtureDir = path.join(root, "packages/contracts/fixtures/v1");
const schemas = [
  "session-request", "session-event", "observation", "action-proposal",
  "policy-decision", "approval-request", "action-result", "capability-grant",
  "workflow-definition", "device-command", "error-envelope"
];

for (const name of schemas) {
  const schema = JSON.parse(await readFile(path.join(schemaDir, name + ".schema.json"), "utf8"));
  const fixture = JSON.parse(await readFile(path.join(fixtureDir, name + ".json"), "utf8"));
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema", name);
  assert.equal(schema.additionalProperties, false, name);
  assert.deepEqual(validate(fixture, schema), [], name + " fixture invalid");
}
const openapiPath = path.join(root, "packages/contracts/openapi/control-plane.v1.yaml");
const openapi = await readFile(openapiPath, "utf8");
assert.match(openapi, /^openapi: 3\.1\.1/m);
for (const match of openapi.matchAll(/^\s*\$ref:\s*([^\s#]+)\s*$/gm)) {
  await access(path.resolve(path.dirname(openapiPath), match[1]));
}
console.log(`Contract validation passed: ${schemas.length} schemas, fixtures and OpenAPI references.`);
