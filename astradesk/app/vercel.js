const ChatCompletions = require("./chat-completions");
const { ready, transcribe } = require("./local-services");
const { normalizeBaseUrl } = require("./gateway-url");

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
        m.type === "language" &&
        m.modalities?.input?.includes("image") &&
        m.modalities?.output?.includes("text") &&
        (m.supported_parameters?.includes("tools") ??
          m.tags?.includes("tool-use")) &&
        !/(?:-|:|\/)batch$/.test(m.id),
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class WhisperGateway extends ChatCompletions {
  static rate = 16000;

  constructor(...args) {
    super(...args);
    this.speech.useLocalTranscription((audio, signal) =>
      transcribe(audio, this.request, signal, this.language),
    );
  }
  voiceReady() {
    return ready("whisper", this.request);
  }
}
class Vercel extends WhisperGateway {
  static label = "Vercel AI Gateway";
  static endpoint = base + "/chat/completions";
}

class CustomGateway extends WhisperGateway {
  static label = "Custom gateway";

  constructor(key, options, request) {
    super(key, options, request);
    this.endpoint = normalizeBaseUrl(options.baseUrl) + "/chat/completions";
  }
}

module.exports = { Vercel, CustomGateway, gatewayModels };
