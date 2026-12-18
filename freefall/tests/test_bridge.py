"""The brain bridge: mock, queue (Juno/Dude/Instinct) and Claude Code, over loopback."""

from __future__ import annotations

import json
import subprocess
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path

import pytest

from freefall import bridge as br

TOKEN = "t" * 24


def start(brain, root: Path, timeout: float = 5.0):
    b = br.Bridge(brain, TOKEN, root, timeout)
    httpd = br.serve(b, 0)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return b, httpd, httpd.server_address[1]


def post(port: int, body: dict, token: str = TOKEN, origin: str | None = None):
    data = json.dumps(body).encode()
    req = urllib.request.Request(f"http://127.0.0.1:{port}/v1/chat/completions", data=data, method="POST")
    req.add_header("Content-Type", "application/json")
    req.add_header("Authorization", f"Bearer {token}")
    if origin:
        req.add_header("Origin", origin)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()


def sse_text(raw: str) -> tuple[str, dict, list]:
    text, usage, errors = "", {}, []
    for line in raw.splitlines():
        if not line.startswith("data: ") or line == "data: [DONE]":
            continue
        ev = json.loads(line[6:])
        if "error" in ev:
            errors.append(ev["error"]["message"])
        for c in ev.get("choices", []):
            text += c.get("delta", {}).get("content", "") or ""
        usage = ev.get("usage") or usage
    return text, usage, errors


PLAN_REQUEST = {
    "model": "juno",
    "stream": True,
    "stream_options": {"include_usage": True},
    "messages": [
        {"role": "system", "content": "Reply with command lines."},
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "Task: open notepad\n#1 button Start"},
                {"type": "image_url", "image_url": {"url": "data:image/jpeg;base64,AAAA"}},
            ],
        },
    ],
}


def test_mock_answers_at_once_with_usage_and_logs_no_text(tmp_path):
    b, httpd, port = start(br.MockBrain(), tmp_path)
    try:
        t0 = time.monotonic()
        status, raw = post(port, PLAN_REQUEST)
        ms = (time.monotonic() - t0) * 1000
    finally:
        httpd.shutdown()
    text, usage, errors = sse_text(raw)
    assert status == 200 and not errors
    assert text == br.MOCK_REPLY
    assert usage["prompt_tokens"] > 0 and usage["completion_tokens"] > 0
    assert ms < 1000
    log = (tmp_path / "bridge.log").read_text()
    assert "brain=mock status=200" in log and "images_left_out=1" in log
    assert "notepad" not in log  # never the request or answer text


def test_bad_token_wrong_path_and_browser_are_refused(tmp_path):
    _, httpd, port = start(br.MockBrain(), tmp_path)
    try:
        assert post(port, PLAN_REQUEST, token="x" * 24)[0] == 401
        assert post(port, PLAN_REQUEST, origin="https://evil.example")[0] == 403
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/health", timeout=5) as r:
            assert r.status == 200 and json.loads(r.read())["brain"] == "mock"
    finally:
        httpd.shutdown()
    assert not (tmp_path / "bridge.log").exists()  # refused calls reach no brain


def test_bridge_listens_on_loopback_only(tmp_path):
    _, httpd, _ = start(br.MockBrain(), tmp_path)
    try:
        assert httpd.server_address[0] == "127.0.0.1"
    finally:
        httpd.shutdown()


def test_a_short_token_is_refused(tmp_path):
    with pytest.raises(br.BridgeError):
        br.Bridge(br.MockBrain(), "short", tmp_path)


def fake_agent(brain: br.QueueBrain, reply: str, delay: float = 0.2, fenced: bool = False):
    """What Juno does with its shell: read the request file, write the answer file."""

    def run():
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            for f in brain.inbox.glob("*.json"):
                doc = json.loads(f.read_text(encoding="utf-8"))
                assert "open notepad" in doc["messages"][0]["text"]
                assert doc["images_left_out"] == 1
                time.sleep(delay)
                out = Path(doc["answer_file"])
                part = Path(str(out) + ".part")
                part.write_text(f"```\n{reply}\n```" if fenced else reply, encoding="utf-8")
                part.rename(out)
                return
            time.sleep(0.05)

    t = threading.Thread(target=run, daemon=True)
    t.start()
    return t


def test_queue_brain_round_trip_through_inbox_and_outbox(tmp_path):
    q = br.QueueBrain("juno", tmp_path)
    _, httpd, port = start(q, tmp_path)
    try:
        fake_agent(q, 'press #1\ndone "opened"', fenced=True)
        status, raw = post(port, PLAN_REQUEST)
    finally:
        httpd.shutdown()
    text, usage, errors = sse_text(raw)
    assert status == 200 and not errors
    assert text == 'press #1\ndone "opened"'  # fences stripped
    assert usage["completion_tokens"] > 0
    assert not list(q.inbox.iterdir()) and not list(q.outbox.iterdir())  # nothing left behind
    assert "brain=juno status=200" in (tmp_path / "bridge.log").read_text()


def test_queue_timeout_is_an_error_event_and_the_request_is_deleted(tmp_path, monkeypatch):
    monkeypatch.setattr(br, "KEEPALIVE_S", 0.3)
    q = br.QueueBrain("dude", tmp_path)
    _, httpd, port = start(q, tmp_path, timeout=1.0)
    try:
        status, raw = post(port, PLAN_REQUEST)
    finally:
        httpd.shutdown()
    text, _, errors = sse_text(raw)
    assert status == 200 and text == ""
    assert errors and "did not answer within 1 s" in errors[0]
    assert ": waiting for the brain" in raw  # keepalive while waiting
    assert not list(q.inbox.iterdir())
    assert "brain=dude status=504" in (tmp_path / "bridge.log").read_text()


def test_queue_timeout_without_streaming_is_504(tmp_path):
    q = br.QueueBrain("instinct", tmp_path)
    _, httpd, port = start(q, tmp_path, timeout=0.5)
    try:
        status, raw = post(port, PLAN_REQUEST | {"stream": False})
    finally:
        httpd.shutdown()
    assert status == 504 and "did not answer" in raw


def claude_runner(stdout: dict | str, code: int = 0, seen: dict | None = None):
    def run(cmd, stdin, timeout, env, cwd):
        if seen is not None:
            seen.update(cmd=cmd, stdin=stdin, env=env, cwd=cwd)
        out = stdout if isinstance(stdout, str) else json.dumps(stdout)
        return subprocess.CompletedProcess(cmd, code, out, "")

    return run


def test_claude_uses_the_login_not_an_api_key_and_no_tools(tmp_path, monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-should-not-be-used")
    seen: dict = {}
    result = {
        "type": "result",
        "is_error": False,
        "result": 'press #1\ndone "opened"',
        "usage": {"input_tokens": 900, "cache_read_input_tokens": 100, "output_tokens": 12},
    }
    exe = tmp_path / "claude"
    exe.write_text("")
    brain = br.ClaudeBrain(exe=str(exe), run=claude_runner(result, seen=seen))
    _, httpd, port = start(brain, tmp_path)
    try:
        status, raw = post(port, PLAN_REQUEST)
    finally:
        httpd.shutdown()
    text, usage, errors = sse_text(raw)
    assert status == 200 and not errors
    assert text == 'press #1\ndone "opened"'
    assert usage == {"prompt_tokens": 1000, "completion_tokens": 12, "total_tokens": 1012}
    assert "ANTHROPIC_API_KEY" not in seen["env"]
    cmd = seen["cmd"]
    assert cmd[cmd.index("--tools") + 1] == "" and "-p" in cmd and "--no-session-persistence" in cmd
    assert "Reply with command lines." in seen["stdin"] and "open notepad" in seen["stdin"]
    assert "est=no" in (tmp_path / "bridge.log").read_text()


def test_claude_not_signed_in_is_a_clear_error(tmp_path):
    exe = tmp_path / "claude"
    exe.write_text("")
    bad = {"type": "result", "is_error": True, "result": "Invalid API key · Please run /login"}
    brain = br.ClaudeBrain(exe=str(exe), run=claude_runner(bad, code=1))
    with pytest.raises(br.BridgeError, match="sign in"):
        brain.answer(br.parse_request(PLAN_REQUEST), 5)


def test_claude_missing_is_a_clear_error():
    brain = br.ClaudeBrain(exe="definitely-not-claude-xyz")
    with pytest.raises(br.BridgeError, match="not installed"):
        brain.answer(br.parse_request(PLAN_REQUEST), 5)


def test_one_switch_picks_the_brain(tmp_path):
    assert br.make_brain("mock", tmp_path).name == "mock"
    for name in ("juno", "dude", "instinct"):
        b = br.make_brain(name, tmp_path)
        assert isinstance(b, br.QueueBrain) and b.inbox == tmp_path / name / "inbox"
    assert isinstance(br.make_brain("claude", tmp_path), br.ClaudeBrain)
    with pytest.raises(br.BridgeError):
        br.make_brain("gemini", tmp_path)


def test_cli_registers_bridge():
    from freefall.cli import build_parser

    args = build_parser().parse_args(["bridge", "--brain", "mock"])
    assert args.brain == "mock" and args.port == br.DEFAULT_PORT
