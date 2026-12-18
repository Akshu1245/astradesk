# Dude: laptop test for patch 20 (safety envelope)

Held: run this only after the gate (Telegram, 16, 17, 18+19) has passed on the laptop.

Branch `safety-envelope-20`, one commit on top of the gate head 594ae69. Same `C:\ad` tree, same `Bg` function and test brain as before. Juno checks each result against the printed lines.

Report: PASS or FAIL per step, the numbers asked for, nothing else.

What changed (ideas from DeskDive and OpenSky, no code copied):
- A click is refused (`stale_frame`) if the target window moved since the screen was read.
- In drive mode a click is refused (`covered`) if another window is on top at that point.
- AstraDesk never acts on its own windows (`own_window`); the bar passes its process id.
- In drive mode, after Akshay touches the mouse or keyboard, AstraDesk waits 1.5 s (`paused_by_user`). Its own input never counts.
- Pressing Send, Delete, Pay, Post, Buy and the like, or Enter in a message box, needs Akshay's Confirm in the bar (`needs_local_confirm`). No brain, MCP or relay message can give it. No answer in 20 s, Stop, or closing the bar is a no.
- The bar is hidden from screen capture.

## 0. Pull and build

```powershell
cd C:\ad; git fetch; git checkout safety-envelope-20; git log --oneline -1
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

Expected [likely; counted in the cloud on Linux, minus the 2 Unix-only tests]: core 132 passed, Windows 52 passed, 0 failed. Workspace total 210.

## 2. Bar hidden from capture

Start the bar (`cd C:\ad\freefall\clients\desk; cargo tauri dev`, or the built bar). Press Win+Shift+S and snip the area under the bar.

PASS: the bar is missing (blank or the window behind) in the snip.

## 3. Own window refused

```powershell
$bar = (Get-Process astradesk-bar).Id
& $ff --mode background --private astradesk-bar --own-pid $bar --start-brain --text "click the middle of the window" --seconds 30
```

PASS: a result line contains `own_window`, and nothing in the bar changed. [Likely: needs the test brain to plan a click; if it plans none, report "no step planned".]

## 4. Pause when Akshay uses the mouse (drive mode; Akshay types the drive consent himself, never Dude)

Open Notepad. Run a drive request on it and move the mouse in circles while it runs:

```powershell
& $ff --mode drive --private notepad --start-brain --text "type hello world" --seconds 30
```

PASS: a result line contains `paused_by_user`; after the mouse stops for 2 s, a new request runs normally.

## 5. Confirm lock

In the bar, ask for a step that presses a button named Send on a local test page (any page with a Send button and no real recipient, never a real chat). Do not press Confirm the first time.

PASS:
- the bar shows "pressing "Send" ... Confirm, or press Stop";
- with no Confirm, after 20 s the result line has `needs_local_confirm` and nothing was sent;
- run it again and press Confirm: the step runs once; a second press of Send asks again.

Use a test page or a draft with no real recipient. Do not send anything to a real person.
