import asyncio

from freefall.live.fake import FIXTURE_SCRIPT, WINDOWS_SCRIPT, create


def _speech(ms: int, amp: int = 8000) -> bytes:
    n = 24 * ms
    return b"".join(int(amp if i % 2 else -amp).to_bytes(2, "little", signed=True) for i in range(n))


def test_windows_script_opens_calculator_after_one_utterance():
    async def run():
        b = create("windows", None, silence_ms=300)
        assert b.script == WINDOWS_SCRIPT and b.name == "fake:windows"
        await b.connect("", [])
        await b.send_audio(_speech(200), 24000)
        await b.send_audio(bytes(24 * 2 * 400), 24000)
        await asyncio.sleep(0)
        kinds = []
        while not b.q.empty():
            ev = b.q.get_nowait()
            kinds.append((ev.kind, ev.name, ev.args))
        await asyncio.sleep(0.01)
        while not b.q.empty():
            ev = b.q.get_nowait()
            kinds.append((ev.kind, ev.name, ev.args))
        calls = [(n, a) for k, n, a in kinds if k == "tool_call"]
        assert calls == [("act", {"lines": ['open "Calculator"']}), ("say", {"text": "Opening Calculator."})]

    asyncio.run(run())


def test_other_fake_models_keep_the_fixture_script():
    assert create("fixture", None).script == FIXTURE_SCRIPT
    assert create("anything", None).script == FIXTURE_SCRIPT
