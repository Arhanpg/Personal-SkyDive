/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/shortcuts.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: shortcutLabels, stopAccelerator
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/** Global shortcut labels and accelerators per platform. */
export interface ShortcutLabels {
  focus: string;
  stop: string;
  voice: string;
}

export function shortcutLabels(platform: NodeJS.Platform = process.platform): ShortcutLabels {
  // Windows reserves Ctrl+Shift+Escape for Task Manager, so it can never be registered there.
  return {
    focus: "Ctrl+Shift+Space",
    stop: platform === "win32" ? "Ctrl+Alt+Escape" : "Ctrl+Shift+Escape",
    voice: "Ctrl+Shift+M",
  };
}

export function stopAccelerator(platform: NodeJS.Platform = process.platform): string {
  return shortcutLabels(platform).stop.replace("Ctrl", "CommandOrControl");
}
