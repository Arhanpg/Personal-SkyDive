# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_config_key_map_types.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_invalid_provider_maps_fail_at_config_load
# Imports/dependencies detected: pytest, freefall.config
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import pytest

from freefall.config import ConfigError, load_config


@pytest.mark.parametrize(
    "setting", ['keys = "dummy"', "[keys]\nopenai = false", 'base_urls = ["dummy"]', "[base_urls]\nopenai = 42"]
)
def test_invalid_provider_maps_fail_at_config_load(tmp_path, setting):
    path = tmp_path / "freefall.toml"
    path.write_text(setting + "\n", encoding="utf-8")
    with pytest.raises(ConfigError, match="keys|base_urls"):
        load_config(path)
