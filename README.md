# freefall-desk

Screen control and system control for the desktop, in one repo. Two apps live side by side here; they are not blended into one codebase.

| Folder | What it is | Language | Upstream |
|---|---|---|---|
| `freefall/` | Freefall voice and screen agent, with a Windows client reworked by patches 1 to 9 (faster frames, voice with `--listen`, app launching, Silero voice detection, localhost relay brain, drive mode consent, crash log and installer, reflex mode, on-device speech to text and Kokoro voice) | Rust client, Python brain | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) at `736c837`, MIT |
| `astradesk/` | AstraDesk, an Electron desktop app for voice or text control, plus its result checks | JavaScript (Electron) | rebuild of [saadkamal/opensky](https://github.com/saadkamal/opensky) v0.6.3, MIT |
| `framepipe/` | Standalone Rust crate: one-pass crop, downscale and BGR conversion, change detection, frame pacing. The ideas were folded into `freefall/clients/windows` by patch 1 | Rust (std only) | contains a verbatim Freefall function as a baseline, see `framepipe/LICENSE-FREEFALL` |
| `finetune/` | Kaggle notebook to fine-tune a small screen-grounding model for a 4 GB GPU, export GGUF and benchmark it | Python | none |
| `docs/windows-freefall/` | Working notes: build notes, test steps for a Windows laptop, open-source survey, small-model survey, brain speed measurement, the outcome-check design for Freefall on Windows, and a sample relay request | Markdown | none |

## History

Both upstream histories are kept. `git log -- freefall/` shows Freefall's commits followed by the nine Windows patches; `git log -- astradesk/` shows the AstraDesk commits. The branch `real-outcome-checks` carries the astradesk result-check work from the open astradesk pull request; it is not merged into `main`.

## Status, read this first

- **Patches 4 to 9 have not run on real Windows hardware yet.** Patches 1 to 3 passed on one Windows 11 laptop. Everything after that was built and unit tested on Linux only.
- `freefall/` is pinned to upstream `736c837`. Upstream Freefall has moved on since; these patches have not been rebased onto it.
- astradesk `main` CI was failing on its old repo because the vendored `robot-heads` package wants a React peer; that is not fixed here.

## Build

- Freefall Windows client: see `freefall/clients/windows` and `docs/windows-freefall/TEST-ON-WINDOWS.md` (the test notes clone upstream and apply a bundle; with this repo, use `freefall/` directly).
- AstraDesk: `cd astradesk && npm install && npm start`. Details in `astradesk/README.md` and `astradesk/REBUILD.md`.
- framepipe: `cd framepipe && cargo test`.

## Licences

Everything here is MIT. Each part keeps its own upstream licence file: `freefall/LICENSE` (Freefall contributors), `astradesk/LICENSE` (Saad Kamal and Opensky contributors), `framepipe/LICENSE-FREEFALL`. Third-party code vendored inside astradesk is credited in its file headers: `astradesk/app/robot-head-engine.js` (robot-heads, Fayaz Ahmed, MIT) and `astradesk/app/glassy.css` (GlassyUI, MIT). Everything else (`finetune/`, `docs/`, this README) is MIT under the top-level `LICENSE`. See `NOTICE.md`.
