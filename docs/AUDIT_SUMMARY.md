# Uploaded ZIP source audit — summary

This report describes the ten source archives supplied in the conversation and the static audit bundle prepared from them.

| Project | Files | Audit comment headers | Main stack / focus | Important qualification |
|---|---:|---:|---|---|
| Opensky | 671 | 347 | Electron/JavaScript desktop assistant | Windows x64 installer documented; local and hosted AI modes |
| Open Skydive (Valen) | 461 | 338 | Electron/MJS, voice/screen agent, MCP | Windows installer documented but unsigned |
| Windows Skydive | 64 | 32 | Rust/Tauri, Windows accessibility and MCP | Native Windows control server, not a full standalone voice/model assistant |
| openSkydive (ThinkFlowLab) | 1,017 | 805 | Tauri/Rust, TypeScript UI, Python bridge | Windows installer documented; separate bridge/UI/build layers |
| localdive | 361 | 237 | Python, local-first voice and desktop tools | Risky-action overrides are documented; test default safety behavior |
| Freefall for Windows | 468 | 414 | Python brain, Rust/Tauri Windows shell | Community derivative of walidboulanouar/freefall |
| ZeroDrag | 145 | 82 | Native Rust multi-crate desktop agent | Windows 11/Linux target; Windows 10 support not claimed |
| OpenDive (elreco) | 592 | 312 | Electron/JavaScript desktop agent | Uploaded LICENSE text retains Opensky copyright attribution |
| Opendive (BOT-HARI-01) | 234 | 189 | TypeScript/Electron plus Kotlin mobile companion | GNOME Wayland validated; Windows/macOS experimental |
| Jiwa | 389 | 337 | Electron/JavaScript voice assistant | MIT file includes Jiwa and Opensky attribution |

## Aggregate

- **4,402** files inventoried.
- **3,093** source/config files received a module-level audit comment.
- **38,427** declaration rows in FUNCTION_AUDIT.csv files.
- **1,080** Python files passed ast.parse after annotation.
- **1,182** JavaScript/MJS/CJS files passed node --check after annotation.
- No app build, dependency install, full test run or runtime desktop control was performed.

Per-project folders contain PROJECT_AUDIT.md, FILE_AUDIT.md, FILE_AUDIT.csv and FUNCTION_AUDIT.csv.