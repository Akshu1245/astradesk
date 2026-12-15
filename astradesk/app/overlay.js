sky.on("clear", () => document.body.replaceChildren());
sky.on("annotate", (s) => {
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
  // Alfred sits beside the teach text, same character as in the bar.
  const alfred = document.createElement("img");
  alfred.className = "alfred-mark";
  alfred.src = "../assets/alfred.svg";
  alfred.alt = "Alfred";
  el.append(alfred);
  if (s.text) {
    const label = document.createElement("span");
    label.className = "teach-text";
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
