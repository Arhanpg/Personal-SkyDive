# Research Notes — 2026-12-26

## Search scope

Searched GitHub repository metadata for Skydive/open-skydive alternatives and desktop computer-use agents, then inspected candidate README files, repository metadata and selected license files. Star counts below were captured from GitHub API metadata on 2026-12-26 UTC.

## Candidate metadata snapshot

| Candidate | Stars | Forks | Primary language | SPDX / detected license | README/platform evidence |
|---|---:|---:|---|---|---|
| saadkamal/opensky | 8,509 | 1,277 | JavaScript | MIT | Explicit Windows x64 installer; full desktop agent |
| Anil-matcha/open-skydive | 4,890 | 775 | Python | MIT | Mac-first README; license attributes Freefall and Open Skydive contributors; provenance overlap |
| Valen-Team/open-skydive | 739 | 187 | JavaScript | Apache-2.0 | Explicit Windows x64 installer, screenshot/voice/local commands/MCP |
| browser-use/desktop | 719 | 62 | TypeScript | MIT | Explicit Windows x64 installer; browser-focused agent |
| EschatiaLabs/localdive | 670 | 154 | Python | Apache-2.0 | Explicit Windows support, local models and MCP |
| AryaBandhu/jiwa | 497 | 72 | JavaScript | MIT | Explicit Windows and Mac; voice commands and app/window automation |
| ThinkFlowLab/openSkydive | 373 | 71 | Python | Apache-2.0 | Explicit Windows x64 installer; local/cloud models and MCP |
| loperdev/wingsuit | 578 | 59 | Swift | MIT | Mac-focused; not selected for Windows-first top ten |
| elreco/opendive | 158 | 23 | JavaScript | MIT in repo metadata; LICENSE file inspected | README claims Windows/macOS/Linux; appears associated with Opensky lineage; inspect carefully |
| BOT-HARI-01/opendive | 143 | 29 | TypeScript | MIT | README claims cross-platform; Windows build to validate |
| shreyvaughn/osmodive | 110 | 41 | Swift | MIT | macOS-focused, early Windows mention |
| UllrAI/OpenSkydive | 67 | 10 | Swift | Apache-2.0 | macOS-only |
| GeekLuffy/ZeroDrag | 44 | 9 | Rust | MIT | README claims Windows 11/Linux |
| wr-web/openskydive | 45 | 16 | Python | Apache-2.0 | Broad algorithm research claims; Windows feasibility not sufficiently established |
| Nanodiveapp/nanodive | 34 | 15 | Rust | MIT | README describes Windows/macOS/Linux; Windows packaging/build to verify |
| voyager67/freefall-windows | 28 | 2 | Python | MIT | Windows 10/11; native Rust/Tauri UI, Python agent core; derived from walidboulanouar/freefall |
| DollarAkshay/Windows-Skydive | 25 | 1 | Rust | MIT | Windows HCU desktop server, MCP over HTTP, UIA/screenshots/input; low star count but high native relevance |
| kruz-dev/Skydive-AHK | 2 | 0 | AutoHotkey | No SPDX license recognized | Prototype; excluded from vendoring due unclear license |

## Curation notes

- Opensky ranks first due to exceptional adoption, explicit Windows installer, documented local/offline mode and breadth of features.
- Valen Open Skydive ranks second due to explicit Windows packaging, approvals, local speech/vision options, region sharing and MCP interface.
- Windows Skydive ranks third despite lower stars because it is purpose-built for Windows and targets UI Automation/accessibility plus MCP; it is not a complete turnkey assistant by itself.
- ThinkFlowLab ranks fourth due to multi-OS Windows installer, MCP support and local/cloud model flexibility.
- localdive ranks fifth due to its local-first design and Windows claim.
- Freefall Windows ranks sixth as a more specialized Windows implementation with task queuing and explicit takeover/stop controls in its documentation. It is marked as derivative.
- ZeroDrag ranks seventh because Windows 11 support and local model capabilities are explicitly claimed, pending build validation.
- Two opendive repositories are listed separately because they are distinct GitHub projects, but their README/lineage relationships should be checked before treating them as independent implementations.
- Jiwa makes the top ten due to Windows support and multilingual voice control, though its feature breadth appears narrower than the leading agents.
- Open Skydive by Anil-matcha has high adoption, but is macOS-first and documents upstream Freefall provenance; excluded from Windows-first top ten.
- Browser Use Desktop is genuinely Windows downloadable but focuses on browser agents, not arbitrary desktop apps; tracked as an additional candidate rather than a full Skydive replacement.

## Source links

- https://openai.com/index/meet-skydive/
- https://github.com/saadkamal/opensky
- https://github.com/Valen-Team/open-skydive
- https://github.com/DollarAkshay/Windows-Skydive
- https://github.com/ThinkFlowLab/openSkydive
- https://github.com/EschatiaLabs/localdive
- https://github.com/voyager67/freefall-windows
- https://github.com/GeekLuffy/ZeroDrag
- https://github.com/elreco/opendive
- https://github.com/BOT-HARI-01/opendive
- https://github.com/AryaBandhu/jiwa
