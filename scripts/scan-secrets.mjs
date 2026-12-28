#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const roots = ["apps", "packages", "crates", "services", "browser-extension", "infra", "tests", "docs/PHASE_1"];
const rootFiles = [".npmrc", ".nvmrc", ".java-version", "toolchain.versions.json", "package.json", "Cargo.toml", "gradle.properties"];
const ignored = new Set(["node_modules", ".git", "target", "build", "dist", ".gradle"]);
const patterns = [
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["GitHub-token", /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ["AWS-access-key", /\bAKIA[0-9A-Z]{16}\b/],
  ["OpenAI-style-secret", /\bsk-(?:proj-)?[A-Za-z0-9_-]{24,}\b/],
  ["secret-assignment", /(?:api[_-]?key|client[_-]?secret|password|access[_-]?token)\s*[:=]\s*["'][^"'\s]{12,}["']/i]
];
const findings = [];

async function walk(relative) {
  const absolute = path.join(root, relative);
  let entries;
  try { entries = await readdir(absolute, { withFileTypes: true }); }
  catch { return; }
  for (const entry of entries) {
    if (ignored.has(entry.name) || entry.name.startsWith(".git")) continue;
    const child = path.join(relative, entry.name);
    if (entry.isDirectory()) await walk(child);
    else if (entry.isFile()) {
      let text;
      try { text = await readFile(path.join(root, child), "utf8"); } catch { continue; }
      for (const [name, pattern] of patterns) {
        const match = pattern.exec(text);
        if (match) findings.push({ file: child, rule: name, sample: match[0].slice(0, 8) + "…" });
      }
    }
  }
}

for (const relative of roots) await walk(relative);
for (const relative of rootFiles) {
  try {
    const text = await readFile(path.join(root, relative), "utf8");
    for (const [name, pattern] of patterns) {
      const match = pattern.exec(text);
      if (match) findings.push({ file: relative, rule: name, sample: match[0].slice(0, 8) + "…" });
    }
  } catch {}
}
if (findings.length) {
  console.error("Potential secret material found in product/config workspaces:");
  for (const item of findings) console.error(`- ${item.file}: ${item.rule} (${item.sample})`);
  process.exitCode = 1;
} else {
  console.log("No obvious secret patterns found in the product/config workspaces.");
}
