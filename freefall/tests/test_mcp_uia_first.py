"""Patch 23: MCP tools are UIA first (idea from DeskDive's MCP tools, no code
copied). observe sends the element list as text and the picture only when the
list cannot do the job; no MCP tool can answer a confirmation."""

import asyncio
import json

import pytest
from mcp.shared.memory import create_connected_server_and_client_session

from freefall.mcp import build
from test_elements import FIELD, RESULT, SEARCH, SEND, client, payload
from test_server import send

MENU = dict(n=5, role="AXButton", title="Menu", id="menu", x=4, y=80, w=30, h=12)


def test_observe_sends_text_not_a_picture_when_the_list_is_usable():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SEND, RESULT))
            await asyncio.sleep(0.05)
            out = await s.call("observe")
            assert "jpeg" not in out
            el = out["elements"]
            assert el["usable"] is True and el["table"] == "t1"
            assert any(line.startswith("#2 ") and '"Search"' in line for line in el["lines"])
            assert 0 < el["tokens"] < 100
            # Asked for, the picture comes too; refused, it never does.
            assert "jpeg" in await s.call("observe", image=True)
            assert "jpeg" not in await s.call("observe", image=False)

    asyncio.run(run())


def test_observe_adds_the_picture_when_the_list_is_too_thin():
    async def run():
        async with client() as (ws, s):
            await send(ws, "ax.elements", **payload(MENU))
            await asyncio.sleep(0.05)
            out = await s.call("observe")
            assert out["elements"]["usable"] is False
            assert "jpeg" in out
            assert "jpeg" not in await s.call("observe", image=False)

    asyncio.run(run())


def test_without_a_bound_app_there_is_no_list_and_observe_falls_back():
    async def run():
        async with client(mode="dry-run", target=None) as (ws, s):
            out = await s.call("elements")
            assert out["lines"] == [] and "--private" in out["reason"]

    asyncio.run(run())


def test_mcp_tools_list_elements_and_no_tool_can_confirm():
    async def run():
        async with (
            client() as (ws, s),
            create_connected_server_and_client_session(build(s)) as c,
        ):
            await send(ws, "ax.elements", **payload(FIELD, SEARCH, SEND, RESULT))
            await asyncio.sleep(0.05)
            names = {t.name for t in (await c.list_tools()).tools}
            assert "freefall_elements" in names
            assert not any("confirm" in n or "approve" in n for n in names)
            result = await c.call_tool("freefall_elements", {})
            data = json.loads(result.content[0].text)
            assert data["usable"] is True and len(data["lines"]) == 4
            obs = await c.call_tool("freefall_observe", {})
            assert len(obs.content) == 1, "usable list: text only, no image"
            for op in ("confirm", "confirm.reply", "approve"):
                with pytest.raises(ValueError):
                    await s.call(op, confirm_id="x", approved=True)

    asyncio.run(run())
