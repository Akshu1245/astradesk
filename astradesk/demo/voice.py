"""Make the input for a minute of real-time, isolated voice control."""

from pathlib import Path
import json, sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

work = Path(sys.argv[1])
voice = Kokoro(str(work / "kokoro-v1.0.onnx"), str(work / "voices-v1.0.bin"))
track = np.zeros(60 * 16000, dtype=np.float32)
cues = []
for start, text in [
    (2, "Scroll down."),
    (6, "How much flour do I need?"),
    (14, "How much mozzarella?"),
    (21, "Scroll down."),
    (26, "Point to the start timer button."),
    (35.8, "Press space."),
    (40, "Point to the pause button."),
    (47, "Press space."),
    (50, "Scroll up."),
    (54.5, "Scroll up."),
]:
    clip, rate = voice.create(text, voice="af_heart", speed=1.03, lang="en-us")
    wave = resample_poly(clip, 16000, rate)
    first, last = np.flatnonzero(abs(wave) > 0.006)[[0, -1]]
    wave = wave[max(0, first - 600) : last + 700]
    wave *= 0.83 / max(abs(wave))
    i = int(start * 16000)
    track[i : i + len(wave)] = wave
    cues.append(dict(start=start, end=round(start + len(wave) / 16000, 3), text=text))
sf.write(work / "commands.wav", track, 16000, subtype="PCM_16")
(work / "cues.json").write_text(json.dumps(cues, indent=2) + "\n")
print(cues)
