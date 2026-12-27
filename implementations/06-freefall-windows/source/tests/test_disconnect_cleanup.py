# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_disconnect_cleanup.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_closing_a_disconnected_session_releases_resources_without_sending, test_cleanup_finishes_even_when_the_backend_close_fails, run, run
# Imports/dependencies detected: asyncio, types, unittest.mock, pytest, websockets.exceptions, freefall.config, freefall.server.session
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import asyncio
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

import pytest
from websockets.exceptions import ConnectionClosedOK

from freefall.config import Config
from freefall.server.session import Session


def test_closing_a_disconnected_session_releases_resources_without_sending():
    async def run():
        socket = SimpleNamespace(send=AsyncMock(side_effect=ConnectionClosedOK(None, None)))
        session = Session(Config(), socket)
        live = SimpleNamespace(
            close=AsyncMock(), cancel_tools=Mock(return_value=[]), backend=SimpleNamespace(name="fake")
        )
        session.live = live
        session.capture = SimpleNamespace(stop=Mock())
        session.telemetry = SimpleNamespace(close=Mock())

        await session.close()

        live.close.assert_awaited_once()
        session.capture.stop.assert_called_once()
        session.telemetry.close.assert_called_once()
        socket.send.assert_not_awaited()

    asyncio.run(run())


def test_cleanup_finishes_even_when_the_backend_close_fails():
    async def run():
        session = Session(Config())
        session.live = SimpleNamespace(
            close=AsyncMock(side_effect=RuntimeError("close failed")),
            cancel_tools=Mock(),
        )
        session.capture = SimpleNamespace(stop=Mock())
        session.telemetry = SimpleNamespace(close=Mock())

        with pytest.raises(RuntimeError, match="close failed"):
            await session.close()

        session.capture.stop.assert_called_once()
        session.telemetry.close.assert_called_once()

    asyncio.run(run())
