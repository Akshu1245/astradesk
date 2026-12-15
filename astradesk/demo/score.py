"""An original stereo score, foley and command mix. All cue times are seconds."""

from pathlib import Path
import json, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
from scipy.ndimage import maximum_filter1d, uniform_filter1d

work = Path(sys.argv[1])
shots = json.loads(Path(__file__).with_name("cut.json").read_text())
rate = 48000
n = 30 * rate
mix = np.zeros((n, 2))
rng = np.random.default_rng(2026)
tau = 2 * np.pi


def add(at, sound, level, pan=0):
    start = round(at * rate)
    if start < 0:
        sound = sound[-start:]
        start = 0
    end = min(start + len(sound), n)
    balance = np.sqrt([1 - pan, 1 + pan])
    mix[start:end] += sound[: end - start, None] * balance * level


def clock(length):
    return np.arange(round(rate * length)) / rate


def noise(t, low, high):
    filt = butter(2, (low, high), btype="bandpass", fs=rate, output="sos")
    sound = sosfilt(filt, rng.normal(size=len(t)))
    return sound / sound.std()


def note(at, key, length, level, pan=0, bass=False, chime=False):
    t = clock(length)
    f = 440 * 2 ** ((key - 69) / 12)
    phase = tau * f * t
    if bass:
        phase += 1.25 * (1 - np.exp(-48 * t))
        sound = np.tanh(
            1.35 * np.sin(phase) + 0.34 * np.sin(2 * phase) + 0.1 * np.sin(3 * phase)
        )
        env = np.exp(-t * 2.2)
    else:
        tone = 0.64 * np.sin(phase + 0.72 * np.sin(phase * 2.004) * np.exp(-t * 16))
        tone += 0.32 * np.sin(phase * 1.003) + 0.12 * np.sin(phase * 3.002) * np.exp(
            -t * 9
        )
        if chime:
            tone += 0.28 * np.sin(phase * 2.72) * np.exp(-t * 11)
        sound = tone
        env = np.exp(-t * (4 if chime else 6.5))
    env *= np.minimum(1, t * 200) * np.minimum(1, (length - t) * 32)
    add(at, sound * env, level, pan)
    if not bass:
        add(at + 0.164, sound * env, level * 0.15, -pan)
        add(at + 0.34, sound * env, level * 0.08, pan)


def kick(at, strength=1):
    t = clock(0.34)
    phase = tau * (51 * t + 2.14 * (1 - np.exp(-43 * t)))
    add(at, np.tanh(1.5 * np.sin(phase)) * np.exp(-13 * t), 0.34 * strength)


def rim(at):
    t = clock(0.15)
    stick = (np.sin(tau * 347 * t) + 0.6 * np.sin(tau * 887 * t)) * np.exp(-t * 57)
    add(at, stick, 0.116, -0.12)
    for offset in [0, 0.013, 0.021]:
        add(
            at + offset,
            noise(t, 1000, 7100) * np.exp(-t * 38),
            0.032,
            rng.uniform(-0.5, 0.5),
        )


def air(at, length, level, freq=6200):
    t = clock(length)
    env = np.sin(np.pi * t / length) ** 2
    for p in [-0.7, 0.7]:
        x = noise(t, 300, freq)
        add(at, x * env, level, p)


# Electric piano, short bass notes, syncopated rim and loose shaker at 120 BPM.
chords = [
    (29, [57, 60, 64, 67]),
    (33, [55, 60, 64, 71]),
    (26, [53, 57, 60, 64]),
    (31, [53, 57, 59, 64]),
]
for bar in range(13):
    pos = bar * 2
    root, keys = chords[bar % 4]
    for beat, vol in [(0, 0.078), (0.77, 0.05), (1.36, 0.059)]:
        for j, k in enumerate(keys):
            note(pos + beat + 0.011 * j, k, 1.12, vol, pan=(j - 1.5) * 0.32)
    for delta, interval, length in [
        (0, 0, 0.43),
        (0.74, 12, 0.19),
        (1, 7, 0.29),
        (1.64, 12, 0.24),
    ]:
        note(pos + delta, root + interval, length, 0.19, bass=True)
    if bar in [0, 4, 6, 8, 11, 12]:
        for i, k in enumerate([keys[2], keys[3], keys[1] + 12]):
            note(
                pos + 0.24 + i * 0.375, k + 12, 0.55, 0.049, -0.2 + i * 0.16, chime=True
            )
    for d in [0, 0.748, 1.257]:
        kick(pos + d, 0.95 if d == 0 else 0.65)
    if bar != 0:
        rim(pos + 0.506)
        rim(pos + 1.506)
    for beat in range(8):
        t = clock(0.122)
        add(
            pos + beat * 0.25 + (0.013 if beat % 2 else 0),
            noise(t, 7200, 14500) * np.exp(-t * (36 if beat % 2 else 83)),
            0.018 if beat % 2 else 0.012,
            (-1) ** beat * 0.42,
        )

# Texture for the flour, dough, moving screen and oven.
air(0, 1.35, 0.013, 10400)
for at in [1.26, 1.79, 5.96, 8.41, 11.52, 12.34, 16.3, 24.84, 25.45]:
    air(at - 0.05, rng.uniform(0.14, 0.36), 0.008, rng.uniform(900, 5200))
    t = clock(0.18)
    add(at, noise(t, 64, 342) * np.exp(-t * 21), 0.046, -0.23)
for at in [2.47, 4.65, 15.68, 26.69]:
    air(at - 0.21, 0.38, 0.014)
for at in [4.57, 9.40, 15.52, 19.99, 23.40]:
    note(at, 81, 0.45, 0.074, 0.05, chime=True)
    note(at + 0.079, 88, 0.36, 0.05, 0.25, chime=True)
for i, k in enumerate([48, 55, 64, 67, 71, 74, 79]):
    note(26.75 + i * 0.058, k, 1.9, 0.105, (i - 3) * 0.18, chime=True)
note(26.75, 36, 1.5, 0.20, bass=True)
kick(26.75, 0.65)
for i, k in enumerate([79, 83, 86]):
    note(27.55 + 0.16 * i, k, 1.55, 0.07, 0.15, chime=True)
# Reverb tail without recording a room.
for delay, level in [
    (0.031, 0.114),
    (0.043, 0.092),
    (0.07, 0.065),
    (0.17, 0.055),
    (0.27, 0.042),
]:
    shift = round(delay * rate)
    mix[shift:] += mix[:-shift, ::-1] * level

# Use exactly the samples that opened each voice turn, with music ducking.
audio, sr = sf.read(work / "commands.wav")
audio = resample_poly(audio, rate, sr)
spoken = np.zeros(n)
for shot, following in zip(shots, shots[1:]):
    if "clip" in shot or "title" in shot:
        continue
    i, j = round(shot["start"] * rate), round(following["start"] * rate)
    k = round(shot["at"] * rate)
    spoken[i:j] = audio[k : k + j - i]
mask = maximum_filter1d(np.abs(spoken) > 0.006, int(0.44 * rate)).astype(float)
duck = uniform_filter1d(mask, int(0.22 * rate))
mix *= (0.69 - 0.49 * duck)[:, None]
mix += np.tanh(spoken[:, None] * 1.8) * 0.82
mix[:960] *= np.linspace(0, 1, 960)[:, None]
mix[-rate:] *= np.linspace(1, 0, rate)[:, None]
sf.write(work / "mix.wav", 0.96 * np.tanh(mix), rate, subtype="PCM_24")
