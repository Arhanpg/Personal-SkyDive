"""The Hermes package starts the MCP server of the installed localdive, without code of its own."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: integrations/tests/test_hermes_package.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_the_version_is_the_version_of_localdive, test_the_package_starts_the_installed_localdive, test_a_long_task_is_not_cut_off_by_hermes, test_the_catalog_draft_points_to_this_package
# Imports/dependencies detected: __future__, json, pathlib, tomllib, _yamlload
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import json
from pathlib import Path

import tomllib
from _yamlload import load_yaml

ROOT = Path(__file__).resolve().parents[2]
PACKAGE = ROOT / "integrations" / "hermes"
MANIFEST = json.loads((PACKAGE / "plugin.json").read_text(encoding="utf-8"))
SERVERS = json.loads((PACKAGE / "mcp.json").read_text(encoding="utf-8"))["mcpServers"]


def test_the_version_is_the_version_of_localdive():
    project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"]

    assert MANIFEST["version"] == project["version"]


def test_the_package_starts_the_installed_localdive():
    assert SERVERS == {"localdive": {"type": "stdio", "command": "localdive", "args": ["mcp"]}}


def test_a_long_task_is_not_cut_off_by_hermes():
    servers = MANIFEST["extensions"]["com.nousresearch.hermes"]["servers"]

    assert set(servers) == set(SERVERS)  # Hermes refuses a name that mcp.json does not have
    assert servers["localdive"]["timeout"] >= 1800


def test_the_catalog_draft_points_to_this_package():
    catalog = load_yaml((PACKAGE / "plugin-catalog-localdive.yaml").read_text(encoding="utf-8"))

    assert catalog["name"] == MANIFEST["name"]
    assert catalog["repo"] == MANIFEST["homepage"]
    assert catalog["subdir"] == PACKAGE.relative_to(ROOT).as_posix()
