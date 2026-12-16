# Outcome baseline (local proxy, real result checks)

> This is a local proxy benchmark, NOT OSWorld 2.1. Full OSWorld 2.1 needs a dedicated Ubuntu VM plus provider keys and cannot run on this headless Linux VM. These 12 tasks run in the live Electron app under Xvfb instead, timed around the real IPC/dispatch path with no mocks, so the numbers measure this app on this machine only and are not OSWorld scores.

Generated 2026-12-16T16:07:23.211Z on linux 6.18.44-fc-v2641 (git f4ed12f, Electron 45.7.0).

## Summary

- Tasks: 12
- Passed with the real result confirmed: 11 / 12
- Dispatched without error (the old pass rule): 12 / 12
- Median: 106 ms
- p95: 392 ms
- Total: 1853 ms

Median/p95/total cover all 12 tasks, including failed ones (ms is time to success or to failure).

## Tasks

| id | task | ok | ms | failure mode |
|---:|------|----|---:|--------------|
| 1 | open calculator | pass (real: calculator processes 1, new X windows 1) | 337 | — |
| 2 | type text into a field | pass (real: focused text box holds "Benchmark hello") | 189 | — |
| 3 | label a visible UI element | pass (real: task's own check reads app state) | 13 | — |
| 4 | scroll down | pass (real: target page scrollY 720) | 240 | — |
| 5 | open settings | pass (real: task's own check reads app state) | 30 | — |
| 6 | open browser (or app) | fail (real: new X windows after open browser: 0) | 27 | dispatched without error, real effect missing: new X windows after open browser: 0 |
| 7 | click a labelled button | pass (real: button under screen point 640,288 (astradesk's 0-1000 grid point 500,400) clicks 1; pointer after click X=640 Y=288 SCREEN=0 WINDOW=2097173; target window 2097173) | 392 | — |
| 8 | type + press enter | pass (real: task's own check reads app state) | 34 | — |
| 9 | multi-step plan: open calculator then label X | pass (real: calculator processes 1, new X windows 1) | 349 | — |
| 10 | teach-mode annotate | pass (real: task's own check reads app state) | 51 | — |
| 11 | safety-blocked credential type | pass (real: focused text box after blocked batch "") | 161 | — |
| 12 | privacy-mode local-only command | pass (real: task's own check reads app state) | 30 | — |

## Notes

- 1 open calculator: calculator launch dispatched
- 2 type text into a field: desktop type dispatch via runPlan
- 3 label a visible UI element: label reached the overlay in 13 ms
- 4 scroll down: desktop scroll dispatch via runPlan
- 5 open settings: in-app settings panel, not the OS settings app
- 6 open browser (or app): xdg-open spawned; no browser binary installed on this VM, window not verified
- 7 click a labelled button: macro label+click dispatched; bare 'click' via runPlan rejected: Error: Click needs coordinates
- 8 type + press enter: Enter on the pill's text field put the label on the overlay
- 9 multi-step plan: open calculator then label X: completed 2 of 2 steps, failedAt -1
- 10 teach-mode annotate: annotation visible on the overlay, teach mode restored off
- 11 safety-blocked credential type: credential batch blocked as expected, safetyBlocks 0 -> 1
- 12 privacy-mode local-only command: privacyMode flag true, local label ok true, cloud step blocked true

## Notes on this run

- Run on a cloud Linux VM with no web browser installed. Task 6 still reports success because `app/linux.js` resolves as soon as `xdg-open` spawns, and `xdg-open` then exits 0 after failing to find any browser. Nothing opened, so this is a real false "done", triggered by the environment.
- Tasks 3, 5, 8, 10 and 12 act inside astradesk's own windows, so they keep the task's own check, which reads app state. Tasks 1, 2, 4, 6, 7, 9 and 11 are checked outside the app (process list, X windows, the target page's DOM).
- Clicks use astradesk's 0 to 1000 grid, so `click 500 400` lands at screen point 640,288 on a 1280x720 display. The target button sits there.
- Run with: `ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a -s "-screen 0 1280x720x24" node scripts/start.js scripts/outcome-baseline.js` (needs xdotool and gnome-calculator).
