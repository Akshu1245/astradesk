// Regenerate the vendored robot-heads engine from the installed npm
// package (robot-heads@0.4.0, MIT, Fayaz Ahmed).
//
// AstraDesk is vanilla Electron HTML/CSS/JS with no React and no bundler.
// The package's drawing engine is framework-free 2D canvas; only its
// ~100-line React wrapper needs React. So this script keeps the engine
// byte-faithful, drops the React imports and the React component, and
// appends a plain-JS mountRobotHead() that does exactly what the
// component did (canvas sizing, shared animation loop, pointer follow,
// still pose under prefers-reduced-motion / paused / static).
//
// Run: node scripts/vendor-robot-head.js
// Output: app/robot-head-engine.js (listed in .prettierignore: vendored).
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(
  path.join(root, "node_modules", "robot-heads", "dist", "index.js"),
  "utf8",
);
const lines = src.split("\n");
// The React imports are the first two lines; the React component starts
// at `const es = vn(function({` and runs to the end of the file.
const componentAt = lines.findIndex((l) =>
  l.startsWith("const es = vn(function({"),
);
if (componentAt < 0) throw Error("robot-heads: React component not found");
const engine = lines.slice(2, componentAt).join("\n").trimEnd();
if (/from "react|require\("react"\)|react\/jsx-runtime/.test(engine)) {
  throw Error("robot-heads: engine still references React");
}
if (!/class On \{/.test(engine) || !/class Vn \{/.test(engine)) {
  throw Error("robot-heads: engine classes missing");
}

const mount = `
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
`;

const header = `// Vendored from robot-heads@0.4.0 (npm), MIT License (c) 2026 Fayaz
// Ahmed — https://github.com/fayazara/robot-heads. Regenerate with
// \`node scripts/vendor-robot-head.js\`. The React imports and the React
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
`;

const footer = `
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
`;

const out = header + "(function () {\n" + engine + mount + footer + "})();\n";
fs.writeFileSync(path.join(root, "app", "robot-head-engine.js"), out);
console.log(
  "robot-head-engine.js:",
  out.split("\n").length,
  "lines from robot-heads@0.4.0",
);
