# Desktop application

**Planned implementation:** Phase 3 (Tauri 2 + Rust + React).

The desktop is the local execution authority. It will own screen capture, OS permissions, deterministic authorization, approvals, native input, Stop/Pause/takeover and verification. The UI must not expose arbitrary shell or unrestricted filesystem IPC.

Phase 1 establishes this workspace boundary only. No desktop runtime or native action adapter exists yet.
