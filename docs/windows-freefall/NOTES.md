# windows-freefall (work in progress)

Goal: a Windows build of the Freefall voice and screen agent that measurably beats Freefall's own Windows preview.

## What Freefall's Windows preview actually is (read from walidboulanouar/freefall @ 736c837)
- Rust client in clients/windows: Windows.Graphics.Capture, UI Automation grounding, Background mode, safety gate, Esc-twice stop. Python brain does the planning.
- Its README says none of the Windows code has run on a real Windows machine (type-checked only).
- Headless command line, text only: no microphone, no GUI, drive mode refused, primary monitor only.
- One frame per second, fixed. No changed_rect (the macOS client sends one), 1920 px frames (macOS: 1280).
- Per frame: full-size copy, second full-size copy, per-pixel downscale, BGRA to BGR conversion, JPEG, even when nothing changed.
- It does not use LiveKit, WebRTC, VideoToolbox, H.264 or Opus on any platform: frames are JPEG and audio is PCM16 over a local WebSocket.

## framepipe/ (done, std only, tested here on Linux)
- shrink_bgr24: one-pass crop + downscale + BGR24, byte-identical to Freefall's output at the same width (300 random cases plus 1080p, 1440p, 4K).
- FrameGate: port of the macOS change detector, gives changed_rect.
- Pacer: send on change up to 4 fps, heartbeat every 1 s.
- BENCH.md: frame cost vs Freefall's own functions on this machine (4 cores).

## Next (needs Freefall's pinned crates downloaded)
1. Wire framepipe into a fork of clients/windows: reuse the staging texture, skip all work when Windows reports no new frame, send changed_rect.
2. Run Freefall's Rust tests and the Windows type-check (cargo check --target x86_64-pc-windows-msvc).
3. Microphone (WASAPI, 24 kHz PCM16) so voice works on Windows.
Untested until run on a Windows laptop: everything that touches Windows APIs.

Licence: Freefall is MIT (Copyright (c) 2026 Freefall contributors); framepipe/src/reference.rs is a verbatim copy used as the baseline, see framepipe/LICENSE-FREEFALL.


## Status (Dec 16, 02:15 UTC)

Patch on Freefall 736c837: `patches/0001-...patch` (also `freefall-windows-fast.bundle`).
12 files, +628/-76. All client tests pass on Linux; Windows type-check and clippy clean.
- One-pass crop+scale+BGRA->BGR from mapped staging rows (byte-identical, threaded), 1280 px cap.
- Staging texture reused; no readback/encode when Windows sends no new frame.
- macOS FrameGate ported to core: changed_rect on every Windows frame; unchanged frames reuse the JPEG.
- 250 ms polling for change-tracking capture, 1 s idle heartbeat (was fixed 1 frame/s).
Laptop test steps: TEST-ON-WINDOWS.md. Nothing pushed to GitHub.

Update 02:40 UTC: patch 0002 adds `--listen` (voice): the brain's VAD ported to Rust
(identical events in a parity test), WASAPI mic on Windows, Enter ends speech early.
Tested end to end against the real Python brain with a fake mic. 21 files, +1271/-90.
