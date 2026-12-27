"""A model that needs an API key says so up front, as the `missing_key` error."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_missing_key.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_missing_key_is_raised_before_any_work, test_a_keyless_provider_is_not_blocked, run, run
# Imports/dependencies detected: asyncio, pytest, test_firstrun, freefall.config, freefall.server.dispatch
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import asyncio

import pytest
from test_firstrun import _session

from freefall.config import Config
from freefall.server.dispatch import MissingKey


def test_missing_key_is_raised_before_any_work(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)

    async def run():
        async with _session(Config(provider="openai:gpt-4o", decider="local"), "dry-run") as (_, s):
            with pytest.raises(MissingKey) as e:
                await s.call("run_task", text="write a long poem about my cat")
            assert "OPENAI_API_KEY" in str(e.value)
            assert s.job is None

    asyncio.run(run())


def test_a_keyless_provider_is_not_blocked(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)

    async def run():
        async with _session(Config(provider="fake:demo", decider="local"), "dry-run") as (_, s):
            s.require_key("fake:demo")  # no key needed: must not raise

    asyncio.run(run())
