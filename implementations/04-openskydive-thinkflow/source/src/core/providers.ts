/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/providers.ts
 * Role: LLM/provider integration, model selection, prompts or inference adapter.
 * Declarations: callables: aboutProvider
 * Imports/dependencies detected: ../i18n, ../../bridge/openskydive_bridge/providers.json
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// The one list of model providers. The bridge and the core read the same file.
import type { UiText } from "../i18n";
import listed from "../../bridge/openskydive_bridge/providers.json";

export interface ProviderInfo {
  id: string;
  name: string;
  /** Its server, or null when the person enters the address. */
  address: string | null;
  /** The variable that holds its key, or null when it needs none. */
  keyVariable: string | null;
  /** Where to get a key, or null when the app cannot say. */
  keyPage: string | null;
  /** True when it can work without its key. */
  keyOptional: boolean;
  /** The one model filled in for the person, or empty when the server names its own. */
  suggestedModel: string;
}

export const PROVIDER_LIST: readonly ProviderInfo[] = listed;

/** Its name; "Custom server" is no product and has one in each language. */
export const providerName = ({ id, name }: ProviderInfo, text: UiText): string => (id === "custom" ? text.providers.customName : name);

/** What a person has to do besides choosing it, or empty. */
export function aboutProvider({ id }: ProviderInfo, text: UiText): string {
  const { about } = text.providers;
  return Object.hasOwn(about, id) ? about[id as keyof typeof about] : "";
}
