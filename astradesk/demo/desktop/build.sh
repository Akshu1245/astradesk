#!/usr/bin/env bash
# Rebuild the cut from a local real-time recording. No live provider calls.
set -euo pipefail
repo="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$repo"
assets="${1:?Pass a directory containing the Kokoro model and voices}"
recording="${2:?Pass a local recording matching cut.json}"
[ -f "$recording" ] || { echo "Recording not found" >&2; exit 1; }
out=$(mktemp -d "${TMPDIR:-/tmp}/astradesk-desktop.XXXXXXXX")
echo "Rendering to $out"
cp "$assets"/{kokoro-v1.0.onnx,voices-v1.0.bin} "$out/"
export FFMPEG="${FFMPEG:-ffmpeg}"
export BLENDER_PYTHON="${BLENDER_PYTHON:-python3.13}"
export VOICE_PYTHON="${VOICE_PYTHON:-python3.12}"
mkdir "$out/frames"
# Hold the first and last frames to give the edit room at either end.
"$FFMPEG" -v error -i "$recording" -an \
  -vf 'fps=30,tpad=start_mode=clone:start=57:stop_mode=clone:stop=120' \
  -q:v 1 -pix_fmt yuvj444p -start_number 0 "$out/frames/%d.jpg"
(cd "$out" && "$BLENDER_PYTHON" "$repo/demo/desktop/studio.py" 2304 12 desk angle right)
"$VOICE_PYTHON" demo/desktop/voice.py "$out"
"$VOICE_PYTHON" demo/desktop/music.py "$out"
node scripts/start.js demo/desktop/render.cjs "$out" final
"$FFMPEG" -v error -i "$out/spot.mp4" -i "$out/mix.wav" -map 0:v -map 1:a \
  -c:v copy -af 'volume=1.5dB,alimiter=limit=0.95:level=0:latency=1' \
  -c:a aac -ar 48000 -b:a 192k -map_metadata -1 \
  -metadata 'title=AstraDesk | A change of scenery' -movflags +faststart "$out/desktop.mp4"
echo "Exported $out/desktop.mp4"
