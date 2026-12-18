// Stream watchdog + retry-once. Pure: no Electron, no timers owned here
// except through injectable `now` — the caller polls `check()` on its own
// interval, so the watchdog is testable without waiting.
//
// A live screen stream that silently stops is worse than one that fails
// loudly: the model keeps working from a stale frame. The watchdog
// restarts a stalled stream, counts restarts, and after MAX_RESTARTS
// gives up with an honest reason instead of restarting forever.
const STALL_MS = 3000;
const MAX_RESTARTS = 3;

class StreamWatchdog {
  constructor({ stallMs = STALL_MS, maxRestarts = MAX_RESTARTS } = {}) {
    this.stallMs = stallMs;
    this.maxRestarts = maxRestarts;
    this.lastTickAt = null;
    this.restarts = 0;
    this.dead = false;
  }
  tick(now = Date.now()) {
    this.lastTickAt = now;
  }
  // Returns "ok" | "restart" | "abort". `now` is injectable for tests.
  check(now = Date.now()) {
    if (this.dead) return "abort";
    if (this.lastTickAt == null) return "ok";
    if (now - this.lastTickAt < this.stallMs) return "ok";
    if (this.restarts >= this.maxRestarts) {
      this.dead = true;
      return "abort";
    }
    this.restarts++;
    this.lastTickAt = now;
    return "restart";
  }
  reset() {
    this.lastTickAt = null;
    this.restarts = 0;
    this.dead = false;
  }
}

// Retry once, then surface the real error. Used for a single frame
// capture: one transient capture failure is retried, a second failure is
// reported, never swallowed.
async function retryOnce(fn) {
  try {
    return await fn();
  } catch (e) {
    return fn();
  }
}

module.exports = { StreamWatchdog, STALL_MS, MAX_RESTARTS, retryOnce };
