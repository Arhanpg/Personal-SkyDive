import test from "node:test";
import assert from "node:assert/strict";
import { createObscuraSession, createPlaywrightCdpConnector } from "../src/index.mjs";

const origin = "https://example.test";
const endpoint = "http://127.0.0.1:9222";
const websocketEndpoint = "ws://127.0.0.1:9222/devtools/browser/fixture";

function grantOptions(extra = {}) {
  return {
    capabilityGrant: {
      grantId: "test-grant",
      subjectId: "test-user",
      targetScope: { kind: "domain", identity: "example.test" },
      operations: ["browser.read"],
      modes: ["observe"],
      expiresAt: new Date(Date.now() + 60_000).toISOString(),
      revoked: false
    },
    authorizeBrowserRead: async ({ origin: target }) =>
      target === origin ? { outcome: "allow", policyVersion: "test" } : { outcome: "deny" },
    ...extra
  };
}

function makeHarness({ text = "Safe page text", title = "Fixture" } = {}) {
  const calls = { fetch: [], connect: [], navigations: [], aborted: [], continued: [], contextClosed: 0, disconnected: 0 };
  const page = {
    currentUrl: "about:blank",
    setDefaultTimeout(value) { calls.defaultTimeout = value; },
    async goto(url, options) {
      calls.navigations.push({ url, options });
      this.currentUrl = url;
      return { status: () => 200 };
    },
    url() { return this.currentUrl; },
    async title() { return title; },
    locator(selector) {
      assert.equal(selector, "body");
      return { innerText: async () => text };
    }
  };
  const context = {
    route(pattern, handler) { calls.routePattern = pattern; calls.routeHandler = handler; },
    async newPage() { return page; },
    async close() { calls.contextClosed++; }
  };
  const browser = { async newContext(options) { calls.contextOptions = options; return context; } };
  const connector = {
    async connectOverCDP(url, options) {
      calls.connect.push({ url, options });
      return { browser, async disconnect() { calls.disconnected++; } };
    }
  };
  const fetchImpl = async (url, options) => {
    calls.fetch.push({ url, options });
    return new Response(JSON.stringify({
      webSocketDebuggerUrl: "ws://127.0.0.1:9222/devtools/browser/fixture"
    }), { status: 200, headers: { "content-type": "application/json" } });
  };
  return { calls, page, context, connector, fetchImpl };
}

test("refuses a non-loopback CDP endpoint before making a network request", async () => {
  const h = makeHarness();
  await assert.rejects(
    createObscuraSession({ endpoint: "http://203.0.113.10:9222", allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl }),
    /must bind to loopback/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("requires explicit exact HTTP(S) origins and rejects wildcards", async () => {
  const h = makeHarness();
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: ["https://*.example.test"], connector: h.connector, fetchImpl: h.fetchImpl }),
    /exact HTTP/
  );
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: [], connector: h.connector, fetchImpl: h.fetchImpl }),
    /between 1 and 50/
  );
});

test("checks the CDP version endpoint and connects with loopback WebSocket", async () => {
  const h = makeHarness();
  const session = await createObscuraSession({
    endpoint,
    allowedOrigins: [origin],
    connector: h.connector,
    fetchImpl: h.fetchImpl,
    getBearerToken: async () => "x".repeat(40),
    ...grantOptions()
  });
  assert.equal(h.calls.fetch[0].url, "http://127.0.0.1:9222/json/version");
  assert.equal(h.calls.fetch[0].options.headers.Authorization, `Bearer ${"x".repeat(40)}`);
  assert.equal(h.calls.connect[0].url, websocketEndpoint);
  assert.equal(h.calls.connect[0].options.headers.Authorization, `Bearer ${"x".repeat(40)}`);
  assert.equal(session.provider, "obscura");
  assert.equal(session.mode, "read_only");
  await session.close();
});

test("rejects a debugger WebSocket URL that escapes the local CDP endpoint", async () => {
  const h = makeHarness();
  h.fetchImpl = async () => new Response(JSON.stringify({
    webSocketDebuggerUrl: "ws://attacker.example/devtools/browser/fixture"
  }), { status: 200 });
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() }),
    /does not match the local service origin/
  );
  assert.equal(h.calls.connect.length, 0);
});

test("private and local origins are denied by the read-only provider", async () => {
  const h = makeHarness();
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: ["http://127.0.0.1:3000"], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() }),
    /Private\/local origin requires a separate host-issued network grant/
  );
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: ["http://[::1]:3000"], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() }),
    /Private\/local origin requires a separate host-issued network grant/
  );
});

test("navigation is restricted to the explicit origin allowlist", async () => {
  const h = makeHarness();
  const session = await createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() });
  await assert.rejects(session.navigate("https://other.example/path"), /not in the configured allowlist/);
  assert.equal(h.calls.navigations.length, 0);
  const result = await session.navigate(`${origin}/docs`);
  assert.equal(result.finalUrl, `${origin}/docs`);
  assert.equal(h.calls.navigations.length, 1);
  await session.close();
});

test("request routing blocks unapproved origins and non-HTTP schemes", async () => {
  const h = makeHarness();
  const session = await createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() });
  const callRoute = async (url) => {
    let result = "";
    await h.calls.routeHandler({
      request: () => ({ url: () => url }),
      abort: async () => { result = "aborted"; },
      continue: async () => { result = "continued"; }
    });
    return result;
  };
  assert.equal(await callRoute(`${origin}/asset.js`), "continued");
  assert.equal(await callRoute("https://tracker.example/pixel"), "aborted");
  assert.equal(await callRoute("file:///etc/passwd"), "aborted");
  await session.close();
});

test("snapshots return bounded visible text and mark page content untrusted", async () => {
  const h = makeHarness({ text: "A".repeat(500), title: "A test page" });
  const session = await createObscuraSession({
    endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, maxSnapshotChars: 256, ...grantOptions()
  });
  await session.navigate(origin);
  const snapshot = await session.snapshot();
  assert.equal(snapshot.text.length, 256);
  assert.equal(snapshot.truncated, true);
  assert.equal(snapshot.contentIsUntrusted, true);
  assert.equal(snapshot.dataClass, "C2");
  await session.close();
});

test("close is idempotent and disconnects the CDP client", async () => {
  const h = makeHarness();
  const session = await createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...grantOptions() });
  await session.close();
  await session.close();
  assert.equal(h.calls.contextClosed, 1);
  assert.equal(h.calls.disconnected, 1);
  assert.equal(session.closed, true);
  await assert.rejects(session.snapshot(), /session is closed/);
});

test("Playwright connector refuses invalid browser adapters", () => {
  assert.throws(() => createPlaywrightCdpConnector(null), /Playwright chromium/);
  let connected = 0, closed = 0;
  const connector = createPlaywrightCdpConnector({
    async connectOverCDP(url) {
      connected++;
      assert.equal(url, websocketEndpoint);
      return { async close() { closed++; } };
    }
  });
  return connector.connectOverCDP(websocketEndpoint, {}).then(async result => {
    assert.equal(connected, 1);
    await result.disconnect();
    assert.equal(closed, 1);
  });
});

test("requires a live domain-scoped browser.read grant and broker approval", async () => {
  const h = makeHarness();
  await assert.rejects(
    createObscuraSession({
      endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl,
      capabilityGrant: grantOptions().capabilityGrant
    }),
    /permission-broker callback is required/
  );
  const expired = grantOptions({
    capabilityGrant: { ...grantOptions().capabilityGrant, expiresAt: new Date(Date.now() - 1_000).toISOString() }
  });
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...expired }),
    /expired or invalid/
  );
  const denied = grantOptions({ authorizeBrowserRead: async () => ({ outcome: "deny" }) });
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...denied }),
    /permission broker denied/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("rechecks the domain grant before each navigation and snapshot", async () => {
  const h = makeHarness();
  let approvals = 0;
  const options = grantOptions({
    authorizeBrowserRead: async () => {
      approvals++;
      return { outcome: "allow", policyVersion: "test" };
    }
  });
  const session = await createObscuraSession({
    endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...options
  });
  assert.equal(approvals, 1);
  await session.navigate(origin);
  assert.equal(approvals, 2);
  await session.snapshot();
  assert.equal(approvals, 3);
  await session.close();
});

test("rejects a browser.read grant whose domain does not match the allowlisted origin", async () => {
  const h = makeHarness();
  const mismatched = grantOptions({
    capabilityGrant: {
      ...grantOptions().capabilityGrant,
      targetScope: { kind: "domain", identity: "other.example" }
    }
  });
  await assert.rejects(
    createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, ...mismatched }),
    /does not match the requested browser origin/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});
