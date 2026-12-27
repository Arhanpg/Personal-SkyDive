/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/ui/modes.ts
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: ../core/protocol, ../core/shortcuts, ../i18n
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import type { OverlayMode } from "../core/protocol";
import type { KeyLabels } from "../core/shortcuts";
import type { UiText } from "../i18n";

/** What a mode is called and does; its main button says `run`, and `more` is said on its own button alone. */
export type ModeText = { label: string; hint: string; run: string; more?: string };

export const modeText = (mode: OverlayMode, text: UiText): ModeText => text.bar.modes[mode];

/** In this order; their keys, Cmd/Ctrl+1 to 4, follow it. */
export const MODES: readonly { mode: OverlayMode; key: keyof KeyLabels }[] = [
  { mode: "act", key: "modeAct" },
  { mode: "background", key: "modeBackground" },
  { mode: "dry", key: "modeDry" },
  { mode: "guide", key: "modeGuide" },
];
