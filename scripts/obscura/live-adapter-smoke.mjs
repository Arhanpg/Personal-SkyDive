import { randomUUID } from "node:crypto";
import { chromium } from "playwright";
import {
  createObscuraSession,
  createPlaywrightCdpConnector
} from "../../packages/browser-obscura/src/index.mjs";

const token = process.env.CI_OBSCURA_CDP_TOKEN;
const endpoint = process.env.CI_OBSCURA_CDP_ENDPOINT ?? "http://127.0.0.1:9235";
const origin = "https://example.com";

if (typeof token !== "string" || token.length < 32 || /\s/.test(token)) {
  throw new Error("The live smoke test requires a host-supplied CDP token.");
}

const sessionId = randomUUID();
const grantId = randomUUID();
const authorizationRequests = [];
const grant = {
  schemaVersion: "1.0.0",
  grantId,
  sessionId,
  scope: "browser.read",
  allowedOrigins: [origin],
  expiresAt: new Date(Date.now() + 120_000).toISOString()
};

const authorizeBrowserRead = async request => {
  if (
    request.sessionId !== sessionId ||
    request.grantId !== grantId ||
    request.scope !== "browser.read" ||
    request.mode !== "read_only" ||
    (request.origin !== null && request.origin !== origin)
  ) {
    return false;
  }
  authorizationRequests.push(request);
  return true;
};

const session = await createObscuraSession({
  endpoint,
  allowedOrigins: [origin],
  connector: createPlaywrightCdpConnector(chromium),
  getBearerToken: async () => token,
  capabilityGrant: grant,
  authorizeBrowserRead,
  timeoutMs: 20_000,
  maxSnapshotChars: 10_000
});

try {
  const navigation = await session.navigate(origin);
  if (navigation.httpStatus !== 200 || new URL(navigation.finalUrl).origin !== origin) {
    throw new Error("Live navigation failed the status/origin check.");
  }

  const snapshot = await session.snapshot();
  if (
    snapshot.provider !== "obscura" ||
    snapshot.mode !== "read_only" ||
    snapshot.dataClass !== "C2" ||
    snapshot.contentIsUntrusted !== true ||
    typeof snapshot.url !== "string" ||
    new URL(snapshot.url).origin !== origin ||
    typeof snapshot.title !== "string" ||
    typeof snapshot.text !== "string" ||
    snapshot.text.length > 10_000 ||
    snapshot.truncated !== (snapshot.text.length >= 10_000)
  ) {
    throw new Error("Live Obscura snapshot failed its read-only evidence contract.");
  }

  console.log("LIVE_SNAPSHOT_DIAGNOSTICS", JSON.stringify({
    finalUrl: snapshot.url,
    titleLength: snapshot.title.length,
    textLength: snapshot.text.length,
    truncated: snapshot.truncated
  }));

  const operations = new Set(authorizationRequests.map(request => request.operation));
  for (const required of ["connect", "navigate", "snapshot"]) {
    if (!operations.has(required)) {
      throw new Error("Permission broker was not called for " + required + ".");
    }
  }

  console.log("PASS: live pinned Obscura CDP connection, bearer auth, browser.read grant, navigation and bounded snapshot.");
} finally {
  await session.close();
  if (!session.closed) throw new Error("Live Obscura session did not close.");
}
