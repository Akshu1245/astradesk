"""The brain bridge: the far end of the `--juno` relay, on this same machine.

The relay (patch 5) forwards the planner's OpenAI-style model calls to
`http://127.0.0.1:PORT/v1/chat/completions` with a bearer token. This bridge
answers them with one of five brains, picked by one switch:

- ``mock``: a canned plan, at once. Proves the relay path with no AI at all.
- ``juno``, ``dude``, ``instinct``: queue mode. Each request is written as one
  JSON file to that brain's inbox; the agent reads it with its own shell on
  this laptop and writes the answer file to the outbox. No API, no key.
- ``claude``: Claude Code signed in with the user's own subscription
  (``claude login``), run as ``claude -p`` with no tools. Any
  ``ANTHROPIC_API_KEY`` in the environment is removed so the login is used.

Rules: loopback only; a bearer token on every model call (compared in
constant time); no browser ``Origin``; the inbox and outbox live under the
user's own profile and a request is deleted once answered or timed out; one
line per call goes to ``bridge.log`` (brain, status, ms, tokens), never the
text. Images are dropped (UIA text first); the count is logged.
"""

from __future__ import annotations

import argparse
import hmac
import json
import os
import secrets
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from collections.abc import Callable
from dataclasses import dataclass, field
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BRAINS = ("mock", "juno", "claude", "dude", "instinct")
QUEUE_BRAINS = ("juno", "dude", "instinct")
DEFAULT_PORT = 8791
PATH_TAIL = "/chat/completions"
# The relay gives a call 180 s in all; answer (or give up) inside that.
DEFAULT_TIMEOUT = 170.0
KEEPALIVE_S = 15.0
MAX_BODY = 8 * 1024 * 1024
CREDENTIAL = "Freefall-relay"
MOCK_REPLY = 'open "notepad"\ndone "mock brain: opened Notepad"'
CLAUDE_SYSTEM = (
    "You are the planning brain of a desktop agent. The message holds the agent's "
    "instructions and the current screen as text. Follow them exactly and reply "
    "with only the command lines they ask for: no prose, no code fences."
)


class BridgeError(Exception):
    """A brain could not answer; the message is safe to show (no request text)."""


@dataclass
class Answer:
    text: str
    prompt_tokens: int
    completion_tokens: int
    estimated: bool


@dataclass
class Request:
    system: str
    turns: list[dict[str, str]]
    images: int
    stream: bool

    def prompt(self) -> str:
        """Everything as one text, in order, for a brain with one input box."""
        parts = [f"[{t['role']}]\n{t['text']}" for t in self.turns]
        return "\n\n".join(parts)


def estimate_tokens(text: str) -> int:
    return max(1, round(len(text) / 4)) if text else 0


def parse_request(body: dict[str, Any]) -> Request:
    msgs = body.get("messages")
    if not isinstance(msgs, list) or not msgs:
        raise ValueError("messages must be a non-empty list")
    system: list[str] = []
    turns: list[dict[str, str]] = []
    images = 0
    for m in msgs:
        if not isinstance(m, dict):
            raise ValueError("each message must be an object")
        role = str(m.get("role", "user"))
        content = m.get("content", "")
        texts: list[str] = []
        if isinstance(content, str):
            texts.append(content)
        elif isinstance(content, list):
            for part in content:
                if not isinstance(part, dict):
                    continue
                if part.get("type") == "text":
                    texts.append(str(part.get("text", "")))
                elif part.get("type") in {"image_url", "input_image", "image"}:
                    images += 1
        text = "\n".join(t for t in texts if t)
        if role in {"system", "developer"}:
            system.append(text)
        else:
            turns.append({"role": role, "text": text})
    if images:
        turns.append({"role": "note", "text": f"({images} screenshot(s) were left out; use the element text.)"})
    return Request("\n\n".join(system), turns, images, bool(body.get("stream", False)))


def strip_fences(text: str) -> str:
    """Agents like to wrap command lines in ``` fences; the planner wants bare lines."""
    t = text.strip()
    if t.startswith("```"):
        lines = t.splitlines()[1:]
        if lines and lines[-1].strip().startswith("```"):
            lines = lines[:-1]
        t = "\n".join(lines).strip()
    return t


# --- brains -----------------------------------------------------------------


class MockBrain:
    name = "mock"

    def __init__(self, reply: str = MOCK_REPLY):
        self.reply = reply

    def answer(self, req: Request, timeout: float) -> Answer:
        prompt = req.system + "\n" + req.prompt()
        return Answer(self.reply, estimate_tokens(prompt), estimate_tokens(self.reply), True)


ANSWER_FORMAT = (
    "Write ONLY the command lines the system text asks for (for example: "
    'press #12 / type #4 "hello" / done "finished"), one per line, no prose, '
    "no code fences, as UTF-8 text, to answer_file. Write it as answer_file + '.part' "
    "first, then rename it to answer_file."
)


class QueueBrain:
    """One JSON file per request in inbox/, one answer file per request in outbox/."""

    def __init__(self, name: str, root: Path, poll: float = 0.1):
        self.name = name
        self.dir = root / name
        self.inbox = self.dir / "inbox"
        self.outbox = self.dir / "outbox"
        self.poll = poll
        for d in (self.dir, self.inbox, self.outbox):
            d.mkdir(parents=True, exist_ok=True)
            if os.name != "nt":
                os.chmod(d, 0o700)
        self._sweep()

    def _sweep(self, older_than: float = 600.0) -> None:
        """Answers that came after their request timed out are never used."""
        now = time.time()
        for d in (self.inbox, self.outbox):
            for f in d.iterdir():
                try:
                    if now - f.stat().st_mtime > older_than:
                        f.unlink()
                except OSError:
                    pass

    def answer(self, req: Request, timeout: float) -> Answer:
        rid = time.strftime("%Y%m%d-%H%M%S") + "-" + secrets.token_hex(3)
        answer_file = self.outbox / f"{rid}.txt"
        doc = {
            "id": rid,
            "brain": self.name,
            "asked_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "answer_file": str(answer_file),
            "answer_format": ANSWER_FORMAT,
            "deadline_s": int(timeout),
            "system": req.system,
            "messages": req.turns,
            "images_left_out": req.images,
        }
        path = self.inbox / f"{rid}.json"
        tmp = path.with_suffix(".json.part")
        tmp.write_text(json.dumps(doc, ensure_ascii=False, indent=1), encoding="utf-8")
        os.replace(tmp, path)
        try:
            text = self._wait(answer_file, timeout)
        finally:
            for f in (path, answer_file, answer_file.with_suffix(".txt.part")):
                try:
                    f.unlink()
                except OSError:
                    pass
        text = strip_fences(text)
        if not text:
            raise BridgeError(f"{self.name} wrote an empty answer")
        prompt = req.system + "\n" + req.prompt()
        return Answer(text, estimate_tokens(prompt), estimate_tokens(text), True)

    def _wait(self, answer_file: Path, timeout: float) -> str:
        end = time.monotonic() + timeout
        last_size = -1
        while time.monotonic() < end:
            if answer_file.exists():
                size = answer_file.stat().st_size
                # An agent that writes in place: wait until the size settles.
                if size == last_size and size > 0:
                    return answer_file.read_text(encoding="utf-8-sig", errors="replace")
                last_size = size
            time.sleep(self.poll)
        raise BridgeError(f"{self.name} did not answer within {int(timeout)} s")


Runner = Callable[[list[str], str, float, dict[str, str], str], subprocess.CompletedProcess]


def _run(cmd: list[str], stdin: str, timeout: float, env: dict[str, str], cwd: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        cmd, input=stdin, capture_output=True, text=True, encoding="utf-8", timeout=timeout, env=env, cwd=cwd
    )


@dataclass
class ClaudeBrain:
    """Claude Code with the user's own login: ``claude -p``, no tools, JSON out."""

    exe: str = "claude"
    model: str = ""
    run: Runner = field(default=_run)
    name: str = "claude"

    def command(self) -> list[str]:
        cmd = [
            self.exe,
            "-p",
            "--output-format",
            "json",
            "--tools",
            "",
            "--system-prompt",
            CLAUDE_SYSTEM,
            "--no-session-persistence",
            "--strict-mcp-config",
        ]
        if self.model:
            cmd += ["--model", self.model]
        return cmd

    def answer(self, req: Request, timeout: float) -> Answer:
        exe = shutil.which(self.exe) or (self.exe if Path(self.exe).exists() else None)
        if exe is None:
            raise BridgeError("Claude Code is not installed (no `claude` on PATH)")
        cmd = self.command()
        cmd[0] = exe
        # The user's login, never an API key that happens to be set.
        env = {k: v for k, v in os.environ.items() if k not in {"ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN"}}
        stdin = (
            "AGENT INSTRUCTIONS\n" + req.system + "\n\nCONVERSATION\n" + req.prompt() if req.system else req.prompt()
        )
        with tempfile.TemporaryDirectory(prefix="ff-claude-") as cwd:
            try:
                done = self.run(cmd, stdin, timeout, env, cwd)
            except subprocess.TimeoutExpired as e:
                raise BridgeError(f"claude did not answer within {int(timeout)} s") from e
        try:
            out = json.loads(done.stdout or "{}")
        except json.JSONDecodeError as e:
            first = (done.stderr or done.stdout or "").strip().splitlines()[:1]
            raise BridgeError(f"claude failed: {first[0][:160] if first else 'no output'}") from e
        if done.returncode != 0 or out.get("is_error"):
            msg = str(out.get("result") or (done.stderr or "").strip()[:160] or f"exit {done.returncode}")
            if "login" in msg.lower() or "auth" in msg.lower():
                msg += " (run `claude` once and sign in)"
            raise BridgeError(f"claude failed: {msg[:200]}")
        usage = out.get("usage") or {}
        prompt_tokens = sum(
            int(usage.get(k) or 0) for k in ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")
        )
        text = strip_fences(str(out.get("result", "")))
        if not text:
            raise BridgeError("claude gave an empty answer")
        return Answer(text, prompt_tokens, int(usage.get("output_tokens") or 0), not usage)


# --- token ------------------------------------------------------------------


def read_token() -> str:
    """FREEFALL_BRIDGE_TOKEN, else the relay's own Credential Manager entry."""
    tok = os.environ.get("FREEFALL_BRIDGE_TOKEN", "").strip()
    if tok:
        return tok
    if os.name == "nt":
        tok = _windows_credential(CREDENTIAL)
        if tok:
            return tok
    raise BridgeError(
        f"no token: set FREEFALL_BRIDGE_TOKEN or store it once with "
        f"`cmdkey /generic:{CREDENTIAL} /user:relay /pass` (the relay sends the same one)"
    )


def _windows_credential(target: str) -> str:  # pragma: no cover - Windows only
    import ctypes
    from ctypes import wintypes

    class CREDENTIALW(ctypes.Structure):
        _fields_ = [
            ("Flags", wintypes.DWORD),
            ("Type", wintypes.DWORD),
            ("TargetName", wintypes.LPWSTR),
            ("Comment", wintypes.LPWSTR),
            ("LastWritten", wintypes.FILETIME),
            ("CredentialBlobSize", wintypes.DWORD),
            ("CredentialBlob", ctypes.POINTER(ctypes.c_ubyte)),
            ("Persist", wintypes.DWORD),
            ("AttributeCount", wintypes.DWORD),
            ("Attributes", ctypes.c_void_p),
            ("TargetAlias", wintypes.LPWSTR),
            ("UserName", wintypes.LPWSTR),
        ]

    advapi = ctypes.WinDLL("advapi32", use_last_error=True)
    pcred = ctypes.POINTER(CREDENTIALW)()
    if not advapi.CredReadW(target, 1, 0, ctypes.byref(pcred)):
        return ""
    try:
        c = pcred.contents
        blob = bytes(c.CredentialBlob[i] for i in range(c.CredentialBlobSize))
    finally:
        advapi.CredFree(pcred)
    if len(blob) >= 2 and len(blob) % 2 == 0 and all(blob[i] == 0 for i in range(1, len(blob), 2)):
        return blob.decode("utf-16-le").strip()
    return blob.decode("utf-8", errors="replace").strip()


# --- server -----------------------------------------------------------------


def default_root() -> Path:
    env = os.environ.get("FREEFALL_BRIDGE_DIR")
    if env:
        return Path(env)
    if os.name == "nt":
        return Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Freefall" / "bridge"
    return Path(os.environ.get("XDG_DATA_HOME", str(Path.home() / ".local" / "share"))) / "freefall" / "bridge"


class Bridge:
    def __init__(self, brain: Any, token: str, root: Path, timeout: float = DEFAULT_TIMEOUT, base: str = "/v1"):
        if not token or len(token) < 16:
            raise BridgeError("the bridge token must be at least 16 characters")
        self.brain = brain
        self.token = token
        self.timeout = timeout
        self.path = base.rstrip("/") + PATH_TAIL
        self.log_path = root / "bridge.log"
        root.mkdir(parents=True, exist_ok=True)
        self.lock = threading.Lock()  # one request at a time, like the relay

    def authorized(self, header: str | None) -> bool:
        want = f"Bearer {self.token}".encode()
        return hmac.compare_digest((header or "").encode(), want)

    def log(self, status: int, ms: int, a: Answer | None, images: int) -> None:
        line = (
            f"t={time.strftime('%Y-%m-%dT%H:%M:%S')} brain={self.brain.name} status={status} ms={ms}"
            + (f" in={a.prompt_tokens} out={a.completion_tokens} est={'yes' if a.estimated else 'no'}" if a else "")
            + f" images_left_out={images}\n"
        )
        with self.log_path.open("a", encoding="utf-8") as f:
            f.write(line)


def make_handler(bridge: Bridge) -> type[BaseHTTPRequestHandler]:
    class Handler(BaseHTTPRequestHandler):
        server_version = "freefall-bridge"
        sys_version = ""

        def log_message(self, *args: Any) -> None:  # no request lines on stderr
            pass

        def _json(self, status: int, obj: dict[str, Any]) -> None:
            data = json.dumps(obj).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Connection", "close")
            self.end_headers()
            self.wfile.write(data)

        def _refuse(self, status: int, msg: str) -> None:
            self._json(status, {"error": {"message": msg}})

        def do_GET(self) -> None:
            if self.path.rstrip("/") == "/health":
                self._json(200, {"bridge": "up", "brain": bridge.brain.name})
            else:
                self._refuse(404, "not found")

        def do_POST(self) -> None:
            if self.headers.get("Origin"):
                return self._refuse(403, "no browser requests")
            if self.path != bridge.path:
                return self._refuse(404, "not found")
            if not bridge.authorized(self.headers.get("Authorization")):
                return self._refuse(401, "bad token")
            try:
                n = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                n = -1
            if n <= 0 or n > MAX_BODY:
                return self._refuse(413 if n > MAX_BODY else 411, "send a JSON body with Content-Length")
            try:
                req = parse_request(json.loads(self.rfile.read(n)))
            except (ValueError, json.JSONDecodeError) as e:
                return self._refuse(400, f"bad request: {e}")
            if not bridge.lock.acquire(blocking=False):
                return self._refuse(429, "the brain is busy with another request")
            try:
                self._answer(req)
            finally:
                bridge.lock.release()

        def _answer(self, req: Request) -> None:
            t0 = time.monotonic()
            result: dict[str, Any] = {}

            def work() -> None:
                try:
                    result["answer"] = bridge.brain.answer(req, bridge.timeout)
                except BridgeError as e:
                    result["error"] = str(e)
                except Exception as e:  # noqa: BLE001 - report, never crash the bridge
                    result["error"] = f"{bridge.brain.name} failed: {type(e).__name__}"

            th = threading.Thread(target=work, daemon=True)
            th.start()
            ms = lambda: int((time.monotonic() - t0) * 1000)  # noqa: E731
            if not req.stream:
                th.join()
                if "error" in result:
                    bridge.log(504, ms(), None, req.images)
                    return self._refuse(504, result["error"])
                a: Answer = result["answer"]
                bridge.log(200, ms(), a, req.images)
                return self._json(200, completion(a))
            # Streamed: headers now, a comment every few seconds so the relay and
            # the planner keep waiting, then the answer (or an error event).
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "close")
            self.end_headers()
            try:
                while th.is_alive():
                    th.join(KEEPALIVE_S)
                    if th.is_alive():
                        self.wfile.write(b": waiting for the brain\n\n")
                        self.wfile.flush()
                if "error" in result:
                    bridge.log(504, ms(), None, req.images)
                    self._event({"error": {"message": result["error"]}})
                else:
                    a = result["answer"]
                    bridge.log(200, ms(), a, req.images)
                    for ev in chunks(a):
                        self._event(ev)
                self.wfile.write(b"data: [DONE]\n\n")
                self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError):
                pass

        def _event(self, obj: dict[str, Any]) -> None:
            self.wfile.write(b"data: " + json.dumps(obj).encode() + b"\n\n")
            self.wfile.flush()

    return Handler


def _usage(a: Answer) -> dict[str, int]:
    return {
        "prompt_tokens": a.prompt_tokens,
        "completion_tokens": a.completion_tokens,
        "total_tokens": a.prompt_tokens + a.completion_tokens,
    }


def completion(a: Answer) -> dict[str, Any]:
    return {
        "object": "chat.completion",
        "choices": [{"index": 0, "message": {"role": "assistant", "content": a.text}, "finish_reason": "stop"}],
        "usage": _usage(a),
    }


def chunks(a: Answer) -> list[dict[str, Any]]:
    base = {"object": "chat.completion.chunk"}
    return [
        base | {"choices": [{"index": 0, "delta": {"role": "assistant", "content": a.text}, "finish_reason": None}]},
        base | {"choices": [{"index": 0, "delta": {}, "finish_reason": "stop"}]},
        base | {"choices": [], "usage": _usage(a)},
    ]


def make_brain(name: str, root: Path, claude_exe: str = "claude", claude_model: str = "", mock_reply: str = "") -> Any:
    if name == "mock":
        return MockBrain(mock_reply or MOCK_REPLY)
    if name in QUEUE_BRAINS:
        return QueueBrain(name, root)
    if name == "claude":
        return ClaudeBrain(exe=claude_exe, model=claude_model)
    raise BridgeError(f"unknown brain {name!r}; pick one of {', '.join(BRAINS)}")


def serve(bridge: Bridge, port: int) -> ThreadingHTTPServer:
    httpd = ThreadingHTTPServer(("127.0.0.1", port), make_handler(bridge))
    httpd.daemon_threads = True
    return httpd


def add_parser(sub: Any) -> None:
    p = sub.add_parser(
        "bridge", help="answer the --juno relay on this machine with one brain (mock, juno, claude, dude, instinct)"
    )
    p.add_argument("--brain", choices=BRAINS, required=True)
    p.add_argument("--port", type=int, default=DEFAULT_PORT)
    p.add_argument(
        "--timeout", type=float, default=DEFAULT_TIMEOUT, help="seconds to wait for the brain (relay limit 180)"
    )
    p.add_argument("--claude-exe", default="claude")
    p.add_argument("--claude-model", default="", help="e.g. haiku for speed; default is Claude Code's own")
    p.add_argument("--mock-reply", default="", help="the canned plan for --brain mock")
    p.add_argument("--dir", help="where inboxes and bridge.log live (default: your profile's Freefall folder)")
    p.set_defaults(func=cmd_bridge)


def cmd_bridge(args: argparse.Namespace) -> int:
    root = Path(args.dir) if args.dir else default_root()
    if not 1 <= args.timeout <= 175:
        print("bridge: --timeout must be 1 to 175 s (the relay gives a call 180 s)", file=sys.stderr)
        return 2
    try:
        brain = make_brain(args.brain, root, args.claude_exe, args.claude_model, args.mock_reply)
        bridge = Bridge(brain, read_token(), root, args.timeout)
        httpd = serve(bridge, args.port)
    except (BridgeError, OSError) as e:
        print(f"bridge: {e}", file=sys.stderr)
        return 1
    where = f" inbox {brain.inbox}" if isinstance(brain, QueueBrain) else ""
    print(f"bridge: brain={args.brain} on 127.0.0.1:{args.port}{where}; log {bridge.log_path}", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
    return 0
