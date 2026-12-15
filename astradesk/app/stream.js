// Live screen stream: a continuous frame feed instead of one screenshot
// per model round. Frames are only forwarded when they actually changed
// (hash differs) and no faster than the current fps, so a static screen
// costs nothing and a moving screen is seen as it happens. Pure: no
// Electron, no capture; the caller supplies frame bytes.
//
// Adaptive fps: the rate starts at the configured fps (default 10, the
// cap) and moves inside [minFps, maxFps]. Frames that change on every tick
// step the rate up toward maxFps; a screen that stays static for 2 s steps
// it down toward minFps, one step per tick. The poll loop that feeds the
// stream must tick at least as fast as maxFps or the cap is unreachable.
const DEFAULT_FPS = 10;
const DEFAULT_MAX_FPS = 10;
const DEFAULT_MIN_FPS = 1;
const STATIC_MS = 2000;

function frameHash(buffer) {
  // FNV-1a over a sample of the buffer: cheap, and a changed screen changes
  // the sample. Full-buffer hashing on every frame would cost more than it
  // saves at 1080p.
  let hash = 0x811c9dc5;
  const step = Math.max(1, Math.floor(buffer.length / 4096));
  for (let i = 0; i < buffer.length; i += step) {
    hash ^= buffer[i];
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16) + ":" + buffer.length;
}

function changed(previousHash, hash) {
  return previousHash !== hash;
}

// Largest scale (<=1) that fits the frame inside maxDim on its long edge.
function chooseScale(width, height, maxDim = 1440) {
  const long = Math.max(width, height);
  return long > maxDim ? maxDim / long : 1;
}

class FrameStream {
  constructor({
    fps = DEFAULT_FPS,
    maxFps = DEFAULT_MAX_FPS,
    minFps = DEFAULT_MIN_FPS,
    onFrame,
  } = {}) {
    this.maxFps = Math.max(1, Math.floor(maxFps) || DEFAULT_MAX_FPS);
    this.minFps = Math.max(
      1,
      Math.min(this.maxFps, Math.floor(minFps) || DEFAULT_MIN_FPS),
    );
    this.currentFps = Math.max(
      this.minFps,
      Math.min(this.maxFps, Math.floor(fps) || DEFAULT_FPS),
    );
    this.intervalMs = Math.max(100, Math.round(1000 / this.currentFps));
    this.onFrame = onFrame || null;
    this.lastHash = null;
    this.lastSentAt = 0;
    this.lastChangeAt = null;
    this.changeStreak = 0;
    this.sent = 0;
    this.skipped = 0;
  }
  // Current effective rate after adaptation.
  fps() {
    return this.currentFps;
  }
  _setFps(next) {
    this.currentFps = Math.max(
      this.minFps,
      Math.min(this.maxFps, Math.floor(next)),
    );
    this.intervalMs = Math.max(100, Math.round(1000 / this.currentFps));
  }
  // Adapt the rate from what this tick observed. `now` is injectable so
  // the adaptation is testable without timers.
  _adapt(didChange, now) {
    if (didChange) {
      this.lastChangeAt = now;
      this.changeStreak++;
      // Two changed ticks in a row means the screen is moving: step up.
      if (this.changeStreak >= 2 && this.currentFps < this.maxFps)
        this._setFps(this.currentFps + 1);
    } else {
      this.changeStreak = 0;
      // Static for 2 s: step down, one step per tick, toward minFps.
      if (
        this.lastChangeAt !== null &&
        now - this.lastChangeAt >= STATIC_MS &&
        this.currentFps > this.minFps
      )
        this._setFps(this.currentFps - 1);
    }
  }
  // Returns true when the frame was forwarded. `now` is injectable so the
  // fps gate is testable without timers.
  shouldSend(buffer, now = Date.now()) {
    if (!buffer || !buffer.length) return false;
    const hash = frameHash(buffer);
    const didChange = hash !== this.lastHash;
    this._adapt(didChange, now);
    if (!didChange) {
      this.skipped++;
      return false;
    }
    if (now - this.lastSentAt < this.intervalMs) {
      this.skipped++;
      return false;
    }
    this.lastHash = hash;
    this.lastSentAt = now;
    this.sent++;
    return true;
  }
  tick(buffer, now = Date.now()) {
    if (this.shouldSend(buffer, now)) {
      this.onFrame?.(buffer, now);
      return true;
    }
    return false;
  }
  stats() {
    return { sent: this.sent, skipped: this.skipped };
  }
}
module.exports = {
  frameHash,
  changed,
  chooseScale,
  FrameStream,
  DEFAULT_FPS,
  DEFAULT_MAX_FPS,
  DEFAULT_MIN_FPS,
  STATIC_MS,
};
