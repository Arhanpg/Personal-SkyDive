/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/trustedrouter.js
 * Role: TrustedRouter model catalogue and text/vision gateway adapter with a provider-specific key.
 * Declarations: base, trustedRouterModels, TrustedRouter.
 * Imports/dependencies: ./vercel WhisperGateway and ./providers routerModels.
 * Trust boundary: Catalogue requests are unauthenticated HTTPS with redirect rejection and an 8-second timeout; model identifiers and capability arrays are shape-checked before exposure. Key use is inherited from the gateway client.
 * Provenance: exact uploaded ZIP payload SHA-256 ad4d714dcd6c41d1c57e0a699742f41a67d60d010f599139b8135535589cc620; upstream Git blob body e9d39789f1bfe93a94b5c14d084e940fd58804bd from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_76.md
 */
const { WhisperGateway } = require("./vercel");
const { routerModels } = require("./providers");

const base = "https://api.trustedrouter.com/v1";

async function trustedRouterModels(request = fetch) {
  const response = await request(base + "/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("TrustedRouter model list unavailable.");
  const data = (await response.json())?.data;
  if (!Array.isArray(data))
    throw Error("TrustedRouter model list unavailable.");
  const eligible = data.filter(
    (model) =>
      typeof model?.id === "string" &&
      /^[~a-zA-Z0-9._:/-]{1,160}$/.test(model.id) &&
      Array.isArray(model.architecture?.input_modalities) &&
      Array.isArray(model.architecture?.output_modalities) &&
      model.architecture.output_modalities.includes("text") &&
      Array.isArray(model.supported_parameters),
  );
  const ids = new Set(routerModels(eligible).map(({ id }) => id));
  return [...ids].sort((a, b) => a.localeCompare(b)).map((id) => ({ id }));
}

class TrustedRouter extends WhisperGateway {
  static stream = true;
  static label = "TrustedRouter";
  static endpoint = base + "/chat/completions";
}

module.exports = { TrustedRouter, trustedRouterModels };
