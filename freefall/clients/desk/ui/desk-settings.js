// The small settings page for the Freefall engine. bar.js calls
// openSettings() and displayModel(); setup.js used to define them.
"use strict";
function displayModel() {}
async function openSettings() {
  sky.send("stop");
  prefs = await sky.invoke("settings");
  $("deskMode").value = prefs.mode;
  $("deskBrain").value = prefs.brain;
  $("deskSpeak").checked = !!prefs.speak;
  $("deskEndMs").value = prefs.end_ms;
  $("deskNote").textContent =
    prefs.mode === "drive"
      ? "Drive needs a one-time consent. Run freefall-windows --mode drive once in a terminal."
      : "";
  $("orbView").hidden = true;
  $("settings").hidden = false;
  document.body.classList.add("settings-open");
}
function closeSettings() {
  $("settings").hidden = true;
  $("orbView").hidden = false;
  document.body.classList.remove("settings-open");
}
$("back").onclick = closeSettings;
$("deskSave").onclick = async () => {
  try {
    prefs = await sky.invoke("save", {
      mode: $("deskMode").value,
      brain: $("deskBrain").value,
      speak: $("deskSpeak").checked,
      end_ms: Number($("deskEndMs").value) || 250,
      onboarded: true,
    });
    closeSettings();
  } catch (e) {
    $("deskNote").textContent = cleanErrorMessage(e);
  }
};

// Show "AstraDesk ready" at start instead of the page's placeholder text.
refresh();
