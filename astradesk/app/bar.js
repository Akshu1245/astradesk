const $ = (id) => document.getElementById(id);
const input = $("prompt");
const defaultPrompt = input.placeholder;
// Orb + pill (round 3): the orb is the primary presence. Orb mode is the
// default: the command row collapses away and the orb + pill are the
// whole window. Clicking the orb (or the shortcut focusing the input)
// expands the command row. PILL_MAX_CHARS mirrors app/orb.js.
const PILL_MAX_CHARS = 48;
let pillFullText = "";
let orbTask = "";
let submitAt = 0;
let latency = { overlay: null, label: null, fps: null };
// Robot head (robot-heads@0.4.0, vendored engine): the character. Square
// shape, AstraDesk blue. It replaces the round-3 flower orb — one
// character only. Driven ONLY by syncRobotHead() from the app's real
// signals; setOrb()/setPill() touch the pill and the dataset, never the
// head, so no call path can override the head's state.
let robotHead = null;
let agentFailed = false;
let lastStatus = "";
let happyTimer = 0;
try {
  if (typeof window !== "undefined" && window.RobotHeadEngine) {
    robotHead = window.RobotHeadEngine.mountRobotHead("#robotHead", {
      shape: "square",
      state: "idle",
      size: 112,
      color: "#2456c8",
      trimColor: "#aebdd6",
      screenColor: "#e8f2ff",
      antenna: true,
      interactive: true,
    });
  }
} catch (e) {
  robotHead = null;
}
function syncRobotHead() {
  if (!robotHead || !window.RobotHead) return;
  robotHead.setState(
    window.RobotHead.robotStateFor({
      voice,
      busy,
      hasReply: !!$("answer").textContent.trim(),
      failed: agentFailed,
      paused: lastStatus.indexOf("Paused") === 0,
      done: lastStatus === "Done",
      statusText: lastStatus,
    }),
  );
}
document.body.classList.add("orb-mode");
function setOrb(state) {
  // Dataset only — the head is driven by syncRobotHead() alone. setOrb
  // used to drive the head too, and the pill's coarse state ("working")
  // then overrode sync's finer decision ("thinking") because setPill
  // runs after sync in refresh(). One driver, no fights.
  $("orb").dataset.state = state;
}
function setPill(text, state) {
  const full = String(text || "").trim();
  pillFullText = full;
  const short =
    full.length > PILL_MAX_CHARS
      ? full.slice(0, PILL_MAX_CHARS - 1).trimEnd() + "…"
      : full;
  $("pillText").textContent = short || "AstraDesk ready";
  $("pillText").title = full;
  $("pillFull").hidden = true;
  if (state) setOrb(state);
}
function expandCommand() {
  document.body.classList.remove("orb-mode");
  input.focus();
}
function collapseCommand() {
  if ($("settings").hidden && !input.value.trim())
    document.body.classList.add("orb-mode");
}
$("orb").onclick = expandCommand;
$("taskPill").onclick = () => {
  // Long task text truncates in the pill AND expands here to the full
  // text — never silently cut off with no way to see it.
  if (pillFullText.length > PILL_MAX_CHARS) {
    const full = $("pillFull");
    full.textContent = pillFullText;
    full.hidden = !full.hidden;
  }
};
$("pillStop").onclick = (e) => {
  e.stopPropagation();
  sky.send("stop");
};
$("pillGear").onclick = () => openSettings();
function renderLatency() {
  const parts = [];
  if (latency.overlay != null)
    parts.push("overlay " + Math.round(latency.overlay) + "ms");
  if (latency.fps != null) parts.push(Math.round(latency.fps) + "fps");
  $("pillLatency").textContent = parts.join(" · ");
}
async function refreshSelfCheck() {
  const list = $("selfCheckList");
  if (!list) return;
  list.textContent = "Checking…";
  try {
    const rows = await sky.invoke("selfCheck");
    list.replaceChildren();
    for (const row of rows) {
      const p = document.createElement("p");
      p.className = row.ok ? "ok" : "missing";
      p.textContent = (row.ok ? "✓ " : "✗ ") + row.name + " — " + row.detail;
      list.append(p);
    }
  } catch (e) {
    list.textContent = "Check failed: " + cleanErrorMessage(e);
  }
}
$("runSelfCheck").onclick = refreshSelfCheck;
let wording;
function applyLanguage(settings) {
  const entry = settings.languages.find((l) => l.id === settings.language);
  wording = entry?.status;
  input.lang = $("answer").lang = entry?.id || "";
  input.placeholder =
    entry?.examples && entry.id !== "en"
      ? "“" + entry.examples[0] + "”"
      : tr(defaultPrompt);
  refresh();
}
let voice = false,
  busy = false,
  stream,
  context,
  recorder,
  display,
  opening,
  version = 0;
const video = document.createElement("video");
video.muted = true;
new ResizeObserver(() =>
  sky.send("resize", document.querySelector("main").offsetHeight + 32),
).observe(document.querySelector("main"));
function refresh() {
  const text = !!input.value.trim();
  $("go").classList.toggle("text", text);
  $("go").classList.toggle("voice", voice);
  $("go").title = text
    ? tr("Run command")
    : voice
      ? tr("End voice")
      : tr("Start voice");
  $("go").setAttribute("aria-label", $("go").title);
  $("stop").hidden = !busy && !voice;
  $("pillStop").hidden = !busy && !voice;
  // The head mirrors the real state: listening / thinking / working / idle.
  setOrb(
    voice ? "listening" : busy ? "thinking" : orbTask ? "working" : "idle",
  );
  syncRobotHead();
  if (voice) setPill("Listening", "listening");
  else if (busy && orbTask) setPill(orbTask);
  // Busy with no task text: the pill must not keep the last task
  // ("Listening" after voice ends mid-task is stale). Show the live
  // progress line when there is one, else plain Working.
  else if (busy && /…$/.test(lastStatus)) setPill(lastStatus, "working");
  // Busy with no reply yet, the head shows thinking — the pill must
  // agree instead of saying "Working" while the face thinks.
  else if (busy)
    setPill(
      $("answer").textContent.trim()
        ? wording?.working || "Working"
        : "Thinking…",
      "working",
    );
  // No voice, no work, no task: the pill must not keep showing the last
  // task. This is the one place that mirrors state to the pill, so it
  // owns the reset.
  else if (!orbTask) setPill("AstraDesk ready", "idle");
  $("state").textContent = voice
    ? prefs?.liveModels?.[prefs.provider] || prefs?.provider === "minicpm"
      ? tr("Sharing mic + screen")
      : wording?.listening || tr("Listening")
    : busy
      ? wording?.working || tr("Working")
      : "";
  $("identity").classList.toggle("listening", voice);
}
function status(text) {
  // A new status retires any stale Confirm button: only the safety or
  // teach handler shows one, after calling status(). A real reply also
  // retires the thinking row; dismissing clears the whole conversation.
  $("confirmSafety").hidden = true;
  $("confirmTeach").hidden = true;
  $("thinking").hidden = true;
  $("response").hidden = !text;
  lastStatus = text || "";
  // A new status retires a previous failure: a fallback that fails and
  // then succeeds must not keep the error face through "Done". fail()
  // sets the flag again after this call, so an error text it passes
  // still shows the error face.
  agentFailed = false;
  // "Done" shows the happy face briefly, then the head goes back to
  // idle on its own — unless new work starts first.
  clearTimeout(happyTimer);
  if (lastStatus === "Done") {
    happyTimer = setTimeout(() => {
      if (lastStatus === "Done") {
        lastStatus = "";
        syncRobotHead();
      }
    }, 2500);
  }
  if (!text) $("userBubble").hidden = true;
  // Submit-to-overlay latency: time from the command submit to the
  // first status the main process sends back. Real, measured here.
  if (submitAt && text) {
    latency.overlay = performance.now() - submitAt;
    submitAt = 0;
    sky.send("latency", { kind: "overlay", ms: latency.overlay });
    renderLatency();
  }
  // The pill shows the live status line, not a stale task.
  if (!text) {
    orbTask = "";
    setPill("AstraDesk ready", "idle");
    collapseCommand();
  } else if (text === "Listening…") setPill("Listening", "listening");
  else if (/…$/.test(text) && (busy || voice)) setPill(text, "working");
  else {
    setPill("AstraDesk ready", "idle");
    collapseCommand();
  }
  $("answer").textContent =
    wording && text === "Listening…"
      ? wording.listening + "…"
      : wording && text === "Done"
        ? wording.done
        : text;
  $("answer").scrollTop = $("answer").scrollHeight;
  // The stop button's visibility lives here too, not only in refresh():
  // a task that ends through status()/fail() must hide it at once,
  // instead of leaving it visible while idle until the next keystroke.
  $("pillStop").hidden = !busy && !voice;
  syncRobotHead();
}
function fail(e) {
  status(cleanErrorMessage(e));
  // Set after status(): status() clears a previous failure on any new
  // status, so the flag must be raised after the call, not before it.
  agentFailed = true;
  // status() just synced from lastStatus; the failure itself is the
  // signal, so force the error face until the next command or status.
  syncRobotHead();
}
input.oninput = () => {
  refresh();
  if (input.value.length === 1 && $("settings").hidden) sky.send("warm");
};
$("dismiss").onclick = () => status("");
$("confirmSafety").onclick = async () => {
  $("confirmSafety").hidden = true;
  try {
    await sky.invoke("safetyConfirm");
  } catch (e) {
    // fail() calls status(), which retires Confirm buttons — so the
    // button comes back after fail(), not before it.
    fail(e);
    $("confirmSafety").hidden = false;
  }
};
$("confirmTeach").onclick = async () => {
  $("confirmTeach").hidden = true;
  try {
    await sky.invoke("teachConfirm");
  } catch (e) {
    fail(e);
  }
};
function release() {
  version++;
  if (recorder?.state === "recording") recorder.stop();
  display?.getTracks().forEach((t) => t.stop());
  display = null;
  video.srcObject = null;
  frameCanvas.width = 0;
  opening = null;
}
function reset() {
  release();
  context?.close();
  context = null;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  voice = busy = false;
  orbTask = "";
  agentFailed = false;
  lastStatus = "";
  clearTimeout(happyTimer);
  setPill("AstraDesk ready", "idle");
  refresh();
}
async function startVoice(automatic) {
  const v = version;
  const session = await sky.invoke("voice", automatic);
  if (v !== version || !session) return;
  voice = true;
  refresh();
  const mic = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
  });
  if (v !== version) {
    mic.getTracks().forEach((t) => t.stop());
    return;
  }
  stream = mic;
  stream.getAudioTracks()[0].onended = () => {
    if (stream === mic) sky.send("stop");
  };
  context = new AudioContext({ sampleRate: session.rate || 24000 });
  await context.audioWorklet.addModule("audio.js");
  if (v !== version) return;
  const processor = new AudioWorkletNode(context, "pcm");
  processor.port.onmessage = (e) => {
    if (voice && v === version) sky.send("audio", e.data);
  };
  context
    .createMediaStreamSource(stream)
    .connect(processor)
    .connect(context.destination);
  await context.resume();
  if (v === version && session.capture) await capture();
}
$("command").onsubmit = async (e) => {
  e.preventDefault();
  if (!$("settings").hidden) return;
  if (input.value.trim()) {
    // Conversation view: the command appears as a grey user bubble and
    // Alfred starts thinking until the first reply arrives. The pill
    // shows the live task; the orb goes to working.
    const text = input.value.trim();
    agentFailed = false;
    orbTask = text;
    submitAt = performance.now();
    setPill(text, "working");
    $("userBubble").textContent = text;
    $("userBubble").hidden = false;
    $("answer").textContent = "";
    $("thinking").hidden = false;
    $("response").hidden = false;
    sky.send("command", text);
    input.value = "";
    refresh();
  } else if (voice) sky.send("stop");
  else await beginVoice();
};
async function beginVoice(automatic = false) {
  const requested = version;
  try {
    if (!prefs?.onboarded) {
      await openSettings();
      return;
    }
    await startVoice(automatic);
  } catch (e) {
    // Stop can close the AudioContext while addModule is still loading.
    // A cancelled start must never shut down the next recording.
    if (requested !== version) return;
    sky.send("stop");
    setTimeout(() => fail(e), 60);
  }
}
$("stop").onclick = () => sky.send("stop");
document.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape") {
    if (!$("settings").hidden) $("back").click();
    else sky.send("hide");
  }
};
function capture() {
  if (opening) return opening;
  const v = version;
  opening = (async () => {
    const s = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 24 },
      audio: false,
    });
    if (v !== version) {
      s.getTracks().forEach((t) => t.stop());
      throw Error("Cancelled");
    }
    display = s;
    s.getVideoTracks()[0].onended = () => {
      if (s === display) sky.send("stop");
    };
    video.srcObject = s;
    await video.play();
  })();
  return opening;
}
const frameCanvas = document.createElement("canvas");
async function media(kind, arg) {
  // "active" only reports whether a capture stream is already running.
  // It must never start one: a picker mid-action would be worse than
  // skipping the re-verify.
  if (kind === "active") return !!display;
  await capture();
  if (kind === "record") {
    const parts = [];
    const blob = await new Promise((resolve, reject) => {
      recorder = new MediaRecorder(display, { mimeType: "video/webm" });
      const current = recorder;
      current.ondataavailable = (e) => parts.push(e.data);
      current.onerror = () => reject(Error("Recording failed"));
      current.onstop = () => resolve(new Blob(parts));
      current.start();
      setTimeout(() => {
        if (current.state === "recording") current.stop();
      }, arg * 1000);
    });
    return blob.arrayBuffer();
  }
  const { videoWidth: w, videoHeight: h } = video;
  const c = kind === "crop" ? document.createElement("canvas") : frameCanvas;
  const r = kind === "crop" ? arg : { x: 0, y: 0, w: 1000, h: 1000 };
  const scale = kind === "crop" ? 1 : Math.min(1, 1440 / Math.max(w, h));
  const width = Math.max(1, Math.round(((w * r.w) / 1000) * scale));
  const height = Math.max(1, Math.round(((h * r.h) / 1000) * scale));
  if (c.width !== width) c.width = width;
  if (c.height !== height) c.height = height;
  c.getContext("2d").drawImage(
    video,
    (w * r.x) / 1000,
    (h * r.y) / 1000,
    (w * r.w) / 1000,
    (h * r.h) / 1000,
    0,
    0,
    c.width,
    c.height,
  );
  return kind === "crop" ? c.toDataURL() : c.toDataURL("image/jpeg", 0.78);
}
sky.on("ui", async (name, data) => {
  if (name === "updateProgress") {
    $("checkUpdates").disabled = !!data;
    $("updateStatus").textContent =
      data ||
      (prefs?.electronVersion
        ? "Electron " + prefs.electronVersion + " · Updates from GitHub"
        : tr("Updates from GitHub"));
    return;
  }
  switch (name) {
    case "setup":
      input.value = data;
      refresh();
      if ($("settings").hidden) $("gear").click();
      break;
    case "reconnect":
      if ($("settings").hidden) openSettings(null, true);
      break;
    case "model":
      displayModel(prefs.provider, data);
      break;
    case "focus":
      expandCommand();
      input.focus();
      break;
    case "status":
      status(data);
      break;
    case "safetyBlock":
      status("Safety check: " + data);
      $("confirmSafety").hidden = false;
      break;
    case "teach":
      status("Teach: next click is circled — confirm to click.");
      $("confirmTeach").hidden = false;
      break;
    case "busy":
      busy = data;
      refresh();
      // While work runs with no reply yet, Alfred is thinking.
      if (busy && !$("answer").textContent.trim()) {
        $("response").hidden = false;
        $("thinking").hidden = false;
        setOrb("thinking");
      } else if (!busy) {
        $("thinking").hidden = true;
        orbTask = "";
        setPill("AstraDesk ready", "idle");
      }
      syncRobotHead();
      break;
    case "reset":
      reset();
      break;
    case "stream":
      latency.fps = data.fps;
      renderLatency();
      break;
    case "release":
      release();
      break;
    case "cancel":
      if (recorder?.state === "recording") recorder.stop();
      break;
    case "media":
      try {
        sky.send("result", data.id, await media(data.kind, data.arg));
      } catch (e) {
        sky.send("result", data.id, null, e.message);
      }
  }
});

// The robot head carries the character now: its LED face blinks,
// glances and reacts to the pointer on its own. The "Alfred
// Thinking..." dots stay as the text indicator beside it.
input.focus();
