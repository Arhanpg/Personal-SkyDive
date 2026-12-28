import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validate } from "./schema-validator.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const schemaDir = path.join(root, "packages/contracts/schemas/v1");
const fixtureDir = path.join(root, "packages/contracts/fixtures/v1");
const invalidDir = path.join(root, "packages/contracts/fixtures/invalid");
const names = [
  "session-request", "session-event", "observation", "action-proposal",
  "policy-decision", "approval-request", "action-result", "capability-grant",
  "workflow-definition", "device-command", "error-envelope"
];

async function json(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

test("all v1 schema files are strict JSON Schema Draft 2020-12 objects", async () => {
  for (const name of names) {
    const schema = await json(path.join(schemaDir, name + ".schema.json"));
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema", name);
    assert.match(schema.$id, /^https:\/\/schemas\.personal-skydive\.local\/v1\//, name);
    assert.equal(schema.type, "object", name);
    assert.equal(schema.additionalProperties, false, name);
    assert.ok(schema.required.includes("schemaVersion"), name);
    assert.equal(schema.properties.schemaVersion.const, "1.0.0", name);
  }
});

test("every positive fixture validates against its authoritative schema", async () => {
  for (const name of names) {
    const schema = await json(path.join(schemaDir, name + ".schema.json"));
    const fixture = await json(path.join(fixtureDir, name + ".json"));
    assert.deepEqual(validate(fixture, schema), [], name);
  }
});

test("negative fixtures fail closed for missing, unknown and invalid enum values", async () => {
  const cases = [
    ["session-request-missing-goal.json", "session-request.schema.json"],
    ["action-proposal-extra-approval.json", "action-proposal.schema.json"],
    ["device-command-invalid-type.json", "device-command.schema.json"]
  ];
  for (const [fixtureName, schemaName] of cases) {
    const fixture = await json(path.join(invalidDir, fixtureName));
    const schema = await json(path.join(schemaDir, schemaName));
    assert.ok(validate(fixture.data, schema).length > 0, fixtureName);
  }
});

test("TypeScript, Rust and Java mirrors declare every v1 contract", async () => {
  const files = [
    path.join(root, "packages/contracts/src/v1/contracts.ts"),
    path.join(root, "crates/contracts/src/lib.rs"),
    path.join(root, "services/control-plane/src/main/java/io/personal/skydive/controlplane/contracts/Contracts.java")
  ];
  const sources = await Promise.all(files.map(file => readFile(file, "utf8")));
  const types = [
    "SessionRequest", "SessionEvent", "Observation", "ActionProposal",
    "PolicyDecision", "ApprovalRequest", "ActionResult", "CapabilityGrant",
    "WorkflowDefinition", "DeviceCommand", "ErrorEnvelope"
  ];
  for (const type of types) {
    for (let index = 0; index < sources.length; index++) {
      assert.ok(sources[index].includes(type), `${files[index]} missing ${type}`);
    }
  }
});

test("wire status and error vocabularies are stable across mirrors", async () => {
  const actionSchema = await json(path.join(schemaDir, "action-result.schema.json"));
  const status = actionSchema.properties.status.enum;
  const ts = await readFile(path.join(root, "packages/contracts/src/v1/contracts.ts"), "utf8");
  const rust = await readFile(path.join(root, "crates/contracts/src/lib.rs"), "utf8");
  const java = await readFile(path.join(root, "services/control-plane/src/main/java/io/personal/skydive/controlplane/contracts/Contracts.java"), "utf8");
  for (const value of status) {
    assert.ok(ts.includes(`"${value}"`), `TypeScript missing status ${value}`);
    assert.ok(rust.includes(`"${value}"`), `Rust missing status ${value}`);
    assert.ok(java.toLowerCase().includes(value), `Java missing status ${value}`);
  }
  const errors = (await json(path.join(schemaDir, "error-envelope.schema.json"))).properties.code.enum;
  for (const code of errors) {
    assert.ok(ts.includes(`"${code}"`), `TypeScript missing error code ${code}`);
    assert.ok(rust.includes(`"${code}"`), `Rust missing error code ${code}`);
    assert.ok(java.includes(code), `Java missing error code ${code}`);
  }
});

test("OpenAPI 3.1 schema references resolve to committed schema files", async () => {
  const openapiPath = path.join(root, "packages/contracts/openapi/control-plane.v1.yaml");
  const yaml = await readFile(openapiPath, "utf8");
  assert.match(yaml, /^openapi: 3\.1\.1/m);
  const refs = [...yaml.matchAll(/^\s*\$ref:\s*([^\s#]+)\s*$/gm)].map(match => match[1]);
  assert.ok(refs.length >= 4);
  for (const ref of refs) {
    assert.ok(!ref.startsWith("#"), "expected external schema reference");
    assert.ok(existsSync(path.resolve(path.dirname(openapiPath), ref)), `unresolved OpenAPI ref: ${ref}`);
  }
});
