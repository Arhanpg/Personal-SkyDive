"""#94: a run that ends by asking the user is not reported as a failure."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_task_asked.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_asked_is_noted_not_an_error, run, asks
# Imports/dependencies detected: asyncio, types, unittest.mock, freefall.brain, freefall.config, freefall.server.session
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import asyncio
from types import SimpleNamespace
from unittest.mock import AsyncMock

from freefall.brain import RunResult
from freefall.config import Config
from freefall.server.session import Session


def test_asked_is_noted_not_an_error():
    async def run():
        session = Session(Config())
        session.emit = AsyncMock()
        task = session.tasks.add("continue", activate=True)
        session.current = task.id

        async def asks(_):
            return RunResult("asked", summary="What would you like me to continue?", turns=1)

        try:
            await session.plan(SimpleNamespace(run=asks, cfg=SimpleNamespace(guide=False), said=[]), task)
            assert not [c for c in session.emit.await_args_list if c.args == ("error",)]
            assert session.tasks.notes(task.id) == ["What would you like me to continue?"]
            assert session.describe(session.tasks.get(task.id))["state"] != "stopped"
        finally:
            await session.close()

    asyncio.run(run())
