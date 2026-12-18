# Small CPU models for Windows Freefall (checked 2026-12-16)

Verdict: no 8-24 MB model can plan or control a computer. Tiny models work for
speech in and out; the planner needs ~300 MB minimum, and only because the
Windows client already reads the UI Automation element list as text.

## Already in Freefall (CPU, ONNX via onnx-asr)
- whisper:small ~250 MB, canary:180m-flash ~580 MB, parakeet:v3 ~670 MB
- planner: ollama / lmstudio / vllm / openai-compatible providers already wired
- no local text-to-speech on Windows

## Speech to text: add Moonshine
- Moonshine v2 (moonshine-ai/moonshine, MIT): Tiny 34M, Small 123M, Medium 245M params; streaming; Windows library.
- Paper: Moonshine Tiny beats Whisper tiny.en on LibriSpeech other (11.7 vs 15.5 WER); Small reported 165 ms vs ~17 s for Whisper large-v3 (vendor figure).
- 1 MB "micro" models exist for fixed command words only, not free speech.
- File size of the int8 Tiny build: not verified.

## Text to speech
- Windows built-in voices (SAPI/OneCore): 0 MB, already on the laptop. Start here.
- Piper (Open Home Foundation): 21-137 MB per voice, ~390 ms to first sound (Micdrop, M2).
- Kitten TTS 0.8 nano: 15M params, 25 MB file; Picovoice measured 10.5 s to first audio, 320 MB RAM.
- TinyTTS: 1.6M params, ~3.4 MB ONNX, self-reported 86 ms; one author, quality unverified.
- Kokoro 82M: 92 MB q8, 0.9-1.3 s first sentence; better voice, slower.

## Control without any AI model
Already in Freefall's Windows client: SendInput mouse and keys, Background mode
(acts without moving the pointer), UI Automation Invoke/Toggle/Select/Expand/
Value by element number, and an English "instant commands" grammar (open,
scroll, tabs, zoom, press, type, click) matched before any model call.
Gaps found in the code (clients/core/src/session.rs):
- `open "app"` returns "this client cannot open apps or folders yet" outside dry-run.
- `say "..."` replies are stored, never spoken.
Both fixable with no AI: ShellExecute plus a Start menu shortcut index for open,
ms-settings: links for Settings pages, Windows' built-in voice for say.

## Small text planners (via ollama, already supported)
- Qwen3.5: BFCL-V4 0.8B 25.3, 2B 43.6, 4B 50.3; TAU2-Bench 0.8B 11.6, 2B 48.8, 4B 79.9 (vdf.ai, from model cards).
- LFM2.5-1.2B (Liquid AI): community reports good CPU tool calling; no figure checked.

## Planner / screen control
- FunctionGemma 270M (Google): ~290-300 MB, 125 tok/s on phone CPU, BFCL simple 61.6, live multiple 25.7; needs fine-tuning for multi-turn (Distil Labs).
- GUI-Actor-2B (Microsoft): ScreenSpot-v2 88.6, ScreenSpot-Pro 36.7; UI-TARS-2B 84.7 / 27.7. ~2B params = roughly 1.5-2 GB at 4-bit; several seconds per step on CPU (estimate).
- Plan: give a small text model the UIA element list (ids, names, roles) and let it pick an element id; use a 2B vision model only when UIA has no element.

Sources: github.com/moonshine-ai/moonshine, arxiv.org/html/2410.15608v2,
micdrop.dev (STT and TTS rankings 2026), picovoice.ai/blog/on-device-tts,
github.com/tronghieuit/tiny-tts, github.com/microsoft/GUI-Actor,
huggingface.co/unsloth/functiongemma-270m-it-GGUF, distillabs.ai blog.
