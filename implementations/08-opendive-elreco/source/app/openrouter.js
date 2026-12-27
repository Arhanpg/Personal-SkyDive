/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/openrouter.js
 * Role: LLM/provider integration, model selection, prompts or inference adapter.
 * Declarations: types/classes: extends, OpenRouter, RouterText; callables: catalog, withRouter
 * Imports/dependencies detected: ./chat-completions, ./providers, ./vercel
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const ChatCompletions = require("./chat-completions");
const { routerModels } = require("./providers");

async function catalog(request = fetch) {
  const response = await request("https://openrouter.ai/api/v1/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("OpenRouter model list unavailable.");
  return routerModels((await response.json()).data);
}

function withRouter(Base) {
  return class extends Base {
    static stream = true;
    static label = "OpenRouter";
    static endpoint = "https://openrouter.ai/api/v1/chat/completions";
    static headers = { "X-Title": "OpenDive" };
    options() {
      return ["google/gemini-3.5-flash", "google/gemini-4-neon"].includes(
        this.model,
      )
        ? { reasoning: { effort: "low" } }
        : {};
    }
  };
}
const { WhisperGateway } = require("./vercel");
class OpenRouter extends withRouter(ChatCompletions) {
  static rate = 24000;
  async voiceReady() {
    if (!this.audioEnabled)
      throw Error("This model needs local Whisper for voice.");
  }
}
class RouterText extends withRouter(WhisperGateway) {}
module.exports = { OpenRouter, RouterText, catalog };
