REM PERSONAL SKYDIVE — STATIC FILE AUDIT
REM File: clients/windows/packaging/freefall-brain.cmd
REM Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
REM Declarations: no function/class declarations detected by static scanner
REM Imports/dependencies detected: none detected
REM Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
REM Full path/function/import inventory: FILE_AUDIT.md
REM Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
@echo off
rem Start the bundled Freefall brain on ws://127.0.0.1:8765 (loopback only).
rem Then, in another terminal: freefall-windows --text "..." [--private APP]
rem -I: isolated, so user site-packages, PYTHONPATH and PYTHONUSERBASE cannot load code into the brain.
"%~dp0brain\python\python.exe" -I -B -m freefall.cli serve %*
