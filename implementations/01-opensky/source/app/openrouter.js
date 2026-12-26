/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/openrouter.js
 * Role: OpenRouter model catalogue and audio-capable/locally-transcribed chat adapters.
 * Declarations: catalog, quick, OpenRouter, OpenRouterText.
 * Imports/dependencies: ./chat-completions, ./vercel WhisperGateway and ./providers routerModels.
 * Trust boundary: Model metadata is fetched over HTTPS with redirect rejection and an 8-second timeout; credentials are supplied through the inherited gateway rather than the catalogue request.
 * Provenance: exact uploaded ZIP payload SHA-256 5d4d15e2df28061485e4a5506a2c88273aff0a4fed9697260c555dac21fd0086; upstream Git blob body f87fb2e943cf80b2efd4c96851e091f77b6605a4 from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_75.md
 */
const ChatCompletions = require("./chat-completions");
const { WhisperGateway } = require("./vercel");
const { routerModels } = require("./providers");

async function catalog(request = fetch) {
  const response = await request("https://openrouter.ai/api/v1/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("OpenRouter model list unavailable.");
  return routerModels((await response.json()).data);
}

// Short answers matter more than long thinking for one click at a time.
const quick = (model) =>
  ["google/gemini-3.5-flash", "google/gemini-4-neon"].includes(model) ||
  model.startsWith("openai/gpt-6")
    ? { reasoning: { effort: "low" } }
    : {};

class OpenRouter extends ChatCompletions {
  static stream = true;
  static label = "OpenRouter";
  static endpoint = "https://openrouter.ai/api/v1/chat/completions";
  static headers = { "X-Title": "Opensky" };
  static rate = 24000;
  options() {
    return quick(this.model);
  }
  async voiceReady() {
    if (!this.audioEnabled)
      throw Error("Choose an OpenRouter model with audio input in Settings.");
  }
}
// The same service, with speech turned into text on this computer. It works
// with every model that can see the screen, not only those that hear audio.
class OpenRouterText extends WhisperGateway {
  static stream = true;
  static label = OpenRouter.label;
  static endpoint = OpenRouter.endpoint;
  static headers = OpenRouter.headers;
  options() {
    return quick(this.model);
  }
}
module.exports = { OpenRouter, OpenRouterText, catalog };
