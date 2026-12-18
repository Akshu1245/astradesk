# 15-minute test on a Windows laptop

Goal: find out whether Freefall's Windows client runs at all, with these
changes. The first two runs are dry runs: they watch the screen and plan, and
click nothing. The open runs at the end open Calculator, Downloads and the
Wi-Fi Settings page, and nothing else.
The brain uses Freefall's scripted demo model, so no API key and no network.

Needs (install once): Git (with your name and email set, which `git am` needs), Python 3.11+, Rust (rustup.rs) and the
"Desktop development with C++" part of Visual Studio Build Tools.

In PowerShell:

```powershell
git clone https://github.com/walidboulanouar/freefall C:\ff
cd C:\ff
git checkout 736c837
git am path\to\0001-Windows-faster-frames-change-tracking-and-an-idle-he.patch path\to\0002-Windows-voice-requests-with-listen.patch path\to\0003-Windows-open-apps-folders-and-Settings-pages-and-spe.patch

# Window 1: the brain
py -m venv .venv
.venv\Scripts\pip install -e .
.venv\Scripts\freefall serve --provider fake:demo --decider local --stt fake:search

# Window 2: the Windows client
cd C:\ff
$env:CARGO_TARGET_DIR = "C:\ft"
cargo run --release --locked --manifest-path clients\Cargo.toml -p freefall-windows --bin freefall-windows -- --text "hi" --seconds 30
```

Then the voice test, in window 2 (say anything, then pause or press Enter;
the demo speech-to-text hears any speech as "search"):

```powershell
cargo run --release --locked --manifest-path clients\Cargo.toml -p freefall-windows --bin freefall-windows -- --listen --seconds 30
```

The text run should also say its reply out loud with the Windows voice
("This is a dry run..."). Add `--quiet` to turn speech off.

Then the open runs (each opens one thing; close it afterwards):

```powershell
cargo run --release --locked --manifest-path clients\Cargo.toml -p freefall-windows --bin freefall-windows -- --mode background --text "open Calculator" --seconds 20
cargo run --release --locked --manifest-path clients\Cargo.toml -p freefall-windows --bin freefall-windows -- --mode background --text "open Downloads" --seconds 20
cargo run --release --locked --manifest-path clients\Cargo.toml -p freefall-windows --bin freefall-windows -- --mode background --text "open wifi settings" --seconds 20
```

If it says "no speech heard", check Settings > Privacy & security >
Microphone > "Let desktop apps access your microphone".

What to send back: the last 20 lines of both windows (a screenshot is fine).
Esc twice stops the client at any time.

Not tested anywhere yet: every Windows-only part (screen capture, microphone, UI
Automation, keyboard hooks, the Start menu launcher and the Windows voice). The patch was type-checked for Windows and its
shared logic passes all tests on Linux. Whether `pip install -e .` works on
Windows is also untested.


## Patch 4: Silero voice detection (opt-in)

Build with `--features silero`, then pass `--listen --silero C:\ff\silero_vad.onnx`
(or put `silero_vad.onnx` next to `freefall-windows.exe`). The listening line says
`listening (silero)` or `listening (energy)`. The model is sherpa-onnx's
`silero_vad.onnx`, SHA256 9e2449e1087496d8d4caba907f23e0bd3f78d91fa552479bb9c23ac09cbb1fd6.
The default build is unchanged. Full steps: PROMPT-PATCH-4-SILERO.md.
