# File-by-file audit — ZeroDrag

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **145**
- Source/config files annotated: **82**
- Source snapshot bytes before comments: **9,631,519**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.github/ISSUE_TEMPLATE/bug_report.md`
- **Type:** CI / repository automation (.md); **size:** 1,006 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/ISSUE_TEMPLATE/feature_request.md`
- **Type:** CI / repository automation (.md); **size:** 770 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,498 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/pages.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,229 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 6,201 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 273 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ARCHITECTURE.md`
- **Type:** documentation (.md); **size:** 7,881 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/zerodrag-demo.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,266,016 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/zerodrag-hero.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,873 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/zerodrag-logo.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 546 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/zerodrag-mark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 310 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/zerodrag-pipeline.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,049 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `Cargo.lock`
- **Type:** build / runtime configuration (.lock); **size:** 157,241 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 823 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `CHANGELOG.md`
- **Type:** documentation (.md); **size:** 36,823 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 3,015 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/build.rs`
- **Type:** source code / markup (.rs); **size:** 205 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-app/capabilities/default.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 638 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 888 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-app/gen/schemas/acl-manifests.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 69,826 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/gen/schemas/capabilities.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 526 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/gen/schemas/desktop-schema.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 121,966 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/gen/schemas/windows-schema.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 121,966 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/icons/icon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 9,778 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/icons/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 3,930 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/src/config.rs`
- **Type:** source code / markup (.rs); **size:** 22,038 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: UserConfig; callables: default, format_app_note_context, default_config_path, default_config_path, default_routines_path, default_routines_path, load_routines_from, atomic_write_file, save_routines_to, load_routines …
- **Imports:** std::collections::BTreeMap, std::path::{Path, PathBuf}, serde::{Deserialize, Serialize}, std::io::Write, std::os::unix::fs::OpenOptionsExt, std::io::Write, std::os::windows::process::CommandExt, super::*, std::time::{SystemTime, UNIX_EPOCH}
- **Inline audit comment:** added

### `crates/zerodrag-app/src/doctor.rs`
- **Type:** source code / markup (.rs); **size:** 5,470 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ReadinessReport; callables: default_readiness_path, default_readiness_path, probe_microphone_bounded, probe_local_models, probe_gemini_ping, run_doctor
- **Imports:** std::path::PathBuf, std::time::Duration, futures_util::StreamExt, serde::Serialize
- **Inline audit comment:** added

### `crates/zerodrag-app/src/linux.rs`
- **Type:** source code / markup (.rs); **size:** 6,798 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: xdg, config_home, config_dir, log_dir, client_path, autostart_path, autostart_entry, diagnostics, installed, xdg_requires_absolute_paths …
- **Imports:** std::path::{Path, PathBuf}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-app/src/live.rs`
- **Type:** source code / markup (.rs); **size:** 12,075 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: PersistentLiveSession; callables: default, new, is_connected, disconnect, matches_credentials, ensure_connected, transcribe, attempt, turn, retry_transport …
- **Imports:** std::time::Duration, zerodrag_llm::gemini::{GeminiLiveSession, LiveServerEvent}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-app/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 51,844 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: RunMode, ProviderInfoDto, BootstrapStateDto, PendingAction, AppState, Armed, Driving; callables: parse_args, parse_provider_kind, provider_vault_id, suggested_models_for, get_bootstrap_state, submit_goal, set_mode, get_user_config, save_user_config, list_routines …
- **Imports:** config, doctor, linux, live, mcp, models, planner, runtime, updater, usage, workspace, std::sync::atomic::{AtomicBool, AtomicU64, Ordering}
- **Inline audit comment:** added

### `crates/zerodrag-app/src/mcp.rs`
- **Type:** source code / markup (.rs); **size:** 41,150 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: McpContext; callables: jsonrpc_ok, jsonrpc_error, tool_text_result, tools_list_result, handle_mcp_request, excluded, visible_foreground, execute_tool, handle_mcp_line, run_mcp_stdio …
- **Imports:** std::sync::Arc, serde_json::{Value, json}, tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader}, zerodrag_win::hooks::SafetyHookState, zerodrag_win::input::WinInputInjector, zerodrag_win::uia::{WinUiaProvider, enumerate_visible_windows}, crate::workspace, super::*, std::fs, std::io::Write, std::os::unix::fs::OpenOptionsExt
- **Inline audit comment:** added

### `crates/zerodrag-app/src/models.rs`
- **Type:** source code / markup (.rs); **size:** 7,890 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: endpoint, parse_page, list, discovery_formats_and_destinations, local_discovery_round_trip
- **Imports:** serde_json::Value, zerodrag_llm::{ProviderKind, default_presets}, ProviderKind::*, serde_json::json, tokio::io::{AsyncReadExt, AsyncWriteExt}
- **Inline audit comment:** added

### `crates/zerodrag-app/src/planner.rs`
- **Type:** source code / markup (.rs); **size:** 52,811 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: PlannerConfig, MultiProviderPlanner, VisionBackoff; callables: linux_system_prompt, active_window_title, build_dynamic_hints, build_system_prompt, default, for_turn, recovery_keeps_provider_and_resumes_fast_slot, new, from_gemini_key, cached_gemini_client …
- **Imports:** async_trait::async_trait, base64::{Engine as _, engine::general_purpose::STANDARD as BASE64}, futures_util::StreamExt, std::sync::{Arc, Mutex, OnceLock}, std::time::Duration, tokio::sync::RwLock, zerodrag_core::{CapturedFrame, PlannerBackend}, zerodrag_llm::ProviderKind, zerodrag_llm::anthropic::AnthropicClient, zerodrag_llm::openai_compat::OpenAiCompatClient, std::collections::HashMap, std::collections::HashMap
- **Inline audit comment:** added

### `crates/zerodrag-app/src/runtime.rs`
- **Type:** source code / markup (.rs); **size:** 82,357 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: MicLevel, ConfirmTarget, UiEvent, SystemTimeWin, Parser; callables: set_mic_sink, needs_rest, only_retry_empty_live_for_speech, frame_rms, trim_and_check_speech, has_enough_speech_energy, is_followup_goal, is_stateless_hardware_cmd, enrich_goal_with_context, normalize_alias_key …
- **Imports:** std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::{Arc, Mutex}, tokio::sync::{RwLock, mpsc}, zerodrag_core::{AgentEvent, AgentLoop, AgentMode, SafetyDecision, SafetyGate}, zerodrag_win::capture::DxgiScreenCapture, zerodrag_win::hooks::SafetyHookState, zerodrag_win::input::WinInputInjector, zerodrag_win::uia::WinUiaProvider, zerodrag_win::vault, crate::planner::{MultiProviderPlanner, PlannerConfig}, std::io::Write, std::os::unix::fs::OpenOptionsExt
- **Inline audit comment:** added

### `crates/zerodrag-app/src/updater.rs`
- **Type:** source code / markup (.rs); **size:** 20,221 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: UpdateStatus; callables: parse_semver, is_newer_version, is_allowed_release_url, extract_https_host, is_allowed_download_url, parse_sha256sums, cleanup_old_update_binary, hex_upper, download_and_install_update, check_github_releases …
- **Imports:** std::io::Write, std::time::Duration, futures_util::StreamExt, serde::Serialize, sha2::{Digest, Sha256}, std::os::unix::fs::OpenOptionsExt, std::os::unix::fs::PermissionsExt, super::*
- **Inline audit comment:** added

### `crates/zerodrag-app/src/usage.rs`
- **Type:** source code / markup (.rs); **size:** 9,631 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ModelUsage, UsageEvent, UsageLedger; callables: usage_file_path, usage_file_path, now_epoch_ms, store, persist, estimate_text_tokens, model_rate_micro_usd_per_mtok, estimate_cost_micro_usd, estimate_cost_micro_usd_with_cache, push_event …
- **Imports:** std::collections::BTreeMap, std::path::PathBuf, std::sync::{Mutex, OnceLock}, std::time::{SystemTime, UNIX_EPOCH}, serde::{Deserialize, Serialize}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-app/src/workspace.rs`
- **Type:** source code / markup (.rs); **size:** 14,763 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: read_google_oauth_token, http_client, percent_encode_path_segment, sanitize_header, build_gmail_draft_raw, parse_csv_records, office_read_csv, read_csv_under, send_json_request, gmail_list_threads …
- **Imports:** std::path::Path, std::sync::OnceLock, std::time::Duration, base64::Engine as _, base64::engine::general_purpose::{STANDARD, URL_SAFE_NO_PAD}, serde_json::{Value, json}, zerodrag_win::vault, super::*
- **Inline audit comment:** added

### `crates/zerodrag-app/tauri.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,514 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/tauri.linux.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 119 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `crates/zerodrag-app/tests/ui_regression.rs`
- **Type:** test / benchmark (.rs); **size:** 11,769 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: PendingAction, PendingAction; callables: repo_root, read_repo_file, extract_quoted_args, every_get_element_by_id_exists_in_index_html, default_mode_is_drive_across_html_js_and_rust, brand_logo_and_multires_ico_are_valid, hud_mode_and_light_theme_styles_present, tauri_window_defaults_are_compact_and_unmaximized, dynamic_island_and_tray_config_are_valid, version_matches_across_cargo_tauri_and_ui …
- **Imports:** std::collections::BTreeSet, std::fs, std::path::PathBuf
- **Inline audit comment:** added

### `crates/zerodrag-core/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 249 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-core/src/agent.rs`
- **Type:** source code / markup (.rs); **size:** 85,143 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: StepTiming, AgentEvent, PlannerBackend, AgentLoop, MockScreen, MockUia, MockPlanner, MockInjector …; callables: ranked_controls, set_recovery, has_smart_fallback, plan_next_line, parse_plan, pack_frame_signature, frame_signature_changed, raw_step_line, is_mutating_command, protected_layout …
- **Imports:** std::sync::Arc, std::sync::atomic::{AtomicBool, Ordering}, std::time::Instant, tokio::sync::mpsc, crate::ActionCommand::*, crate::ActionCommand::*, super::*, crate::{ActionCommand, UiElement}, std::sync::Mutex, std::collections::VecDeque, std::sync::atomic::AtomicUsize, std::collections::VecDeque
- **Inline audit comment:** added

### `crates/zerodrag-core/src/dsl.rs`
- **Type:** source code / markup (.rs); **size:** 17,368 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: MediaAction, SnapDirection, ActionCommand, DslError; callables: parse_action_line, strip_trailing_markup, try_parse_element_id, parse_xy, unquote, parses_click_and_type, rejects_unknown_command, strips_trailing_closing_tag_from_element_id, parses_element_and_windows_actions, parses_native_windows_system_actions …
- **Imports:** serde::{Deserialize, Serialize}, thiserror::Error, super::*
- **Inline audit comment:** added

### `crates/zerodrag-core/src/fast_path.rs`
- **Type:** source code / markup (.rs); **size:** 97,390 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: LocalGuard, FastPathStep, FastPathPlan; callables: into_steps, is_known_bare_domain, is_valid_localhost_url, try_resolve_local, resolve_compound_clauses, is_window_changing, split_compound_clauses, try_resolve_single_local, format_action_command, strip_polite_wrappers …
- **Imports:** crate::dsl::{ActionCommand, MediaAction, SnapDirection}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-core/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 1,185 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AgentMode
- **Imports:** agent, dsl, fast_path, routines, safety, traits, uia_diff, agent::{AgentEvent, AgentLoop, PlannerBackend}, dsl::{ActionCommand, DslError, MediaAction, SnapDirection, parse_action_line}, fast_path::{FastPathPlan, FastPathStep, format_action_command, try_resolve_local}, routines::{MAX_ROUTINE_STEPS, Routine, RoutineAction, RoutineRecorder, RoutineStep}, traits::{CapturedFrame, InputInjector, ScreenSource, UiElement, UiaProvider, WindowInfo}
- **Inline audit comment:** added

### `crates/zerodrag-core/src/routines.rs`
- **Type:** source code / markup (.rs); **size:** 11,160 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: RoutineAction, RoutineStep, Routine, RoutineRecorder; callables: plan, resolve_step, new, record, finish, push_element_or_plan, is_search_field, is_plain_word, find_plain_word_index, extract_request_word …
- **Imports:** serde::{Deserialize, Serialize}, crate::{ActionCommand, UiElement}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-core/src/safety.rs`
- **Type:** source code / markup (.rs); **size:** 30,617 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: PermissionMode, RiskTier, SafetyDecision, SafetyGate; callables: set_active_permission_mode, active_permission_mode, evaluate_workspace_write, evaluate, evaluate_with_permission, validate_open_url, classify_text_risk, is_irreversible_control, classify_risk, ms_settings_uri_is_tier1_allowed …
- **Imports:** crate::{AgentMode, dsl::ActionCommand}, serde::{Deserialize, Serialize}, std::sync::atomic::{AtomicU8, Ordering}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-core/src/traits.rs`
- **Type:** source code / markup (.rs); **size:** 2,050 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: CapturedFrame, UiElement, WindowInfo, ScreenSource, UiaProvider, InputInjector; callables: next_frame, watch_progress, take_progress, requires_privacy_preflight, excluded_apps, private_capture, set_excluded_rects, set_password_rects, snapshot_foreground, list_windows …
- **Imports:** async_trait::async_trait, bytes::Bytes, serde::{Deserialize, Serialize}
- **Inline audit comment:** added

### `crates/zerodrag-core/src/uia_diff.rs`
- **Type:** source code / markup (.rs); **size:** 9,117 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: is_visible, format_element_line, compute_uia_delta, el, format_element_line_includes_exact_center_coords, empty_prev_returns_none, identical_snapshots_return_no_changes, single_element_addition_and_move, single_element_removed_emits_minus_line, large_change_falls_back_to_none …
- **Imports:** std::collections::{HashMap, VecDeque}, crate::UiElement, super::*
- **Inline audit comment:** added

### `crates/zerodrag-llm/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 521 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-llm/src/anthropic.rs`
- **Type:** source code / markup (.rs); **size:** 22,123 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: MessagesRequest, AnthropicMessage, ContentBlock, ImageSource, AnthropicSseEvent, StreamEventPayload, StreamDelta, StreamErrorDetail …; callables: sanitize_error, redact_header_value, redact_anthropic_key_prefix, user, assistant, text, jpeg, new, with_base_url, with_computer_use_beta …
- **Imports:** std::collections::VecDeque, std::pin::Pin, std::task::{Context, Poll}, std::time::Duration, async_trait::async_trait, base64::{Engine as _, engine::general_purpose::STANDARD as BASE64}, bytes::Bytes, futures_util::{Stream, StreamExt}, reqwest::header::{CONTENT_TYPE, HeaderMap, HeaderName, HeaderValue}, serde::{Deserialize, Serialize}, crate::{ModelProvider, ProviderError, ProviderKind}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-llm/src/gemini.rs`
- **Type:** source code / markup (.rs); **size:** 69,625 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GenerateContentRequest, Content, Part, InlineData, GenerationConfig, PlannerThinking, GeminiUsage, UsageMetadata …; callables: normalize_gemini_model, sanitize_error, redact_query_param, redact_header_value, redact_google_key_prefix, user, system, text, jpeg, wav …
- **Imports:** std::pin::Pin, std::time::Duration, async_trait::async_trait, base64::{Engine as _, engine::general_purpose::STANDARD as BASE64}, bytes::Bytes, futures_util::{SinkExt, Stream, StreamExt}, reqwest::header::{CONTENT_TYPE, HeaderMap, HeaderName, HeaderValue}, serde::{Deserialize, Serialize}, tokio::net::TcpStream, crate::{ModelProvider, ProviderError, ProviderKind}, std::task::Poll, super::*
- **Inline audit comment:** added

### `crates/zerodrag-llm/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 7,953 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ProviderKind, ProviderPreset, ProviderError, ModelProvider; callables: kind, complete_line, default_presets, gemini_is_recommended_with_live_chat, includes_western_chinese_and_local_presets, feed_lines, stream_lines_survive_every_chunk_boundary
- **Imports:** anthropic, gemini, openai_compat, async_trait::async_trait, serde::{Deserialize, Serialize}, thiserror::Error, super::*
- **Inline audit comment:** added

### `crates/zerodrag-llm/src/openai_compat.rs`
- **Type:** source code / markup (.rs); **size:** 25,744 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ChatMessage, ChatCompletionRequest, SseChunkEvent, ChatCompletionChunk, ChunkChoice, ChunkDelta, OpenAiCompatClient, SseEventStream; callables: default_base_url, requires_api_key, sanitize_error, redact_bearer_token, system, user, assistant, parse_sse_line, is_loopback_url, build_http_client …
- **Imports:** std::collections::VecDeque, std::pin::Pin, std::task::{Context, Poll}, std::time::Duration, async_trait::async_trait, base64::{Engine as _, engine::general_purpose::STANDARD as BASE64}, bytes::Bytes, futures_util::{Stream, StreamExt}, reqwest::header::{AUTHORIZATION, CONTENT_TYPE, HeaderMap, HeaderName, HeaderValue}, serde::{Deserialize, Serialize}, crate::{ModelProvider, ProviderError, ProviderKind}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-test-fixture/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 337 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-test-fixture/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 9,466 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FixtureConfig; callables: parse_args, main, run_window, create_child, window_proc, run_window, parses_check_and_timeout_flags
- **Imports:** std::process::ExitCode, core::ffi::c_void, windows::Win32::Foundation::{HWND, LPARAM, LRESULT, WPARAM}, windows::Win32::Graphics::Gdi::{COLOR_WINDOW, HBRUSH}, windows::Win32::System::LibraryLoader::GetModuleHandleW, windows::core::{PCWSTR, w}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-ui/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 645 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-ui/src/backdrop.rs`
- **Type:** source code / markup (.rs); **size:** 12,224 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: BackdropError, BackdropKind, CornerPreference, ThemeMode, ColorRgba, ThemeTokens, passed; callables: new, from_u8, to_gpui_rgba, to_d2d_color_f, dark_mica, light_mica, for_mode, set_dwm_attribute, apply_backdrop, apply_corner_preference …
- **Imports:** thiserror::Error, super::{BackdropError, BackdropKind, CornerPreference, ThemeMode, ThemeTokens}, std::mem::size_of, windows::Win32::Foundation::HWND, windows::Win32::UI::Controls::MARGINS, windows_core::BOOL, super::*
- **Inline audit comment:** added

### `crates/zerodrag-ui/src/dashboard.rs`
- **Type:** source code / markup (.rs); **size:** 63,770 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: WorkbenchTab, LogFilter, UiUpdate, DashboardState, ZeroDragDashboard; callables: default, new, push_input_char, pop_input_char, take_input_text, set_mode, set_voice_state, toggle_theme, stage_preview, clear_preview …
- **Imports:** std::sync::Arc, crate::backdrop::{ThemeMode, ThemeTokens}, super::*, std::sync::Mutex
- **Inline audit comment:** added

### `crates/zerodrag-ui/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 626 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** backdrop, dashboard, overlay, gpui, overlay::{HitTestRegion, HitTestResult, OverlayError, OverlayHighlight, ScreenRect}, overlay::{DirectCompositionOverlay, exclude_from_capture, handle_wm_nchittest}
- **Inline audit comment:** added

### `crates/zerodrag-ui/src/overlay.rs`
- **Type:** source code / markup (.rs); **size:** 21,695 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: OverlayError, ScreenRect, HitTestResult, HitTestRegion, OverlayHighlight, and, DirectCompositionOverlay; callables: new, contains, to_lresult_value, new, with_stop_rect, with_confirm_rect, hit_test, new, map_err, exclude_from_capture …
- **Imports:** crate::backdrop::ColorRgba, thiserror::Error, super::{HitTestRegion, OverlayError, OverlayHighlight, ScreenRect}, crate::backdrop::{ColorRgba, ThemeTokens}, windows::Win32::Foundation::{HMODULE, HWND, LPARAM, LRESULT, POINT, RECT}, windows::Win32::Graphics::Direct3D::{D3D_DRIVER_TYPE_HARDWARE, D3D_FEATURE_LEVEL_11_0}, windows::Win32::Graphics::Gdi::ScreenToClient, windows_core::Interface, win32::{DirectCompositionOverlay, exclude_from_capture, handle_wm_nchittest}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/build.rs`
- **Type:** source code / markup (.rs); **size:** 1,162 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-win/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 1,160 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-win/linux-audio/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 212 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-win/linux-audio/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 2,466 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: open, main
- **Imports:** cpal::traits::{DeviceTrait, HostTrait, StreamTrait}, cpal::{Device, SampleFormat, Stream, StreamConfig}, std::io::{self, Write}
- **Inline audit comment:** added

### `crates/zerodrag-win/src/app_resolver.rs`
- **Type:** source code / markup (.rs); **size:** 11,363 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: launch_app, allowed_system_target, resolve_user_folder, known_app_candidates, find_start_menu_shortcut, walk_for_lnk, resolves_known_calculator_and_spotify_candidates, resolves_user_folders_via_known_folder_api, arbitrary_targets_never_reach_shell
- **Imports:** std::path::{Path, PathBuf}, crate::uia::focus_window_by_query, windows::Win32::System::Com::CoTaskMemFree, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/audio.rs`
- **Type:** source code / markup (.rs); **size:** 63,939 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: AudioConfig, VoiceState, VadEvent, FrameSlicer, NoiseGateVad, EarlySignal, EarlyPauseDetector, ResamplerState …; callables: default, new, push, clear, new, config, noise_floor, reset, update_steady_noise, process_frame …
- **Imports:** std::collections::VecDeque, std::sync::Arc, std::sync::atomic::{AtomicBool, Ordering}, std::thread::JoinHandle, std::time::Duration, linux_impl, super::AudioConfig, windows::Win32::Foundation::{RPC_E_CHANGED_MODE, S_FALSE, S_OK}, windows::core::GUID, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/capture.rs`
- **Type:** source code / markup (.rs); **size:** 36,079 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: PixelWatch, DxgiScreenCapture, DxgiState; callables: redact_password_rects, mask_outside_rect, foreground_window_rect, should_emit_frame, bgra_to_bgr, downscale_bgra_bilinear, update, unchanged, progress_is_scoped_to_the_clicked_area, output_rect …
- **Imports:** async_trait::async_trait, bytes::Bytes, std::sync::{Arc, RwLock}, zerodrag_core::{CapturedFrame, ScreenSource}, windows::Win32::Foundation::RECT, windows::Win32::UI::WindowsAndMessaging::{GetForegroundWindow, GetWindowRect}, windows::Win32::Graphics::Dxgi::{IDXGIAdapter, IDXGIDevice, IDXGIOutput1}, windows::core::Interface, windows::Win32::Foundation::RECT, windows::core::Interface, std::cell::RefCell, windows::Win32::Graphics::Imaging::{CLSID_WICImagingFactory, IWICImagingFactory}
- **Inline audit comment:** added

### `crates/zerodrag-win/src/hooks.rs`
- **Type:** source code / markup (.rs); **size:** 17,034 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AbortReason, InputOrigin, SafetyHookState, HookHandle; callables: from_u8, message, input_origin, approval_sequence, arm_approval, disarm_approval, approval_key, new, is_aborted, abort_with …
- **Imports:** std::sync::Arc, std::sync::atomic::{AtomicBool, AtomicU8, AtomicU64, Ordering}, std::time::{SystemTime, UNIX_EPOCH}, super::*, std::sync::OnceLock, std::thread::{self, JoinHandle}, windows::Win32::Foundation::{LPARAM, LRESULT, WPARAM}, windows::Win32::System::Threading::GetCurrentThreadId, windows::Win32::UI::Input::KeyboardAndMouse::{VK_ESCAPE, VK_F8, VK_RCONTROL}, win_impl::{HookHandle, is_rctrl_down}, linux_impl, linux_impl::{HookHandle, global_hook_status}
- **Inline audit comment:** added

### `crates/zerodrag-win/src/input.rs`
- **Type:** source code / markup (.rs); **size:** 56,091 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: WinInputInjector, ComGuard; callables: strip_trailing_enter, parse_key_combo, normalize_virtual_coord, search_label, renderer_ready, result_visible, search_matches, new, with_smooth_cursor, with_background_mode …
- **Imports:** async_trait::async_trait, std::sync::Arc, std::time::Duration, zerodrag_core::{ActionCommand, InputInjector, MediaAction, SnapDirection}, crate::hooks::{SafetyHookState, ZERODRAG_EXTRA_INFO}, zerodrag_core::fast_path::{FastPathStep, LocalGuard}, zerodrag_core::safety::validate_open_url, crate::uia, windows::Win32::Foundation::POINT, windows::Win32::UI::WindowsAndMessaging::GetCursorPos, windows::Win32::Media::Audio::Endpoints::IAudioEndpointVolume, windows::Win32::UI::Shell::ShellExecuteW
- **Inline audit comment:** added

### `crates/zerodrag-win/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 821 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: init_dpi_awareness
- **Imports:** app_resolver, audio, capture, hooks, input, uia, vault, cpal_capture
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/app_resolver.rs`
- **Type:** source code / markup (.rs); **size:** 6,060 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: data_dirs, safe_id, aliases, resolve, desktop_id, only_installed_apps
- **Imports:** std::{env, fs, path::PathBuf}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/atspi.py`
- **Type:** source code / markup (.py); **size:** 4,185 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: accessibility, children
- **Imports:** gi, gi.repository
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/audio.rs`
- **Type:** source code / markup (.rs); **size:** 4,273 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: Capture; callables: open, ready, read_available_mono_f32, stop, drop, decode, split_pcm_packets_preserve_signed_samples
- **Imports:** std::io::{self, Read}, std::os::fd::AsRawFd, std::process::{Child, Command, Stdio}, std::time::{Duration, Instant}
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/capture.rs`
- **Type:** source code / markup (.rs); **size:** 4,382 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: DxgiScreenCapture; callables: new, with_private_capture, with_excluded_apps, request, next_frame, requires_privacy_preflight, excluded_apps, private_capture, set_excluded_rects, set_password_rects …
- **Imports:** async_trait::async_trait, bytes::Bytes, std::sync::Mutex, zerodrag_core::{CapturedFrame, ScreenSource}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/cpal_capture.rs`
- **Type:** source code / markup (.rs); **size:** 1,218 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: worker, command
- **Imports:** none detected
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/desktop.py`
- **Type:** source code / markup (.py); **size:** 4,172 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: command, kind, window, x11_windows, sway_windows, windows, foreground, focus, prop
- **Imports:** json, os, subprocess, sys, time, Xlib
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/frame.py`
- **Type:** source code / markup (.py); **size:** 3,106 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: frame, clip
- **Imports:** io, struct, PIL
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/hooks.rs`
- **Type:** source code / markup (.rs); **size:** 8,975 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Keys, Cookie, KeymapReply, X11, Source, HookHandle; callables: key, keyboard_devices, device_keys, xcb_connect, xcb_connection_has_error, xcb_query_keymap, xcb_query_keymap_reply, xcb_disconnect, drop, connect …
- **Imports:** super::{AbortReason, InputOrigin, SafetyHookState, now_epoch_ms}, std::fs::{self, File}, std::os::fd::AsRawFd, std::time::Duration
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/input.rs`
- **Type:** source code / markup (.rs); **size:** 24,580 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: WinInputInjector; callables: wayland, installed, key, combo_args, strip_trailing_enter, new, with_smooth_cursor, with_background_mode, ensure_safe, guard_foreground …
- **Imports:** crate::{hooks::SafetyHookState, uia}, async_trait::async_trait, tokio::{io::AsyncWriteExt, process::Command}, zerodrag_core::safety::validate_open_url, ActionCommand::*, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/test_desktop.py`
- **Type:** source code / markup (.py); **size:** 5,739 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: DesktopTests; callables: setUp, password_snapshot, test_atspi_password_role, test_x11_pixels_and_window_geometry, test_redaction_before_jpeg, node, command
- **Imports:** io, json, os, struct, sys, unittest, pathlib, types, unittest.mock, Xlib, PIL, PIL
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/uia.rs`
- **Type:** source code / markup (.rs); **size:** 5,632 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: WinUiaProvider; callables: desktop, enumerate_visible_windows, spotify_process, still_foreground, choose_window, focus_window_by_query, invoke_element_by_name, focused_edit, local_controls, new …
- **Imports:** async_trait::async_trait, std::io::Write, std::process::{Command, Stdio}, zerodrag_core::{UiElement, UiaProvider, WindowInfo}, super::*
- **Inline audit comment:** added

### `crates/zerodrag-win/src/linux/vault.rs`
- **Type:** source code / markup (.rs); **size:** 2,002 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: request
- **Imports:** super::VaultError, std::io::Write, std::process::{Command, Stdio}
- **Inline audit comment:** added

### `crates/zerodrag-win/src/uia.rs`
- **Type:** source code / markup (.rs); **size:** 34,486 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: UiaCommand, WinUiaProvider, EnumCtx, MatchState; callables: sanitize_ui_element, sanitize_ui_elements, spawn_uia_sta_thread, shared_uia_tx, new, snapshot_foreground, list_windows, verify_element_bounds, enumerate_visible_windows, enum_proc …
- **Imports:** async_trait::async_trait, std::sync::mpsc, tokio::sync::oneshot, zerodrag_core::{UiElement, UiaProvider, WindowInfo}, windows::Win32::Foundation::{HWND, LPARAM, RECT}, windows::core::{BOOL, PWSTR}, windows::Win32::UI::Accessibility::*, windows::core::Interface, windows::Win32::Foundation::HWND, windows::Win32::System::Threading::{AttachThreadInput, GetCurrentThreadId}, windows::Win32::UI::WindowsAndMessaging::GetForegroundWindow, windows::core::Interface
- **Inline audit comment:** added

### `crates/zerodrag-win/src/vault.rs`
- **Type:** source code / markup (.rs); **size:** 7,977 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: VaultError, CredGuard; callables: target_name, write_secret, read_secret, drop, delete_secret, builds_canonical_target_name, rejects_oversized_secret, roundtrips_windows_credential_manager
- **Imports:** thiserror::Error, windows::core::PWSTR, windows::Win32::Foundation::ERROR_NOT_FOUND, windows::core::PCWSTR, windows::Win32::Foundation::ERROR_NOT_FOUND, windows::Win32::Security::Credentials::{CRED_TYPE_GENERIC, CredDeleteW}, windows::core::PCWSTR, super::*, linux_impl
- **Inline audit comment:** added

### `crates/zerodrag-win/tests/fixture_e2e.rs`
- **Type:** test / benchmark (.rs); **size:** 6,951 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: win_uia_provider_snapshot_foreground_returns_cleanly, dxgi_capture_redacts_password_rect_in_synthetic_bgra_buffer, safety_hook_abort_blocks_click_and_reset_restores_clean_state, dxgi_capture_redacts_multiple_adjacent_and_offscreen_password_rects, uia_sanitize_redacts_multiple_password_elements_and_preserves_siblings
- **Imports:** std::sync::Arc, std::sync::atomic::Ordering, zerodrag_core::{ActionCommand, InputInjector, UiaProvider}, zerodrag_win::capture::{DxgiScreenCapture, redact_password_rects}, zerodrag_win::hooks::SafetyHookState, zerodrag_win::input::WinInputInjector, zerodrag_win::uia::WinUiaProvider, zerodrag_core::UiElement, zerodrag_win::uia::sanitize_ui_elements
- **Inline audit comment:** added

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,078 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 20,874 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 3,714 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/app.js`
- **Type:** source code / markup (.js); **size:** 56,820 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: syncScroll, updateSpy, renderSysStage, startSysCycle, reduceMotion, clearStepTimers, later, setStatus, startClock, clearTrail …
- **Imports:** none detected
- **Inline audit comment:** added

### `site/assets/apps/gmail.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 354 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/apps/spotify.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 712 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/apps/youtube.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 474 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/bg-aurora-mesh.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 455,822 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/bg-silk-hero.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 396,598 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/bg-silk-light.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 403,563 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/claude-icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 225,284 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/covers/neon-night.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 633,342 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/covers/twilight-ocean.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 545,345 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/sp-afterhours.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 19,841 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/sp-savetears.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 22,471 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/sp-starboy.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 9,465 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/win11-wallpaper.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 50,199 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/yt-code.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 30,961 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/yt-lofi.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 43,306 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/demos/yt-tokyo.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 54,204 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/hero-grid.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 2,407 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/anthropic.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 296 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/deepseek.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 2,101 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/gemini.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 416 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/lmstudio.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 750 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/ollama.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,784 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/openai.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,687 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/openrouter.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 699 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/models/vllm.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 174 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/og-image.png`
- **Type:** binary / media / bundled asset (.png); **size:** 238,341 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/people/maya.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 690,141 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/pipeline-flow.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,896 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/security-shield.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,387 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/skydive-icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 46,358 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/thumbs/dev-workspace.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 566,943 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/thumbs/lofi-desk.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 667,507 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/thumbs/tokyo-alley.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 888,869 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/voice-wave.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 2,196 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/CNAME`
- **Type:** other project file ([no extension]); **size:** 13 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/demos.css`
- **Type:** source code / markup (.css); **size:** 39,838 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/gsap-story.js`
- **Type:** source code / markup (.js); **size:** 17,549 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: setDot, getScrollDist
- **Imports:** none detected
- **Inline audit comment:** added

### `site/index.html`
- **Type:** source code / markup (.html); **size:** 60,166 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/liquid-glass-nav.css`
- **Type:** source code / markup (.css); **size:** 9,897 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/llms.txt`
- **Type:** documentation (.txt); **size:** 1,852 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/logo.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 546 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/polish.css`
- **Type:** source code / markup (.css); **size:** 24,411 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/responsive.css`
- **Type:** source code / markup (.css); **size:** 10,025 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/robots.txt`
- **Type:** documentation (.txt); **size:** 66 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/sitemap.xml`
- **Type:** source code / markup (.xml); **size:** 263 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/styles.css`
- **Type:** source code / markup (.css); **size:** 114,712 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/superwhisper.css`
- **Type:** source code / markup (.css); **size:** 29,293 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/transform.css`
- **Type:** source code / markup (.css); **size:** 15,848 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/app.js`
- **Type:** source code / markup (.js); **size:** 87,405 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: friendlyTierLabel, renderRoute, scheduleUsage, setAgentRunning, isIdleStatusMessage, escHtml, applyPref, restorePrefs, initDockMagnification, measureCenters …
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/index.html`
- **Type:** source code / markup (.html); **size:** 55,944 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/island.html`
- **Type:** source code / markup (.html); **size:** 6,187 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/island.js`
- **Type:** source code / markup (.js); **size:** 4,524 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: ensureVisible, setVisualState, setConfirmMode
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/logo.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 443 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ui/styles.css`
- **Type:** source code / markup (.css); **size:** 89,645 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/usage.css`
- **Type:** source code / markup (.css); **size:** 3,713 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added
