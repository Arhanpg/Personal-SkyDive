"""The instructions the real agent sends its model, read off the wire from a stand-in model server."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_real_agent_language.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: _allow, test_the_model_is_instructed_without_chinese
# Imports/dependencies detected: re, pytest, openskydive_bridge.real_agent
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import re

import pytest

from openskydive_bridge.real_agent import RealAgent

CHINESE = re.compile(r"[一-鿿]")


async def _allow(title: str, code: str) -> bool:
    return True


async def test_the_model_is_instructed_without_chinese(model_server):
    pytest.importorskip("computer_use_agent")
    api_base, requests = model_server
    agent = RealAgent({"OPENSKYDIVE_PROVIDER": "custom", "OPENSKYDIVE_API_BASE": api_base, "OPENSKYDIVE_MODEL": "m"})
    try:
        await agent.run("Where is the Chrome icon?", "c", lambda kind, data: None, _allow)
    finally:
        await agent.close()

    system = "\n".join(m["content"] for m in requests[0]["messages"] if m["role"] == "system")
    assert system
    assert CHINESE.findall(system) == []
