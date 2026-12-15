# Linux desktop timing test

I wanted to see if I could change my wallpaper without saying a filename. The page shows three planets. I asked for “the one with the rings.” By the time I asked AstraDesk to copy it, there were three images in Downloads too.

## What actually ran

I started with a fresh Debian 13 virtual machine running Xfce. I set [the gallery](../../docs/wallpapers/index.html) as Chromium’s startup page and put two other pictures in Downloads. I also put a copy of Daybreak in Pictures. The gallery was open to anyone on GitHub Pages during the recording. You can try it yourself.

I ran the Linux build of AstraDesk in that machine. A generated male voice played through a virtual microphone. The playback script queued the next request as the task progressed. I kept my ChatGPT login on the host Mac, using a test connection over SSH between the guest app and [AstraDesk’s Codex client](../../app/codex.js). Only the guest’s screen and audio went into the task. I used GPT-6.3 Astra Fast with instructions to stay in the graphical interface and prefer keyboard shortcuts for files.

AstraDesk’s [Linux driver](../../app/linux.js) performed the model’s clicks and keystrokes. I didn’t supply coordinates, hand it a file path to the wallpaper or use a script to apply it. The start page is a deliberate shortcut. This tests picking the right image and working across apps, and skips searching the web for a gallery.

## How long I waited

The wait runs from the end of speech to the first action request. Opening a menu, checking the result and taking another action can add several seconds.

| Spoken request | First action | Wait |
| --- | --- | ---: |
| “Open Chrome.” | Launch Chromium | 2.47 s |
| “Let’s check out the space collection.” | Click Space collection | 3.05 s |
| “Can you download the one with the rings?” | Click Download under Orbit | 3.42 s |
| “Open my Downloads folder.” | Launch the file manager | 3.53 s |
| “Copy that image over to Pictures.” | Select Orbit.jpg | 4.04 s |
| “Now make that picture my wallpaper and show me the desktop.” | Right-click the copy | 3.57 s |

**The median was 3.47 seconds.** For the last request the model had to read the menu, choose “Set as wallpaper” and minimize two windows. You can see all eight action batches in [run.json](run.json). The model answered “Wallpaper set. Desktop shown.” about nine seconds after I finished speaking.

I used the guest clock for the actions. To find the ends of the spoken clips, I ran FFmpeg’s `silencedetect` on the uncut audio at −40 dB with a 400 ms minimum gap. These numbers include the voice detector, the host connection and the model. They come from one selected run. Different models, desktops, prompts and connections change the timing.

I recorded five takes while working on the voice, pacing and files. One stopped when the model returned an invalid action batch. In another it asked for confirmation before changing the wallpaper. The results here are from the take with extra files. This isn’t a five-run success rate or a speed comparison with [Google Gemini Live](../README.md).

## Check the result

I read the desktop setting back from Xfce and checked SHA-256 for both copies. The active wallpaper was `/home/sky/Pictures/Orbit.jpg`. Both files matched [the published image](../../docs/wallpapers/Orbit.jpg). To check the recorded hashes, action batches and median from the repo root, run `node --test test/desktop-demo.test.js`.

To repeat the task, use a fresh test desktop, point Chromium’s startup page at [the gallery](https://anilkumara9.github.io/astradesk/wallpapers/), and give the six commands above. Use the [source build](../../README.md#build-from-source) with ChatGPT selected to try the same model. These read-only checks work on the single-display Xfce setup I used.

```sh
sha256sum "$HOME/Downloads/Orbit.jpg" "$HOME/Pictures/Orbit.jpg"
xfconf-query -c xfce4-desktop -lv | grep last-image
```

## Offline rendering tools

These tools require your own local recording with the timing in [cut.json](cut.json). No recording is included. [build.sh](build.sh) edits the saved recording. It never launches the voice assistant or sends input to your desktop. I tested the export on an Apple silicon Mac with Node.js 22, FFmpeg with H.264 support and separate Python environments for Blender and speech.

1. Run `npm ci` at the repo root. Install FFmpeg and make sure `ffmpeg` is on your path, or set `FFMPEG` to its absolute path.
2. Download [kokoro-v1.0.onnx and voices-v1.0.bin](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into the same directory.
3. Run these commands, substituting the two local paths.

```sh
work="$(mktemp -d)"
python3.13 -m venv "$work/studio"
python3.12 -m venv "$work/speech"
"$work/studio/bin/pip" install bpy==5.2.5
"$work/speech/bin/pip" install numpy scipy soundfile kokoro-onnx==0.6.1
export BLENDER_PYTHON="$work/studio/bin/python"
export VOICE_PYTHON="$work/speech/bin/python"
bash demo/desktop/build.sh /path/to/kokoro-files /path/to/recording.mp4
```

The script prints a temporary directory containing the export and intermediate files. Allow a few gigabytes of free space. The rebuild uses the compressed recording and holds the first frame for the opening shot. Fonts, rendering and compression may vary.

- [studio.py](studio.py) builds the desk, display, keyboard, lights and cameras.
- [cut.json](cut.json) contains the edit times, camera moves and lines. [render.cjs](render.cjs) and [cut.html](cut.html) project the footage onto the monitor in a hidden Electron window.
- [voice.py](voice.py) recreates the voice. [music.py](music.py) synthesizes the score and mixes the audio.

## Credits

[OpenAI’s Skydive](https://openai.com/index/meet-skydive/) inspired AstraDesk. I built the app and made this independent demo with GPT-6.3 Astra in Codex. I used [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) with the `am_michael` and `am_fenrir` voices. The music, studio scene and [wallpapers](wallpapers.cpp) are original.

To render the planet from source, use a C++17 compiler and FFmpeg. The other palette indices are 0 for Tidal, 2 for Eclipse and 3 for Daybreak.

```sh
c++ -std=c++17 -O3 demo/desktop/wallpapers.cpp -o /tmp/astradesk-wallpapers
/tmp/astradesk-wallpapers 1 5120 | ffmpeg -f rawvideo -pixel_format rgb24 \
  -video_size 5120x2880 -i pipe:0 -vf scale=3840:2160:flags=lanczos \
  -frames:v 1 -q:v 2 -pix_fmt yuvj444p Orbit.jpg
```
