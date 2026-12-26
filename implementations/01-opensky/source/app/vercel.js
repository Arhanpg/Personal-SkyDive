/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/vercel.js
 * Role: Vercel AI Gateway model discovery, common Whisper-transcribing chat gateway and custom OpenAI-compatible gateway adapter.
 * Declarations: gatewayModels, WhisperGateway (voiceReady), Vercel, CustomGateway.
 * Imports/dependencies: ./chat-completions, ./complete, ./local-services, ./gateway-url and ./providers.
 * Trust boundary: Catalogue calls use HTTPS, reject redirects and time out; provider API credentials are handled by the inherited ChatCompletions class, while custom URLs are normalized before use.
 * Provenance: exact uploaded ZIP payload SHA-256 efea1742629fa79f01e2bfc99b15da10e20d23b8011576a2e25ec4c2ff9f35b6; upstream Git blob body 694b240ebc4d5e50d2d09ba0d929d785b05ccebb from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_77.md
 */
const ChatCompletions = require("./chat-completions");
const { complete } = require("./complete");
const { ready, transcribe } = require("./local-services");
const { normalizeBaseUrl, chatCompletionsPath } = require("./gateway-url");
const { validModel, hasCapability } = require("./providers");

const base = "https://ai-gateway.vercel.sh/v1";
async function gatewayModels(request = fetch) {
  const response = await request(base + "/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("Vercel AI Gateway model list unavailable.");
  const { data } = await response.json();
  return data
    .filter(
      (m) =>
        validModel("vercel", m?.id) &&
        m.type === "language" &&
        hasCapability(m.modalities?.input, "image") &&
        hasCapability(m.modalities?.output, "text") &&
        (m.supported_parameters == null
          ? hasCapability(m.tags, "tool-use")
          : hasCapability(m.supported_parameters, "tools")) &&
        !/(?:-|:|\/)batch$/.test(m.id),
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class WhisperGateway extends ChatCompletions {
  static rate = 16000;

  constructor(...args) {
    super(...args);
    this.speech.useLocalTranscription(
      (audio, signal) =>
        transcribe(audio, this.request, signal, this.language, this.tr),
      this.partial && ((text) => this.partial(text)),
      (text) => complete(text, this.shortcuts, this.language),
    );
  }
  voiceReady() {
    return ready("whisper", this.request);
  }
}
class Vercel extends WhisperGateway {
  static stream = true;
  static label = "Vercel AI Gateway";
  static endpoint = base + "/chat/completions";
}

class CustomGateway extends WhisperGateway {
  static label = "Custom gateway";

  constructor(key, options, request) {
    super(key, options, request);
    const root = normalizeBaseUrl(options.baseUrl);
    this.endpoint = root + chatCompletionsPath(root);
  }
}

module.exports = { Vercel, CustomGateway, WhisperGateway, gatewayModels };
