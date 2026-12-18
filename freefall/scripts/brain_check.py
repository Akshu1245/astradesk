"""One real planner-style request through the --juno relay, timed.

Run while the bridge is running with one brain, and either freefall-windows
--juno is up (relay on 127.0.0.1:8790) or --relay-exe names the relay_alone
example, which this script starts with the token from Credential Manager (or
FREEFALL_BRIDGE_TOKEN) and stops afterwards; the token is never printed. Prints one PASS or FAIL line with the time
and tokens. The brain must answer `open "notepad"` and a `done` line; the
answer goes through Freefall's own command parser, not a string match.

    python scripts/brain_check.py --brain juno
"""

from __future__ import annotations

import argparse
import asyncio
import os
import subprocess
import sys
import time

from freefall.commands import Command, parse_all
from freefall.providers.openai_compatible import OpenAICompatibleProvider
from freefall.types import Message

SYSTEM = (
    "You plan actions for a Windows desktop agent. Reply ONLY with command lines, one per line, "
    'no prose. Commands: open "APP" opens an app; press #N clicks element N; '
    'type #N "TEXT" types into element N; done "SUMMARY" ends the task.'
)
USER = (
    "Task: open Notepad.\n"
    "Focused window: Desktop. Elements:\n"
    '#1 button "Start"\n#2 button "Search"\n#3 list "Desktop"\n'
    "Notepad is not open yet."
)


def check(text: str) -> tuple[bool, str]:
    cmds = [p for p in parse_all(text) if isinstance(p, Command)]
    verbs = [c.verb for c in cmds]
    opened = any(c.verb == "open" and "notepad" in c.args.get("text", "").lower() for c in cmds)
    if opened and "done" in verbs:
        return True, "open notepad + done"
    return False, f"wrong plan: {verbs or 'no command lines'}"


async def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--brain", required=True, help="name for the result line only")
    ap.add_argument("--relay", default="http://127.0.0.1:8790/v1")
    ap.add_argument("--relay-exe", help="start this relay_alone build for the check")
    ap.add_argument("--relay-toml", help="its relay.toml (default: the one freefall-windows --juno reads)")
    a = ap.parse_args()
    relay = None
    if a.relay_exe:
        from freefall.bridge import read_token

        toml = a.relay_toml or os.path.join(
            os.environ.get("FREEFALL_HOME") or os.path.join(os.environ.get("APPDATA", ""), "Freefall"), "relay.toml"
        )
        env = dict(os.environ, FREEFALL_RELAY_TOKEN=read_token())
        relay = subprocess.Popen(
            [a.relay_exe, toml, "8790"], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True
        )
        time.sleep(1.0)
        if relay.poll() is not None:
            print(f"FAIL brain={a.brain} relay did not start: {(relay.stdout.read() or '').strip()[:200]}")
            return 1
    try:
        return await ask(a)
    finally:
        if relay:
            relay.terminate()


async def ask(a: argparse.Namespace) -> int:
    p = OpenAICompatibleProvider("brain", None, a.relay)
    t0 = time.monotonic()
    text = ""
    try:
        async for piece in p.stream([Message("system", SYSTEM), Message("user", USER)], max_tokens=200):
            text += piece
    except Exception as e:  # noqa: BLE001
        ms = int((time.monotonic() - t0) * 1000)
        print(f"FAIL brain={a.brain} ms={ms} error={str(e)[:160]}")
        return 1
    ms = int((time.monotonic() - t0) * 1000)
    ok, why = check(text)
    print(
        f"{'PASS' if ok else 'FAIL'} brain={a.brain} ms={ms} "
        f"tokens_in={p.timing.input_tokens} tokens_out={p.timing.output_tokens} ({why})"
    )
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
