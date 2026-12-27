/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/keyTrouble.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: openKeyLost
 * Imports/dependencies detected: ../i18n, ./shortcuts
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { fill, textIn, type UiLocale } from "../i18n";
import { keysLabel, type KeyTrouble, type Platform } from "./shortcuts";

/** Says that the key named for opening the bar does not, and which one does. */
export function openKeyLost({ keys, instead }: NonNullable<KeyTrouble["open"]>, platform: Platform, locale: UiLocale): string {
  const { open, openInstead } = textIn(locale).bar.keyTrouble;
  return fill(instead === null ? open : openInstead, { keys: keysLabel(keys, platform), instead: keysLabel(instead ?? "", platform) });
}
