// Vendored from robot-heads@0.4.0 (npm), MIT License (c) 2026 Fayaz
// Ahmed — https://github.com/fayazara/robot-heads. Regenerate with
// `node scripts/vendor-robot-head.js`. The React imports and the React
// component were removed; the canvas engine below is byte-faithful to
// dist/index.js, and a plain-JS mountRobotHead() is appended at the end.
// Do not hand-edit the engine: change the mount or re-vendor.
//
// MIT License
//
// Copyright (c) 2026 Fayaz Ahmed
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to
// permit persons to whom the Software is furnished to do so, subject to
// the following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
// IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
// CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
// TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
// SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
(function () {
const X = {
  /* radius of the rolled edge round the front and the back */
  bevel: 0.075,
  /* the shell's rim round the screen, then the rubber gasket */
  margin: 0.045,
  gasket: 0.022,
  /* how far the glass sits behind the face */
  recess: 0.03,
  earY: 0.03,
  /* the antenna: the stem's length and the ball's radius */
  stem: 0.2,
  ball: 0.052
}, B = {
  plate: X.bevel,
  hole: X.bevel + X.margin,
  glass: X.bevel + X.margin + X.gasket
};
function Vt(n, t, s) {
  const e = Math.cos(n), o = Math.sin(n), i = Math.cos(t), a = Math.sin(t), r = Math.cos(s), l = Math.sin(s), h = [e, o * a, o * i, 0, i, -a, -o, e * a, e * i];
  return [
    r * h[0] - l * h[3],
    r * h[1] - l * h[4],
    r * h[2] - l * h[5],
    l * h[0] + r * h[3],
    l * h[1] + r * h[4],
    l * h[2] + r * h[5],
    h[6],
    h[7],
    h[8]
  ];
}
function it(n, t, s, e) {
  return [n[0] * t + n[1] * s + n[2] * e, n[3] * t + n[4] * s + n[5] * e, n[6] * t + n[7] * s + n[8] * e];
}
const dn = (n, t, s) => {
  const e = Math.hypot(n, t, s) || 1;
  return [n / e, t / e, s / e];
}, Mt = Math.PI * 2;
function bt(n, t, s, e, o, i) {
  const a = t.map(([p, v]) => ({ x: p, y: v, t: Math.atan2(v, p) })).sort((p, v) => p.t - v.t), r = a.length, l = [];
  for (let p = 0; p < r; p++) {
    const v = a[p], E = a[(p + 1) % r];
    l.push(Math.atan2(-(E.x - v.x), E.y - v.y));
  }
  const h = a.map((p, v) => {
    if (r === 1) return { x: p.x, y: p.y, a0: -Math.PI, a1: Math.PI };
    let E = l[(v - 1 + r) % r], A = l[v];
    for (; A < E; ) A += Mt;
    return { x: p.x, y: p.y, a0: E, a1: A };
  }), c = (p, v) => {
    if (r === 1) return Math.hypot(p - a[0].x, v - a[0].y);
    let E = 1 / 0, A = !0;
    for (let T = 0; T < r; T++) {
      const $ = a[T], C = a[(T + 1) % r], k = C.x - $.x, O = C.y - $.y, K = p - $.x, _ = v - $.y, V = Math.max(0, Math.min(1, (K * k + _ * O) / (k * k + O * O)));
      E = Math.min(E, Math.hypot(K - k * V, _ - O * V)), k * _ - O * K < 0 && (A = !1);
    }
    return A ? -E : E;
  }, f = (p, v, E) => c(p, v) - (s - E), M = (p, v) => {
    const E = Math.max(5e-4, s - v);
    h.forEach((A, T) => {
      T === 0 && p.moveTo(A.x + E * Math.cos(A.a0), A.y + E * Math.sin(A.a0)), p.arc(A.x, A.y, E, A.a0, A.a1);
    }), p.closePath();
  };
  let u = 0, b = 0;
  for (const p of a)
    u = Math.max(u, Math.abs(p.x) + s), b = Math.max(b, Math.abs(p.y) + s);
  let w = 0, S = u + 0.1;
  for (let p = 0; p < 40; p++) {
    const v = (w + S) / 2;
    f(v, X.earY, 0) < 0 ? w = v : S = v;
  }
  const d = (p, v) => p.map((E, A) => {
    const T = E * Math.PI / 180, $ = h.find((C) => [T, T + Mt, T - Mt].some((k) => k >= C.a0 - 1e-6 && k <= C.a1 + 1e-6)) ?? h[0];
    return [$.x + Math.cos(T) * (s - v), $.y + Math.sin(T) * (s - v), 0.5 + A * 0.9];
  }), x = 2 * (u - B.glass), y = 2 * (b - B.glass), P = Math.min(Pn * x / 14, 0.65 * y / 10);
  return {
    name: n,
    r: s,
    depth: e,
    corners: h,
    hx: u,
    hy: b,
    pitch: P,
    earX: w - 8e-3,
    /* on the face: halfway between the lip round the hole and the rolled edge */
    screws: d(o, (B.hole - 0.018 + B.plate) / 2),
    /* on the back: inside the panel line */
    backScrews: d(i, B.plate + 0.07),
    sd: f,
    path: M
  };
}
const In = (n) => [0, 60, 120, 180, 240, 300].map((t) => [n * Math.cos(t * Math.PI / 180), n * Math.sin(t * Math.PI / 180)]), Pn = 0.6, Lt = [45, 135], Ht = [-135, -45, 45, 135], Wt = {
  rectangle: () => bt("rectangle", [[-0.29, -0.17], [0.29, -0.17], [0.29, 0.17], [-0.29, 0.17]], 0.21, 0.6, Lt, Ht),
  square: () => bt("square", [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]], 0.2, 0.6, Lt, Ht),
  circle: () => bt("circle", [[0, 0]], 0.46, 0.56, Lt, Ht),
  hexagon: () => bt("hexagon", In(0.35), 0.16, 0.58, [60, 120], [-120, -60, 60, 120])
}, Ut = /* @__PURE__ */ new Map();
function Jt(n) {
  let t = Ut.get(n);
  return t || (t = (Wt[n] ?? Wt.rectangle)(), Ut.set(n, t)), t;
}
function fn(n, t, s) {
  const e = new Float32Array(t.length / 4 * 3);
  for (let o = 0; o < t.length / 4; o++) {
    let i = 0, a = 0, r = 0;
    for (let l = 0; l < 4; l++) {
      const h = t[o * 4 + l] * 3;
      i += s[h], a += s[h + 1], r += s[h + 2];
    }
    e.set(dn(i, a, r), o * 3);
  }
  return { pos: new Float32Array(n), quads: new Uint16Array(t), normals: e };
}
function un(n, t, s = !0) {
  const e = [], o = s ? t : t - 1;
  for (let i = 0; i < n - 1; i++)
    for (let a = 0; a < o; a++) {
      const r = (a + 1) % t;
      e.push(i * t + a, i * t + r, (i + 1) * t + r, (i + 1) * t + a);
    }
  return e;
}
function En(n, t = 10) {
  const s = n.r, e = X.bevel, o = n.depth / 2, i = [];
  for (const h of n.corners) {
    const c = h.a1 - h.a0, f = Math.max(2, Math.ceil(c / (Math.PI / 2) * 14)), M = c >= Mt - 1e-6 ? f - 1 : f;
    for (let u = 0; u <= M; u++) {
      const b = h.a0 + u / f * c;
      i.push([h.x, h.y, Math.cos(b), Math.sin(b)]);
    }
  }
  const a = [];
  for (let h = t; h >= 0; h--) {
    const c = h / t * (Math.PI / 2);
    a.push([-o + e - e * Math.sin(c), e * (1 - Math.cos(c)), -c]);
  }
  for (let h = 0; h <= t; h++) {
    const c = h / t * (Math.PI / 2);
    a.push([o - e + e * Math.sin(c), e * (1 - Math.cos(c)), c]);
  }
  const r = [], l = [];
  for (const [h, c, f] of a)
    for (const [M, u, b, w] of i)
      r.push(M + (s - c) * b, u + (s - c) * w, h), l.push(b * Math.cos(f), w * Math.cos(f), Math.sin(f));
  return fn(r, un(a.length, i.length), l);
}
function Tt(n, t, s, e = 36) {
  const o = Math.abs(s[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], i = dn(s[1] * o[2] - s[2] * o[1], s[2] * o[0] - s[0] * o[2], s[0] * o[1] - s[1] * o[0]), a = [], r = [];
  for (let l = 0; l < n.length; l++) {
    const [h, c] = n[l], f = n[Math.max(0, l - 1)], M = n[Math.min(n.length - 1, l + 1)], u = M[0] - f[0], b = M[1] - f[1], w = Math.hypot(u, b) || 1, S = b / w, d = -u / w;
    for (let x = 0; x < e; x++) {
      const y = x / e * Mt, P = Math.cos(y) * o[0] + Math.sin(y) * i[0], p = Math.cos(y) * o[1] + Math.sin(y) * i[1], v = Math.cos(y) * o[2] + Math.sin(y) * i[2];
      a.push(t[0] + s[0] * c + h * P, t[1] + s[1] * c + h * p, t[2] + s[2] * c + h * v), r.push(P * S + s[0] * d, p * S + s[1] * d, v * S + s[2] * d);
    }
  }
  return fn(a, un(n.length, e), r);
}
const zt = [
  [0.06, -0.012],
  [0.068, 0],
  [0.074, 6e-3],
  [0.08, 0.018],
  [0.084, 0.032],
  [0.084, 0.048],
  [0.079, 0.06],
  [0.068, 0.07],
  [0.052, 0.077],
  [0.032, 0.081],
  [0.014, 0.083],
  [0, 0.0835]
], Ln = [
  [0.05, -0.012],
  [0.052, 6e-3],
  [0.05, 0.016],
  [0.042, 0.024],
  [0.026, 0.029],
  [0.014, 0.031],
  [0, 0.032]
], Qt = /* @__PURE__ */ new Map();
function Hn(n) {
  let t = Qt.get(n.name);
  return t || (t = {
    body: En(n),
    earL: Tt(zt, [-n.earX, X.earY, 0], [-1, 0, 0]),
    earR: Tt(zt, [n.earX, X.earY, 0], [1, 0, 0]),
    collar: Tt(Ln, [0, -n.hy, 0], [0, -1, 0], 16)
  }, Qt.set(n.name, t)), t;
}
class rt {
  constructor(t = 0) {
    this.x = 0, this.v = 0, this.x = t;
  }
  step(t, s, e, o) {
    const i = e * Math.PI * 2;
    this.v += (i * i * (t - this.x) - 2 * o * i * this.v) * s, this.x += this.v * s;
  }
}
function Tn(n) {
  let t = Math.floor(n * 4294967295) >>> 0 || 1;
  return () => {
    t = t + 1831565813 >>> 0;
    let s = t;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296;
  };
}
const J = (n, t, s) => Math.min(s, Math.max(t, n)), $n = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, $t = 0.11;
class On {
  constructor(t, s) {
    this.switched = 10, this.age = 0, this.time = 0, this.since = 0, this.pose = { yaw: 0, pitch: 0, roll: 0, x: 0, lift: 0, sx: 1, sy: 1, antennaX: 0, antennaZ: 0 }, this.pointer = null, this.yaw = new rt(), this.pitch = new rt(), this.roll = new rt(), this.sway = new rt(), this.squash = new rt(), this.antX = new rt(), this.antZ = new rt(), this.lastV = { roll: 0, pitch: 0, sway: 0 }, this.jump = null, this.lookAt = { yaw: 0, pitch: 0, x: 0, y: 0 }, this.nextLook = 0.6, this.nextBlink = 1.5, this.blinkAge = -1, this.nextHop = 8, this.nextSide = 4, this.reactUntil = -1, this.nextNod = 2.5, this.random = Tn(t), this.state = this.shown = this.previous = s, this.face = { lookX: 0, lookY: 0, blink: 0, time: 0, side: 1, seed: t }, this.nextBlink = 1 + this.random() * 3, this.nextHop = 6 + this.random() * 6;
  }
  setState(t) {
    t !== this.state && (this.state = t, this.since = 0, this.nextLook = 0, this.nextHop = this.time + (t === "happy" ? 0.2 : 3 + this.random() * 4), t === "happy" && this.hop(0.22, 1));
  }
  /** A click: a hop with a full turn and a happy face. */
  poke() {
    this.hop(0.24, this.random() < 0.5 ? 1 : -1), this.reactUntil = this.time + 1.6;
  }
  hop(t, s) {
    this.jump || (this.jump = { age: 0, height: t, spin: s, lean: (this.random() - 0.5) * 0.3, air: 0.42 + t * 0.45, landed: !1 });
  }
  update(t) {
    if (!(t > 0)) return;
    const s = Math.max(1, Math.ceil(t / (1 / 120)));
    for (let e = 0; e < s; e++) this.step(t / s);
  }
  step(t) {
    this.time += t, this.since += t, this.age += t, this.switched += t;
    const s = this.time, e = this.random, o = s < this.reactUntil ? "happy" : this.state;
    o !== this.shown && (this.previous = this.shown, this.shown = o, this.switched = 0);
    let i = 0, a = 0, r = 0, l = 0, h = Math.sin(s * 1.9) * 8e-3, c = 0, f = 0, M = 1.3, u = 0.62, b = 0;
    const w = this.pointer, S = w && (this.state === "idle" || this.state === "listening" || this.state === "happy" || this.state === "speaking");
    switch (s > this.nextLook && (this.lookAt = {
      yaw: (e() - 0.5) * 0.75,
      pitch: (e() - 0.5) * 0.24,
      x: 0,
      y: 0
    }, this.lookAt.x = J(Math.round(this.lookAt.yaw * 5), -2, 2), this.lookAt.y = e() < 0.3 ? -1 : e() < 0.2 ? 1 : 0, this.nextLook = s + 1.4 + e() * 2.6), this.state) {
      case "idle":
        i = this.lookAt.yaw, a = this.lookAt.pitch, r = -this.lookAt.yaw * 0.16, c = this.lookAt.x, f = this.lookAt.y, s > this.nextHop && (this.hop(0.15 + e() * 0.07, e() < 0.35 ? e() < 0.5 ? 1 : -1 : 0), this.nextHop = s + 7 + e() * 7);
        break;
      case "thinking": {
        s > this.nextSide && (this.face.side = -this.face.side, this.nextSide = s + 3 + e() * 2);
        const k = this.face.side;
        i = 0.24 * k + Math.sin(s * 0.9) * 0.05, a = 0.17 + Math.sin(s * 1.3) * 0.03, r = -0.13 * k, M = 0.9;
        break;
      }
      case "searching": {
        const k = s * 1.6;
        i = Math.sin(k) * 0.55, a = -0.04 + Math.sin(k * 2) * 0.04, r = Math.sin(k) * -0.06, c = J(Math.sin(k + 0.4) * 3, -3, 3), M = 2.2, u = 0.8;
        break;
      }
      case "listening": {
        i = -0.14, a = 0.02, r = 0.17, s > this.nextNod && (this.pitch.v -= 0.9, this.nextNod = s + 2 + e() * 2.5);
        break;
      }
      case "speaking":
        i = Math.sin(s * 0.7) * 0.12, a = 0.03 + Math.sin(s * 6.3) * 0.025 * (0.5 + 0.5 * Math.sin(s * 2.1)), r = Math.sin(s * 0.9) * 0.05, h += Math.abs(Math.sin(s * 6.3)) * 0.01, M = 1.8;
        break;
      case "working":
        i = Math.sin(s * 0.8) * 0.08, a = -0.16, r = Math.sin(s * 0.5) * 0.04, h += Math.abs(Math.sin(s * 7)) * 0.012, s > this.nextHop && (this.hop(0.2, e() < 0.5 ? 1 : -1), this.nextHop = s + 5 + e() * 3);
        break;
      case "happy":
        i = Math.sin(s * 2.2) * 0.18, r = Math.sin(s * 4.4) * 0.12, a = 0.08, s > this.nextHop && (this.hop(0.17, e() < 0.34 ? e() < 0.5 ? 1 : -1 : 0), this.nextHop = s + 1.05 + e() * 0.4);
        break;
      case "error": {
        const k = s % 2.4 / 0.7;
        b = k < 1 ? Math.sin(k * Math.PI * 7) * 0.22 * (1 - k) : 0, a = -0.06, r = -0.05, M = 1.6;
        break;
      }
      case "sleeping":
        a = -0.34, r = 0.13, i = 0.06, h = Math.sin(s * 1.15) * 0.016, M = 0.55, u = 0.9, s > this.nextNod && (this.pitch.v -= 0.5, this.nextNod = s + 5 + e() * 4);
        break;
    }
    S && w && (i = J(w.x / 260, -1, 1) * 0.55, a = -J(w.y / 260, -1, 1) * 0.32, r = -i * 0.12 + (this.state === "listening" ? 0.12 : 0), c = J(w.x / 120, -2.4, 2.4), f = J(w.y / 160, -1.4, 1.4)), this.yaw.step(i, t, M, u), this.pitch.step(a, t, M, u), this.roll.step(r, t, M, u), this.sway.step(l, t, 1.2, 0.7);
    let d = 0, x = 0, y = 0, P = 0;
    const p = this.jump;
    if (p)
      if (p.age += t, p.age < $t)
        P = 0.14;
      else {
        const k = (p.age - $t) / p.air;
        k < 1 ? (k < 0.06 && this.squash.x > 0.05 && (this.squash.v = -2.6, this.antZ.v -= 3), d = 4 * p.height * k * (1 - k), x = p.spin * Math.PI * 2 * $n(J(k * 1.08, 0, 1)), y = p.lean * Math.sin(k * Math.PI), P = k < 0.5 ? -0.05 : 0) : p.landed ? p.age - $t - p.air > 0.35 && (this.jump = null) : (p.landed = !0, this.squash.v += 3.2, this.antX.v += (e() < 0.5 ? -1 : 1) * (2.5 + e() * 2), this.antZ.v += 3.5);
      }
    this.squash.step(P, t, 3.2, 0.32), s > this.nextBlink && (this.blinkAge = 0, this.nextBlink = s + 2.2 + e() * 3.5, e() < 0.2 && (this.nextBlink = s + 0.35));
    let v = 0;
    this.blinkAge >= 0 && (this.blinkAge += t, v = Math.sin(J(this.blinkAge / 0.17, 0, 1) * Math.PI), this.blinkAge > 0.17 && (this.blinkAge = -1));
    const E = (this.roll.v - this.lastV.roll) / t, A = (this.pitch.v - this.lastV.pitch) / t, T = (this.sway.v - this.lastV.sway) / t;
    this.lastV = { roll: this.roll.v, pitch: this.pitch.v, sway: this.sway.v };
    const $ = 2.3;
    this.antX.v -= (E * 0.05 + T * 0.3) * t * 6, this.antZ.v -= A * 0.05 * t * 6, this.antX.step(0, t, $, 0.09), this.antZ.step(0, t, $, 0.09), this.antX.x = J(this.antX.x, -0.7, 0.7), this.antZ.x = J(this.antZ.x, -0.7, 0.7);
    const C = this.squash.x;
    this.pose = {
      yaw: this.yaw.x + x + b,
      pitch: this.pitch.x,
      roll: this.roll.x + y,
      x: this.sway.x,
      lift: d + h,
      sx: 1 + C * 0.55,
      sy: 1 - C,
      antennaX: this.antX.x,
      antennaZ: this.antZ.x
    }, this.face.lookX = c, this.face.lookY = f, this.face.blink = this.state === "sleeping" ? 0 : v, this.face.time = this.since;
  }
}
const pn = { yaw: 0, pitch: 0, roll: 0, x: 0, lift: 0, sx: 1, sy: 1, antennaX: 0, antennaZ: 0 };
function Xn(n) {
  const t = pn;
  switch (n) {
    case "thinking":
      return { ...t, yaw: 0.24, pitch: 0.17, roll: -0.13 };
    case "searching":
      return { ...t, yaw: 0.3, roll: -0.04 };
    case "listening":
      return { ...t, yaw: -0.14, pitch: 0.02, roll: 0.17 };
    case "working":
      return { ...t, pitch: -0.16 };
    case "happy":
      return { ...t, pitch: 0.08, roll: 0.06 };
    case "error":
      return { ...t, pitch: -0.06, roll: -0.05 };
    case "sleeping":
      return { ...t, pitch: -0.34, roll: 0.13, yaw: 0.06 };
    default:
      return { ...t, yaw: -0.18, pitch: 0.04, roll: 0.03 };
  }
}
const nt = 22, et = 14;
function wt(n, t) {
  const s = nt + 2 * Math.max(0, Math.ceil((n - nt) / 2)), e = et + 2 * Math.max(0, Math.ceil((t - et) / 2));
  return { v: new Float32Array(s * e), cols: s, rows: e, ox: (s - nt) / 2, oy: (e - et) / 2 };
}
const D = (n, t, s, e) => {
  const o = t + n.ox, i = s + n.oy;
  if (o < 0 || i < 0 || o >= n.cols || i >= n.rows) return;
  const a = i * n.cols + o;
  e > n.v[a] && (n.v[a] = e);
}, lt = (n, t, s, e, o, i) => {
  for (let a = s; a < s + o; a++) for (let r = t; r < t + e; r++) D(n, r, a, i);
}, st = (n, t, s, e, o) => {
  e.forEach((i, a) => {
    for (let r = 0; r < i.length; r++)
      i[r] === "#" ? D(n, t + r, s + a, o) : i[r] === "+" && D(n, t + r, s + a, o * 0.5);
  });
}, St = 6, xt = 13, Yt = 5;
function pt(n, t, s = 4, e = 1, o = 0, i = 0) {
  const a = Math.round(t.lookX), r = Math.round(t.lookY) + o, l = Math.max(1, Math.round(s - (s - 1) * t.blink)), h = Yt + Math.floor((4 - s) / 2) + r + Math.floor((s - l) / 2);
  for (const c of [St, xt])
    i > 0 && l > 1 ? (lt(n, c + a, h, 3, 1, e * (1 - i)), lt(n, c + a, h + 1, 3, l - 1, e)) : lt(n, c + a, h, 3, l, e);
}
const Ft = (n) => 0.5 + 0.25 * Math.sin(n * 1.7) + 0.15 * Math.sin(n * 3.1 + 1.3) + 0.1 * Math.sin(n * 5.3 + 4.1), tn = ["..#..", ".#.#.", "#...#"], nn = ["#...#", ".#.#.", "..#..", ".#.#.", "#...#"], jn = ["####", "..#.", ".#..", "####"], Nn = ["###", ".#.", "###"], Ot = {
  idle(n, t) {
    pt(n, t);
  },
  thinking(n, t) {
    const s = t.side > 0 ? 1 : -1, e = (a, r) => s > 0 ? a : nt - a - r, o = Math.sin(t.time * 2.2) > 0.6 ? -1 : 0, i = Math.round(Math.sin(t.time * 0.7) * 0.6);
    st(n, e(13 + i, 5), 1 + o, [".###.", "#...#"], 0.8), lt(n, e(14 + i, 3), 4, 3, 4, 1), st(n, e(6 + i, 4), 2, s > 0 ? ["#...", ".###"] : ["...#", "###."], 0.8), lt(n, e(7 + i, 3), 5, 3, 2, 1), st(n, e(8, 5), 10, s > 0 ? ["...##", "###.."] : ["##...", "..###"], 0.85);
  },
  searching(n, t) {
    pt(n, t);
    const s = -n.ox, e = nt - 1 + n.ox, o = s + (Math.sin(t.time * 1.6 + 0.4) * 0.5 + 0.5) * (e - s), i = Math.cos(t.time * 1.6 + 0.4) > 0 ? -1 : 1;
    for (let a = 0; a < 5; a++) {
      const r = Math.round(o + i * a), l = 0.32 * (1 - a / 5);
      for (let h = -n.oy; h < et + n.oy; h++) D(n, r, h, l);
    }
  },
  listening(n, t) {
    pt(n, t, 4, 1, -1);
    for (let s = 0; s < 12; s++) {
      const e = 1 - Math.abs(s - 5.5) / 7, o = Ft(t.time * 7 + s * 1.9 + t.seed * 10) * e, i = Math.max(1, Math.round(o * 4));
      for (let a = 0; a < i; a++) D(n, 5 + s, 12 - a, 0.75 - a * 0.12);
    }
  },
  speaking(n, t) {
    pt(n, t, 4, 1, -1);
    const s = Math.max(0, Math.sin(t.time * 2.1) * 0.5 + Math.sin(t.time * 3.7 + 1) * 0.5);
    for (let e = 0; e < 8; e++) {
      const o = 1 - Math.abs(e - 3.5) / 5, i = Ft(t.time * 11 + e * 0.9) * o * (0.35 + s), a = i > 0.55 ? 3 : i > 0.28 ? 2 : 1, r = a === 3 ? 10 : 11, l = a === 3 ? 3 : a === 2 ? 2 : 1;
      lt(n, 7 + e, r, 1, l, 1);
    }
  },
  working(n, t) {
    pt(n, { ...t, lookY: t.lookY + 1 }, 2, 1, 0);
    const s = t.time / 2.6 % 1, e = Math.round(s * 12);
    for (let o = 0; o < 12; o++) D(n, 5 + o, 11, o < e ? 0.95 : 0.16);
    D(n, 4, 11, 0.4), D(n, 17, 11, 0.4);
  },
  happy(n, t) {
    const s = Math.round(Math.max(0, Math.sin(t.time * 5.6)) * -1);
    st(n, St - 1, Yt + s, tn, 1), st(n, xt - 1, Yt + s, tn, 1), st(n, 7, 10 + s, ["#......#", ".######."], 0.9);
  },
  error(n, t) {
    const s = Math.sin(t.time * 7) > -0.6 ? 1 : 0.55;
    st(n, St - 1, 4, nn, s), st(n, xt - 1, 4, nn, s);
    for (let e = 0; e < 8; e++) D(n, 7 + e, e % 2 ? 11 : 12, 0.8);
  },
  sleeping(n, t) {
    for (const s of [St, xt])
      D(n, s - 1, 7, 0.32), lt(n, s, 8, 3, 1, 0.42), D(n, s + 3, 7, 0.32);
    for (const [s, e] of [[0, !0], [1.1, !1]]) {
      const o = (t.time + s) / 2.2 % 1, i = Math.sin(o * Math.PI) * 0.6, a = Math.round(5 - o * 5), r = 16 + Math.round(o * 2);
      st(n, r, a, e ? jn : Nn, i);
    }
  }
}, sn = (n) => () => n, Xt = {
  idle: { screen: null, ball: [255, 250, 240], pulse: (n) => 0.75 + 0.1 * Math.sin(n * 1.4) },
  thinking: { screen: null, ball: [255, 184, 64], pulse: (n) => 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(n * 4.2)) },
  searching: { screen: null, ball: [90, 220, 255], pulse: (n) => n * 2.4 % 1 < 0.18 ? 1 : 0.25 },
  listening: { screen: null, ball: [96, 255, 150], pulse: sn(0.95) },
  speaking: { screen: null, ball: [255, 250, 240], pulse: (n) => 0.55 + 0.45 * Ft(n * 11) },
  working: { screen: null, ball: [110, 160, 255], pulse: (n) => n * 1.7 % 1 < 0.5 ? 1 : 0.35 },
  happy: { screen: null, ball: [255, 130, 200], pulse: (n) => 0.8 + 0.2 * Math.sin(n * 8) },
  error: { screen: [255, 70, 64], ball: [255, 60, 50], pulse: (n) => n * 3 % 1 < 0.5 ? 1 : 0.15 },
  sleeping: { screen: null, ball: [255, 250, 240], pulse: sn(0) }
}, It = (n, t, s) => {
  const e = Math.hypot(n, t, s);
  return [n / e, t / e, s / e];
}, j = It(-0.5, -0.78, 0.62), jt = It(0.85, 0.15, 0.5), Nt = It(0.55, -0.55, -0.62), qt = It(j[0], j[1], j[2] + 1), ht = (n, t, s) => {
  const e = Math.min(1, Math.max(0, (s - n) / (t - n)));
  return e * e * (3 - 2 * e);
};
function qn(n, t, s) {
  const e = -t, o = 0.05 + 0.12 * ht(-0.25, 0.3, e), i = 1.1 * ht(0.42, 0.78, e) * ht(-0.9, -0.2, s - 0.6 * Math.abs(n)), a = 2.6 * ht(0.86, 0.97, n * j[0] + t * j[1] + s * j[2]), r = 0.5 * ht(0.6, 0.85, -n) * ht(-0.35, 0.05, e) * (1 - ht(0.2, 0.5, e));
  return o + i + a + r;
}
const Gt = (n) => Math.pow(n / 255, 2.2);
function en(n) {
  return [Gt(n[0]), Gt(n[1]), Gt(n[2])];
}
function ft(n) {
  const t = n * (2.51 * n + 0.03) / (n * (2.43 * n + 0.59) + 0.14);
  return Math.round(255 * Math.pow(Math.min(1, Math.max(0, t)), 1 / 2.2));
}
function Mn(n, t, s, e, o = [0, 0, 0]) {
  const i = t * j[0] + s * j[1] + e * j[2], a = Math.max(0, (i + 0.12) / 1.12), r = Math.max(0, t * jt[0] + s * jt[1] + e * jt[2]), l = 0.5 - 0.5 * s, h = Math.max(0, e), c = n.f0 + (1 - n.f0) * Math.pow(1 - h, 5), f = 2 * h * t, M = 2 * h * s, u = 2 * h * e - 1, b = qn(f, M, u) * c, w = n.spec * Math.pow(Math.max(0, t * qt[0] + s * qt[1] + e * qt[2]), n.shininess), S = Math.max(0, t * Nt[0] + s * Nt[1] + e * Nt[2]), d = n.rim * S * S * Math.pow(1 - h, 1.6), x = 0.05 + 0.1 * l + 1.25 * a + 0.16 * r;
  for (let y = 0; y < 3; y++) {
    const P = n.albedo[y], p = 1 - n.metal + n.metal * P * 2.2, v = y === 0 ? 0.62 : y === 1 ? 0.78 : 1;
    o[y] = P * x * (1 - c * 0.6) + (b + w) * p + d * v * (0.35 + P);
  }
  return o;
}
function gn(n, t = 1) {
  return t >= 1 ? `rgb(${ft(n[0])},${ft(n[1])},${ft(n[2])})` : `rgba(${ft(n[0])},${ft(n[1])},${ft(n[2])},${t})`;
}
function on(n, t, s, e) {
  return gn(Mn(n, t, s, e));
}
const tt = (n, t) => {
  const s = document.createElement("canvas");
  return s.width = Math.max(1, Math.ceil(n)), s.height = Math.max(1, Math.ceil(t)), s;
}, Ct = (n, t, s) => {
  const e = Math.min(1, Math.max(0, (s - n) / (t - n)));
  return e * e * (3 - 2 * e);
}, Rt = (n, t) => {
  let s = Math.imul(n, 374761393) + Math.imul(t, 668265263);
  return s = Math.imul(s ^ s >>> 13, 1274126177), ((s ^ s >>> 16) >>> 0) / 4294967296;
}, kt = (() => {
  const n = Math.hypot(j[0], j[1], j[2] + 1);
  return [j[0] / n, j[1] / n, (j[2] + 1) / n];
})(), z = { antenna: 0.028 + X.stem + X.ball * 1.8, knob: 0.035, ear: 0.105, glow: 0.18, hop: 0.3, overshoot: 0.13, shadow: 0.22, side: 0.12 }, Gn = 0.05;
function Bn(n, t, s) {
  const e = t ? z.antenna : z.knob, o = 2 * n.hy + e, i = 2 * (n.earX + z.ear), a = s * (1 - 2 * Gn), r = Math.min(a / o, a / i), l = (s - o * r) / 2, h = l + (n.hy + e) * r, c = (t ? z.glow + z.hop : z.hop + z.overshoot) * r, f = h + (n.hy + z.shadow) * r, M = s / 2 + (n.earX + z.ear + z.side) * r, u = Math.ceil(Math.max(0, c - l) + 1), b = Math.ceil(Math.max(0, f - s) + 1), w = Math.ceil(Math.max(0, M - s) + 1);
  return { box: s, padTop: u, padBottom: b, padSide: w, unit: r, cx: w + s / 2, cy: u + h };
}
const an = 0.035, Zt = (n) => ({ hx: n.hx - B.glass, hy: n.hy - B.glass });
function _t(n) {
  const t = Zt(n);
  return {
    hx: Math.max(t.hx, nt / 2 * n.pitch) + an,
    hy: Math.max(t.hy, et / 2 * n.pitch) + an
  };
}
const yn = (n) => ({ hx: n.hx - B.plate, hy: n.hy - B.plate });
function mn(n, t, s) {
  const e = yn(n), o = Math.ceil(e.hx * 2 * t), i = Math.ceil(e.hy * 2 * t), a = tt(o, i), r = a.getContext("2d"), l = r.createImageData(a.width, a.height), h = l.data, c = e.hx * 2 / a.width;
  for (let f = 0; f < a.height; f++) {
    const M = -e.hy + (f + 0.5) * c;
    for (let u = 0; u < a.width; u++) {
      const b = -e.hx + (u + 0.5) * c, w = n.sd(b, M, B.plate), S = Math.min(1, Math.max(0, 0.5 - w / c));
      if (S <= 0) continue;
      const d = s(b, M, c, u, f), x = (f * a.width + u) * 4, y = Math.min(1, Math.abs(d)) * S, P = d > 0 ? 255 : 0;
      h[x] = h[x + 1] = h[x + 2] = P, h[x + 3] = Math.round(y * 255);
    }
  }
  return r.putImageData(l, 0, 0), a;
}
function gt(n, t, s, e = 0.55, o = 36) {
  const i = Math.hypot(n, t, s);
  n /= i, t /= i, s /= i;
  const a = (n * j[0] + t * j[1] + s * j[2] - j[2]) * 0.95, r = e * Math.pow(Math.max(0, n * kt[0] + t * kt[1] + s * kt[2]), o);
  return a + r - e * Math.pow(kt[2], o);
}
function At(n, t, s) {
  const o = n(t + 15e-4, s) - n(t - 15e-4, s), i = n(t, s + 15e-4) - n(t, s - 15e-4), a = Math.hypot(o, i) || 1;
  return [o / a, i / a];
}
function bn(n, t, s, e, o) {
  const a = n - s, r = t - e, l = Math.hypot(a, r);
  if (l > 0.013 + 6e-3) return null;
  if (l > 0.013) return -0.5 * (1 - (l - 0.013) / 6e-3);
  const h = Math.sqrt(Math.max(0, 1 - (l / 0.013) ** 2)) + 0.6;
  let c = gt(a / 0.013, r / 0.013, h, 0.9, 30) * 1.3 + 0.08;
  const f = Math.cos(o), M = Math.sin(o);
  return Math.abs(a * -M + r * f) < 26e-4 && l < 0.013 * 0.8 && (c = -0.65), c;
}
function Yn(n, t) {
  const e = (a, r) => n.sd(a, r, B.hole), o = (a, r) => n.sd(a, r, B.glass), i = n.screws;
  return mn(n, t, (a, r, l, h, c) => {
    const f = (Rt(h, c) - 0.5) * 0.07;
    for (const [S, d, x] of i) {
      const y = bn(a, r, S, d, x);
      if (y !== null) return y;
    }
    const M = e(a, r);
    if (M >= 0) {
      if (M < 0.018) {
        const [S, d] = At(e, a, r), x = 1 - M / 0.018, y = x * x * 1.25;
        return gt(-S * Math.sin(y), -d * Math.sin(y), Math.cos(y)) + f;
      }
      return f;
    }
    const u = o(a, r);
    if (u >= 0) {
      const S = u / X.gasket, [d, x] = At(o, a, r), y = (S - 0.45) * 2.2;
      return gt(d * Math.sin(y), x * Math.sin(y), Math.cos(y), 0.22, 14) * 0.7 + f * 0.4;
    }
    const b = 0.05;
    return -(0.5 * Ct(-0.012, 0.012, o(a - j[0] * b, r - j[1] * b)) + 0.32 * Math.exp(u / 0.014));
  });
}
function Fn(n, t) {
  const s = [-0.12, -0.065, -0.01, 0.045, 0.1], e = (i, a) => n.sd(i, a, B.plate + 0.04), o = n.backScrews;
  return mn(n, t, (i, a, r, l, h) => {
    const c = (Rt(l, h) - 0.5) * 0.07;
    for (const [M, u, b] of o) {
      const w = bn(i, a, M, u, b);
      if (w !== null) return w;
    }
    const f = e(i, a);
    if (Math.abs(f) < 6e-3) {
      const [M, u] = At(e, i, a), b = f / 6e-3 * 1.1;
      return gt(-M * Math.sin(b), -u * Math.sin(b), Math.cos(b)) * 0.9 - 0.18;
    }
    for (const M of s) {
      const u = (w, S) => Math.hypot(Math.max(0, Math.abs(w) - 0.196), S - M) - 0.014, b = u(i, a);
      if (b < 0)
        return -0.72 - 0.15 * Ct(-0.014, 0, -(a - M));
      if (b < 0.01) {
        const [w, S] = At(u, i, a), d = (1 - b / 0.01) ** 2 * 1.2;
        return gt(-w * Math.sin(d), -S * Math.sin(d), Math.cos(d)) + c;
      }
    }
    return c;
  });
}
function Zn(n, t, s, e, o, i) {
  const a = tt(n, t), r = a.getContext("2d"), l = r.createRadialGradient(n * 0.5, t * 0.45, 0, n * 0.5, t * 0.5, Math.max(n, t) * 0.65);
  l.addColorStop(0, "#111417"), l.addColorStop(1, "#050607"), r.fillStyle = l, r.fillRect(0, 0, n, t);
  const h = s * 0.8, c = (s - h) / 2, f = `rgba(${Math.round(60 + i[0] * 0.12)},${Math.round(64 + i[1] * 0.12)},${Math.round(70 + i[2] * 0.12)},0.34)`, M = -Math.ceil(e / s), u = Math.ceil((n - e) / s), b = -Math.ceil(o / s), w = Math.ceil((t - o) / s);
  r.fillStyle = f;
  for (let S = b; S < w; S++) for (let d = M; d < u; d++) r.fillRect(e + d * s + c, o + S * s + c, h, h);
  r.fillStyle = "rgba(255,255,255,0.05)";
  for (let S = b; S < w; S++) for (let d = M; d < u; d++) r.fillRect(e + d * s + c, o + S * s + c, h, Math.max(1, h * 0.16));
  return a;
}
function _n(n, t) {
  const s = tt(n, t), e = s.getContext("2d"), o = e.createRadialGradient(n / 2, t / 2, Math.min(n, t) * 0.3, n / 2, t / 2, Math.hypot(n, t) * 0.55);
  o.addColorStop(0, "rgba(0,0,0,0)"), o.addColorStop(1, "rgba(0,0,0,0.5)"), e.fillStyle = o, e.fillRect(0, 0, n, t);
  const i = e.createLinearGradient(0, 0, 0, t);
  i.addColorStop(0, "rgba(190,210,255,0.09)"), i.addColorStop(0.42, "rgba(190,210,255,0.015)"), i.addColorStop(0.43, "rgba(190,210,255,0)"), e.fillStyle = i, e.fillRect(0, 0, n, t), e.save(), e.translate(n * 0.3, t * 0.2), e.scale(1, 0.45);
  const a = e.createRadialGradient(0, 0, 0, 0, 0, n * 0.35);
  return a.addColorStop(0, "rgba(255,255,255,0.07)"), a.addColorStop(1, "rgba(255,255,255,0)"), e.fillStyle = a, e.fillRect(-n, -t * 3, n * 2, t * 6), e.restore(), s;
}
function Dn(n) {
  const t = tt(128, 128), s = t.getContext("2d"), e = s.createImageData(128, 128);
  for (let o = 0; o < 128 * 128; o++) {
    const a = Rt(o, 7) > 0.5 ? 255 : 0;
    e.data[o * 4] = e.data[o * 4 + 1] = e.data[o * 4 + 2] = a, e.data[o * 4 + 3] = Math.round(Rt(o, 13) * 9);
  }
  return s.putImageData(e, 0, 0), n.createPattern(t, "repeat");
}
const rn = /* @__PURE__ */ new Map();
function Kn(n, t) {
  const s = `${n.name}:${Math.round(t)}`;
  let e = rn.get(s);
  if (!e) {
    const o = _t(n);
    e = { front: Yn(n, t), back: Fn(n, t), glass: _n(o.hx * 2 * t, o.hy * 2 * t) }, rn.set(s, e);
  }
  return e;
}
const Q = (n, t, s) => [n[0] + (t[0] - n[0]) * s, n[1] + (t[1] - n[1]) * s, n[2] + (t[2] - n[2]) * s];
class Vn {
  constructor() {
    this.shape = null, this.meshes = null, this.unit = 0, this.ledKey = "", this.front = null, this.back = null, this.screen = null, this.screenBase = null, this.glass = null, this.layer = null, this.tiny = tt(nt, et), this.tinyHalf = tt(nt / 2, et / 2), this.tinyImg = null, this.grain = null, this.grid = wt(nt, et), this.gridPrev = wt(nt, et), this.proj = new Float32Array(2048 * 3), this.screenGeo = { pitch: 0, x0: 0, y0: 0 };
  }
  prepare(t, s, e) {
    if (Math.abs(s - this.unit) > 0.5 || t !== this.shape) {
      this.unit = s, this.shape = t, this.meshes = Hn(t);
      const i = Kn(t, s);
      this.front = i.front, this.back = i.back, this.glass = i.glass;
      const a = _t(t);
      this.screen = tt(a.hx * 2 * s, a.hy * 2 * s), this.ledKey = "";
      const r = Zt(t);
      this.grid = wt(Math.ceil(r.hx * 2 / t.pitch), Math.ceil(r.hy * 2 / t.pitch)), this.gridPrev = wt(this.grid.cols, this.grid.rows), this.tiny = tt(this.grid.cols, this.grid.rows), this.tinyHalf = tt(Math.ceil(this.grid.cols / 2), Math.ceil(this.grid.rows / 2)), this.tinyImg = null;
      const l = t.pitch * s;
      this.screenGeo = {
        pitch: l,
        x0: (this.screen.width - l * this.grid.cols) / 2,
        y0: (this.screen.height - l * this.grid.rows) / 2
      };
    }
    const o = e.join(",");
    if (o !== this.ledKey && this.screen) {
      this.ledKey = o;
      const { pitch: i, x0: a, y0: r } = this.screenGeo;
      this.screenBase = Zn(this.screen.width, this.screen.height, i, a, r, e);
    }
  }
  /* the LED matrix for this frame */
  compose(t, s) {
    const e = this.grid, o = e.v, { cols: i, rows: a } = e;
    if (o.fill(0), !t)
      return Ot[s](e, { lookX: 0, lookY: 0, blink: 0, time: 0.4, side: 1, seed: 0 }), e;
    if (Ot[t.shown](e, t.face), t.switched < 0.3) {
      const r = this.gridPrev;
      r.v.fill(0), Ot[t.previous](r, { ...t.face, time: t.face.time + 10 });
      const l = t.switched / 0.3;
      for (let h = 0; h < o.length; h++) o[h] = o[h] * l + r.v[h] * (1 - l);
      if (t.switched < 0.13) {
        const h = Math.floor(t.time * 30);
        for (let c = 0; c < a; c++) {
          const f = Math.floor((Math.sin(h * 12.9 + c * 78.2) * 0.5 + 0.5) * 3) - 1;
          if (!f) continue;
          const M = o.slice(c * i, (c + 1) * i);
          for (let u = 0; u < i; u++) o[c * i + u] = M[(u - f + i) % i];
        }
        for (let c = 0; c < o.length; c++) Math.sin(c * 91.7 + h * 3.1) > 0.93 && (o[c] = Math.max(o[c], 0.3));
      }
    }
    if (t.age < 0.55) {
      const r = Ct(0.08, 0.5, t.age) * (a / 2 + 0.5);
      for (let l = 0; l < a; l++) {
        const h = Math.abs(l - (a - 1) / 2);
        for (let c = 0; c < i; c++) {
          const f = l * i + c;
          h > r ? o[f] = 0 : h > r - 1.2 && (o[f] = Math.max(o[f], 0.85 * (1 - t.age / 0.55)));
        }
      }
    }
    return e;
  }
  drawScreen(t, s) {
    const o = this.screen.getContext("2d"), { cols: i, rows: a, v: r } = t;
    o.globalCompositeOperation = "source-over", o.globalAlpha = 1, o.drawImage(this.screenBase, 0, 0);
    const { pitch: l, x0: h, y0: c } = this.screenGeo, M = `rgb(${Q(s, [255, 255, 255], 0.6).map(Math.round).join(",")})`, u = `rgb(${s.map(Math.round).join(",")})`, b = l * 0.8, w = (l - b) / 2;
    for (let y = 0; y < a; y++)
      for (let P = 0; P < i; P++) {
        const p = r[y * i + P];
        p < 0.01 || (o.globalAlpha = Math.min(1, p * 0.4), o.fillStyle = u, o.fillRect(h + P * l + w * 0.4, c + y * l + w * 0.4, l - w * 0.8, l - w * 0.8), o.globalAlpha = Math.min(1, p), o.fillStyle = M, o.fillRect(h + P * l + w, c + y * l + w, b, b));
      }
    const S = this.tiny.getContext("2d");
    this.tinyImg || (this.tinyImg = S.createImageData(i, a));
    const d = this.tinyImg.data;
    for (let y = 0; y < i * a; y++)
      d[y * 4] = s[0], d[y * 4 + 1] = s[1], d[y * 4 + 2] = s[2], d[y * 4 + 3] = Math.round(Math.min(1, r[y]) * 255);
    S.putImageData(this.tinyImg, 0, 0);
    const x = this.tinyHalf.getContext("2d");
    x.clearRect(0, 0, this.tinyHalf.width, this.tinyHalf.height), x.imageSmoothingEnabled = !0, x.drawImage(this.tiny, 0, 0, this.tinyHalf.width, this.tinyHalf.height), o.imageSmoothingEnabled = !0, o.globalCompositeOperation = "lighter", o.globalAlpha = 0.7, o.drawImage(this.tiny, h, c, i * l, a * l), o.globalAlpha = 0.65, o.drawImage(this.tinyHalf, h - l, c - l, (i + 2) * l, (a + 2) * l), o.globalCompositeOperation = "source-over", o.globalAlpha = 1, o.drawImage(this.glass, 0, 0);
  }
  /** Draw a frame; `frame` is in CSS px, the canvas in device px (`dpr` per CSS px). */
  draw(t, s, e, o, i, a, r, l, h) {
    const c = s.unit * e, f = yn(r), M = Zt(r), u = _t(r), b = i ? i.shown : a, w = Xt[b];
    let S = w.screen ?? l.led;
    if (i && i.switched < 0.3) {
      const m = Xt[i.previous].screen ?? l.led;
      S = Q(m, S, i.switched / 0.3).map(Math.round);
    }
    this.prepare(r, c, S), (!this.layer || this.layer.width !== t.canvas.width || this.layer.height !== t.canvas.height) && (this.layer = tt(t.canvas.width, t.canvas.height), this.grain = Dn(t));
    const d = this.layer.getContext("2d"), x = Vt(o.yaw, o.pitch, o.roll), y = s.cx * e + o.x * c, P = s.cy * e, p = P - o.lift * c, v = p + r.hy * c, E = (m, g, L) => {
      const I = it(x, m, g, L);
      return [y + I[0] * c * o.sx, v + (p + I[1] * c - v) * o.sy, I[2]];
    }, A = (m, g, L) => {
      const I = E(0, 0, g), R = E(L ? -1 : 1, 0, g), F = E(0, 1, g);
      m.setTransform(R[0] - I[0], R[1] - I[1], F[0] - I[0], F[1] - I[1], I[0], I[1]);
    };
    if (t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, t.canvas.width, t.canvas.height), h.floorShadow) {
      const m = Math.max(0, o.lift), g = P + (r.hy + 0.11) * c, L = c * r.hx * (1 - m * 0.9) * o.sx;
      t.save(), t.translate(s.cx * e + o.x * c, g), t.scale(1, 0.16);
      const I = t.createRadialGradient(0, 0, 0, 0, 0, L), R = 0.55 * Math.max(0, 1 - m * 1.6);
      I.addColorStop(0, `rgba(0,0,0,${R})`), I.addColorStop(0.55, `rgba(0,0,0,${R * 0.45})`), I.addColorStop(1, "rgba(0,0,0,0)"), t.fillStyle = I, t.beginPath(), t.arc(0, 0, L, 0, Math.PI * 2), t.fill(), t.restore();
    }
    const { body: T, earL: $, earR: C, collar: k } = this.meshes, O = it(x, -r.earX - 0.05, X.earY, 0)[2], K = it(x, r.earX + 0.05, X.earY, 0)[2], V = it(x, 0, -r.hy, 0)[2] < -0.012, W = (m, g, L) => {
      const I = g.pos.length / 3, R = this.proj;
      for (let H = 0; H < I; H++) {
        const ot = E(g.pos[H * 3], g.pos[H * 3 + 1], g.pos[H * 3 + 2]);
        R[H * 3] = ot[0], R[H * 3 + 1] = ot[1], R[H * 3 + 2] = ot[2];
      }
      const F = [], N = g.quads, G = g.normals;
      for (let H = 0; H < N.length / 4; H++) {
        if (x[6] * G[H * 3] + x[7] * G[H * 3 + 1] + x[8] * G[H * 3 + 2] < -0.03) continue;
        const Pt = R[N[H * 4] * 3 + 2] + R[N[H * 4 + 1] * 3 + 2] + R[N[H * 4 + 2] * 3 + 2] + R[N[H * 4 + 3] * 3 + 2];
        F.push([Pt, H]);
      }
      F.sort((H, ot) => H[0] - ot[0]), m.lineWidth = Math.max(0.6, c / 260), m.lineJoin = "round";
      for (const [, H] of F) {
        const ot = G[H * 3], Pt = G[H * 3 + 1], xn = G[H * 3 + 2], Et = it(x, ot, Pt, xn), Dt = on(L, Et[0], Et[1], Et[2]);
        m.beginPath();
        for (let yt = 0; yt < 4; yt++) {
          const mt = N[H * 4 + yt] * 3;
          yt ? m.lineTo(R[mt], R[mt + 1]) : m.moveTo(R[mt], R[mt + 1]);
        }
        m.closePath(), m.fillStyle = Dt, m.strokeStyle = Dt, m.fill(), m.stroke();
      }
    }, at = () => this.drawAntenna(t, E, c, o, l, i, b, w, k, h.antenna);
    V && at(), O < 0 && W(t, $, l.trim), K < 0 && W(t, C, l.trim), d.setTransform(1, 0, 0, 1, 0, 0), d.globalCompositeOperation = "source-over", d.clearRect(0, 0, this.layer.width, this.layer.height), W(d, T, l.shell);
    const q = x[8], Z = r.depth / 2, Y = Math.abs(q) > 5e-3 ? q > 0 ? 1 : -1 : 0;
    if (Y) {
      A(d, Y * Z, Y < 0);
      const g = (R, F) => {
        const N = it(x, R * (Y < 0 ? -1 : 1), F, Y), G = Math.hypot(N[0], N[1], N[2]);
        return gn(Mn(l.shell, N[0] / G, N[1] / G, N[2] / G));
      };
      d.beginPath(), r.path(d, B.plate - 2e-3);
      const L = d.createLinearGradient(0, -f.hy, 0, f.hy);
      L.addColorStop(0, g(0, -0.17)), L.addColorStop(0.5, g(0, 0)), L.addColorStop(1, g(0, 0.17)), d.fillStyle = L, d.fill();
      const I = d.createLinearGradient(-f.hx, 0, f.hx, 0);
      I.addColorStop(0, g(-0.17, 0)), I.addColorStop(0.5, g(0, 0)), I.addColorStop(1, g(0.17, 0)), d.globalAlpha = 0.5, d.fillStyle = I, d.fill(), d.globalAlpha = 1;
    }
    if (this.grain) {
      d.setTransform(1, 0, 0, 1, 0, 0), d.globalCompositeOperation = "source-atop";
      const m = typeof DOMMatrix == "function" ? new DOMMatrix().translate(y, p) : null;
      m && "setTransform" in this.grain && this.grain.setTransform(m), d.fillStyle = this.grain, d.fillRect(0, 0, this.layer.width, this.layer.height), d.globalCompositeOperation = "source-over";
    }
    if (t.drawImage(this.layer, 0, 0), Y > 0) {
      t.save(), A(t, Z, !1), t.beginPath(), r.path(t, B.hole), t.fillStyle = "#060709", t.fill(), t.save(), t.beginPath(), r.path(t, B.glass), t.clip(), this.drawScreen(this.compose(i, a), S), A(t, Z - X.recess, !1), t.drawImage(this.screen, -u.hx, -u.hy, u.hx * 2, u.hy * 2), A(t, Z, !1);
      const m = -0.05 - o.yaw * 0.9 + o.pitch * 0.5, g = t.createLinearGradient(-0.55 + m, -0.35, 0.15 + m, 0.35);
      g.addColorStop(0, "rgba(255,255,255,0)"), g.addColorStop(0.36, "rgba(255,255,255,0)"), g.addColorStop(0.43, "rgba(220,232,255,0.075)"), g.addColorStop(0.5, "rgba(255,255,255,0)"), g.addColorStop(0.58, "rgba(255,255,255,0)"), g.addColorStop(0.61, "rgba(220,232,255,0.04)"), g.addColorStop(0.65, "rgba(255,255,255,0)"), t.fillStyle = g, t.fillRect(-M.hx, -M.hy, M.hx * 2, M.hy * 2), t.restore(), t.drawImage(this.front, -f.hx, -f.hy, f.hx * 2, f.hy * 2), t.restore();
    } else Y < 0 && (t.save(), A(t, -Z, !0), t.drawImage(this.back, -f.hx, -f.hy, f.hx * 2, f.hy * 2), t.restore());
    O >= 0 && W(t, $, l.trim), K >= 0 && W(t, C, l.trim), V || at(), t.setTransform(1, 0, 0, 1, 0, 0);
  }
  drawAntenna(t, s, e, o, i, a, r, l, h, c) {
    const f = Vt(o.yaw, o.pitch, o.roll), M = this.proj, u = h.pos.length / 3;
    for (let m = 0; m < u; m++) {
      const g = s(h.pos[m * 3], h.pos[m * 3 + 1], h.pos[m * 3 + 2]);
      M[m * 3] = g[0], M[m * 3 + 1] = g[1], M[m * 3 + 2] = g[2];
    }
    const b = h.quads, w = h.normals;
    t.lineWidth = Math.max(0.6, e / 260);
    for (let m = 0; m < b.length / 4; m++) {
      const g = it(f, w[m * 3], w[m * 3 + 1], w[m * 3 + 2]);
      if (g[2] < -0.03) continue;
      const L = on(i.trim, g[0], g[1], g[2]);
      t.beginPath();
      for (let I = 0; I < 4; I++) {
        const R = b[m * 4 + I] * 3;
        I ? t.lineTo(M[R], M[R + 1]) : t.moveTo(M[R], M[R + 1]);
      }
      t.closePath(), t.fillStyle = L, t.strokeStyle = L, t.fill(), t.stroke();
    }
    if (!c) return;
    const S = -this.shape.hy - 0.028, d = X.stem, x = o.antennaX, y = o.antennaZ, P = [Math.sin(x), -Math.cos(x) * Math.cos(y), Math.sin(y)], p = s(0, S, 0), v = s(0, S - d * 0.55, 0), E = s(P[0] * d, S + P[1] * d, P[2] * d), A = s(P[0] * (d + X.ball * 0.8), S + P[1] * (d + X.ball * 0.8), P[2] * (d + X.ball * 0.8));
    t.lineCap = "round", t.beginPath(), t.moveTo(p[0], p[1]), t.quadraticCurveTo(v[0], v[1], E[0], E[1]), t.lineWidth = e * 0.02, t.strokeStyle = "#4a5260", t.stroke(), t.lineWidth = e * 9e-3, t.strokeStyle = "#9aa3b1", t.stroke(), t.save(), t.translate(-e * 4e-3, 0), t.lineWidth = e * 4e-3, t.strokeStyle = "rgba(255,255,255,0.75)", t.stroke(), t.restore();
    let T = l.ball, $ = l.pulse(a ? a.face.time : 0.3);
    if (a && a.switched < 0.3) {
      const m = Xt[a.previous], g = a.switched / 0.3;
      T = Q(m.ball, T, g), $ = m.pulse(a.face.time + 10) * (1 - g) + $ * g;
    }
    a && a.age < 0.55 && ($ *= Ct(0.1, 0.5, a.age));
    const C = X.ball * e * o.sx, [k, O] = A, _ = Q([168, 174, 186], Q(T, [255, 255, 255], 0.35), $), V = Q([150, 158, 172], T, 0.5), W = Q(_, V, 0.48), at = Q([70, 76, 88], Q(T, [90, 96, 108], 0.5), $ * 0.55), q = t.createRadialGradient(k - C * 0.18, O - C * 0.22, C * 0.05, k, O, C);
    if (q.addColorStop(0, `rgb(${Q(_, [255, 255, 255], 0.6 + $ * 0.3).map(Math.round).join(",")})`), q.addColorStop(0.38, `rgb(${_.map(Math.round).join(",")})`), q.addColorStop(0.78, `rgb(${W.map(Math.round).join(",")})`), q.addColorStop(1, `rgb(${at.map(Math.round).join(",")})`), $ > 0.01) {
      t.globalCompositeOperation = "lighter";
      const m = t.createRadialGradient(k, O, C * 0.6, k, O, C * 4.2), g = T.map(Math.round).join(",");
      m.addColorStop(0, `rgba(${g},${0.5 * $})`), m.addColorStop(0.35, `rgba(${g},${0.14 * $})`), m.addColorStop(1, `rgba(${g},0)`), t.fillStyle = m, t.beginPath(), t.arc(k, O, C * 4.2, 0, Math.PI * 2), t.fill(), t.globalCompositeOperation = "source-over";
    }
    const Z = t.createRadialGradient(k, O + C * 0.9, 0, k, O + C * 0.9, C * 0.7);
    Z.addColorStop(0, "rgba(20,24,32,0.28)"), Z.addColorStop(1, "rgba(20,24,32,0)"), t.fillStyle = Z, t.beginPath(), t.arc(k, O + C * 0.9, C * 0.7, 0, Math.PI * 2), t.fill(), t.beginPath(), t.arc(k, O, C, 0, Math.PI * 2), t.fillStyle = q, t.fill(), t.lineWidth = Math.max(0.75, C * 0.07), t.strokeStyle = "rgba(28,32,42,0.28)", t.stroke();
    const Y = t.createRadialGradient(k - C * 0.38, O - C * 0.42, 0, k - C * 0.38, O - C * 0.42, C * 0.38);
    Y.addColorStop(0, "rgba(255,255,255,0.95)"), Y.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = Y, t.fill();
  }
}
function Bt(n) {
  const t = n.trim(), s = t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (s) {
    const o = s[1].length === 3 ? s[1].replace(/./g, (a) => a + a) : s[1], i = parseInt(o, 16);
    return [i >> 16 & 255, i >> 8 & 255, i & 255];
  }
  const e = t.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  return e ? [Number(e[1]), Number(e[2]), Number(e[3])] : null;
}
const ct = { x: NaN, y: NaN }, ut = /* @__PURE__ */ new Set();
let dt = 0, vt = 0, hn = !1;
function wn(n) {
  dt = 0;
  const t = vt ? Math.min(0.1, (n - vt) / 1e3) : 0;
  vt = n, ut.forEach((s) => s(t)), ut.size && (dt = requestAnimationFrame(wn));
}
function kn() {
  dt || typeof document > "u" || document.hidden || (vt = 0, dt = requestAnimationFrame(wn));
}
function Sn() {
  dt && cancelAnimationFrame(dt), dt = 0;
}
function Wn() {
  if (hn || typeof document > "u") return;
  hn = !0;
  const n = () => {
    ct.x = NaN, ct.y = NaN;
  };
  document.addEventListener("pointermove", (t) => {
    ct.x = t.clientX, ct.y = t.clientY;
  }, { passive: !0 }), document.addEventListener("pointerleave", n), window.addEventListener("blur", n), document.addEventListener("visibilitychange", () => {
    document.hidden ? Sn() : ut.size && kn();
  });
}
function Un(n) {
  return Wn(), ut.add(n), kn(), () => {
    ut.delete(n), ut.size || Sn();
  };
}
const Jn = ["rectangle", "square", "circle", "hexagon"], ss = ["idle", "thinking", "searching", "listening", "speaking", "working", "happy", "error", "sleeping"], ln = {
  idle: "idle",
  thinking: "thinking",
  searching: "searching",
  listening: "listening",
  speaking: "speaking",
  working: "working",
  happy: "happy",
  error: "error",
  sleeping: "sleeping"
};
function zn(n) {
  let t = 2166136261;
  for (let s = 0; s < n.length; s++) t = Math.imul(t ^ n.charCodeAt(s), 16777619);
  return (t >>> 0) % 1e3 / 1e3;
}
const Qn = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function cn(n, t, s) {
  const e = Bt(n) ?? [48, 80, 172], o = Bt(t) ?? [150, 168, 200], i = Bt(s) ?? [232, 242, 255];
  return {
    shell: { albedo: en(e), f0: 0.05, metal: 0.15, spec: 0.55, shininess: 70, rim: 0.9 },
    trim: { albedo: en(o), f0: 0.2, metal: 0.65, spec: 0.8, shininess: 45, rim: 0.7 },
    led: i
  };
}
// ---- Plain-JS mount (AstraDesk addition, not upstream) ----
// Mirrors the React component's behaviour: same defaults, same layout
// (Bn), same state machine (On), same renderer (Vn), same shared loop
// (Un) and pointer tracking (ct), same still pose when static, paused,
// speed 0, or prefers-reduced-motion.
function validRobotState(state) {
  return state in ln ? state : "idle";
}
function validRobotShape(shape) {
  return Jn.includes(shape) ? shape : "rectangle";
}
function clamp01(n) {
  return Math.min(1, Math.max(0, Number(n)));
}
function mountRobotHead(container, options) {
  const opts = Object.assign(
    {
      shape: "rectangle",
      state: "idle",
      size: 112,
      color: "#2456c8",
      trimColor: "#aebdd6",
      screenColor: "#e8f2ff",
      speed: 1,
      paused: false,
      static: false,
      interactive: true,
      floorShadow: true,
      antenna: true,
      seed: undefined,
      ariaLabel: undefined,
      onClick: undefined,
    },
    options || {},
  );
  const host =
    typeof container === "string"
      ? document.querySelector(container)
      : container;
  if (!host) throw new Error("mountRobotHead: container not found");
  let currentState = validRobotState(opts.state);
  let currentShape = validRobotShape(opts.shape);
  const seed =
    opts.seed === undefined ? zn("astradesk") : clamp01(opts.seed);
  const machine = new On(seed, currentState);
  let colors = cn(opts.color, opts.trimColor, opts.screenColor);
  let layout = Bn(Jt(currentShape), opts.antenna, opts.size);
  let renderer = null;
  let unsubscribe = null;
  let speed = opts.speed;
  let interactive = opts.interactive;
  let floorShadow = opts.floorShadow;
  let antenna = opts.antenna;
  let isStatic = opts.static;
  let paused = opts.paused;

  const wrapper = document.createElement("span");
  wrapper.className = "robot-head";
  wrapper.setAttribute("role", "img");
  wrapper.setAttribute(
    "aria-label",
    opts.ariaLabel || "Robot, " + ln[currentState],
  );
  wrapper.style.cssText =
    "position:relative;display:block;flex:none;width:" +
    opts.size +
    "px;height:" +
    opts.size +
    "px;" +
    (interactive ? "cursor:pointer;" : "");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  wrapper.appendChild(canvas);
  host.appendChild(wrapper);

  function placeCanvas() {
    canvas.style.cssText =
      "position:absolute;left:" +
      -layout.padSide +
      "px;top:" +
      -layout.padTop +
      "px;width:" +
      (layout.box + 2 * layout.padSide) +
      "px;height:" +
      (layout.box + layout.padTop + layout.padBottom) +
      "px;display:block;pointer-events:none;";
  }
  placeCanvas();

  function draw(animated) {
    const dpr = Math.min(
      2,
      typeof devicePixelRatio === "number" && devicePixelRatio
        ? devicePixelRatio
        : 1,
    );
    const w = Math.round((layout.box + 2 * layout.padSide) * dpr);
    const h = Math.round(
      (layout.box + layout.padTop + layout.padBottom) * dpr,
    );
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!renderer) renderer = new Vn();
    renderer.draw(
      ctx,
      layout,
      dpr,
      animated ? machine.pose : isStatic ? pn : Xn(currentState),
      animated ? machine : null,
      currentState,
      Jt(currentShape),
      colors,
      { floorShadow: floorShadow, antenna: antenna },
    );
  }
  function still() {
    return isStatic || paused || !(speed > 0) || Qn();
  }
  function stopLoop() {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
  }
  function startLoop() {
    stopLoop();
    if (still()) {
      draw(false);
      return;
    }
    unsubscribe = Un((dt) => {
      if (interactive && Number.isFinite(ct.x)) {
        const r = wrapper.getBoundingClientRect();
        const dx = ct.x - (r.left + r.width / 2);
        const dy = ct.y - (r.top + layout.cy - layout.padTop);
        machine.pointer =
          Math.hypot(dx, dy) < 700 ? { x: dx, y: dy } : null;
      } else {
        machine.pointer = null;
      }
      machine.update(dt * speed);
      draw(true);
    });
  }
  wrapper.addEventListener("click", (event) => {
    if (interactive && !still()) machine.poke();
    if (typeof opts.onClick === "function") opts.onClick(event);
  });
  startLoop();

  return {
    element: wrapper,
    canvas: canvas,
    get state() {
      return currentState;
    },
    get shape() {
      return currentShape;
    },
    setState: function (next) {
      const s = validRobotState(next);
      if (s === currentState) return;
      currentState = s;
      machine.setState(s);
      wrapper.setAttribute(
        "aria-label",
        opts.ariaLabel || "Robot, " + ln[s],
      );
      if (still()) draw(false);
    },
    setShape: function (next) {
      const s = validRobotShape(next);
      if (s === currentShape) return;
      currentShape = s;
      layout = Bn(Jt(s), antenna, opts.size);
      placeCanvas();
      if (still()) draw(false);
    },
    update: function (next) {
      const o = Object.assign({}, next || {});
      if (o.state !== undefined) this.setState(o.state);
      if (o.shape !== undefined) this.setShape(o.shape);
      if (
        o.color !== undefined ||
        o.trimColor !== undefined ||
        o.screenColor !== undefined
      ) {
        colors = cn(
          o.color !== undefined ? o.color : opts.color,
          o.trimColor !== undefined ? o.trimColor : opts.trimColor,
          o.screenColor !== undefined ? o.screenColor : opts.screenColor,
        );
        Object.assign(opts, o);
        if (still()) draw(false);
      }
      if (o.speed !== undefined) speed = o.speed;
      if (o.paused !== undefined) paused = o.paused;
      if (o.static !== undefined) isStatic = o.static;
      if (o.interactive !== undefined) {
        interactive = o.interactive;
        wrapper.style.cursor = interactive ? "pointer" : "";
      }
      if (o.floorShadow !== undefined) floorShadow = o.floorShadow;
      if (o.antenna !== undefined) {
        antenna = o.antenna;
        layout = Bn(Jt(currentShape), antenna, opts.size);
        placeCanvas();
      }
      if (
        o.speed !== undefined ||
        o.paused !== undefined ||
        o.static !== undefined
      ) {
        startLoop();
      }
    },
    poke: function () {
      if (!still()) machine.poke();
    },
    drawStill: function () {
      draw(false);
    },
    destroy: function () {
      stopLoop();
      wrapper.remove();
    },
  };
}

// Plain-JS export: in the Electron renderer this file is a classic
// script, so the mount hangs off window; under node (tests) it is a
// CommonJS module. Loading the file touches no DOM.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    mountRobotHead: mountRobotHead,
    robotHeadShapes: Jn,
    robotHeadStates: ss,
  };
} else if (typeof window !== "undefined") {
  window.RobotHeadEngine = {
    mountRobotHead: mountRobotHead,
    robotHeadShapes: Jn,
    robotHeadStates: ss,
  };
}
})();
