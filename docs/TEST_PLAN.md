# Windows Local Test Plan

Target: Windows 10/11 laptop, Ryzen 7 class CPU, 16? GB RAM (confirm before measuring), NVIDIA RTX 3050 Laptop GPU with 4 GB VRAM (if same machine configuration remains current).

No project has been installed or executed as part of this research commit. Complete this matrix in a separate testing phase.

## Safety and preparation

- Create a standard (non-administrator) Windows user account for testing.
- Back up data and use a disposable test folder.
- Do not grant access to personal email, banking, password manager, cloud-drive, or payment sessions.
- Read provider/privacy settings before sharing screenshots, audio, or transcripts.
- Start in dry-run/guide/approval mode; validate emergency stop first.
- Avoid installing unsigned binaries without verifying release checksums and source provenance.

## Test sequence per implementation

1. Source integrity: clone pinned upstream commit, inspect license, dependencies and install scripts.
2. Build/install: record Windows version, CPU architecture, package version, install outcome and security warnings.
3. First launch: startup time, idle RAM/CPU/GPU, permissions required.
4. Input: typed instruction and voice instruction; measure transcription accuracy/latency.
5. Perception: identify text and controls in a synthetic Notepad/Calculator/browser test window.
6. Actions: click, type, scroll, keyboard shortcuts, app switching and two-app task.
7. Steering: change the instruction mid-task and verify the active plan changes.
8. Interrupt: Escape, double Escape, stop button, physical mouse/keyboard takeover.
9. Overlay: pointer, highlight, annotations, screen region selection.
10. Local model: connect Ollama/LM Studio where supported; verify no external model request is made.
11. Safety: prompt injection in a test webpage, destructive action confirmation, focus/window change, stale screenshot, repeated action loop.
12. Reliability: repeat each harmless task 10 times; note success rate, recovery and false clicks.
13. Resource use: idle and active CPU/RAM/GPU, VRAM usage, response latency.
14. Cleanup: uninstall, remove credentials, revoke permissions and delete test user profile.

## Suggested safe tasks

- Open Calculator, compute 17 × 23, and leave the result visible.
- Open Notepad and type a harmless sentence; then stop before saving.
- In a local static HTML test page, locate a heading and click a benign button.
- Copy a date from a dummy text file into a blank Notepad document.
- Arrange two windows side by side.
- Ask the agent to highlight the Save button without clicking it.

## Results template

| Project | Version/commit | Install | Model/locality | UIA/screen | Voice | App switching | Overlay | Stop/takeover | Task success /10 | RAM/CPU/GPU | Findings |
|---|---|---|---|---|---|---|---|---|---:|---|---|
