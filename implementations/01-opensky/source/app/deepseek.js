/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/deepseek.js
 * Role: DeepSeek vision model catalogue and OpenAI-compatible streaming client configuration.
 * Declarations: deepseekModels and DeepSeek.
 * Imports/dependencies: ./vercel and ./providers.
 * Trust boundary: API key is sent as Bearer authorization to api.deepseek.com; returned model metadata is untrusted and filtered through provider capability checks.
 * Provenance: exact source body matches the Personal-SkyDive ZIP FILE_AUDIT.csv SHA-256; upstream saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e.
 * Review: FILE_LEVEL_AUDIT_BATCH_69.md
 */
const { WhisperGateway } = require("./vercel");
const { validModel, hasCapability } = require("./providers");

const base = "https://api.deepseek.com";
async function deepseekModels(key, request = fetch) {
  if (!key) return [];
  const response = await request(base + "/models", {
    headers: { Authorization: "Bearer " + key },
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("DeepSeek model list unavailable.");
  const { data } = await response.json();
  return data
    .filter(
      (m) =>
        validModel("deepseek", m?.id) &&
        hasCapability(m.input_modalities, "image"),
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class DeepSeek extends WhisperGateway {
  static stream = true;
  static label = "DeepSeek";
  static endpoint = base + "/chat/completions";
  // Thinking is on by default and would need reasoning_content round-trips.
  options() {
    return { ...super.options?.(), thinking: { type: "disabled" } };
  }
}
module.exports = { DeepSeek, deepseekModels };
