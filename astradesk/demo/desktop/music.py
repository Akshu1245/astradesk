"""An original stereo score, foley and command mix. All cue times are seconds."""

from pathlib import Path
import json
import sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
from scipy.ndimage import maximum_filter1d, uniform_filter1d

work = Path(sys.argv[1])
edit = json.loads(Path(__file__).with_name("cut.json").read_text())
rate = 48000
n = 40 * rate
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


def pad(at, key, length, level, pan=0):
    t = clock(length)
    hz = 440 * 2 ** ((key - 69) / 12)
    x = t * tau * hz
    s = (
        np.sin(x) * 0.56
        + 0.26 * np.sin(1.002 * x + 0.8)
        + 0.2 * np.sin(x * 0.997)
        + 0.12 * np.sin(x * 2.002)
    )
    env = (
        (1 - np.exp(-5.7 * t)) * np.minimum(1, (length - t) / 0.50) * np.exp(-0.43 * t)
    )
    add(at, s * env, level, pan)


def pop(at, k=1):
    t = clock(0.072)
    s = noise(t, 1200, 7300) * np.exp(-t * 156) * 0.47 + np.sin(
        tau * (860 * k * t + 0.92 * (1 - np.exp(-t * 94)))
    ) * np.exp(-t * 101)
    add(at, s, 0.122, -0.17)
    add(at + 0.043, s, 0.062, 0.23)


def lift(at, length, size):
    t = clock(length)
    for p in [-0.6, 0.6]:
        tone = np.sin(tau * (124 * t + 286 * t * t / (2 * length)))
        add(
            at,
            (tone * 0.19 + noise(t, 130, 2600)) * np.sin(t * np.pi / length) ** 3,
            size,
            p,
        )


# FM keys with a syncopated low bass, swung hats, then a suspended resolution.
chords = [
    (29, [53, 57, 60, 64, 67]),
    (33, [52, 55, 60, 64, 71]),
    (26, [53, 57, 60, 64, 69]),
    (28, [52, 59, 62, 67, 71]),
]
for bar in range(20):
    pos = 2 * bar
    root, keys = chords[(bar + 2) % 4]
    if bar >= 15:
        root, keys = chords[[0, 1, 2, 0, 0][bar - 15]]
    if bar < 2 or 13 <= bar <= 15 or bar >= 17:
        for j, k in enumerate(keys):
            pad(pos + 0.018 * j, k, 2.72 if bar != 19 else 1.76, 0.057, (j - 2) / 3)
    if bar < 2:
        for j, k in enumerate(keys[1:]):
            note(pos + 0.275 * j, k + 12, 1.53, 0.048, (j - 2) * 0.25, chime=True)
        continue
    if bar in (14, 19):
        continue
    if bar != 18:
        for d, v, k in [
            (0, 0.214, 0),
            (0.756, 0.123, 12),
            (1.245, 0.157, 7),
            (1.525, 0.145, 12),
        ]:
            if bar == 13 and d > 0.8:
                continue
            note(pos + d, root + k, 0.39 if d == 0 else 0.21, v, bass=True)
        for d, level in [(0.017, 0.057), (0.642, 0.028), (1.14, 0.041)]:
            for j, k in enumerate(keys):
                note(pos + d + j * 0.008, k, 0.86, level, (j - 2) / 3)
        for d in [0, 0.744, 1.248]:
            if d == 0.744 and bar % 2 == 0:
                continue
            kick(pos + d, 0.89 if d == 0 else 0.66)
        for d in [0.509, 1.51]:
            rim(pos + d)
        for j in range(8):
            if j % 2 == 0 and j < 4:
                continue
            t = clock(0.13)
            add(
                pos + j * 0.25 + rng.uniform(-0.005, 0.006),
                noise(t, 5500, 11800) * np.exp(-t * (42 if j % 2 else 88)),
                0.034 if j % 2 else 0.019,
                rng.uniform(-0.65, 0.65),
            )
    if bar in [3, 4, 6, 8, 9, 11, 12, 15, 16]:
        pattern = [0, 2, 4, 3, 1] if bar % 2 else [3, 1, 0, 2, 4]
        for j, idx in enumerate(pattern):
            note(
                pos + 0.248 + 0.369 * j,
                keys[idx] + 12,
                1.32,
                0.032 if j else 0.05,
                0.42 * np.sin(j * 2),
                chime=True,
            )
for s in [
    2.79,
    4.26,
    8.7,
    12.13,
    15.22,
    17.52,
    21.67,
    23.72,
    26.92,
    29.88,
    32.04,
    33.72,
    36.42,
]:
    lift(s - 0.19, 0.35, 0.026)
for at, k in [
    (4.56, 0.78),
    (8.55, 1.12),
    (12.64, 1.18),
    (16.04, 0.86),
    (18.29, 0.96),
    (22.04, 1.24),
    (22.25, 1.15),
    (22.41, 0.99),
    (27.42, 0.68),
    (29.46, 0.95),
    (29.74, 1.08),
]:
    pop(at, k)
for t in (13.66, 22.86):
    note(t, 81, 1.08, 0.065, 0.24, chime=True)
    note(t + 0.14, 86, 1.19, 0.06, -0.28, chime=True)
lift(28.57, 1.6, 0.078)
for p in [-0.48, 0.48]:
    air(29.42, 1.25, 0.026, 4800)
    note(29.97, 29, 1, 0.235, p, bass=True)
    for i, k in enumerate([60, 64, 67, 69, 72, 76, 79, 81, 84]):
        note(29.94 + 0.076 * i, k, 1.9, 0.033, p, chime=True)
for i, k in enumerate([65, 72, 76, 81]):
    note(36.48 + i * 0.153, k, 2.5, 0.099, (-0.4, 0.15, -0.15, 0.4)[i], chime=True)
for k in (41, 48, 53, 57, 60, 64):
    pad(36.6, k, 3.29, 0.058, 0.26)
t = clock(40)
music = mix.copy()
mix[:] = 0
voice = np.zeros(n)
for i, row in enumerate(edit["lines"]):
    at = row["at"]
    speech, sr = sf.read(work / f"line{i}.wav")
    y = resample_poly(speech, rate, sr)
    j = round(at * rate)
    voice[j : j + len(y)] = y
    for d, l, p in [
        (0.018, 0.043, -0.47),
        (0.034, 0.036, 0.41),
        (0.057, 0.026, 0.33),
        (0.086, 0.019, -0.38),
    ]:
        add(at + d, y, l, p)
mix += voice[:, None]
mix *= 1.23
duck = uniform_filter1d(
    np.minimum(1, maximum_filter1d(abs(voice), size=int(rate * 0.29)) * 4.7),
    size=int(rate * 0.26),
)
music *= (np.minimum(1, t * 5) * np.minimum(1, (40 - t) * 1.5) * (0.63 - 0.32 * duck))[
    :, None
]
mix += music
sf.write(work / "mix.wav", 0.98 * np.tanh(mix), rate, subtype="PCM_24")
