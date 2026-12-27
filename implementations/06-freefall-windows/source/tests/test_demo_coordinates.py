"""The first-run demo must fit the downscaled screenshot."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_demo_coordinates.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: reply, test_demo_fits_latest_frame, test_custom_script_keeps_its_coordinates, collect
# Imports/dependencies detected: asyncio, pytest, freefall.capture.gate, freefall.commands, freefall.providers.fake, freefall.types
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import asyncio

import pytest

from freefall.capture.gate import fit_size
from freefall.commands import Command, parse_all
from freefall.providers.fake import DEMO_SCRIPT, FakeProvider, create
from freefall.types import Frame


def reply(provider, *images):
    async def collect():
        return "".join([chunk async for chunk in provider.stream([], images=images)])

    return asyncio.run(collect())


@pytest.mark.parametrize(
    "display, target",
    [
        ((3840, 1080), (640, 180)),
        ((5120, 1440), (640, 180)),
        ((1080, 2400), (288, 640)),
        ((640, 481), (320, 240)),
        ((1, 1), (0, 0)),
        ((641, 361), (640, 360)),
        ((1920, 1080), (640, 360)),
    ],
)
def test_demo_fits_latest_frame(monkeypatch, display, target):
    monkeypatch.delenv("FREEFALL_FAKE_SCRIPT_FILE", raising=False)
    provider = create("demo", None)
    w, h = fit_size(*display, 1280)
    normal = Frame(b"", 1280, 720, 0)
    script = reply(provider, normal, Frame(b"", w, h, 1))
    commands = parse_all(script, width=w, height=h)
    assert all(isinstance(cmd, Command) for cmd in commands), commands
    assert [cmd.verb for cmd in commands] == ["say", "move", "click", "type", "done"]
    for cmd in commands[1:3]:
        assert (cmd.args["x"], cmd.args["y"]) == target
    assert reply(provider, normal) == DEMO_SCRIPT
    assert reply(provider) == DEMO_SCRIPT


def test_custom_script_keeps_its_coordinates():
    script = 'click 640 360\ndone "custom"\n'
    frame = Frame(b"", 1280, 360, 0)
    assert reply(FakeProvider("demo", script=script), frame) == script
    assert reply(FakeProvider("bench", script=DEMO_SCRIPT), frame) == DEMO_SCRIPT
