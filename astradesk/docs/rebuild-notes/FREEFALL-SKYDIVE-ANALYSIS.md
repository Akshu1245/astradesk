# Freefall + Skydive analysis — what they are, how they are built, what AstraDesk should steal

Date: 16 Dec 2026. Author: Juno, for Akshay Kammar.
Freefall clone: `~/workspace/freefall-re/` (read-only clone of
https://github.com/walidboulanouar/freefall.git, depth 1, 20 MB).
AstraDesk compared as it stands at local head `9b324ef`
(pill-only bar, robot head attached overlapping the pill, floating clean
shell, 272 tests pass).

## Method note, plainly

The Freefall clone tripped an execution-risk check on this VM. I did
read-only file viewing only: no build, no test run, no install, no git
command inside the clone, no running its code, nothing pushed there.
Every Freefall claim below comes from reading its README, LICENSE and
source files as text, or from the GitHub API. Nothing here is a run
result. If boss wants Freefall built and run on a Mac, that needs his
explicit go-ahead after this note, on a Mac, not this Linux VM.

## 1. Freefall — what it is

**Identity.** Freefall, by walidboulanouar, "The #1 open-source
alternative to OpenAI Skydive. Talk, it clicks." Voice + screen agent
for macOS that works with any model. Repo created 2026-12-15T00:03:35Z,
the night Skydive launched. GitHub API, read 15 Dec 2026 ~20:17 UTC:
**5,352 stars, 939 forks, 387 open issues**, language Python, MIT
licence, homepage freefall.run, default branch main. Its own
comparison page says 1,200+ stars and 190+ forks in its first day
(`docs/freefall-vs-opensky/index.html`); the API count above is the
later, larger number, one day in. That growth rate is the story:
a Skydive clone launched the same night as Skydive, and it caught
fire immediately.

**Licence.** MIT, "Copyright (c) 2026 Freefall contributors"
(`LICENSE`). MIT allows reuse, modification and distribution provided
the copyright notice and licence text travel with any substantial
portion. So AstraDesk may study it and re-implement its ideas in its
own code, with credit, but must not copy files wholesale without
keeping the notice. Ideas themselves are not copyrighted; code is.

**Stack.** Three parts, not one app:
- **Python brain** (`src/freefall/`, `pyproject.toml`): planner loop,
  providers, decision model, safety gate, capture, live mode, MCP
  server, CLI. Runs as `freefall serve` behind a local WebSocket
  (`ws://127.0.0.1:8765/v1/session`).
- **Swift macOS app** (`app/`, Swift, macOS 14+): menu-bar app,
  ScreenCaptureKit capture, Accessibility acting, companion overlay,
  onboarding, Keychain key storage. Builds with Command Line Tools,
  no Xcode needed. Not signed with an Apple Developer ID yet, so
  first open needs "Open Anyway".
- **Rust clients** (`clients/`, Cargo): core + Linux and Windows
  clients, experimental and untested for Windows. Windows/Linux are
  "planned (help wanted, issue #63)"; the app today is macOS only.
- **Protocol** (`protocol/freefall-protocol.v1.json`): a versioned
  wire protocol between app and brain, so other clients can speak it.

**How it works, end to end.** Screen stream (change-gated,
timestamped) + voice (partial transcripts) feed a planner model that
writes one command per line (`click`, `type`, `press`, `drag`,
`scroll`, ...). Each line runs the moment it is complete, while the
model keeps writing. A fast decision model answers bounded questions
(is this speech for me, is the step done, is this risky, is the plan
stale). Each line passes a safety gate, then an executor posts mouse
and keyboard input. Fresh frames flow back. Esc twice stops
everything; touching mouse or keyboard pauses it.

**Providers.** One `vendor:model` string picks the planner: OpenAI
(Responses API, streamed), Anthropic, Gemini, OpenRouter, DeepSeek,
Ollama, LM Studio, vLLM, any OpenAI-compatible server, Gemini Live,
Gemini Computer Use, OpenAI Realtime, and ChatGPT plan with no API
key through the Codex CLI already signed in (locked down: no shell,
apps, web search or MCP, read-only, ephemeral). No vendor SDKs; every
adapter is a thin HTTP client. Decision model (`--decider`): OpenAI
Decisions API (`openai:gpt-6-luna`), structured output from any
provider, TypeSafe ("jev"), or an offline heuristic (`local`, used
when no key is set).

**Grounding — the part AstraDesk lacks.** Freefall does not guess
pixels. Each turn lists the target app's accessibility elements as
`#N` (`app/Sources/FreefallClient/Elements.swift`: AX walk, at most
4000 nodes, actionable + enabled first, password fields never listed,
elements off-frame skipped). The model can act on an element by
number (`press #N`, `type #N`, `focus #N`). The app re-reads the
element right before acting and refuses if it changed. Live mode's
`find` tool resolves a described target from the accessibility tree
first, falls back to a grounding model; raw coordinates are only
accepted near something `find` returned. Optional pointer lane:
Dexter-1 0.8B (Apache 2.0, Steelman Labs) finds the target, ~0.95 s
per step on M1 Pro (MLX), ~0.13 s claimed for a 4090-class GPU.

**Capture.** ScreenCaptureKit, change-gated only, downscaled,
timestamped, Retina and multi-display aware
(`src/freefall/capture/gate.py`: thumbnail diff score, keep when
different enough or heartbeat 2 s so the model never works from a
stale view; JPEG encode quality 70). Hide any app from capture with
`--exclude-app <bundle id>`. Live mode: about 1 frame per second
while talking, fewer when idle.

**Voice.** Push to talk, hold Ctrl+Space (Ctrl+Shift+Space on Macs
with more than one keyboard layout). Partial transcripts are checked
while speaking; the agent starts as soon as the request is complete.
Spoken replies off by default, written on screen; turn on Speak
replies and replies are spoken on the Mac with no key and no network
(local speech models: Parakeet v3 670 MB, Canary 180m-flash 580 MB,
Whisper small 250 MB / turbo 1.1 GB, ONNX Runtime ~121 MB).
`--stt whisper-local` keeps speech-to-text on the Mac (loopback
127.0.0.1 only, no redirects, no proxy). STT language flag
(`--stt-language es/fr/de/...`); commands stay English.

**Instant commands — no model, ~1 ms.** A small English grammar
matched before any model call (`src/freefall/instant.py`): scroll
up/down, next/previous tab, zoom in/out, press a chord, click,
double/right click, type text, open an app or folder, "again" /
"a little more" repeats the last scroll within 15 s. A match becomes
ordinary command lines and runs through the same safety gate and
mode. Anything that only looks like one ("open the settings and turn
on dark mode") goes to the model. AstraDesk has fuzzy local commands
and a local-command table; Freefall's version is the same idea, but
with a real grammar, repeat window, and page-fraction scrolling.

**Safety gate — enforced in code, not asked of the model.**
`src/freefall/safety/gate.py`, order of checks: (1) hard deny rules
(`rm -rf`, `sudo`, `mkfs`, `dd if=`, fork bomb, `curl|sh`, `diskutil
erase`, `csrutil disable`); (2) always-confirm rules (key combos
that delete files, send shortcuts, typed text with a line break);
(3) decider `risk` score for mutating commands, with a timeout and
offline-heuristic fallback; (4) floor: a target element whose own
name is a risky word ("Delete selected", "Send", "Submit", "Pay")
asks even on a low score. Fast path: first tier answers only for
what cannot send, delete, pay or sign in, and only for element
commands on an ordinary named text/search field. `confirmations=False`
turns confirms into allows; deny rules still apply. Dry-run posts
nothing. Background mode is the app default; Drive (real mouse and
keyboard) is a separate opt-in. Esc twice within 1 s stops
everything and releases held keys. Confirmation shows a countdown
pill with Cancel and Now ("Press Search in 30 seconds"). Password
and secure field values are never read or sent. No telemetry; timing
logs stay local under `runs/`.

**Modes.** Dry-run (plans, posts nothing), Background (acts in the
target app through Accessibility, pointer never moves, another app
can stay in front, app default), Drive (real mouse/keyboard, you
move to take over), Guide (answers "how do I...?", flies the
companion to the spot with a label, can circle/highlight/draw an
arrow, never clicks or types; the app refuses every acting command
in this mode).

**Companion.** Seven states, each visually distinct: Idle follows
your cursor, Listening shows rings that follow your voice, Thinking
shimmers, Working flies and leaves a trail, Paused is amber and
still, Error shakes once with a plain message, Done has landed and
verified. This is the idea AstraDesk's robot head is already doing
with 9 states; Freefall's version adds a flying trail and a
follow-the-cursor idle.

**Six clocks.** Every action logs observation, transport, inference,
dispatch, app response and feedback time to local JSONL.
`freefall replay` prints the table; `freefall bench` measures capture
and provider latency. One number quoted in the README (single run,
not a benchmark): five typed judgments took 736 ms on the OpenAI
Decisions API versus 2,619 ms to first text on the Responses API.

**MCP server.** `freefall mcp` over stdio (HTTP on 127.0.0.1 with a
bearer token): `freefall_observe`, `freefall_run_task`,
`freefall_task_status` / `freefall_tasks`, `freefall_act`,
`freefall_decide`, `freefall_point`, `freefall_stop`,
`freefall_set_mode`. Claude Code, Codex and Cursor can drive it
through the same safety gate.

**Per-app notes.** Instructions the model follows in one app only,
sent only while that app is the target or in front, never turning
confirmations off. Up to 10 apps, 5 notes each, stored in
`~/.freefall/app-notes.json`.

**Onboarding.** Three permissions, pick a model, paste its key
(saved in login Keychain, handed only to the brain process as its
environment, never to files or logs), plain disclosure of what
leaves the computer, then a dry run: Freefall plans steps on the
real screen and shows where it would act, clicks nothing. No key?
Demo, a scripted model needing no key and no network.

**Privacy.** Whole screen by default, or Private mode (one app's
windows only, rest black). Menu bar shows what goes where
("Screen → OpenAI" while working). What leaves: newest frame, task,
accessibility text, per-app notes, once per planning turn; Live
streams voice + screen while on. Local model keeps it all on the
Mac. Password field values never read, in either mode.

**Tests.** ~100 Python test files in `tests/` plus Swift tests in
`app/Tests/`; README says tests run offline with no network and no
real input. A FixtureApp test app proves Background mode end to end
(typed into its search field, pressed Search, read back "Results
for Jev" through Accessibility, frontmost app unchanged).

**Docs site.** `docs/` is a full marketing + docs site
(freefall.run): vs Skydive, vs OpenSky, best-alternatives pages for
France/EU, Linux, Windows, what-leaves-your-computer, llms.txt.
Freefall's own comparison page
(`docs/freefall-vs-opensky/index.html`, as of 15 Dec 2026) says:
"On a Mac, Freefall. On Windows or Linux today, Opensky", because
Freefall enforces confirmations in code, acts without moving the
pointer, and has MCP, while OpenSky's strength is reach (macOS,
Windows, Linux downloads, signed on Mac and Windows) and its
sensitive-action confirmation is "requested from the model, not
enforced by the operating system" (their words about upstream
OpenSky, not about AstraDesk — AstraDesk has since added its own
rule-based guard plus model-based safety for REST providers).

**Freefall vs AstraDesk, feature by feature.**

| Area | Freefall | AstraDesk now (9b324ef) |
|---|---|---|
| Platforms | macOS 14+ only; Windows/Linux experimental Rust clients, untested | macOS + Windows + Linux, Electron — AstraDesk wins on reach |
| Licence | MIT | MIT (upstream OpenSky MIT, rebuild MIT) |
| Models | Any vendor:model string, incl. ChatGPT plan via Codex CLI, local | 10 providers, incl. Codex, Gemini Live, OpenRouter, Ollama, MonstarX, MiniCPM — comparable, AstraDesk has more local options |
| Grounding | Accessibility tree, #N elements, re-read before acting; Dexter pointer lane | OCR candidates + window geometry, 0.78 floor, null on ambiguity; NO accessibility tree — Freefall wins, this is AstraDesk's biggest gap |
| Screen feed | Continuous, change-gated, timestamped, ScreenCaptureKit | Changed frames only, 1–10 fps, measured 6 fps under Xvfb — Freefall's capture is native and continuous; AstraDesk's is a poll loop |
| Voice | Push-to-talk, partial transcripts, start-while-talking, local STT, spoken replies (off by default) | Voice via realtime providers, start-while-talking for safe local steps only; NO spoken replies, NO local STT — Freefall wins |
| Speed | Commands dispatched line by line as streamed; decision model for quick judgments (736 ms vs 2,619 ms, single run, not a benchmark) | Parallel scroll/label/screenshot, sequential clicks/types; submit-to-overlay median 17.9 ms, p95 62.2 ms (smoke) — local dispatch is fast, but no decision model |
| Safety | Enforced in code: hard deny, always-confirm, decider risk score, element-name floor, fast path, Esc twice, Background default | Rule-based guard + model-based safety for REST only; planner verify + retry once then abort; Esc/stop — AstraDesk's safety is real but narrower, and model safety does not cover realtime providers |
| Modes | Dry-run, Background (pointer never moves), Drive, Guide (teach, never acts) | Teach mode + overlay annotations, safety pause; no Background AX mode, no Dry-run mode, no Guide mode — Freefall wins on modes |
| Instant commands | Grammar, ~1 ms, no model, repeat window, page scroll | Fuzzy local commands + local-command table — same idea, Freefall's grammar is more complete |
| History / cost | Six clocks JSONL, replay + bench; daily cost cap not mentioned | Session history + daily cloud-call cap, speed dashboard — AstraDesk wins on cost control |
| MCP | Yes, 8 tools, same safety gate | No MCP — Freefall wins |
| Macros | Not listed | Named multi-step macros (max 50, 8 steps) — AstraDesk wins |
| Privacy mode | Private mode (one app only), no telemetry, keys in Keychain | Offline-first privacy mode blocking cloud, local-only — comparable, AstraDesk's is a hard block |
| UI | Menu-bar popover, companion with 7 states, confirm countdown pill, onboarding dry run | Pill-only floating bar, robot head attached, 9 states, settings panel — AstraDesk's bar is cleaner; Freefall's popover + onboarding dry run are better |
| Tests | ~100 Python test files + Swift tests, offline | 272 tests pass — comparable in count, AstraDesk's are all in one suite |
| Stars (15 Dec) | 5,352 stars, 939 forks, 387 open issues | anilkumara9/astradesk is new, no public star count claimed here |

**Freefall verdict in one line.** Freefall is the strongest open-source Skydive clone on Mac, and its real lead over AstraDesk is not the UI, it is the accessibility-tree grounding, the code-enforced safety gate, the decision model, and Background mode; AstraDesk still wins on cross-platform reach, local models, macros, and cost control.

**Worth stealing (cleanly, MIT, with credit).** In priority order,
all re-implemented in AstraDesk's own code, not copied files:
1. Accessibility-tree grounding with numbered elements and
   re-read-before-acting (the single biggest win; see next-build
   list). Credit Freefall in REBUILD.md when it lands.
2. Decision model for bounded questions (for me? done? risky?
   stale?) so the planner is not asked yes/no questions.
3. Background mode: act through the accessibility tree without
   moving the user's pointer.
4. Instant-command grammar with repeat window and page scroll.
5. Six-clocks timing (observation, transport, inference, dispatch,
   app response, feedback) with replay + bench.
6. MCP server behind the same safety gate.
7. Confirmation countdown pill (Cancel / Now, with a real timeout)
   instead of a bare confirm button.
8. Onboarding dry run: plan on the real screen, show where it
   would act, click nothing.
9. Guide mode: teach without acting, with draw/circle/arrow.
10. Per-app notes, scoped to one app, never turning confirmations
    off.

## 2. Skydive — how OpenAI built it

Sources: the official announcement page, read in full 15 Dec 2026
and again 16 Dec 2026 (https://openai.com/index/meet-skydive/);
the GPT-6.1 Terra system-card Skydive appendix, read 16 Dec 2026
(https://deploymentsafety.openai.com/gpt-6-1-terra/skydive, sections
2, 9, 10.2, 10.3.1.1 as fetched); third-party summaries of the
appendix and of the launch, labelled as such below — OpenAI did not
publish server-side tokenisers, attention masks, action vocabularies
or inference hardware, and anything beyond the official page is
third-party reading, not OpenAI's words.

**What it is.** "Skydive is a new interface for your computer that
turns words into actions. Just tell it what you want, by speaking or
typing, and watch it happen in real-time at speeds over 10x faster
than ChatGPT's existing computer use capabilities." Access through
the ChatGPT desktop app for macOS. Launched 14 Dec 2026 (third-party
reports say 14 Dec; the official page says "rolling out today").

**Model.** "Made possible by recent advancements in computer use
speed, accuracy, and alignment from the GPT-6 model family." The
system-card appendix says Skydive is powered by **GPT-6.1 Terra**,
treated as High capability in the Biological and Chemical domain.
Same base model as the existing ChatGPT computer-use agent — the
speed comes from the harness and inference stack, not a new
checkpoint (that last clause is the third-party Folkbench analysis;
the official page says only that every part of the computer-use
implementation was rebuilt from the ground up).

**Architecture, as OpenAI describes it.** "We optimized our
inference stack to stream real-time audio and images to the model as
fast as possible, and we rebuilt the software that connects the
model to your computer with an emphasis on speed and real-time
control." Past computer use: screenshot loop — ask for a
screenshot, send it, act, ask for a new screenshot. Skydive:
"instead sends a live video feed of the entire desktop so the model
can see the screen continuously, including while actions are
running. When talking out loud to Skydive, your voice goes straight
into the model as a stream of audio tokens. The images, videos, and
audio from the Skydive app are never stored or retained." That
continuous feed is also why the model understands the passage of
time and can start the first step while the user is still
describing the request, and why the user can switch between text
and voice in the same session.

**Speed claims (official page, OpenAI's numbers).** Response time
17x faster on Default, 26x faster on Fastest, versus the same model
(GPT-6.1 Terra) with existing ChatGPT computer use, measured as how
quickly the model can see new information and click based on what
it sees. OSWorld 2.1: accuracy similar to the same model in existing
computer use, but about 2 minutes per task versus 11 minutes before
(over 5x faster); median human time 1.6 hours per task. "Over 10x
faster" is the headline. No independent verification is claimed
here; these are OpenAI's own measurements.

**Safety stack (official page).** "Because Skydive can operate so
quickly, we redesigned our safety systems to keep up. Our
safeguards are able to check what Skydive is about to say or do in
real time. If something looks unsafe, a safeguard can block the
response or stop the action before it happens." Privacy: "We don't
save images or video of your screen or audio from your microphone
during use of the Skydive app for any reason. We may retain a
transcript of what was prompted or said to Skydive, a text-based
summary of what was on screen, and a record of Skydive's actions if
our safety checks flag a concern." User control: "Skydive will
always prioritize user inputs over agent inputs, so you can take
control at any time by moving your mouse. It will also ask for your
review and pause for a few seconds before taking certain actions,
like sending a message or permanently deleting files."
Third-party summaries of the appendix add: a synchronous two-tier
monitor, fast first-tier probes escalating to a low-latency
second-tier reasoning check, tested against 4,598 automated
red-team attacks; second-tier recall 95.3% biological-risk (vs
80.0% existing) and 90.3% cybersecurity (vs 77.3%). Those recall
figures are from third-party summaries, not from the official page
text I fetched, so treat them as reported, not verified here. The
appendix text I did read confirms the alignment evaluations were
modified to use a computer (graphical terminal for coding,
Chromium for non-coding) and that GPT-6.1 Terra is High capability
in Biological/Chemical.

**Stop / pause / interrupt.** Stop and exit immediately at any time
by clicking the on-screen stop button, hitting Escape twice, or
using the same keyboard shortcut that starts a session. Mouse speed
is customisable: slow it down to track cursor movement and clicks,
or speed it up. User input always wins over agent input.

**Teach mode / overlay.** "Skydive can also overlay graphics on top
of your screen to tell you what it's doing, draw simple visuals, or
annotate apps while you work together." Example on the page: teach
layer masks in a photo-editing tool and it circles where to click.
It can respond via on-screen text, for faster iteration than
turn-by-turn voice, and the user can customise how the words show
up (ask it to change the colour of the background or text).

**Usage caps (official page).** Skydive pulls from existing ChatGPT
and Codex usage limits while taking an action or while listening.
If the entire allowance went to Skydive: Pro 100: 5 hours/week;
Pro 200: 10 hours/week; Pro 500 (Default): 25 hours/week; Pro 500
(Fastest): 2.7 hours/week; Business Premium: 5 hours/week. Default
speed for all users with access; Pro 500 also gets Fastest, faster
at more cost. Third-party summaries add 20-second notices from 10%
through 40% of allowance and an automatic pause at 50%; that is
not on the official page text I read, so it is reported, not
verified here.

**Availability (official page).** macOS only at launch, in the
ChatGPT desktop app. Pro users outside the EEA, United Kingdom and
Switzerland, and all Business Premium users globally. Working to
bring it to Pro users in those areas, and to Windows, soon. Start:
click the Skydive icon bottom-left of the ChatGPT desktop app (to
the right of the profile), then any time by the icon, the Dock icon,
or a keyboard shortcut.

**Limitations (official page).** "Skydive still has to wait for apps
and websites to respond just as you do. If a page is slow to load
or an app takes a while to render a preview, that may limit how
fast Skydive can go. Some apps may also put a limit on how fast
users can operate them."

**Skydive build summary in a few lines.** Same GPT-6.1 Terra model
as before, but the whole loop rebuilt: live desktop video and raw
audio tokens streamed continuously into the model instead of a
screenshot request-response loop, a rebuilt native Mac harness with
an emphasis on real-time control, and a synchronous two-tier safety
monitor that checks actions before they run. Result, on OpenAI's
numbers: 17x/26x faster response, OSWorld 2.1 tasks in ~2 minutes
instead of ~11, at similar accuracy, behind a Pro/Business paywall
with 5–25 hours/week caps, macOS only at launch.

## 3. The five reference images — what Skydive actually looks like in use

Read 16 Dec 2026, all five.

1. **2DC7B027 — "Build Apple Clock replica" pill, orb attached.**
   Blue flower orb attached overlapping the top of a dark pill,
   pill text "Build Apple Clock replica" with a white stop square
   in a black circle on the right. One task, one pill, nothing else.
   This is the target AstraDesk's attach-bot round (`9b324ef`)
   already matches in layout, with the robot head instead of the
   flower orb.
2. **874472DC — same task pill PLUS "Slow connection" status pill.**
   Second, smaller pill below the task pill: a wifi icon + "Slow
   connection", grey, no stop button. This is a second pill, but it
   is a *status* pill, not a conversation box: it carries one
   transient system state (connection degraded), has no text input,
   no conversation, no duplicate of the task text, and it exists
   only while the condition lasts. Rule for AstraDesk: a second
   pill is allowed only as a small transient status pill (slow
   connection, provider down, local-only), never as a conversation
   box, never duplicating the task text, and it must disappear when
   the condition clears. AstraDesk does not have this yet.
3. **B96880D9 — full terminal, Skydive building the Apple Clock
   replica in SwiftUI.** Terminal window (Claude, `caffeinate`,
   writing `RingingCenter.swift`, `Theme.swift`,
   `LargeNumberField.swift`, "Wrote 130 lines", "Wrote 108 lines",
   "Wrote 87 lines", "Puttering… 13m 23s, 93.4k tokens"). Orb +
   task pill + "Slow connection" status pill float top-right over
   the terminal, small, not covering the work. The agent is doing
   real multi-file coding work while the user watches, and the
   overlay stays out of the way.
4. **4A303D31 — finished Clock Replica app.** Two windows side by
   side: Apple Clock world clock with a world map (New Delhi
   2:05 PM) and the replica (dotted world map, Mumbai 2:35 PM,
   New York 4:05 AM, London 9:05 AM, Tokyo 6:05 PM, with clock
   faces). Orb + task pill still float top-centre over the desktop.
   The task pill survives the whole job, from start to finished
   app, in the same place.
5. **901C1725 — "Build Tic Tac Toe game" pill + "Slow connection"
   status pill, over VS Code + Chrome.** VS Code editing
   `index.html` (Tic Tac Toe game) on the left, Chrome with a
   Google Flights search on the right, orb + task pill floating
   top-centre, status pill below it. Same pattern as image 2: one
   task pill, one small status pill, over real work in two apps.

Pattern across all five: orb + one task pill, always in the same
place, floating over whatever app is in front, never covering the
work, never a big box; a second pill appears only for a transient
system status; the pill survives long multi-step coding jobs.

## 4. AstraDesk vs Freefall vs Skydive — where AstraDesk stands

**Already matches.** Pill-only floating bar, head attached to the
pill, clean (no unnecessary things), stop button, teach overlay +
annotations, safety pause before risky actions, start-while-talking,
mouse speed, cross-platform (Mac + Windows + Linux), no paywall,
no hours cap, multi-provider including local, local-first privacy,
open source, macros, history + cost cap, 272 tests.

**Missing, in order of importance.** See next-build list below.
The honest gap in one sentence: AstraDesk can show the right UI
and dispatch fast locally, but it still grounds on OCR pixels
instead of the accessibility tree, it has no decision model, no
Background mode, no MCP, no spoken replies, no local STT, no
dry-run onboarding, no status pill, and it has never run OSWorld.

## 5. What AstraDesk should build next — prioritised

1. **Accessibility-tree grounding (the biggest gap).** Wire a real
   tree: AT-SPI on Linux, AXAPI on macOS, UIA on Windows. Number
   elements like Freefall's `#N`, re-read the element right before
   acting, refuse if it changed, never guess a pixel. Fall back to
   OCR + geometry only when no tree is available, and say so.
   This is the one change that would move AstraDesk from "clicks
   where OCR thinks a button is" to "clicks the button".
2. **Decision model for bounded questions.** A small fast model
   (or the existing model-safety path, extended) answering typed
   questions: for me? done? risky? stale? Keep the planner for
   planning only. Measure it the way Freefall does: time to a typed
   judgment versus time to first planner text.
3. **Background mode.** Act through the accessibility tree without
   moving the user's pointer, so the user can keep working in
   another app while AstraDesk works. Esc twice still stops it.
   This is what makes Freefall feel safe on a Mac, and it is the
   mode Skydive's "user input always wins" is pointing at.
4. **Transient status pill.** A small second pill, only for system
   state: "Slow connection", provider down, "Local only", nothing
   else. It appears when the condition starts, disappears when it
   clears, never carries conversation, never duplicates the task
   text. This is the correct reading of Skydive images 2 and 5,
   and it is the one second-pill AstraDesk is allowed.
5. **MCP server + six clocks.** Let Claude Code / Codex / Cursor
   drive AstraDesk through the same safety gate, and log six
   clocks per action (observation, transport, inference, dispatch,
   app response, feedback) with replay + bench, so speed claims
   are measured, not asserted.

Then, in order: (6) confirmation countdown pill (Cancel / Now with
a real timeout) replacing the bare confirm button; (7) Guide mode —
teach without acting, with circle/highlight/arrow; (8) local STT
(Whisper on-device) and spoken replies off by default, so voice
can stay on the machine; (9) instant-command grammar with repeat
window and page scroll, no model call; (10) onboarding dry run —
plan on the real screen, show where it would act, click nothing;
(11) per-app notes, scoped, never turning confirmations off;
(12) run real OSWorld 2.1 on a dedicated Ubuntu VM with provider
keys, and report the number honestly — until then, no task-level
parity claim against Skydive or Freefall.

## Sources

- Freefall repo: https://github.com/walidboulanouar/freefall.git —
  README.md, LICENSE (MIT), `src/freefall/safety/gate.py`,
  `src/freefall/capture/gate.py`, `src/freefall/brain/loop.py`,
  `src/freefall/instant.py`,
  `app/Sources/FreefallClient/Elements.swift`,
  `docs/freefall-vs-opensky/index.html`. Clone at
  `~/workspace/freefall-re/` (depth 1, read-only, 16 Dec 2026).
- Freefall repo stats: GitHub API
  https://api.github.com/repos/walidboulanouar/freefall, read
  15 Dec 2026 ~20:17 UTC: created 2026-12-15T00:03:35Z, 5,352
  stars, 939 forks, 387 open issues, MIT.
- Skydive announcement: https://openai.com/index/meet-skydive/,
  read in full 15 Dec and 16 Dec 2026 (10x, 17x/26x, OSWorld 2.1
  ~2 min vs ~11 min, caps, macOS only, safety, stop Esc twice,
  teach overlay).
- GPT-6.1 Terra system-card Skydive appendix:
  https://deploymentsafety.openai.com/gpt-6-1-terra/skydive, read
  16 Dec 2026 (GPT-6.1 Terra, High capability Biological/Chemical,
  alignment evaluations modified to use a computer).
- Third-party summaries of the Skydive appendix and launch,
  labelled as such in §2: Folkbench
  (https://folkbench.com/en/research/openai-skydive-realtime-cua-architecture),
  Agentscamp
  (https://agentscamp.com/news/2026-12-15-openai-skydive-realtime-macos-computer-use),
  Ravalution
  (https://ravilution.ai/gazette/2026-12-15/openai-skydive-computer-use-live-video).
  OpenAI did not publish server-side tokenisers, action
  vocabularies or inference hardware; those analyses are not
  OpenAI's words.
- Boss's 5 Skydive reference images, read 16 Dec 2026:
  `~/workspace/user/media_library/image/2DC7B027-48BC-407A-8836-0304CF07F569.png`,
  `874472DC-499B-46E8-BBE5-5DC1CDAA419E.png`,
  `B96880D9-240B-40EC-8D80-4F48055A0640.png`,
  `4A303D31-0003-43E2-842A-A4BE459EB1E4.png`,
  `901C1725-B2C5-4AA1-BF64-8FBFCCC32172.png`.
- AstraDesk state: `~/workspace/opensky-re/rebuilt/`, local head
  `9b324ef`, 272 tests pass (attach-bot round); live stream 6 fps
  under Xvfb, submit-to-overlay median 17.9 ms, p95 62.2 ms
  (check round, 16 Dec 2026); 12-task local proxy 12/12, not
  OSWorld.
