# Dude: laptop test for patch 23 (doctor report, MCP element text first)

Held: run this only after the gate (Telegram, 16, 17, 18+19) has passed on the laptop.

Branch `mcp-doctor-23`, one commit on top of the gate head 594ae69. Same `C:\ad` tree, same `Bg` function as before. Juno checks each result against the printed JSON.

Report: PASS or FAIL per step, the numbers asked for, nothing else.

What changed (ideas from DeskDive's doctor, bench and MCP tools, no code copied):
- `--doctor` prints one JSON line and exits: capture time, element read times for `--private NAME` (first read, warm median, worst, element count, errors, canvas yes or no), speech models present, brain found, relay built and listening. Exit 0 when nothing needs fixing, 1 otherwise. It presses nothing, moves nothing, starts no brain and sends nothing anywhere. One capture is timed and its pixels are dropped.
- `--reads N` (1 to 100, default 5) sets how many element reads it times. That is the bench.
- MCP `freefall_observe` now sends the element list as text. It adds the screenshot only when the list has fewer than 3 usable controls or is cut short, or when asked with `image: true`. `image: false` never sends it.
- New MCP tool `freefall_elements`: the element list as text with a token estimate, no picture.
- No MCP tool can confirm or approve. Risky steps still wait for him in the app.

## 0. Pull and build

```powershell
cd C:\ad; git fetch; git checkout mcp-doctor-23; git log --oneline -1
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
cd C:\ad\freefall; $env:PYTHONPATH = "src;tests"
python -m pytest tests/test_mcp_uia_first.py tests/test_server.py -p no:cacheprovider
```

PASS: core 123 passed (118 + 5 new), Windows 52 passed, Python all passed, 0 failed.

## 2. Doctor and bench, per app

Open Chrome, Brave, Notepad and Telegram. For each:

```powershell
foreach ($app in "chrome", "brave", "notepad", "Telegram") {
  & $ff --doctor --private $app --reads 20 | Tee-Object -Append C:\ad\doctor.jsonl
}
& $ff --doctor | Tee-Object -Append C:\ad\doctor.jsonl
```

PASS for each line: valid JSON, the run takes under 30 s, nothing on screen was clicked or typed. Report per app: first_ms, warm_median_ms, warm_worst_ms, elements, errors, canvas. Warm median under 300 ms is the pass mark for Chrome, Brave and Notepad. Telegram may show canvas true or errors; report it, it is not a fail here.

Also report from the last line: models stt and kokoro, brain bundled or env, relay built and listening, and the fixes list.

## 3. MCP element text first

Only if Juno already uses the MCP server. Bind the client to Chrome, then from Juno call `freefall_observe` with no arguments, then `freefall_elements`.

PASS: observe returns text with element lines and no image on Chrome. `freefall_elements` returns the same lines with a token estimate. Report the token estimate.

## 4. Pass mark for patch 23

- Step 1 counts match.
- Step 2: 0 clicks or keys sent, warm median under 300 ms on Chrome, Brave and Notepad.
- Step 3 (if run): no image on a window with a usable list.
