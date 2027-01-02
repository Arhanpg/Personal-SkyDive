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

const playrightConnector = createPlaywrightCdpConnector(chromium);
const connector = {
  async connectOverCDP(url, options) {
    console.log("LIVE_WEBSOCKET_CONNECT_START", url);
    const result = await playrightConnector.connectOverCDP(url, options);
    console.log("LIVE_WEBSOCKET_CONNECT_COMPLETE");

    const probe = await result.browser.newBrowserCDPSession();
    let probeContextId;
    let probeTargetId;
    let probeAttachedSessionId;
    const probeAttached = new Promise(resolve => {
      const onAttached = event => {
        if (event.targetInfo?.type !== "page") return;
        probeAttachedSessionId = event.sessionId;
        console.log("LIVE_PROBE_TARGET_ATTACHED", event.targetInfo.targetId, event.sessionId);
        probe.off("Target.attachedToTarget", onAttached);
        resolve(event);
      };
      probe.on("Target.attachedToTarget", onAttached);
    });
    try {
      console.log("LIVE_PROBE_AUTOATTACH_START");
      await probe.send("Target.setAutoAttach", {
        autoAttach: true,
        waitForDebuggerOnStart: true,
        flatten: true
      });
      console.log("LIVE_PROBE_AUTOATTACH_COMPLETE");
      console.log("LIVE_TARGET_GET_CONTEXTS_START");
      const existingContexts = await probe.send("Target.getBrowserContexts");
      console.log("LIVE_TARGET_GET_CONTEXTS_COMPLETE", existingContexts.browserContextIds?.length ?? 0);

      console.log("LIVE_TARGET_CREATE_CONTEXT_START");
      const createdContext = await probe.send("Target.createBrowserContext", { disposeOnDetach: true });
      probeContextId = createdContext.browserContextId;
      console.log("LIVE_TARGET_CREATE_CONTEXT_COMPLETE", probeContextId);

      console.log("LIVE_TARGET_CREATE_TARGET_START");
      const createdTarget = await probe.send("Target.createTarget", {
        url: "about:blank",
        browserContextId: probeContextId
      });
      probeTargetId = createdTarget.targetId;
      console.log("LIVE_TARGET_CREATE_TARGET_COMPLETE", probeTargetId);
      const attachDeadline = setTimeout(() => {
        console.log("LIVE_PROBE_TARGET_ATTACHED_TIMEOUT");
      }, 2_000);
      await Promise.race([probeAttached, new Promise(resolve => setTimeout(resolve, 2_500))]);
      clearTimeout(attachDeadline);
    } finally {
      if (probeTargetId) {
        await probe.send("Target.closeTarget", { targetId: probeTargetId });
        console.log("LIVE_TARGET_CLOSE_TARGET_COMPLETE");
      }
      if (probeContextId) {
        await probe.send("Target.disposeBrowserContext", { browserContextId: probeContextId });
        console.log("LIVE_TARGET_DISPOSE_CONTEXT_COMPLETE");
      }
      await probe.detach();
    }

    const instrumentContext = context => {
      context.on("page", page => {
        console.log("LIVE_CONTEXT_PAGE_EVENT", page.url());
        page.on("close", () => console.log("LIVE_CONTEXT_PAGE_CLOSE"));
        page.on("pageerror", error => console.log("LIVE_CONTEXT_PAGE_ERROR", error.message));
      });
      context.on("requestfailed", request => {
        console.log("LIVE_CONTEXT_REQUEST_FAILED", request.url(), request.failure()?.errorText ?? "unknown");
      });
      return new Proxy(context, {
      get(target, property) {
        if (property === "route") {
          return async (...args) => {
            console.log("LIVE_CONTEXT_ROUTE_START");
            const value = await target.route(...args);
            console.log("LIVE_CONTEXT_ROUTE_COMPLETE");
            return value;
          };
        }
        if (property === "newPage") {
          return async (...args) => {
            console.log("LIVE_CONTEXT_NEWPAGE_START");
            const value = await target.newPage(...args);
            console.log("LIVE_CONTEXT_NEWPAGE_COMPLETE");
            return value;
          };
        }
        return Reflect.get(target, property, target);
      }
      });
    };
    const browser = new Proxy(result.browser, {
      get(target, property) {
        if (property === "newContext") {
          return async (...args) => {
            console.log("LIVE_BROWSER_NEWCONTEXT_START");
            const context = await target.newContext(...args);
            console.log("LIVE_BROWSER_NEWCONTEXT_COMPLETE");
            return instrumentContext(context);
          };
        }
        return Reflect.get(target, property, target);
      }
    });
    return { ...result, browser };
  }
};
const fetchImpl = async (url, options) => {
  console.log("LIVE_CDP_VERSION_REQUEST", url);
  const response = await fetch(url, options);
  console.log("LIVE_CDP_VERSION_RESPONSE", response.status);
  return response;
};

console.log("LIVE_SESSION_CREATE_START");
const sessionCreateDeadline = setTimeout(() => {
  console.error("LIVE_SESSION_CREATE_TIMEOUT after 30 seconds");
  process.exit(1);
}, 30_000);
const session = await createObscuraSession({
  endpoint,
  allowedOrigins: [origin],
  connector,
  fetchImpl,
  getBearerToken: async () => token,
  capabilityGrant: grant,
  authorizeBrowserRead,
  timeoutMs: 20_000,
  maxSnapshotChars: 10_000
});
clearTimeout(sessionCreateDeadline);
console.log("LIVE_SESSION_CREATE_COMPLETE");

try {
  console.log("LIVE_NAVIGATION_START", origin);
  const navigation = await session.navigate(origin);
  console.log("LIVE_NAVIGATION_COMPLETE", navigation.httpStatus);
  if (navigation.httpStatus !== 200 || new URL(navigation.finalUrl).origin !== origin) {
    throw new Error("Live navigation failed the status/origin check.");
  }

  console.log("LIVE_SNAPSHOT_START");
  const snapshot = await session.snapshot();
  console.log("LIVE_SNAPSHOT_COMPLETE");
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
    typeof snapshot.truncated !== "boolean"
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
