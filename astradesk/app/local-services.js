const { envValue } = require("./env");
const { whisperLanguage } = require("./languages");
// The only configurable part of a local endpoint is its TCP port. Never follow
// redirects, send API credentials or route local requests through a hosted fallback.
const ports = { studio: 8080, whisper: 8178, minicpm: 9060, ollama: 11434 };
function endpoint(name, env = process.env) {
  if (!Object.hasOwn(ports, name)) throw Error("Unknown local service.");
  const port =
    envValue(env, name.toUpperCase() + "_PORT") || String(ports[name]);
  if (!/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535)
    throw Error("Invalid local port for " + name + ".");
  return "http://127.0.0.1:" + port;
}
async function get(service, path, request = fetch, signal, data) {
  const url = endpoint(service) + path;
  const res = await request(url, {
    ...(data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {}),
    redirect: "error",
    signal: AbortSignal.any([
      AbortSignal.timeout(3000),
      ...(signal ? [signal] : []),
    ]),
  });
  if (!res.ok) throw Error(service + " returned " + res.status);
  return res.json();
}
function localModel(model) {
  return (
    typeof model === "string" &&
    /^[\w][\w.:/-]{0,159}$/.test(model) &&
    !/(?:^|[-:/.])cloud(?:$|[:/.-])/i.test(model)
  );
}
function studioId(id) {
  return (
    typeof id === "string" &&
    /^[\p{L}\p{N}][\p{L}\p{N} ._+:()/-]{0,159}$/u.test(id)
  );
}
async function studioModel(request = fetch, signal) {
  const fail =
    "Load a vision model in MonstarX Studio and check its local API on " +
    endpoint("studio") +
    ".";
  const data = await get("studio", "/v1/models", request, signal).catch(() => {
    throw Error(fail);
  });
  const entry = data.data?.[0];
  if (entry?.owned_by !== "monstarx-studio" || !studioId(entry.id))
    throw Error(fail);
  if (entry.capabilities?.vision === false)
    throw Error(
      "This Studio model can’t see the screen. For Qwen4, choose 10 GB Memory Saver or turn it off.",
    );
  return entry.id;
}
async function verifyOllama(model, request = fetch, signal) {
  if (!localModel(model))
    throw Error("Choose a locally installed Ollama model.");
  const info = await get("ollama", "/api/show", request, signal, {
    model,
  }).catch(() => {
    throw Error(
      "Start Ollama and install " + model + " before sending a screenshot.",
    );
  });
  if (info.remote_host || info.remote_model)
    throw Error("Ollama cloud models are disabled in local mode.");
  if (!info.capabilities?.includes("vision"))
    throw Error("Choose an installed Ollama model with vision support.");
}
async function ready(name, request = fetch, signal) {
  const health = await get(name, "/health", request, signal).catch(() => null);
  if (
    health?.status !== "ok" ||
    (name === "minicpm" &&
      (health.engine !== "comni" || health.astradesk_local !== true))
  ) {
    throw Error(
      "Start " +
        (name === "minicpm"
          ? "Studio’s loopback-only MiniCPM server"
          : "whisper-server") +
        " on " +
        endpoint(name) +
        " first. See the local setup guide.",
    );
  }
}
// Only probe metadata when someone asks for a local recommendation. Listing
// tags alone cannot tell us whether a model is installed and vision-capable.
async function localSetup(request = fetch) {
  const [ollama, studio, speech] = await Promise.all([
    discover("ollama", request, false),
    discover("studio", request, false),
    whisperReady(request),
  ]);
  const preferred = ["qwen3-vl:2b-instruct", "qwen3-vl:4b-instruct"];
  const tags = [
    ...new Set([
      ...preferred.filter((id) => ollama.models.includes(id)),
      ...ollama.models,
    ]),
  ].slice(0, 4);
  const checked = await Promise.allSettled(
    tags.map((id) => verifyOllama(id, request)),
  );
  return {
    speech,
    ollama: tags.find((_, i) => checked[i].status === "fulfilled") || "",
    studio: studio.models[0] || "",
  };
}
function whisperReady(request) {
  return ready("whisper", request).then(
    () => true,
    () => false,
  );
}
async function discover(provider, request = fetch, checkSpeech = true) {
  if (!["ollama", "studio", "minicpm"].includes(provider))
    throw Error("Unknown local provider.");
  const speech = provider !== "minicpm" && checkSpeech && whisperReady(request);
  const result = { models: [], error: "" };
  try {
    if (provider === "studio") result.models = [await studioModel(request)];
    else if (provider === "ollama") {
      const list = await get("ollama", "/api/tags", request);
      result.models = (list.models || [])
        .filter((m) => localModel(m.name) && !m.remote_host && !m.remote_model)
        .map((m) => m.name);
      if (!result.models.length)
        result.error = "Install a local vision model in Ollama.";
    } else await ready("minicpm", request);
  } catch (e) {
    result.error =
      provider === "ollama"
        ? "Start Ollama to list installed models."
        : e.message;
  }
  return {
    ...result,
    speech: provider === "minicpm" ? !result.error : await speech,
  };
}
// Short utterances in these scripts are prone to homophones and romanization.
// Use nouns only. An echoed hint must never be an executable command.
const vocabulary = {
  ar: "الحاسوب، الآلة الحاسبة، المتصفح، البريد، الإعدادات، التقويم.",
  hi: "डेस्कटॉप, कैलकुलेटर, ब्राउज़र, ईमेल, सेटिंग्स, कैलेंडर।",
  ja: "デスクトップ、電卓、ブラウザ、メール、設定、カレンダー。",
  ko: "데스크톱, 계산기, 브라우저, 메일, 설정, 달력.",
};
async function transcribe(wav, request, signal, language) {
  const token = whisperLanguage(language);
  if (!token)
    throw Error(
      "Whisper has no speech model for this language. Type a command or choose another connection.",
    );
  const form = new FormData();
  form.append(
    "file",
    new Blob([Buffer.from(wav.split(",")[1], "base64")], { type: "audio/wav" }),
    "command.wav",
  );
  form.append("response_format", "json");
  form.append("temperature", "0");
  form.append("language", token);
  form.append("translate", "false");
  const hint = vocabulary[token];
  if (hint) form.append("prompt", hint);
  const res = await request(endpoint("whisper") + "/inference", {
    method: "POST",
    body: form,
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
  }).catch((error) => {
    if (error.message !== "fetch failed") throw error;
    throw Error(
      "Local Whisper disconnected. Restart whisper-server and try again.",
    );
  });
  if (!res.ok)
    throw Error("Local speech recognition failed. Check whisper-server.");
  const { text } = await res.json();
  if (typeof text !== "string") throw Error("Missing local transcript.");
  const trimmed = text
    .trim()
    .replace(/[.!?。]+$/u, "")
    .trim();
  if (hint && hint.replace(/[.。]+$/u, "") === trimmed) return "";
  return /^(?:\[.*\]|\(.*\)|♪.*|you|thank you|thanks for watching)$/i.test(
    trimmed,
  )
    ? ""
    : trimmed;
}
module.exports = {
  studioId,
  endpoint,
  localModel,
  ready,
  discover,
  localSetup,
  studioModel,
  verifyOllama,
  transcribe,
};
