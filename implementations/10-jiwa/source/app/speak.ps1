# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: app/speak.ps1
# Role: Audio processing, echo/noise handling or speech output.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
$ErrorActionPreference = 'Stop'
[Console]::InputEncoding = [Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Speech
$s = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try { $s.Speak([Console]::In.ReadToEnd()) } finally { $s.Dispose() }
