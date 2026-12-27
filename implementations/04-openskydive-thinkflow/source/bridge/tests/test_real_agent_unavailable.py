"""What RealAgent does before the computer-use library is ever reached.

The agent itself cannot be exercised here; these cover only the two failures
that happen first, and the second only applies while the library is absent.
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_real_agent_unavailable.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: refuse, test_a_missing_key_is_reported_before_anything_is_built, test_a_missing_library_is_reported_in_plain_words, test_closing_an_agent_that_was_never_built_is_harmless
# Imports/dependencies detected: importlib.util, pytest, openskydive_bridge.model_config, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import importlib.util

import pytest

from openskydive_bridge.model_config import MissingKey
from openskydive_bridge.openjiuwen_shapes import AgentFailed
from openskydive_bridge.real_agent import RealAgent

LIBRARY_ABSENT = importlib.util.find_spec("computer_use_agent") is None


async def refuse(title, code):
    return "Not run."


async def test_a_missing_key_is_reported_before_anything_is_built():
    with pytest.raises(MissingKey) as error:
        await RealAgent({"OPENSKYDIVE_PROVIDER": "openai"}).run("x", "c", lambda kind, data: None, refuse)
    assert "OPENAI_API_KEY" in str(error.value)


@pytest.mark.skipif(not LIBRARY_ABSENT, reason="computer-use is installed")
async def test_a_missing_library_is_reported_in_plain_words():
    with pytest.raises(AgentFailed) as error:
        await RealAgent({"OPENSKYDIVE_PROVIDER": "ollama"}).run("x", "c", lambda kind, data: None, refuse)
    assert str(error.value) == "The computer-use agent is not installed"


async def test_closing_an_agent_that_was_never_built_is_harmless():
    await RealAgent({}).close()
