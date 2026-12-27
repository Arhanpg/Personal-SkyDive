"""Prints the names of the running apps, one JSON list, for the Private mode picker."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/openskydive_bridge/running_apps.py
# Role: Local service, inter-process bridge, network transport, MCP or session protocol.
# Declarations: callables: running_names, main
# Imports/dependencies detected: json, typing, computer_use
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import json
from typing import Iterable, Mapping


def running_names(apps: Iterable[Mapping[str, object]]) -> list[str]:
    """The display names computer.app() accepts, of the running apps, in the catalogue's order."""
    names = (app.get("display_name") for app in apps if app.get("is_running") is True)
    return list(dict.fromkeys(name for name in names if isinstance(name, str) and name != ""))


def main() -> None:
    from computer_use import Computer

    with Computer() as computer:
        print(json.dumps(running_names(computer.list_apps())))


if __name__ == "__main__":
    main()
