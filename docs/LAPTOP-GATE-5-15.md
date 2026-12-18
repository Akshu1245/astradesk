# Laptop gate: patches 5 to 15 (Dude runs, Juno checks)

Branch: windows-speed-10-12 of github.com/Akshu1245/astradesk. Code is under `freefall\`.
Dude runs every step. Juno checks each result on its own (re-reads the output, re-runs one timing per app) and marks agree / disagree.
Report per step: PASS or FAIL, the timings, the tokens. No file lists. Paste the one output line the step names.

Part A runs now. Part B waits until Juno's bridge is up.
Stop at the first FAIL in Setup. In Part A, a FAIL is reported and the next step still runs.

## Setup (about 25 min, mostly the build)

Use a fresh folder so the old C:\ff tree (patch 4 only) is untouched. If the branch is already cloned, run `git pull` in it instead of `git clone`.

```powershell
git clone --branch windows-speed-10-12 https://github.com/Akshu1245/astradesk C:\ad
cd C:\ad\freefall
git log --oneline -1
$env:CARGO_TARGET_DIR = "C:\ft"
py -3 -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -e .
cd clients
```

The first compile is the slow part: about 10 to 20 min on this laptop [guess], then each test run takes 1 to 3 min. If the remote shell stops long commands, start each step in the background and read its log, so no single call waits:

```powershell
function Bg($name, $cmd) {
  Start-Process powershell -WindowStyle Hidden -ArgumentList "-NoProfile","-Command","cd C:\ad\freefall\clients; `$env:CARGO_TARGET_DIR='C:\ft'; $cmd *> C:\ad\$name.log; `"EXIT=`$LASTEXITCODE`" | Add-Content C:\ad\$name.log"
}
# 1. compile only (the long one)
Bg build "cargo +stable-x86_64-pc-windows-msvc test --locked --workspace --no-run"
# check every minute until the last line says EXIT=
Get-Content C:\ad\build.log -Tail 3
```

Then run the tests in small parts, one at a time, each the same way:

```powershell
Bg t-core    "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core"
Bg t-relay   "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core --features relay relay"
Bg t-windows "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-windows"
Bg clippy    "cargo +stable-x86_64-pc-windows-msvc clippy --locked --workspace --all-targets -- -D warnings"
Bg release   "cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows --features 'local-voice relay'"
Select-String "test result|EXIT=" C:\ad\t-*.log, C:\ad\clippy.log, C:\ad\release.log
```

Python and models (a few minutes each):

```powershell
cd C:\ad\freefall; pytest -q tests\test_one_call.py tests\test_action_check.py
powershell -ExecutionPolicy Bypass -File clients\windows\packaging\get-models.ps1
$ff = "C:\ft\release\freefall-windows.exe"; (Get-Item $ff).Length
```

PASS: each log ends with EXIT=0; the last-commit line reads "docs: live reflex plan replaces the game plan; expected test counts" (or a newer commit); every "test result" line says 0 failed; pytest all pass; get-models ends with both models verified; the build finishes. Report: test counts, exe size in bytes, model download time.

### Check the count, not just "0 failed"

A count of 52 is the Windows crate alone. It does not show that the shared core
(where patches 5, 10, 11, 12 and 16's client parts live) was tested. Confirm the head
and run the whole workspace once:

```powershell
cd C:\ad; git log --oneline -1
cd C:\ad\freefall\clients
Bg t-all "cargo +stable-x86_64-pc-windows-msvc test --locked --workspace"
Select-String "Running|test result" C:\ad\t-all.log
```

Expected "test result" counts at this head (from the cloud run; the Windows lines are
read from the test files):

| Test binary | Expected passed |
|---|---|
| core unit tests (freefall_client_core) | 84 |
| core brain_e2e | 8 |
| core session_fake | 25 |
| core spec | 3 |
| Core total | 120 |
| windows unit tests (freefall_windows lib) | 47 [Likely; 45 run in the cloud, 2 are Windows-only] |
| windows brain_platform | 1 |
| windows e2e_windows | 4 [Likely; Windows-only] |
| Windows total | 52 |
| linux crate on Windows | some or 0; not counted [Uncertain] |
| Python: test_one_call plus test_action_check | 10 plus 6 |

PASS: the commit line matches; core total 120 and Windows total 52, all 0 failed.
FAIL to report: any total lower than this (old code or a skipped crate), or any failed.

Start the test brain in a second window (leave it running for Part A):

```powershell
cd C:\ad\freefall; .\.venv\Scripts\Activate.ps1
freefall serve --provider fake:demo --decider local --port 8799
```

## Part A: no bridge needed (about 30 min)

All runs are dry runs (the default): they plan and move nothing.

### A1. Element reads per app: cold vs warm (patch 12)

Open each app first, with a normal page or window showing. Run once per app, hands off for the 30 s:

```powershell
foreach ($app in "brave","chrome","notepad","explorer","Telegram") {
  "== $app"
  & $ff --brain ws://127.0.0.1:8799/v1/session --private $app --text "find the search box" --seconds 30 2>&1 | Select-String "element reads"
}
```

Each app prints `element reads: N | first E elements in X ms | later median M ms, worst W ms, up to K elements`.
First = cold read. Later median and worst = warm reads.

PASS per app: later median under 300 ms and worst under 1,000 ms. Report X, M, W, E per app in one table.
For comparison, the earlier numbers (Brave 851 ms, Chrome 503 ms) came from the old tree without these patches, so they are cold reads.

### A2. Telegram fallback

Telegram Desktop is a Qt app and may show few elements, or hit the 1 s limit.

```powershell
& $ff --brain ws://127.0.0.1:8799/v1/session --private Telegram --text "open the search" --seconds 30 2>&1 | Select-String "element reads|screenshot|fewer than|timed out|ok="
```

Report how many elements Telegram gave. If it gave fewer than 8, the planned path is: send Juno one screenshot instead of the element list. PASS: the run ends with exit 0 and no hang longer than about 1 s per read. Record "Telegram: N elements, screenshot fallback yes/no".

### A3. Idle skips (patch 12, 14)

```powershell
& $ff --brain ws://127.0.0.1:8799/v1/session --private notepad --text "hi" --seconds 40 2>&1 | Select-String "element reads skipped"
```

Hands off for 40 s. PASS: `element reads skipped on idle frames: N` with N of 20 or more.

### A4. Hung-app limit (patch 12)

Open a large page in Brave and start a heavy reload while the run reads. PASS: no single read over about 1,100 ms in the A1 worst figure, and the run does not freeze. Report the worst figure.

### A5. Voice: end of speech, quick reply, models (patches 9, 11)

```powershell
& $ff --brain ws://127.0.0.1:8799/v1/session --listen --stt-local default --voice-kokoro default --seconds 30 2>&1 | Select-String "heard|local speech|ack:|say:"
```

Say "open calculator", then stop talking. Lines to paste: `heard on this machine: ...`, `local speech: final text X ms after the end of speech ...`, `ack: ... spoken N ms after the end of speech`.
PASS: the words come back right, X under 300 ms, N under 1,000 ms. Report X and N.
Repeat with `--no-ack` and confirm nothing is spoken before the plan.

### A6. Relay health with the bridge down (patch 5 fix)

Akshay sets the token once (never in chat):

```powershell
cmdkey /generic:Freefall-relay /user:juno /pass
```

Then write relay.toml with the bridge's real tailnet address and IP (Akshay or Juno fills both):

```powershell
New-Item -ItemType Directory -Force "$env:APPDATA\Freefall" | Out-Null
Set-Content "$env:APPDATA\Freefall\relay.toml" "upstream = `"https://BRIDGE-HOST.tail813a9e.ts.net/v1`"`nallow = [`"BRIDGE-TAILNET-IP`"]"
```

Stop the test brain from Setup first (Ctrl+C in its window), because --juno starts its own. With the bridge NOT running, start the exe in one window and check health from another:

```powershell
& $ff --juno --text "open Calculator" --seconds 60
curl.exe -s -w " HTTP=%{http_code}" http://127.0.0.1:8790/health
```

PASS: the exe prints `relay: WARNING ... Model calls will fail until it is up`, and curl prints `{"relay":"up","bridge":"down",...}` with HTTP=503 and a plain reason (bridge not running, or Tailscale off). Port 8790 opens only while this exe runs with --juno, so "not reachable" with no exe running is expected.

### A7. Tauri bar (patch 15)

```powershell
cd C:\ad\freefall\clients\desk
cargo +stable-x86_64-pc-windows-msvc build --locked --release
$bar = "C:\ft\release\astradesk-bar.exe"; (Get-Item $bar).Length
$env:FREEFALL_ENGINE = $ff
Start-Process $bar
```

Check by hand:
- Size in bytes of astradesk-bar.exe.
- RAM after 60 s idle: Task Manager, Details tab, add astradesk-bar.exe plus its msedgewebview2.exe children. Report the total.
- Ctrl+Space shows and hides the bar.
- Type "hi" in the bar and press Enter: the reply shows in the bar.
- Press the head once: it listens. Press again: it stops listening.
- Press stop during a run: the run ends within 1 s.

PASS: all six checked. Report size, RAM total, and any that failed.

## Part B: after Juno's bridge is up (about 20 min)

### B1. Health with the bridge up

```powershell
& $ff --juno --text "hi" --seconds 60
curl.exe -s -w " HTTP=%{http_code}" http://127.0.0.1:8790/health
```

PASS: `relay: Juno's bridge answers` at start, curl prints `"bridge":"up"` with HTTP=200. Report the ms figure.

### B2. Ten requests, tokens and calls (patches 10, 13)

Run each, background mode stays off (dry run):

```powershell
$tasks = "open Calculator","open Downloads","open wifi settings","search the web for weather in Bengaluru","open Notepad and type hello","find the address bar in Brave","open Telegram","what is on my screen","open Task Manager","close this window"
foreach ($t in $tasks) { & $ff --juno --seconds 120 --text $t '--' --runs-dir C:\ad\runs 2>&1 | Select-String "ok=" }
cd C:\ad\freefall; python scripts\token_report.py C:\ad\runs
```

PASS:
- Model calls: median 1, worst 3 or fewer.
- Screenshots sent: median 0.
- Tokens per request: median under 1,500, worst under 3,000.
- Round trip to Juno: report median and worst ms.

Report the token_report summary lines only.

## What Juno checks

For each step: the pasted line matches the PASS rule, the numbers add up (median sits between first and worst), and one app from A1 re-run by Juno gives a later median within 30 percent of Dude's. Write agree / disagree per step.
