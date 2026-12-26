/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 4 of 41
 * File: scripts/browser-fixture.js
 * ZIP original bytes: 756
 * ZIP original SHA-256: 542eae4890834e4b58f43c255e91c163dc1403d7d3e3f2363f2b598409092fee
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

// The load event can precede Chromium's first frame on a cold X11 display.
// Wait for the fixture's content, including when it painted before we attached.
// Never retry a command or its preview.
function waitForFixturePaint(wc) {
  return wc.executeJavaScript(`new Promise((resolve, reject) => {
    const observer = new PerformanceObserver((list) => {
      if (!list.getEntriesByName("first-contentful-paint").length) return;
      clearTimeout(timer);
      observer.disconnect();
      resolve();
    });
    const timer = setTimeout(() => {
      observer.disconnect();
      reject(Error("Browser fixture did not paint"));
    }, 5000);
    observer.observe({ type: "paint", buffered: true });
  })`);
}

module.exports = { waitForFixturePaint };
