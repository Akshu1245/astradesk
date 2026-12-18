# Dude: laptop test for patch 24 (saved workflows)

Held: run this only after the gate (Telegram, 16, 17, 18+19) has passed on the laptop.

Branch `workflows-24`, one commit on top of patch 17's branch `teach-replay-17` (which sits on the gate head 594ae69). Same `C:\ad` tree, same `Bg` function as before. Juno checks each result against the printed lines.

Report: PASS or FAIL per step, the numbers asked for, nothing else.

What changed (ideas from OpenSky's saved flows, no code copied):
- `run NAME with WORDS` replays a taught routine and types WORDS in place of the word it was taught with. Words must be plain (letters, spaces and . , - ' & : ! ? ( ), at most 80 characters, at most 3 digits per word). Code, links, long numbers and anything that looks like a password are refused. The words are never saved.
- Two check steps can be added by hand to the routines file: `wait_for` (waits up to 1 to 10 s, default 5, for a control to appear) and `expect` (stops the routine if a control is not there). Done steps stay done; nothing after a failed check runs.
- When a step's control is missing, replay waits 1.5 s once before asking the brain, and then asks the brain for that one step only.
- The exe gains `--list-routines` and `--forget-routine NAME` (both with `--routines FILE`). They edit only the routines file and start nothing else.
- Send, delete, pay and post still go through the safety gate and his confirmation on replay.

## 0. Pull and build

```powershell
cd C:\ad; git fetch; git checkout workflows-24; git log --oneline -1
cd C:\ad\freefall; pip install -e . -q
Bg release "cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows --features 'local-voice relay'"
Get-Content C:\ad\release.log -Tail 2
$ff = "C:\ft\release\freefall-windows.exe"
```

Restart the test brain window after checkout so it runs the new Python.

PASS: the build ends with no error.

## 1. Tests

```powershell
Bg t-core    "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core"
Bg t-windows "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-windows"
Select-String "test result|EXIT=" C:\ad\t-core.log, C:\ad\t-windows.log
cd C:\ad\freefall; $env:PYTHONPATH = "src;tests"
python -m pytest tests/test_workflows_24.py tests/test_routines.py tests/test_routine_steps.py tests/test_protocol_spec.py -p no:cacheprovider
```

PASS: core 128 passed (the cloud counts 130; 2 tests are Unix-only), Windows 52 passed, Python all passed, 0 failed.

## 2. List and remove, no screen use

```powershell
& $ff --routines default --list-routines
& $ff --routines default --list-routines --text "hi"
```

PASS: the first prints one line per saved routine (or "routines: none saved on this laptop") and exits 0. The second is refused with exit 2. Nothing on screen moves.

## 3. Teach once, replay, words refused where nothing is typed

Known gap on Windows: a routine can only type into a search field, and Windows text boxes (role `field`) do not count as one yet, so on Windows a taught routine saves press and focus steps only, and `run NAME with WORDS` is refused. Test what works on Windows: press and focus.

Same script brain as patch 17:

```powershell
# test brain window:
"focus #1`ndone `"focused`"" | Set-Content -Encoding ascii C:\ad\teach.txt
$env:FREEFALL_FAKE_SCRIPT_FILE = "C:\ad\teach.txt"
freefall serve --provider fake:script --decider local --port 8799
# test window, Notepad open (dry run, moves nothing):
& $ff --brain ws://127.0.0.1:8799/v1/session --private notepad --routines C:\ad\routines.json --teach "notepad focus" --text "focus the first control" --seconds 30 2>&1 | Select-String "routine|ok="
& $ff --routines C:\ad\routines.json --list-routines
& $ff --brain ws://127.0.0.1:8799/v1/session --private notepad --routines C:\ad\routines.json --text "run notepad focus" --seconds 30 2>&1 | Select-String "routine|ok="
& $ff --brain ws://127.0.0.1:8799/v1/session --private notepad --routines C:\ad\routines.json --text "run notepad focus with hello" --seconds 20 2>&1 | Select-String "types nothing|routine|error"
```

PASS:
- Teach prints `routine saved: "notepad focus", 1 element steps`.
- The list shows `"notepad focus": 1 steps, 0 checks`.
- The replay prints `routine: 1 of 1 steps replayed with no model call, 0 sent to the planner, about 0 prompt tokens used`.
- The last run is refused with "this routine types nothing, so it takes no words after with". Nothing moves.

Report: replay run time, tokens on the replay.

## 4. Wait and check steps

Open `C:\ad\routines.json`. Copy the saved step's `role` and `label` into a new first step, then replay:

```json
{"action": "wait_for", "role": "ROLE", "label": "LABEL", "seconds": 5}
```

Then add a last step `{"action": "expect", "role": "button", "label": "Not here"}` and replay again.

PASS:
- With wait_for: the replay line ends `1 check passed`.
- With the bad expect: it stops with `routine check failed at step 3: no button 'Not here'`, the focus step stays done, 0 crashes.

## 5. Missing control goes to the brain for one step only

Remove the two check steps, change the saved step's `label` to `Not here`, and run `run notepad focus` again.

PASS: no `found after waiting`, then `0 of 1 steps replayed with no model call, 1 sent to the planner`. The run takes about 1.5 s longer than step 3 (the one wait). No click lands anywhere the brain did not name.

## 6. Clean up

```powershell
& $ff --routines C:\ad\routines.json --forget-routine "notepad focus"
& $ff --routines C:\ad\routines.json --forget-routine "notepad focus"
```

PASS: the first removes it; the second exits 1 with "no routine named".

## 7. Pass mark for patch 24

- Step 1 counts match.
- A replay with all controls present uses 0 brain tokens.
- Words after "with" are refused for a routine that types nothing.
- A missing control goes to the brain for that step only.
- A failed check stops the routine with done steps kept.
- 0 crashes, 0 clicks on missing controls.
