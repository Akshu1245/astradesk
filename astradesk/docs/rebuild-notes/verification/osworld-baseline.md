# OSWorld baseline (local proxy)

> This is a local proxy benchmark, NOT OSWorld 2.1. Full OSWorld 2.1 needs a dedicated Ubuntu VM plus provider keys and cannot run on this headless Linux VM. These 12 tasks run in the live Electron app under Xvfb instead, timed around the real IPC/dispatch path with no mocks, so the numbers measure this app on this machine only and are not OSWorld scores.

Generated 2026-12-15T19:05:56.641Z on linux 7.0.0-56-generic (git 605eb35, Electron 45.7.0).

## Summary

- Tasks: 12
- Passed: 12 / 12
- Median: 143 ms
- p95: 526 ms
- Total: 2147 ms

Median/p95/total cover all 12 tasks, including failed ones (ms is time to success or to failure).

## Tasks

| id | task | ok | ms | failure mode |
|---:|------|----|---:|--------------|
| 1 | open calculator | pass | 24 | — |
| 2 | type text into a field | pass | 98 | — |
| 3 | label a visible UI element | pass | 54 | — |
| 4 | scroll down | pass | 166 | — |
| 5 | open settings | pass | 94 | — |
| 6 | open browser (or app) | pass | 186 | — |
| 7 | click a labelled button | pass | 526 | — |
| 8 | type + press enter | pass | 119 | — |
| 9 | multi-step plan: open calculator then label X | pass | 85 | — |
| 10 | teach-mode annotate | pass | 312 | — |
| 11 | safety-blocked credential type | pass | 203 | — |
| 12 | privacy-mode local-only command | pass | 280 | — |

## Notes

- 1 open calculator: calculator launch dispatched
- 2 type text into a field: desktop type dispatch via runPlan
- 3 label a visible UI element: label reached the overlay in 54 ms
- 4 scroll down: desktop scroll dispatch via runPlan
- 5 open settings: in-app settings panel, not the OS settings app
- 6 open browser (or app): xdg-open spawned; no browser binary installed on this VM, window not verified
- 7 click a labelled button: macro label+click dispatched; bare 'click' via runPlan rejected: Error: Click needs coordinates
- 8 type + press enter: command form submit reached Done and the overlay
- 9 multi-step plan: open calculator then label X: completed 2 of 2 steps, failedAt -1
- 10 teach-mode annotate: annotation visible on the overlay, teach mode restored off
- 11 safety-blocked credential type: credential batch blocked as expected, safetyBlocks 0 -> 1
- 12 privacy-mode local-only command: privacyMode flag true, local label ok true, cloud step blocked true
