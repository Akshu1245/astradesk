# Windows Freefall: what is tested where (Dec 18, 2026)

Laptop = run on Akshay's laptop and reported (reports read as claims, numbers checked where possible). Cloud = unit tests and lint in the cloud only. Untested = not run anywhere yet.

| Feature | Patch | Status |
|---|---|---|
| Faster frames, change tracking, idle heartbeat | 1 | Laptop: passed (77 tests, dry run) |
| Voice requests with --listen | 2 | Laptop: passed (heard 8.1 s) |
| Open apps, folders, Settings pages; spoken replies | 3 | Laptop: passed (125 tests; Downloads window stays open) |
| Silero voice detection (opt-in) | 4 | Untested on laptop: report not in yet |
| Juno brain through the localhost relay | 5 | Cloud only. Needs Juno's bridge |
| Drive mode behind one-time consent | 6 | Cloud only |
| Crash log, installer (MSI) | 7 | Cloud only. MSI never built |
| Reflex mode (fake model) | 8 | Cloud only |
| On-device speech to text, Kokoro voice | 9 | Cloud only (model tests ran in the cloud) |
| One Juno call per request, element text first | 10 | Cloud only. Real token counts need Juno |
| 300 ms end of speech, "On it." ack | 11 | Cloud only. Cut-off words and timing need the mic |
| No element-tree walk on idle frames, 1 s UIA limit | 12 | Cloud only (lint for Windows passed; UIA itself untested) |
| Token budget for element text, token report | 13 | Cloud only |
| Speech models fetched on first run (get-models.ps1) | 13 | Untested: script never run |
| Idle-skip count printed | 14 | Cloud only |
| Relay feature compiling on Windows | 5 | Untested: the cloud can't build ring for Windows |
| AstraDesk bar as the only UI (Tauri 2) | 15 plan | Not built |
| Local matching: "click Save", "type x into Search", "show numbers" then "click 7" with no brain call (only when bound to one app with --private) | 21 | Cloud only (Python 2497 + Rust 193 pass); held until the laptop gate. Windows cannot show the numbers yet (no overlay), so on Windows say the name |
| Local memory layer | plan | Not built |
| Gemini Live reflex brain | plan | Not built; waits on his free-tier decision |

Nothing in this list is "working" until its laptop row says passed.
