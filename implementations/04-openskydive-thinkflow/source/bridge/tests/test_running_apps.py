# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_running_apps.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: app, test_only_running_apps_are_offered_once_each_in_the_catalogue_order, test_an_entry_without_a_usable_name_is_left_out
# Imports/dependencies detected: openskydive_bridge.running_apps
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from openskydive_bridge.running_apps import running_names


def app(name, running=True):
    return {"id": 1, "display_name": name, "is_running": running, "identifier": f"com.example.{name}"}


def test_only_running_apps_are_offered_once_each_in_the_catalogue_order():
    apps = [app("Safari"), app("Calendar", running=False), app("Mail"), app("Safari")]
    assert running_names(apps) == ["Safari", "Mail"]


def test_an_entry_without_a_usable_name_is_left_out():
    assert running_names([app(""), {"is_running": True}, app("Notes")]) == ["Notes"]
