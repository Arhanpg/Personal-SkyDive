#!/usr/bin/env node
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const versions = JSON.parse(await readFile(path.join(root, "toolchain.versions.json"), "utf8"));
const packageInfo = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const components = [];
for (const [name, version] of Object.entries(versions.runtimes)) {
  components.push({ type: "platform", name, version, scope: "required" });
}
for (const [name, version] of Object.entries(versions.applicationFrameworks)) {
  components.push({ type: "framework", name, version, scope: "required" });
}
const bom = {
  bomFormat: "CycloneDX",
  specVersion: "1.6",
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    component: {
      type: "application",
      name: packageInfo.name,
      version: packageInfo.version,
      description: packageInfo.description,
      licenses: [{ license: { id: "MIT" } }]
    },
    properties: [
      { name: "personal-skydive:sbom-kind", value: "toolchain-and-declared-framework-baseline" },
      { name: "personal-skydive:dependency-resolution", value: "Phase 1 workspace has no third-party runtime dependencies installed yet." }
    ]
  },
  components
};
const outDir = path.join(root, "artifacts");
await mkdir(outDir, { recursive: true });
const outFile = path.join(outDir, "sbom.cdx.json");
await writeFile(outFile, JSON.stringify(bom, null, 2) + "\n", "utf8");
console.log(`Wrote ${path.relative(root, outFile)} (${components.length} toolchain/framework components).`);
