// Live screen stream: a continuous frame feed instead of one screenshot
// per model round. Frames are only forwarded when they actually changed
// (hash differs) and no faster than the configured fps, so a static screen
// costs nothing and a moving screen is seen as it happens. Pure: no
// Electron, no capture; the caller supplies frame bytes.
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
  constructor({ fps = 2, onFrame } = {}) {
    this.intervalMs = Math.max(100, Math.round(1000 / Math.max(1, fps)));
    this.onFrame = onFrame || null;
    this.lastHash = null;
    this.lastSentAt = 0;
    this.sent = 0;
    this.skipped = 0;
  }
  // Returns true when the frame was forwarded. `now` is injectable so the
  // fps gate is testable without timers.
  shouldSend(buffer, now = Date.now()) {
    if (!buffer || !buffer.length) return false;
    const hash = frameHash(buffer);
    if (hash === this.lastHash) {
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
module.exports = { frameHash, changed, chooseScale, FrameStream };
