// The teach head: one robot head per annotate, destroyed with it.
// A replaced annotate must not leave its animation loop running.
// GlassyUI theme hook (same as bar.js — the overlay is its own
// window, no shared module): mirror the OS scheme onto <html> so the
// [data-lg-theme] tokens in glassy.css follow it.
function syncGlassTheme() {
  document.documentElement.dataset.lgTheme = matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches
    ? "dark"
    : "light";
  document.documentElement.dataset.lgReduceTransparency = matchMedia(
    "(prefers-reduced-transparency: reduce)",
  ).matches
    ? "1"
    : "0";
}
matchMedia("(prefers-color-scheme: dark)").addEventListener(
  "change",
  syncGlassTheme,
);
matchMedia("(prefers-reduced-transparency: reduce)").addEventListener(
  "change",
  syncGlassTheme,
);
syncGlassTheme();
let teachHead = null;
function clearTeachHead() {
  if (teachHead) {
    teachHead.destroy();
    teachHead = null;
  }
}
sky.on("clear", () => {
  clearTeachHead();
  document.body.replaceChildren();
});
// Agent cursor: AstraDesk's own pointer — a black rounded-triangle with
// a white outline (assets/cursor.svg, original drawing). Main sends its
// position during real moves; the element glides on a GPU transform.
// The label chip names the next action; a click fires a ripple.
let agentCursor = null;
let cursorPos = null;
sky.on("cursor", (s) => {
  if (s.hide || !s) {
    agentCursor?.remove();
    agentCursor = null;
    cursorPos = null;
    return;
  }
  if (!agentCursor) {
    agentCursor = document.createElement("div");
    agentCursor.id = "agentCursor";
    const img = document.createElement("img");
    img.src = "../assets/cursor.svg";
    img.alt = "";
    agentCursor.append(img);
    const label = document.createElement("span");
    // Glass cursor chip (preset "cursor"): accent tint at 0.88, white
    // text at 5.0:1 worst case. 0.82 measured 4.42:1 — too tight.
    label.className = "cursor-label lg-glass-surface";
    label.dataset.lgPreset = "cursor";
    agentCursor.append(label);
    const ripple = document.createElement("span");
    ripple.className = "cursor-ripple";
    agentCursor.append(ripple);
    document.body.append(agentCursor);
  }
  // Smooth the jumpy native positions: ease toward the target — but
  // snap when close. Before this the agent cursor eased 35% forever,
  // so it always trailed the real pointer by a few pixels and the
  // screen showed TWO arrows: the white system pointer ahead, the
  // black agent pointer behind it. Within 8px it is the same point,
  // so snap and the system arrow hides behind the agent pointer.
  const target = { x: s.x, y: s.y };
  cursorPos = cursorPos
    ? Math.hypot(target.x - cursorPos.x, target.y - cursorPos.y) < 8
      ? target
      : {
          x: cursorPos.x + (target.x - cursorPos.x) * 0.6,
          y: cursorPos.y + (target.y - cursorPos.y) * 0.6,
        }
    : target;
  agentCursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
  const label = agentCursor.querySelector(".cursor-label");
  label.textContent = s.label || "";
  if (s.click) {
    agentCursor.classList.remove("rippling");
    void agentCursor.offsetWidth;
    agentCursor.classList.add("rippling");
  }
});
sky.on("annotate", (s) => {
  clearTeachHead();
  document.body.replaceChildren();
  const el = document.createElement("div");
  el.className = "annotate";
  Object.assign(el.style, {
    left: s.x / 10 + "vw",
    top: s.y / 10 + "vh",
  });
  const ring = document.createElement("span");
  ring.className = "ring";
  ring.textContent = "1";
  el.append(ring);
  // The robot head beside the teach text, same character as in the bar:
  // thinking while it waits for the confirm, no antenna, no pointer
  // play (the overlay is mouse-transparent). 64px, not 48: at 48 the
  // head read as a tilted speck under the ring, not as the character.
  if (window.RobotHeadEngine) {
    const host = document.createElement("span");
    // Glass disc behind the head, like #orb in the bar.
    host.className = "robot-head-mark lg-glass-surface";
    host.dataset.lgPreset = "subtle";
    el.append(host);
    try {
      teachHead = window.RobotHeadEngine.mountRobotHead(host, {
        shape: "square",
        state: "thinking",
        size: 64,
        color: "#2456c8",
        trimColor: "#aebdd6",
        screenColor: "#e8f2ff",
        antenna: false,
        interactive: false,
        floorShadow: false,
      });
    } catch (e) {
      teachHead = null;
    }
  }
  if (s.text) {
    const label = document.createElement("span");
    // Glass teach chip (preset "teach"): navy tint at 0.82 over the
    // blurred desktop, white text at 8.0:1 worst case.
    label.className = "teach-text lg-glass-surface";
    label.dataset.lgPreset = "teach";
    label.dir = "auto";
    label.textContent = s.text;
    el.append(label);
  }
  document.body.append(el);
});
sky.on("mark", (s) => {
  const el = document.createElement("div");
  el.className = s.action;
  Object.assign(el.style, {
    left: s.x / 10 + "vw",
    top: s.y / 10 + "vh",
    width: (s.w || 0) / 10 + "vw",
    height: (s.h || 0) / 10 + "vh",
  });
  if (s.action === "line") {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    line.setAttribute("width", "100%");
    line.setAttribute("height", "100%");
    line.innerHTML =
      '<line x2="100%" y2="100%" stroke="#267bff" stroke-width="5"/>';
    el.append(line);
  }
  document.body.append(el);
  if (s.action === "label") return placeLabel(el, s);
  if (s.text) {
    const label = document.createElement("span");
    label.dir = "auto";
    label.textContent = s.text;
    el.append(label);
    const b = label.getBoundingClientRect();
    label.style.left = Math.min(0, innerWidth - b.right - 8) + "px";
    label.style.top =
      (b.top < 0 ? 8 - b.top : Math.min(0, innerHeight - b.bottom - 8)) + "px";
  }
});
