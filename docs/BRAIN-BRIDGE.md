# Brain bridge: laptop steps (Dude runs, Juno checks)

Branch `juno-bridge` of github.com/Akshu1245/astradesk. It is the commit the laptop passed (594ae69) plus this change only.
Report per step: PASS / FAIL, ms, tokens. Paste the one result line. No file lists.

How it works: the planner's model call goes to the relay (127.0.0.1:8790), the relay forwards it to the bridge (127.0.0.1:8791), the bridge asks one brain:

| Switch | How the brain gets the request | Needs |
|---|---|---|
| `mock` | canned answer, at once | nothing |
| `juno`, `dude`, `instinct` | a JSON file in that brain's inbox; the agent answers with its own shell | the agent has a shell on this laptop and is told to watch (paste block below) |
| `claude` | `claude -p` with Akshay's own Claude login, no tools | Claude Code installed and signed in |

No API keys anywhere. Nothing scrapes or drives a chat website. Everything stays on 127.0.0.1. The request holds the screen as text; it goes to the brain you pick and is deleted once answered or timed out.

## 0. Update the clone and build (about 10 min, the build is cached)

```powershell
cd C:\ad; git fetch origin juno-bridge; git switch juno-bridge; git log --oneline -1
cd C:\ad\freefall; .\.venv\Scripts\Activate.ps1; pip install -e .
cd clients; $env:CARGO_TARGET_DIR = "C:\ft"
cargo +stable-x86_64-pc-windows-msvc test --locked -p freefall-client-core --features relay relay
cargo +stable-x86_64-pc-windows-msvc build --locked -p freefall-client-core --features relay --example relay_alone
cd C:\ad\freefall; pytest -q tests\test_bridge.py
```

PASS: relay tests 19 passed 0 failed; bridge tests 12 passed; `C:\ft\debug\examples\relay_alone.exe` exists.
(Use the `Bg` helper from the gate doc if the shell stops long commands.)

## 1. Point the relay at the bridge, token once

Write the relay config (it holds no secret):

```powershell
New-Item -ItemType Directory -Force "$env:APPDATA\Freefall" | Out-Null
Set-Content -Encoding ascii "$env:APPDATA\Freefall\relay.toml" "upstream = `"http://127.0.0.1:8791/v1`"`nallow = [`"127.0.0.1`"]"
```

Token: the relay and the bridge read the same Credential Manager entry, `Freefall-relay`. If it is not there yet, **Akshay types this himself** (it asks for the password; type any long random string, 24+ characters; nobody needs to know it):

```powershell
cmdkey /generic:Freefall-relay /user:relay /pass
```

## 2. Mock first (proves the path, no AI)

Window 1: `cd C:\ad\freefall; .\.venv\Scripts\Activate.ps1; freefall bridge --brain mock`
Window 2:

```powershell
cd C:\ad\freefall; .\.venv\Scripts\Activate.ps1
python scripts\brain_check.py --brain mock --relay-exe C:\ft\debug\examples\relay_alone.exe
```

PASS line: `PASS brain=mock ms=<under 500> tokens_in=.. tokens_out=.. (open notepad + done)`. Cloud run: 118 ms.
Stop the bridge (Ctrl+C) before the next brain. Only one bridge runs at a time.

## 3. Brains in Akshay's order: Juno, Claude, Dude, Instinct

Same two windows each time. Window 1 starts the bridge with the brain; window 2 runs `brain_check.py --brain <name> --relay-exe C:\ft\debug\examples\relay_alone.exe`. One request each. PASS needs: an answer that Freefall's own parser reads as `open "notepad"` then `done`, plus ms and tokens in the line. Juno checks each line against `bridge.log` in `%LOCALAPPDATA%\Freefall\bridge` (one line per call: brain, status, ms, tokens; never text).

**3a. Juno.** Window 1: `freefall bridge --brain juno`. Then paste the Juno block below into Juno's chat. Then run the check. Expect seconds to a minute; the bridge waits up to 170 s.
**3b. Claude.** First: `claude --version` and `claude auth status`. If missing, ask Akshay before installing; then `npm install -g @anthropic-ai/claude-code` (or Anthropic's Windows installer), then **Akshay runs `claude` once and signs in himself** with his Claude account. Do not set `ANTHROPIC_API_KEY`; the bridge removes it anyway. Window 1: `freefall bridge --brain claude` (add `--claude-model haiku` for a faster second run).
**3c. Dude.** Window 1: `freefall bridge --brain dude`. Paste the Dude block into Dude. Run the check.
**3d. Instinct.** Only if Instinct has a shell on this laptop. If it has none, report `CANT_CONNECT brain=instinct (no shell on the laptop)`. Do not answer for it.

Tokens: Claude's are real (from Claude Code). Juno, Dude and Instinct report no usage, so the bridge estimates about 4 characters per token and the log says `est=yes`.

## 4. After all four: one real task through the exe

With the brain that passed fastest still running in window 1, Akshay types drive consent himself once if asked, then:

```powershell
$ff = "C:\ft\release\freefall-windows.exe"
& $ff --juno --mode drive --text "open Notepad and type hello from the bridge" '--' --check-actions --runs-dir C:\ad\runs
```

PASS: Notepad opens with the text. Report the wall time from Enter to the text appearing, and the brain's line in `bridge.log`. Also report the accuracy lines: crashes 0; actions on elements that do not exist 0; "done" without the check passing 0.

---

## Paste block for Juno (same for Dude and Instinct: change `juno` to `dude` or `instinct`)

```
You are AstraDesk's planning brain for this session. Use your shell on this laptop.
Loop until I say stop:
1. Run: powershell -ExecutionPolicy Bypass -File C:\ad\freefall\scripts\brain_inbox.ps1 -Brain juno -Next -Wait 600
   It prints one request as JSON (or NO_REQUEST; then run it again).
2. Read "system" (the rules and the command grammar) and "messages" (the task and the screen as element text).
3. Decide the command lines. Only lines the system text allows, for example:
   open "notepad"   press #12   type #4 "hello"   done "what you did"
4. Run: powershell -ExecutionPolicy Bypass -File C:\ad\freefall\scripts\brain_inbox.ps1 -Brain juno -Id <id from the JSON> -Lines '<line 1>','<line 2>'
5. Go back to step 1 at once.
Answer within the request's deadline_s. Never send, pay, delete or post unless the task says so. Write no prose in the answer.
```

## Honest numbers

| Brain | Round trip | Source |
|---|---|---|
| mock | 118 to 127 ms | measured, cloud, full path (planner call, relay, bridge) |
| queue plumbing | about 100 ms over the agent's own time | measured, cloud: fake agent thinking 2.0 s came back in 2.4 s |
| queue wait limit | 75 s answer passed; limit 170 s | measured, cloud: keepalive holds the relay and planner open |
| Juno / Dude via queue | 10 to 60 s per request | guess: one chat turn to notice, read, think, run the answer command |
| Claude Code (`claude -p`) | 4 to 10 s; faster with `--claude-model haiku` | guess: CLI start plus one model call; measure in 3b |

Queue mode is not real time. Speaking-speed work comes from the local layer (instant commands, warm element table, replay); a brain answers only what the local layer cannot.
