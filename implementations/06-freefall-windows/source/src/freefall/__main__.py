# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/__main__.py
# Role: Application entry point, startup wiring or command-line bootstrap.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: freefall.cli
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from freefall.cli import main

raise SystemExit(main())
