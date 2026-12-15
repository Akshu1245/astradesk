const $ = (id) => document.getElementById(id);
const input = $("prompt");
const defaultPrompt = input.placeholder;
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
  if (!text) $("userBubble").hidden = true;
  $("answer").textContent =
    wording && text === "Listening…"
      ? wording.listening + "…"
      : wording && text === "Done"
        ? wording.done
        : text;
  $("answer").scrollTop = $("answer").scrollHeight;
}
function fail(e) {
  status(cleanErrorMessage(e));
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
    fail(e);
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
    // Alfred starts thinking until the first reply arrives.
    const text = input.value.trim();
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
      } else if (!busy) {
        $("thinking").hidden = true;
      }
      break;
    case "reset":
      reset();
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

// Alfred's eyes glance around, like Dots 10: a random look every
// 1.2–2.8s, centre 25% of the time. Blink is pure CSS. Both stop under
// prefers-reduced-motion (the CSS kills the blink; this skips glances).
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const glanceEl = document.querySelector(".alfred-glance");
  if (glanceEl) {
    const glance = () => {
      const centre = Math.random() < 0.25;
      const x = centre ? 0 : (Math.random() * 2 - 1) * 3;
      const y = centre ? 0 : (Math.random() * 2 - 1) * 2;
      glanceEl.style.transform = `translate(${x}px, ${y}px)`;
      setTimeout(glance, 1200 + Math.random() * 1600);
    };
    setTimeout(glance, 800);
  }
}
input.focus();
