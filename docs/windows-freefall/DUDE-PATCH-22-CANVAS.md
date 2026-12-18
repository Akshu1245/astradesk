# Dude: laptop test for patch 22 (canvas windows, read errors)

Held: run this only after the gate (Telegram, 16, 17, 18+19) has passed on the laptop.

Branch `canvas-capture-22`, one commit on top of the gate head 594ae69. Same `C:\ad` tree, same `Bg` function as before. Juno checks each result against the printed lines.

Report: PASS or FAIL per step, the numbers asked for, nothing else.

What changed (idea from DeskDive's fast-capture path, no code copied):
- UIA stays first. A window whose element read finds fewer than 3 usable controls twice in a row is treated as a canvas (game, video, remote desktop, an app with no UIA). For the next 5 s AstraDesk stops walking its tree and sends the last list as unchanged. The brain looks at the frame instead. After 5 s it reads again; a window with 3 or more controls leaves canvas mode at once.
- A read that fails or passes the 1 s limit no longer stops the run. It sends an empty list, counts the error, and the next read tries again.
- Capture itself was already the fast path (WGC, one scale pass, nothing encoded when the screen is unchanged), so nothing new there.
- Two new summary lines: `element reads skipped on canvas windows: N` and `element read errors: N`.

## 0. Pull and build

```powershell
cd C:\ad; git fetch; git checkout canvas-capture-22; git log --oneline -1
Bg release "cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows --features 'local-voice relay'"
Get-Content C:\ad\release.log -Tail 2
$ff = "C:\ft\release\freefall-windows.exe"
```

PASS: the build ends with no error.

## 1. Tests

```powershell
Bg t-core    "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core"
Bg t-windows "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-windows"
Select-String "test result|EXIT=" C:\ad\t-core.log, C:\ad\t-windows.log
```

PASS: core 121 passed (118 + 3 new), Windows 52 passed, 0 failed.

## 2. A canvas window

Open a full-window video or game in the browser that has almost no buttons on screen, or Telegram Desktop (its read failed in the gate run). Keep it moving for 60 s.

```powershell
& $ff --mode background --private Telegram --start-brain --seconds 60 2>&1 | Tee-Object C:\ad\canvas.log
Select-String "element read|skipped on canvas|read errors|panicked" C:\ad\canvas.log
```

PASS: the run lasts the full 60 s with no crash. `skipped on canvas windows` is at least 80% of `element reads` plus skips after the first 2 reads. Report: element reads, canvas skips, read errors, later median ms.

## 3. A normal window never enters canvas mode

Open Notepad with some text, then Chrome on any page. Type and scroll while each runs.

```powershell
& $ff --mode background --private notepad --start-brain --seconds 30 2>&1 | Tee-Object C:\ad\notepad.log
& $ff --mode background --private chrome  --start-brain --seconds 30 2>&1 | Tee-Object C:\ad\chrome.log
Select-String "element read|skipped on canvas" C:\ad\notepad.log, C:\ad\chrome.log
```

PASS: no `skipped on canvas windows` line in either log. Report element reads and later median ms for both.

## 4. Pass mark for patch 22

- Step 1 counts match.
- Step 2: 0 crashes, canvas skips at least 80% after the first 2 reads.
- Step 3: 0 canvas skips on Notepad and Chrome.
