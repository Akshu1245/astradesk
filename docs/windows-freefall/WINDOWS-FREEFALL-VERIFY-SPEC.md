# Windows Freefall: verify step through the outcome checker (spec, draft)

2026-12-16. Design only: nothing here is built or run on Windows. Code references are to Freefall 736c837 plus the `windows-fast` bundle (patches 1-9, still waiting on laptop tests). The bundle does not touch `brain/loop.py` or `server/session.py`, so those line numbers hold. Upstream is now at 2c67a77; this plan was not checked against it.

## Decisions
1. The checker's verdict replaces Freefall's screenshot judge (`step_done`) for file, mail and calendar tasks. The agent's `done` line is passed only as `--claim` for logging.
2. A separate spec-writer step writes the spec from the request before the first action. Code fills addresses, paths and times. The spec is frozen in brain memory.
3. Windows adapters export each store into the formats the checker already reads (Maildir plus transport JSONL, a .ics directory, plain files). No new kinds. Two small checker changes are listed below.
4. The Python brain calls the checker as a subprocess. Any error or timeout gives UNVERIFIED. The Rust client is unchanged.
5. There is no automatic retry after CONTRADICTED for mail or calendar, because a retry can send twice.

## 1. Where it hooks into the loop
Today, `Brain._run` (loop.py:1565) handles a `done` line by calling `_settle` and then `_verify_done` (loop.py:1431). That is a decider model judging the last screenshot, with p >= 0.5. `_early_done` (loop.py:1413, started at 1516) can end a task as "done" at p >= 0.8 even with no `done` line. A routine replay returns "done" with no check (server/routines.py:81). `Session.plan` (session.py:878) turns any other status into a stopped task plus an `error` event. The Windows client (`clients/core/src/runner.rs`, `wait_for_task`) only sees the task state go to "done" or "stopped", so it needs no change.

Proposed changes:
- **Snapshot.** In `Session.plan`, after `await self.fresh()` and before `b.run(...)` or `routines.replay(...)`: write the spec, run the exporters, then run `snapshot`. All of this finishes before any command is sent. If the spec has no checkable expectation (for example "open Calculator"), keep today's `step_done` path and report "done (screen check only)".
- **Unreadable baseline.** If any baseline entry is `{"unreadable": ...}`, the run can end at best UNVERIFIED. Tested: if the Sent store is unreadable at snapshot and readable at verify, a matching mail sent *before* the task passes as DONE_VERIFIED. The same applies to calendar entries and to files (read error recorded as "did not exist"). Checker fix: return UNVERIFIED for those cases.
- **Verify at done.** In the `_done_summary` branch, when `self.outcome` is set and the run is not a dry run, call the outcome verify in place of `_verify_done`. Also skip the "last action changed nothing, continue" retry branch, so the loop never acts again after the agent says done.
- **Early done.** For outcome tasks, `_early_done` runs the outcome verify instead of `step_done`. VERIFIED ends the task as done. Any other result lets the turn continue: nothing was claimed, so nothing failed.
- **Routines and the CLI.** Verify after `routines.replay` in `Session.plan`. Use the same wrapper in `cli.py:872`.
- **Dry run.** No outcome check. Report "dry run: outcome not checked".

| Checker result | `RunResult.status` | What the user hears |
|---|---|---|
| DONE_VERIFIED | `done` | "Done. Checked: <why>, evidence: <source>" |
| FAILED_OUTCOME (any CONTRADICTED) | new `contradicted` | "It did not happen: <why lines>". No retry; the user can ask again. |
| UNVERIFIED, timeout or checker error | `unverified` | "I can't confirm it: <why>" |

`failure_message` (session.py:163) needs a branch for `contradicted`. Add `outcome: dict | None` to `RunResult`.

## 2. Writing the spec
- **Who writes it.** One model call before any action. Its input is only the request text, the current time, the Windows time zone and contact lookups. Its output must pass `outcome.validate`. It is not the planner's stream and never runs again after acting. It will often be the same provider as the planner. What it adds is time order: the spec is fixed from the request before anything happens, and nothing the agent does can change it. It is not an independent judge.
- **What code fills, not the model.**
  - Absolute paths.
  - Recipient addresses from the address book. If a name matches no one or several people, ask the user before acting.
  - start/end as ISO with offset.
  - Which account or store to read.
- **No invented constraints.** Fields the user did not state (body text, attendees) stay out. Guessed fields cause false CONTRADICTED results.
- **Visibility.**
  - The user hears a one-line summary ("I'll check for a sent mail to x@y, subject 'Q4 report'"). For a send, Freefall's safety gate already confirms the Send press, so the line goes there and the user can correct it by voice.
  - The planner does not see the spec in v1, so it does not learn which store is checked.
- **Integrity.** Spec and baseline live in brain memory, and their sha256 hashes go into the log. They are written to a fresh temp directory only for each subprocess call, so the agent's UI actions cannot edit them between calls.

## 3. Windows evidence per kind
Strength levels:
- **Weak:** the agent's own UI actions can make the store look done without the real act.
- **Medium:** a server-side store that UI actions change only through the real act.
- **Strong:** a record the agent cannot write.

| Kind | Source | Strength | Adapter and mapping |
|---|---|---|---|
| file | NTFS through Python `pathlib` | the file is the outcome; strength comes from the spec: `sha256` > `json` > `contains` > exists | None. Existing `file` kind. |
| email_sent | Outlook classic, COM/MAPI Sent Items | weak | Exporter (PowerShell COM or pywin32; Freefall has neither today). Only `Sent == True` items go to the Sent Maildir; Outbox and Drafts go to the Drafts Maildir. MIME is built from properties plus `PR_INTERNET_MESSAGE_ID`. Outlook has no RFC 822 SaveAs [Uncertain]. |
| email_sent | Microsoft Graph `/me/mailFolders('sentitems')/messages` | medium | `isDraft == false`, `sentDateTime` after the baseline; `GET .../{id}/$value` gives MIME, written as .eml into the Sent Maildir. OAuth with Mail.Read; the token is kept in Windows Credential Manager. |
| email_sent | Exchange Online message trace | strong | Exported as `transport_log` JSONL `{message_id, envelope_to}`. Work tenants only, needs an admin role, and lags by minutes [Uncertain on the exact API]. Use it as a later upgrade, not in the live verify. |
| email_sent | Gmail API, `in:sent` with `format=raw` | medium | Raw MIME goes to the Sent Maildir. `messages.insert` and IMAP APPEND can place unsent mail in Sent, but the agent could only do that through another mail client's UI. `gmail.readonly` is a restricted scope: a personal test-mode client works, but its token expires weekly [Likely]. |
| calendar_event | Outlook COM `AppointmentItem` | weak | Exporter uses `StartUTC`/`EndUTC` and expands recurrences. Unsent-invite state not yet mapped [Uncertain]. |
| calendar_event | Graph `/me/calendarView` with `Prefer: outlook.timezone="UTC"` | medium | `isCancelled` and `isDraft` (true means the invites were not sent). |
| calendar_event | .ics files | weak | Existing reader. |

Mapping rules:
- Every exporter writes one .ics per event with DTSTART/DTEND in UTC (`Z`) and `ATTENDEE:mailto:` lines. Never write Windows zone names such as "India Standard Time": `zoneinfo` does not know them, so the check would give UNVERIFIED.
- An event with attendees does not prove that invites went out. For that, add an `email_sent` expectation for the meeting request, or the checker change below.

File notes for Windows:
- `is_symlink()` misses junctions; reject reparse points.
- OneDrive placeholders download when read, and an offline placeholder gives OSError, so UNVERIFIED.
- A file locked by Word gives PermissionError, so UNVERIFIED.
- Paths over 260 characters need LongPathsEnabled.
- Zone.Identifier and other alternate streams are not needed.

Checker changes needed (small):
- Pass an `evidence` label through from the exporter. Today any source without a transport log is reported as "Sent folder only (agent-writable)", which is wrong for Graph and Gmail.
- Add an optional `require_invites_sent` on `calendar_event`, fed by the exporter.
- Fix the unreadable-baseline case from section 1.

## 4. Process boundary
- **Caller.** The Python brain owns the loop and `RunResult`, and runs on the same machine (`freefall serve`, started by `--start-brain`). The Rust exe only waits for the task state. A Rust port gains nothing.
- **Command.** `asyncio.create_subprocess_exec(python, "-I", "-m", "rashi.outcome", "verify", spec, base, "--claim", claim)`.
  - `python -m rashi outcome` does not work here: `rashi/__main__.py:28` imports `openai` and the rest of the harness, and fails in a clean venv. `import rashi.outcome` alone is stdlib-only (tested).
  - So add a `__main__` block to `outcome.py`, or vendor that one file into the brain.
- **Order per call.** Exporters (each into a fresh directory), then the checker, then parse the JSON on stdout.
- **Timeouts.** 15 s per exporter, 10 s for the checker. Total verify budget: 60 s for mail and calendar (server sync lag), 10 s for files. Retry every 5 s only while the result is UNVERIFIED or "no new message/event". Kill the process tree on timeout.
- **Fail closed.** All of these give UNVERIFIED, with no fallback to `step_done` for an outcome task:
  - a timeout;
  - an exit code other than 0 or 1;
  - invalid or missing JSON, or no `status`;
  - exit 0 without DONE_VERIFIED, or exit 1 with it;
  - any exception.
- **Windows Python.** `zoneinfo` has no time-zone data on Windows without the `tzdata` package, and the checker calls `ZoneInfo("UTC")` [Likely]. Either add `tzdata` to the venv or use `datetime.timezone.utc`.
- **Logs.** Spec hash, baseline hash and verdict JSON only. No mail bodies, in line with Freefall's own logging.

## 5. Risks and open questions
- [Certain] The check is only as good as the spec. `body_contains` matches text, not meaning.
- [Certain] The unreadable-baseline hole (section 1) gives a false DONE until fixed or guarded.
- [Certain] Nothing on the Windows side has run. Patches 1-9 are untested on Windows, and line numbers come from 736c837.
- [Likely] COM is fragile:
  - the new Outlook (olk.exe) has no COM;
  - the Object Model Guard can show an "access e-mail addresses" dialog that the agent's UI could click;
  - creating `Outlook.Application` can open Outlook on screen during the run.
- [Likely] Sync lag (cached mode, server delay) gives a false CONTRADICTED ("no new message"). The retry window reduces this. If the user then says "try again", the mail can go out twice.
- [Likely] Graph `isDraft` stays true when a draft is dragged into Sent Items, so that fake fails.
- [Uncertain] How accurate the spec writer is on spoken requests. Not measured; it needs a labelled set of requests.
- [Uncertain] How much time the snapshot adds before the first action (COM or Graph reads). Not measured.
- [Uncertain] Whether the Gmail API can tell inserted mail from really sent mail.
- **Biggest open question:** For Gmail and personal Outlook accounts, no strong mail source exists; the best is medium, a server-side Sent folder read through the API. Decide whether medium counts as DONE_VERIFIED (with the evidence named to the user), or whether mail tasks require strong evidence and so mostly end UNVERIFIED.
