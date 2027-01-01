import test from "node:test";
import assert from "node:assert/strict";
import { createObscuraSession, createPlaywrightCdpConnector } from "../src/index.mjs";

const origin = "https://example.test";
const endpoint = "http://127.0.0.1:9222";
const grantId = "11111111-1111-4111-8111-111111111111";
const sessionId = "22222222-2222-4222-8222-222222222222";

function makeGrant(allowedOrigins = [origin], overrides = {}) {
  return { schemaVersion: "1.0.0", grantId, sessionId, scope: "browser.read", allowedOrigins, expiresAt: new Date(Date.now() + 60_000).toISOString(), ...overrides };
}

function makeHarness({ text = "Safe page text", title = "Fixture" } = {}) {
  const calls = { fetch: [], connect: [], authorization: [], navigations: [], aborted: [], continued: [], contextClosed: 0, disconnected: 0 };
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
  const authorizeBrowserRead = async request => { calls.authorization.push(request); return true; };
  return { calls, page, context, connector, fetchImpl, authorizeBrowserRead };
}

function createSession(h, options = {}) {
  return createObscuraSession({
    endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl,
    getBearerToken: async () => "x".repeat(40),
    capabilityGrant: makeGrant(), authorizeBrowserRead: h.authorizeBrowserRead, ...options
  });
}

test("requires a host-provided CDP bearer-token provider before any network request", async () => {
  const h = makeHarness();
  await assert.rejects(
    createObscuraSession({
      endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl,
      capabilityGrant: makeGrant(), authorizeBrowserRead: h.authorizeBrowserRead
    }),
    /host-provided Obscura CDP bearer-token provider is required/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("rejects a missing, short or malformed token before the CDP version request", async () => {
  const h = makeHarness();
  await assert.rejects(createSession(h, { getBearerToken: async () => "short" }), /at least 32 non-whitespace characters/);
  await assert.rejects(createSession(h, { getBearerToken: async () => "x".repeat(31) }), /at least 32 non-whitespace characters/);
  await assert.rejects(createSession(h, { getBearerToken: async () => "x".repeat(32) + " " }), /at least 32 non-whitespace characters/);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("refuses a non-loopback CDP endpoint before making a network request", async () => {
  const h = makeHarness();
  await assert.rejects(
    createSession(h, { endpoint: "http://203.0.113.10:9222" }),
    /must bind to loopback/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("requires explicit exact HTTP(S) origins and rejects wildcards", async () => {
  const h = makeHarness();
  await assert.rejects(
    createSession(h, { allowedOrigins: ["https://*.example.test"] }),
    /exact HTTP/
  );
  await assert.rejects(
    createSession(h, { allowedOrigins: [] }),
    /between 1 and 50/
  );
});

test("checks the CDP version endpoint and connects with loopback WebSocket", async () => {
  const h = makeHarness();
  const session = await createSession(h, { getBearerToken: async () => "x".repeat(40) });
  assert.equal(h.calls.fetch[0].url, "http://127.0.0.1:9222/json/version");
  assert.equal(h.calls.fetch[0].options.headers.Authorization, `Bearer ${"x".repeat(40)}`);
  assert.equal(h.calls.connect[0].url, "ws://127.0.0.1:9222/devtools/browser/fixture");
  assert.equal(h.calls.authorization.filter(x => x.operation === "connect").length, 3);
  assert.equal(h.calls.connect[0].options.headers.Authorization, `Bearer ${"x".repeat(40)}`);
  assert.equal(h.calls.fetch[0].options.credentials, "omit");
  assert.equal(h.calls.fetch[0].options.cache, "no-store");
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
    createSession(h),
    /does not match the local service origin/
  );
  assert.equal(h.calls.connect.length, 0);
});

test("private and local origins are always denied, including with a legacy boolean override", async () => {
  const h = makeHarness();
  await assert.rejects(createSession(h, { allowedOrigins: ["http://127.0.0.1:3000"], capabilityGrant: makeGrant(["http://127.0.0.1:3000"]), allowPrivateOrigins: true }), /Private\/local origins are not supported/);
  await assert.rejects(createSession(h, { allowedOrigins: ["http://[::1]:3000"], capabilityGrant: makeGrant(["http://[::1]:3000"]) }), /Private\/local origins are not supported/);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("navigation is restricted to the explicit origin allowlist", async () => {
  const h = makeHarness();
  const session = await createSession(h);
  await assert.rejects(session.navigate("https://other.example/path"), /not in the configured allowlist/);
  assert.equal(h.calls.navigations.length, 0);
  const result = await session.navigate(`${origin}/docs`);
  assert.equal(result.finalUrl, `${origin}/docs`);
  assert.equal(h.calls.navigations.length, 1);
  await session.close();
});

test("request routing blocks unapproved origins and non-HTTP schemes", async () => {
  const h = makeHarness();
  const session = await createSession(h);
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
  const session = await createSession(h, { maxSnapshotChars: 256 });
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
  const session = await createSession(h);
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
      assert.equal(url, "ws://127.0.0.1:9222/devtools/browser/fixture");
      return { async close() { closed++; } };
    }
  });
  const websocketUrl = "ws://127.0.0.1:9222/devtools/browser/fixture";
  return connector.connectOverCDP(websocketUrl, {}).then(async result => {
    assert.equal(connected, 1);
    await result.disconnect();
    assert.equal(closed, 1);
  });
});

test("requires a live browser.read grant and permission-broker callback before CDP access", async () => {
  const h = makeHarness();
  await assert.rejects(createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl }), /capabilityGrant is required/);
  await assert.rejects(createObscuraSession({ endpoint, allowedOrigins: [origin], connector: h.connector, fetchImpl: h.fetchImpl, capabilityGrant: makeGrant() }), /permission-broker callback is required/);
  await assert.rejects(createSession(h, { capabilityGrant: makeGrant([origin], { expiresAt: new Date(Date.now() - 1000).toISOString() }) }), /grant has expired/);
  await assert.rejects(createSession(h, { capabilityGrant: makeGrant([origin], { scope: "browser.write" }) }), /browser.read capability scope/);
  await assert.rejects(createSession(h, { capabilityGrant: makeGrant(["https://other.example"]) }), /outside the host-issued capability grant/);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("host permission broker is revalidated before connect, navigation, resources and snapshots", async () => {
  const h = makeHarness();
  const session = await createSession(h);
  assert.equal(h.calls.authorization[0].operation, "connect");
  assert.equal(h.calls.authorization[0].grantId, grantId);
  assert.equal(h.calls.authorization[0].sessionId, sessionId);
  await session.navigate(origin);
  await h.calls.routeHandler({
    request: () => ({ url: () => `${origin}/asset.js` }),
    abort: async () => { throw new Error("unexpected abort"); },
    continue: async () => { h.calls.resourceContinued = true; }
  });
  await session.snapshot();
  const operations = h.calls.authorization.map(x => x.operation);
  for (const operation of ["connect", "navigate", "resource", "snapshot"]) assert.ok(operations.includes(operation));
  assert.ok(h.calls.authorization.every(x => x.scope === "browser.read" && x.mode === "read_only"));
  assert.equal(h.calls.resourceContinued, true);
  await session.close();
});

test("permission-broker denial blocks CDP connection before any network request", async () => {
  const h = makeHarness();
  h.authorizeBrowserRead = async request => { h.calls.authorization.push(request); return false; };
  await assert.rejects(createSession(h), /permission broker denied browser.read operation: connect/);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("expired grant blocks the next operation in an open session", async () => {
  const h = makeHarness();
  const session = await createSession(h);
  const originalNow = Date.now;
  Date.now = () => originalNow() + 120_000;
  try {
    await assert.rejects(session.navigate(origin), /grant has expired/);
    assert.equal(h.calls.navigations.length, 0);
  } finally {
    Date.now = originalNow;
    await session.close();
  }
});

test("refuses localhost name resolution for the CDP endpoint", async () => {
  const h = makeHarness();
  await assert.rejects(createSession(h, { endpoint: "http://localhost:9222" }), /must bind to loopback/);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});

test("permission broker denial blocks navigation before page.goto", async () => {
  const h = makeHarness();
  h.authorizeBrowserRead = async request => {
    h.calls.authorization.push(request);
    return request.operation !== "navigate";
  };
  const session = await createSession(h);
  await assert.rejects(session.navigate(origin), /permission broker denied browser.read operation: navigate/);
  assert.equal(h.calls.navigations.length, 0);
  await session.close();
});

test("permission revocation after CDP version preflight blocks the WebSocket handshake", async () => {
  const h = makeHarness();
  let connectChecks = 0;
  h.authorizeBrowserRead = async request => {
    h.calls.authorization.push(request);
    if (request.operation === "connect") {
      connectChecks++;
      return connectChecks < 3;
    }
    return true;
  };
  await assert.rejects(createSession(h), /permission broker denied browser.read operation: connect/);
  assert.equal(h.calls.fetch.length, 1);
  assert.equal(h.calls.connect.length, 0);
  assert.equal(connectChecks, 3);
});

test("grant with an unsupported schema version is rejected before CDP access", async () => {
  const h = makeHarness();
  await assert.rejects(
    createSession(h, { capabilityGrant: makeGrant([origin], { schemaVersion: "2.0.0" }) }),
    /schemaVersion must be 1.0.0/
  );
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.connect.length, 0);
});
