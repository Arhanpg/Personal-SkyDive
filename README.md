# Personal SkyDive — Open-Source Desktop Agent Research

A curated Windows-first collection of Skydive-inspired desktop agents. The goal is to compare robust open-source projects, test them on a personal laptop, and later choose a foundation for a private local assistant.

Official reference: https://openai.com/index/meet-skydive/ . Read `docs/OPENAI_SKYDIVE_FEATURES.md`, `docs/RESEARCH_NOTES.md` and `docs/TEST_PLAN.md`.

## How the collection is stored

Each ranked directory contains `UPSTREAM.md` and `UPSTREAM_COMMIT.txt`, which identify the project and pin an exact upstream Git commit. GitHub's Git Data API does not support reusing foreign repositories' blob objects as if they were native blobs in this repository. The hydration scripts clone the actual upstream files into each directory's `source/` subfolder at the pinned commit, verify the commit SHA, and remove the nested `.git` metadata so the files can be tracked as ordinary snapshots in Personal-SkyDive. **The source snapshots are not yet present on GitHub**; run the script and push the resulting files as described below.

From the repository root on Windows, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\scripts\clone-upstreams.ps1
```

To hydrate only one:

```powershell
.\scripts\clone-upstreams.ps1 -Only 01-opensky
```

Requirements: Git for Windows and PowerShell 5.1+ or PowerShell 7+. The script shallow clones each upstream, checks out the exact recorded commit in detached mode, verifies the SHA, and removes the temporary nested Git metadata. Existing non-empty source directories are skipped unless `-Force` is supplied. After reviewing the downloaded code and licenses, add and push the snapshots:

```powershell
git status --short
git add implementations/
git commit -m "Vendor ranked desktop agent source snapshots"
git push origin main
```

Review the total size before pushing. GitHub rejects individual files larger than 100 MB; use Git LFS or omit large non-source assets only after checking each upstream license and references.

## Ranked top ten

| Rank | Implementation | Stars | Forks | License | Why it is included |
|---:|---|---:|---:|---|---|
| 1 | [Opensky](https://github.com/saadkamal/opensky) | 8,509 | 1,277 | MIT | Best overall Windows-capable full desktop agent by adoption and documented breadth; local mode, voice/text, control and approvals. |
| 2 | [Open Skydive — Valen](https://github.com/Valen-Team/open-skydive) | 739 | 187 | Apache-2.0 | Windows installer, local ASR/OCR, desktop control, approvals and MCP. |
| 3 | [Windows Skydive](https://github.com/DollarAkshay/Windows-Skydive) | 25 | 1 | MIT | Native Windows accessibility/UIA, screenshots and input through MCP; specialist building block. |
| 4 | [openSkydive — ThinkFlowLab](https://github.com/ThinkFlowLab/openSkydive) | 373 | 71 | Apache-2.0 | Windows installer, voice/text, local/cloud models and MCP. |
| 5 | [localdive](https://github.com/EschatiaLabs/localdive) | 670 | 154 | Apache-2.0 | Local-first agent, Windows support and MCP tools. |
| 6 | [Freefall for Windows](https://github.com/voyager67/freefall-windows) | 28 | 2 | MIT | Windows 10/11 focus, VAD, UIA, task queue and takeover/stop claims; derivative. |
| 7 | [ZeroDrag](https://github.com/GeekLuffy/ZeroDrag) | 44 | 9 | MIT | Rust, Windows 11/Linux, local model and MCP claims. |
| 8 | [OpenDive — elreco](https://github.com/elreco/opendive) | 158 | 23 | MIT* | Cross-platform Cua Driver agent; provenance overlap needs review. |
| 9 | [OpenDive — BOT-HARI-01](https://github.com/BOT-HARI-01/opendive) | 143 | 29 | MIT | Electron voice/screen assistant; Windows support claimed. |
| 10 | [Jiwa](https://github.com/AryaBandhu/jiwa) | 497 | 72 | MIT | Windows/Mac voice assistant with Hindi, English and Hinglish. |

Stars and forks are a GitHub metadata snapshot from 2026-12-26 UTC, not a quality guarantee. Ranking weighs Windows fit, capability breadth, maturity, license clarity and stars. See detailed rationale and pinned commits in `docs/RESEARCH_NOTES.md`.

## Official Skydive capability benchmark

The feature checklist covers natural-language and voice/text input, live screen understanding, mouse/keyboard control, cross-app tasks, real-time execution, mid-task steering, interruption, overlays, highlighting, guidance, responsiveness, safety and reliability. The benchmark separates OpenAI's public descriptions from features that still need validation.

## Research status

- Documentation and repository metadata inspected.
- Ten candidates selected and source revisions pinned.
- No upstream project has yet been installed, built or executed on the target laptop.
- Next step: hydrate sources, inspect each source tree, then execute the safe Windows test plan.

## Safety and licensing

Use a standard Windows user and disposable test files. Start with dry-run or approval mode and prove the emergency stop works before enabling control. Never expose credentials in prompts or repository history. Each upstream keeps its own license and copyright notices; the top-level repository license covers only original collection documentation and scripts.

*The elreco/opendive license metadata says MIT, but the license text retrieved includes Opensky copyright attribution. See the provenance warning in `docs/RESEARCH_NOTES.md`.