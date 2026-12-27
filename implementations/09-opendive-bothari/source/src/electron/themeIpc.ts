/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/electron/themeIpc.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: trayIcon, registerThemeIpc
 * Imports/dependencies detected: electron, ../core/theme
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { BrowserWindow, ipcMain, nativeImage, type IpcMainInvokeEvent } from "electron";
import { accentColor, parseThemePatch, themePayload, tintIcon, type Theme } from "../core/theme";

/** The app icon at tray size, in the theme accent. */
export function trayIcon(iconPath: string, theme: Theme) {
  const size = { width: 18, height: 18 };
  const icon = nativeImage.createFromPath(iconPath).resize(size);
  return icon.isEmpty() ? icon : nativeImage.createFromBitmap(tintIcon(icon.toBitmap(), accentColor(theme.accent)), size);
}

export interface ThemeIpcDeps {
  get(): Theme;
  /** Persist an already validated patch and return the resulting theme. */
  save(patch: Partial<Theme>): Theme;
  canSave(evt: IpcMainInvokeEvent): boolean;
}

/** Serve the theme to every window and accept changes from trusted ones. */
export function registerThemeIpc(deps: ThemeIpcDeps): void {
  ipcMain.handle("opendive:theme", () => themePayload(deps.get()));
  ipcMain.handle("opendive:theme-save", (evt, raw: unknown) => {
    if (!deps.canSave(evt)) return { ok: false, error: "Not allowed." };
    const parsed = parseThemePatch(raw);
    if (!parsed.ok) return parsed;
    const theme = themePayload(deps.save(parsed.patch));
    for (const win of BrowserWindow.getAllWindows()) win.webContents.send("opendive:theme-changed", theme);
    return { ok: true, theme };
  });
}
