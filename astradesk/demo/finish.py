"""Encode the web videos, captions, still and looping README preview."""

from pathlib import Path
import json, os, subprocess, sys

work = Path(sys.argv[1])
dest = Path(sys.argv[2])
dest.mkdir(parents=True, exist_ok=True)
here = Path(__file__).parent


def ffmpeg(*args):
    subprocess.run(
        [os.environ.get("FFMPEG", "ffmpeg"), "-y", "-loglevel", "error", *args],
        check=True,
    )


def stamp(t):
    return f"00:{int(t // 60):02d}:{t % 60:06.3f}"


def captions(name, rows):
    lines = ["WEBVTT", ""]
    for start, end, text in rows:
        lines.extend([f"{stamp(start)} --> {stamp(end)} line:12%", text, ""])
    (dest / (name + ".vtt")).write_text("\n".join(lines))


def movie(title, video, audio, out, gain, args):
    ffmpeg(
        "-i",
        work / video,
        "-i",
        work / audio,
        "-map",
        "0:v",
        "-map",
        "1:a",
        "-map_metadata",
        "-1",
        "-metadata",
        "title=" + title,
        *args,
        "-af",
        f"volume={gain}dB,alimiter=limit=0.94:level=0:latency=1",
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        "-ar",
        "48000",
        "-movflags",
        "+faststart",
        dest / out,
    )


movie(
    "AstraDesk | Hands full?",
    "spot.mp4",
    "mix.wav",
    "astradesk.mp4",
    2,
    ["-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p"],
)
movie(
    "AstraDesk | Gemini Live at 1× speed",
    "replay.mp4",
    "commands.wav",
    "replay.mp4",
    1,
    ["-c:v", "copy"],
)
ffmpeg(
    "-ss",
    "3.42",
    "-i",
    dest / "astradesk.mp4",
    "-frames:v",
    "1",
    "-vf",
    "scale=1280:720:flags=lanczos",
    "-q:v",
    "2",
    dest / "poster.jpg",
)
ffmpeg(
    "-ss",
    "29.5",
    "-i",
    dest / "replay.mp4",
    "-frames:v",
    "1",
    "-vf",
    "scale=1280:-2",
    "-q:v",
    "2",
    dest / "replay.jpg",
)
ffmpeg(
    "-i",
    work / "loop.mp4",
    "-filter_complex",
    "split[a][b];[a]palettegen=max_colors=208:stats_mode=full[p];"
    "[b][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle",
    "-loop",
    "0",
    dest / "astradesk.gif",
)

cues = json.loads((work / "cues.json").read_text())
captions("replay", [(row["start"], row["end"] + 0.5, row["text"]) for row in cues])
cuts = json.loads((here / "cut.json").read_text())
rows = [(0, 2.5, "[Music] Hands full?")]
for cut, following in zip(cuts, cuts[1:]):
    if "clip" in cut or "title" in cut:
        continue
    delta = cut["start"] - cut["at"]
    for row in cues:
        time = row["start"] + delta
        if cut["start"] <= time < following["start"]:
            rows.append((time, row["end"] + delta + 0.5, row["text"]))
rows.append((cuts[-2]["start"], 30, "AstraDesk. Your desktop, hands free."))
captions("astradesk", rows)
