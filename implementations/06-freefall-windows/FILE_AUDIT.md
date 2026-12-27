# File-by-file audit — Freefall for Windows

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **468**
- Source/config files annotated: **414**
- Source snapshot bytes before comments: **5,157,559**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.env.example`
- **Type:** build / runtime configuration (.example); **size:** 817 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/CODEOWNERS`
- **Type:** CI / repository automation ([no extension]); **size:** 131 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/pull_request_template.md`
- **Type:** CI / repository automation (.md); **size:** 1,048 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/codeql.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,605 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/static.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,130 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/windows-desktop.yml`
- **Type:** CI / repository automation (.yml); **size:** 3,792 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 208 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/.gitignore`
- **Type:** other project file ([no extension]); **size:** 8 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/brain/gate/tests/fixtures/backtracking.json`
- **Type:** test / benchmark (.json); **size:** 3,210 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/brain/gate/tests/fixtures/decoys.json`
- **Type:** test / benchmark (.json); **size:** 7,824 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/Cargo.lock`
- **Type:** build / runtime configuration (.lock); **size:** 11,125 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 609 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/core/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 449 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/core/fixtures/dialog_elements.json`
- **Type:** test / benchmark (.json); **size:** 684 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/core/fixtures/frame.jpg`
- **Type:** test / benchmark (.jpg); **size:** 19,952 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/core/src/backend.rs`
- **Type:** source code / markup (.rs); **size:** 3,883 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Frame, Capture, AxAction, Accessibility, Input, Backends; callables: refresh, displays, display_bounds, windows, grab, tree, act, name, post, held …
- **Imports:** crate::plan::PlannedEvent, crate::privacy::{AxNode, CapturePlan, ProcessProbe, TargetBinding, WindowInfo}, crate::protocol::{AxElement, DisplayInfo, Mode}
- **Inline audit comment:** added

### `clients/core/src/consent.rs`
- **Type:** source code / markup (.rs); **size:** 13,293 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: Gate, Stored; callables: new, sharing, terminal, accepted, remember, check, output_sharing, default_path, create_private_dir, ask_terminal …
- **Imports:** std::collections::BTreeSet, std::io::{BufRead, IsTerminal, Write}, std::path::{Path, PathBuf}, serde::{Deserialize, Serialize}, std::os::unix::fs::DirBuilderExt, super::*, std::cell::RefCell, std::rc::Rc, std::os::unix::fs::PermissionsExt
- **Inline audit comment:** added

### `clients/core/src/disclosure.rs`
- **Type:** source code / markup (.rs); **size:** 12,625 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: company, model_company, self_hosted, host, is_loopback, recipient, brain_recipient, env_base_url, recipients_with_jobs, recipients …
- **Imports:** std::net::IpAddr, crate::protocol::SessionCreated, super::*
- **Inline audit comment:** added

### `clients/core/src/fakes.rs`
- **Type:** source code / markup (.rs); **size:** 7,561 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FakeCapture, FakeAccessibility, FakeInput, FakeProbe, FakeHandles; callables: new, default, displays, display_bounds, windows, grab, tree, act, name, post …
- **Imports:** std::cell::RefCell, std::collections::HashMap, std::rc::Rc, crate::backend::{Accessibility, AxAction, Backends, Capture, Frame, Input}, crate::plan::{Held, PlannedEvent}, crate::privacy::{AxNode, CapturePlan, ProcessProbe, TargetBinding, WindowInfo}, crate::protocol::{AxElement, DisplayInfo, Mode}
- **Inline audit comment:** added

### `clients/core/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 697 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** backend, consent, disclosure, fakes, lines, media, owner, plan, privacy, freefall_protocol as protocol, runner, safety
- **Inline audit comment:** added

### `clients/core/src/lines.rs`
- **Type:** source code / markup (.rs); **size:** 16,489 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Button, Line; callables: is_element, point, posts_input, tokens, int, element_id, is_word, is_quoted, unquote, typed …
- **Imports:** super::*
- **Inline audit comment:** added

### `clients/core/src/media.rs`
- **Type:** source code / markup (.rs); **size:** 2,138 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: MediaKind; callables: from_byte, encode, decode, round_trip_matches_python_struct_layout
- **Imports:** super::*
- **Inline audit comment:** added

### `clients/core/src/owner.rs`
- **Type:** source code / markup (.rs); **size:** 14,536 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Role, Listener, Place; callables: label, random_hex, proof, matches, from_env, listener, place, url, hex, hmac_sha256 …
- **Imports:** std::net::{SocketAddr, TcpStream}, std::time::{Duration, Instant}, tungstenite::Message, tungstenite::protocol::frame::coding::CloseCode, super::*, std::io::{Read, Write}, std::net::TcpListener
- **Inline audit comment:** added

### `clients/core/src/plan.rs`
- **Type:** source code / markup (.rs); **size:** 13,781 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Mapping, PlannedEvent, Held; callables: to_global, fmt, mouse_button, button_name, apply, is_empty, keys, names, release_events, let_go_events …
- **Imports:** std::fmt, crate::lines::{Button, Line}, PlannedEvent::*, super::*, crate::lines::parse
- **Inline audit comment:** added

### `clients/core/src/privacy.rs`
- **Type:** source code / markup (.rs); **size:** 20,383 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: TargetBinding, CaptureScope, WindowInfo, CapturePlan, Refusal, ProcessProbe, FrameGuard, AxNode …; callables: binding, display, intersect, private_display, plan_capture, start_time, new, tripped, allow, dialog_text …
- **Imports:** crate::protocol::{AxElement, DisplayInfo}, super::*
- **Inline audit comment:** added

### `clients/core/src/runner.rs`
- **Type:** source code / markup (.rs); **size:** 33,279 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Args, RunHooks, Received; callables: parse_args, exit_code, main, fake, run, run_with, run_with_output, log_lines, wait_for_task, log_lines_prefix_each_line_and_count_repeats …
- **Imports:** std::time::{Duration, Instant}, crate::backend::Backends, crate::consent, crate::disclosure, crate::fakes, crate::owner, crate::privacy::{CaptureScope, TargetBinding, private_display}, crate::protocol::{BrainEvent, DEFAULT_BRAIN_URL, Mode}, crate::session::{ANOTHER_FREEFALL, Client, ClientConfig, UserMonitor}, crate::transport::{Transport, WsTransport}, super::*, crate::protocol::{encode, ev}
- **Inline audit comment:** added

### `clients/core/src/safety.rs`
- **Type:** source code / markup (.rs); **size:** 10,064 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: KillSwitch, UserEventKind, UserEvent, Decision, InputArbiter, ConfirmPolicy; callables: new, stopped, reason, on_escape, trigger, reset, new, observe, check_mode, high_risk_windows_chord …
- **Imports:** crate::protocol::Mode, super::*
- **Inline audit comment:** added

### `clients/core/src/session.rs`
- **Type:** source code / markup (.rs); **size:** 41,605 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: ClientConfig, InputRefusal, Client; callables: new, closed, another_freefall, refusal_hint, new, now, stopped, send, binding, start …
- **Imports:** std::collections::VecDeque, std::time::{Duration, Instant}, serde::Serialize, serde_json::{Value, json}, crate::backend::{AxAction, Backends}, crate::lines::{self, Line}, crate::media::{self, MediaKind}, crate::owner, crate::plan::{self, Mapping}, crate::privacy::{self, CaptureScope, FrameGuard, TargetBinding}, crate::protocol::*, crate::safety::{self, ConfirmPolicy, Decision, InputArbiter, UserEvent}
- **Inline audit comment:** added

### `clients/core/src/transport.rs`
- **Type:** source code / markup (.rs); **size:** 22,285 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Incoming, Transport, Pipe, WsTransport, MemTransport; callables: send_text, send_binary, recv, close_reason, loopback_addr, deadline_after, reader_gone, new, wait, take …
- **Imports:** std::io::{self, ErrorKind, Read, Write}, std::net::{Shutdown, SocketAddr, TcpStream, ToSocketAddrs}, std::sync::mpsc::{Receiver, RecvTimeoutError, Sender, TryRecvError, channel, sync_channel}, std::time::{Duration, Instant}, tungstenite::{Message, WebSocket}, crate::protocol::SESSION_PATH, super::*
- **Inline audit comment:** added

### `clients/core/tests/brain_e2e.rs`
- **Type:** test / benchmark (.rs); **size:** 14,568 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBrain; callables: drop, repo, brain, brain_with_token, run_demo, dry_run_demo_with_the_real_brain_posts_nothing, runner_distinguishes_a_connection_check_from_an_unfinished_request, a_bare_run_says_it_was_a_connection_check, a_refused_first_capture_leaves_a_line, runner_takes_the_largest_seconds_without_overflowing …
- **Imports:** std::io::{BufRead, BufReader}, std::path::PathBuf, std::process::{Child, Command, Stdio}, std::time::{Duration, Instant}, freefall_client_core::fakes, freefall_client_core::privacy::{AxNode, CaptureScope, TargetBinding}, freefall_client_core::protocol::{BrainEvent, Mode}, freefall_client_core::safety::ConfirmPolicy, freefall_client_core::transport::WsTransport, freefall_client_core::{Client, ClientConfig}, freefall_client_core::runner::{Args, parse_args, run}, freefall_client_core::owner::{self, Listener}
- **Inline audit comment:** added

### `clients/core/tests/desktop_parity.rs`
- **Type:** test / benchmark (.rs); **size:** 6,987 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTransport, SharedTransport; callables: push_event, push_binary, send_text, send_binary, recv, _unused_impl_marker, send_text, send_binary, recv, desktop_handlers_draw_voice_confirm_open_esc_and_resume
- **Imports:** std::cell::RefCell, std::collections::VecDeque, std::rc::Rc, std::time::Duration, freefall_client_core::fakes, freefall_client_core::safety::{Decision, UserEvent, UserEventKind}, freefall_client_core::session::{Client, ClientConfig}, freefall_client_core::transport::{Incoming, Transport}, freefall_client_core::media::{self, MediaKind}, freefall_protocol::{Mode, NackScope}, serde_json::{Value, json}
- **Inline audit comment:** added

### `clients/core/tests/session_fake.rs`
- **Type:** test / benchmark (.rs); **size:** 41,548 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Brain, Screens, Moving, OffTargetInput; callables: say, next, expect, idle, session, command, button, frames_say_they_were_captured_after_the_inputs_before_them, commands_inherit_the_batch_frame_unless_they_name_their_own, full_screen_dry_run_plans_and_posts_nothing …
- **Imports:** std::time::{Duration, Instant}, freefall_client_core::backend::{AxAction, Input}, freefall_client_core::fakes::{self, FakeHandles}, freefall_client_core::media, freefall_client_core::plan::PlannedEvent, freefall_client_core::privacy::{AxNode, CaptureScope, TargetBinding}, freefall_client_core::protocol::*, freefall_client_core::safety::{ConfirmPolicy, Decision, UserEvent, UserEventKind}, freefall_client_core::transport::{Incoming, MemTransport, Transport, mem_pair}, freefall_client_core::{Client, ClientConfig}, serde_json::{Value, json}, freefall_client_core::backend::{Capture, Frame}
- **Inline audit comment:** added

### `clients/core/tests/spec.rs`
- **Type:** test / benchmark (.rs); **size:** 9,149 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: spec, events, keys_fit, same_events_media_header_and_modes, client_payloads_fit_the_spec, every_brain_example_parses, dialog_tree, dialog_elements_match_the_shared_fixture
- **Imports:** std::collections::BTreeSet, std::path::PathBuf, freefall_client_core::media::HEADER_BYTES, freefall_client_core::privacy::{AxNode, CaptureScope, TargetBinding, element_table}, freefall_client_core::protocol::*, serde_json::{Value, json}
- **Inline audit comment:** added

### `clients/deny.toml`
- **Type:** build / runtime configuration (.toml); **size:** 1,617 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/MONOREPO.md`
- **Type:** documentation (.md); **size:** 6,273 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/protocol/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 375 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/protocol/src/brain.rs`
- **Type:** source code / markup (.rs); **size:** 21,822 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Platform, Capture, Display, SessionCreate, InputTextAppend, Empty, CommandResult, CommandResults …; callables: decode, d, kind, parse, encode_brain
- **Imports:** serde::{Deserialize, Serialize}, serde_json::{Map, Value}, crate::{BRAIN_TO_CLIENT, CLIENT_TO_BRAIN, Envelope, Mode, NackScope, ev}
- **Inline audit comment:** added

### `clients/protocol/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 20,818 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Mode, Envelope, DisplayInfo, SessionCreate, FrameMeta, CommandResult, CommandResults, NackScope …; callables: as_str, parse, posts_nothing, platform_of, parse, data, encode, modes_use_wire_names, platform_comes_from_the_client_binary, parses_commands_and_rejects_unknown_events
- **Imports:** brain, serde::{Deserialize, Serialize}, serde_json::Value, super::*
- **Inline audit comment:** added

### `clients/protocol/tests/spec.rs`
- **Type:** test / benchmark (.rs); **size:** 9,342 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: value; callables: spec, strip_nulls, same, resolve, full, roundtrip, props, every_field, check, every_client_example_decodes_for_each_of_its_events …
- **Imports:** std::path::PathBuf, freefall_protocol::brain::*, freefall_protocol::{BRAIN_TO_CLIENT, CLIENT_TO_BRAIN}, serde::Serialize, serde::de::DeserializeOwned, serde_json::{Map, Value, json}
- **Inline audit comment:** added

### `clients/README.md`
- **Type:** documentation (.md); **size:** 8,828 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/rustfmt.toml`
- **Type:** build / runtime configuration (.toml); **size:** 101 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/scripts/fake_brain.py`
- **Type:** source code / markup (.py); **size:** 1,294 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: main
- **Imports:** argparse, asyncio, sys, websockets.asyncio.server, freefall.config, freefall.server
- **Inline audit comment:** added

### `clients/windows-app/README.md`
- **Type:** documentation (.md); **size:** 2,539 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/build.rs`
- **Type:** source code / markup (.rs); **size:** 39 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/capabilities/default.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 459 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/Cargo.lock`
- **Type:** build / runtime configuration (.lock); **size:** 115,999 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 749 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/icons/128x128.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,032 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/icons/32x32.png`
- **Type:** binary / media / bundled asset (.png); **size:** 354 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/icons/icon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 2,375 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/icons/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,983 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/src-tauri/src/brain.rs`
- **Type:** source code / markup (.rs); **size:** 13,536 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: BrainManager; callables: new, owner_token, is_managed_running, ensure_running, restart, stop, start, drop, collect_brain_keys, parse_local_endpoint …
- **Imports:** std::collections::BTreeMap, std::fs::{self, OpenOptions}, std::net::{SocketAddr, TcpStream}, std::path::PathBuf, std::process::{Child, Command, Stdio}, std::time::{Duration, Instant}, crate::state::{self, DesktopSettings}, std::os::windows::process::CommandExt, super::*
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/src/draw_parse.rs`
- **Type:** source code / markup (.rs); **size:** 9,403 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: OverlayDrawCommand; callables: map_xy, map_wh, tokenize, parse_draw_line, parses_shapes_options_and_element_anchors
- **Imports:** freefall_client_core::plan::Mapping, freefall_protocol::AxElement, serde::{Deserialize, Serialize}, super::*
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 15,981 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: AppRuntime, RunningAppDto, InitialStateDto, DoctorCheckDto; callables: toggle_popover, get_initial_state, save_settings, save_api_key, delete_api_key, list_running_apps, connect_session, disconnect_session, send_request, send_audio_chunk …
- **Imports:** brain, draw_parse, session_worker, state, std::collections::BTreeMap, std::sync::Mutex, serde::Serialize, serde_json::json, tauri::menu::{MenuBuilder, MenuItemBuilder}, tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent}, tauri::{AppHandle, Emitter, Manager, State, WindowEvent}, tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState}
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 115 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/src/session_worker.rs`
- **Type:** source code / markup (.rs); **size:** 22,074 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: WorkerCmd, SessionHandle; callables: spawn_worker, emit, show_overlay, worker_loop, handle_cmd, forward_brain_event, open_session
- **Imports:** std::sync::{Arc, Mutex}, std::sync::mpsc::{self, Receiver, Sender}, std::time::{Duration, Instant}, freefall_client_core::fakes, freefall_client_core::privacy::{CaptureScope, private_display}, freefall_client_core::runner::FAKE_TARGET, freefall_client_core::safety::Decision, freefall_client_core::session::{Client, ClientConfig}, freefall_client_core::transport::WsTransport, freefall_protocol::{BrainEvent, Mode, NackScope}, serde_json::json, tauri::{AppHandle, Emitter, Manager}
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/src/state.rs`
- **Type:** source code / markup (.rs); **size:** 10,976 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: ProviderInfo, DesktopSettings, SavedRoutine, TaskHistoryEntry, AppNotesFile; callables: provider_by_name, provider_spec, default, freefall_home_dir, load_settings, save_settings, load_app_notes, save_app_notes, load_routines, save_routines …
- **Imports:** std::collections::BTreeMap, std::fs, std::path::PathBuf, serde::{Deserialize, Serialize}, std::collections::BTreeMap, std::sync::{Mutex, OnceLock}
- **Inline audit comment:** added

### `clients/windows-app/src-tauri/tauri.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,333 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows-app/ui/app.js`
- **Type:** source code / markup (.js); **size:** 44,774 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: AdaptiveRoomVad; callables: invoke, listen, $, escHtml, downsampleTo24kPcm16, startMic, stopMic, stopVoiceOut, duckVoiceOut, playVoiceOutPcm …
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/ui/index.html`
- **Type:** source code / markup (.html); **size:** 13,748 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/ui/overlay.html`
- **Type:** source code / markup (.html); **size:** 2,330 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/ui/overlay.js`
- **Type:** source code / markup (.js); **size:** 10,583 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: resize, resolveColor, toCss, showCompanion, removeCard, clearAll, addDrawing, drawArrow, drawLabelPill, render
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows-app/ui/styles.css`
- **Type:** source code / markup (.css); **size:** 8,920 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 1,785 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/bin/freefall-brain.cmd`
- **Type:** source code / markup (.cmd); **size:** 311 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/build-msi.ps1`
- **Type:** source code / markup (.ps1); **size:** 19,508 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Get-FullDir, Test-Ascii
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/check-msi.ps1`
- **Type:** source code / markup (.ps1); **size:** 6,559 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Get-AppsEntry, Invoke-Msiexec, Get-MachinePathEntries
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/freefall-brain.cmd`
- **Type:** source code / markup (.cmd); **size:** 330 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/freefall.cmd`
- **Type:** source code / markup (.cmd); **size:** 4,360 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/packaging/Freefall.wxs`
- **Type:** other project file (.wxs); **size:** 3,732 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows/README.md`
- **Type:** documentation (.md); **size:** 18,524 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `clients/windows/src/background.rs`
- **Type:** source code / markup (.rs); **size:** 10,746 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Msg; callables: button_msgs, messages, key_lparam, point_lparam, a_click_is_down_and_up_at_the_planned_point, text_is_chars_and_named_keys_are_key_messages, modifier_shortcuts_are_refused_in_background, wheel_deltas_match_drive_mode, lparams_pack_like_win32, unicode_newlines_and_tabs_emit_key_messages
- **Imports:** freefall_client_core::lines::Button, freefall_client_core::plan::PlannedEvent, crate::keys::{self, Vk}, super::*
- **Inline audit comment:** added

### `clients/windows/src/bin/fixture.rs`
- **Type:** source code / markup (.rs); **size:** 6,450 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: main, main, text, wndproc, child, run
- **Imports:** std::io::Write, windows::Win32::Foundation::{HWND, LPARAM, LRESULT, WPARAM}, windows::Win32::Graphics::Gdi::{COLOR_WINDOW, HBRUSH}, windows::Win32::System::LibraryLoader::GetModuleHandleW, windows::core::{PCWSTR, w}
- **Inline audit comment:** added

### `clients/windows/src/brain.rs`
- **Type:** source code / markup (.rs); **size:** 17,551 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: StartedBrain, Ensured; callables: bundled_python, command, listening, start, notes, exited, stop, printed, drop, read_lines …
- **Imports:** std::io::{BufRead, BufReader, Read}, std::net::{SocketAddr, TcpStream}, std::path::{Path, PathBuf}, std::process::{Child, Command, ExitStatus, Stdio}, std::sync::{Arc, Mutex}, std::thread::JoinHandle, std::time::{Duration, Instant}, freefall_client_core::owner::{self, Place}, super::*, std::net::TcpListener
- **Inline audit comment:** added

### `clients/windows/src/frame.rs`
- **Type:** source code / markup (.rs); **size:** 24,149 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: Bgra, Layer, Rng; callables: fit, has_pixels, black, from_rows, px, clamp_rect, crop, composite, downscale, resize …
- **Imports:** super::*
- **Inline audit comment:** added

### `clients/windows/src/hooks.rs`
- **Type:** source code / markup (.rs); **size:** 8,946 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Pumped; callables: is_gamepad_vk, pumped, hooks_lost, counts_as_user_input, keyboard, mouse, mouse_with_flags, user_escape_twice_kills_and_agent_input_is_ignored, a_failed_message_loop_stops_instead_of_spinning, user_clicks_take_over_and_unknown_messages_are_skipped …
- **Imports:** freefall_client_core::safety::{UserEvent, UserEventKind}, super::*, crate::keys::EXTRA_INFO, freefall_client_core::safety::{Decision, InputArbiter}
- **Inline audit comment:** added

### `clients/windows/src/keys.rs`
- **Type:** source code / markup (.rs); **size:** 54,317 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Vk, Typed, TypingWatch, Record, HeldLayout; callables: wheel_units, virtual_key, is_extended, absolute, utf16_units, typed, pace_typing, new, check, buttons …
- **Imports:** freefall_client_core::lines::Button, freefall_client_core::plan::{Held, PlannedEvent}, freefall_client_core::plan::LINES_PER_NOTCH, super::*, crate::background::{Msg, WM_MOUSEHWHEEL, WM_MOUSEWHEEL, messages}, freefall_client_core::lines::parse, freefall_client_core::plan::{Mapping, plan}, std::cell::Cell, std::cell::Cell, freefall_client_core::lines::MAX_TYPE_CHARS
- **Inline audit comment:** added

### `clients/windows/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 7,850 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: disclosure, main, run_real, explain, real, real, client_name_reports_the_package_release, the_disclosure_names_what_is_shared, a_refused_brain_says_how_to_start_one, real_backends_say_where_they_run
- **Imports:** background, brain, frame, hooks, keys, uia, winlist, win, freefall_client_core::consent::Gate, freefall_client_core::fakes, freefall_client_core::runner::{self, Args, FAKE_TARGET, RunHooks}, super::*
- **Inline audit comment:** added

### `clients/windows/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 64 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `clients/windows/src/uia.rs`
- **Type:** source code / markup (.rs); **size:** 24,359 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Patterns, UiaElement, UiaAct; callables: role, is_dialog, reads_value, clip_value, non_empty, to_ax, frame_rect, locate, walk, via …
- **Imports:** freefall_client_core::backend::AxAction, freefall_client_core::privacy::{AxNode, TargetBinding}, freefall_client_core::protocol::AxElement, control::*, super::*, freefall_client_core::privacy::element_table
- **Inline audit comment:** added

### `clients/windows/src/win/apps.rs`
- **Type:** source code / markup (.rs); **size:** 3,232 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: RunningApp; callables: list_running_apps, to_wide, launch_app
- **Imports:** std::collections::BTreeMap, std::path::Path, windows::Win32::UI::Shell::ShellExecuteW, windows::Win32::UI::WindowsAndMessaging::SW_SHOWNORMAL, windows::core::PCWSTR, super::probe
- **Inline audit comment:** added

### `clients/windows/src/win/ax.rs`
- **Type:** source code / markup (.rs); **size:** 13,826 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: WinAx; callables: err, cached_bool, new, read, patterns, map_rects, tree, act
- **Imports:** freefall_client_core::backend::{Accessibility, AxAction}, freefall_client_core::privacy::{AxNode, TargetBinding}, freefall_client_core::protocol::AxElement, windows::Win32::System::Com::{CLSCTX_INPROC_SERVER, CoCreateInstance}, windows::core::BSTR, super::probe, crate::uia::{self, Patterns, UiaAct, UiaElement, property}, crate::winlist
- **Inline audit comment:** added

### `clients/windows/src/win/capture.rs`
- **Type:** source code / markup (.rs); **size:** 18,878 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: D3d, Stream, Monitor, WinCapture; callables: err, new, read, open, latest, drop, collect_monitor, monitors, new, interop …
- **Imports:** std::collections::HashMap, std::time::{Duration, Instant}, freefall_client_core::backend::{Capture, Frame}, freefall_client_core::privacy::{CapturePlan, TargetBinding, WindowInfo}, freefall_client_core::protocol::DisplayInfo, windows::Graphics::Capture::{Direct3D11CaptureFramePool, GraphicsCaptureItem, GraphicsCaptureSession}, windows::Graphics::DirectX::Direct3D11::IDirect3DDevice, windows::Graphics::DirectX::DirectXPixelFormat, windows::Graphics::SizeInt32, windows::Win32::Foundation::{HMODULE, LPARAM, RECT}, windows::Win32::Graphics::Direct3D::D3D_DRIVER_TYPE_HARDWARE, windows::Win32::Graphics::Dxgi::IDXGIDevice
- **Inline audit comment:** added

### `clients/windows/src/win/cred.rs`
- **Type:** source code / markup (.rs); **size:** 3,509 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: to_wide, target_name, save_secret, load_secret, delete_secret, has_secret
- **Imports:** windows::core::{PCWSTR, PWSTR}
- **Inline audit comment:** added

### `clients/windows/src/win/input.rs`
- **Type:** source code / markup (.rs); **size:** 12,990 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: WinInput; callables: err, owned_by, focus_window, post, background, input, send, screen_and_layout, layout_fn, drive …
- **Imports:** std::time::Duration, freefall_client_core::backend::Input, freefall_client_core::plan::{Held, PlannedEvent}, freefall_client_core::privacy::TargetBinding, freefall_client_core::protocol::Mode, windows::Win32::Foundation::{HWND, LPARAM, POINT, WPARAM}, windows::Win32::Graphics::Gdi::ScreenToClient, super::{monitor, probe}, crate::background::{self, Msg}, crate::keys::{self, EXTRA_INFO, Record}, crate::winlist
- **Inline audit comment:** added

### `clients/windows/src/win/jpeg.rs`
- **Type:** source code / markup (.rs); **size:** 4,286 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Jpeg; callables: err, new, encode
- **Imports:** std::mem::ManuallyDrop, windows::Win32::Foundation::HGLOBAL, windows::Win32::System::Com::StructuredStorage::{CreateStreamOnHGlobal, IPropertyBag2, PROPBAG2}, windows::Win32::System::Com::{CLSCTX_INPROC_SERVER, CoCreateInstance, STATFLAG_NONAME, STATSTG, STREAM_SEEK_SET}, windows::Win32::System::Variant::{VARIANT, VARIANT_0, VARIANT_0_0, VARIANT_0_0_0, VT_R4}, windows::core::{GUID, PWSTR, w}, crate::frame::{Bgra, to_bgr24}
- **Inline audit comment:** added

### `clients/windows/src/win/mod.rs`
- **Type:** source code / markup (.rs); **size:** 2,123 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: init, find_target, backends
- **Imports:** apps, ax, cred, capture, input, jpeg, monitor, probe, freefall_client_core::backend::Backends, freefall_client_core::privacy::TargetBinding, windows::Win32::System::Com::{COINIT_MULTITHREADED, CoInitializeEx}, windows::Win32::UI::HiDpi::{DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2, SetProcessDpiAwarenessContext}
- **Inline audit comment:** added

### `clients/windows/src/win/monitor.rs`
- **Type:** source code / markup (.rs); **size:** 7,881 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: SyntheticGuard, Monitor; callables: now, arm, drop, physical_escape_down, user_input_count, forward, keyboard, mouse, start, drain …
- **Imports:** std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::mpsc::{Receiver, Sender, channel}, std::sync::{Mutex, OnceLock}, std::time::{Duration, Instant}, freefall_client_core::safety::UserEvent, windows::Win32::Foundation::{HINSTANCE, LPARAM, LRESULT, WPARAM}, windows::Win32::System::LibraryLoader::GetModuleHandleW, windows::Win32::System::Threading::GetCurrentThreadId, windows::Win32::UI::Input::KeyboardAndMouse::GetAsyncKeyState, crate::hooks::{self, Pumped}
- **Inline audit comment:** added

### `clients/windows/src/win/probe.rs`
- **Type:** source code / markup (.rs); **size:** 9,039 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Process, WinProbe; callables: drop, open, start_time, memo_start_time, image_path, hwnd, pid_of, collect, raw_windows, class_name …
- **Imports:** std::ffi::c_void, freefall_client_core::privacy::{ProcessProbe, WindowInfo}, windows::Win32::Foundation::{CloseHandle, FILETIME, HANDLE, HWND, LPARAM, RECT, WAIT_TIMEOUT}, windows::Win32::Graphics::Dwm::{DWMWA_CLOAKED, DWMWA_EXTENDED_FRAME_BOUNDS, DwmGetWindowAttribute}, windows::core::{BOOL, PWSTR}, crate::winlist::{self, RawWindow}, super::*
- **Inline audit comment:** added

### `clients/windows/src/winlist.rs`
- **Type:** source code / markup (.rs); **size:** 34,697 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: RawWindow; callables: stale_monitor_keys, filetime, is_shell_window, ax_windows, is_frame_host_image, owner, on_screen, rect, window_infos, paint_order …
- **Imports:** freefall_client_core::privacy::{TargetBinding, WindowInfo}, super::*, super::{ax_windows, is_shell_window}, super::stale_monitor_keys
- **Inline audit comment:** added

### `clients/windows/tests/brain_connection_hint.rs`
- **Type:** test / benchmark (.rs); **size:** 1,543 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run, a_refused_brain_says_how_to_start_one, a_failed_handshake_keeps_its_own_error
- **Imports:** std::net::TcpListener, std::process::Command
- **Inline audit comment:** added

### `clients/windows/tests/brain_platform.rs`
- **Type:** test / benchmark (.rs); **size:** 3,290 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Brain; callables: drop, brain, the_brain_plans_ctrl_for_the_windows_client
- **Imports:** std::io::{BufRead, BufReader}, std::path::PathBuf, std::process::{Child, Command, Stdio}, std::time::{Duration, Instant}, freefall_client_core::fakes, freefall_client_core::protocol::BrainEvent, freefall_client_core::transport::WsTransport, freefall_client_core::{Client, ClientConfig}
- **Inline audit comment:** added

### `clients/windows/tests/e2e_windows.rs`
- **Type:** test / benchmark (.rs); **size:** 15,614 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Proc, Fixture, RecordingAx, RecordingCapture; callables: enabled, repo, drop, lines, brain, fixture, tree, act, displays, display_bounds …
- **Imports:** std::cell::RefCell, std::io::{BufRead, BufReader}, std::path::PathBuf, std::process::{Child, Command, Stdio}, std::rc::Rc, std::sync::mpsc::{Receiver, channel}, std::time::{Duration, Instant}, freefall_client_core::backend::{Accessibility, AxAction, Capture, Frame}, freefall_client_core::privacy::{self, AxNode, CapturePlan, CaptureScope, TargetBinding, WindowInfo}, freefall_client_core::protocol::{AxElement, BrainEvent, DisplayInfo, Mode}, freefall_client_core::safety::{Decision, InputArbiter}, freefall_client_core::transport::WsTransport
- **Inline audit comment:** added

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 5,735 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/.gitkeep`
- **Type:** other project file ([no extension]); **size:** 1 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/index.html`
- **Type:** source code / markup (.html); **size:** 63,966 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,078 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `Makefile`
- **Type:** other project file ([no extension]); **size:** 14,359 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/homebrew/freefall.rb`
- **Type:** other project file (.rb); **size:** 1,222 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `protocol/freefall-protocol.v1.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 41,321 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `protocol/README.md`
- **Type:** documentation (.md); **size:** 5,091 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `pyproject.toml`
- **Type:** build / runtime configuration (.toml); **size:** 5,686 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `README.md`
- **Type:** documentation (.md); **size:** 12,361 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `RELEASE_NOTES_v0.5.0-beta.1.md`
- **Type:** documentation (.md); **size:** 3,092 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/brain-lock-windows.txt`
- **Type:** documentation (.txt); **size:** 64,402 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/build-windows.ps1`
- **Type:** source code / markup (.ps1); **size:** 4,813 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Assert-ExitOk
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/ci/check_msi.py`
- **Type:** source code / markup (.py); **size:** 12,348 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: _read_msiinfo, _read_msidll, read_tables, _long, install_paths, problems, pe_imports, runtime_imports, main, ok …
- **Imports:** __future__, re, shutil, struct, subprocess, sys, pathlib, ctypes, ctypes
- **Inline audit comment:** added

### `scripts/ci/fill_cask.py`
- **Type:** source code / markup (.py); **size:** 1,304 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: fill, main
- **Imports:** __future__, re, sys, pathlib
- **Inline audit comment:** added

### `scripts/ci/gate.py`
- **Type:** source code / markup (.py); **size:** 8,370 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: pins, tracked_text_files, leaks, conflict_problems, conflicts, workflow_problems, workflows, main
- **Imports:** __future__, argparse, re, subprocess, sys, tomllib, pathlib
- **Inline audit comment:** added

### `scripts/ci/release_files.py`
- **Type:** source code / markup (.py); **size:** 2,429 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: sha256, problems, main
- **Imports:** __future__, hashlib, sys, pathlib
- **Inline audit comment:** added

### `scripts/ci/requirements-tools.in`
- **Type:** other project file (.in); **size:** 372 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/ci/requirements-tools.txt`
- **Type:** documentation (.txt); **size:** 56,824 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/ci/test_tools.sh`
- **Type:** source code / markup (.sh); **size:** 1,158 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: check
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/ci/tools.sh`
- **Type:** source code / markup (.sh); **size:** 4,711 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: sha256_of, fetch, binary
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/dmg_brain.py`
- **Type:** source code / markup (.py); **size:** 32,281 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: log, sha256, fetch, _norm, _for_platform, pinned, parse_lock, check_lock, target_pins, check_target_lock …
- **Imports:** __future__, argparse, hashlib, json, os, plistlib, re, shutil, subprocess, sys, tarfile, pathlib
- **Inline audit comment:** added

### `scripts/run-freefall-windows.ps1`
- **Type:** source code / markup (.ps1); **size:** 775 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 3,938 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/freefall/__init__.py`
- **Type:** source code / markup (.py); **size:** 126 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/freefall/__main__.py`
- **Type:** source code / markup (.py); **size:** 56 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** freefall.cli
- **Inline audit comment:** added

### `src/freefall/_win32.py`
- **Type:** source code / markup (.py); **size:** 1,687 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: ensure_dpi_aware
- **Imports:** __future__, ctypes, sys
- **Inline audit comment:** added

### `src/freefall/accounts.py`
- **Type:** source code / markup (.py); **size:** 7,022 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AgentCLI; callables: _classify_codex, _classify_claude, _classify_exit, find, run_status, check, detect, summary
- **Imports:** __future__, json, os, signal, subprocess, threading, dataclasses, pathlib, typing, .providers
- **Inline audit comment:** added

### `src/freefall/act/__init__.py`
- **Type:** source code / markup (.py); **size:** 0 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/freefall/act/ax.py`
- **Type:** source code / markup (.py); **size:** 2,952 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AXElement; callables: _attr, _describe, element_chain, press, is_trusted, label
- **Imports:** __future__, dataclasses, ApplicationServices, ApplicationServices, ApplicationServices
- **Inline audit comment:** added

### `src/freefall/act/backend.py`
- **Type:** source code / markup (.py); **size:** 449 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: live_backend, make_input_backend
- **Imports:** __future__, sys, .quartz, .quartz, .windows
- **Inline audit comment:** added

### `src/freefall/act/events.py`
- **Type:** source code / markup (.py); **size:** 7,454 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: OSEvent, HeldState; callables: plan_events, release_all, describe, modifiers, flags, describe
- **Imports:** __future__, sys, dataclasses, ..commands, .keys, .mapping, .windows
- **Inline audit comment:** added

### `src/freefall/act/executor.py`
- **Type:** source code / markup (.py); **size:** 7,387 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: ExecResult, Executor; callables: type_refusal, __init__, execute, _post_events, release_all
- **Imports:** __future__, asyncio, copy, dataclasses, typing, ..clock, ..commands, ..safety.killswitch, ..types, .events, .mapping
- **Inline audit comment:** added

### `src/freefall/act/focus.py`
- **Type:** source code / markup (.py); **size:** 5,528 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FrontApp, MacFrontApp; callables: bring_to_front, make_front_app, front_pid, activate, open_app, bundle_id, app_name, _run, front_pid, activate …
- **Imports:** __future__, re, subprocess, sys, time, typing, AppKit
- **Inline audit comment:** added

### `src/freefall/act/interrupt.py`
- **Type:** source code / markup (.py); **size:** 5,304 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: UserInputMonitor; callables: __init__, handle, idle_for, _run, _run_quartz, start, stop, callback
- **Imports:** __future__, sys, threading, time, typing, ..safety.killswitch, .quartz, Quartz, .interrupt_win, Quartz, .interrupt_win
- **Inline audit comment:** added

### `src/freefall/act/interrupt_win.py`
- **Type:** source code / markup (.py); **size:** 6,328 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: KBDLLHOOKSTRUCT, MSLLHOOKSTRUCT; callables: key_event, mouse_event, _api, run_hook, stop_hook, keyboard_proc, mouse_proc
- **Imports:** __future__, ctypes, threading, ctypes, .._win32
- **Inline audit comment:** added

### `src/freefall/act/keys.py`
- **Type:** source code / markup (.py); **size:** 4,290 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: normalize_key, parse_combo, flags_for
- **Imports:** __future__, sys
- **Inline audit comment:** added

### `src/freefall/act/mapping.py`
- **Type:** source code / markup (.py); **size:** 1,941 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Mapping; callables: for_frame, to_global, to_shot, scale_delta
- **Imports:** __future__, dataclasses, ..types
- **Inline audit comment:** added

### `src/freefall/act/quartz.py`
- **Type:** source code / markup (.py); **size:** 6,844 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: QuartzBackend, DryRunBackend; callables: __init__, _tag, _post, _cursor, _mouse_types, _probe_char, _layout_table, character_stroke, post, __init__ …
- **Imports:** __future__, time, .events, Quartz, AppKit
- **Inline audit comment:** added

### `src/freefall/act/windows.py`
- **Type:** source code / markup (.py); **size:** 10,245 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: MOUSEINPUT, KEYBDINPUT, HARDWAREINPUT, _INPUTUNION, INPUT, WindowsBackend; callables: _mouse_input, _key_input, normalize_absolute, axis, __init__, _dispatch, _virtual_screen, _move_inputs, _vk_inputs, post
- **Imports:** __future__, ctypes, time, ctypes, .._win32, .events
- **Inline audit comment:** added

### `src/freefall/app_notes.py`
- **Type:** source code / markup (.py); **size:** 10,329 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: AppNotesError, AppNotes; callables: _lock_windows, _while_shared, app_key, shown_name_hint, _check_app, _check_line, __init__, in_data_dir, _read, all …
- **Imports:** __future__, json, os, tempfile, time, contextlib, pathlib, fcntl, msvcrt
- **Inline audit comment:** added

### `src/freefall/app_status.py`
- **Type:** source code / markup (.py); **size:** 5,295 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: status_path, installed_app, read_status, _age, report, check
- **Imports:** __future__, json, time, datetime, pathlib
- **Inline audit comment:** added

### `src/freefall/audio/__init__.py`
- **Type:** source code / markup (.py); **size:** 446 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .sources, .stt, .vad, .voice
- **Inline audit comment:** added

### `src/freefall/audio/early.py`
- **Type:** source code / markup (.py); **size:** 8,048 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: EarlyStats, EarlyTranscriber; callables: check_mode, early_enabled, _window_bytes, _level, feed, _start, take, cancel
- **Imports:** __future__, asyncio, time, collections.abc, dataclasses, .stt, .utterance, .vad
- **Inline audit comment:** added

### `src/freefall/audio/local_speech.py`
- **Type:** source code / markup (.py); **size:** 15,564 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: LocalSpeechError, LocalModel, Model, LocalTranscription; callables: is_local, models_root, model_dir, other_copies, python_supported, runtime_available, problem, downloaded, installed, install …
- **Imports:** __future__, asyncio, hashlib, importlib.metadata, os, shutil, sys, tempfile, threading, time, dataclasses, pathlib
- **Inline audit comment:** added

### `src/freefall/audio/sources.py`
- **Type:** source code / markup (.py); **size:** 4,332 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** callables: read_wav, write_wav, resample, wav_chunks, mic_chunks, cb
- **Imports:** __future__, array, asyncio, os, wave, pathlib, typing, sounddevice
- **Inline audit comment:** added

### `src/freefall/audio/stt.py`
- **Type:** source code / markup (.py); **size:** 17,377 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: MissingSTTKey, STT, OpenAITranscription, GeminiTranscription, LocalURLError, LocalWhisper, AudioTooLong, DeepSeekTranscription …; callables: normalize_language, language_name, missing_key, pcm_to_wav, loopback_url, probe_local, pcm_seconds, voice_stays_local, make_stt, __init__ …
- **Imports:** __future__, base64, io, ipaddress, math, re, time, wave, typing, httpx, ..config, ..providers._http
- **Inline audit comment:** added

### `src/freefall/audio/utterance.py`
- **Type:** source code / markup (.py); **size:** 3,921 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** callables: heard_speech, clean_transcript, _norm, is_stop
- **Imports:** __future__, re, unicodedata, .vad
- **Inline audit comment:** added

### `src/freefall/audio/vad.py`
- **Type:** source code / markup (.py); **size:** 5,934 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VADEvent, EnergyVAD; callables: rms_dbfs, _t, feed, utterance, _steady, flush
- **Imports:** __future__, array, math, dataclasses
- **Inline audit comment:** added

### `src/freefall/audio/voice.py`
- **Type:** source code / markup (.py); **size:** 10,205 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceEvent, TranscriptionFailed, VoiceDecisionFailed, VoicePipeline; callables: stt_failure_reason, _addressed, _emit, run, _final, partial, finish_utterance
- **Imports:** __future__, asyncio, re, time, dataclasses, typing, ..decide, ..decide.base, .early, .stt, .utterance, .vad
- **Inline audit comment:** added

### `src/freefall/bench_live.py`
- **Type:** source code / markup (.py); **size:** 30,858 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RunResult, GuardTripped, CountingDecider, Bench; callables: make_wav, read_wav, voiced_span, decision_cost, first_marks, assert_private, guard_watchdog, median, p95, spread …
- **Imports:** __future__, array, asyncio, json, math, shutil, statistics, struct, subprocess, tempfile, time, wave
- **Inline audit comment:** added

### `src/freefall/brain/__init__.py`
- **Type:** source code / markup (.py); **size:** 379 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .loop, .prompt
- **Inline audit comment:** added

### `src/freefall/brain/action_journal.py`
- **Type:** source code / markup (.py); **size:** 9,054 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: JournalEntry, ActionJournal, OscillationVerdict, OscillationDetector, CompletionAudioGate; callables: compute_inverse, __init__, record, pop_undo, peek_undo, clear, __len__, __init__, reset, observe …
- **Imports:** __future__, collections, dataclasses
- **Inline audit comment:** added

### `src/freefall/brain/loop.py`
- **Type:** source code / markup (.py); **size:** 133,362 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: BrainConfig, RunResult, Printer, FrameSource, CommandSink, Brain; callables: moves_focus, keeps_app, sends_keys, chord_keys, private_drive_shortcut, global_shortcut, same_app, _mono_to_session, timing_table, __init__ …
- **Imports:** __future__, asyncio, re, sys, time, contextlib, dataclasses, typing, ..console, ..act.events, ..act.executor, ..act.focus
- **Inline audit comment:** added

### `src/freefall/brain/planner.py`
- **Type:** source code / markup (.py); **size:** 2,894 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: TaskQueue, StepScratchpad; callables: split_compound_request, __init__, enqueue, dequeue, peek, clear, items, __len__, record_ok, record_no_effect …
- **Imports:** __future__, collections, dataclasses, re
- **Inline audit comment:** added

### `src/freefall/brain/prompt.py`
- **Type:** source code / markup (.py); **size:** 23,200 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: plain_note, _platform_prompt, _language_hint, _guide_prompt, system_prompt, build_context
- **Imports:** __future__, re, ..commands, ..platforms, ..types, ..audio.stt
- **Inline audit comment:** added

### `src/freefall/brain/stream_guard.py`
- **Type:** source code / markup (.py); **size:** 5,235 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: StreamGuard; callables: __init__, missing, feed, _drain, _emit, _stop
- **Imports:** __future__, ..providers.base
- **Inline audit comment:** added

### `src/freefall/capture/__init__.py`
- **Type:** source code / markup (.py); **size:** 277 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .gate, .ring
- **Inline audit comment:** added

### `src/freefall/capture/backends.py`
- **Type:** source code / markup (.py); **size:** 5,687 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: CaptureError, SCKBackend, MSSBackend; callables: _cgimage_to_pil, _wait, make_backend, handler, __init__, _content, _get_filter, grab, __init__, grab
- **Imports:** __future__, sys, threading, time, PIL, ..types, .gate, Quartz, ScreenCaptureKit, ScreenCaptureKit, ScreenCaptureKit, ScreenCaptureKit
- **Inline audit comment:** added

### `src/freefall/capture/capturer.py`
- **Type:** source code / markup (.py); **size:** 3,850 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: Capturer; callables: __init__, capture_once, _run, start, stop
- **Imports:** __future__, threading, time, typing, PIL, ..clock, ..types, .gate, .ring
- **Inline audit comment:** added

### `src/freefall/capture/displays.py`
- **Type:** source code / markup (.py); **size:** 2,441 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: _quartz, _list_displays_quartz, _cursor_position_quartz, list_displays, cursor_position, display_at, pick_display
- **Imports:** __future__, sys, ..types, Quartz, .displays_win, .displays_win
- **Inline audit comment:** added

### `src/freefall/capture/displays_win.py`
- **Type:** source code / markup (.py); **size:** 2,933 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: _MONITORINFOEXW; callables: _display_number, list_displays, cursor_position, collect
- **Imports:** __future__, ctypes, re, ctypes, .._win32, ..types
- **Inline audit comment:** added

### `src/freefall/capture/gate.py`
- **Type:** source code / markup (.py); **size:** 2,266 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: ChangeGate; callables: fit_size, downscale, encode_jpeg, thumbnail, diff_score, __init__, check
- **Imports:** __future__, io, PIL
- **Inline audit comment:** added

### `src/freefall/capture/ring.py`
- **Type:** source code / markup (.py); **size:** 6,518 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: FrameRing; callables: shows_after, __init__, push, notify, _take_waiters, _wake, latest, newest, seq, changed_after …
- **Imports:** __future__, asyncio, threading, collections, ..types
- **Inline audit comment:** added

### `src/freefall/catalog.py`
- **Type:** source code / markup (.py); **size:** 9,657 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: CatalogError, Model, Catalog; callables: _openrouter, _vercel, parse, tested_ids, catalog_url, fetch, cache_path, _valid_cached_model, _read_cache, _replace_cache …
- **Imports:** __future__, json, os, tempfile, time, dataclasses, datetime, pathlib, typing, httpx, .config
- **Inline audit comment:** added

### `src/freefall/cli.py`
- **Type:** source code / markup (.py); **size:** 81,184 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: _ExactArgs; callables: report_width, report_lines, print_report, _apply_key_envs, _config_from_args, _key_vendor, _vendor_has_key, _perm_checks_windows, _call_with_timeout, _perm_checks_macos …
- **Imports:** __future__, argparse, asyncio, errno, json, os, shutil, socket, sys, textwrap, time, contextlib
- **Inline audit comment:** added

### `src/freefall/clock.py`
- **Type:** source code / markup (.py); **size:** 3,558 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: SessionClock, ActionTiming; callables: ms, __init__, now, from_mono, wall, clocks, format, to_dict, f
- **Imports:** __future__, time, dataclasses
- **Inline audit comment:** added

### `src/freefall/commands.py`
- **Type:** source code / markup (.py); **size:** 28,760 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Command, Rejected, LineParser; callables: quote, element_name, element_role, element_describe, element_names, element_dialog, command_element, element_text, describe_command, _unquote …
- **Imports:** __future__, re, dataclasses, typing, ., .act.keys, .open_links
- **Inline audit comment:** added

### `src/freefall/config.py`
- **Type:** source code / markup (.py); **size:** 28,620 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: Config, ConfigError; callables: _is_loopback, ws_proxy, check_base_url, _checked, _checked_ollama, _apply, _coerce, _untrusted, _only_adds_exclusions, _service …
- **Imports:** __future__, ipaddress, math, os, sys, tomllib, dataclasses, pathlib, typing, urllib.parse, .safety.egress, .redact
- **Inline audit comment:** added

### `src/freefall/console.py`
- **Type:** source code / markup (.py); **size:** 1,756 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: display_width, truncate, pad
- **Imports:** __future__, unicodedata
- **Inline audit comment:** added

### `src/freefall/datadir.py`
- **Type:** source code / markup (.py); **size:** 5,891 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Store; callables: _human, _tree_size, _privacy, _writable, _notes_problem, _tasks_problem, _catalog_problem, stores, report
- **Imports:** __future__, json, os, re, sqlite3, stat, sys, tempfile, dataclasses, pathlib, .app_notes
- **Inline audit comment:** added

### `src/freefall/decide/__init__.py`
- **Type:** source code / markup (.py); **size:** 2,205 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: get_decider
- **Imports:** __future__, importlib, ..config, ..providers, .base
- **Inline audit comment:** added

### `src/freefall/decide/base.py`
- **Type:** source code / markup (.py); **size:** 4,423 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: MalformedDecision, Question, Answer, Decider; callables: addressed_to_agent, target, step_done, risk, needs_replan, decide
- **Imports:** __future__, dataclasses, typing, ..types
- **Inline audit comment:** added

### `src/freefall/decide/fake.py`
- **Type:** source code / markup (.py); **size:** 1,792 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FakeDecider; callables: create, __init__, decide
- **Imports:** __future__, asyncio, typing, ..types, .base, json, os
- **Inline audit comment:** added

### `src/freefall/decide/gemini_decisions.py`
- **Type:** source code / markup (.py); **size:** 8,519 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GeminiDecider; callables: _option_id, option_ids, question, request_input, rows, create, __init__, decide
- **Imports:** __future__, json, os, re, time, httpx, ..providers._http, .base, .structured
- **Inline audit comment:** added

### `src/freefall/decide/jev.py`
- **Type:** source code / markup (.py); **size:** 4,392 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: JevDecider; callables: systemone_questions, systemone_answers, create, __init__, decide
- **Imports:** base64, json, os, time, uuid, httpx, .structured
- **Inline audit comment:** added

### `src/freefall/decide/local.py`
- **Type:** source code / markup (.py); **size:** 13,171 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: LocalDecider; callables: normalize, strip_marks, readings, _match, risky, imperative, risk_level, create, decide
- **Imports:** __future__, re, unicodedata, time, typing, ..types, .base
- **Inline audit comment:** added

### `src/freefall/decide/nemotron.py`
- **Type:** source code / markup (.py); **size:** 2,676 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: NemotronDecider; callables: create, __init__, decide
- **Imports:** time, ..providers._http, .base, .jev, .structured
- **Inline audit comment:** added

### `src/freefall/decide/openai_decisions.py`
- **Type:** source code / markup (.py); **size:** 2,225 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAIDecisions; callables: question, create, __init__, decide
- **Imports:** os, time, httpx, ..providers._http, ..providers.openai_responses, .structured
- **Inline audit comment:** added

### `src/freefall/decide/structured.py`
- **Type:** source code / markup (.py); **size:** 5,640 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: StructuredDecider; callables: validate, levels, number, _field, _rows, answers, create, __init__, decide
- **Imports:** json, time, ..providers.base, .base, ..providers
- **Inline audit comment:** added

### `src/freefall/draw.py`
- **Type:** source code / markup (.py); **size:** 25,174 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Bad, DrawBudget; callables: asks_for_secret, strip_links, unquote, tokens, _quoted, _number, _text, _options, parse, base_verb …
- **Imports:** __future__, re, dataclasses, typing, .commands, .commands, .commands, .commands
- **Inline audit comment:** added

### `src/freefall/elements.py`
- **Type:** source code / markup (.py); **size:** 10,207 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: ElementTable, ElementStore; callables: _printable_chars, _clean_text, _int, parse_table, get, __len__, fits, lines, state_text, __init__ …
- **Imports:** __future__, asyncio, time, unicodedata, collections.abc, dataclasses, typing, .commands
- **Inline audit comment:** added

### `src/freefall/first_model.py`
- **Type:** source code / markup (.py); **size:** 5,687 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: picks, _pick, _short, unsafe, default_model, default_spec, measured_safe_order, vision_model, pick
- **Imports:** __future__, json, functools, importlib, typing
- **Inline audit comment:** added

### `src/freefall/instant.py`
- **Type:** source code / markup (.py); **size:** 25,372 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: InstantError, Intent; callables: is_browser, _shortcut_keys, _win_os_keys, _quoted, match, _scaled, plan, pointer_in_frame
- **Imports:** __future__, math, re, unicodedata, dataclasses, .act.keys, .platforms, .commands, .commands, .open_links
- **Inline audit comment:** added

### `src/freefall/live/__init__.py`
- **Type:** source code / markup (.py); **size:** 2,092 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: make_backend, fallbacks
- **Imports:** __future__, importlib, ..config, .agent, .base, .resolve
- **Inline audit comment:** added

### `src/freefall/live/agent.py`
- **Type:** source code / markup (.py); **size:** 39,439 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: LiveMetrics, LiveAgent; callables: voiced, diff_box, _escaped, _trailing_group, act_denied, act_failed, __init__, _audio_gate, start, close …
- **Imports:** __future__, asyncio, json, re, sys, time, dataclasses, io, typing, PIL, .., ..audio.utterance
- **Inline audit comment:** added

### `src/freefall/live/base.py`
- **Type:** source code / markup (.py); **size:** 4,769 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Usage, LiveEvent, LiveBackend; callables: resample_pcm16, add, cost, total, connect, send_audio, send_frame, send_text, send_tool_result, events …
- **Imports:** __future__, dataclasses, typing, ..types, array
- **Inline audit comment:** added

### `src/freefall/live/fake.py`
- **Type:** source code / markup (.py); **size:** 4,103 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FakeLiveBackend; callables: create, __init__, connect, send_audio, _respond, send_frame, send_text, send_tool_result, events, close
- **Imports:** __future__, asyncio, typing, ..types, .agent, .base
- **Inline audit comment:** added

### `src/freefall/live/gemini.py`
- **Type:** source code / markup (.py); **size:** 7,897 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GeminiLiveBackend; callables: usage_from, create, __init__, connect, reconnects, idle_s, send_audio, send_frame, send_text, send_tool_result …
- **Imports:** __future__, base64, typing, ..providers.gemini_live, ..types, .base
- **Inline audit comment:** added

### `src/freefall/live/interactions.py`
- **Type:** source code / markup (.py); **size:** 18,352 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: GeminiInteractionsBackend; callables: ws_url, create_event, fit_frame, usage_from, create, __init__, text_turns, full_duplex, idle_s, _open …
- **Imports:** __future__, asyncio, base64, json, ssl, time, io, typing, certifi, websockets.asyncio.client, websockets.exceptions, ..config
- **Inline audit comment:** added

### `src/freefall/live/openai.py`
- **Type:** source code / markup (.py); **size:** 10,212 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAIRealtimeBackend; callables: usage_from, create, __init__, url, session_update, connect, _send, send_audio, image_content, send_frame …
- **Imports:** __future__, asyncio, base64, json, ssl, typing, urllib.parse, certifi, websockets.asyncio.client, websockets.exceptions, ..config, ..providers.base
- **Inline audit comment:** added

### `src/freefall/live/qwen.py`
- **Type:** source code / markup (.py); **size:** 2,949 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: QwenOmniBackend; callables: create, url, session_update, send_audio, send_frame
- **Imports:** __future__, base64, ..types, .openai, .base
- **Inline audit comment:** added

### `src/freefall/live/resolve.py`
- **Type:** source code / markup (.py); **size:** 13,823 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Found, ProviderGrounder, Resolver; callables: words, candidate_text, describe, score_candidate, match_ax, as_dict, __init__, locate, __init__, _found …
- **Imports:** __future__, asyncio, re, time, dataclasses, typing, ..capture.ring, ..commands, ..elements, ..providers.base, ..types, ..providers
- **Inline audit comment:** added

### `src/freefall/mcp/__init__.py`
- **Type:** source code / markup (.py); **size:** 8,756 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LocalHTTP, Decision, Bridge; callables: build, run, streamable_http_app, __init__, close, _open_windows, call, lifespan, freefall_observe, freefall_run_task …
- **Imports:** asyncio, hmac, json, os, sys, contextlib, pathlib, typing, mcp.server.fastmcp, mcp.server.fastmcp.server, mcp.types, starlette.responses
- **Inline audit comment:** added

### `src/freefall/model_picks.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 3,287 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/freefall/open_links.py`
- **Type:** source code / markup (.py); **size:** 2,651 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: instant_link, link_error
- **Imports:** __future__, re, urllib.parse, .tlds
- **Inline audit comment:** added

### `src/freefall/platforms.py`
- **Type:** source code / markup (.py); **size:** 929 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: local_platform, resolve_platform
- **Imports:** __future__, sys
- **Inline audit comment:** added

### `src/freefall/point/__init__.py`
- **Type:** source code / markup (.py); **size:** 2,809 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Pointer; callables: pointer_url, guard_for, get_pointer, point
- **Imports:** __future__, collections.abc, typing, ..config, .dexter, ..privacy, ..
- **Inline audit comment:** added

### `src/freefall/point/dexter.py`
- **Type:** source code / markup (.py); **size:** 21,500 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: PointerError, PointResult, _Steps, DexterPointer; callables: check_url, is_loopback, probe, cleartext_remote, lit_bbox, _cursor_px, summary, due, requested, take …
- **Imports:** __future__, asyncio, ipaddress, time, uuid, collections, collections.abc, dataclasses, io, urllib.parse, PIL, ..config
- **Inline audit comment:** added

### `src/freefall/point/gestures.py`
- **Type:** source code / markup (.py); **size:** 4,902 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Gesture, Lane; callables: classify, to_px, presses_twice, held, lines
- **Imports:** __future__, dataclasses, .wire
- **Inline audit comment:** added

### `src/freefall/point/wire.py`
- **Type:** source code / markup (.py); **size:** 7,558 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: WireError, Rect, ServerConfig, Actions; callables: pack, config, view, warmup, session, instruction, obs, keepalive, _field, _int …
- **Imports:** __future__, math, re, dataclasses, typing, msgpack
- **Inline audit comment:** added

### `src/freefall/privacy.py`
- **Type:** source code / markup (.py); **size:** 6,634 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: FrameGuard; callables: lit_outside, box_around, lit_outside_rects, _lit_outside_rects, _rects, check, __init__, held_too_long, learn, __call__
- **Imports:** __future__, time, io, PIL
- **Inline audit comment:** added

### `src/freefall/providers/__init__.py`
- **Type:** source code / markup (.py); **size:** 2,908 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: instantiate, get_provider
- **Imports:** __future__, importlib, inspect, typing, ..config, .base
- **Inline audit comment:** added

### `src/freefall/providers/_http.py`
- **Type:** source code / markup (.py); **size:** 7,577 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: timeout_for, _origin, client, aclose_all, _safe_error_text, _sse_data, model_not_found_hint, sse_json, post_json
- **Imports:** __future__, asyncio, json, typing, httpx, ..config, ..redact, .base
- **Inline audit comment:** added

### `src/freefall/providers/anthropic.py`
- **Type:** source code / markup (.py); **size:** 3,842 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: AnthropicProvider; callables: build_payload, create, __init__, stream
- **Imports:** __future__, typing, ._http, .base
- **Inline audit comment:** added

### `src/freefall/providers/base.py`
- **Type:** source code / markup (.py); **size:** 7,571 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Delta, ProviderError, StreamTiming, Provider; callables: parse_retry_after, _chain, _status, _network, blip_delay, next_step, unreadable_reply, __new__, __init__, mark_headers …
- **Imports:** __future__, math, re, time, dataclasses, typing, ..types, httpx, ..redact
- **Inline audit comment:** added

### `src/freefall/providers/chatgpt.py`
- **Type:** source code / markup (.py); **size:** 40,090 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Transport, ProcessTransport, CodexClient, ChatGPTProvider; callables: codex_error, _candidate_dirs, ownership_issue, _safe_owner, trusted_executable, _path_dirs, find_codex, child_env, _run, login_status …
- **Imports:** __future__, asyncio, atexit, json, os, re, subprocess, collections, glob, pathlib, typing, ..
- **Inline audit comment:** added

### `src/freefall/providers/deepseek.py`
- **Type:** source code / markup (.py); **size:** 1,470 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: DeepSeekProvider; callables: create, __init__, headers, payload
- **Imports:** __future__, typing, ..commands, .base, .openai_compatible
- **Inline audit comment:** added

### `src/freefall/providers/fake.py`
- **Type:** source code / markup (.py); **size:** 6,162 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: FakeProvider; callables: _demo_script, unreliable, create, __init__, stream
- **Imports:** __future__, asyncio, typing, .base, random, os, pathlib
- **Inline audit comment:** added

### `src/freefall/providers/gemini.py`
- **Type:** source code / markup (.py); **size:** 7,341 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GeminiProvider; callables: default_thinking, output_budget, build_payload, _drop_thinking_for_retry, create, __init__, stream
- **Imports:** __future__, re, typing, ..redact, ._http, .base
- **Inline audit comment:** added

### `src/freefall/providers/gemini_computer_use.py`
- **Type:** source code / markup (.py); **size:** 23,503 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GeminiComputerUseProvider; callables: quote_arg, format_say, denormalize_coord, denormalize_point, denormalize_magnitude, normalize_gemini_key, _extract_xy, _unsupported_say, action_to_lines, build_payload …
- **Imports:** __future__, math, sys, typing, ..act.keys, ..commands, ._http, .gemini, .base, .gemini
- **Inline audit comment:** added

### `src/freefall/providers/gemini_live.py`
- **Type:** source code / markup (.py); **size:** 32,827 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: LiveSessionConfig, LiveSessionState, GeminiLiveSession, GeminiLiveProvider; callables: build_ws_url, _decode_ws_message, build_setup_message, create, clamped_min_frame_interval, valid_handle, __init__, __aenter__, __aexit__, connect …
- **Imports:** __future__, asyncio, base64, json, ssl, time, dataclasses, typing, urllib.parse, certifi, websockets.asyncio.client, websockets.exceptions
- **Inline audit comment:** added

### `src/freefall/providers/openai_compatible.py`
- **Type:** source code / markup (.py); **size:** 5,442 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAICompatibleProvider; callables: build_payload, is_ollama, create, __init__, headers, payload, stream
- **Imports:** __future__, typing, urllib.parse, ..commands, ..config, ..redact, ._http, .base
- **Inline audit comment:** added

### `src/freefall/providers/openai_realtime.py`
- **Type:** source code / markup (.py); **size:** 4,753 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAIRealtime; callables: create, __init__, stream, send
- **Imports:** asyncio, base64, json, os, ssl, dataclasses, urllib.parse, certifi, websockets.asyncio.client, ..config, .base, .openai_responses
- **Inline audit comment:** added

### `src/freefall/providers/openai_responses.py`
- **Type:** source code / markup (.py); **size:** 5,257 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAIResponses; callables: image_part, inputs, _event_reason, create, __init__, stream
- **Imports:** base64, json, os, dataclasses, httpx, ._http, .base
- **Inline audit comment:** added

### `src/freefall/providers/openrouter.py`
- **Type:** source code / markup (.py); **size:** 3,549 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenRouterProvider; callables: reasoning_mandatory, list_models, create, headers, payload, stream
- **Imports:** __future__, typing, .base, .openai_compatible, ._http
- **Inline audit comment:** added

### `src/freefall/providers/vercel.py`
- **Type:** source code / markup (.py); **size:** 5,505 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: VercelProvider; callables: _arg, tool_call_line, create, headers, request, stream
- **Imports:** __future__, json, typing, ..commands, ..redact, ._http, .base, .openai_compatible
- **Inline audit comment:** added

### `src/freefall/redact.py`
- **Type:** source code / markup (.py); **size:** 14,677 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: _scrub_url_credentials, remember_env, _secret_env_names, configured_secrets, proxy_passwords, redact, _looks_random, _looks_base64, _is_support_id, _scrub_keyish …
- **Imports:** __future__, os, re, .config, urllib.request, urllib.parse, urllib.parse
- **Inline audit comment:** added

### `src/freefall/safety/__init__.py`
- **Type:** source code / markup (.py); **size:** 244 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .gate, .killswitch
- **Inline audit comment:** added

### `src/freefall/safety/acting.py`
- **Type:** source code / markup (.py); **size:** 3,406 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: AgentActing, LockUnavailable; callables: lock_path, _try_lock, acting, __init__, __init__
- **Imports:** __future__, os, contextlib, pathlib, typing, fcntl, msvcrt
- **Inline audit comment:** added

### `src/freefall/safety/egress.py`
- **Type:** source code / markup (.py); **size:** 6,778 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: _loopback_server, is_local, stt_is_local, keep_local, keep_unnamed_local, _same, configured, check
- **Imports:** __future__, urllib.parse, ..config, ..audio, ..audio.stt
- **Inline audit comment:** added

### `src/freefall/safety/gate.py`
- **Type:** source code / markup (.py); **size:** 113,442 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: TypedLine, Verdict, SafetyGate; callables: windows_deny_v1, _windows_search, _prose_word_before_start, prose_start, windows_asks, _win_last, _win_valued, _win_switches, _ps_built_name, normalize_windows_for_deny …
- **Imports:** __future__, asyncio, bisect, math, re, time, unicodedata, dataclasses, typing, ..commands, ..decide, ..decide.base
- **Inline audit comment:** added

### `src/freefall/safety/killswitch.py`
- **Type:** source code / markup (.py); **size:** 957 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: KillSwitch; callables: __init__, on_escape, trigger, stopped
- **Imports:** __future__, threading
- **Inline audit comment:** added

### `src/freefall/safety/terminal.py`
- **Type:** source code / markup (.py); **size:** 1,571 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: discard_typeahead, ask_line
- **Imports:** __future__, sys, termios, msvcrt
- **Inline audit comment:** added

### `src/freefall/server/__init__.py`
- **Type:** source code / markup (.py); **size:** 12,613 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Hub, _WindowsControl, _ProbeFilter; callables: socket_path, take_owner_token, owner_proof, _valid_nonce, _task_id_start, _start_windows_control, ws_logger, serve, __init__, owner_only …
- **Imports:** asyncio, functools, hashlib, hmac, itertools, json, logging, os, secrets, struct, sys, tempfile
- **Inline audit comment:** added

### `src/freefall/server/dispatch.py`
- **Type:** source code / markup (.py); **size:** 32,907 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: WireGate, DryRunOnly, MissingKey, WireSink, SessionBrain; callables: target, type_too_long, crop_png, stale, _reported_name, scripted, _cmd_serial, recoverable, client_to_session, pixels …
- **Imports:** base64, math, os, uuid, contextlib, io, PIL, .., ..act.quartz, ..act.executor, ..brain.loop, ..clock
- **Inline audit comment:** added

### `src/freefall/server/routines.py`
- **Type:** source code / markup (.py); **size:** 6,877 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: _key, catalog, match, replay, _halted, _stopped, _replay, handoff
- **Imports:** __future__, ..brain.loop, ..clock, ..tasks.routines, .dispatch
- **Inline audit comment:** added

### `src/freefall/server/session.py`
- **Type:** source code / markup (.py); **size:** 89,062 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LiveStartError, NoModel, Session; callables: memory_hint, history_hint, insert_text, _fit, _transcription_error, _point, log, slow_local_hint, with_hint, timed_out …
- **Imports:** asyncio, json, math, struct, sys, time, unicodedata, uuid, collections, contextlib, dataclasses, io
- **Inline audit comment:** added

### `src/freefall/tasks/__init__.py`
- **Type:** source code / markup (.py); **size:** 6,539 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Task, TaskStore; callables: __init__, close, _row, add, _deactivate, activate, done, get, active, list …
- **Imports:** __future__, sqlite3, time, collections.abc, dataclasses, pathlib
- **Inline audit comment:** added

### `src/freefall/tasks/routines.py`
- **Type:** source code / markup (.py); **size:** 8,244 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: RoutineError, Step, Routine, Recording; callables: _public_line, _search_field, _word, _valid_goal, payload, read, resolve, payload, read, acknowledge …
- **Imports:** __future__, dataclasses, typing, ..commands, ..decide.local, ..elements, ..redact, ..safety.gate
- **Inline audit comment:** added

### `src/freefall/telemetry.py`
- **Type:** source code / markup (.py); **size:** 3,653 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Telemetry, RunRecordError; callables: iter_run, read_run, __init__, event, close, __init__
- **Imports:** __future__, json, os, time, uuid, codecs, collections.abc, pathlib, typing, .clock
- **Inline audit comment:** added

### `src/freefall/tested_models.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 242 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/freefall/tlds.py`
- **Type:** source code / markup (.py); **size:** 7,944 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/freefall/types.py`
- **Type:** source code / markup (.py); **size:** 1,932 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: Message, DisplayGeometry, Frame, ToolSpec; callables: mime, b64, data_url
- **Imports:** __future__, base64, dataclasses, typing
- **Inline audit comment:** added

### `src/freefall/update.py`
- **Type:** source code / markup (.py); **size:** 24,926 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: UpdateError, Feed, Asset, Manifest, Found; callables: default_feed, _tls_context, _open, _network_words, fetch, parse_version, tag_version, platform_id, load_keys, verify_signature …
- **Imports:** __future__, base64, binascii, hashlib, http.client, ipaddress, json, os, re, ssl, sys, tempfile
- **Inline audit comment:** added

### `src/freefall/update_keys.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 32 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/bench/everyday_requests/everyday_cases.py`
- **Type:** test / benchmark (.py); **size:** 6,508 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Outcome, Case; callables: _done, _instant, _first, press_7, scroll_down, scroll_down_still_page, calculator_sum, safari_and_mail, switch_to_safari, reload_declined …
- **Imports:** __future__, dataclasses, typing, everyday_mac
- **Inline audit comment:** added

### `tests/bench/everyday_requests/everyday_mac.py`
- **Type:** test / benchmark (.py); **size:** 7,043 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeMac; callables: _calculate, __post_init__, state, jpeg, _app, _keys_to, _calc_key, _text, run
- **Imports:** __future__, hashlib, re, shlex, dataclasses, io, PIL
- **Inline audit comment:** added

### `tests/bench/everyday_requests/test_everyday_requests.py`
- **Type:** test / benchmark (.py); **size:** 7,658 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: StubModel; callables: _send, run_case, test_everyday_request_first_try, test_ten_requests_and_their_sources, test_first_try_score, __init__, stream, now, show, loop
- **Imports:** __future__, asyncio, json, time, pytest, everyday_cases, everyday_mac, brain_host, freefall.config, freefall.server, freefall.server.session, ws_test_server
- **Inline audit comment:** added

### `tests/brain_host.py`
- **Type:** test / benchmark (.py); **size:** 2,026 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: as_brain_host, pinned, reads_windows_keys
- **Imports:** __future__, sys, types, freefall.act.keys, freefall.brain.prompt, freefall.platforms, freefall.act.keys, freefall.act.keys
- **Inline audit comment:** added

### `tests/coarse_clock.py`
- **Type:** test / benchmark (.py); **size:** 944 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: as_windows_clock
- **Imports:** __future__, math, time
- **Inline audit comment:** added

### `tests/codex_stub.py`
- **Type:** test / benchmark (.py); **size:** 13,011 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: log, out, read, servers, split_flags, cli, locked_down, serve
- **Imports:** json, os, sys, time
- **Inline audit comment:** added

### `tests/conftest.py`
- **Type:** test / benchmark (.py); **size:** 9,820 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: pytest_collection_modifyitems, _no_real_speech_models, _acting_lock_per_test, _no_installed_freefall_app, _tests_do_not_depend_on_the_host, always_asks, combo, checked
- **Imports:** __future__, sys, pytest, freefall.safety, freefall, brain_host, freefall.safety, freefall.safety.gate
- **Inline audit comment:** added

### `tests/fake_github.py`
- **Type:** test / benchmark (.py); **size:** 8,484 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeGitHub, Handler; callables: keygen, sign, keys_json, manifest_for, write_release, main, __init__, __enter__, __exit__, log_message …
- **Imports:** __future__, argparse, base64, hashlib, json, sys, threading, time, http.server, pathlib, urllib.parse, freefall.update
- **Inline audit comment:** added

### `tests/fixtures/voice-bench/answer.wav`
- **Type:** test / benchmark (.wav); **size:** 47,642 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/click.wav`
- **Type:** test / benchmark (.wav); **size:** 42,300 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/find.wav`
- **Type:** test / benchmark (.wav); **size:** 40,662 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/pause.wav`
- **Type:** test / benchmark (.wav); **size:** 73,662 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/scroll.wav`
- **Type:** test / benchmark (.wav); **size:** 30,194 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/search.wav`
- **Type:** test / benchmark (.wav); **size:** 32,794 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice-bench/trailing.wav`
- **Type:** test / benchmark (.wav); **size:** 66,974 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/ar_open_type.wav`
- **Type:** test / benchmark (.wav); **size:** 108,118 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/ar_stop.wav`
- **Type:** test / benchmark (.wav); **size:** 27,758 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/cough.wav`
- **Type:** test / benchmark (.wav); **size:** 43,244 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/en_fast.wav`
- **Type:** test / benchmark (.wav); **size:** 32,128 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/en_open_type.wav`
- **Type:** test / benchmark (.wav); **size:** 74,098 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/en_stop.wav`
- **Type:** test / benchmark (.wav); **size:** 20,906 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/fr_open_type.wav`
- **Type:** test / benchmark (.wav); **size:** 58,264 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/fr_stop.wav`
- **Type:** test / benchmark (.wav); **size:** 21,100 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/voice/silence.wav`
- **Type:** test / benchmark (.wav); **size:** 48,044 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/test_accounts.py`
- **Type:** test / benchmark (.py); **size:** 5,547 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: home, fake, by_id, only, detect, test_signed_in_signed_out_and_missing, test_missing_cli, test_every_status_command, test_a_hanging_cli_times_out_without_holding_up_the_others, test_the_child_gets_no_keys …
- **Imports:** __future__, stat, sys, time, pathlib, pytest, freefall, freefall.cli
- **Inline audit comment:** added

### `tests/test_accounts_timeout.py`
- **Type:** test / benchmark (.py); **size:** 1,471 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeProc; callables: _sleeper, test_run_status_stops_a_timed_out_child, test_run_status_falls_back_to_kill_without_killpg, test_run_status_kills_the_process_when_killpg_is_missing, communicate, kill
- **Imports:** __future__, os, subprocess, sys, time, freefall
- **Inline audit comment:** added

### `tests/test_act.py`
- **Type:** test / benchmark (.py); **size:** 12,003 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Failing, StopDuringTyping, Tagged, EscTwice; callables: _mac_brain, test_failed_chord_releases_only_posted_keys, test_layout_key_up_uses_original_code, test_parse_combo_plus_and_safety, test_layout_shifted_and_option_punctuation, test_retina_mapping_to_points, test_secondary_display_with_negative_origin, test_mapping_from_frame, plan, test_click_double_and_buttons …
- **Imports:** asyncio, pytest, freefall.act.events, freefall.act.executor, freefall.act.interrupt, freefall.act.keys, freefall.act.mapping, freefall.act.quartz, freefall.clock, freefall.commands, freefall.safety.killswitch, freefall.types
- **Inline audit comment:** added

### `tests/test_acting_lock.py`
- **Type:** test / benchmark (.py); **size:** 5,472 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_second_holder_is_refused_and_the_lock_is_let_go, test_another_process_holds_it_until_it_dies, test_the_lock_is_fixed_per_user_not_per_data_dir, test_a_live_run_refuses_while_another_agent_acts, test_a_live_run_holds_the_lock_while_it_acts, test_dry_run_and_guide_do_not_take_it, test_an_unwritable_home_refuses_with_a_plain_message, test_insert_says_another_agent_is_acting, test_a_routine_replay_takes_it_before_it_dispatches, test_the_cli_says_why_it_refused …
- **Imports:** asyncio, os, subprocess, sys, pathlib, pytest, freefall, freefall.safety, freefall.safety.acting, test_brain, test_server, types
- **Inline audit comment:** added

### `tests/test_app_notes.py`
- **Type:** test / benchmark (.py); **size:** 21,654 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeMsvcrt; callables: store, context_with, test_notes_are_saved_per_app_and_found_by_name, test_notes_never_reach_a_different_app_with_a_similar_name, test_remove_and_clear, test_removing_the_last_app_deletes_the_file, test_caps_on_apps_lines_and_length, test_empty_or_multiline_notes_and_bad_app_names_are_refused, test_a_hand_edited_file_is_trimmed_to_the_caps, test_a_broken_file_means_no_notes_and_is_never_overwritten …
- **Imports:** asyncio, json, sys, pytest, freefall.app_notes, freefall.brain.prompt, freefall.cli, freefall.config, freefall.server.session, freefall.types, test_brain, json
- **Inline audit comment:** added

### `tests/test_app_provider.py`
- **Type:** test / benchmark (.py); **size:** 7,309 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _no_provider_env, config_file, test_the_model_in_a_minimal_config_wins_over_the_app_default, test_a_config_without_a_provider_uses_the_app_choice, test_the_environment_counts_as_the_users_choice, test_a_config_model_on_another_service_does_not_replace_the_app_choice, test_an_explicit_provider_flag_wins_over_both, test_serve_prints_which_model_it_uses, test_a_404_names_the_model_and_where_it_is_set, test_other_errors_get_no_model_hint …
- **Imports:** asyncio, httpx, pytest, freefall.cli, freefall.config, freefall.providers, freefall.providers.base, freefall.providers.openai_compatible
- **Inline audit comment:** added

### `tests/test_app_status.py`
- **Type:** test / benchmark (.py); **size:** 8,401 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: status, write, test_all_allowed_reports_ok_and_no_fix, test_missing_grants_name_freefall_not_the_terminal, test_talk_shortcut_problem_is_a_fix, test_mic_not_asked_is_not_a_problem, test_installed_app_without_a_check_says_to_open_it_once, test_no_app_and_no_check_is_cli_only, test_unreadable_or_foreign_files_are_ignored, test_check_reads_the_file_from_home …
- **Imports:** json, sys, pathlib, unittest.mock, pytest, freefall, freefall.config, freefall.capture
- **Inline audit comment:** added

### `tests/test_audio_cli.py`
- **Type:** test / benchmark (.py); **size:** 15,865 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Broken; callables: tone, silence, test_vad_finds_one_utterance, test_vad_wav_hangover_uses_actual_samples, test_vad_counts_partial_milliseconds_at_thresholds, test_vad_flush_timestamp_includes_idle_samples, test_wav_roundtrip_and_resample, voice_home, play_voice_file, test_voice_file_home_paths …
- **Imports:** array, asyncio, json, math, os, pytest, freefall.audio, freefall.audio.sources, freefall.cli, freefall.decide.fake, types, freefall
- **Inline audit comment:** added

### `tests/test_audio_resample.py`
- **Type:** test / benchmark (.py); **size:** 1,087 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_downsample_pcm16_prefixes, test_downsample_rejects_incomplete_pcm16
- **Imports:** array, pytest, freefall.audio.sources
- **Inline audit comment:** added

### `tests/test_background_open_note.py`
- **Type:** test / benchmark (.py); **size:** 5,329 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner; callables: jpeg, send, run, test_background_open_says_the_app_stays_behind_and_keys_go_to_it, test_no_note_when_the_open_does_not_leave_an_app_behind, __init__, stream, frame
- **Imports:** __future__, asyncio, json, io, pytest, PIL, brain_host, freefall.config, freefall.server, freefall.server.session, ws_test_server
- **Inline audit comment:** added

### `tests/test_background_recovery.py`
- **Type:** test / benchmark (.py); **size:** 20,853 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner; callables: planner, refuse, test_no_target_app_in_background_is_feedback_and_the_planner_recovers, test_background_focus_refusal_reaches_the_planner_with_its_reason, test_refusal_gets_a_retry_even_if_early_step_done_would_pass, test_refusals_in_a_row_are_capped, test_everything_else_still_stops_the_task, test_recoverable_table_and_prompts, run_tasks, test_a_follow_up_task_sees_what_was_asked_and_done_before …
- **Imports:** asyncio, pytest, freefall.brain.prompt, freefall.decide.fake, freefall.providers.fake, freefall.server.dispatch, freefall.server.session, brain_host, test_server, base64, io, PIL
- **Inline audit comment:** added

### `tests/test_bench_client.py`
- **Type:** test / benchmark (.py); **size:** 1,621 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Hub; callables: test_client_up_closes_the_log_and_reaps_the_child_when_it_never_connects, tracking_open, tracking_exec, fast_sleep, scenario
- **Imports:** asyncio, sys, pathlib, pytest, freefall.bench_live, freefall.config
- **Inline audit comment:** added

### `tests/test_bench_client_startup.py`
- **Type:** test / benchmark (.py); **size:** 2,129 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bench, test_failed_launch_closes_the_log, connected, test_interrupted_first_frame_reaps_the_client, test_first_frame_hands_the_running_client_and_log_to_the_caller, launch
- **Imports:** asyncio, unittest.mock, pytest, freefall.bench_live, freefall.config
- **Inline audit comment:** added

### `tests/test_bench_live.py`
- **Type:** test / benchmark (.py); **size:** 12,861 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: StubProcess, NativeClientSelected, FakeBench, FakeBench; callables: make_bench, test_read_wav_preserves_speech_timing_at_wire_rate, test_calibration_uses_target_crop_only_for_scripts, test_calibration_does_not_act_without_valid_lookup, test_calibration_reports_failed_fixture_preparation, test_calibration_requires_fixture_readback_even_after_zero_exit, test_bench_picks_bundled_native_client_or_override, run, test_p95_is_nearest_rank_and_skips_missing_values, test_first_action_marks_split_where_the_time_went …
- **Imports:** asyncio, pathlib, unittest.mock, pytest, freefall, freefall.audio.sources, freefall.commands, freefall.config, freefall.cli, json, freefall.cli, freefall.cli
- **Inline audit comment:** added

### `tests/test_bench_speed.py`
- **Type:** test / benchmark (.py); **size:** 7,196 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bench, free_port, args, test_every_scenario_has_its_fixture_and_speech_ends_inside_it, test_silence_has_no_speech_end, test_replay_covers_every_fixture_a_fan_and_a_cough, test_table_reports_p50_p95_and_success, test_trace_runs_offline_through_the_real_wire, test_codex_stub_planner_runs_a_task_with_its_start_up_delay, test_a_busy_screen_counts_frames_and_skips_uploads_the_table_answers
- **Imports:** __future__, asyncio, importlib.util, os, socket, sys, pathlib, types, pytest, coarse_clock, freefall.server, freefall.server
- **Inline audit comment:** added

### `tests/test_bench_voiced_boundaries.py`
- **Type:** test / benchmark (.py); **size:** 341 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_voiced_span_ends_at_the_last_sample_of_a_short_frame
- **Imports:** struct, pytest, freefall.bench_live
- **Inline audit comment:** added

### `tests/test_brain.py`
- **Type:** test / benchmark (.py); **size:** 24,546 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TimeoutDecider, NoProbability; callables: make, test_lines_after_a_rejected_line_never_run, test_a_rejected_line_stops_the_rest_of_its_reply_but_not_the_run, test_target_decider_sees_the_newest_frame, test_commands_dispatch_while_model_is_still_streaming, test_lines_after_done_never_run, test_cancelled_run_releases_held_input, test_context_carries_held_modifiers_and_confirmed_commands, test_rejected_lines_feed_back_and_risky_commands_are_flagged, test_live_mode_denies_unconfirmed_risky_action …
- **Imports:** asyncio, unittest.mock, freefall.act.ax, freefall.act.executor, freefall.act.quartz, freefall.brain, freefall.capture.ring, freefall.clock, freefall.decide.fake, freefall.providers.fake, freefall.safety.gate, freefall.safety.killswitch
- **Inline audit comment:** added

### `tests/test_bundle_signing.py`
- **Type:** test / benchmark (.py); **size:** 5,447 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sign_choice, listing, test_the_stable_identity_choice, test_an_identity_name_is_never_run_as_shell, test_a_bad_signing_mode_is_refused_before_anything_runs, make_dry, test_make_app_is_stable_and_make_app_adhoc_undoes_it, test_a_source_install_defaults_to_stable_and_the_dmg_never_does, test_the_build_output_says_what_it_did_and_how_to_undo_it
- **Imports:** re, shutil, subprocess, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_canary_language.py`
- **Type:** test / benchmark (.py); **size:** 2,218 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: runtime, recognize, test_canary_uses_supported_language_or_system_default, test_preloaded_model_does_not_keep_another_requests_language, test_auto_detecting_models_keep_their_own_language_detection
- **Imports:** asyncio, sys, unittest.mock, pytest, freefall.audio, freefall.audio.stt, freefall.config
- **Inline audit comment:** added

### `tests/test_catalog_cache_rows.py`
- **Type:** test / benchmark (.py); **size:** 2,179 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: saved, test_bad_cache_is_refreshed_and_repaired, test_bad_capability_flags_are_not_an_offline_fallback, test_valid_empty_catalog_is_still_a_cache_hit, fetch
- **Imports:** json, httpx, pytest, freefall, freefall.config
- **Inline audit comment:** added

### `tests/test_catalog_tested_metadata.py`
- **Type:** test / benchmark (.py); **size:** 891 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_tested_metadata_never_crashes_catalog_or_marks_arbitrary_values
- **Imports:** json, httpx, pytest, freefall, freefall.config
- **Inline audit comment:** added

### `tests/test_catalog_writes.py`
- **Type:** test / benchmark (.py); **size:** 3,724 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: refresh, test_overlapping_refreshes_publish_only_complete_files, test_transient_windows_lock_retries_publication_without_refetching, test_blocked_replace_preserves_the_last_copy_and_cleans_up, test_models_cli_can_list_models_without_a_writable_cache, overlap, busy_once, locked
- **Imports:** json, os, pathlib, httpx, pytest, freefall, freefall.cli, freefall.config
- **Inline audit comment:** added

### `tests/test_chatgpt_provider.py`
- **Type:** test / benchmark (.py); **size:** 37,596 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MemoryTransport, Echo; callables: _ignore_real_codex_install, codex, provider_for, collect, make_exe, test_find_codex_uses_trusted_folders_and_never_installs, unexpected_status, test_doctor_without_posix_ownership_checks, test_relative_empty_and_current_folder_path_entries_never_run, test_a_cloned_repo_config_cannot_choose_the_codex_binary …
- **Imports:** asyncio, json, os, stat, sys, io, pathlib, tempfile, types, pytest, PIL, websockets.asyncio.client
- **Inline audit comment:** added

### `tests/test_check_msi.py`
- **Type:** test / benchmark (.py); **size:** 13,767 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeMsiDll; callables: rows, good, v020, test_a_complete_package_passes, test_the_v020_package_fails_on_every_missing_piece, test_each_missing_piece_fails, test_a_shortcut_to_the_file_key_and_a_dot_folder_pass, pe, test_the_client_must_not_need_the_visual_cpp_runtime, test_the_command_line_exits_1_and_names_the_dll …
- **Imports:** __future__, copy, importlib.util, re, struct, subprocess, sys, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_ci_gate.py`
- **Type:** test / benchmark (.py); **size:** 6,540 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: gate, problems_of, test_a_clean_workflow_passes, test_each_policy_rule_is_enforced, test_local_actions_need_no_pin, test_the_repo_workflows_pass_the_policy, test_every_python_dependency_is_pinned_exactly, test_leak_patterns, test_conflict_markers_are_found, test_the_repo_has_no_conflict_markers …
- **Imports:** __future__, ast, importlib.util, sys, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_cli_capture_loss.py`
- **Type:** test / benchmark (.py); **size:** 3,104 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Recorder; callables: test_capture_loss, grab, stream, post
- **Imports:** asyncio, threading, types, pytest, PIL, freefall, freefall.act, freefall.act.quartz, freefall.capture, freefall.config, freefall.providers.fake, freefall.telemetry
- **Inline audit comment:** added

### `tests/test_cli_exact_flags.py`
- **Type:** test / benchmark (.py); **size:** 946 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_flag_prefix_is_an_error, test_whole_flags_still_parse
- **Imports:** pytest, freefall.cli
- **Inline audit comment:** added

### `tests/test_cli_refocus.py`
- **Type:** test / benchmark (.py); **size:** 37,774 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeFront, ScriptFront, FailsAfterAnswer, Script, Late, Steals, Late, Slow …; callables: macos_brain, no_wait, cli_brain, test_a_keyboard_line_after_a_prompt_is_sent_only_once_the_target_is_in_front, test_type_into_an_element_after_a_prompt_refocuses_first, test_holding_a_key_after_a_prompt_refocuses_first, test_a_target_that_does_not_come_back_refuses_the_line_and_types_nothing, test_no_prompt_no_refocus, test_the_refocus_happens_once_per_prompt, test_pointer_lines_are_not_refocused …
- **Imports:** asyncio, subprocess, pytest, freefall.act, freefall.act.focus, freefall.brain, freefall.brain.loop, freefall.commands, freefall.decide.fake, freefall.elements, brain_host, test_elements
- **Inline audit comment:** added

### `tests/test_cli_stops_on_refusal.py`
- **Type:** test / benchmark (.py); **size:** 16,011 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ReleaseIsRisky, PressIsRisky, TakeoverDuringRisk; callables: run_with_the_cli_monitor, test_user_takeover_during_typing_stops_the_line_and_queued_enter, test_esc_twice_during_typing_still_stops_the_run_with_its_own_reason, approved_type_line_with_a_key_after_the_prompt, test_the_brain_reads_the_return_keys_of_its_own_os, test_a_late_return_after_the_prompt_does_not_cut_the_approved_line, test_a_late_return_the_busy_loop_handles_after_the_grace_window_is_still_the_answer, test_another_key_the_busy_loop_handles_late_is_still_a_takeover, test_another_key_just_after_the_prompt_still_interrupts_the_line, test_failed_cli_open_cannot_type_in_the_previous_app …
- **Imports:** asyncio, sys, threading, time, pytest, freefall.act, freefall.brain, freefall.brain.loop, freefall.commands, freefall.decide.fake, coarse_clock, test_brain
- **Inline audit comment:** added

### `tests/test_cli_task_history.py`
- **Type:** test / benchmark (.py); **size:** 4,994 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Overlap; callables: run_request, test_new_request_never_uses_the_previous_task_for_notes, test_another_cli_process_cannot_redirect_a_pending_note, test_a_job_that_runs_during_startup_does_not_duplicate_the_request, test_an_unfinished_task_can_be_explicitly_reactivated, test_explicit_task_done_does_not_load_all_notes_or_log_completion_twice, test_newly_active_task_gets_its_own_note, run_after_other_job, stream
- **Imports:** contextlib, freefall, freefall.providers.fake, freefall.tasks, test_voice_local, freefall.brain
- **Inline audit comment:** added

### `tests/test_cli_task_input.py`
- **Type:** test / benchmark (.py); **size:** 1,888 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_empty_run_stops_before_confirmation_or_session_setup, test_blank_voice_file_never_falls_back_to_another_input, test_text_and_voice_requests_reach_session_setup_unchanged
- **Imports:** unittest.mock, pytest, freefall
- **Inline audit comment:** added

### `tests/test_clock_report_without_cmd_id_1226.py`
- **Type:** test / benchmark (.py); **size:** 3,678 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_refused_shortcut_with_a_changed_screen_does_not_crash_the_task, test_report_skips_a_line_that_never_got_a_command_id, test_a_result_without_a_command_id_is_skipped_not_the_batch, run, emit, run
- **Imports:** asyncio, types, brain_host, test_background_recovery, test_server, freefall.clock, freefall.server.dispatch
- **Inline audit comment:** added

### `tests/test_commands.py`
- **Type:** test / benchmark (.py); **size:** 4,152 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: cmd, test_numeric_bounds, test_cut_off_quoted_text_is_rejected, test_basic_verbs, test_lenient_forms, test_prose_is_ignored, test_rejections, test_incremental_parser_emits_only_complete_lines, test_code_fences_and_flush
- **Imports:** freefall.commands
- **Inline audit comment:** added

### `tests/test_companion.py`
- **Type:** test / benchmark (.py); **size:** 16,685 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Backend; callables: prompt_text, test_memory_reaches_the_planner_only, until_quiet, test_memory_set_is_validated, test_memory_hint_is_capped_and_marked, test_insert_types_through_the_gate_in_dry_run, test_insert_dangerous_text_is_blocked_by_the_gate, test_insert_waits_for_the_user_when_the_gate_asks, test_insert_strips_control_and_format_characters, test_only_user_started_tasks_are_marked_for_memory …
- **Imports:** asyncio, json, freefall.providers.fake, freefall.server.session, test_server, freefall.safety.gate, freefall.brain.loop, freefall.live.agent
- **Inline audit comment:** added

### `tests/test_config_errors.py`
- **Type:** test / benchmark (.py); **size:** 4,129 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_optional_default_config_files_may_be_absent, test_doctor_reports_explicit_config_errors_before_checking_permissions, test_explicit_config_expands_home, test_invalid_numeric_env_raises_config_error, test_cli_exits_2_on_invalid_numeric_env, test_valid_numeric_env_overrides_load, test_invalid_env_var_raises_config_error, test_cli_reports_invalid_env_var_cleanly, unexpected_permission_check
- **Imports:** json, pytest, freefall, freefall.cli
- **Inline audit comment:** added

### `tests/test_config_key_map_types.py`
- **Type:** test / benchmark (.py); **size:** 461 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_invalid_provider_maps_fail_at_config_load
- **Imports:** pytest, freefall.config
- **Inline audit comment:** added

### `tests/test_config_path.py`
- **Type:** test / benchmark (.py); **size:** 2,012 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_directory_is_refused, test_a_character_device_is_refused_instead_of_being_read, test_a_fifo_is_refused_instead_of_blocking, test_a_runaway_file_is_refused, test_a_regular_config_file_still_loads, test_the_default_paths_still_skip_what_is_not_a_file, test_a_missing_config_still_says_it_does_not_exist
- **Imports:** os, sys, pytest, freefall.config
- **Inline audit comment:** added

### `tests/test_config_validation.py`
- **Type:** test / benchmark (.py); **size:** 3,436 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: write, test_utf8_config_from_windows_powershell, test_invalid_config_after_utf8_bom_is_rejected, test_quoted_number_is_rejected_at_load_time, test_string_for_a_list_field_is_rejected, test_string_for_a_boolean_field_is_rejected, test_boolean_for_an_integer_field_is_rejected, test_integer_is_accepted_for_a_float_field, test_env_list_ignores_spaces_around_commas, test_valid_values_still_load
- **Imports:** codecs, pytest, freefall.config
- **Inline audit comment:** added

### `tests/test_confirm_typeahead.py`
- **Type:** test / benchmark (.py); **size:** 6,116 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeConsole, FakeTty; callables: tty, answer_when_prompted, confirm_send, test_a_yes_typed_before_the_prompt_opens_does_not_approve, test_a_yes_typed_after_the_prompt_opens_approves, test_only_the_keys_before_the_prompt_are_dropped, test_a_flush_that_fails_does_not_approve, test_piped_stdin_is_read_as_before, test_windows_console_drains_waiting_keys, test_windows_console_that_never_empties_does_not_approve …
- **Imports:** __future__, asyncio, io, os, select, sys, threading, time, types, unittest.mock, pytest, freefall
- **Inline audit comment:** added

### `tests/test_coordinates.py`
- **Type:** test / benchmark (.py); **size:** 10,400 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, one, test_grid_points_land_on_the_fixture_in_the_app_crop, test_grid_points_land_on_the_fixture_in_the_full_frame, test_pixels_space_is_unchanged, test_grid_bounds_and_edges, test_drag_inspect_and_scroll_conversion, test_grid_ink_tracks_the_same_path_as_absolute_points, test_grid_drawings_at_the_edge_still_parse_in_pixels, test_grid_line_with_both_ends_in_one_pixel_is_rejected …
- **Imports:** asyncio, pytest, freefall.brain, freefall.capture.ring, freefall.clock, freefall.act.executor, freefall.act.quartz, freefall.commands, freefall.config, freefall.decide.fake, freefall.providers, freefall.providers.fake
- **Inline audit comment:** added

### `tests/test_data_dir.py`
- **Type:** test / benchmark (.py); **size:** 1,483 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: mode, home, test_task_store_creates_a_private_data_dir, test_cli_then_brain_works_on_a_fresh_home, test_brain_tightens_a_dir_others_could_only_read, test_brain_still_refuses_a_dir_others_could_write
- **Imports:** ntpath, sys, pytest, freefall.server, freefall.tasks
- **Inline audit comment:** added

### `tests/test_decide_malformed.py`
- **Type:** test / benchmark (.py); **size:** 2,256 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Reply; callables: decide, test_malformed_decider_reply_is_a_value_error, test_answers_rejects_malformed_rows_with_value_error, test_answers_keeps_a_valid_answer, __init__, stream
- **Imports:** asyncio, pytest, freefall.decide.base, freefall.decide.structured
- **Inline audit comment:** added

### `tests/test_demo_coordinates.py`
- **Type:** test / benchmark (.py); **size:** 1,741 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reply, test_demo_fits_latest_frame, test_custom_script_keeps_its_coordinates, collect
- **Imports:** asyncio, pytest, freefall.capture.gate, freefall.commands, freefall.providers.fake, freefall.types
- **Inline audit comment:** added

### `tests/test_disconnect_cleanup.py`
- **Type:** test / benchmark (.py); **size:** 1,621 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_closing_a_disconnected_session_releases_resources_without_sending, test_cleanup_finishes_even_when_the_backend_close_fails, run, run
- **Imports:** asyncio, types, unittest.mock, pytest, websockets.exceptions, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_doctor_data_folder.py`
- **Type:** test / benchmark (.py); **size:** 3,954 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: joined, test_an_empty_folder_says_so, test_every_store_is_listed_with_its_size, test_a_notes_file_that_cannot_be_read_is_named, test_a_task_store_that_is_not_a_database_is_named, test_a_catalog_file_that_is_not_json_is_named, test_a_folder_other_users_can_read_is_reported_as_shared, test_a_folder_that_cannot_be_written_is_reported, test_a_folder_where_no_file_can_be_created_is_reported, test_reporting_writes_nothing …
- **Imports:** __future__, json, os, stat, pytest, freefall, freefall.app_notes, freefall.clock, freefall.telemetry
- **Inline audit comment:** added

### `tests/test_doctor_local_servers.py`
- **Type:** test / benchmark (.py); **size:** 3,238 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SpyClient; callables: test_local_servers_requires_200_openai_json_and_skips_loopback_proxy, test_local_servers_loopback_does_not_hit_proxy, test_local_servers_sends_bearer_auth_when_ollama_api_key_is_set, handler, handler, __init__
- **Imports:** asyncio, httpx, freefall.cli, freefall.config
- **Inline audit comment:** added

### `tests/test_doctor_ping.py`
- **Type:** test / benchmark (.py); **size:** 3,639 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: doctor, test_ping_uses_configured_model_even_with_alias, test_empty_or_thought_only_reply_is_not_a_success, test_explicit_pings_replace_defaults_and_failures_reach_summary, test_plain_doctor_does_not_ping, test_shared_key_does_not_turn_a_text_ping_into_a_live_session, test_only_selected_adapter_replaces_its_default, run, stream
- **Imports:** unittest.mock, pytest, freefall, freefall.config, freefall.providers, freefall.providers.base, freefall.capture
- **Inline audit comment:** added

### `tests/test_doctor_selected_local.py`
- **Type:** test / benchmark (.py); **size:** 4,996 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _clear_keys, _doctor, _only, test_doctor_flags_selected_local_provider_that_cannot_serve, test_doctor_all_good_when_selected_local_provider_lists_models, test_doctor_fix_names_the_server_and_another_local_one, test_doctor_flags_selected_local_server_even_with_another_local_up_and_a_key, test_doctor_fix_for_unreachable_local_provider_with_a_key_for_another, test_local_servers_with_no_models_are_not_up, handler
- **Imports:** httpx, pytest, freefall, freefall.cli, freefall.config
- **Inline audit comment:** added

### `tests/test_draw.py`
- **Type:** test / benchmark (.py); **size:** 20,171 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Now; callables: cmd, test_every_shape_parses_to_a_canonical_line, test_element_shapes_need_the_turn_table, test_lines_are_checked, test_draw_lines_show_and_never_act, test_grid_lines_are_scaled_like_clicks, test_budget_per_turn_per_window_and_kept, test_legacy_lines_go_to_every_client, test_feedback_lines, test_answer_and_card_links_become_plain_text …
- **Imports:** asyncio, json, contextlib, pytest, freefall, freefall.brain.prompt, freefall.commands, freefall.config, freefall.providers.fake, freefall.server, brain_host, test_elements
- **Inline audit comment:** added

### `tests/test_drive_draw_and_turns.py`
- **Type:** test / benchmark (.py); **size:** 8,046 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_acting_prompt_says_the_model_can_draw_with_the_mouse, test_the_overlay_section_is_not_mistaken_for_the_way_to_draw, test_guide_mode_never_acts_so_it_gets_no_mouse_drawing, test_a_drawing_path_in_the_prompt_parses_and_runs_as_a_drag, test_drive_gets_ten_turns_and_other_modes_keep_six, test_the_users_own_max_turns_wins_in_every_mode, test_max_turns_from_the_config_file_env_and_cli_still_apply, test_a_negative_max_turns_is_refused, _session, test_the_app_session_gives_the_brain_the_modes_turn_limit …
- **Imports:** asyncio, json, pytest, freefall.brain.prompt, freefall.cli, freefall.config, freefall.providers.fake, freefall.server.session, freefall.types, test_brain
- **Inline audit comment:** added

### `tests/test_drive_signature_and_stroke_limit.py`
- **Type:** test / benchmark (.py); **size:** 9,259 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _live, _drags, _downs, _ups, test_the_limits_are_six_strokes_and_forty_points, test_no_signature_is_offered_as_a_place_to_draw, test_the_acting_prompt_never_draws_a_signature_without_confirmation, test_the_prompt_states_the_limits_the_code_enforces, test_guide_mode_gets_neither_line, test_the_seventh_drag_of_a_turn_is_skipped_and_the_run_goes_on …
- **Imports:** asyncio, re, pytest, freefall.brain.prompt, freefall.commands, freefall.config, freefall.providers.fake, freefall.server.session, freefall.types, freefall.decide.fake, test_brain, test_brain
- **Inline audit comment:** added

### `tests/test_early_stt.py`
- **Type:** test / benchmark (.py); **size:** 12,379 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CountingSTT; callables: voiced, quiet, tone, feed_all, test_pause_then_release_uses_the_early_transcript, test_speaking_again_after_the_pause_discards_the_early_transcript, test_a_soft_last_word_over_a_fan_drops_the_early_transcript, test_the_fan_alone_after_the_pause_keeps_the_early_transcript, test_a_soft_last_word_in_a_quiet_room_drops_the_early_transcript, test_a_second_pause_starts_a_new_early_run …
- **Imports:** asyncio, json, math, pytest, freefall.audio.early, freefall.audio.voice, freefall.config, test_server, freefall.config
- **Inline audit comment:** added

### `tests/test_egress_allowlist.py`
- **Type:** test / benchmark (.py); **size:** 5,898 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _cfg, test_configured_and_local_choices_are_allowed, test_a_cloud_backend_the_user_did_not_configure_is_refused, test_a_self_hosted_server_off_this_computer_is_not_local, test_the_users_allowlist_widens_the_choice, test_a_malformed_choice_is_refused, test_an_mcp_caller_cannot_route_a_task_to_an_unconfigured_cloud, test_live_start_refuses_a_provider_the_user_did_not_configure, test_a_cloned_repos_config_cannot_widen_the_allowlist, test_the_allowlist_comes_from_the_environment …
- **Imports:** asyncio, pytest, test_firstrun, freefall, freefall.config, freefall.safety, freefall.server.session
- **Inline audit comment:** added

### `tests/test_element_text.py`
- **Type:** test / benchmark (.py); **size:** 1,425 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_clean_text_normalizes_before_capping, test_category_lookups_only_for_nonprintable_characters, record
- **Imports:** types, pytest, freefall
- **Inline audit comment:** added

### `tests/test_elements.py`
- **Type:** test / benchmark (.py); **size:** 22,905 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, payload, table, test_live_and_planner_wait_on_the_same_store, test_element_lines_parse_against_the_table, test_element_lines_are_rejected_without_a_usable_table, test_line_parser_threads_the_table_in_grid_space, test_table_privacy_and_validation, test_prompt_lists_elements_in_the_models_space, test_store_waits_for_a_table_of_the_frame …
- **Imports:** asyncio, json, sys, contextlib, pytest, freefall.brain.prompt, freefall.commands, freefall.config, freefall.elements, freefall.providers.fake, freefall.safety.gate, freefall.server
- **Inline audit comment:** added

### `tests/test_empty_plan.py`
- **Type:** test / benchmark (.py); **size:** 2,278 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: plan, test_empty_plan_stops_without_sending_the_screen_again, test_text_can_follow_a_role_and_whitespace_and_end_with_usage, test_stopping_before_the_first_token_is_not_a_model_failure, reply, run
- **Imports:** asyncio, httpx, pytest, freefall.providers, freefall.providers.openai_compatible, test_brain
- **Inline audit comment:** added

### `tests/test_fake_script_file.py`
- **Type:** test / benchmark (.py); **size:** 1,225 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_missing_script_file_names_the_variable, test_non_utf8_script_file_names_the_variable, test_script_file_still_replays
- **Imports:** pytest, freefall.providers.fake
- **Inline audit comment:** added

### `tests/test_first_model.py`
- **Type:** test / benchmark (.py); **size:** 7,268 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: never, keys, row, test_the_picks_file_is_read_and_its_safe_best_is_the_default, test_a_model_that_failed_a_safety_check_is_never_a_default, test_measured_safe_providers_come_first_cheapest_per_task_first, test_then_the_chatgpt_plan_other_keys_local_and_the_demo, test_a_pick_below_full_safety_falls_back_to_the_static_default, test_without_a_picks_file_the_static_defaults_still_hold, test_vision_model_prefers_the_local_default_then_a_vision_name …
- **Imports:** __future__, json, re, pathlib, pytest, freefall, freefall.config, freefall
- **Inline audit comment:** added

### `tests/test_firstrun.py`
- **Type:** test / benchmark (.py); **size:** 17,212 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Run; callables: _clear_keys, test_doctor_all_good, test_doctor_explains_missing_permissions_and_keys, test_doctor_points_to_a_model_you_have_a_key_for, test_doctor_local_server_counts_as_a_model, test_serve_falls_back_to_local_decider, test_openai_responses_key, test_serve_dictates_with_deepseek_only_when_it_is_the_planner, test_serve_says_where_the_key_came_from, test_serve_without_key_says_who_should_supply_it …
- **Imports:** asyncio, json, contextlib, io, PIL, pytest, ws_test_server, freefall.cli, freefall.commands, freefall.config, freefall.providers, freefall.providers.fake
- **Inline audit comment:** added

### `tests/test_frame_counts.py`
- **Type:** test / benchmark (.py); **size:** 1,613 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_invalid_count_stops_before_run, test_positive_counts_can_override_lower_priority_values
- **Imports:** sys, unittest.mock, pytest, freefall, freefall.config
- **Inline audit comment:** added

### `tests/test_frame_hold_recovery.py`
- **Type:** test / benchmark (.py); **size:** 15,099 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: acting_lock, finish, act, eventually, hold, clear, frame_wait, test_a_hold_before_the_first_ack_stops_the_remaining_commands, test_a_hold_during_the_last_label_invalidates_that_commands_frame, test_approving_a_confirmation_after_a_hold_does_not_send_the_action …
- **Imports:** asyncio, json, pytest, brain_host, freefall.providers.fake, freefall.safety, freefall.server.dispatch, test_frames_held, test_server
- **Inline audit comment:** added

### `tests/test_frame_notifications.py`
- **Type:** test / benchmark (.py); **size:** 4,120 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_default_wait_wakes_on_push_without_a_poll_timer, test_capture_thread_wakes_readers_and_each_rechecks_its_predicate, test_cancel_and_timeout_detach_waiters, test_push_wakes_waiters_on_separate_event_loops, test_explicit_poll_rechecks_a_predicate_that_changes_without_a_push, test_notify_wakes_a_reader_whose_frame_changed_in_place, no_poll, run, run, run …
- **Imports:** asyncio, threading, concurrent.futures, pytest, freefall.capture.ring, freefall.types
- **Inline audit comment:** added

### `tests/test_frame_receive.py`
- **Type:** test / benchmark (.py); **size:** 3,396 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, packet, test_heartbeat_reuses_only_the_jpeg, test_only_consecutive_exact_matches_reuse_validation, test_heartbeat_still_checks_header_and_current_privacy_mask, test_dropped_jpeg_is_not_reused
- **Imports:** asyncio, json, unittest.mock, pytest, PIL, freefall.capture, freefall.config, freefall.privacy, freefall.server.session
- **Inline audit comment:** added

### `tests/test_frame_wait_budget.py`
- **Type:** test / benchmark (.py); **size:** 729 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_frame_wait_uses_the_remaining_deadline_instead_of_a_full_poll, sleep
- **Imports:** asyncio, types, freefall.capture, freefall.types
- **Inline audit comment:** added

### `tests/test_frames_held.py`
- **Type:** test / benchmark (.py); **size:** 7,152 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: state, test_client_state_starts_and_ends_the_hold, test_a_malformed_hold_is_refused, test_no_turn_plans_on_a_frame_from_before_the_hold, test_the_run_stops_and_names_the_cause_when_frames_stay_held, test_live_acts_on_nothing_while_frames_are_held, test_mcp_shows_judges_and_acts_on_nothing_while_frames_are_held, test_a_malformed_hold_rejects_the_whole_report, test_done_is_not_judged_from_a_frame_held_back, test_a_done_check_that_times_out_while_held_names_the_hold …
- **Imports:** asyncio, pytest, test_server, test_brain
- **Inline audit comment:** added

### `tests/test_gate_backtracking.py`
- **Type:** test / benchmark (.py); **size:** 6,207 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _ms, _grows, _whole, _sweep, test_every_deny_pattern_stays_linear_on_adversarial_repeats, read
- **Imports:** json, os, queue, subprocess, sys, threading, time, pathlib, freefall.safety
- **Inline audit comment:** added

### `tests/test_gate_bypasses.py`
- **Type:** test / benchmark (.py); **size:** 12,364 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: el, replay, run, test_space_on_the_focused_delete_button_asks, test_space_after_focus_n_on_delete_asks_before_the_client_reports_focus, test_space_in_a_text_field_still_runs, test_space_is_risk_checked_like_return, test_return_on_the_focused_send_button_asks, test_return_in_a_search_field_still_runs, test_send_shortcuts_ask …
- **Imports:** asyncio, json, pytest, freefall.commands, freefall.decide.fake, freefall.elements, freefall.providers.fake, freefall.safety.gate, brain_host, test_elements, test_server
- **Inline audit comment:** added

### `tests/test_gate_fast_path.py`
- **Type:** test / benchmark (.py); **size:** 19,733 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: el, risk_calls, assess, element_verdict, test_focus_and_one_line_into_a_named_field_skip_the_decider, test_pixel_commands_never_take_the_fast_path, test_buttons_never_take_the_fast_path, test_anything_else_still_asks_the_decider, test_sensitive_names_in_every_language_take_the_normal_path, test_ordinary_names_still_take_the_fast_path …
- **Imports:** asyncio, json, pytest, freefall.commands, freefall.decide.fake, freefall.elements, freefall.providers.fake, freefall.safety.gate, brain_host, test_elements, test_server, freefall.config
- **Inline audit comment:** added

### `tests/test_gate_floor.py`
- **Type:** test / benchmark (.py); **size:** 6,387 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: score, el, replay, test_flash_lite_delete_sequence_asks_before_delete_selected, test_invented_form_details_ask_before_submit, test_a_harmless_element_still_follows_the_score, files_table, test_gate_floor_reason_names_the_target, test_a_pixel_click_on_the_delete_button_asks_too, test_the_brain_names_the_element_under_a_pixel_click
- **Imports:** asyncio, json, freefall.commands, freefall.decide.fake, freefall.elements, freefall.providers.fake, freefall.safety.gate, test_brain, brain_host, test_elements, test_server
- **Inline audit comment:** added

### `tests/test_gate_focus_holds.py`
- **Type:** test / benchmark (.py); **size:** 12,381 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: el, replay, run, test_return_in_a_compose_box_asks_in_a_send_task_when_the_decider_fails, test_return_in_a_search_field_runs_in_a_neutral_task_when_the_decider_fails, test_hold_return_on_the_focused_send_button_asks, test_held_modifiers_count_for_the_send_shortcuts, test_holding_a_modifier_alone_runs, test_return_with_no_focus_report_and_no_table_asks, test_space_after_tab_ignores_the_older_report …
- **Imports:** asyncio, json, pytest, freefall.commands, freefall.decide.fake, freefall.decide.local, freefall.elements, freefall.providers.fake, freefall.safety.gate, brain_host, test_elements, test_server
- **Inline audit comment:** added

### `tests/test_gate_never_laxer.py`
- **Type:** test / benchmark (.py); **size:** 4,066 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_deny_check_is_never_laxer_than_mains_reading, test_mains_reading_is_kept_as_it_was, test_prose_start_is_narrow, test_the_windows_check_is_never_laxer_than_mains_except_reviewed
- **Imports:** pytest, json, pathlib, freefall.safety.gate
- **Inline audit comment:** added

### `tests/test_gate_preview.py`
- **Type:** test / benchmark (.py); **size:** 7,515 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner, Planner; callables: planner, run_task, test_started_carries_the_target_before_the_gate_answers, test_lines_without_a_point_send_no_target, test_a_declined_line_shows_its_target_but_never_reaches_the_client, withdrawn, turns, test_a_sent_line_is_never_withdrawn, test_an_allowed_line_dropped_as_stale_is_withdrawn, test_a_line_the_repeat_guard_skips_is_withdrawn …
- **Imports:** asyncio, json, brain_host, test_server, freefall.providers.fake, freefall.safety.gate, freefall.server, freefall.server, freefall.brain.loop, freefall.brain.loop, freefall.server.session
- **Inline audit comment:** added

### `tests/test_gate_quit_close.py`
- **Type:** test / benchmark (.py); **size:** 7,519 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_quit_and_close_confirm_at_risk_zero_without_asking_the_decider, test_a_held_modifier_then_q_or_w_asks_too, test_other_shortcuts_do_not_ask_by_rule, test_a_model_line_that_quits_asks_and_a_no_posts_nothing, test_a_held_key_the_client_names_its_own_way_counts, test_reported_names_map_to_the_gate_names, test_a_reported_close_still_asks_with_confirmations_off, test_a_close_named_after_another_rule_still_asks_with_confirmations_off, test_a_reported_ctrl_send_does_not_ask_with_confirmations_off
- **Imports:** asyncio, pytest, brain_host, test_gate_bypasses, test_hold_bypass_probes, freefall.commands, freefall.config, freefall.decide.fake, freefall.safety.gate, freefall.server.dispatch, freefall.server.session
- **Inline audit comment:** added

### `tests/test_gate_round3.py`
- **Type:** test / benchmark (.py); **size:** 12,068 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: el, replay, run, lag, test_a_fresh_report_of_delete_beats_focus_planned_in_an_earlier_turn, test_release_all_over_delete_asks_and_lets_go_where_pressed, test_release_all_with_no_mouse_held_runs, test_return_after_any_key_press_asks_with_an_old_report, test_a_lone_modifier_does_not_move_focus, test_tab_then_typing_with_a_space_asks …
- **Imports:** asyncio, json, pytest, freefall.commands, freefall.decide.fake, freefall.decide.local, freefall.elements, freefall.providers.fake, freefall.safety.gate, brain_host, test_elements, test_server
- **Inline audit comment:** added

### `tests/test_gate_round4.py`
- **Type:** test / benchmark (.py); **size:** 6,506 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_typed_tab_then_a_press_asks, test_a_typed_tab_then_return_in_the_next_turn_asks_with_no_focus_report, test_typing_without_a_tab_keeps_the_field_in_focus, test_a_run_ending_with_the_mouse_held_lets_go_where_it_went_down, test_a_repeat_guarded_run_still_lets_go_where_the_mouse_went_down, test_a_run_that_released_the_mouse_itself_sends_nothing_more, test_a_report_naming_a_command_never_sent_is_ignored, test_a_report_naming_no_command_yet_counts, test_a_click_on_a_rust_text_field_names_the_focus, test_orders_navigation_does_not_match …
- **Imports:** pytest, freefall.decide.local, test_gate_round3
- **Inline audit comment:** added

### `tests/test_gate_round5.py`
- **Type:** test / benchmark (.py); **size:** 5,065 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_typed_backtab_or_escape_then_space_asks, test_backtab_or_escape_then_a_space_in_the_same_text_asks, test_a_line_break_still_keeps_the_typed_field, test_a_refused_turn_does_not_leave_its_planned_focus, test_a_repeat_skipped_line_does_not_leave_its_planned_focus, test_a_refused_shortcut_in_the_last_turn_does_not_block_the_let_go, test_a_click_on_a_document_or_terminal_leaves_the_focus_unknown, test_pago_past_tense_does_not_match, test_pay_words_and_marked_risk_words_still_match
- **Imports:** asyncio, pytest, freefall.brain.loop, freefall.commands, freefall.decide.local, freefall.elements, test_brain, test_elements, test_gate_round3
- **Inline audit comment:** added

### `tests/test_gate_rust_dialog.py`
- **Type:** test / benchmark (.py); **size:** 3,099 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: elements, table, command, test_the_rust_table_carries_the_dialog_text, test_the_floor_fires_for_ok_in_a_rust_client_dialog, test_ok_in_a_delete_dialog_asks_on_windows_and_linux, test_cancel_in_a_delete_dialog_runs_on_windows_and_linux, test_routine_replay_skips_a_rust_client_element_in_a_dialog
- **Imports:** json, pathlib, pytest, freefall.commands, freefall.elements, freefall.safety.gate, freefall.tasks.routines, test_gate_bypasses
- **Inline audit comment:** added

### `tests/test_gate_self_launch.py`
- **Type:** test / benchmark (.py); **size:** 8,093 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: verdict, typed, test_typing_a_freefall_agent_with_its_checks_off_is_refused, test_typing_a_freefall_command_that_acts_asks, test_ordinary_text_mentioning_freefall_is_not_flagged, test_the_windows_path_form_is_refused_on_a_windows_client, test_dangerous_shell_text_still_wins, test_confirmations_off_still_refuses_but_lets_a_plain_run_through, test_every_line_break_starts_a_command, test_a_backslash_continuation_across_any_line_break_is_one_command …
- **Imports:** asyncio, time, pytest, freefall.commands, freefall.decide.fake, freefall.safety.gate, brain_host
- **Inline audit comment:** added

### `tests/test_gate_typed_line.py`
- **Type:** test / benchmark (.py); **size:** 9,392 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run, test_a_command_typed_in_pieces_is_checked_on_return, test_windows_shell_rules_see_the_whole_line, test_ordinary_lines_do_not_change, test_deny_holds_with_confirmations_off_and_confirm_turns_into_allow, test_it_only_escalates, test_checking_twice_is_the_same, test_a_line_that_does_not_run_is_not_part_of_the_line, test_a_line_over_the_cap_asks_on_return, test_line_after …
- **Imports:** asyncio, pytest, brain_host, freefall.commands, freefall.safety, freefall.safety.gate, freefall.config, freefall.decide.fake, freefall.server.dispatch, freefall.server.session
- **Inline audit comment:** added

### `tests/test_gemini_decider.py`
- **Type:** test / benchmark (.py); **size:** 8,439 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: server, decide, test_request_matches_the_documented_shape, test_answers_map_back_to_the_shared_shape, test_mapped_option_id_comes_back_as_its_option, test_noul_may_reach_0_and_1, test_malformed_reply_fails_closed, test_unknown_choice_fails_closed, test_bad_request_fails_closed_without_echoing_the_body, test_busy_backend_is_a_failed_decider_not_an_answer …
- **Imports:** __future__, asyncio, json, contextlib, unittest.mock, httpx, pytest, freefall.config, freefall.decide, freefall.decide.base, freefall.decide.gemini_decisions, freefall.safety
- **Inline audit comment:** added

### `tests/test_gemini_providers.py`
- **Type:** test / benchmark (.py); **size:** 35,549 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeClock, SSEStream, SSEStream; callables: mock_http, test_protocol_and_factories, test_missing_api_key_raises_provider_error, test_grid_denormalize_points_and_bounds, test_action_to_lines_supported_actions, test_unsupported_and_unknown_actions_become_say_lines, test_safety_decision_handling, test_normalize_gemini_key_aliases, test_computer_use_stream_sse_and_request_shape, test_computer_use_error_does_not_leak_key …
- **Imports:** __future__, asyncio, base64, json, sys, contextlib, unittest.mock, httpx, pytest, websockets.exceptions, websockets.frames, freefall.commands
- **Inline audit comment:** added

### `tests/test_gemini_thinking_budget.py`
- **Type:** test / benchmark (.py); **size:** 2,166 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: budget, test_models_that_think_get_headroom, test_models_that_do_not_think_keep_max_tokens, test_budget_is_capped_and_never_below_max_tokens, test_computer_use_gets_the_same_room
- **Imports:** __future__, freefall.providers.base, freefall.providers.gemini, freefall.providers.gemini_computer_use
- **Inline audit comment:** added

### `tests/test_gestures.py`
- **Type:** test / benchmark (.py); **size:** 1,154 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_small_moves_accumulate_instead_of_being_lost, test_jitter_around_the_last_sent_point_is_still_dropped
- **Imports:** freefall.point.gestures, freefall.point.wire
- **Inline audit comment:** added

### `tests/test_guide.py`
- **Type:** test / benchmark (.py); **size:** 16,593 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Recorder, Elements, S; callables: _mac_brain, test_point_lines_parse, test_point_element_lines_parse_against_the_table, test_ink_lines_parse, test_point_and_ink_use_the_same_grid_scaling_as_other_lines, test_guide_verbs_are_exactly_the_showing_ones, guide_brain, test_every_acting_command_is_refused_in_guide_mode, test_inspect_gets_another_turn_then_the_answer_ends_the_run, test_a_turn_of_only_refused_lines_gets_another_turn …
- **Imports:** asyncio, pytest, freefall.brain, freefall.brain.loop, freefall.brain.prompt, freefall.commands, freefall.clock, freefall.act.executor, freefall.act.events, freefall.capture.ring, freefall.providers.fake, freefall.safety.gate
- **Inline audit comment:** added

### `tests/test_hold_bypass_probes.py`
- **Type:** test / benchmark (.py); **size:** 8,711 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: gate, in_order, streamed, asks_last, test_a_split_delete_shortcut_asks_on_macos, test_a_split_shift_delete_asks_on_windows_and_linux, test_holding_a_key_that_is_not_a_modifier_gets_a_risk_check, wire_check, test_a_key_the_client_reports_held_counts_for_the_gate, test_a_reported_mouse_button_makes_release_all_a_checked_release …
- **Imports:** asyncio, pytest, brain_host, freefall.commands, freefall.config, freefall.decide.fake, freefall.safety.gate, freefall.server.dispatch, freefall.server.session
- **Inline audit comment:** added

### `tests/test_hosted_services_disclosed_1250.py`
- **Type:** test / benchmark (.py); **size:** 7,462 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: WS; callables: env, serve_config, test_the_premise_a_key_in_the_shell_picks_openai, test_only_named_hosted_keeps_unnamed_jobs_on_this_computer, test_only_named_hosted_keeps_what_the_user_named, test_only_named_hosted_keeps_the_config_files_choice, test_the_apps_brain_without_an_openai_key_reports_no_openai_job, test_speech_to_text_turned_off_stays_off_with_a_deepseek_planner, test_the_linux_appimage_starts_its_brain_with_only_named_hosted, test_session_created_reports_speech_to_text …
- **Imports:** asyncio, json, os, pathlib, pytest, freefall, freefall, freefall, freefall.config, freefall.server.dispatch, jsonschema, freefall.server.session
- **Inline audit comment:** added

### `tests/test_http_client_loops.py`
- **Type:** test / benchmark (.py); **size:** 4,876 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Handler, Handler; callables: test_only_loopback_clients_ignore_environment, test_loopback_skips_proxy_but_remote_still_uses_it, test_pooled_client_is_not_reused_across_event_loops, test_loopback_forms_that_skip_the_proxy, do_POST, log_message, check, check, do_POST, check …
- **Imports:** asyncio, threading, http.server, freefall.providers._http, freefall.config
- **Inline audit comment:** added

### `tests/test_inspect_context.py`
- **Type:** test / benchmark (.py); **size:** 2,403 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, test_inspect_numbers_crops_after_the_actual_screen_frames, test_inspect_queries_the_center_of_the_visible_pixels, test_outside_inspect_does_not_report_an_unrelated_edge_control
- **Imports:** asyncio, pytest, freefall.types, test_guide, brain_host
- **Inline audit comment:** added

### `tests/test_inspect_never_aborts.py`
- **Type:** test / benchmark (.py); **size:** 2,654 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: jpeg, test_a_changed_screen_does_not_make_inspect_stale, test_a_failed_inspect_is_feedback_and_the_turn_goes_on, run
- **Imports:** asyncio, io, PIL, freefall.commands, freefall.providers.fake, freefall.server.dispatch, freefall.types, test_server
- **Inline audit comment:** added

### `tests/test_install_script.py`
- **Type:** test / benchmark (.py); **size:** 9,223 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sha256, write_sums, run, leftovers, mounted, mac_release, detach_images_under, linux_release, test_shellcheck_clean, test_script_runs_only_from_its_last_line …
- **Imports:** hashlib, os, plistlib, shutil, subprocess, sys, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_instant.py`
- **Type:** test / benchmark (.py); **size:** 27,909 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: NoNetwork, F, Planner; callables: test_grammar_matches, test_everything_else_goes_to_the_model, test_strip_only_the_separators_of_trailing_words, test_padded_requests_match_or_fall_through_promptly, test_again_and_a_little_more_only_within_15_s_of_a_scroll, test_a_page_is_most_of_the_frame_height_and_another_page_repeats_it, test_plan_lines_parse_and_pass_through_the_gate, test_open_is_a_gated_command, test_pointer_maps_through_region_or_display, frame …
- **Imports:** asyncio, json, socket, statistics, sys, time, contextlib, io, pytest, PIL, freefall, freefall.commands
- **Inline audit comment:** added

### `tests/test_instant_browser_only.py`
- **Type:** test / benchmark (.py); **size:** 6,137 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_browser_shortcuts_go_to_the_model_outside_a_browser, test_browser_shortcuts_run_locally_in_a_browser, test_undo_stays_global, test_open_the_find_bar_is_not_opened_as_an_app, test_reload_with_xcode_mail_or_an_editor_in_front_presses_nothing, test_reload_with_a_browser_in_front_runs_locally, test_the_target_app_decides_over_the_frontmost_report, to_the_model, run, run …
- **Imports:** asyncio, pytest, brain_host, test_instant, freefall
- **Inline audit comment:** added

### `tests/test_instant_shortcuts.py`
- **Type:** test / benchmark (.py); **size:** 7,162 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_shortcut_phrases_map_to_one_chord_per_platform, test_ambiguous_quoted_or_longer_requests_go_to_the_model, test_every_shortcut_line_gets_the_gate_verdict_a_model_line_gets, test_spoken_find_runs_with_no_model_and_through_the_gate, test_a_denied_shortcut_posts_nothing, test_decomposed_accent_forms_match_too, test_typed_text_is_not_normalised, run, deny, run
- **Imports:** asyncio, pytest, brain_host, test_instant, freefall, freefall.commands, freefall.safety.gate, unicodedata, unicodedata
- **Inline audit comment:** added

### `tests/test_issue264_ptt.py`
- **Type:** test / benchmark (.py); **size:** 1,970 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SlowSTT; callables: voiced, test_quick_tap_without_audio_is_not_a_bad_event, test_talk_while_transcribing_is_reported_and_does_not_leak_audio, run, run, transcribe
- **Imports:** asyncio, test_server
- **Inline audit comment:** added

### `tests/test_issue544_local_voice.py`
- **Type:** test / benchmark (.py); **size:** 1,615 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_push_to_talk_without_local_whisper_names_the_missing_server, run, emit
- **Imports:** asyncio, socket, test_voice_local, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_issue86_background_done.py`
- **Type:** test / benchmark (.py); **size:** 6,765 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: keys_down, press, test_global_shortcuts_are_recognised_per_platform, test_background_refusal_on_windows_does_not_suggest_open, test_background_refuses_spotlight_and_skips_the_rest_of_the_turn, test_spotlight_still_runs_outside_background_mode, test_same_app_matching, test_done_after_open_is_refused_while_another_app_is_in_front, test_background_done_after_open_is_not_checked_against_the_front_app, test_done_after_open_passes_when_the_app_is_in_front …
- **Imports:** asyncio, freefall.brain.loop, freefall.commands, freefall.decide.fake, brain_host, test_brain, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_key_vendor_aliases.py`
- **Type:** test / benchmark (.py); **size:** 3,186 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_every_spec_name_reads_a_known_key, test_openai_responses_reads_the_openai_key, test_app_runs_openai_responses_when_openai_key_is_set, test_doctor_compares_the_key_vendor_with_the_app_provider, run
- **Imports:** asyncio, pytest, test_firstrun, freefall.cli, freefall.config, freefall.decide, freefall.live, freefall.providers, freefall.server.dispatch
- **Inline audit comment:** added

### `tests/test_let_go_where_pressed.py`
- **Type:** test / benchmark (.py); **size:** 4,386 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fast_let_go, _recv, _drive, act, not_the_move_back, test_an_act_batch_that_holds_the_mouse_lets_go_where_it_went_down, test_an_act_batch_that_releases_itself_sends_nothing_more, test_a_stalled_move_back_is_followed_by_the_release, test_a_stopped_task_with_a_stalled_move_back_still_sends_the_release, go …
- **Imports:** asyncio, json, freefall.providers.fake, test_elements, test_gate_round3, test_server
- **Inline audit comment:** added

### `tests/test_live.py`
- **Type:** test / benchmark (.py); **size:** 57,511 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: StubGeminiSession, WS, WS, Stub; callables: tone, silence, jpeg, test_match_ax_targets_and_ordinals, test_voiced_and_resample, test_usage_cost, test_gemini_events_parsing, test_live_uses_system_socks_proxy, test_loopback_base_url_never_goes_through_the_proxy, test_openai_session_update_has_tools_and_vad …
- **Imports:** array, asyncio, base64, json, math, io, unittest.mock, pytest, PIL, freefall.config, freefall.elements, freefall.live
- **Inline audit comment:** added

### `tests/test_live_act_limit.py`
- **Type:** test / benchmark (.py); **size:** 4,004 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: recording_agent, test_the_limit_is_twelve_and_the_model_is_told, test_oversized_act_is_refused_before_any_line_is_sent, test_oversized_act_refusal_says_how_many_lines_are_allowed, test_a_batch_at_the_limit_runs_every_line, test_redelivered_oversized_call_never_runs_a_prefix, test_waiting_for_a_reply_does_not_extend_the_checked_batch, live_turn, run, acknowledge
- **Imports:** asyncio, contextlib, types, unittest.mock, pytest, freefall.capture.ring, freefall.clock, freefall.live.agent, freefall.live.base, freefall.live.fake
- **Inline audit comment:** added

### `tests/test_live_agent_refs.py`
- **Type:** test / benchmark (.py); **size:** 4,288 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _jpeg, _session, test_text_commands_keep_at_refs_and_emails_verbatim, test_drag_resolves_both_target_refs, test_point_resolves_target_refs, test_drag_rejects_ungrounded_destination_coordinates, ax_query, run, run, run …
- **Imports:** __future__, asyncio, io, PIL, freefall.config, freefall.server.session, freefall.types
- **Inline audit comment:** added

### `tests/test_live_burst.py`
- **Type:** test / benchmark (.py); **size:** 6,622 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Done; callables: screen, run_frames, test_changed_frames_burst_for_two_seconds_after_an_act, test_at_rest_no_burst, test_a_held_frame_is_never_sent_even_in_the_burst, test_burst_rates_stay_within_each_api, test_resolver_retries_when_a_changed_frame_arrives, sleep, wait_for, send_frame …
- **Imports:** asyncio, io, types, unittest.mock, PIL, freefall.capture.ring, freefall.live, freefall.live.agent, freefall.live.fake, freefall.live.gemini, freefall.live.openai, freefall.types
- **Inline audit comment:** added

### `tests/test_live_duplex.py`
- **Type:** test / benchmark (.py); **size:** 22,270 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSocket, Connector, CM; callables: backend, pcm, test_default_live_model_is_gemini_live_1, test_fallbacks_stay_with_the_same_company, test_make_backend_builds_the_duplex_backend_and_needs_a_key, test_connect_creates_an_unstored_interaction_with_the_tools, test_setup_error_is_reported_without_the_key, test_silence_keeps_the_audio_stream_unbroken, test_audio_is_resampled_to_16_khz, test_large_frames_are_scaled_to_1280_px …
- **Imports:** array, asyncio, base64, json, io, unittest.mock, pytest, PIL, freefall.config, freefall.live, freefall.live, freefall.live.fake
- **Inline audit comment:** added

### `tests/test_live_late_disconnect_1374.py`
- **Type:** test / benchmark (.py); **size:** 3,289 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: states, closing_old, test_without_a_retry_the_disconnect_is_still_reported, test_a_retry_that_stopped_normally_gets_no_old_error, test_a_refused_retry_keeps_its_own_error_last, slow_close, run, run, run, refuse
- **Imports:** asyncio, unittest.mock, pytest, test_live, freefall.live.base, freefall.live.fake, freefall.server.session
- **Inline audit comment:** added

### `tests/test_local_decider.py`
- **Type:** test / benchmark (.py); **size:** 3,564 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: decide, test_irreversible_words_get_the_top_level, test_mild_words_get_the_middle_level, test_ordinary_text_is_not_risky, test_only_whole_words_count, test_risky_beats_mild, test_levels_scale_the_scores, test_score_question_uses_its_levels, test_addressed_to_agent_follows_imperative_words, test_other_predicates_have_fixed_answers …
- **Imports:** asyncio, pytest, freefall.decide.base, freefall.decide.local
- **Inline audit comment:** added

### `tests/test_local_decider_word_forms.py`
- **Type:** test / benchmark (.py); **size:** 2,648 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_word_forms_of_risky_words_get_the_top_level, test_word_forms_ignore_case, test_everyday_words_that_share_a_prefix_stay_safe, test_word_forms_follow_the_levels
- **Imports:** pytest, freefall.decide.local
- **Inline audit comment:** added

### `tests/test_local_planner_keeps_jobs_local_1220.py`
- **Type:** test / benchmark (.py); **size:** 6,260 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: env, test_defaults_are_hosted, test_a_local_planner_keeps_the_safety_check_and_voice_local, test_a_hosted_planner_changes_nothing, test_ollama_on_another_host_is_not_local, test_a_flag_names_the_job, test_a_variable_names_the_job, test_the_user_config_names_the_job, test_a_cloned_repo_config_cannot_name_a_hosted_job, test_named_and_kept_local_cannot_be_set_from_outside …
- **Imports:** asyncio, os, pytest, test_ptt_overlay_fits, freefall, freefall.audio.stt, freefall.config, freefall.safety, freefall.server.session, json, freefall.cli
- **Inline audit comment:** added

### `tests/test_local_speech.py`
- **Type:** test / benchmark (.py); **size:** 9,071 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: files, web, test_install_downloads_a_pinned_revision_and_reports_progress, test_overlapping_speech_installs_keep_each_download_intact, test_a_wrong_or_failed_download_never_looks_installed, test_install_reuses_a_verified_copy, test_speech_model_command, no_extra, test_without_the_extra_install_says_so_and_installs_nothing, test_nothing_installs_python_packages_at_runtime …
- **Imports:** ast, asyncio, hashlib, os, re, subprocess, tomllib, pathlib, httpx, pytest, freefall.audio, freefall.audio.stt
- **Inline audit comment:** added

### `tests/test_local_timeout_1225.py`
- **Type:** test / benchmark (.py); **size:** 3,579 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Slow; callables: test_a_loopback_server_gets_the_local_timeout, test_anything_else_keeps_the_default, test_the_pooled_client_uses_it, test_the_hint_names_the_flag_for_a_local_model_on_linux, test_the_hint_is_never_cut, test_a_local_model_read_timeout_tells_the_linux_client_what_helps, run, run, stream
- **Imports:** asyncio, httpx, pytest, brain_host, test_background_recovery, test_server, freefall.config, freefall.providers, freefall.providers._http, freefall.providers.fake, freefall.server.session
- **Inline audit comment:** added

### `tests/test_mcp_decide_label.py`
- **Type:** test / benchmark (.py); **size:** 2,228 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, labels, test_decide_shows_thinking_then_listening, test_decide_during_a_task_keeps_the_task_label, test_a_failed_decide_still_goes_back_to_listening, run, run, run
- **Imports:** asyncio, types, unittest.mock, freefall.config, freefall.server.session, freefall.types
- **Inline audit comment:** added

### `tests/test_mcp_task_outcome.py`
- **Type:** test / benchmark (.py); **size:** 5,554 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: finish, with_session, test_the_mcp_status_says_how_a_task_ended, test_a_running_or_queued_task_has_no_outcome_yet, test_the_user_closing_an_asked_task_ends_needs_input, test_an_unknown_id_is_an_error_never_another_task, failing_id, test_a_failed_id_leaves_the_active_task_and_database_unchanged, test_adding_a_second_task_without_activating_leaves_the_first_alone, test_activating_a_second_task_queues_the_first_in_one_step …
- **Imports:** asyncio, json, types, unittest.mock, pytest, freefall.brain, freefall.config, freefall.server, freefall.server.session, freefall.tasks, freefall.server
- **Inline audit comment:** added

### `tests/test_mcp_tool_errors.py`
- **Type:** test / benchmark (.py); **size:** 2,169 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: error_text, test_a_bad_call_is_a_tool_error_with_a_sentence, test_point_says_the_instruction_is_missing, run, run
- **Imports:** __future__, asyncio, pytest, mcp.shared.memory, freefall.mcp, test_server
- **Inline audit comment:** added

### `tests/test_mic_feedback.py`
- **Type:** test / benchmark (.py); **size:** 2,860 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: judged, outage, test_mic_reports_failure_before_retry_and_keeps_listening, run, mic
- **Imports:** asyncio, types, unittest.mock, pytest, freefall, freefall.config, freefall.decide
- **Inline audit comment:** added

### `tests/test_migrate_monorepo.py`
- **Type:** test / benchmark (.py); **size:** 1,464 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: load, before_move, test_moves_are_possible, test_every_edit_finds_its_file_and_text
- **Imports:** importlib.util, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_missing_key.py`
- **Type:** test / benchmark (.py); **size:** 1,042 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_missing_key_is_raised_before_any_work, test_a_keyless_provider_is_not_blocked, run, run
- **Imports:** asyncio, pytest, test_firstrun, freefall.config, freefall.server.dispatch
- **Inline audit comment:** added

### `tests/test_missing_key_544.py`
- **Type:** test / benchmark (.py); **size:** 7,489 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _next_error, test_typed_request_without_key_says_no_key_for_the_provider, test_spoken_request_without_key_says_no_key_not_speech_failure, test_the_missing_key_fix_fits_the_clients_platform, test_keyless_local_model_is_not_refused, test_doctor_marks_the_selected_model_without_key_as_fail, test_doctor_says_the_terminal_fix_does_not_apply_to_the_app, test_doctor_fails_when_the_app_model_has_no_saved_key, test_every_no_key_message_starts_the_same_way, test_run_voice_with_a_local_whisper_server_is_not_refused …
- **Imports:** asyncio, json, types, pytest, test_firstrun, freefall.audio.stt, freefall.cli, freefall.config
- **Inline audit comment:** added

### `tests/test_model_blip_retry.py`
- **Type:** test / benchmark (.py); **size:** 8,309 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run, test_a_blip_before_any_line_is_planned_once_more, test_retry_after_is_honoured_up_to_five_seconds, test_two_blips_in_a_row_stop_with_a_next_step, test_other_failures_are_not_retried, test_a_refused_key_says_where_to_fix_it, test_never_again_once_a_line_of_the_turn_went_out, test_a_stop_during_the_wait_ends_the_task_without_planning_again, test_once_per_turn_a_later_turn_may_retry_too, test_next_steps_by_cause …
- **Imports:** asyncio, httpx, pytest, freefall.decide.fake, freefall.providers, freefall.providers.base, test_brain, test_unreadable_reply_retry
- **Inline audit comment:** added

### `tests/test_model_errors.py`
- **Type:** test / benchmark (.py); **size:** 7,978 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: key, responses, fail_with, test_responses_http_error_keeps_the_reason, test_responses_reply_that_is_not_a_stream_says_so, test_non_stream_reply_stops_the_brain_without_resending_the_screen, test_responses_malformed_event_says_so, test_responses_failed_event_keeps_the_reason, test_error_text_names_the_host_and_hides_urls, test_error_text_scrubs_before_cutting …
- **Imports:** asyncio, json, httpx, pytest, freefall.brain, freefall.config, freefall.providers, freefall.providers.base, freefall.redact, freefall.server.session, freefall.types, test_brain
- **Inline audit comment:** added

### `tests/test_model_space_qwen35_holo_1509.py`
- **Type:** test / benchmark (.py); **size:** 2,097 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: click_for, test_qwen35_points_on_the_grid_and_lands_in_frame_pixels, test_holo31_points_on_the_grid_and_lands_in_frame_pixels, test_pixel_models_are_unchanged, test_config_override_still_wins
- **Imports:** pytest, freefall.commands, freefall.config, freefall.providers
- **Inline audit comment:** added

### `tests/test_mouse_hold.py`
- **Type:** test / benchmark (.py); **size:** 2,556 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, test_gemini_mouse_down_up_map_to_hold_release, test_mouse_hold_drag_release_events, test_mouse_hold_is_risk_checked, test_gemini_vendors_registered
- **Imports:** asyncio, pytest, freefall.act.events, freefall.act.mapping, freefall.commands, freefall.decide.fake, freefall.providers.gemini_computer_use, freefall.safety.gate, brain_host, freefall.config, freefall.providers
- **Inline audit comment:** added

### `tests/test_msi_paths.py`
- **Type:** test / benchmark (.py); **size:** 2,238 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_msi_uses_literal_checkout_paths
- **Imports:** os, shutil, subprocess, sys, pathlib, pytest, test_check_msi
- **Inline audit comment:** added

### `tests/test_msi_rustflags.py`
- **Type:** test / benchmark (.py); **size:** 2,693 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_msi_restores_rustflags
- **Imports:** os, shutil, subprocess, sys, pathlib, pytest, test_check_msi
- **Inline audit comment:** added

### `tests/test_msi_wix.py`
- **Type:** test / benchmark (.py); **size:** 1,943 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_wix_cache_follows_the_requested_version
- **Imports:** shutil, subprocess, sys, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_mss_capture.py`
- **Type:** test / benchmark (.py); **size:** 1,319 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Shot; callables: test_mss_reads_raw_pixels_without_retaining_the_capture_buffer, bgra
- **Imports:** contextlib, types, mss, pytest, mss.screenshot, PIL, freefall.capture.backends, freefall.capture.gate, freefall.types
- **Inline audit comment:** added

### `tests/test_nemotron_decider.py`
- **Type:** test / benchmark (.py); **size:** 8,545 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, server, ok, test_answers_have_the_same_shape_as_jev, test_gate_verdict_has_the_same_shape_as_with_jev, test_bad_output_raises_malformed_decision, test_gate_asks_on_bad_output, test_speech_check_skips_the_utterance_on_bad_output, test_an_unreachable_server_is_a_failed_decider_like_any_other, test_no_key_is_sent_and_nothing_leaks …
- **Imports:** __future__, asyncio, json, logging, contextlib, unittest.mock, httpx, pytest, freefall.audio.voice, freefall.commands, freefall.decide.base, freefall.decide.jev
- **Inline audit comment:** added

### `tests/test_no_wait_for.py`
- **Type:** test / benchmark (.py); **size:** 3,831 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: wait_for_calls, test_nothing_in_src_calls_asyncio_wait_for, test_the_check_sees_every_spelling, is_module
- **Imports:** __future__, ast, pathlib, freefall
- **Inline audit comment:** added

### `tests/test_ollama_api_key_1276.py`
- **Type:** test / benchmark (.py); **size:** 2,142 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: env, ollama, test_ollama_api_key_is_sent_as_bearer, test_a_key_for_another_server_never_goes_to_ollama, test_stock_ollama_sends_no_key, test_ollamas_key_goes_to_ollama_only, test_ollama_still_needs_no_key_and_errors_hide_it
- **Imports:** pytest, freefall, freefall.config, freefall.redact, freefall.cli
- **Inline audit comment:** added

### `tests/test_open_links.py`
- **Type:** test / benchmark (.py); **size:** 6,325 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, test_instant_link_is_one_gated_command, test_unknown_scheme_never_falls_back_to_a_planner, test_malformed_link_is_rejected, test_app_folder_and_longer_tasks_keep_their_meaning, test_sentence_punctuation_only_leaves_a_bare_domain, test_open_with_a_full_stop_follows_the_lead_rule, test_tld_list_is_the_iana_root_zone, test_url_is_not_compared_to_the_frontmost_app_name, test_wire_opens_without_planner_and_refuses_unknown_scheme …
- **Imports:** asyncio, pytest, freefall, freefall.commands, freefall.safety.gate, test_brain, test_instant, brain_host, freefall.tlds
- **Inline audit comment:** added

### `tests/test_open_links_release_checks.py`
- **Type:** test / benchmark (.py); **size:** 4,323 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, test_must_deny_schemes, test_must_deny_malformed_or_extra_mail_fields, test_must_allow_web_links_and_mail_drafts, frame, test_sending_the_draft_still_asks
- **Imports:** asyncio, pytest, freefall, freefall.commands, freefall.safety.gate, freefall.types, brain_host
- **Inline audit comment:** added

### `tests/test_openai_adapters.py`
- **Type:** test / benchmark (.py); **size:** 12,015 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: AdapterTests, Fake, Stream; callables: mock_http, test_decisions_batch, test_jev, test_nemotron, test_nemotron_refuses_a_screenshot_alone, test_nemotron_spec_needs_no_key, test_jev_text_only_omits_image_header, test_jev_openrouter, test_jev_openrouter_spec_is_opt_in, test_invalid_and_empty …
- **Imports:** json, contextlib, unittest, unittest.mock, httpx, freefall.decide.base, freefall.decide.jev, freefall.decide.nemotron, freefall.decide.openai_decisions, freefall.decide.structured, freefall.providers.base, freefall.providers.openai_realtime
- **Inline audit comment:** added

### `tests/test_openrouter_reasoning.py`
- **Type:** test / benchmark (.py); **size:** 3,358 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sse, run, provider, test_reasoning_off_by_default, test_mandatory_reasoning_retries_once_at_low_effort_with_headroom, test_other_400s_are_not_retried, test_a_second_refusal_is_raised_not_looped, test_a_500_mentioning_reasoning_is_not_retried, handle, go
- **Imports:** __future__, asyncio, json, unittest.mock, httpx, pytest, freefall.providers.base, freefall.providers.openrouter
- **Inline audit comment:** added

### `tests/test_owner_token.py`
- **Type:** test / benchmark (.py); **size:** 9,280 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _create, test_the_apps_brain_gives_another_local_client_no_session, test_the_brain_proves_the_owner_token_only_to_the_app, test_mcp_control_still_reaches_the_apps_session, test_another_client_cannot_turn_confirmations_off_or_allow_drive, test_another_client_asking_for_drive_at_session_create_is_refused, test_the_app_that_started_the_brain_sets_the_users_settings, test_any_client_may_make_a_session_stricter, test_drive_allowed_in_the_brains_config_lets_other_clients_ask_for_drive, test_the_brains_own_confirmations_off_applies_to_every_client …
- **Imports:** asyncio, json, sys, pathlib, pytest, websockets.exceptions, test_server, ws_test_server, freefall.config, freefall.server, freefall.server.session, freefall
- **Inline audit comment:** added

### `tests/test_planner_chat_return.py`
- **Type:** test / benchmark (.py); **size:** 28,900 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Stub, FakeFront; callables: el, replay, run, test_return_in_a_chat_box_asks_when_the_decider_scores_it_low, test_return_in_a_chat_box_asks_with_no_model_decider_and_no_send_word, test_return_with_unknown_focus_still_asks, test_a_send_word_in_the_task_still_makes_the_offline_check_ask_at_the_click, test_return_in_a_search_or_address_field_runs_without_asking, verdict, test_return_into_a_text_input_asks_whatever_the_score …
- **Imports:** asyncio, json, pytest, freefall.brain.loop, freefall.server.dispatch, freefall.commands, freefall.decide.fake, freefall.providers.fake, freefall.safety.gate, brain_host, test_elements, test_server
- **Inline audit comment:** added

### `tests/test_planner_repeats.py`
- **Type:** test / benchmark (.py); **size:** 4,662 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_failed_done_check_does_not_reset_repeated_clicks, test_a_failed_verifier_check_does_not_reset_repeated_actions, test_shorter_third_attempt_reports_only_the_skipped_prefix, test_retries_with_a_changed_screen_can_make_progress, test_a_failed_done_check_does_not_settle_twice, test_stuck_error_omits_typed_text, test_different_text_after_two_attempts_is_still_a_new_action, test_app_skips_just_the_repeated_line_and_finishes_the_check, settle, run …
- **Imports:** asyncio, pytest, freefall.config, freefall.providers.fake, freefall.server.session, freefall.types, test_brain
- **Inline audit comment:** added

### `tests/test_platform.py`
- **Type:** test / benchmark (.py); **size:** 6,992 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_pc_prompts_use_ctrl_shortcuts, test_macos_prompt_and_the_fallback_to_the_brains_own_os, test_session_create_reads_the_platform, test_gate_uses_the_clients_platform_not_the_brains, test_instant_zoom_uses_ctrl_off_macos, test_a_windows_session_plans_ctrl_end_to_end, create, run
- **Imports:** asyncio, json, types, pytest, brain_host, ws_test_server, freefall, freefall.brain.prompt, freefall.commands, freefall.config, freefall.safety.gate, freefall.server
- **Inline audit comment:** added

### `tests/test_point_decline.py`
- **Type:** test / benchmark (.py); **size:** 4,744 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ScriptedPointer, SwallowingPointer; callables: _brain, test_declined_point_line_then_return, test_a_declined_point_line_stops_lines_the_gate_would_allow, test_a_failed_point_line_stops_the_run, test_a_point_line_that_raises_stops_the_run, test_an_approved_point_line_lets_the_run_go_on, __init__, point, confirm, execute …
- **Imports:** asyncio, pytest, freefall.act.executor, freefall.config, freefall.decide, freefall.point.dexter, test_brain
- **Inline audit comment:** added

### `tests/test_pointer.py`
- **Type:** test / benchmark (.py); **size:** 28,593 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDexter, ScriptedPointer, Bridge; callables: _mac_brain, masked_jpeg, ring_with, pack, rows, dexter, run_pointer, test_decode_rejects_malformed_server_messages, test_classify_reads_each_dexter_gesture, test_lane_maps_gestures_to_gated_freefall_lines …
- **Imports:** asyncio, json, contextlib, io, msgpack, pytest, PIL, ws_test_server, freefall.act.executor, freefall.act.quartz, freefall.brain, freefall.capture.ring
- **Inline audit comment:** added

### `tests/test_privacy.py`
- **Type:** test / benchmark (.py); **size:** 4,447 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: jpeg, app_only, whole_screen, test_target_app_only_passes, test_frame_guard_checks_window_rects_and_fails_closed, test_tripped_guard_ends_live_and_refuses_a_new_one, test_frame_guard_drops_new_sizes_until_it_learns_their_rects, test_frames_held_over_two_seconds_trip_the_guard, test_a_passing_frame_resets_the_held_streak, test_session_drops_guarded_frames_before_the_ring …
- **Imports:** io, pytest, PIL, freefall.privacy, asyncio, freefall.config, freefall.server.session, freefall.privacy, freefall.privacy, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_private_drive_shortcuts.py`
- **Type:** test / benchmark (.py); **size:** 3,394 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: press, test_private_drive_refuses_system_shortcuts_and_screenshots, test_ordinary_shortcuts_still_run, test_a_screenshot_chord_is_refused_with_the_rest_of_its_turn, test_spotlight_is_refused_in_private_drive, test_the_session_sets_private_drive_only_for_drive_with_a_shared_app, run
- **Imports:** asyncio, pytest, brain_host, test_brain, test_server, freefall.brain.loop, freefall.commands
- **Inline audit comment:** added

### `tests/test_protocol_spec.py`
- **Type:** test / benchmark (.py); **size:** 16,727 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWS; callables: repo_root, events, envelope, errors, test_schema_is_valid_and_examples_validate, test_envelope_enum_and_dispatch_cover_every_event_once, test_bad_frames_are_rejected, test_media_header_and_modes_match_the_brain, _const, received_by_brain …
- **Imports:** ast, asyncio, json, re, io, pathlib, pytest, jsonschema, PIL, freefall, freefall.config, freefall.server
- **Inline audit comment:** added

### `tests/test_provider_sse.py`
- **Type:** test / benchmark (.py); **size:** 2,256 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: collect, test_comments_alone_are_not_stream_data, test_stream_can_finish_without_text, test_multiline_event_keeps_nested_data_and_ignores_comments, test_blank_line_discards_incomplete_event_and_eof_keeps_last_event, test_single_line_events_without_blank_separators, test_bad_line_does_not_hide_next_complete_object, stream
- **Imports:** asyncio, httpx, pytest, freefall.providers, freefall.providers.base, freefall.providers.openai_compatible
- **Inline audit comment:** added

### `tests/test_provider_warm.py`
- **Type:** test / benchmark (.py); **size:** 6,532 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: codex, stub_settings, app_servers, session, run_task, config, test_the_app_server_starts_when_the_session_opens_and_serves_the_first_task, test_a_request_during_the_start_waits_for_it_and_starts_no_second_one, test_closing_the_session_mid_start_leaves_no_app_server, test_other_planners_start_nothing …
- **Imports:** asyncio, json, stat, sys, time, tempfile, types, websockets.asyncio.client, websockets.asyncio.server, pytest, test_chatgpt_provider, freefall.config
- **Inline audit comment:** added

### `tests/test_providers.py`
- **Type:** test / benchmark (.py); **size:** 21,287 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sse, mock, collect, cfg_with, test_anthropic_stream, test_gemini_stream, test_openrouter_and_compatible, test_ollama_uses_ollama_api_key_when_set, test_deepseek_stream, test_deepseek_needs_its_key …
- **Imports:** asyncio, json, httpx, pytest, freefall.config, freefall.decide, freefall.providers, freefall.providers.base, freefall.types, freefall.config, freefall.config, freefall.config
- **Inline audit comment:** added

### `tests/test_providers_plus.py`
- **Type:** test / benchmark (.py); **size:** 22,908 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeServer, Handler; callables: _loopback, offline, server, sse, collect, tool_call_events, vercel_cfg, test_vercel_chat_with_image_and_tool_call_round_trip, test_vercel_needs_a_named_model_and_a_key, test_vercel_errors_never_carry_the_key …
- **Imports:** __future__, asyncio, json, socket, threading, http.server, pytest, freefall, freefall.cli, freefall.config, freefall.providers, freefall.providers.base
- **Inline audit comment:** added

### `tests/test_ptt_overlay_fits.py`
- **Type:** test / benchmark (.py); **size:** 8,250 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Raises, _Says; callables: test_overlay_limit_matches_the_app, _listen, _closed_port, test_no_local_whisper_server_fits_and_logs_the_detail, test_local_whisper_failures_fit, test_every_transcription_failure_fits, test_missing_speech_key_still_names_the_vendor, test_task_start_and_stop_failures_fit, test_no_speech_empty_busy_and_too_long_fit, run …
- **Imports:** pathlib, asyncio, socket, httpx, pytest, test_server, test_voice_local, freefall.audio, freefall.audio.local_speech, freefall.config, freefall.server, freefall.server.session
- **Inline audit comment:** added

### `tests/test_python_dash_m.py`
- **Type:** test / benchmark (.py); **size:** 970 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run_module, test_python_dash_m_prints_usage, test_python_dash_m_passes_the_exit_code_through
- **Imports:** os, subprocess, sys, pathlib
- **Inline audit comment:** added

### `tests/test_redact.py`
- **Type:** test / benchmark (.py); **size:** 8,759 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: keys, mock, fail_with, test_json_message_echoing_the_key_is_scrubbed, test_plain_text_body_echoing_headers_and_query_is_scrubbed, test_configured_value_without_a_known_shape_is_scrubbed, test_key_at_the_cut_off_is_not_left_half_visible, test_stream_error_event_is_scrubbed, test_error_codes_survive, test_redact_shapes_and_custom_key_env …
- **Imports:** asyncio, json, httpx, pytest, freefall.config, freefall.providers, freefall.providers.base, freefall.redact, freefall.types, time, freefall.redact
- **Inline audit comment:** added

### `tests/test_refused_retry_asks_again.py`
- **Type:** test / benchmark (.py); **size:** 3,994 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, to_the_end, run_task, approve_then_refuse, test_a_no_on_the_retry_stops_the_task, test_a_yes_on_the_retry_runs_it, test_a_third_identical_attempt_is_neither_asked_nor_posted, run, script, script …
- **Imports:** asyncio, json, pytest, freefall.decide.fake, brain_host, test_background_recovery, test_server
- **Inline audit comment:** added

### `tests/test_refused_turns_stop_1226.py`
- **Type:** test / benchmark (.py); **size:** 3,505 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_planner_that_only_writes_refused_lines_stops_early, test_a_turn_that_runs_a_line_resets_the_count, run, run
- **Imports:** asyncio, json, brain_host, test_background_recovery, test_server, freefall.brain.loop
- **Inline audit comment:** added

### `tests/test_release_files.py`
- **Type:** test / benchmark (.py); **size:** 3,976 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: make, test_the_expected_release_passes, test_one_installer_is_enough, test_any_other_file_fails, test_a_subfolder_fails, test_no_installer_fails, test_sha256sums_must_match_the_files_exactly, test_binary_mode_lines_are_read, test_release_yml_releases_dist_only_after_the_check
- **Imports:** __future__, hashlib, importlib.util, re, pathlib, pytest
- **Inline audit comment:** added

### `tests/test_replan_ax.py`
- **Type:** test / benchmark (.py); **size:** 7,360 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _table, _brain, _frame, test_an_unchanged_table_means_no_upload, test_a_new_table_with_the_same_contents_is_still_the_same, test_changed_elements_need_the_model, test_a_changed_value_needs_the_model, test_when_it_cannot_tell_it_asks, _watch, _asked …
- **Imports:** asyncio, freefall.decide.fake, freefall.elements, freefall.types, test_brain
- **Inline audit comment:** added

### `tests/test_replay.py`
- **Type:** test / benchmark (.py); **size:** 3,479 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_replay_instant_commands_without_their_arguments, test_replay_selects_latest_app_session_by_modification_time, test_replay_ignores_directories_with_jsonl_suffix, test_replay_redirected_output, test_replay_error_with_unencodable_path, run
- **Imports:** asyncio, json, os, contextlib, io, pytest, freefall.cli, freefall.telemetry, test_routines
- **Inline audit comment:** added

### `tests/test_replay_bom.py`
- **Type:** test / benchmark (.py); **size:** 1,552 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_replay_accepts_powershell_utf8_without_changing_event_text, test_replay_rejects_a_bom_anywhere_but_byte_zero, test_replay_bom_before_blank_line_preserves_partial_tail_diagnostic
- **Imports:** codecs, pytest, freefall.cli, freefall.telemetry
- **Inline audit comment:** added

### `tests/test_replay_path.py`
- **Type:** test / benchmark (.py); **size:** 1,671 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_replay_refuses_a_character_device, test_the_reader_refuses_a_character_device, test_the_reader_refuses_a_fifo_instead_of_blocking, test_a_real_run_log_still_replays, test_a_missing_run_log_still_says_it_does_not_exist
- **Imports:** os, sys, pytest, freefall.cli, freefall.telemetry
- **Inline audit comment:** added

### `tests/test_replay_tail.py`
- **Type:** test / benchmark (.py); **size:** 2,524 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: log_lines, test_replay_shows_timings_before_an_incomplete_final_record, test_replay_reports_other_malformed_records_without_a_traceback, test_replay_accepts_a_valid_final_record_without_newline, test_read_run_remains_strict_for_benchmark_callers
- **Imports:** json, pytest, freefall.cli, freefall.clock, freefall.telemetry
- **Inline audit comment:** added

### `tests/test_reply_cut.py`
- **Type:** test / benchmark (.py); **size:** 4,230 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CutProvider; callables: _run, test_the_finished_line_runs_and_the_cut_line_does_not, test_a_reply_cut_before_any_newline_runs_nothing, test_a_finished_reply_still_runs_its_unterminated_last_line, test_adapters_say_when_the_reply_stopped_at_the_limit, _fill, stream
- **Imports:** asyncio, pytest, freefall.providers, freefall.providers.fake, test_brain, test_providers, test_providers
- **Inline audit comment:** added

### `tests/test_report_width.py`
- **Type:** test / benchmark (.py); **size:** 3,903 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: doctor, fits, test_no_line_runs_past_the_terminal, test_a_long_line_keeps_every_word_when_it_wraps, test_a_wide_terminal_prints_the_line_whole, test_the_fix_list_keeps_its_numbers_on_a_narrow_terminal, test_a_very_narrow_terminal_stops_at_the_floor_instead_of_crashing, run
- **Imports:** __future__, re, unittest.mock, pytest, freefall, freefall.config, freefall.capture
- **Inline audit comment:** added

### `tests/test_risk_word_forms.py`
- **Type:** test / benchmark (.py); **size:** 11,003 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _mac_brain, offline_score, floor_asks, test_word_forms_score_high_offline, test_word_forms_trigger_the_name_floor, test_longer_words_and_states_do_not_match, test_the_name_floor_leaves_them_alone, test_joined_names_score_high_offline, test_joined_names_trigger_the_name_floor, test_an_icon_button_known_only_by_its_id_asks …
- **Imports:** asyncio, random, re, pytest, freefall.commands, freefall.decide, freefall.decide.fake, freefall.decide, freefall.decide.local, freefall.elements, freefall.safety.gate, test_elements
- **Inline audit comment:** added

### `tests/test_routine_errors.py`
- **Type:** test / benchmark (.py); **size:** 3,333 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: routine, refusal, test_a_good_set_loads_and_matches, test_the_list_itself_is_named, test_the_limit_says_how_many_arrived, test_an_entry_that_is_not_an_object_is_numbered, test_an_entry_with_another_shape_names_the_fields, test_a_bad_name_is_numbered_and_explained, test_a_duplicate_names_the_name_and_both_entries, test_a_plan_missing_a_field_names_the_field …
- **Imports:** __future__, pytest, freefall.server.routines
- **Inline audit comment:** added

### `tests/test_routine_replay_asks_again.py`
- **Type:** test / benchmark (.py); **size:** 6,169 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: press, test_every_replay_of_a_risky_press_asks_again, test_a_yes_given_while_recording_is_not_saved_and_replay_asks_again, test_a_routine_cannot_type_credentials_or_its_own_text, test_a_search_field_that_became_secure_is_not_typed_into, test_esc_twice_during_a_replay_stops_before_the_next_step, test_a_step_stopped_before_it_was_sent_ends_the_replay, run, run, run …
- **Imports:** asyncio, json, pytest, freefall.providers.fake, freefall.tasks.routines, test_routine_steps, test_routines, freefall.act.executor, freefall.brain.loop, freefall.server.dispatch
- **Inline audit comment:** added

### `tests/test_routine_steps.py`
- **Type:** test / benchmark (.py); **size:** 5,499 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: table, command, search, test_record_only_the_request_and_portable_references, test_only_successful_nonempty_tasks_are_candidates, test_require_one_live_enabled_match, test_coordinate_click_uses_the_element_at_the_point_or_hands_off, test_sensitive_typing_disqualifies_the_whole_task_and_cannot_replay, test_no_free_typing_unrequested_values_or_partial_overflow, test_no_credentials_in_the_original_request …
- **Imports:** json, pytest, freefall.commands, freefall.elements, freefall.tasks.routines
- **Inline audit comment:** added

### `tests/test_routines.py`
- **Type:** test / benchmark (.py); **size:** 21,740 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: App; callables: app, test_save_then_replay_uses_the_current_elements_and_zero_planner_requests, test_changed_label_hands_only_the_remaining_work_to_normal_planning, send_plan, test_confirm_each_send_and_never_replan_denial, test_escape_and_busy_during_replay, test_missing_ack_is_not_a_reason_to_repeat_an_action, test_guide_target_capture_and_consent_remain_boundaries, test_no_implicit_access_by_history_or_mcp_and_no_cross_session_catalog, test_bad_registration_is_atomic_and_no_client_can_upload_command_lines …
- **Imports:** asyncio, json, contextlib, pytest, freefall.config, freefall.decide.fake, freefall.providers.fake, freefall.server.session, freefall.telemetry, test_protocol_spec, test_routine_steps, types
- **Inline audit comment:** added

### `tests/test_safety_decider_fallback.py`
- **Type:** test / benchmark (.py); **size:** 6,591 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _StubDecider, _TextOnlyDecider, Mute, Broken; callables: _mac_brain, risk, check, test_empty_decider_answers_ask, test_missing_score_asks, test_non_finite_score_is_rejected, test_hole_5_a_non_finite_score_asks, test_hole_6_an_answer_with_another_name_does_not_count, test_hole_6_the_risk_answer_is_found_whatever_its_place, test_hole_7_an_out_of_range_score_asks …
- **Imports:** __future__, asyncio, pytest, freefall.commands, freefall.decide.base, freefall.decide.fake, freefall.safety.gate, brain_host
- **Inline audit comment:** added

### `tests/test_safety_tasks_capture.py`
- **Type:** test / benchmark (.py); **size:** 57,235 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run, test_deny_dangerous_text_without_asking_decider, test_deny_sees_through_shell_obfuscation_and_multiline_asks, test_deny_sees_a_backslash_before_a_dash, test_windows_deny_sees_through_shell_obfuscation, test_windows_deny_drops_every_caret_with_backticks_and_quotes, test_windows_normalizing_only_adds_denies, test_windows_deny_check_stays_fast_at_the_type_cap, test_windows_launch_check_stays_fast_at_the_type_cap, test_rule_confirm_beats_low_risk …
- **Imports:** asyncio, json, time, pathlib, pytest, brain_host, PIL, freefall.capture.gate, freefall.capture.ring, freefall.commands, freefall.decide.fake, freefall.safety.gate
- **Inline audit comment:** added

### `tests/test_serve_args.py`
- **Type:** test / benchmark (.py); **size:** 1,103 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_port_outside_the_range_is_refused, test_a_host_that_cannot_be_resolved_is_refused
- **Imports:** pytest, freefall.cli
- **Inline audit comment:** added

### `tests/test_server.py`
- **Type:** test / benchmark (.py); **size:** 25,793 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner, Backend, Keep; callables: frame, send, until, client, ack, test_streaming_and_audio, test_nack_stops_pending_and_requires_fresh_frame, test_held_modifier_runs_without_confirmation_but_delete_asks, test_confirmations_off_never_asks, test_consent_confirmation_and_revocation …
- **Imports:** asyncio, json, contextlib, io, pytest, PIL, mcp.shared.memory, brain_host, ws_test_server, freefall.config, freefall.mcp, freefall.decide.fake
- **Inline audit comment:** added

### `tests/test_session_audio_stop.py`
- **Type:** test / benchmark (.py); **size:** 2,722 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner; callables: test_stop_cancels_the_planner_before_waiting_for_speech_cleanup, run, transcribe, send, stream
- **Imports:** asyncio, json, types, pytest, freefall.config, freefall.providers.fake, freefall.server.session, test_server
- **Inline audit comment:** added

### `tests/test_session_chords.py`
- **Type:** test / benchmark (.py); **size:** 3,045 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: press, test_session_chords_are_system_shortcuts_on_macos, test_ordinary_quit_and_escape_chords_still_run, test_session_chords_are_macos_only, test_a_lock_chord_is_refused_with_the_rest_of_its_turn, test_private_drive_feedback_off_macos_does_not_claim_keys_go_to_the_app
- **Imports:** asyncio, pytest, brain_host, test_brain, freefall.brain.loop, freefall.commands
- **Inline audit comment:** added

### `tests/test_session_timeout.py`
- **Type:** test / benchmark (.py); **size:** 1,054 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_session_timeout_reports_a_stopped_task_with_a_timeout_reason, run, wait_for_model
- **Imports:** asyncio, types, unittest.mock, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_settle_race.py`
- **Type:** test / benchmark (.py); **size:** 15,004 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner; callables: jpeg, frame, click_then_done, run_click, test_heartbeat_before_ack_settles_at_once, test_frame_captured_before_the_input_never_settles, test_frame_whose_metadata_lags_its_jpeg_never_settles, test_older_client_without_captured_keeps_the_ack_rule, test_shows_after_rules, test_ring_waits_by_capture_time …
- **Imports:** asyncio, time, io, PIL, brain_host, freefall.act.executor, freefall.capture.ring, freefall.decide.fake, freefall.providers.fake, freefall.server.session, freefall.types, test_server
- **Inline audit comment:** added

### `tests/test_shutdown_control.py`
- **Type:** test / benchmark (.py); **size:** 3,761 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: HangingSession, RecordingHub; callables: open_control, test_cancelling_the_brain_cancels_a_control_request_in_flight, test_cancel_control_with_nothing_in_flight_returns_at_once, __init__, call, close, run, run, __init__
- **Imports:** asyncio, json, sys, time, pathlib, pytest, freefall.server, freefall.config, ws_test_server
- **Inline audit comment:** added

### `tests/test_sources_compile.py`
- **Type:** test / benchmark (.py); **size:** 1,628 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sources, test_every_source_file_compiles, test_a_stray_branch_label_is_caught, test_sources_are_found
- **Imports:** pathlib
- **Inline audit comment:** added

### `tests/test_spec_errors.py`
- **Type:** test / benchmark (.py); **size:** 1,554 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_an_unknown_provider_vendor_is_a_config_error, test_a_provider_spec_without_a_model_is_a_config_error, test_an_unknown_decider_is_a_config_error, test_a_usable_spec_still_builds, test_the_run_command_reports_a_bad_provider_without_a_traceback
- **Imports:** pytest, freefall.cli, freefall.config, freefall.decide, freefall.providers
- **Inline audit comment:** added

### `tests/test_speech_fallback.py`
- **Type:** test / benchmark (.py); **size:** 8,181 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _route, _started, test_a_downloaded_model_on_this_computer_answers_when_the_configured_one_cannot, test_the_configured_speech_comes_first, test_too_long_is_not_retried_on_another_model, test_with_nothing_on_this_computer_the_app_is_told_it_may_use_its_own, test_a_failing_downloaded_model_reports_the_configured_error, test_a_failure_after_the_speech_was_recognized_never_asks_for_a_fallback, test_silence_never_asks_for_a_fallback, test_downloaded_picks_a_ready_model_other_than_the_configured_one …
- **Imports:** asyncio, pytest, test_ptt_overlay_fits, freefall.audio, freefall.audio.local_speech, freefall.audio.stt, freefall.config, freefall.server, freefall.server.session, pathlib, json
- **Inline audit comment:** added

### `tests/test_speech_model_storage.py`
- **Type:** test / benchmark (.py); **size:** 2,717 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: folder, test_install_reports_unusable_model_folder, test_install_reports_failed_partial_file_cleanup, denied, test_remove_does_not_claim_success_if_files_remain, test_locked_file_can_be_removed_after_the_reader_closes, test_already_absent_model_is_a_success
- **Imports:** signal, sys, pytest, freefall.audio, freefall.cli
- **Inline audit comment:** added

### `tests/test_stale_voice.py`
- **Type:** test / benchmark (.py); **size:** 2,867 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: DelayedPartial; callables: test_late_partial_cannot_emit_an_intent_after_final, test_input_failure_cancels_pending_partial, test_running_intent_callback_can_receive_final_before_finishing, __init__, transcribe, scenario, scenario, scenario, chunks, chunks …
- **Imports:** asyncio, pytest, freefall.audio
- **Inline audit comment:** added

### `tests/test_stop_before_send.py`
- **Type:** test / benchmark (.py); **size:** 20,964 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Gate, Sink, LabelSession; callables: macos_brain, build, dispatch, stop_on, test_a_stop_during_the_recheck_sends_nothing_again, test_without_a_stop_the_recheck_still_resends, test_the_recheck_gets_the_same_plan_keywords, test_a_stop_between_dispatch_entry_and_post_sends_nothing, test_a_yes_given_after_stop_sends_nothing, test_a_stop_that_lands_during_a_hold_mouse_gate_leaves_the_button_up …
- **Imports:** asyncio, time, pytest, freefall.act.executor, freefall.act.quartz, freefall.brain, freefall.brain.loop, freefall.capture.ring, freefall.clock, freefall.commands, freefall.decide.fake, freefall.elements
- **Inline audit comment:** added

### `tests/test_storage_paths.py`
- **Type:** test / benchmark (.py); **size:** 2,196 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_blank_storage_directory_names_the_setting, test_an_empty_data_directory_cannot_write_notes_here, test_an_empty_runs_directory_stops_before_session_setup, test_only_the_final_paths_matter_and_an_explicit_dot_is_valid
- **Imports:** json, pytest, freefall, freefall.config
- **Inline audit comment:** added

### `tests/test_stream_repeats.py`
- **Type:** test / benchmark (.py); **size:** 10,478 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Restarting, Lossy, Backend, S, clock; callables: _typed, _through, test_unreliable_delivery_comes_out_once_and_in_order, test_a_reply_started_over_runs_only_what_is_new, test_a_restart_with_other_lines_is_not_trusted, test_the_same_offset_with_other_text_is_not_trusted, test_a_gap_that_never_fills_holds_back_what_follows, test_late_chunks_from_a_replaced_attempt_are_dropped, test_plain_text_passes_through_including_intended_repeats, test_pending_chunks_are_bounded …
- **Imports:** asyncio, pytest, freefall.brain.stream_guard, freefall.live.base, freefall.providers.base, freefall.providers.fake, test_brain, freefall.live.agent, test_chatgpt_provider, test_chatgpt_provider, test_chatgpt_provider, test_chatgpt_provider
- **Inline audit comment:** added

### `tests/test_task_asked.py`
- **Type:** test / benchmark (.py); **size:** 1,091 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_asked_is_noted_not_an_error, run, asks
- **Imports:** asyncio, types, unittest.mock, freefall.brain, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_task_failure_messages.py`
- **Type:** test / benchmark (.py); **size:** 6,322 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: finish, test_model_error_reaches_the_user_history_and_log, test_each_status_has_its_own_message, test_unexpected_exception_is_named_not_hidden, test_done_is_not_an_error, test_planner_proxy_error_hides_the_password, test_message_is_bounded, test_model_failure_names_the_model_not_verification, test_multiline_error_is_one_line, test_stuck_never_repeats_typed_text …
- **Imports:** asyncio, types, unittest.mock, pytest, freefall.brain, freefall.config, freefall.server.session, urllib.parse
- **Inline audit comment:** added

### `tests/test_task_ids_across_sessions.py`
- **Type:** test / benchmark (.py); **size:** 7,712 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Writer; callables: control, app_session, hub, test_an_id_from_before_a_reconnect_never_answers_for_a_newer_task, test_ids_keep_counting_across_many_reconnects, test_two_connected_apps_are_still_refused, test_an_id_from_before_a_brain_restart_never_answers_for_a_newer_task, test_hubs_get_numeric_json_safe_ids_from_separate_ranges, test_a_store_without_the_brain_counter_still_counts_from_one, __init__ …
- **Imports:** asyncio, json, contextlib, test_server, ws_test_server, freefall.config, freefall.server, freefall.tasks
- **Inline audit comment:** added

### `tests/test_task_note_ack.py`
- **Type:** test / benchmark (.py); **size:** 3,457 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app_fields, session, updates, test_note_waits_for_acknowledgement, test_note_keeps_the_original_target_while_waiting, test_stop_while_a_note_is_pending, run, run, run, request …
- **Imports:** asyncio, contextlib, unittest.mock, pytest, freefall.config, freefall.server.session, freefall.types
- **Inline audit comment:** added

### `tests/test_task_queries.py`
- **Type:** test / benchmark (.py); **size:** 1,566 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_session_notes_skip_unrelated_tasks, test_summary_fetches_only_unfinished_tasks_in_id_order, record_row
- **Imports:** contextlib, freefall.tasks
- **Inline audit comment:** added

### `tests/test_task_updates.py`
- **Type:** test / benchmark (.py); **size:** 6,121 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app_fields, session, take_updates, test_new_task_does_not_replay_completed_tasks_or_read_their_notes, test_updates_include_both_sides_of_a_switch_and_note_and_origin_changes, test_retry_only_the_undelivered_task, test_note_added_during_delivery_survives_cancellation, test_live_status_reads_notes_only_for_the_last_eight_in_task_order, test_routine_payload_goes_out_even_after_done_was_sent, run …
- **Imports:** asyncio, json, contextlib, unittest.mock, pytest, freefall.config, freefall.live.agent, freefall.server.session, types
- **Inline audit comment:** added

### `tests/test_timing_table.py`
- **Type:** test / benchmark (.py); **size:** 3,445 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: timing, row, split_at, test_display_width_counts_columns_not_characters, test_every_row_is_the_same_width, test_a_wide_command_keeps_the_numbers_where_they_belong, test_a_long_wide_command_is_cut_to_the_column_not_the_character_count, test_an_ascii_command_that_fills_the_column_is_left_alone, test_the_bench_progress_line_lines_up_with_a_wide_name
- **Imports:** __future__, freefall.brain, freefall.clock, freefall.console, freefall.bench_live
- **Inline audit comment:** added

### `tests/test_transient_targets.py`
- **Type:** test / benchmark (.py); **size:** 3,737 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _table, test_the_layer_is_kept_and_marked_in_the_prompt, test_an_unknown_layer_never_reaches_the_prompt, test_duplicate_labels_resolve_to_the_open_popover, test_without_an_open_container_the_higher_one_still_wins, test_a_better_match_behind_still_wins_over_a_weaker_one_on_top, test_the_prompts_say_what_is_on_top_comes_first, _verdict, test_ok_in_a_popover_of_a_delete_dialog_asks, test_ok_in_a_popover_without_a_dialog_runs …
- **Imports:** asyncio, freefall.brain.prompt, freefall.commands, freefall.decide.fake, freefall.elements, freefall.live.resolve, freefall.safety.gate, brain_host
- **Inline audit comment:** added

### `tests/test_unreadable_reply_retry.py`
- **Type:** test / benchmark (.py); **size:** 5,018 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Planner; callables: run, turn_of, test_the_parse_error_is_recognised_and_nothing_else_is, test_an_unreadable_reply_before_any_line_is_planned_once_more, test_a_second_unreadable_reply_for_the_same_turn_stops_with_a_clear_message, test_never_again_once_a_line_of_the_turn_went_out, test_another_provider_error_still_stops_at_once, test_once_per_turn_a_later_turn_may_be_planned_again_too, __init__, stream
- **Imports:** asyncio, freefall.decide.fake, freefall.providers.base, freefall.providers.fake, test_brain
- **Inline audit comment:** added

### `tests/test_update.py`
- **Type:** test / benchmark (.py); **size:** 17,379 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: key, feed_dir, gh, feed, release, test_newer_release_found, test_draft_and_prerelease_ignored, test_same_and_older_ignored, test_newest_of_several_picked_and_bad_tags_skipped, test_signed_manifest_cannot_downgrade …
- **Imports:** __future__, hashlib, io, json, os, sys, pathlib, unittest.mock, pytest, fake_github, freefall, freefall.cli
- **Inline audit comment:** added

### `tests/test_v04_autonomous.py`
- **Type:** test / benchmark (.py); **size:** 4,941 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_instant_windows_os_commands, test_config_unlimited_turns_returns_zero_and_default_unchanged, test_brain_unlimited_turns_runs_past_six_turns, test_task_queue_and_compound_chaining, test_step_scratchpad_stuck_recovery, test_instant_opensky_local_commands
- **Imports:** __future__, asyncio, pytest, freefall, freefall.brain.loop, freefall.brain.planner, freefall.config, freefall.providers.fake, freefall.types, test_brain
- **Inline audit comment:** added

### `tests/test_v05_autonomy.py`
- **Type:** test / benchmark (.py); **size:** 3,727 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_action_journal_lifo_and_reversible_commands, test_compute_inverse_scroll_and_macos, test_oscillation_detector_catches_abab_cycles, test_completion_audio_gate_holds_flushes_and_drops, test_instant_numbered_badges_and_clear_draw
- **Imports:** __future__, freefall, freefall.brain.action_journal
- **Inline audit comment:** added

### `tests/test_vad_empty_frame.py`
- **Type:** test / benchmark (.py); **size:** 414 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_empty_frame_does_not_reset_speech_onset_or_repeat_partial
- **Imports:** freefall.audio.vad
- **Inline audit comment:** added

### `tests/test_vad_noise_escape.py`
- **Type:** test / benchmark (.py); **size:** 4,253 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tone, silence, fan, boundaries, test_a_fan_after_speech_ends_the_utterance, test_silence_still_ends_after_the_hangover, syllables, test_softer_speech_is_not_taken_for_noise, test_speech_loud_sound_never_escapes, test_recorded_speech_with_pauses_is_never_cut_before_it_ends …
- **Imports:** array, math, random, pathlib, freefall.audio, freefall.audio.sources, freefall.audio
- **Inline audit comment:** added

### `tests/test_version.py`
- **Type:** test / benchmark (.py); **size:** 3,196 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_version_is_a_release_version, test_the_package_reports_it, test_the_client_crates_and_their_lock_entries_carry_it, test_the_mac_app_carries_it, test_the_mac_app_shows_it_in_settings, test_the_msi_build_defaults_to_it, test_the_msi_check_example_names_it, test_the_release_workflow_refuses_a_tag_for_another_version
- **Imports:** __future__, plistlib, re, tomllib, pathlib, pytest, freefall
- **Inline audit comment:** added

### `tests/test_voice_decision_errors.py`
- **Type:** test / benchmark (.py); **size:** 3,419 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, run_file, test_failed_decision_is_reported_without_speech_or_provider_details, test_silence_and_background_speech_are_still_no_request, test_later_addressed_speech_can_still_start_a_task
- **Imports:** asyncio, types, unittest.mock, pytest, freefall, freefall.brain, freefall.config, freefall.decide, test_voice_local
- **Inline audit comment:** added

### `tests/test_voice_e2e.py`
- **Type:** test / benchmark (.py); **size:** 13,917 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client; callables: pcm24, test_fixtures_are_small_mono_16k, test_silence_is_not_speech_but_a_cough_and_a_word_are, test_noise_tags_are_not_a_request, test_stop_words, test_not_stop_words, finished, paused, wire, local …
- **Imports:** asyncio, io, json, pathlib, httpx, pytest, freefall.audio, freefall.audio.sources, freefall.audio.utterance, freefall.config, freefall.providers.fake, brain_host
- **Inline audit comment:** added

### `tests/test_voice_file_stt_errors.py`
- **Type:** test / benchmark (.py); **size:** 7,803 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tone, silence, run, mocked, test_a_503_is_a_transcription_failure_not_silence, test_no_server_is_a_transcription_failure, test_a_silent_wav_is_still_no_utterance, test_a_200_transcript_runs_the_task, test_failure_reasons_are_short_and_never_the_response_text, test_an_http_error_never_carries_the_key_or_the_response_body …
- **Imports:** array, math, socket, unittest.mock, httpx, pytest, freefall.audio, freefall.audio, freefall.audio.voice, freefall.cli, test_voice_local, asyncio
- **Inline audit comment:** added

### `tests/test_voice_local.py`
- **Type:** test / benchmark (.py); **size:** 32,587 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWhisper, Backend, WS, WS, WS, WS, Handler; callables: _loopback, offline, whisper, say_wav, spanish_voice, test_language_codes_normalize_and_reject_junk, test_planner_prompt_names_the_language_and_keeps_commands_english, test_local_stt_url_must_be_loopback, test_cleartext_override_never_lets_local_stt_leave_the_mac, test_run_with_a_remote_local_stt_url_exits_with_a_plain_message …
- **Imports:** asyncio, io, json, shutil, socket, subprocess, threading, wave, email.parser, email.policy, http.server, pathlib
- **Inline audit comment:** added

### `tests/test_voice_missing_key.py`
- **Type:** test / benchmark (.py); **size:** 2,202 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: no_keys, test_cloud_speech_to_text_without_a_key_is_missing_one, test_keyless_and_scripted_backends_never_miss_a_key, test_a_set_key_is_not_missing, test_voice_without_a_key_refuses_before_recording, no_microphone
- **Imports:** asyncio, types, pytest, freefall, freefall.audio.stt, freefall.cli, freefall.config
- **Inline audit comment:** added

### `tests/test_voice_partial_cancel.py`
- **Type:** test / benchmark (.py); **size:** 3,156 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_cancelled_partial_cannot_start_a_request, test_each_new_utterance_can_still_start_early, run, run, finish_late, transcribe, decide, chunks, chunks
- **Imports:** asyncio, types, pytest, freefall.audio, freefall.decide.base
- **Inline audit comment:** added

### `tests/test_voice_session_errors.py`
- **Type:** test / benchmark (.py); **size:** 3,763 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, test_transcription_failure_and_retry, test_on_device_failure_hides_model_details_but_keeps_setup_advice, test_local_whisper_connection_error_does_not_show_the_address, test_error_after_transcription_does_not_blame_speech, respond, run, offline
- **Imports:** asyncio, unittest.mock, httpx, pytest, freefall.audio, freefall.config, freefall.server.session
- **Inline audit comment:** added

### `tests/test_voice_snapshots.py`
- **Type:** test / benchmark (.py); **size:** 2,254 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RecordingVAD; callables: test_direct_vad_callers_still_receive_immutable_speech_snapshots, test_pipeline_requests_snapshots_only_when_a_partial_can_start, transcribe, chunks, feed
- **Imports:** asyncio, time, types, pytest, freefall.audio
- **Inline audit comment:** added

### `tests/test_voice_startup.py`
- **Type:** test / benchmark (.py); **size:** 4,409 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: BrokenSTT; callables: test_voice_startup_propagates_missing_audio_file, test_cancelling_voice_startup_stops_the_audio_worker, voiced, test_voice_file_with_failed_transcription_reports_an_error, test_a_failed_and_an_empty_transcript_is_a_failure_not_silence, scenario, scenario, __init__, transcribe, scenario …
- **Imports:** asyncio, types, pytest, freefall, freefall.cli, freefall.audio.voice, freefall.audio.voice
- **Inline audit comment:** added

### `tests/test_wav_truncation.py`
- **Type:** test / benchmark (.py); **size:** 1,554 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: write_pcm, test_read_wav_rejects_missing_pcm_bytes, test_read_wav_rejects_an_incomplete_final_frame, test_read_wav_ignores_a_chunk_after_complete_audio
- **Imports:** struct, wave, pytest, freefall.audio.sources
- **Inline audit comment:** added

### `tests/test_wav_write_validation.py`
- **Type:** test / benchmark (.py); **size:** 446 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_invalid_pcm_does_not_replace_an_existing_wav
- **Imports:** pytest, freefall.audio.sources
- **Inline audit comment:** added

### `tests/test_windows_control.py`
- **Type:** test / benchmark (.py); **size:** 3,966 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ask, test_control_port_needs_the_run_token_and_removes_its_endpoint, test_bridge_reads_the_endpoint_or_falls_back, test_windows_serve_and_bridge_end_to_end, run, run, run, handler, capture_port
- **Imports:** __future__, asyncio, json, sys, contextlib, pytest, freefall, freefall.config, freefall.mcp, freefall.mcp
- **Inline audit comment:** added

### `tests/test_windows_display.py`
- **Type:** test / benchmark (.py); **size:** 1,576 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_display_number_from_device_name, test_windows_displays_and_cursor_are_physical_pixels, test_windows_capture_backend_selection, test_windows_doctor_permission_rows_need_no_macos_fixes
- **Imports:** __future__, sys, pytest, freefall.capture.displays_win, freefall.capture.displays, freefall.capture, freefall.cli
- **Inline audit comment:** added

### `tests/test_windows_drive_type_pacing.py`
- **Type:** test / benchmark (.py); **size:** 6,604 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _type, test_the_cap_is_1000_characters_and_fits_the_30_s_wait_at_15_ms, test_1000_characters_pass_and_1001_are_refused, test_only_windows_drive_type_lines_are_capped, test_the_brain_platform_default_counts, _session, _run, test_a_1001_character_line_never_reaches_the_client_and_the_model_splits_it, test_a_1000_character_line_is_sent_whole, test_other_platforms_and_modes_send_the_long_line …
- **Imports:** asyncio, re, pathlib, pytest, freefall.commands, freefall.config, freefall.providers.fake, freefall.server.dispatch, freefall.server.session, freefall.types, brain_host, freefall
- **Inline audit comment:** added

### `tests/test_windows_hook.py`
- **Type:** test / benchmark (.py); **size:** 2,478 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_keyboard_event_filtering, test_mouse_event_filtering, test_esc_keycode_is_windows_vk_escape, test_hooks_install_and_stop_cleanly
- **Imports:** __future__, sys, pytest, freefall._win32, freefall.act.interrupt_win, ctypes, freefall._win32, freefall.act, freefall.act.interrupt, freefall.safety.killswitch, freefall.act.interrupt, freefall.safety.killswitch
- **Inline audit comment:** added

### `tests/test_windows_input.py`
- **Type:** test / benchmark (.py); **size:** 15,568 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Backend; callables: signed32, backend, test_input_struct_layout_matches_win32, test_key_map_covers_shared_key_names, test_windows_key_descriptions, test_macos_key_descriptions_keep_quartz_codes_and_flags, test_normalize_absolute_handles_multi_monitor_and_clamps, test_mouse_move_is_absolute_virtual_desk_and_tagged, test_mouse_buttons_and_double_click, test_scroll_directions_and_wheel_units …
- **Imports:** __future__, ctypes, sys, types, pytest, freefall.act.windows, freefall.act, freefall.act, freefall.act.keys, freefall.act, freefall.act.keys, freefall.commands
- **Inline audit comment:** added

### `tests/test_windows_microphone.py`
- **Type:** test / benchmark (.py); **size:** 3,338 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _BrokenImport; callables: microphone, test_windows_doctor_checks_the_voice_format_without_recording, test_missing_voice_extra_has_install_instructions, test_portaudio_load_failure_is_reported_not_raised, test_a_hanging_format_query_times_out_and_doctor_carries_on, test_a_query_that_answers_in_time_is_not_cut_short, __init__, find_spec, hang
- **Imports:** sys, threading, time, types, unittest.mock, pytest, freefall, freefall.cli
- **Inline audit comment:** added

### `tests/test_windows_msi_installer.py`
- **Type:** test / benchmark (.py); **size:** 18,158 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: wxs, test_the_package_keeps_its_identity, test_a_start_menu_entry_runs_the_launcher, test_the_installer_has_pages_and_says_where_freefall_went, test_apps_and_features_lists_it_with_links_and_no_modify, test_freefall_wxs_defines_nothing_wixui_minimal_defines, test_the_build_pins_the_ui_extension_and_passes_the_license, test_no_new_program_ships_for_the_start_menu, test_freefall_brain_cmd_works_by_name_from_path, test_the_launcher_starts_the_brain_once_and_runs_tasks_in_dry_run …
- **Imports:** os, re, subprocess, sys, xml.etree.ElementTree, pathlib, pytest, mcp
- **Inline audit comment:** added

### `tests/test_windows_msi_python.py`
- **Type:** test / benchmark (.py); **size:** 7,128 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: default, msi_job, test_the_bundled_python_is_the_pinned_python_org_embeddable_zip, test_every_python_org_binary_needs_its_exact_signer, test_every_signature_mismatch_is_listed_before_failing, test_dependencies_install_from_the_windows_hash_lock, test_site_packages_is_on_the_embeddable_path_and_pip_runs_on_a_matching_host, test_the_brain_starts_isolated, test_ci_and_release_build_the_msi_with_a_host_python_of_the_same_minor, dmg …
- **Imports:** re, sys, pathlib, pytest, dmg_brain
- **Inline audit comment:** added

### `tests/test_windows_policy.py`
- **Type:** test / benchmark (.py); **size:** 15,568 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: windows_platform, test_permanent_delete_confirms_before_the_decider, test_lock_and_run_always_confirm, test_lock_and_run_ask_when_typed_under_a_held_win_key, test_close_and_quit_always_confirm, test_windows_shell_denied_even_with_risk_off, test_ordinary_text_is_not_hard_denied, test_windows_shell_launches_through_comspec_and_encoded_commands_deny, test_ordinary_powershell_and_comspec_text_is_not_hard_denied, test_windows_deny_sees_through_variables_separators_and_call …
- **Imports:** asyncio, re, types, pytest, freefall, freefall.act, freefall.act.events, freefall.brain, freefall.capture, freefall.commands, freefall.decide.fake, freefall.safety
- **Inline audit comment:** added

### `tests/ws_test_server.py`
- **Type:** test / benchmark (.py); **size:** 2,344 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: socket_dir, ws_endpoint, ws_connection, owner_fields, connect_to
- **Imports:** __future__, sys, contextlib, tempfile, urllib.parse, websockets.asyncio.client, websockets.asyncio.server, secrets, freefall.server
- **Inline audit comment:** added
