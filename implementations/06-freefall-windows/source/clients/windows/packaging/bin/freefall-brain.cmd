REM PERSONAL SKYDIVE — STATIC FILE AUDIT
REM File: clients/windows/packaging/bin/freefall-brain.cmd
REM Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
REM Declarations: no function/class declarations detected by static scanner
REM Imports/dependencies detected: none detected
REM Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
REM Full path/function/import inventory: FILE_AUDIT.md
REM Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
@echo off
rem freefall-brain.cmd on PATH (public #1105): the installer puts only bin\ on
rem PATH, and the brain launcher sits one folder up, next to brain\. This runs
rem it, so "freefall-brain.cmd" works by name in any new terminal. Arguments
rem go through, e.g. --port 8799.
"%~dp0..\freefall-brain.cmd" %*
