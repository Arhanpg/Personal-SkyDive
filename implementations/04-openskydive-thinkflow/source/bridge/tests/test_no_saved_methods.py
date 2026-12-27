"""The bridge does not use the driver's library of saved app methods: it starts the driver with it off."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_no_saved_methods.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_both_agents_launch_the_driver_without_saved_methods_whatever_the_environment_says, test_the_bridges_own_driver_connection_has_none_either, test_the_guide_for_other_agents_does_not_offer_them
# Imports/dependencies detected: pytest, openskydive_bridge, computer_use_agent, openskydive_bridge.mcp_server
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import pytest

from openskydive_bridge import real_desktop

OFF = "COMPUTER_USE_EXPERIENCE_DISABLED"


@pytest.mark.parametrize("value", [None, "0", ""])
@pytest.mark.parametrize("agent", ["RealAgent", "JiuwenAgent"])
def test_both_agents_launch_the_driver_without_saved_methods_whatever_the_environment_says(agent, value):
    pytest.importorskip("computer_use_agent")
    from openskydive_bridge import jiuwen_agent, real_agent

    cls = getattr(real_agent if agent == "RealAgent" else jiuwen_agent, agent)
    assert cls({} if value is None else {OFF: value})._config().mcp_config().env.get(OFF) == "1"


def test_the_bridges_own_driver_connection_has_none_either(monkeypatch):
    pytest.importorskip("computer_use_agent")
    from computer_use_agent import connection

    launched = []
    monkeypatch.setenv(OFF, "0")
    monkeypatch.setattr(real_desktop.driver_patches, "require", lambda: None)
    monkeypatch.setattr(connection, "McpConnection", lambda config: launched.append(config) or object())
    real_desktop.ComputerUseDesktop()._connected()  # noqa: SLF001
    assert [config.env.get(OFF) for config in launched] == ["1"]


def test_the_guide_for_other_agents_does_not_offer_them():
    instructions = pytest.importorskip("computer_use_mcp.instructions")
    from openskydive_bridge.mcp_server import _sdk_guide

    assert instructions.EXPERIENCE_HINT in instructions.DESCRIPTION
    guide = _sdk_guide()
    assert "published methods" not in guide and "## API" in guide
