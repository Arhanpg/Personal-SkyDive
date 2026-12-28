import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const serviceWorker = await readFile(path.resolve(here, "../public/sw.js"), "utf8");

test("PWA cache is explicitly limited to the app shell and static asset extensions", () => {
  assert.match(serviceWorker, /const APP_SHELL = \[/);
  const staticAssetLine = serviceWorker.split(/\\r?\\n/).find(line => line.startsWith("const STATIC_ASSET ="));
  assert.ok(staticAssetLine, "static asset allowlist must be explicit");
  assert.ok(staticAssetLine.includes("js|css|svg|png|webp|woff2?"), "allowlist must contain only static file extensions");
  assert.doesNotMatch(staticAssetLine, /json|html|api/i, "API/data extensions must not be cached");
});

test("PWA service worker does not cache JSON or API responses", () => {
  assert.match(serviceWorker, /Only cache the app shell and static build assets/);
  assert.match(serviceWorker, /if \(!STATIC_ASSET\.test\(url\.pathname\)\) return/);
  assert.doesNotMatch(serviceWorker, /cache\.put\(request, copy\)[\s\S]{0,120}\.json/);
});

test("PWA navigation falls back to app shell while API requests remain uncached", () => {
  assert.match(serviceWorker, /request\.mode === "navigate"/);
  assert.match(serviceWorker, /caches\.match\("\/index\.html"\)/);
  assert.match(serviceWorker, /if \(request\.method !== "GET"\) return/);
});
