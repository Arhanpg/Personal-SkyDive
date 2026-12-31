import { isIP } from "node:net";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const MAX_TIMEOUT_MS = 60_000;
const MIN_TIMEOUT_MS = 250;

function boundedTimeout(value) {
  const timeout = Number(value ?? 5_000);
  if (!Number.isInteger(timeout) || timeout < MIN_TIMEOUT_MS || timeout > MAX_TIMEOUT_MS) {
    throw new TypeError(`timeoutMs must be an integer between ${MIN_TIMEOUT_MS} and ${MAX_TIMEOUT_MS}`);
  }
  return timeout;
}

function parseEndpoint(value) {
  let url;
  try {
    url = new URL(value ?? "http://127.0.0.1:9222");
  } catch {
    throw new TypeError("Obscura CDP endpoint must be a valid URL");
  }
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new TypeError("Obscura CDP endpoint must use HTTP or HTTPS");
  }
  if (!LOOPBACK_HOSTS.has(url.hostname.toLowerCase())) {
    throw new Error("Obscura CDP endpoint must bind to loopback; remote browser endpoints are refused");
  }
  if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new TypeError("Obscura CDP endpoint must be an origin URL without credentials, path, query or fragment");
  }
  return url;
}


function isPrivateHost(value) {
  const rawHost = String(value).toLowerCase();
  const host = rawHost.startsWith("[") && rawHost.endsWith("]") ? rawHost.slice(1, -1) : rawHost;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return true;
  const ipVersion = isIP(host);
  if (ipVersion === 4) {
    const [a, b] = host.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) || a >= 224 ||
      (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19 || b === 51)) ||
      (a === 203 && b === 0);
  }
  if (ipVersion === 6) {
    return host === "::" || host === "::1" || host.startsWith("fc") || host.startsWith("fd") ||
      /^fe[89ab]/.test(host) || host.startsWith("ff") || host.startsWith("::ffff:");
  }
  return false;
}

function parseAllowedOrigins(values, allowPrivateOrigins) {
  if (!Array.isArray(values) || values.length === 0 || values.length > 50) {
    throw new TypeError("allowedOrigins must contain between 1 and 50 explicit origins");
  }
  const origins = new Set();
  for (const value of values) {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new TypeError(`Invalid allowed origin: ${String(value)}`);
    }
    if (typeof value !== "string" || !["http:", "https:"].includes(url.protocol) || url.username || url.password ||
        url.pathname !== "/" || url.search || url.hash || value.includes("*")) {
      throw new TypeError(`Allowed origin must be an exact HTTP(S) origin: ${String(value)}`);
    }
    if (!allowPrivateOrigins && isPrivateHost(url.hostname)) {
      throw new Error("Private/local origin requires a separate host-issued network grant: " + url.origin);
    }
    origins.add(url.origin);
  }
  if (origins.size === 0) throw new TypeError("At least one allowed origin is required");
  return origins;
}

function parseHttpTarget(value, allowedOrigins, allowPrivateOrigins) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new TypeError("Browser navigation target must be a valid absolute URL");
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Only credential-free HTTP(S) navigation targets are allowed");
  }
  if (!allowPrivateOrigins && isPrivateHost(url.hostname)) {
    throw new Error("Private/local navigation requires a separate host-issued network grant");
  }
  if (!allowedOrigins.has(url.origin)) {
    throw new Error(`Navigation origin is not in the configured allowlist: ${url.origin}`);
  }
  return url;
}

function sameEndpoint(left, right) {
  const leftPort = left.port || (left.protocol === "https:" ? "443" : "80");
  const rightPort = right.port || (right.protocol === "wss:" ? "443" : "80");
  return left.hostname.toLowerCase() === right.hostname.toLowerCase() && leftPort === rightPort;
}

function validateDebuggerWebSocket(value, endpoint) {
  let socket;
  try {
    socket = new URL(value);
  } catch {
    throw new Error("Obscura did not return a valid CDP WebSocket endpoint");
  }
  const expectedProtocol = endpoint.protocol === "https:" ? "wss:" : "ws:";
  if (socket.protocol !== expectedProtocol || !sameEndpoint(endpoint, socket) ||
      socket.username || socket.password || socket.search || socket.hash) {
    throw new Error("Obscura CDP WebSocket endpoint does not match the local service origin");
  }
  return socket.toString();
}

function assertCapabilityGrant(grant, origin) {
  if (!grant || grant.revoked !== false || !grant.grantId || !grant.subjectId ||
      grant.targetScope?.kind !== "domain" ||
      typeof grant.targetScope.identity !== "string" ||
      !Array.isArray(grant.operations) || !grant.operations.includes("browser.read") ||
      !Array.isArray(grant.modes) || !grant.modes.includes("observe")) {
    throw new Error("A live domain-scoped browser.read capability grant is required");
  }
  if (!Number.isFinite(Date.parse(grant.expiresAt)) || Date.parse(grant.expiresAt) <= Date.now()) {
    throw new Error("The browser.read capability grant is expired or invalid");
  }
  if (grant.targetScope.identity.toLowerCase() !== new URL(origin).hostname.toLowerCase()) {
    throw new Error("Capability grant domain does not match the requested browser origin");
  }
}

function makeAbortSignal(timeoutMs) {
  if (typeof AbortSignal?.timeout !== "function") {
    throw new Error("This Node.js runtime must support AbortSignal.timeout()");
  }
  return AbortSignal.timeout(timeoutMs);
}

/**
 * Create a read-only session through a local Obscura CDP server.
 *
 * connector.connectOverCDP(endpoint, options) must return:
 *   { browser, disconnect() }
 * The connector is deliberately injected so the package has no implicit
 * dependency on a browser library and can be tested with deterministic fakes.
 */
export async function createObscuraSession({
  endpoint = "http://127.0.0.1:9222",
  allowedOrigins,
  connector,
  fetchImpl = globalThis.fetch,
  getBearerToken,
  timeoutMs = 5_000,
  maxSnapshotChars = 20_000,
  allowPrivateOrigins = false,
  capabilityGrant,
  authorizeBrowserRead
} = {}) {
  const endpointUrl = parseEndpoint(endpoint);
  if (typeof allowPrivateOrigins !== "boolean") throw new TypeError("allowPrivateOrigins must be a boolean");
  const origins = parseAllowedOrigins(allowedOrigins, allowPrivateOrigins);
  if (origins.size !== 1) throw new TypeError("One exact domain origin is allowed per browser.read grant");
  const requestedOrigin = [...origins][0];
  assertCapabilityGrant(capabilityGrant, requestedOrigin);
  if (typeof authorizeBrowserRead !== "function") {
    throw new TypeError("A host-provided Personal-SkyDive permission-broker callback is required");
  }
  const permission = await authorizeBrowserRead({
    capabilityGrant,
    origin: requestedOrigin,
    operation: "browser.read",
    mode: "observe"
  });
  if (!permission || permission.outcome !== "allow") {
    throw new Error("Personal-SkyDive permission broker denied browser.read for " + requestedOrigin);
  }
  const timeout = boundedTimeout(timeoutMs);
  const textLimit = Number(maxSnapshotChars);
  if (!Number.isInteger(textLimit) || textLimit < 256 || textLimit > 100_000) {
    throw new TypeError("maxSnapshotChars must be an integer between 256 and 100000");
  }
  if (!connector || typeof connector.connectOverCDP !== "function") {
    throw new TypeError("A reviewed connectOverCDP connector is required");
  }
  if (typeof fetchImpl !== "function") throw new TypeError("fetchImpl must be a function");

  const token = typeof getBearerToken === "function" ? await getBearerToken() : undefined;
  if (token !== undefined && token !== null &&
      (typeof token !== "string" || token.trim().length < 32 || /\s/.test(token.trim()))) {
    throw new TypeError("The optional Obscura bearer token must contain at least 32 non-whitespace characters");
  }
  const headers = token ? { Authorization: `Bearer ${token.trim()}` } : {};
  const versionUrl = new URL("/json/version", endpointUrl).toString();
  const versionResponse = await fetchImpl(versionUrl, {
    method: "GET",
    headers,
    redirect: "error",
    signal: makeAbortSignal(timeout)
  });
  if (!versionResponse?.ok) {
    throw new Error(`Obscura CDP version check failed with HTTP ${versionResponse?.status ?? "unknown"}`);
  }
  const version = await versionResponse.json();
  const websocketUrl = validateDebuggerWebSocket(version?.webSocketDebuggerUrl, endpointUrl);

  let connection;
  let context;
  try {
    connection = await connector.connectOverCDP(websocketUrl, {
      headers,
      timeout
    });
    if (!connection?.browser || typeof connection.disconnect !== "function") {
      throw new TypeError("CDP connector must return browser and disconnect()");
    }
    context = await connection.browser.newContext({
      acceptDownloads: false,
      serviceWorkers: "block",
      ignoreHTTPSErrors: false
    });
    await context.route("**/*", async (route) => {
      let requestUrl;
      try {
        requestUrl = new URL(route.request().url());
      } catch {
        await route.abort("blockedbyclient");
        return;
      }
      if (!["http:", "https:"].includes(requestUrl.protocol) ||
          (!allowPrivateOrigins && isPrivateHost(requestUrl.hostname)) ||
          !origins.has(requestUrl.origin)) {
        await route.abort("blockedbyclient");
        return;
      }
      await route.continue();
    });
    const page = await context.newPage();
    page.setDefaultTimeout?.(timeout);

    let closed = false;
    async function ensureOpen() {
      if (closed) throw new Error("Obscura browser session is closed");
    }

    return Object.freeze({
      provider: "obscura",
      mode: "read_only",
      allowedOrigins: Object.freeze([...origins]),
      async navigate(target) {
        await ensureOpen();
        const url = parseHttpTarget(target, origins, allowPrivateOrigins);
        const response = await page.goto(url.toString(), {
          waitUntil: "domcontentloaded",
          timeout
        });
        const finalUrl = new URL(page.url());
        if (!origins.has(finalUrl.origin)) {
          throw new Error("Navigation ended outside the configured origin allowlist");
        }
        return {
          requestedUrl: url.toString(),
          finalUrl: finalUrl.toString(),
          httpStatus: response?.status?.() ?? null
        };
      },
      async snapshot() {
        await ensureOpen();
        const url = new URL(page.url());
        if (!origins.has(url.origin)) {
          throw new Error("Current page is outside the configured origin allowlist");
        }
        const title = await page.title();
        const bodyText = await page.locator("body").innerText({ timeout });
        const text = String(bodyText ?? "");
        return Object.freeze({
          provider: "obscura",
          mode: "read_only",
          url: url.toString(),
          title: String(title ?? "").slice(0, 512),
          text: text.slice(0, textLimit),
          truncated: text.length > textLimit,
          capturedAt: new Date().toISOString(),
          dataClass: "C2",
          contentIsUntrusted: true
        });
      },
      async close() {
        if (closed) return;
        closed = true;
        try {
          await context.close();
        } finally {
          await connection.disconnect();
        }
      },
      get closed() {
        return closed;
      },
      get cdpWebSocketUrl() {
        return websocketUrl;
      }
    });
  } catch (error) {
    try { await context?.close?.(); } catch { /* best-effort cleanup */ }
    try { await connection?.disconnect?.(); } catch { /* best-effort cleanup */ }
    throw error;
  }
}

/** Adapter for Playwright's chromium.connectOverCDP without hard-coding imports. */
export function createPlaywrightCdpConnector(chromium) {
  if (!chromium || typeof chromium.connectOverCDP !== "function") {
    throw new TypeError("A Playwright chromium browser type is required");
  }
  return Object.freeze({
    async connectOverCDP(endpoint, options) {
      const browser = await chromium.connectOverCDP(endpoint, options);
      return {
        browser,
        disconnect: async () => browser.close()
      };
    }
  });
}
