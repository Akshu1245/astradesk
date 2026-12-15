// All state, including the virtual oven timer, follows the recorded clock.
const $ = (id) => document.getElementById(id);
const unit = (x) => Math.min(1, Math.max(0, x));
const ease = (t) => 0.5 - 0.5 * Math.cos(Math.PI * unit(t));
const mins = (s) =>
  [Math.floor(s / 60), Math.floor(s % 60)]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
let cues;
async function setup({ pizza, dough, bar, tracks }) {
  cues = tracks;
  $("pizza").src = pizza;
  $("dough").src = dough;
  $("bar").innerHTML = bar;
  $("identity").hidden = $("stop").hidden = false;
  $("identity").className = "listening";
  $("go").className = "voice";

  document.querySelector(".sound").innerHTML = "<b></b>".repeat(7);
  await document.fonts.ready;
  await Promise.all(
    [...document.images].filter((img) => img.src).map((img) => img.decode()),
  );
}
function draw(t, tape, mode = "replay", camera = [1, 0, 0]) {
  const session =
    tape[0]?.kind === "session"
      ? tape[0]
      : { provider: "ollama", model: "qwen3-vl:2b-instruct" };
  const names = {
    gemini: "Google Gemini",
    routerlive: "OpenRouter",
    ollama: "Ollama",
    chatgpt: "ChatGPT",
  };
  const live = ["gemini", "routerlive"].includes(session.provider);
  $("activeModel").textContent =
    names[session.provider] + " · " + session.model;
  $("state").textContent = live ? "Sharing mic + screen" : "Listening";
  document.querySelector("#slate span").textContent =
    session.model + "  /  1× replay";
  let offset = 0,
    last,
    marker,
    status,
    running = false,
    started = 0,
    elapsed = 0,
    parked = false;
  for (const e of tape) {
    if (e.t > t) break;
    if (e.kind === "park") parked = true;
    if (e.kind === "status" || e.kind === "done" || e.kind === "error")
      status = e;
    if (e.kind === "preview" || e.kind === "done" || e.kind === "error")
      parked = false;
    if (
      e.kind === "act" ||
      e.kind === "preview" ||
      (!live && e.kind === "done")
    )
      last = e;
    if (e.kind !== "act") continue;
    const step = e.value;
    if (step.action === "scroll")
      offset = Math.max(
        0,
        Math.min(1200, offset + step.dy * ease((t - e.t) / 0.48)),
      );
    if (step.action === "label") marker = e;
    if (
      step.action === "press" &&
      /^space$/i.test(step.text) &&
      offset === 1200
    ) {
      if (running) elapsed += e.t - started;
      else started = e.t;
      running = !running;
    }
  }
  if (running) elapsed += t - started;
  $("page").style.transform =
    "translateY(" + -Math.min(1200, Math.max(0, offset)) + "px)";
  $("digits").textContent = mins(720 - Math.floor(elapsed));
  $("timer").innerHTML = running
    ? "<span>Ⅱ</span> Pause"
    : "<span>▶</span> " + (elapsed ? "Resume" : "Start timer");
  $("timer").style.background = running ? "#276238" : "";
  $("pin").hidden = !marker || t - marker.t > 7;
  if (marker) {
    if (!$("pin").hidden && $("pin").dataset.mark !== String(marker.t)) {
      $("pin").dataset.mark = marker.t;
      placeLabel($("pin"), marker.value);
    }
    $("pin").style.left = marker.value.x / 10 + "vw";
    $("pin").style.top = marker.value.y / 10 + "vh";
  }
  const spoken = cues.find((c) => t > c.start - 0.15 && t < c.end + 3);
  const loud = spoken && t >= spoken.start && t <= spoken.end;
  $("subtitle").hidden = mode === "model" || !spoken;
  if (spoken) {
    const fade =
      unit((t - spoken.start + 0.15) * 7) * unit((spoken.end + 3 - t) * 5);
    $("subtitle").style.opacity = fade;
    $("subtitle").style.transform = "translateY(" + 14 * (1 - fade) + "px)";
    document.querySelector("#subtitle span").textContent = spoken.text;
  }
  document.querySelectorAll(".sound b, #go i").forEach((el, i) => {
    const amplitude =
      0.3 + 0.7 * Math.abs(Math.sin(t * 15 + i * 1.42) * Math.sin(1 + i * 0.5));
    el.style.height =
      (el.tagName === "B" ? (loud ? 36 : 14) : loud ? 21 : 16) * amplitude +
      "px";
  });
  $("monitor").hidden = $("meter").hidden = mode !== "replay";
  $("meter").style.width = (t / 60) * 100 + "%";
  const timing =
    last && last.ms != null && t - last.t < 3.3
      ? last.ms + " ms after speech"
      : "";
  $("readout").textContent =
    timing + (timing ? "　·　" : "") + mins(t) + " / 01:00";
  $("bar").hidden = parked || mode === "model";
  $("response").hidden = !status;
  $("answer").textContent = status?.value || "";
  const [z, x, y] = camera;
  $("world").style.transform =
    "translate(" + -x + "px," + -y + "px) scale(" + z + ")";
  return $("timer").getBoundingClientRect().toJSON();
}
function titles(t) {
  $("endcard").style.display = "block";
  for (const [i, id] of [
    "lockup",
    "tagline",
    "platforms",
    "project",
  ].entries()) {
    const a = 1 - Math.pow(1 - unit((t - i * 0.18) / 0.58), 4);
    $(id).style.opacity = a;
    $(id).style.transform =
      "translateY(" + 32 * (1 - a) + "px) scale(" + (0.97 + 0.03 * a) + ")";
  }
}

async function spot(time, tape, shot, length, src) {
  document.body.className = "social";
  $("monitor").hidden = $("meter").hidden = true;
  $("broll").hidden = !shot.clip;
  $("subtitle").hidden = true;
  $("bug").hidden = !shot.clip;
  const dt = time - shot.start;
  if (shot.title) return titles(dt);
  if (shot.clip) {
    $("still").src = src;
    await $("still").decode();
    $("still").style.transform = "scale(" + (1 + (0.045 * dt) / length) + ")";
    $("hook").hidden = time > 2.5;
    $("hook").style.opacity = unit(time / 0.18) * unit((2.5 - time) / 0.18);
    const words = $("hook").children;
    for (let i = 0; i < words.length; i++) {
      const a = 1 - Math.pow(1 - unit((time - 0.14 - i * 0.16) / 0.48), 4);
      words[i].style.opacity = a;
      words[i].style.transform = "translateY(" + 32 * (1 - a) + "px)";
    }
    return;
  }
  const camera = shot.from.map(
    (val, i) => val + (shot.to[i] - val) * ease(dt / length),
  );
  camera[1] *= camera[0] - 1;
  camera[2] *= camera[0] - 1;
  $("subtitle").classList.toggle("high", shot.start === 9.25);
  draw(shot.at + dt, tape, "spot", camera);
  if (shot.start === 9.25)
    $("subtitle").style.opacity = String(unit((11.42 - time) * 6));
  if (shot.start === 18.75 || shot.start === 22.5) $("subtitle").hidden = true;
}
