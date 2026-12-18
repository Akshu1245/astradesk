# Laptop test: patches 10 to 14 (Windows Freefall speed and size)

Paste this to whoever runs tests on Akshay's laptop. Work only in C:\ff and C:\ft. Report every exit code and the exact lines asked for, not a summary. Don't fix or edit code: report and stop at a failure. Never print, paste or log a token or key. Nothing here sends audio, screen or text off the laptop except section 5, which uses Juno through the patch 5 relay.

Patches (files in windows-freefall/patches, or the branch windows-speed-10-12 of Akshu1245/freefall-desk under freefall/):
- 0010 one Juno call per request, element text before screenshots
- 0011 shorter end of speech and a spoken ack while the brain plans
- 0012 no element-tree walk on an idle screen, 1 s limit on hung apps
- 0013 token budget for element text, speech models fetched once (get-models.ps1)
- 0014 print how many element reads idle frames skipped

They go on top of patches 1 to 9. If 4 to 9 are not applied yet, run those prompts first.

```powershell
$env:CARGO_TARGET_DIR = "C:\ft"
cd C:\ff\src
git log --oneline -10
git am C:\ff\0010-*.patch C:\ff\0011-*.patch C:\ff\0012-*.patch C:\ff\0013-*.patch C:\ff\0014-*.patch
echo "AM_EXIT=$LASTEXITCODE"
```

If git am fails, stop and report.

## 1. Tests and lint (about 12 min)

```powershell
cd C:\ff\src\clients
cargo +stable-x86_64-pc-windows-msvc test --locked --workspace
cargo +stable-x86_64-pc-windows-msvc clippy --locked --workspace --all-targets -- -D warnings
cd C:\ff\src; .\.venv\Scripts\pip install -e . -q; .\.venv\Scripts\python -m pytest -q tests\test_one_call.py
```

Pass: all exit 0, 0 failed. Report the totals. The workspace clippy here also checks the relay feature on Windows for the first time (the cloud could not build it).

## 2. Speech models fetched once (patch 13, 10 min, about 460 MB, no account or key)

```powershell
powershell -ExecutionPolicy Bypass -File C:\ff\src\clients\windows\packaging\get-models.ps1
echo "MODELS_EXIT=$LASTEXITCODE"
dir "$env:LOCALAPPDATA\Freefall\models"
powershell -ExecutionPolicy Bypass -File C:\ff\src\clients\windows\packaging\get-models.ps1
```

Pass: first run downloads, checks both hashes and unpacks; the folder lists sherpa-onnx-streaming-zipformer-en-2023-06-26 and kokoro-int8-multi-lang-v1_1; the second run downloads nothing and says both are present. If you already have them in C:\ff\models from patch 9, that is fine: report it and pass the old folders by path in section 3 instead of `default`.

## 3. End of speech and the ack (patch 11, 10 min, Akshay at the mic)

Brain in a second window: `C:\ff\src\.venv\Scripts\freefall.exe serve --provider fake:demo --decider local --port 8799`

```powershell
cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows --features local-voice
$ff = "C:\ft\release\freefall-windows.exe"
& $ff --brain ws://127.0.0.1:8799/v1/session --listen --stt-local default --voice-kokoro default --seconds 30 2>&1
& $ff --brain ws://127.0.0.1:8799/v1/session --listen --stt-local default --end-ms 800 --seconds 30 2>&1
& $ff --brain ws://127.0.0.1:8799/v1/session --listen --stt-local default --no-ack --seconds 30 2>&1
& $ff --text hi --end-ms 300
```

Each time Akshay says "open calculator" and stops. Pass:
- Run 1: "local speech: final text X ms after the end of speech" and either "ack: "On it." spoken N ms after the end of speech" or no ack line because the brain answered first. Report X and N. Akshay says whether the last word was cut off.
- Run 2: same, and he says whether the 800 ms wait felt slower.
- Run 3: no ack line.
- Run 4: exit 1 with "--end-ms and --no-ack are for --listen".

## 4. Idle screen (patch 12, 3 min)

```powershell
& $ff --brain ws://127.0.0.1:8799/v1/session --text "hi" --seconds 40 2>&1 | Select-String "element reads skipped|ok="
```

Don't touch the laptop for the 40 s. Pass: a line "element reads skipped on idle frames: N" with N of 20 or more. Report N.

## 5. Juno calls and tokens (patches 10 and 13, 20 min; needs Juno's bridge running and the relay token stored as in PROMPT-BATCH-5-7 section 3)

Skip this section and say so if the bridge isn't ready.

```powershell
mkdir C:\ff\runs -Force
& $ff --juno --seconds 120 --text "open Calculator" '--' --runs-dir C:\ff\runs
```

Then 9 more requests, one per run, same command: open Notepad; open the Downloads folder; open Wi-Fi settings; in Notepad type hello; open Calculator and press 7 plus 8 equals; open Settings and go to Bluetooth; open File Explorer; open Task Manager; close Notepad without saving. Then:

```powershell
C:\ff\src\.venv\Scripts\python C:\ff\src\scripts\token_report.py C:\ff\runs
```

Pass:
- Median model calls per request: 1. Worst: 3 or fewer.
- Median screenshots sent: 0.
- Prompt tokens: report median and worst. Target median under 1,500, worst under 3,000.
- Report each run's "model calls: … screenshots sent: … about N prompt tokens" line and whether the task was done on screen.

The quoted '--' passes what follows to the brain; PowerShell can drop a bare --. If the brain rejects --runs-dir, report the error; the fallback is starting the brain yourself with `--runs-dir C:\ff\runs --whole-plan --text-first --element-budget 2400` and the relay URL from PROMPT-BATCH-5-7.

## 6. Size (5 min)

```powershell
cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows
(Get-Item C:\ft\release\freefall-windows.exe).Length
```

Report the bytes. For reference, the Linux build of the same code is 3,221,816 bytes. Don't change opt-level: the smaller setting ("s", about 24 percent smaller on Linux) waits until its speed is measured.

## Report

Exit codes, test totals, X and N from section 3 with Akshay's answers, N from section 4, the token report from section 5, the exe size.
