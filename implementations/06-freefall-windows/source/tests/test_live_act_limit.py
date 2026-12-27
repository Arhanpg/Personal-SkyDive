"""A Live act call over the line limit is refused whole: it never runs a prefix
and then reports success. Contributed by jiangjiangshishi123 (public #1118)."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_live_act_limit.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: recording_agent, test_the_limit_is_twelve_and_the_model_is_told, test_oversized_act_is_refused_before_any_line_is_sent, test_oversized_act_refusal_says_how_many_lines_are_allowed, test_a_batch_at_the_limit_runs_every_line, test_redelivered_oversized_call_never_runs_a_prefix, test_waiting_for_a_reply_does_not_extend_the_checked_batch, live_turn, run, acknowledge
# Imports/dependencies detected: asyncio, contextlib, types, unittest.mock, pytest, freefall.capture.ring, freefall.clock, freefall.live.agent, freefall.live.base, freefall.live.fake
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import asyncio
from contextlib import contextmanager
from types import SimpleNamespace
from unittest.mock import AsyncMock

import pytest

from freefall.capture.ring import FrameRing
from freefall.clock import SessionClock
from freefall.live.agent import ACT_LINE_LIMIT, TOOLS, LiveAgent
from freefall.live.base import LiveEvent
from freefall.live.fake import FakeLiveBackend


def recording_agent():
    """An agent whose session records every line sent and every turn taken."""
    act = AsyncMock(return_value=["press tab (ok)"])
    turns: list[str] = []

    @contextmanager
    def live_turn():
        turns.append("taken")
        yield True

    session = SimpleNamespace(ring=FrameRing(), clock=SessionClock(), live_act=act, live_turn=live_turn)
    agent = LiveAgent(session, FakeLiveBackend(), None, None)
    resolve = AsyncMock(side_effect=lambda line: (line, None))
    agent._resolve_line = resolve
    return agent, act, turns, resolve


def test_the_limit_is_twelve_and_the_model_is_told():
    assert ACT_LINE_LIMIT == 12
    act = next(t for t in TOOLS if t.name == "act")
    assert f"at most {ACT_LINE_LIMIT}" in act.parameters["properties"]["lines"]["description"]


@pytest.mark.parametrize("multiline", [False, True])
@pytest.mark.parametrize("count", [13, 20])
def test_oversized_act_is_refused_before_any_line_is_sent(count, multiline):
    # Condition 1: no turn taken, no target looked up, nothing reaches the screen.
    agent, act, turns, resolve = recording_agent()
    lines = ["press tab"] * count
    result = asyncio.run(agent.tool_act("\n\n".join(lines) if multiline else lines))
    assert result["ok"] is False and result["done"] == []
    assert turns == []
    resolve.assert_not_awaited()
    act.assert_not_awaited()


@pytest.mark.parametrize("count", [13, 20])
def test_oversized_act_refusal_says_how_many_lines_are_allowed(count):
    # Condition 2: the refusal names the limit, not the size of the request.
    agent, _act, _turns, _resolve = recording_agent()
    result = asyncio.run(agent.tool_act(["press tab"] * count))
    assert result["error"] == f"act accepts at most {ACT_LINE_LIMIT} lines. No lines ran."
    assert str(count) not in result["error"]


@pytest.mark.parametrize("multiline", [False, True])
def test_a_batch_at_the_limit_runs_every_line(multiline):
    agent, act, turns, _resolve = recording_agent()
    lines = ["press tab"] * ACT_LINE_LIMIT
    result = asyncio.run(agent.tool_act("\n\n".join(lines) if multiline else lines))
    assert result == {"ok": True, "done": ["press tab (ok)"] * ACT_LINE_LIMIT}
    assert act.await_count == ACT_LINE_LIMIT
    assert turns == ["taken"]


def test_redelivered_oversized_call_never_runs_a_prefix():
    async def run():
        agent, act, turns, _resolve = recording_agent()
        event = LiveEvent("tool_call", name="act", call_id="a", args={"lines": ["press tab"] * 13})
        await agent._on_event(event)
        await asyncio.gather(*list(agent.tasks))
        await agent._on_event(event)
        await asyncio.gather(*list(agent.tasks))
        first, retry = agent.backend.results
        assert first == retry and not first[1]["ok"] and first[1]["done"] == []
        act.assert_not_awaited()
        assert turns == []
        corrected = await agent.tool_act(["press tab"])
        assert corrected["ok"]
        act.assert_awaited_once_with(["press tab"])

    asyncio.run(run())


def test_waiting_for_a_reply_does_not_extend_the_checked_batch():
    agent, act, _turns, _resolve = recording_agent()
    lines = ["press tab"] * ACT_LINE_LIMIT

    async def acknowledge(_):
        lines.append("press right")
        return ["press tab (ok)"]

    act.side_effect = acknowledge
    reply = asyncio.run(agent.tool_act(lines))
    assert reply["ok"] and len(reply["done"]) == act.await_count == ACT_LINE_LIMIT
