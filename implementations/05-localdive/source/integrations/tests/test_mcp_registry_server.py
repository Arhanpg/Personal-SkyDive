"""The registry entry must match the vendored schema and describe `localdive mcp` over stdio."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: integrations/tests/test_mcp_registry_server.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_server_json_matches_the_vendored_schema, test_registry_name_matches_the_repository_owner, test_package_runs_the_mcp_server_over_stdio
# Imports/dependencies detected: __future__, json, pathlib, jsonschema
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import json
from pathlib import Path

import jsonschema

ROOT = Path(__file__).resolve().parents[2]
REGISTRY = ROOT / "integrations" / "mcp-registry"
SERVER = json.loads((ROOT / "server.json").read_text(encoding="utf-8"))
SCHEMA = json.loads((REGISTRY / "server.schema.json").read_text(encoding="utf-8"))


def test_server_json_matches_the_vendored_schema():
    jsonschema.Draft7Validator(SCHEMA).validate(SERVER)


def test_registry_name_matches_the_repository_owner():
    assert SERVER["name"] == "io.github.EschatiaLabs/localdive"
    assert SERVER["repository"] == {
        "url": "https://github.com/EschatiaLabs/localdive",
        "source": "github",
    }


def test_package_runs_the_mcp_server_over_stdio():
    assert len(SERVER["packages"]) == 1
    package = SERVER["packages"][0]
    assert package["registryType"] == "npm"
    assert package["identifier"] == "localdive"
    assert package["version"] == SERVER["version"]
    assert package["runtimeHint"] == "npx"
    assert package["packageArguments"] == [{"type": "positional", "value": "mcp"}]
    assert package["transport"] == {"type": "stdio"}
