# Open-source projects worth reusing in Windows Freefall

Checked 2026-12-16. Stars and push dates are from GitHub search on that day. Certainty labels: [Certain] read on the source page, [Likely] strong signal, [Uncertain] not verified.

## Ranked by value to Freefall

1. **sherpa-onnx** (k2-fsa/sherpa-onnx, ~16.6k stars, Apache-2.0). Official Rust crate `sherpa-onnx` 2.0.4: offline and streaming speech-to-text, text-to-speech, voice activity detection (Silero VAD), denoising. Links statically by default and downloads prebuilt Windows libraries in its build script. [Certain, docs.rs]
   - Use: replace Freefall's energy-threshold voice detector with Silero VAD (about 2 MB), so --listen stops cutting words or triggering on fan noise. Later: local speech-to-text (Moonshine) and Piper/Kokoro voices with no API key.
   - Risk: the build script downloads archives from GitHub releases at build time; pin the version.
2. **Windows OCR** (built into Windows, `Media_Ocr` feature of the `windows` crate already in use). 0 MB, no download. [Certain the feature exists; untested here]
   - Use: read text off apps that expose no UI Automation list (games, some Electron or Java apps), so the brain still gets text.
3. **terminator** (mediar-ai/terminator, ~1.7k stars, MIT, Rust, Windows only). Playwright-style UI Automation selectors (`name:Seven`, `role:Button`, `window:Calculator`), background actions without taking the cursor, workflow recording, crate `terminator-rs`. Claims ">95% success" and "100x faster" by replaying recorded workflows and calling AI only to recover; those are its own marketing figures. [Certain on features; Uncertain on claims; last push 2026-06, may be slowing]
   - Use: borrow its selector and focus-restore ideas, and the "record once, replay without AI" pattern, for repeated tasks. Taking it as a dependency is heavy; copying ideas is cheaper.
4. **UFO2** (microsoft/UFO, ~10k stars, MIT, Python). Mixes UI Automation with vision and calls app APIs (COM for Word, Excel, Outlook) instead of clicking. [Likely]
   - Use: ideas only. COM calls for Office are far more reliable than clicking; worth a later step.
5. **windows-capture** (NiiightmareXD/windows-capture, ~540 stars, MIT, Rust). Windows Graphics Capture plus DXGI Desktop Duplication, which reports changed screen regions from the OS. [Likely]
   - Use: small gain only. framepipe already skips unchanged frames; OS dirty regions would save a little CPU in full-screen mode.
6. **fast_image_resize** (Cykooz, ~470 stars, Apache-2.0, SIMD). [Likely] Low gain: model time dominates.

## Looked at and not recommended now
- **Windows-MCP** (CursorTouch, ~13k stars, MIT, Python): a full-control MCP server; overlaps with what Freefall does and is not Rust.
- **OmniParser** (microsoft, ~25.7k stars): screen parser, heavy, needs GPU to be fast, model licences unclear. [Uncertain]
- **uiautomation-rs**, **enigo**, **xcap**: Freefall's Windows client already does UI Automation, input and capture directly with the `windows` crate, so these add little.
- **Piper (rhasspy/piper)**: last push 2025-08; its successor may be under a different (GPL) licence. Use Piper voices through sherpa-onnx instead. [Uncertain]

## Suggested order
Silero VAD through sherpa-onnx, then Windows OCR fallback, then a record-and-replay mode inspired by terminator.

Freefall is MIT, Copyright (c) 2026 Freefall contributors; keep that notice when reusing any of the above.
