# File-by-file audit — Windows Skydive

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **64**
- Source/config files annotated: **32**
- Source snapshot bytes before comments: **72,003,849**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.gitattributes`
- **Type:** other project file ([no extension]); **size:** 49 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,501 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 388 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/architecture.md`
- **Type:** documentation (.md); **size:** 11,463 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/browser.md`
- **Type:** documentation (.md); **size:** 8,241 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/change-map.md`
- **Type:** documentation (.md); **size:** 9,162 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/development.md`
- **Type:** documentation (.md); **size:** 14,969 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/activity.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,786,416 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/badges.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,200 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/logs.png`
- **Type:** binary / media / bundled asset (.png); **size:** 38,541 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/orb.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 630 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/overview.png`
- **Type:** binary / media / bundled asset (.png); **size:** 67,630 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/images/toasts.png`
- **Type:** binary / media / bundled asset (.png); **size:** 17,729 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/project-state.md`
- **Type:** documentation (.md); **size:** 1,746 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/README.md`
- **Type:** documentation (.md); **size:** 3,189 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/store-assets/marquee-promo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 548,421 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/store-assets/small-promo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 124,593 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `@docs/web-store.md`
- **Type:** documentation (.md); **size:** 4,736 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `AGENTS.md`
- **Type:** documentation (.md); **size:** 3,457 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bin/hcu.zip`
- **Type:** binary / media / bundled asset (.zip); **size:** 68,796,658 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `build-release.ps1`
- **Type:** source code / markup (.ps1); **size:** 857 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `Cargo.lock`
- **Type:** build / runtime configuration (.lock); **size:** 101,099 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 1,006 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop.ini`
- **Type:** build / runtime configuration (.ini); **size:** 92 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/build.rs`
- **Type:** source code / markup (.rs); **size:** 4,062 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: main, embed_runtime
- **Imports:** flate2::{Compression, write::GzEncoder}, sha2::{Digest, Sha256}, std::{env, fs, io::Write, path::PathBuf}
- **Inline audit comment:** added

### `desktop/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 715 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/icons/icon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 56,126 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `desktop/src/activity.rs`
- **Type:** source code / markup (.rs); **size:** 12,393 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Job, Progress, Log, Filter; callables: local_time, date, days, new, retain, clear, flush, append, read, dated_files_paging_search_and_retention
- **Imports:** serde_json::{Value, json}, time::Date, super::*
- **Inline audit comment:** added

### `desktop/src/chrome.rs`
- **Type:** source code / markup (.rs); **size:** 5,787 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: store_url, open_extension_store, register_browser_host, register_host, store_link_matches_the_extension, native_host, open_pipe, relay
- **Imports:** winreg::{RegKey, enums::HKEY_CURRENT_USER}, tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader}, tokio::time::{Duration, sleep, timeout}
- **Inline audit comment:** added

### `desktop/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 15,110 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: Settings, Server; callables: legacy_network, adapters, valid, start, stop, active, status, runtime, run, bearer_token …
- **Imports:** portable, activity, chrome, startup, summary, activity::Log, serde_json::{Value, json}, tauri::{Manager, State, menu::MenuBuilder, tray::TrayIconBuilder}, tokio::sync::oneshot, windows_skydive::network, windows_skydive::indicators::ToastSettings
- **Inline audit comment:** added

### `desktop/src/portable.rs`
- **Type:** source code / markup (.rs); **size:** 1,986 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: matches_hash, prepare
- **Imports:** flate2::read::GzDecoder, sha2::{Digest, Sha256}, std::io::Read
- **Inline audit comment:** added

### `desktop/src/startup.rs`
- **Type:** source code / markup (.rs); **size:** 2,554 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: command, start_at_login, login_command_quotes_the_portable_path
- **Imports:** std::{os::windows::ffi::OsStrExt, path::Path, ptr::null_mut}
- **Inline audit comment:** added

### `desktop/src/summary.rs`
- **Type:** source code / markup (.rs); **size:** 11,770 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: point, shortcut, action, with_ref, browser_title, describe, record, browser_counts_and_partial_results, native_tools_and_drag, ax_and_private_input
- **Imports:** crate::activity::Log, serde_json::Value, std::time::Duration, windows_skydive::dom::BrowserRead, super::*, serde_json::json
- **Inline audit comment:** added

### `desktop/tauri.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 571 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/icon128.png`
- **Type:** binary / media / bundled asset (.png); **size:** 10,182 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/icon16.png`
- **Type:** binary / media / bundled asset (.png); **size:** 358 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/icon32.png`
- **Type:** binary / media / bundled asset (.png); **size:** 934 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/icon48.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,738 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/manifest.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,167 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/popup.css`
- **Type:** source code / markup (.css); **size:** 1,144 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `extension/popup.html`
- **Type:** source code / markup (.html); **size:** 525 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `extension/popup.js`
- **Type:** source code / markup (.js); **size:** 1,660 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: render, refresh
- **Imports:** none detected
- **Inline audit comment:** added

### `extension/PRIVACY.md`
- **Type:** documentation (.md); **size:** 3,502 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `extension/read.js`
- **Type:** source code / markup (.js); **size:** 3,376 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: readPage, field, escape
- **Imports:** none detected
- **Inline audit comment:** added

### `extension/worker.js`
- **Type:** source code / markup (.js); **size:** 3,650 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: setStatus, activeTab, summary, read, connect
- **Imports:** none detected
- **Inline audit comment:** added

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,073 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 19,382 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `SKILL.md`
- **Type:** documentation (.md); **size:** 14,357 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `skydive_logo.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 116,224 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/dom.rs`
- **Type:** source code / markup (.rs); **size:** 16,190 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Browser, BrowserRead; callables: tool, arguments, listen, wait, browser_read, query, call, fixture, routes_to_focused_browser_and_keeps_both_connected, reply …
- **Imports:** anyhow::{Context, Result, ensure}, serde_json::{Value, json}, std::{fs, time::Duration}, super::*, tokio::net::windows::named_pipe::ClientOptions, tokio::time::timeout
- **Inline audit comment:** added

### `src/gui.rs`
- **Type:** source code / markup (.rs); **size:** 19,970 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Monitor, Point, Action, Observe, Options, Frame, Cancel; callables: indicator_bounds, desktop, tools, fields, size, parse, check_target, update_focus, jpeg_block, text …
- **Imports:** windows, anyhow::{Context, Result, bail, ensure}, base64::prelude::*, serde::Deserialize, serde_json::{Value, json}, super::*
- **Inline audit comment:** added

### `src/gui/windows.rs`
- **Type:** source code / markup (.rs); **size:** 18,819 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Dpi; callables: enter, drop, monitors, add, focus, focus_info, capture, mouse, key, send …
- **Imports:** super::*, std::{mem::size_of, ptr::null_mut}, windows_sys::Win32::System::{DataExchange::*, Memory::*}
- **Inline audit comment:** added

### `src/indicators.rs`
- **Type:** source code / markup (.rs); **size:** 9,726 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Corner, ToastSettings, Icon, Notice, Session; callables: default, valid, keys, notice, start, line, begin, end, drop, renderer_mode …
- **Imports:** render, serde_json::Value, render::preview, super::*, serde_json::json
- **Inline audit comment:** added

### `src/indicators/render.rs`
- **Type:** source code / markup (.rs); **size:** 26,029 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Bitmap, Arrow, Layer, Strip, Display; callables: new, pixels, drop, pixel, mix, arrow, install, drop, new, show …
- **Imports:** super::{Corner, Icon, Notice, ToastSettings, opacity}, super::*
- **Inline audit comment:** added

### `src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 19,973 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Bridge, Destination, PendingCall; callables: config_dir, read_token, credentials, connect_info, authorize, router, handle, send, text_only_ax, exchange …
- **Imports:** dom, gui, indicators, anyhow::{Context, Result, bail, ensure}, serde_json::{Value, json}, subtle::ConstantTimeEq, windows_sys::Win32::UI::Input::KeyboardAndMouse::{GetAsyncKeyState, VK_ESCAPE}, std::os::windows::ffi::OsStrExt, network, tests
- **Inline audit comment:** added

### `src/main.rs`
- **Type:** source code / markup (.rs); **size:** 1,182 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: main
- **Imports:** none detected
- **Inline audit comment:** added

### `src/network.rs`
- **Type:** source code / markup (.rs); **size:** 8,700 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Adapter; callables: adapters, wide_string, validate_custom, address, magic_dns_names, names_from_status, resolve, custom_addresses, resolves_saved_adapter_after_dhcp_change, discovers_magic_dns_names_for_own_ipv4
- **Imports:** anyhow::{Context, Result, bail}, std::{ffi::CStr, net::Ipv4Addr, ptr}
- **Inline audit comment:** added

### `src/tests.rs`
- **Type:** source code / markup (.rs); **size:** 11,213 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: daemon_path_matches_hcu, request, test_app, local_network_requires_the_exact_loopback_host, wildcard_checks_the_connection_destination, magic_dns_hosts_require_the_discovered_name_port_and_credentials, body, rejects_invalid_credentials_hosts_and_origins_before_dispatch, mcp_handshake_and_restricted_tools, preserves_ax_refs_and_advertises_native_gui …
- **Imports:** super::*, axum::body::{Body, to_bytes}, tokio::io::duplex, tower::ServiceExt
- **Inline audit comment:** added

### `tests/browser-host.ps1`
- **Type:** test / benchmark (.ps1); **size:** 2,571 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: Send-BrowserFrame, Read-BrowserFrame
- **Imports:** none detected
- **Inline audit comment:** added

### `tests/browser-worker.cjs`
- **Type:** test / benchmark (.cjs); **size:** 4,916 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tick, event, setup, load, state
- **Imports:** node:assert/strict, node:fs, node:vm, node:test
- **Inline audit comment:** added

### `tests/dom.html`
- **Type:** test / benchmark (.html); **size:** 2,863 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/app.js`
- **Type:** source code / markup (.js); **size:** 13,333 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: $, notice, date, range, row, load, reset, selectedNetwork, loadAdapters, selectNetwork …
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/index.html`
- **Type:** source code / markup (.html); **size:** 7,202 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/style.css`
- **Type:** source code / markup (.css); **size:** 7,043 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added
