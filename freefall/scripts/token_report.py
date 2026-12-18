"""Tokens per request from the brain's run logs (patch 10 budget check).

Reads the `run_done` lines of every runs/*.jsonl given (or found under a
folder) and prints, over the requests: model calls, screenshots sent and
prompt tokens (about 4 characters each), as median and worst.

    python scripts/token_report.py %LOCALAPPDATA%\\Freefall\\runs

Prompt text only: images are counted, not sized, because their token cost
depends on the model.
"""

from __future__ import annotations

import json
import statistics
import sys
from pathlib import Path


def runs(paths: list[str]) -> list[dict]:
    files: list[Path] = []
    for p in map(Path, paths):
        files += sorted(p.rglob("*.jsonl")) if p.is_dir() else [p]
    out = []
    for f in files:
        for line in f.read_text(encoding="utf-8", errors="replace").splitlines():
            try:
                ev = json.loads(line)
            except ValueError:
                continue
            if isinstance(ev, dict) and ev.get("type") == "run_done":
                out.append(ev)
    return out


def report(done: list[dict]) -> str:
    if not done:
        return "no finished requests found"

    def row(name: str, values: list[int]) -> str:
        return f"{name:<22} median {statistics.median(values):>7.0f}   worst {max(values):>7}"

    tokens = [int(e.get("prompt_chars", 0)) // 4 for e in done]
    per_call = [t for e in done for t in e.get("turn_tokens") or []]
    lines = [
        f"requests: {len(done)}",
        row("model calls", [int(e.get("model_calls", 0)) for e in done]),
        row("screenshots sent", [int(e.get("images_sent", 0)) for e in done]),
        row("prompt tokens", tokens),
    ]
    if per_call:
        lines.append(row("tokens in one call", per_call))
    return "\n".join(lines)


if __name__ == "__main__":
    print(report(runs(sys.argv[1:] or ["runs"])))
