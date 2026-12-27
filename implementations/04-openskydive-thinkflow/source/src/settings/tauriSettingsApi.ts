/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/settings/tauriSettingsApi.ts
 * Role: Configuration, settings, provider preferences or environment loading.
 * Declarations: callables: notesCall, tauriSettingsApi
 * Imports/dependencies detected: @tauri-apps/api/core, ../core/said, ../core/shortcuts, ../transport/tauriShell, ../transport/tauriVoiceSetup, ./api, ../ui/voiceChecklist
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { invoke } from "@tauri-apps/api/core";
import { readable } from "../core/said";
import type { KeyTrouble, Platform } from "../core/shortcuts";
import { listenJson } from "../transport/tauriShell";
import { settingsVoiceKeeper, tauriVoiceSetup } from "../transport/tauriVoiceSetup";
import type { AppNotes, BrainId, BrainStatus, HistoryItem, Install, KeyStatus, LocalModelStatus, Settings, SettingsApi, UpdateStatus } from "./api";
import type { VoiceSource } from "../ui/voiceChecklist";

function notesCall(command: string, args: Record<string, unknown>): Promise<AppNotes> {
  return readable(invoke<AppNotes>(command, args));
}

export const openRepository = (): Promise<void> => readable(invoke<void>("open_repository"));
export const openKeyPage = (provider: string): Promise<void> => readable(invoke<void>("open_key_page", { provider }));

export function tauriSettingsApi(platform: Platform): SettingsApi {
  return {
    load: () => invoke<Settings>("get_settings"),
    save: (settings) => readable(invoke<void>("save_settings", { settings })),
    bindings: () => invoke<Record<string, string>>("get_bindings"),
    keyTrouble: () => invoke<KeyTrouble>("key_trouble"),
    platform: () => platform,
    history: () => invoke<HistoryItem[]>("list_history"),
    clearHistory: () => readable(invoke<void>("clear_history")),
    keyStatus: (provider, server) => invoke<KeyStatus>("key_status", { provider, server }),
    brainStatus: () => invoke<Record<BrainId, BrainStatus>>("brain_status"),
    voiceSetup: tauriVoiceSetup,
    voiceKeeper: settingsVoiceKeeper,
    voiceInUse: () => invoke<VoiceSource>("voice_in_use"),
    storeKey: (variable, key, server) => readable(invoke<void>("store_key", { variable, key, server })),
    updateStatus: () => invoke<UpdateStatus>("update_status"),
    checkForUpdate: () => readable(invoke<UpdateStatus>("check_for_update")),
    installUpdate: (version) => readable(invoke<void>("install_update", { version })),
    cancelInstall: () => invoke<void>("cancel_install"),
    onInstall: (heard) => void listenJson<Install>("update-install", heard),
    openKeyPage,
    openRepository,
    openUpdate: () => readable(invoke<void>("open_update")),
    appNotes: () => notesCall("get_app_notes", {}),
    addAppNote: (app, note) => notesCall("add_app_note", { app, note }),
    removeAppNote: (app, index) => notesCall("remove_app_note", { app, index }),
    setNeverSendNotes: (on) => notesCall("set_never_send_notes", { on }),
    runningApps: () => readable(invoke<string[]>("list_running_apps")),
    checkSetup: (online) => readable(invoke<LocalModelStatus[]>("check_setup", { online })),
    localModelStatus: () => invoke<LocalModelStatus>("local_model_status"),
    startAtLogin: () => readable(invoke<boolean>("start_at_login")),
    setStartAtLogin: (on) => readable(invoke<void>("set_start_at_login", { on })),
  };
}
