/**
 * PERSONAL SKYDIVE — SOURCE-FIRST AUDIT (BATCH 67)
 * File: app/certificates.js
 * Role: Merge system CA certificates into Node's process default TLS trust list.
 * Upstream snapshot: saadkamal/opensky@v0.9.16
 * Original source SHA-256: b341ef49d6d1ae163d3b9f939603084bbd523caceedad57285b595f158bbaf4b
 * Detailed static review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_67.md
 * The implementation below is unchanged; only this header is additive.
 */

const tls = require("node:tls");

// Antivirus programs and company networks often open secure connections to
// check them, then sign them with a certificate they added to this computer.
// Browsers accept it. Node only knows its own list, so model downloads and
// every cloud connection would fail. Trust what this computer trusts as well.
// A connection that neither list vouches for still fails.
function trustSystem({
  read = tls.getCACertificates,
  use = tls.setDefaultCACertificates,
} = {}) {
  try {
    const own = read("default");
    const all = [...new Set([...own, ...read("system")])];
    if (all.length === new Set(own).size) return 0;
    use(all);
    return all.length - own.length;
  } catch {
    // Node's own list stays in place.
    console.warn("Could not read this computer's certificates.");
    return 0;
  }
}

module.exports = { trustSystem };
