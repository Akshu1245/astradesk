# Dude: laptop test for patch 21 (local matching, no brain call)

Held: run this only after the gate (Telegram, 16, 17, 18+19) has passed on the laptop.

Branch `local-match-21`, one commit on top of the gate head 594ae69. Same `C:\ad` tree, same `Bg` function as before. Juno checks each result against the printed lines.

Report: PASS or FAIL per step, the numbers asked for, nothing else.

What changed (idea from OpenSky, no code copied):
- "click Save", "press Settings", "click the OK button" are matched on the element list AstraDesk already read. No screenshot, no brain call, 0 tokens.
- "type hello into Search" types into the one field with that name.
- "show numbers" then "click 7": only on clients that can draw badges. Windows cannot draw them yet, so on Windows it answers "say the control's name instead". On Windows, say the name.
- It never guesses. Two controls with the same name, no match, or a disabled control: the request goes to the brain as before. An old number (over 20 s) or a number from another screen is refused and nothing runs.
- A partial name never picks a control with Send, Delete, Pay, Post, Buy and similar words in it.
- It works only when AstraDesk is bound to one app (`--private NAME`), because only then is there an element list.

## 0. Pull and build

```powershell
cd C:\ad; git fetch; git checkout local-match-21; git log --oneline -1
Bg release "cargo +stable-x86_64-pc-windows-msvc build --locked --release -p freefall-windows --bin freefall-windows --features 'local-voice relay'"
Get-Content C:\ad\release.log -Tail 2
$ff = "C:\ft\release\freefall-windows.exe"
```

PASS: the build ends with no error.

## 1. Tests

The Rust code did not change, so the counts are the gate's: core 118, Windows 52.

```powershell
Bg t-core    "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core"
Bg t-windows "cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-windows"
Select-String "test result|EXIT=" C:\ad\t-core.log, C:\ad\t-windows.log
```

Then the new Python tests, with the same Python the brain uses:

```powershell
cd C:\ad\freefall; $env:PYTHONPATH = "src;tests"
python -m pytest tests/test_local_match.py -p no:cacheprovider
```

PASS: core 118 and Windows 52 passed, 0 failed; Python 26 passed, 0 failed.

## 2. Calculator by name (background mode, nothing leaves the laptop)

Open Calculator and clear it. Run each line, one at a time:

```powershell
foreach ($say in "click seven", "click plus", "click two", "click equals") {
  & $ff --mode background --private Calculator --start-brain --text $say --seconds 20
}
```

If nothing binds, try `--private CalculatorApp` and say which name worked.

PASS: Calculator shows 9. Each run prints `local match el_press ok, 0 brain tokens` in the brain log. Report the brain tokens for all 4 runs (expected 0) and any run that called the brain instead.

## 3. Type into a named field (Chrome)

Open Chrome on a new tab.

```powershell
& $ff --mode background --private chrome --start-brain --text "type astradesk test into address" --seconds 20
```

PASS: "astradesk test" is in Chrome's address bar and nothing was pressed. Log shows `local match el_type ok, 0 brain tokens`.

## 4. No guessing

```powershell
& $ff --mode background --private chrome --start-brain --text "click 7" --seconds 20
& $ff --mode background --private Calculator --start-brain --text "show numbers" --seconds 20
```

PASS: the first prints a refusal that mentions "show numbers" and nothing is clicked. The second prints "say the control's name instead" and nothing is drawn or clicked.

## 5. Speed

From the brain log of step 2, report the time from the request to the `press` line for one run, if the log prints it; otherwise say "not printed". Cloud figure: matching a 150-control list takes under 10 ms.

PASS mark for the patch: at least 18 of 20 simple named commands done with 0 brain tokens, 0 wrong controls pressed. Steps 2 and 3 are 5 of the 20; more can be added the same way in any app.
