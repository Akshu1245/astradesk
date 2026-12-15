const { LocalCommands, validate, tool } = require("./commands");
const { instructions } = require("./realtime");

const { Speech } = require("./speech");
const {
  endpoint,
  ready,
  studioModel,
  verifyOllama,
  transcribe,
} = require("./local-services");
const format = {
  type: "object",
  properties: {
    answer: {
      type: "string",
      description: "Brief final answer. Empty while acting.",
    },
    steps: { ...tool.parameters.properties.steps, minItems: 0 },
  },
  required: ["answer", "steps"],
  additionalProperties: false,
};

// A point request can only draw a label. Never turn a guessed position into a click.
function marker(content, text) {
  const match =
    /^\[\s*(?:\(\s*(\d{1,4})\s*,\s*(\d{1,4})\s*\)|(\d{1,4})\s*,\s*(\d{1,4}))\s*\]$/.exec(
      content.trim(),
    );
  if (!match) throw Error("I couldn’t locate that control.");
  return validate([
    {
      action: "label",
      text,
      x: Number(match[1] ?? match[3]),
      y: Number(match[2] ?? match[4]),
    },
  ]);
}

class LocalVision {
  constructor(_, callbacks, request = fetch) {
    Object.assign(this, callbacks);
    this.shortcuts ??= new LocalCommands();
    this.request = request;
    this.history = [];
    this.rate = 16000;
    this.speech = new Speech(
      () => {
        this.interrupt();
        this.status("Listening…");
      },
      (audio, pending) => this.ask(null, audio, pending),
      this.prepare,
      this.rate,
    );
    this.speech.useLocalTranscription((audio, signal) =>
      transcribe(audio, this.request, signal, this.language),
    );
  }
  voiceReady() {
    return ready("whisper", this.request);
  }
  audio(bytes) {
    this.speech.push(bytes);
  }
  async complete(messages, point, signal) {
    const studio = this.provider === "studio";
    const url = studio
      ? endpoint("studio") + "/v1/chat/completions"
      : endpoint("ollama") + "/api/chat";
    const common = { model: this.model, stream: false, messages };
    const body = studio
      ? {
          ...common,
          temperature: 0,
          max_tokens: point ? 80 : 384,
          chat_template_kwargs: { enable_thinking: false },
        }
      : {
          ...common,
          ...(point ? {} : { format }),
          // Thinking models (qwen3.5) would spend the token budget reasoning
          // and return no answer. Models without thinking accept false.
          think: false,
          options: { temperature: 0, num_predict: point ? 80 : 384 },
        };
    const response = await this.request(url, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.any([signal, AbortSignal.timeout(120000)]),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!response.ok)
      throw Error(
        (studio ? "MonstarX Studio" : "Ollama") +
          " returned " +
          response.status +
          ". Check your vision model and context length.",
      );
    const data = await response.json();
    const message = studio ? data.choices?.[0]?.message : data.message;
    if (typeof message?.content !== "string")
      throw Error("Missing local model response.");
    return message.content;
  }
  async ask(text, audio, pending) {
    this.round?.abort();
    const round = (this.round = pending?.controller ?? new AbortController());
    const { signal } = round;
    try {
      if (audio) {
        this.arm();
        this.status("Transcribing locally…");
        text = await this.speech.transcript(audio, signal, pending);
        if (signal.aborted) return;
        if (!text) return this.done("Listening…");
        const step = this.shortcuts.match(text, this.language);
        if (step) {
          // act() resolves a bare local click to the live cursor, then validates.
          const result = await this.act([step], true);
          if (signal.aborted) return;
          this.shortcuts.completed(step);
          this.done(result || "Done · " + text);
          return;
        }
      }
      const target =
        /^(?:point (?:to|at)|highlight) (?:the )?(.{1,160}?)\s*[.?]?$/i.exec(
          text.trim(),
        )?.[1];
      const studio = this.provider === "studio";
      const messages = target
        ? []
        : [
            {
              role: "system",
              content:
                instructions +
                ' Reply with JSON only, {"answer":"short final answer","steps":[]} or {"answer":"","steps":[{"action":"scroll","dy":600}]}. ' +
                (studio
                  ? "Follow this schema: " + JSON.stringify(format)
                  : "") +
                " Preferences: " +
                this.preferences,
            },
            ...this.history,
          ];
      for (let i = 0; i < 20; i++) {
        this.arm();
        this.status("Looking…");
        if (studio) {
          if ((await studioModel(this.request, signal)) !== this.model)
            throw Error(
              "The Studio model changed. Refresh your connection in Settings.",
            );
        } else await verifyOllama(this.model, this.request, signal);
        if (signal.aborted) return;
        const frame = await this.frame();
        if (signal.aborted) return;
        const prompt = target
          ? "Point to the center of the " +
            target +
            " in this screenshot. Return only one [x,y] pair, normalized from 0 to 1000 with origin at the top left. No explanation or markdown."
          : i
            ? "Here is the updated screen. Continue only if needed."
            : text;
        messages.push(
          studio
            ? {
                role: "user",
                content: [
                  { type: "image_url", image_url: { url: frame } },
                  { type: "text", text: prompt },
                ],
              }
            : { role: "user", content: prompt, images: [frame.split(",")[1]] },
        );
        this.status("Thinking locally…");
        const content = await this.complete(messages, !!target, signal);
        if (signal.aborted) return;
        if (target) {
          await this.act(marker(content, target));
          if (!signal.aborted) this.done("Marked · " + target);
          return;
        }
        let reply;
        try {
          reply = JSON.parse(content);
        } catch {
          throw Error(
            "The local model didn’t return valid JSON. Try a shorter request or a different model.",
          );
        }
        const { answer, steps } = reply ?? {};
        if (!Array.isArray(steps) || typeof answer !== "string")
          throw Error("Invalid model response.");
        if (!steps.length) {
          this.history = [
            ...this.history,
            { role: "user", content: text },
            { role: "assistant", content: answer },
          ].slice(-8);
          this.done(answer || "Done");
          return;
        }
        messages[messages.length - 1] = { role: "user", content: prompt };
        messages.push({ role: "assistant", content });
        const result = await this.act(validate(steps));
        if (signal.aborted) return;
        if (result) messages.push({ role: "user", content: result });
      }
      throw Error("Paused after 20 steps. Ask to continue.");
    } catch (e) {
      if (!signal.aborted)
        this.fail(
          e.message === "fetch failed"
            ? "Check your local server and try again."
            : e.message,
        );
    }
  }
  interrupt() {
    this.round?.abort();
    this.speech.reset();
    this.cancel();
  }
  close() {
    this.round?.abort();
    this.speech.reset();
    this.history = [];
  }
  fail(message) {
    this.close();
    this.error(message);
  }
}
module.exports = LocalVision;
