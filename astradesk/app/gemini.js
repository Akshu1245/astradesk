const WebSocket = require("ws");
const { isDeepStrictEqual } = require("node:util");
const { setTimeout: delay } = require("node:timers/promises");
const { validate, local } = require("./commands");
const { readLabel } = require("./pointing");
const { isLoud } = require("./speech");
const { google, router } = require("./gemini-wire");
const { liveModels } = require("./providers");

const jpeg = "data:image/jpeg;base64,";
const frameInterval = 1000;

// One capture at a time. Skip unchanged background frames.
// A tool result must never be paired with a frame taken before the action.
class ScreenStream {
  constructor(frame, send, error) {
    this.frame = frame;
    this.send = send;
    this.error = error;
    this.lastSent = -Infinity;
    this.controller = new AbortController();
  }
  close() {
    clearTimeout(this.timer);
    this.controller.abort();
    this.previous = null;
  }
  async update(inline = false) {
    const { signal } = this.controller;
    while (this.reading) await this.reading;
    if (signal.aborted) return;
    clearTimeout(this.timer);
    this.reading = this.capture(signal, inline);
    try {
      return await this.reading;
    } finally {
      this.reading = null;
      if (!signal.aborted && this.continuous)
        this.timer = setTimeout(
          () => this.update().catch(this.error),
          frameInterval,
        );
    }
  }
  async capture(signal, inline) {
    let frame = await this.frame(this.continuous);
    // Gemini's ordered content and tool responses accept an inline image.
    // This keeps a new observation tied to the exact request that needs it.
    if (inline && !signal.aborted) {
      if (!frame?.startsWith(jpeg))
        throw Error("Missing Gemini Live screen frame.");
      this.previous = frame;
      return frame.slice(jpeg.length);
    }
    if (signal.aborted || !frame || this.previous === frame) return;
    const wait = this.lastSent + frameInterval - performance.now();
    if (wait > 0) {
      // A just-completed action may still have the same view. In that case
      // we already returned above, without holding up the tool response.
      await delay(Math.ceil(wait), null, { signal }).catch(() => {});
      if (signal.aborted) return;
      frame = await this.frame(this.continuous);
    }
    if (signal.aborted || !frame || this.previous === frame) return;
    if (!frame.startsWith(jpeg))
      throw Error("Gemini Live needs a JPEG screen frame.");
    this.send(frame.slice(jpeg.length));
    this.lastSent = performance.now();
    this.previous = frame;
  }
}

class Gemini {
  constructor(key, callbacks, Socket = WebSocket) {
    Object.assign(this, callbacks);
    this.Socket = Socket;
    this.direct = this.provider === "gemini";
    if (!liveModels[this.provider]?.includes(this.model))
      throw Error("Choose a Gemini Live model in Settings.");
    if (
      !key ||
      (!this.direct && !key.startsWith("sk-or-")) ||
      (this.direct && key.startsWith("sk-"))
    )
      throw Error(
        this.direct
          ? "Add a Google Gemini API key in Settings."
          : "Add an OpenRouter API key in Settings.",
      );
    this.wire = (this.direct ? google : router)(
      key,
      this.model,
      this.preferences,
    );
    this.rate = this.wire.rate;
    this.seen = new Set();
  }
  async voiceReady() {
    await this.connect();
  }
  connect() {
    if (this.closed) return Promise.resolve();
    return (this.connection ??= this.open());
  }
  open(retry = true) {
    return new Promise((resolve, reject) => {
      const { url, headers } = this.wire;
      const ws = (this.ws = new this.Socket(url, {
        headers,
        perMessageDeflate: false,
        handshakeTimeout: 10000,
      }));
      const current = () => !this.closed && ws === this.ws;
      const fail = (message) => {
        if (!current()) return;
        if (this.ready) this.fail(message);
        else {
          reject(Error(message));
          this.disconnect();
        }
      };
      const setup = () => this.send(this.wire.setup(this.handle));
      this.finishConnect = resolve;
      this.timeout = setTimeout(
        () => fail("Gemini Live connection timed out."),
        15000,
      );
      ws.on("open", () => {
        if (current() && this.direct) setup();
      });
      ws.on("error", () =>
        fail("Gemini Live connection failed. Check your network and API key."),
      );
      ws.on("unexpected-response", (_, res) => {
        res.resume();
        if (!current()) return;
        if (retry && res.statusCode === 503) {
          // No session was established, so no input or action is replayed.
          this.finishConnect = null;
          this.disconnect();
          const retrying = delay(400).then(() =>
            this.closed || this.connection !== retrying
              ? undefined
              : this.open(false),
          );
          this.connection = retrying;
          resolve(retrying);
          return;
        }
        fail(
          {
            401: "Check your Gemini Live provider key.",
            402: "OpenRouter needs more credits.",
            403: "Check your API key and access to this Live model.",
            429: "Gemini Live rate limit reached. Try again shortly.",
            503: "Gemini Live is temporarily unavailable. Try again shortly.",
          }[res.statusCode] ||
            "Gemini Live refused the connection (" + res.statusCode + ").",
        );
      });
      ws.on("close", (code) =>
        fail(
          code === 1008 || code === 1007
            ? "Check your API key and access to " + this.model + "."
            : "Gemini Live disconnected. Start again to reconnect.",
        ),
      );
      ws.on("message", (data) => {
        if (!current()) return;
        let event;
        try {
          event = this.wire.read(JSON.parse(data));
        } catch {
          return fail("Invalid Gemini Live message.");
        }
        if (event.error)
          return fail(
            "Gemini Live request failed. Check model access and quota.",
          );
        if (event.setup) return setup();
        if (event.ready && !this.ready) {
          clearTimeout(this.timeout);
          this.ready = true;
          this.finishConnect = null;
          this.screen = new ScreenStream(
            this.frame,
            (data) => this.send(this.wire.image(data)),
            (e) => fail(e.message),
          );
          if (this.streaming) this.startVideo();
          resolve();
          return;
        }
        if (this.ready) this.receive(event).catch((e) => fail(e.message));
      });
    });
  }
  send(message) {
    if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(message));
  }
  startVideo() {
    const screen = this.screen;
    screen.continuous = true;
    screen.update().catch((e) => {
      if (screen === this.screen) this.fail(e.message);
    });
  }
  audio(bytes) {
    if (this.closed || !this.ready) return;
    const data = Buffer.from(bytes);
    if (data.length !== this.rate / 25) return;
    if (!this.streaming) {
      this.streaming = true;
      this.startVideo();
    }
    // Bound the backlog on a slow uplink. Acting on seconds-old input is unsafe.
    if (this.ws.bufferedAmount > 1024 * 1024)
      return this.fail("Gemini Live upload stalled. Check your connection.");
    this.send(this.wire.audio(data.toString("base64")));
    // OpenRouter can deliver speech_stopped without a speech_started event.
    // Cancel a running batch locally while the provider detects the new turn.
    if (!this.direct && this.turn) {
      this.loud = isLoud(data) ? this.loud + 1 : 0;
      if (this.loud >= 4) this.barge();
    }
  }
  begin() {
    this.turn?.controller.abort();
    const turn = (this.turn = {
      rounds: 0,
      reply: "",
      controller: new AbortController(),
    });
    this.loud = 0;
    this.arm();
    this.prepare?.();
    this.status("Thinking…");
    this.deadline(turn);
    return turn;
  }
  deadline(turn) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.turn === turn)
        this.fail("Gemini Live timed out. Start again to retry.");
    }, 30000);
  }
  async ask(text) {
    const turn = this.begin();
    await this.connect();
    if (this.turn !== turn) return;
    const data = await this.screen.update(this.direct);
    if (this.turn !== turn) return;
    if (!this.screen.previous?.startsWith(jpeg))
      throw Error("Gemini Live needs a JPEG screen frame.");
    this.expect(turn, text);
    for (const message of this.wire.text(text, data)) this.send(message);
  }
  // Only constrain the next tool call. A transcript never triggers input by itself.
  expect(turn, raw) {
    if (turn.rounds || typeof raw !== "string") return;
    const text = raw
      .trim()
      .replace(/[.!?]+$/, "")
      .trim();
    const step = local(text, this.language);
    turn.builtin =
      step?.action === "scroll" || /^press space$/i.test(text) ? step : null;
    turn.target = /^(?:point (?:at|to)|highlight) (?:the )?(.{1,120})$/i.exec(
      text,
    )?.[1];
    if (turn.target && this.screen?.previous) {
      turn.reading = this.findLabel(
        this.screen.previous,
        turn.target,
        turn.controller.signal,
      );
    }
  }
  findLabel(frame, text, signal) {
    return readLabel(frame, text, signal);
  }
  async receive(e) {
    if (e.resume) this.handle = e.resume.resumable ? e.resume.newHandle : null;
    if (e.renew) {
      this.renew = true;
      return this.renewIfIdle();
    }
    if (e.cost != null) this.cost?.(e.cost);
    if (e.started) this.speaking = true;
    if (
      e.started ||
      e.interrupted ||
      e.cancelled?.some((id) => this.turn?.pending?.has(id))
    ) {
      this.barge();
      return;
    }
    if (e.spoken && this.streaming) {
      this.speaking = false;
      if (!this.turn) this.begin();
    }
    const turn = this.turn;
    // Never let a frame, a greeting or a late response initiate desktop input.
    if (!turn) return;
    if (e.transcript && this.streaming) this.expect(turn, e.transcript);
    if (e.delta) {
      turn.reply += e.delta;
      this.status(turn.reply);
      // Audio playback can outlast the transcript by more than a second.
      if (!turn.previewed && !turn.rounds && turn.reply.trim()) {
        turn.previewed = true;
        this.preview?.(turn.reply);
      }
      this.deadline(turn);
    }
    if (e.calls?.length) return this.execute(turn, e.calls);
    if (e.done) {
      // Native NON_BLOCKING tools close the originating model turn before
      // generating a follow-up. The router folds the calls into response.done.
      if (turn.toolTurn) {
        turn.toolTurn = false;
        return;
      }
      if (turn.pending) return;
      turn.controller.abort();
      this.turn = null;
      clearTimeout(this.timer);
      this.done(turn.reply.trim() || "Done");
      this.renewIfIdle();
    }
  }
  renewIfIdle() {
    if (!this.renew || this.turn || this.speaking || this.closed) return;
    this.renew = false;
    this.disconnect();
    this.connect().catch((err) => this.fail(err.message));
  }
  async execute(turn, calls) {
    if (calls.every((c) => this.seen.has(c.id))) return;
    const single = !!(turn.builtin || turn.target);
    if (single && turn.pending) return;
    if (turn.pending || turn.rounds + calls.length > 20)
      throw Error("Paused. Ask to continue.");
    const ids = new Set();
    const batches = calls.map((c) => {
      if (
        c.name !== "desktop" ||
        typeof c.id !== "string" ||
        !c.id ||
        ids.has(c.id) ||
        this.seen.has(c.id)
      )
        throw Error("Invalid Gemini Live tool call.");
      ids.add(c.id);
      return validate(c.args?.steps);
    });
    if (!this.screen.previous)
      throw Error("Waiting for a screen image. Retry your request.");
    if (single) {
      const first = batches[0][0];
      if (turn.builtin) {
        if (first.action !== turn.builtin.action)
          throw Error("Action did not match the spoken command.");
        batches[0] = validate([turn.builtin]);
      } else if (!["label", "box"].includes(first.action)) {
        throw Error("A pointing request can only draw a marker.");
      } else batches[0] = [first];
    }
    // Live providers can retry an action with a new call ID before the
    // updated screen arrives. Don't apply an identical input twice.
    const repeat =
      batches.flat().some((s) => s.action !== "wait") &&
      isDeepStrictEqual(turn.previous, batches);
    if (repeat && turn.skipped) {
      this.turn = null;
      clearTimeout(this.timer);
      this.done("Paused a repeated action. Ask to continue.");
      this.renewIfIdle();
      return;
    }
    turn.previous = batches;
    turn.skipped = repeat;
    turn.pending = ids;
    turn.toolTurn = this.direct;
    turn.rounds += calls.length;
    for (const id of ids) this.seen.add(id);
    const results = [];
    try {
      for (const [i, steps] of batches.entries()) {
        const skip = repeat || (i > 0 && single);
        let input = steps;
        if (!skip && turn.target && turn.reading) {
          const point = await turn.reading;
          if (this.turn !== turn) return;
          if (point)
            input = validate([
              { action: "label", text: turn.target, ...point },
            ]);
        }
        const output = skip
          ? "This action already ran. The duplicate was skipped. Stop and wait for a new request."
          : await this.act(input);
        if (this.turn !== turn) return;
        results.push({
          id: calls[i].id,
          name: "desktop",
          response: { output: output || "Executed" },
        });
      }
      // The app already knows when an exact one-step request is complete.
      // Acknowledge it without asking the model to act or narrate again.
      if (single) {
        for (const message of this.wire.results(results, null, true))
          this.send(message);
        this.turn = null;
        turn.controller.abort();
        clearTimeout(this.timer);
        this.done(turn.target ? "Marked · " + turn.target : "Done");
        this.renewIfIdle();
        return;
      }
      this.arm();
      const data = await this.screen.update(this.direct);
      if (this.turn !== turn) return;
      turn.pending = null;
      this.deadline(turn);
      for (const message of this.wire.results(results, data))
        this.send(message);
    } catch (e) {
      if (this.turn === turn) throw e;
    }
  }
  barge() {
    if (!this.turn) return;
    this.turn.controller.abort();
    this.turn = null;
    clearTimeout(this.timer);
    this.cancel();
    this.done("Listening…");
  }
  interrupt() {
    this.turn?.controller.abort();
    this.cancel();
    if (this.turn || this.speaking) {
      this.turn = null;
      this.speaking = false;
      this.handle = null;
      this.disconnect();
      if (this.streaming) this.connect().catch((e) => this.fail(e.message));
    }
  }
  disconnect() {
    clearTimeout(this.timeout);
    clearTimeout(this.timer);
    this.screen?.close();
    this.screen = null;
    this.ready = false;
    this.connection = null;
    const ws = this.ws;
    this.ws = null;
    ws?.close();
    this.finishConnect?.();
    this.finishConnect = null;
  }
  close() {
    this.turn?.controller.abort();
    this.closed = true;
    this.turn = null;
    this.disconnect();
    this.handle = null;
  }
  fail(message) {
    if (this.closed) return;
    this.close();
    this.error(message);
  }
}
module.exports = { Gemini };
