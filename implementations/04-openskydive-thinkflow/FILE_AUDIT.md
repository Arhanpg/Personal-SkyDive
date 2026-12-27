# File-by-file audit — openSkydive (ThinkFlowLab)

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **1017**
- Source/config files annotated: **805**
- Source snapshot bytes before comments: **27,831,067**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.gitattributes`
- **Type:** other project file ([no extension]); **size:** 276 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/CODEOWNERS`
- **Type:** CI / repository automation ([no extension]); **size:** 85 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/dependabot.yml`
- **Type:** CI / repository automation (.yml); **size:** 926 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,506 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/config.yml`
- **Type:** CI / repository automation (.yml); **size:** 596 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/other.md`
- **Type:** CI / repository automation (.md); **size:** 546 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/ISSUE_TEMPLATE/proposal.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,404 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/pull_request_template.md`
- **Type:** CI / repository automation (.md); **size:** 1,195 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/background-mode.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,959 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/bridge-jiuwen.yml`
- **Type:** CI / repository automation (.yml); **size:** 3,114 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/build.yml`
- **Type:** CI / repository automation (.yml); **size:** 16,743 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/pr-text.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,009 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/tests.yml`
- **Type:** CI / repository automation (.yml); **size:** 25,476 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 112 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `AGENTS.md`
- **Type:** documentation (.md); **size:** 1,968 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/panel.png`
- **Type:** binary / media / bundled asset (.png); **size:** 217,568 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/pill.png`
- **Type:** binary / media / bundled asset (.png); **size:** 55,317 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/qwen-task-setup.png`
- **Type:** binary / media / bundled asset (.png); **size:** 42,688 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/settings-models.png`
- **Type:** binary / media / bundled asset (.png); **size:** 259,230 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/setup-custom.png`
- **Type:** binary / media / bundled asset (.png); **size:** 174,775 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/setup-model.png`
- **Type:** binary / media / bundled asset (.png); **size:** 156,504 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/setup-permissions.png`
- **Type:** binary / media / bundled asset (.png); **size:** 115,791 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/setup-start.png`
- **Type:** binary / media / bundled asset (.png); **size:** 118,949 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/appearance/voice-recovery.png`
- **Type:** binary / media / bundled asset (.png); **size:** 83,943 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/ask-first.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,683,329 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/cad-bracket.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,576,880 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/expense-claim.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 2,296,084 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/purchase-sheet.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,861,390 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/real-ask-first.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 602,358 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/real-everyday.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 254,700 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/real-hotkey-form.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,414,133 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/real-mcp.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 489,445 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/real-pause-stop.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 808,170 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/vs-click-test.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 412,410 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/demo/vs-inbox.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 898,327 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/install/macos-1-not-opened.png`
- **Type:** binary / media / bundled asset (.png); **size:** 22,859 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/install/macos-2-open-anyway.png`
- **Type:** binary / media / bundled asset (.png); **size:** 21,751 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/install/macos-3-confirm.png`
- **Type:** binary / media / bundled asset (.png); **size:** 29,499 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/app-icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 66,801 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/app-icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,494 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/banner.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,630 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/download-linux.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,403 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/download-macos.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,287 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/download-windows.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,120 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/logo.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,231 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/social-preview.png`
- **Type:** binary / media / bundled asset (.png); **size:** 192,295 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/social-preview.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,564 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `brand/tray-template.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 424 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/native/screen-stream-linux/screen_stream.c`
- **Type:** source code / markup (.c); **size:** 54,162 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: timespec, sigaction, pollfd; callables: now_ns, fence, put32, put64, putf, get64, unlink_shm, json_string, fail, terminate …
- **Imports:** ctype.h, errno.h, fcntl.h, math.h, poll.h, signal.h, stdarg.h, stdint.h, stdio.h, stdlib.h, string.h, strings.h
- **Inline audit comment:** added

### `bridge/native/screen-stream-win/ScreenStream.cs`
- **Type:** source code / markup (.cs); **size:** 45,353 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: H, Native, RECT, POINT, MONITORINFO, D3D, TEXTURE2D_DESC, BOX …; callables: screen, Bounds, Cloaked, State, Now, Of, StartName, Slots, SetWindow, Publish …
- **Imports:** none detected
- **Inline audit comment:** added

### `bridge/native/screen-stream/Package.swift`
- **Type:** source code / markup (.swift); **size:** 501 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** PackageDescription
- **Inline audit comment:** added

### `bridge/native/screen-stream/Sources/CShim/cshim.c`
- **Type:** source code / markup (.c); **size:** 19 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** cshim.h
- **Inline audit comment:** added

### `bridge/native/screen-stream/Sources/CShim/include/cshim.h`
- **Type:** source code / markup (.h); **size:** 735 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** sys/mman.h, fcntl.h, spawn.h
- **Inline audit comment:** added

### `bridge/native/screen-stream/Sources/openskydive-screen-stream/main.swift`
- **Type:** source code / markup (.swift); **size:** 48,242 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: H, S, Options, OwnOverlays, SystemPID, CoverRead, ListedWindow, FrameSlots …; callables: fail, nowNS, machToNS, rect, parseArgs, next, activeDisplays, displayInfo, windowInfo, windowBounds …
- **Imports:** CShim, CoreGraphics, AppKit, CoreMedia, CoreVideo, Foundation, ScreenCaptureKit
- **Inline audit comment:** added

### `bridge/openskydive_bridge/__init__.py`
- **Type:** source code / markup (.py); **size:** 71 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `bridge/openskydive_bridge/__main__.py`
- **Type:** source code / markup (.py); **size:** 11,826 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: Refused; callables: _arguments, _scope, _one_session, _agent, _agent_env, _task_model, _desktop, _voices, _live_voice, _warm …
- **Imports:** argparse, asyncio, os, sys, typing, ., .agent_choice, .agent_port, .area_stream, .desk_input, .driver, .fake_agent
- **Inline audit comment:** added

### `bridge/openskydive_bridge/agent_choice.py`
- **Type:** source code / markup (.py); **size:** 1,239 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: chosen
- **Imports:** .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/agent_port.py`
- **Type:** source code / markup (.py); **size:** 2,434 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: AgentPort; callables: run, close
- **Imports:** typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/app_bindings.py`
- **Type:** source code / markup (.py); **size:** 30,775 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: App, Element, _Unresolved, _Function, Resolved, _Scope, _Walk, _Holders …; callables: _holds_elements, _acts_or_is_element, _roots, _left, resolve, __init__, get, copy, merge, __init__ …
- **Imports:** ast, dataclasses
- **Inline audit comment:** added

### `bridge/openskydive_bridge/app_link.py`
- **Type:** source code / markup (.py); **size:** 5,934 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: AppUnavailable, AppRefused, Endpoint, AppLink; callables: is_event, is_step_answer, is_reply, is_mode_reply, mcp_file, read_endpoint, _message, __init__, __init__, __init__ …
- **Imports:** asyncio, json, dataclasses, pathlib, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/app_notes.py`
- **Type:** source code / markup (.py); **size:** 1,607 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: is_app_notes, _names, notes_for, with_app_notes
- **Imports:** re, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/app_selector.py`
- **Type:** source code / markup (.py); **size:** 5,888 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: selector, _is_id, literal, ambiguous, candidates_code, candidates, ambiguity_note, explain, _text
- **Imports:** __future__, json, re, sys, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/appearance.py`
- **Type:** source code / markup (.py); **size:** 4,043 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Look, Compared; callables: _crop, look, compare
- **Imports:** dataclasses, PIL, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/arbiter.py`
- **Type:** source code / markup (.py); **size:** 11,377 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Action, Signal, Arbiter; callables: pause_button, resume_button, user_input, voice_soft_hold, voice_pause, voice_resume, voice_resume_after_hands, stop, new_instruction, __init__ …
- **Imports:** dataclasses, enum, typing, asyncio, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/area_stream.py`
- **Type:** source code / markup (.py); **size:** 27,965 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: WindowStream, CoveredWindowStream, X11WindowStream; callables: match_window, _names, _sizes, _over_words, x11_title, cover_area, own_app_pid, open_window_stream, __init__, next …
- **Imports:** math, os, re, subprocess, sys, time, ., .frame_source, .window_frames, ., .foreground
- **Inline audit comment:** added

### `bridge/openskydive_bridge/authorizer.py`
- **Type:** source code / markup (.py); **size:** 62,801 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Agreement, Authorizer; callables: _cancelling, _bound_app, _lists_apps, _unquoted, valid_preview, valid_screen_text, valid_target, sent_scrub, _cut, fit_screen_text …
- **Imports:** ast, asyncio, concurrent.futures, logging, os, re, time, dataclasses, typing, uuid, .arbiter, .confirmation
- **Inline audit comment:** added

### `bridge/openskydive_bridge/brain_port.py`
- **Type:** source code / markup (.py); **size:** 1,151 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Reply, BrainWire; callables: open, text, output, picture, reply, close
- **Imports:** __future__, dataclasses, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/chat_wire.py`
- **Type:** source code / markup (.py); **size:** 9,243 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: ModelNotRunning, ModelRefused, ConnectionClosedByModel, _Turn, ChatWire; callables: _endpoint, _authorization, _events, _arguments, _parsed, _quotes, add, _delta, _call, message …
- **Imports:** __future__, asyncio, ipaddress, json, collections.abc, dataclasses, httpx, .brain_port, .failure, .messages, .model_config, .redact
- **Inline audit comment:** added

### `bridge/openskydive_bridge/code_apps.py`
- **Type:** source code / markup (.py); **size:** 33,588 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: App, _Text, _Number, _Element, _Input, _Mark, Site, Reading …; callables: _apps, _opened, _both, _merged, _only_apps, _plain_click, _may_hold, _each_told, _input_to, _has_text …
- **Imports:** __future__, ast, dataclasses, typing, .gate
- **Inline audit comment:** added

### `bridge/openskydive_bridge/code_check.py`
- **Type:** source code / markup (.py); **size:** 36,651 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _Finding, _Reader; callables: _members_fix, _imports, _scope, _runs_before, _bindings, _file_argument, _plain_getattr, _attribute_finding, _plain_template, _format_finding …
- **Imports:** ast, string, dataclasses, .code_loop
- **Inline audit comment:** added

### `bridge/openskydive_bridge/code_loop.py`
- **Type:** source code / markup (.py); **size:** 42,909 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: _Kinds, Cut, Worker; callables: _name, _acts, _reads, _repeated, _is_loop, watches_and_clicks, tree_watches_and_clicks, clicks_repeatedly, _names, _varying …
- **Imports:** ast, asyncio, builtins, contextvars, logging, re, typing, .gate, .kept_names, .messages, .code_check
- **Inline audit comment:** added

### `bridge/openskydive_bridge/color_block.py`
- **Type:** source code / markup (.py); **size:** 10,098 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Why, Block; callables: grow, _near, agreed, _past_edge, _reach, _other_size, matches, _not_solid, changed, find …
- **Imports:** collections, collections.abc, dataclasses, PIL, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/confirmation.py`
- **Type:** source code / markup (.py); **size:** 5,172 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Confirmations; callables: _verb_and_rest, instruction, question_for, take_over_question, _known_verb, allow_label, __init__, open, waiting, withdraw …
- **Imports:** asyncio, re, itertools, .gate, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/default_browser.py`
- **Type:** source code / markup (.py); **size:** 2,146 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: name, _registered
- **Imports:** __future__, sys, ., ctypes, winreg, ctypes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/desk_input.py`
- **Type:** source code / markup (.py); **size:** 15,912 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Keys, DeskInput, AreaInput, _Point, MacDesk, _WinPoint, WindowsDesk, X11Desk; callables: _mac, _windows, _linux, desk_input, desk_pointer, desk_presses, own_devices, only_let_go_since, pointer, since …
- **Imports:** ctypes, ctypes.util, logging, sys, time, typing, ., ., .x11, .
- **Inline audit comment:** added

### `bridge/openskydive_bridge/doctor.py`
- **Type:** source code / markup (.py); **size:** 14,168 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: PingError, Ping, Probe, _NoRedirect; callables: runtime_problem, _check_gemini_base, import_failures, _walk, _load, _error_text, _describe, _request, _ping, _is_chat_answer …
- **Imports:** argparse, importlib, json, os, pkgutil, dataclasses, types, typing, urllib.error, urllib.request, openskydive_bridge, openskydive_bridge.failure
- **Inline audit comment:** added

### `bridge/openskydive_bridge/driver.py`
- **Type:** source code / markup (.py); **size:** 12,356 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Desktop, Driving, _Step, _Finish, StepExecution, Driver; callables: _content_blocks, _run_recheck, run_step, turn, call, close, send, step, finish, run …
- **Imports:** asyncio, inspect, time, contextlib, dataclasses, typing, .agent_port, .app_bindings, .code_check, .code_loop, .protocol
- **Inline audit comment:** added

### `bridge/openskydive_bridge/driver_options.py`
- **Type:** source code / markup (.py); **size:** 6,622 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: background_input, plan_quick_clicks, _source, _takes, _all_taken, takes_options, takes_element_click, _installed, supported, element_click_supported
- **Imports:** ast, functools, importlib.util, logging, os, sys, pathlib, typing, ., .openjiuwen_shapes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/driver_patches.py`
- **Type:** source code / markup (.py); **size:** 10,334 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: driver_python, with_driver_python, _run, _unreadable, _of_the_desktop, helper_problem, _asked, _answered, _ask, runs_the_driver …
- **Imports:** importlib.util, json, logging, os, re, shutil, subprocess, sys, threading, concurrent.futures, pathlib, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/driver_warm.py`
- **Type:** source code / markup (.py); **size:** 8,009 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Warmth; callables: _going, __init__, use, warm, ready, _holds, _clean, _connect, _keep, _stop_timer …
- **Imports:** asyncio, contextvars, logging, sys, time, typing, .code_loop
- **Inline audit comment:** added

### `bridge/openskydive_bridge/element_check.py`
- **Type:** source code / markup (.py); **size:** 12,495 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: ElementCheck; callables: targets, aimed, element_code, _only_stale, not_held, _said, __init__, before, _inside_a_button, after …
- **Imports:** asyncio, re, time, dataclasses, typing, .element_labels, .id_ledger, .code_loop, .plan_runner, .app_bindings, .plan_steps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/element_labels.py`
- **Type:** source code / markup (.py); **size:** 25,393 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _Labels, ElementLabels; callables: _risky, _tree_labels, _labels_on, _cells_on, tree_labels, text_inside, _written_numbers, _guessed_numbers, _names, _segment …
- **Imports:** ast, re, collections, collections.abc, functools, itertools, typing, .gate, .tree_lines
- **Inline audit comment:** added

### `bridge/openskydive_bridge/element_numbers.py`
- **Type:** source code / markup (.py); **size:** 15,890 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Numbers, _Unknown, _Values; callables: element_numbers, _may_hold, _bounded, __init__, _targets, _bind_all, _parameters_unknown, _bind_parameters, of, _all …
- **Imports:** ast, collections.abc, typing, .app_bindings, .kept_names
- **Inline audit comment:** added

### `bridge/openskydive_bridge/error_kind.py`
- **Type:** source code / markup (.py); **size:** 2,421 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: error_kind
- **Imports:** re, typing, .id_ledger, .restart
- **Inline audit comment:** added

### `bridge/openskydive_bridge/failure.py`
- **Type:** source code / markup (.py); **size:** 7,156 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: _status, _causes, is_payload_too_large, message_in, _said, _first_line, _most_specific, _in_detail, reason_for, is_context_full
- **Imports:** os, re, sys, collections.abc, .messages, .redact
- **Inline audit comment:** added

### `bridge/openskydive_bridge/fake_agent.py`
- **Type:** source code / markup (.py); **size:** 2,144 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: FakeAgent, DemoDesktop; callables: __init__, run, close, __init__, turn, call, close
- **Imports:** asyncio, contextlib, typing, .agent_port, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/first_look.py`
- **Type:** source code / markup (.py); **size:** 9,980 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: running_apps, _within, _names, _names_alone, _starts, _ends, choose_app, named_apps, look_code, exchange
- **Imports:** ast, json, uuid, re
- **Inline audit comment:** added

### `bridge/openskydive_bridge/foreground.py`
- **Type:** source code / markup (.py); **size:** 21,714 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Foreground, MacForeground, WindowsFront, X11Front, MacShow, WindowsShow, WindowsBarInFront; callables: _value, _lsappinfo, _user32, _short_host, _x11_front, front_reader, desktop_foreground, running_bundle, pick_window, instant_window …
- **Imports:** logging, os, re, socket, subprocess, sys, typing, ctypes, ctypes, ctypes, ctypes, ctypes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/frame_source.py`
- **Type:** source code / markup (.py); **size:** 7,753 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: WindowChanged, Refused, Shot, FrameSource; callables: open_source, _close_unused, close_source, missing, opener, age, next, window_change, close
- **Imports:** asyncio, time, dataclasses, typing, os, sys, pathlib, sys, ., ., .x11, .area_stream
- **Inline audit comment:** added

### `bridge/openskydive_bridge/gate.py`
- **Type:** source code / markup (.py); **size:** 44,617 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Decision, OutOfScope, Gate; callables: _role_and_name, _risky_label_word, _may_be_risky, _spellings, _starts_a_phrase, risky_element, risky_words, risky_verb, is_input, _takes_input_method …
- **Imports:** ast, re, unicodedata, collections.abc, dataclasses, enum, functools, typing, .driver_options, .protocol, .scope
- **Inline audit comment:** added

### `bridge/openskydive_bridge/gemini_client.py`
- **Type:** source code / markup (.py); **size:** 5,049 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: _SentCall, _SentMessage, GeminiOpenAIClient; callables: _assistant_calls, __init__, _keep, _parse_response, _parse_stream_chunk, _build_request_params
- **Imports:** collections, collections.abc, typing, openai.types.chat, openai.types.chat.chat_completion_chunk, openjiuwen.core.foundation.llm, openjiuwen.core.foundation.llm.output_parsers.output_parser, .model_config
- **Inline audit comment:** added

### `bridge/openskydive_bridge/gui_actor.py`
- **Type:** source code / markup (.py); **size:** 7,082 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: fit_size, model_input, to_frame, region_point, point_from_logits
- **Imports:** numpy, .locate_model, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/gui_actor_mlx.py`
- **Type:** source code / markup (.py); **size:** 8,441 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: PointerHead, GuiActorMLX; callables: __init__, _mlp, logits, __init__, locate, _locate, _system_prompt
- **Imports:** dataclasses, math, threading, pathlib, numpy, .gui_actor, .locate_model, .locate_weights, mlx.core, mlx.nn, mlx.core, mlx_vlm
- **Inline audit comment:** added

### `bridge/openskydive_bridge/gui_actor_torch.py`
- **Type:** source code / markup (.py); **size:** 10,554 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: GuiActorTorch, PointerHead; callables: precision, image_features, rope_arguments, __init__, locate, _locate, scores, __init__, _mlp, logits
- **Imports:** math, threading, pathlib, numpy, .gui_actor, .locate_model, .locate_torch, .locate_weights, transformers, safetensors, transformers
- **Inline audit comment:** added

### `bridge/openskydive_bridge/hands.py`
- **Type:** source code / markup (.py); **size:** 3,872 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: HandsHold; callables: no_overlay, __init__, busy, ready, free
- **Imports:** asyncio, time, typing, .protocol
- **Inline audit comment:** added

### `bridge/openskydive_bridge/hands_off.py`
- **Type:** source code / markup (.py); **size:** 15,877 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: OwnUse, PointerMotion, HandsOff; callables: may_drag, desktop_idle, last, forget, __init__, forget, look, __init__, sees_pointer, waving …
- **Imports:** logging, re, time, collections, typing, computer_use_agent.activity
- **Inline audit comment:** added

### `bridge/openskydive_bridge/id_ledger.py`
- **Type:** source code / markup (.py); **size:** 15,246 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Planned, IdLedger; callables: shows_window, ids_of_whole_reads, names_elements, apps_of, one_app, plan_app, planning, know_apps, renew, plan …
- **Imports:** re, dataclasses, .window_frames
- **Inline audit comment:** added

### `bridge/openskydive_bridge/instant.py`
- **Type:** source code / markup (.py); **size:** 43,918 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Target, Intent, InstantTiming, CachedWindowBinding, InstantStep; callables: supports_press_key_observe_none, enabled, _platform_key, is_browser, _normalize, _strip_polite, _is_excluded, match, _chord, _use_zh …
- **Imports:** __future__, ctypes, inspect, json, os, re, socket, subprocess, sys, unicodedata, dataclasses, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/instant_agent.py`
- **Type:** source code / markup (.py); **size:** 11,557 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: InstantAgent; callables: _joined_text, _error_text, _parse_outcome, _parse_binding, _parse_script_timings, __init__, _finish_timing, run, close
- **Imports:** __future__, asyncio, math, time, typing, .agent_port, .authorizer, .code_loop, .driver, .instant, .messages, .openjiuwen_shapes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/jiuwen_agent.py`
- **Type:** source code / markup (.py); **size:** 32,721 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: JiuwenAgent, ToolkitDesktop, Assembled; callables: driver_env, with_driver_env, area_possible, _no_or_none, __init__, steer, hold_changed, steered, holds, _part …
- **Imports:** asyncio, logging, sys, typing, .agent_choice, .model_config, .voice_screen, ., .confirmation, .openjiuwen_shapes, .plan_runner, .plan_steps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/jiuwen_local_tools.py`
- **Type:** source code / markup (.py); **size:** 9,228 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LocateTool, WatchAndClickTool; callables: logged, reported, area_frames, local_tools, __init__, invoke, stream, render_for_llm, __init__, invoke …
- **Imports:** asyncio, logging, sys, types, typing, openjiuwen.core.foundation.tool, openjiuwen.core.foundation.tool.schema, ., .desk_input, .hands_off, .locate, .local_status
- **Inline audit comment:** added

### `bridge/openskydive_bridge/jiuwen_rails.py`
- **Type:** source code / markup (.py); **size:** 14,150 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: HintRail, PlanningRail, TimingRail, PictureRail, HoldRail, SteeringRail, FirstLookRail; callables: _rewrite, _shortened, _trim, _remember_plans, _usage, __init__, before_invoke, after_tool_call, before_model_call, on_model_exception …
- **Imports:** logging, itertools, computer_use_agent.history, computer_use_agent.rails, openjiuwen.core.single_agent.rail.base, .error_kind, .failure, .plan_runner, .plan_steps, .screen_keys, .id_ledger, openjiuwen.core.foundation.llm.model_clients.base_model_client
- **Inline audit comment:** added

### `bridge/openskydive_bridge/jiuwen_tools.py`
- **Type:** source code / markup (.py); **size:** 4,227 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: RunPlanTool, PlanRail; callables: skip, __init__, invoke, stream, render_for_llm, __init__, before_invoke, after_model_call, before_tool_call, after_tool_call
- **Imports:** typing, openjiuwen.core.foundation.llm, openjiuwen.core.foundation.tool, openjiuwen.core.foundation.tool.schema, openjiuwen.core.single_agent.rail.base, .plan_runner, .plan_steps, .window_frames
- **Inline audit comment:** added

### `bridge/openskydive_bridge/kept_names.py`
- **Type:** source code / markup (.py); **size:** 9,685 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: StoredStep, KeptNames; callables: _parsed, _bindings, _outer_names, _children, _leaves_input, _globals, _used, read_first, _loaded, _names …
- **Imports:** ast, builtins, symtable, collections.abc, typing, .gate
- **Inline audit comment:** added

### `bridge/openskydive_bridge/keys.py`
- **Type:** source code / markup (.py); **size:** 1,868 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: KeyHold; callables: __init__, hold, ready, release
- **Imports:** asyncio, logging, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/languages.py`
- **Type:** source code / markup (.py); **size:** 2,277 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Language; callables: language
- **Imports:** dataclasses
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_asr_chat.py`
- **Type:** source code / markup (.py); **size:** 16,152 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Server, Frame, Reply, Line, AsrChatLive; callables: _never, _is_loopback_host, normalize_api_base, chat_completions_url, available, _image_mime, _count, cost_usd, _default_asr, _call_event …
- **Imports:** __future__, asyncio, base64, ipaddress, json, logging, collections.abc, concurrent.futures, dataclasses, pathlib, typing, urllib.parse
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_brain.py`
- **Type:** source code / markup (.py); **size:** 140,708 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Refused, GaveUp, SpendCapped, QwenWire, LiveBrain, Brain, BrainClient; callables: _tool, _names_app, spend_cap, chosen, model_name, parts_of, text_of, request_of, pictures_of, picture_size …
- **Imports:** __future__, asyncio, base64, hashlib, json, logging, math, os, re, struct, sys, time
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_gemini.py`
- **Type:** source code / markup (.py); **size:** 36,322 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Sentence, Leftover, GeminiLive; callables: available, address, setup_message, context_message, cost_usd, declarations, model_of, _keep_unsent_here, _stay, _dial …
- **Imports:** __future__, asyncio, base64, json, logging, os, socket, time, collections, dataclasses, enum, itertools
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_openai.py`
- **Type:** source code / markup (.py); **size:** 11,547 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: SessionRefused, ReplyAudio, GPTLive; callables: installed, __init__, __init__, cut, resume, feed, __init__, _post, open, _disconnected …
- **Imports:** asyncio, json, time, uuid, .live_port, .messages, .voice_overlap, importlib.util, httpx, aiortc, .live_rtc, av
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_openai_realtime.py`
- **Type:** source code / markup (.py); **size:** 27,960 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Upsampler, Reply, OpenAIRealtime; callables: available, cost_usd, transcription, transcription_usd, __init__, reset, __call__, continuation, __init__, _key …
- **Imports:** asyncio, base64, json, socket, collections, dataclasses, .live_port, .live_voice, .live_qwen, .voice_proxy, .voice_refusal, array
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_openrouter.py`
- **Type:** source code / markup (.py); **size:** 6,157 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Words, _NoRedirect, OpenRouterRealtime; callables: _wav, _estimate, _ask, write_down, redirect_request, __init__, speech_start, audio, _committed, _harmless …
- **Imports:** asyncio, base64, io, json, logging, ssl, wave, dataclasses, typing, urllib.parse, urllib.request, .live_openai_realtime
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_port.py`
- **Type:** source code / markup (.py); **size:** 12,108 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LiveEvent, HeldCalls, SetupRefused, ServerError, LiveBackend; callables: as_legacy, take, __init__, open, context, speech_start, audio, speech_end, frame, note …
- **Imports:** __future__, collections.abc, dataclasses, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_qwen.py`
- **Type:** source code / markup (.py); **size:** 29,327 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Reply, TaskRules, QwenLive; callables: endpoint, address, price, came, bind_task_state, bind_progress, bind_question, bind_card, _asking, _state …
- **Imports:** asyncio, base64, json, re, socket, collections, dataclasses, .live_port, .voice_proxy, .voice_refusal, websockets
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_rtc.py`
- **Type:** source code / markup (.py); **size:** 3,146 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Microphone, Screen; callables: create_tracks, __init__, push, recv, stop, __init__, push, recv, stop
- **Imports:** asyncio, time, fractions, io, .voice_screen, aiortc, aiortc.mediastreams, av, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/live_voice.py`
- **Type:** source code / markup (.py); **size:** 257,245 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceHands, _Half, _Turn, Ledger, _Number, LiveVoice; callables: quoting, capped, _say_again, _normal, says_again, joined, whole, follows, which_one, why_not …
- **Imports:** __future__, asyncio, base64, hashlib, json, logging, math, os, re, time, unicodedata, collections
- **Inline audit comment:** added

### `bridge/openskydive_bridge/local_status.py`
- **Type:** source code / markup (.py); **size:** 6,606 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: without_paths, without_user, watch_unavailable, agent_unavailable, stream_effect, status
- **Imports:** re, sys, pathlib, typing, ., .agent_choice, .driver_options, .messages, .locate_model, .watch_area, .watch_click, .hands_off
- **Inline audit comment:** added

### `bridge/openskydive_bridge/local_words.py`
- **Type:** source code / markup (.py); **size:** 4,629 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Spotter, SherpaSpotter; callables: model_dir, available, default_spotter, begin, accept, finish, __init__, begin, _decode, accept …
- **Imports:** __future__, logging, os, pathlib, typing, importlib.util, numpy, sherpa_onnx
- **Inline audit comment:** added

### `bridge/openskydive_bridge/locate.py`
- **Type:** source code / markup (.py); **size:** 23,024 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Found, Locate, ModelTimeout; callables: _quiet, locate_with, point_binder, _box, fine_box, min_score, _read, __init__, __call__, _limited …
- **Imports:** asyncio, logging, math, time, dataclasses, typing, .locate_model, .pixels, .app_selector, .app_selector, .plan_steps, .window_frames
- **Inline audit comment:** added

### `bridge/openskydive_bridge/locate_model.py`
- **Type:** source code / markup (.py); **size:** 14,571 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Located, Stopwatch, Backend, Unavailable, BackendError, NotNow, ModelError, OnFirstUse; callables: timing_on, weights_folder, _installed, _version, release, _why_not_transformers, gpu_present, _why_not, choose, _load …
- **Imports:** importlib.metadata, importlib.util, re, shutil, logging, os, platform, sys, threading, time, dataclasses, functools
- **Inline audit comment:** added

### `bridge/openskydive_bridge/locate_torch.py`
- **Type:** source code / markup (.py); **size:** 7,029 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Settings, Status; callables: pick_device, pick_dtype, pick_threads, free_bytes, _shares_system_memory, system_available, settings, _mps, needs
- **Imports:** ctypes, sys, dataclasses, typing, .locate_model
- **Inline audit comment:** added

### `bridge/openskydive_bridge/locate_weights.py`
- **Type:** source code / markup (.py); **size:** 8,557 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Pinned, WeightsError; callables: hub_cache, own_cache, folder_of, present, sha256, verify, _copy_verified, stage
- **Imports:** hashlib, json, os, shutil, tempfile, dataclasses, pathlib, typing, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/mapping.py`
- **Type:** source code / markup (.py); **size:** 4,763 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: EventMapper; callables: fit_title, __init__, map, dry_step, guide_step, _event, _step, _tool_call, _tool_result, _tool_error …
- **Imports:** typing, .messages, .protocol
- **Inline audit comment:** added

### `bridge/openskydive_bridge/mcp_server.py`
- **Type:** source code / markup (.py); **size:** 10,341 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: _sdk_guide, tool_sets, _block, _content, _add_drive_tools, _add_handoff_tools, build_server, _arguments, main, begin …
- **Imports:** argparse, json, os, sys, pathlib, typing, mcp.server.fastmcp, mcp.types, .app_link, .remote_control, computer_use_mcp
- **Inline audit comment:** added

### `bridge/openskydive_bridge/messages.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 25,264 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/openskydive_bridge/messages.py`
- **Type:** source code / markup (.py); **size:** 3,553 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Message; callables: heard, _fitted, says, with_says, sentence_of, __new__, _made, worded, __reduce__, say
- **Imports:** json, re, pathlib, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/model_config.py`
- **Type:** source code / markup (.py); **size:** 12,958 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: _Listed, ConfigError, MissingKey, UnknownProvider, ModelSettings; callables: checks_thinking_history, _openrouter_caches, _is_set, _loopback, gateway, _custom, resolve, _resolve, on_this_computer, from_env …
- **Imports:** ipaddress, json, re, dataclasses, pathlib, typing, urllib.parse, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/one_session.py`
- **Type:** source code / markup (.py); **size:** 43,004 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: ConnectionClosed, _Owed, _Writing, _Link, SessionVoice, SessionBrain, OneSession; callables: reopen_at, _realtime, _picture, _heard, _calls, _desktop, end_early, speaks, __init__, acquire …
- **Imports:** __future__, asyncio, itertools, json, logging, time, collections, dataclasses, typing, ., .brain_port, .live_brain
- **Inline audit comment:** added

### `bridge/openskydive_bridge/open_first.py`
- **Type:** source code / markup (.py); **size:** 15,206 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Hint, Hints; callables: with_closed, enabled, offered, carried, only_answer, with_open_fields, split_listing, _resolve, _names_a_longer, running_named …
- **Imports:** __future__, re, sys, time, dataclasses, .first_look, ., .first_look
- **Inline audit comment:** added

### `bridge/openskydive_bridge/openjiuwen_shapes.py`
- **Type:** source code / markup (.py); **size:** 2,215 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: AgentFailed, Call; callables: read_call, argument_names, as_sent, answer_text
- **Imports:** json, dataclasses, typing, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/pixel_check.py`
- **Type:** source code / markup (.py); **size:** 5,332 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Verdict, NoPicture; callables: picture, region_verdict, told, logged, _point
- **Imports:** asyncio, time, dataclasses, typing, .pixels, .window_frames
- **Inline audit comment:** added

### `bridge/openskydive_bridge/pixels.py`
- **Type:** source code / markup (.py); **size:** 4,929 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Unreadable, Change; callables: decode, box_around, compare, describe
- **Imports:** dataclasses, io, PIL, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/plan_runner.py`
- **Type:** source code / markup (.py); **size:** 75,632 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Reply, Held, Desktop, Watch, Unwatched, Outcome, _Stop, _Told …; callables: refusal_kind, _shows_state, _has_state, _head_and_value, _stateless, _shows_new, _held_text, _declared, _changed, _body …
- **Imports:** asyncio, logging, re, sys, time, dataclasses, typing, .app_selector, .authorizer, ., .element_labels, .gate
- **Inline audit comment:** added

### `bridge/openskydive_bridge/plan_steps.py`
- **Type:** source code / markup (.py); **size:** 63,271 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: InvalidStep, Expect, Step, Plan, WindowState; callables: type_length, has_lone_surrogate, too_long, normalize_chord, _typing, unreadable_chord, risky_chord, tree_elements, _element, caption_fields …
- **Imports:** json, os, math, re, dataclasses, .app_selector, .app_selector, .element_labels, .gate, .tree_lines, .redact, .app_selector
- **Inline audit comment:** added

### `bridge/openskydive_bridge/point_check.py`
- **Type:** source code / markup (.py); **size:** 11,715 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Checked; callables: new_mark, check_code, parse, content_of, text_at, text_checker, check
- **Imports:** ast, asyncio, json, logging, secrets, dataclasses, typing, .plan_steps, .window_frames, .screen_text
- **Inline audit comment:** added

### `bridge/openskydive_bridge/pointer.py`
- **Type:** source code / markup (.py); **size:** 10,708 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Pointer, _Rect; callables: point_in, _finite, png_size, image_size, _images, _scope, _texts, display_boxes, desktop_size, _inside …
- **Imports:** base64, binascii, ctypes, logging, math, re, struct, sys, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/preamble.py`
- **Type:** source code / markup (.py); **size:** 11,775 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: mode_preamble, with_preamble, split_request, request_in, language_named
- **Imports:** re, sys, .code_check, .driver_options, .id_ledger, .protocol, .request_language, .restart
- **Inline audit comment:** added

### `bridge/openskydive_bridge/protocol.py`
- **Type:** source code / markup (.py); **size:** 7,914 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Event, Command, StepAnswer; callables: encode_event, encode_reply, _line, _well_formed, parse_command, __getattr__, said
- **Imports:** json, dataclasses, types, typing, .app_notes, .messages, .redact
- **Inline audit comment:** added

### `bridge/openskydive_bridge/providers.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,864 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/openskydive_bridge/quoted_text.py`
- **Type:** source code / markup (.py); **size:** 767 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: closed_quotes
- **Imports:** re, collections.abc
- **Inline audit comment:** added

### `bridge/openskydive_bridge/real_agent.py`
- **Type:** source code / markup (.py); **size:** 54,031 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: _Preparing, RealAgent, ListAppsRail, AuthorizeRail; callables: _ignore, _refuse, _ask_as_openai_takes, _keep_to_the_gateway, _close_failed, with_prestart, _connect_failed, send_openjiuwen_logs_to_root, _content, _with_note …
- **Imports:** asyncio, contextvars, json, logging, sys, time, typing, ., .agent_port, .code_check, .code_loop, .app_bindings
- **Inline audit comment:** added

### `bridge/openskydive_bridge/real_desktop.py`
- **Type:** source code / markup (.py); **size:** 3,128 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: ComputerUseDesktop; callables: _library, __init__, turn, call, reset, close, _driver_checked, _connected
- **Imports:** asyncio, contextlib, typing, ., .driver_options, .openjiuwen_shapes, .real_agent, computer_use_agent, computer_use_agent.connection, .jiuwen_agent
- **Inline audit comment:** added

### `bridge/openskydive_bridge/realtime_backend.py`
- **Type:** source code / markup (.py); **size:** 914 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: create_backend
- **Imports:** ., .
- **Inline audit comment:** added

### `bridge/openskydive_bridge/redact.py`
- **Type:** source code / markup (.py); **size:** 3,807 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Redactor, ScrubbedStream; callables: scrub_tree, _is_pixels, scrub_stderr, from_env, scrub, __init__, write, flush, fileno, encoding
- **Imports:** io, logging, re, sys, collections.abc, dataclasses, typing, .model_config
- **Inline audit comment:** added

### `bridge/openskydive_bridge/region_guard.py`
- **Type:** source code / markup (.py); **size:** 9,889 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Grid; callables: grid, _changed, _blocks, _patches, differing, outside, over, _words, wordy, placed_lines_in …
- **Imports:** re, dataclasses, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/remote_control.py`
- **Type:** source code / markup (.py); **size:** 14,644 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: StepResult, Busy, Rejected, ModeKept, NoAnswer, BadRequest, RemoteControl; callables: _usable, _checked_mode, _texts_scrubbed, for_caller, __init__, __init__, __init__, __init__, __init__, connected …
- **Imports:** asyncio, os, dataclasses, typing, uuid, .app_link, .local_status, .protocol, .redact, .remote_state
- **Inline audit comment:** added

### `bridge/openskydive_bridge/remote_state.py`
- **Type:** source code / markup (.py); **size:** 4,771 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: TaskView, RemoteState; callables: _text, finished, as_dict, _move, __init__, busy, task, apply, accepted, lost …
- **Imports:** dataclasses, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/request_language.py`
- **Type:** source code / markup (.py); **size:** 4,186 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: _latin, _capitalised, language_of
- **Imports:** re, unicodedata
- **Inline audit comment:** added

### `bridge/openskydive_bridge/restart.py`
- **Type:** source code / markup (.py); **size:** 28,857 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Refresher; callables: apps_note, no_unique_match_note, closed_not_listed_note, desktop_note, installed_note, _plain_names, with_apps, _listing_text, _given, _in_function …
- **Imports:** asyncio, logging, re, sys, textwrap, time, typing, .first_look, .first_look, .open_first, .open_first, .open_first
- **Inline audit comment:** added

### `bridge/openskydive_bridge/run.py`
- **Type:** source code / markup (.py); **size:** 6,084 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Run; callables: _code, __init__, say, planned, guided, pointed, sends_input, may_drag, heard, done …
- **Imports:** typing, .failure, .gate, .hands, .hands_off, .keys, .mapping, .messages, .pointer, .protocol, .request_language
- **Inline audit comment:** added

### `bridge/openskydive_bridge/run_log.py`
- **Type:** source code / markup (.py); **size:** 4,017 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: RunLog; callables: folder, _prune, __init__, off, start, ms_since, now, mark
- **Imports:** json, logging, os, re, sys, time, pathlib, typing, .app_link
- **Inline audit comment:** added

### `bridge/openskydive_bridge/running_apps.py`
- **Type:** source code / markup (.py); **size:** 688 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: running_names, main
- **Imports:** json, typing, computer_use
- **Inline audit comment:** added

### `bridge/openskydive_bridge/runs_commands.py`
- **Type:** source code / markup (.py); **size:** 22,837 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Kind, Apps, Found, CommandInput, _Place; callables: chord, plain, _kind, _before, _opens_a_command_line, _shown, _focus_role, _straight, names, command_apps_reader …
- **Imports:** ast, json, logging, re, sys, unicodedata, dataclasses, enum, functools, typing, .messages, .code_apps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/runs_commands_fixed.py`
- **Type:** source code / markup (.py); **size:** 8,256 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .runs_commands
- **Inline audit comment:** added

### `bridge/openskydive_bridge/runs_commands_linux.py`
- **Type:** source code / markup (.py); **size:** 16,746 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Process, Entry, LinuxApps; callables: _stat, _base, _program, _folder, entry, data_dirs, __init__, __call__, _processes, _read …
- **Imports:** os, re, shlex, shutil, stat, dataclasses, typing, .foreground, .runs_commands, .runs_commands_fixed
- **Inline audit comment:** added

### `bridge/openskydive_bridge/runs_commands_mac.py`
- **Type:** source code / markup (.py); **size:** 9,797 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Bundle, MacApps; callables: bundle, _executables, _translated, with_terminal, _running, _outermost, _run, _is_folder, runs_input, __init__ …
- **Imports:** os, plistlib, re, subprocess, concurrent.futures, dataclasses, pathlib, typing, .foreground, .runs_commands, .runs_commands_fixed
- **Inline audit comment:** added

### `bridge/openskydive_bridge/runs_commands_windows.py`
- **Type:** source code / markup (.py); **size:** 26,526 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Process, Window, WindowsApps, System, Entry; callables: stem, subsystem, shortcut, _driver_file, _one_file, _target, _above, _titles, __init__, __call__ …
- **Imports:** ctypes, importlib, logging, os, re, struct, time, dataclasses, pathlib, typing, .foreground, .runs_commands
- **Inline audit comment:** added

### `bridge/openskydive_bridge/same_control.py`
- **Type:** source code / markup (.py); **size:** 9,977 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Seen, Control; callables: quoted, _norm, _kind, seen, buttons_corner, touches, _at, _row, control, _window …
- **Imports:** json, math, re, sys, dataclasses, .messages, .appearance, .point_check, .window_frames
- **Inline audit comment:** added

### `bridge/openskydive_bridge/scope.py`
- **Type:** source code / markup (.py); **size:** 5,111 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: EveryApp, OneApp; callables: _reaches_out, _hidden, refusal, instructions, notes_for, refusal, instructions, notes_for, _keeps_to_app, _binds_app
- **Imports:** ast, builtins, json, dataclasses, typing, ., .app_notes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/screen_keys.py`
- **Type:** source code / markup (.py); **size:** 9,127 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: ScreenKeys; callables: _keypad, _plain, _typed_by_plan, _typed_by_code, _types, _steps, _depth, __init__, forget, show …
- **Imports:** json, re, .plan_runner, .plan_steps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/screen_stream.py`
- **Type:** source code / markup (.py); **size:** 50,668 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: ScreenStreamError, ScreenStreamUnavailable, ScreenStreamLayout, ScreenRecordingPermission, Window, Confirmed, FrontApp, Cover …; callables: now_ns, bundled_helper, support_helper, windows_app_helper, linux_app_helper, helper_path, _bundle_of, _same_tree, _process_paths, _running …
- **Imports:** __future__, json, mmap, os, queue, secrets, select, struct, subprocess, shutil, sys, threading
- **Inline audit comment:** added

### `bridge/openskydive_bridge/screen_text.py`
- **Type:** source code / markup (.py); **size:** 7,981 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: unavailable, recognizer, visual_text, fill, filled, recognize
- **Imports:** asyncio, logging, os, sys, threading, typing, .messages, .pixels, .window_frames, .point_check, rapidocr_onnxruntime, rapidocr_onnxruntime
- **Inline audit comment:** added

### `bridge/openskydive_bridge/screenshot_budget.py`
- **Type:** source code / markup (.py); **size:** 7,049 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: ScreenshotBudget; callables: _field, _captures, _image_bytes, _jpeg, _fit, __init__, begin, _retry, install, bounded_invoke …
- **Imports:** asyncio, base64, io, .failure, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/server.py`
- **Type:** source code / markup (.py); **size:** 6,845 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: CommandHandler; callables: serve, _own_programs, leave, end_within, let_go_within, _after, arrived, handle, close, read …
- **Imports:** asyncio, logging, os, subprocess, sys, threading, typing, ., .messages, .protocol
- **Inline audit comment:** added

### `bridge/openskydive_bridge/session.py`
- **Type:** source code / markup (.py); **size:** 62,594 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _Ahead, Session; callables: _with_recap, _shows_pictures, _language_name, _with_notes, _shown_when_refused, device_failure, __init__, arrived, handle, _to_the_app …
- **Imports:** asyncio, base64, binascii, inspect, json, logging, sys, time, dataclasses, pathlib, typing, uuid
- **Inline audit comment:** added

### `bridge/openskydive_bridge/shell_ui.py`
- **Type:** source code / markup (.py); **size:** 6,517 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: ShellCheck; callables: _desktops, flashback, gnome, open_check, __init__, overview, pointer, close
- **Imports:** os, re, subprocess, typing, .
- **Inline audit comment:** added

### `bridge/openskydive_bridge/speech_detect.py`
- **Type:** source code / markup (.py); **size:** 14,208 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Edge, _Blocks, SpeechDetector, FloorDetector, SileroDetector, EitherDetector, ConfirmDetector; callables: _rms, levels, has_a_sound, silero_path, make, default_detector, __init__, _voiced, voiced_now, speech_s …
- **Imports:** __future__, math, os, collections, dataclasses, pathlib, numpy, sherpa_onnx
- **Inline audit comment:** added

### `bridge/openskydive_bridge/spoken_yes.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 4,703 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/openskydive_bridge/start_menu.py`
- **Type:** source code / markup (.py); **size:** 5,377 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: names, entries, _read, read, guid, method, checked
- **Imports:** __future__, logging, queue, sys, threading, typing, ctypes, uuid, ctypes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/stdio.py`
- **Type:** source code / markup (.py); **size:** 5,836 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _Lines, _WindowsPipeLines; callables: claim_stdout, stdin_reader, _line_source, _utf8, pump, read_line, __init__, read_line, _read, __init__ …
- **Imports:** asyncio, codecs, io, os, queue, sys, threading, time, typing, ctypes, msvcrt, ctypes
- **Inline audit comment:** added

### `bridge/openskydive_bridge/steering.py`
- **Type:** source code / markup (.py); **size:** 4,259 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Steering; callables: __init__, started, ended, bind, unbind, push, live, model_call, pending, take
- **Imports:** asyncio, typing
- **Inline audit comment:** added

### `bridge/openskydive_bridge/task_outcome.py`
- **Type:** source code / markup (.py); **size:** 36,176 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: _Longer, TaskOutcome; callables: _actions, _arithmetic, _ungrouped, _longer, _without_entered_text, _presses, _breaks, _clauses, _form_goals, _named_in …
- **Imports:** ast, copy, re, sys, collections, collections.abc, functools, typing, .element_labels, .gate, .messages, .plan_steps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/textedit_save.py`
- **Type:** source code / markup (.py); **size:** 9,921 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: TextEditSave; callables: _paths, _is_text, _literal_body, _places, _shown, _editor_text, requested, __init__, saw, _written …
- **Imports:** ast, copy, json, posixpath, re, sys, unicodedata, collections.abc, pathlib, urllib.parse, .element_labels, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/tree_changes.py`
- **Type:** source code / markup (.py); **size:** 6,296 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _Line, _Reader; callables: changed_lines, _learn_nested, _lines, __init__, same, __init__, elements, each, _span
- **Imports:** re, collections, itertools, .tree_lines
- **Inline audit comment:** added

### `bridge/openskydive_bridge/tree_lines.py`
- **Type:** source code / markup (.py); **size:** 5,910 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Element, Columns; callables: elements_on, columns_of, shared_roles, _numbers, _in_parts, cells
- **Imports:** re, bisect, collections.abc, dataclasses, itertools
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_check.py`
- **Type:** source code / markup (.py); **size:** 6,391 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: _ignore, problem, _causes, _codes, _closing_kind, _kind_of_code, kind, _refused, _unanswered, why …
- **Imports:** __future__, argparse, asyncio, json, os, re, sys, collections.abc, urllib.request, .live_port, .messages, .model_config
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_decide.py`
- **Type:** source code / markup (.py); **size:** 23,610 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: State, Heard; callables: syllables, hold, only_hold, accounts_for, recognizer_knows, heard_out, _plain, _signs_differ, _within, grounded …
- **Imports:** __future__, functools, re, unicodedata, collections, collections.abc, dataclasses, .voice_numbers, opencc
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_models.py`
- **Type:** source code / markup (.py); **size:** 6,898 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Download, Refused; callables: folder, missing, problem, status, open_url, fetch, put, _hold, only_one, download …
- **Imports:** argparse, hashlib, importlib.util, json, os, shutil, ssl, sys, tarfile, tempfile, time, contextlib
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_numbers.py`
- **Type:** source code / markup (.py); **size:** 28,469 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: _Value, Conflict, _YesWords; callables: _whole, _in_one, _numbers, _plain, _values, _matters, _clash, _first_conflict, needs_checking, _shown …
- **Imports:** itertools, json, math, re, unicodedata, decimal, difflib, pathlib, typing, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_overlap.py`
- **Type:** source code / markup (.py); **size:** 4,409 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Overlap; callables: possible_ack, faint_audio, __init__, reset, start, observe, delay, playback
- **Imports:** __future__, array, math, .voice_decide
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_proxy.py`
- **Type:** source code / markup (.py); **size:** 631 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: proxy_for
- **Imports:** urllib.parse, urllib.request, .model_config
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_refusal.py`
- **Type:** source code / markup (.py); **size:** 4,429 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Refused; callables: refusal, provider_error, error_in, failed_reply, closed_because, in_chinese, why
- **Imports:** __future__, collections.abc, .messages
- **Inline audit comment:** added

### `bridge/openskydive_bridge/voice_screen.py`
- **Type:** source code / markup (.py); **size:** 4,961 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: LatestPicture; callables: small_jpeg, _decoded, _pictures_in, picture_of_result, __init__, seen, forget, take
- **Imports:** __future__, base64, binascii, io, re, typing, PIL
- **Inline audit comment:** added

### `bridge/openskydive_bridge/watch_area.py`
- **Type:** source code / markup (.py); **size:** 83,422 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Done, Look, StreamCheck, Taken, AreaClicker; callables: worst_stop_after, _ring, area_preview, model_view, model_scale, area_box, placed, cut_hint, cycle_line, _visual_lines …
- **Imports:** asyncio, base64, dataclasses, json, logging, math, re, sys, time, unicodedata, io, pathlib
- **Inline audit comment:** added

### `bridge/openskydive_bridge/watch_click.py`
- **Type:** source code / markup (.py); **size:** 42,674 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Clicked, InputWatch, LoopInput, TextFrames, WatchAndClick; callables: offered, input_watch, click_code, _given_limit, _arguments, _text, started, acting, acted, user_active …
- **Imports:** asyncio, json, sys, time, dataclasses, typing, ., .authorizer, .hands_off, .messages, .locate, .locate_model
- **Inline audit comment:** added

### `bridge/openskydive_bridge/window_frames.py`
- **Type:** source code / markup (.py); **size:** 11,563 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Frame, FrameSource, DeliveredFrames; callables: unusable, image_code, _caption, frame_from_result, _on_screen, app_of, window_of, _image_id, _field, _png_size …
- **Imports:** asyncio, base64, binascii, re, struct, time, dataclasses, typing, .app_selector, .plan_steps
- **Inline audit comment:** added

### `bridge/openskydive_bridge/x11.py`
- **Type:** source code / markup (.py); **size:** 34,647 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: X11Error, Display, XIEventMask, _Cookie, _Event, _ValuatorState, _RawEvent, RawInput …; callables: _count_error, _lost_connection, _stay, session_problem, load, load_xi, connect, lost, open_display, raw_kind …
- **Imports:** ctypes, ctypes.util, logging, os, select, threading, time, typing, .messages
- **Inline audit comment:** added

### `bridge/pyproject.toml`
- **Type:** build / runtime configuration (.toml); **size:** 2,384 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `bridge/tests/__init__.py`
- **Type:** test / benchmark (.py); **size:** 0 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `bridge/tests/area_scenes.py`
- **Type:** test / benchmark (.py); **size:** 6,192 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Negative, Board, Scene; callables: cell_box, cell_centre, buy_a_life, other_size, with_text, render, aim, text
- **Imports:** dataclasses, io, PIL, openskydive_bridge.window_frames
- **Inline audit comment:** added

### `bridge/tests/cjk_titles.txt`
- **Type:** test / benchmark (.txt); **size:** 4,504 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/conftest.py`
- **Type:** test / benchmark (.py); **size:** 6,524 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _StandInModel; callables: model_server, _no_earlier_imports, _no_default_browser, _driver_patched, _driver_without_quick_options, _sentences, _forms, _own_sentences_have_codes, log_message, do_POST …
- **Imports:** json, re, sys, threading, collections.abc, http.server, pytest, openskydive_bridge, openskydive_bridge.messages, openskydive_bridge.protocol, openskydive_bridge, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/control_scenes.py`
- **Type:** test / benchmark (.py); **size:** 3,592 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Button, Text, Icon, Scene; callables: window, page, text
- **Imports:** dataclasses, io, PIL, openskydive_bridge.window_frames
- **Inline audit comment:** added

### `bridge/tests/desk_fakes.py`
- **Type:** test / benchmark (.py); **size:** 578 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: StillDesk; callables: overlay_ready, overlay_freed, __init__, pointer, since, left_down, keys
- **Imports:** none detected
- **Inline audit comment:** added

### `bridge/tests/driven_tasks.py`
- **Type:** test / benchmark (.py); **size:** 2,987 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clicked, Helper, DrivenTasks; callables: __init__, app, element, read, click, __init__, call, reset, turn, __init__ …
- **Imports:** asyncio, contextlib, io, types, .test_driving
- **Inline audit comment:** added

### `bridge/tests/driver_delivery.py`
- **Type:** test / benchmark (.py); **size:** 3,471 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Delivery; callables: element_read, element_reply, split, __init__, deliver, read, receipt
- **Imports:** re
- **Inline audit comment:** added

### `bridge/tests/driver_fixtures.py`
- **Type:** test / benchmark (.py); **size:** 2,653 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: text, shown, calculator, split, new_session
- **Imports:** re, pathlib, openskydive_bridge.tree_lines
- **Inline audit comment:** added

### `bridge/tests/fake_app.py`
- **Type:** test / benchmark (.py); **size:** 5,078 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeApp; callables: until, __init__, __aenter__, __aexit__, port, clients, _serve, _answer, _tell, raw …
- **Imports:** asyncio, json, itertools
- **Inline audit comment:** added

### `bridge/tests/fake_gemini_live.py`
- **Type:** test / benchmark (.py); **size:** 11,430 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Call, Say, Turn, FakeGemini, Session; callables: speech, gemini, heard, text, __init__, last, _serve, __init__, run, send …
- **Imports:** __future__, asyncio, base64, json, collections.abc, contextlib, dataclasses, websockets.asyncio.server, websockets.exceptions
- **Inline audit comment:** added

### `bridge/tests/fixtures/driver-8f79c0b/calculator.txt`
- **Type:** test / benchmark (.txt); **size:** 1,850 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/driver-8f79c0b/calculator_typing.txt`
- **Type:** test / benchmark (.txt); **size:** 1,867 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/driver-8f79c0b/chrome_form.txt`
- **Type:** test / benchmark (.txt); **size:** 2,977 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/driver-8f79c0b/README.md`
- **Type:** test / benchmark (.md); **size:** 1,552 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/driver-two-windows/front.txt`
- **Type:** test / benchmark (.txt); **size:** 3,906 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/driver-two-windows/other.txt`
- **Type:** test / benchmark (.txt); **size:** 1,963 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/local-reasons.json`
- **Type:** test / benchmark (.json); **size:** 3,983 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/fixtures/run-profile.svg`
- **Type:** test / benchmark (.svg); **size:** 3,535 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/forced_end_bridge.py`
- **Type:** test / benchmark (.py); **size:** 1,779 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: KeepsGoing; callables: record, run, close
- **Imports:** asyncio, os, sys, time, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/jiuwen_stand_ins.py`
- **Type:** test / benchmark (.py); **size:** 5,473 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ScriptedModel, Turn, Connection, Handler; callables: tool_reply, text_reply, __init__, env, close, run, __init__, call, activity_turn, start …
- **Imports:** asyncio, json, threading, time, contextlib, http.server, mcp.types
- **Inline audit comment:** added

### `bridge/tests/language_cases.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 49,012 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bridge/tests/screen_stream_stand_in.py`
- **Type:** test / benchmark (.py); **size:** 8,629 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fail, unlink, store, main, place, set_window, watch_stdin, front_now, cover_now, confirmed
- **Imports:** argparse, json, mmap, os, struct, sys, threading, time, _posixshmem, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_agreed_paste.py`
- **Type:** test / benchmark (.py); **size:** 8,275 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Recorded, Authorize; callables: paste, agreed, test_several_lines_are_shown_whole_and_the_question_says_they_may_run_at_once, test_one_line_is_asked_about_as_before, test_text_the_person_was_not_shown_as_it_is_is_not_agreed_to, test_a_paste_kept_from_an_earlier_step_does_not_count, test_an_app_the_question_cannot_name_is_not_agreed_to, test_a_no_agrees_to_nothing, test_no_one_is_asked_so_nothing_is_agreed_to, test_it_is_for_that_code_only_and_ends_with_the_next_step …
- **Imports:** types, pytest, openskydive_bridge, openskydive_bridge.confirmation, openskydive_bridge.real_agent, openskydive_bridge.runs_commands, .test_always_ask, .test_terminal_input_asks, .test_call_target_check, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_always_ask.py`
- **Type:** test / benchmark (.py); **size:** 29,268 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SlowFront, Fails; callables: test_the_gate_asks_whatever_the_confirmation_settings, test_without_it_nothing_changes, test_it_never_lets_more_through, test_with_confirmations_off_the_user_is_asked_to_hand_over_the_mouse, test_a_no_means_it_does_not_run, authorizer_for, agreement, click, test_later_clicks_of_the_agreement_are_not_asked_about_even_with_confirmations_on, test_a_pause_ends_the_agreement_even_one_already_resumed …
- **Imports:** types, openskydive_bridge.gate, openskydive_bridge.scope, .test_session, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.run, openskydive_bridge.authorizer, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.authorizer
- **Inline audit comment:** added

### `bridge/tests/test_app_aliases.py`
- **Type:** test / benchmark (.py); **size:** 1,576 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_an_app_read_by_one_of_its_names_may_be_clicked_by_another_the_listing_gives, test_a_name_two_apps_share_joins_neither
- **Imports:** openskydive_bridge.id_ledger
- **Inline audit comment:** added

### `bridge/tests/test_app_bindings.py`
- **Type:** test / benchmark (.py); **size:** 9,592 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Driver; callables: read_of, run_steps, changed, test_a_handle_bound_in_an_earlier_call_is_checked, test_shapes_through_a_remembered_handle_are_checked, test_shapes_bound_in_the_same_call_are_checked, test_an_element_kept_from_an_earlier_call_is_checked, test_the_element_is_read_with_its_own_options, test_a_binding_that_no_longer_holds_is_not_used, test_a_call_that_was_not_run_binds_nothing …
- **Imports:** types, pytest, .driver_fixtures, .test_call_target_check, .test_session, openskydive_bridge.app_bindings
- **Inline audit comment:** added

### `bridge/tests/test_app_link.py`
- **Type:** test / benchmark (.py); **size:** 8,221 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_file_is_wherever_the_environment_says, test_on_a_mac_the_file_is_in_application_support, test_on_windows_the_file_is_in_appdata, test_on_linux_the_file_is_in_the_data_home, test_the_file_gives_the_port_and_token, test_no_file_means_the_app_is_not_available, test_a_file_that_cannot_be_used_means_the_app_is_not_available, test_the_error_says_what_the_user_can_do, test_the_token_is_never_shown_when_an_endpoint_is_printed, unused_port …
- **Imports:** asyncio, json, socket, pathlib, pytest, openskydive_bridge.app_link, .fake_app
- **Inline audit comment:** added

### `bridge/tests/test_app_notes.py`
- **Type:** test / benchmark (.py); **size:** 4,855 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Listening; callables: asked, asked_in, test_the_notes_of_an_app_named_in_the_request_reach_the_agent, test_the_notes_of_the_app_in_front_reach_the_agent_when_the_request_names_no_app, test_notes_of_an_app_the_task_is_not_in_stay_on_this_computer, test_an_app_is_named_in_any_case_as_a_whole_word, test_a_word_that_only_contains_the_app_name_does_not_name_it, test_without_notes_the_request_is_unchanged, test_a_follow_up_brings_the_notes_of_the_app_it_names, test_the_model_is_told_a_note_holds_only_in_its_app_and_changes_no_confirmation …
- **Imports:** json, pathlib, pytest, openskydive_bridge.fake_agent, openskydive_bridge.protocol, openskydive_bridge.scope, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_app_selector.py`
- **Type:** test / benchmark (.py); **size:** 7,647 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TwoChromes, Model; callables: test_digits_are_the_drivers_app_id_and_a_name_stays_a_name, test_an_app_id_reads_that_one_app_and_never_the_other, test_locate_takes_the_app_id_as_a_number_or_as_digits, test_a_shared_name_reads_nothing_and_lists_the_candidates_for_the_model, test_with_the_listing_not_allowed_the_note_still_says_how_to_choose, on_macos, test_where_the_driver_has_no_list_windows_the_note_names_list_apps, test_the_drivers_refusals_for_a_shared_name_are_recognised_and_others_are_not, test_private_mode_does_not_let_an_app_id_through, test_watch_and_clicks_read_lists_the_candidates_for_a_shared_name_and_reads_an_app_id …
- **Imports:** ast, types, pytest, openskydive_bridge.app_selector, openskydive_bridge.locate, openskydive_bridge.locate_model, openskydive_bridge.plan_steps, openskydive_bridge.scope, openskydive_bridge.window_frames, .test_window_frames, openskydive_bridge.watch_click
- **Inline audit comment:** added

### `bridge/tests/test_appearance.py`
- **Type:** test / benchmark (.py); **size:** 1,784 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: next_button, test_the_same_control_hovered_or_redrawn_a_pixel_off_looks_the_same, test_a_pressed_or_recoloured_control_looks_different, test_an_icon_swapped_for_another_colour_looks_different, test_a_control_that_no_longer_fits_in_the_picture_is_not_the_same
- **Imports:** PIL, openskydive_bridge.appearance, .control_scenes
- **Inline audit comment:** added

### `bridge/tests/test_arbiter.py`
- **Type:** test / benchmark (.py); **size:** 9,129 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: started, test_a_new_run_is_free, test_a_pause_holds_and_says_why_once, test_pause_pressed_after_your_hands_paused_holds_until_resume_is_pressed, test_nothing_happens_when_no_run_is_going, test_your_input_during_a_question_does_not_pause, test_resume_clears_a_hold_no_stronger_than_itself_and_says_resumed, test_a_stop_is_final_for_the_run_and_a_new_run_starts_free, test_a_new_run_does_not_inherit_a_pause, test_each_hold_moves_the_epoch_on …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, openskydive_bridge.arbiter, openskydive_bridge.arbiter, openskydive_bridge.arbiter, openskydive_bridge.arbiter
- **Inline audit comment:** added

### `bridge/tests/test_area_negatives.py`
- **Type:** test / benchmark (.py); **size:** 21,660 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clock, Game, Pointer, Hands, Played; callables: model_decides, _inside, lit_cell, alternating, inline, play, clicked_cells, click_cycles, _negative_run, test_a_buy_a_life_button_of_the_lit_colour_with_words_on_it_is_never_clicked …
- **Imports:** dataclasses, types, pytest, openskydive_bridge, openskydive_bridge.authorizer, openskydive_bridge.locate_model, openskydive_bridge.watch_area, openskydive_bridge.watch_click, .area_scenes, .desk_fakes, .test_always_ask
- **Inline audit comment:** added

### `bridge/tests/test_area_stream.py`
- **Type:** test / benchmark (.py); **size:** 37,799 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Frames, Module, Titles, Tracked, Inner, Stream; callables: window, test_the_app_is_read_from_the_drivers_caption, test_exactly_one_window_of_the_app_with_the_title_and_size_is_taken_never_a_guess, test_on_linux_the_window_is_found_by_its_read_title_and_size_on_the_whole_screen_never_by_app_name, test_a_chrome_window_the_driver_names_by_its_app_id_is_found_by_the_names_the_windows_helper_lists, test_the_windows_helper_lists_each_windows_app_id_and_its_start_name, frame, test_a_frame_is_handed_out_at_the_window_pictures_size_with_its_time, test_a_frame_taken_while_the_window_was_elsewhere_is_not_handed_out, test_a_frame_taken_while_another_window_was_over_it_is_not_handed_out …
- **Imports:** types, pytest, PIL, openskydive_bridge, openskydive_bridge.frame_source, openskydive_bridge.area_stream, pathlib, openskydive_bridge.area_stream, openskydive_bridge.area_stream, subprocess, openskydive_bridge.area_stream, json
- **Inline audit comment:** added

### `bridge/tests/test_ask_before_unnamed_action.py`
- **Type:** test / benchmark (.py); **size:** 12,222 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: on_a_mac, click, test_an_action_that_an_edit_does_not_name_is_asked_about, test_a_forbidden_action_is_refused_without_a_question, test_a_forbidden_action_in_the_same_step_is_refused_before_any_question, test_what_ran_before_runs_without_a_new_question, test_a_skipped_action_is_not_asked_about_again, test_overwriting_for_a_requested_save_is_asked_about_each_time, test_an_allowed_action_is_asked_about_each_time, test_the_card_names_the_action …
- **Imports:** asyncio, sys, pytest, .test_session, openskydive_bridge.task_outcome
- **Inline audit comment:** added

### `bridge/tests/test_background_input.py`
- **Type:** test / benchmark (.py); **size:** 5,307 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: background, test_every_driver_launch_gets_the_same_input_policy, test_background_preserves_app_input_and_approvals_and_refuses_global_input, test_background_tells_the_model_to_stay_in_the_app_and_omits_global_repeated_clicks, test_background_says_where_allow_foreground_goes_and_that_a_covered_control_takes_no_focus, test_windows_act_groups_predictable_input_without_changing_input_policy, test_background_keeps_private_mode_and_dry_run_limits, test_other_systems_keep_the_existing_takeover_prompt_even_with_the_variable
- **Imports:** types, pytest, openskydive_bridge, openskydive_bridge.gate, openskydive_bridge.scope, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.real_desktop
- **Inline audit comment:** added

### `bridge/tests/test_bar_aside.py`
- **Type:** test / benchmark (.py); **size:** 6,502 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: overlay_with_bar, steps_then_report, test_a_click_on_the_screen_waits_until_the_bar_lets_it_through_and_the_bar_is_given_back, test_a_run_that_ends_without_a_result_gives_the_bar_back_first, test_a_step_that_leaves_the_shared_mouse_alone_leaves_the_bar_alone, test_every_step_of_a_drag_passes_the_bar, test_a_click_after_one_that_never_ran_asks_again, test_a_click_of_agreed_repeated_clicking_does_not_ask_for_itself, test_a_bridge_with_no_bar_over_the_screen_asks_nothing, test_the_bridge_asks_for_the_bar_only_when_the_app_says_it_has_one …
- **Imports:** asyncio, json, os, subprocess, sys, pytest, openskydive_bridge.__main__, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.gate, openskydive_bridge.run
- **Inline audit comment:** added

### `bridge/tests/test_bindings_review.py`
- **Type:** test / benchmark (.py); **size:** 11,182 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_whole_window_after_an_element_read_still_counts_for_the_result_checks, test_a_whole_window_after_an_element_read_still_marks_its_menu, test_a_menu_item_seen_after_an_element_read_is_not_asked_about, apps, test_a_use_inside_a_function_is_not_resolved, test_after_a_builtin_that_may_rebind_names_they_are_unknown, test_an_ordinary_call_keeps_the_names, test_a_call_with_a_constructor_leaves_computer_known_for_later_calls, test_after_a_live_brain_double_click_the_next_click_is_resolved, test_a_builtin_that_only_looks_keeps_the_names …
- **Imports:** asyncio, time, types, pytest, openskydive_bridge, openskydive_bridge.app_bindings, openskydive_bridge.authorizer, openskydive_bridge.element_check, openskydive_bridge.element_labels, openskydive_bridge.live_brain, openskydive_bridge.plan_runner, openskydive_bridge.task_outcome
- **Inline audit comment:** added

### `bridge/tests/test_brain_choice.py`
- **Type:** test / benchmark (.py); **size:** 6,665 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Waits; callables: _args, _clean, test_private_mode_drops_the_brain_from_the_agents_environment, test_the_label_names_the_brain_only_when_the_jiuwen_agent_runs_it, test_each_run_says_its_model_right_after_thinking, test_no_label_without_a_model, _session, test_private_mode_during_a_brain_task_ends_it_at_once_and_no_later_run_asks_the_brain, test_private_mode_leaves_a_task_of_the_configured_model_running, test_the_brain_ignores_a_cap_that_is_not_a_finite_amount_zero_or_more …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge, openskydive_bridge, openskydive_bridge.chat_wire, openskydive_bridge.fake_agent, openskydive_bridge.model_config, openskydive_bridge.session, openskydive_bridge.scope, .test_session, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_build_off_loop.py`
- **Type:** test / benchmark (.py); **size:** 9,135 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Built, Slow; callables: slow, _allow, _run, test_the_loop_keeps_running_while_the_agent_is_built, test_runs_during_and_after_the_build_share_one_agent, test_a_stop_during_the_build_returns_at_once_and_the_next_run_uses_that_build, test_a_build_that_fails_is_tried_again_by_the_next_run, test_closing_during_the_build_closes_what_it_builds, test_a_close_cancelled_during_the_build_still_closes_what_it_builds, _close_cancelled_during_the_build …
- **Imports:** asyncio, gc, threading, time, pytest, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.run_log, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_call_target_check.py`
- **Type:** test / benchmark (.py); **size:** 25,347 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, Records, WithOptions, Keypad; callables: agent_with_rail, through_rail, in_a_session, test_an_element_renamed_to_something_risky_after_the_read_is_not_clicked_unasked, test_an_element_gone_since_the_read_is_not_acted_on, test_a_number_that_now_names_another_element_is_not_acted_on, test_the_same_element_now_showing_a_price_is_asked_about, test_a_cell_written_without_its_role_is_the_element_its_own_read_shows, test_a_price_is_asked_about_when_the_call_names_its_element_with_an_option, test_an_unchanged_element_is_read_alone_once_and_the_call_goes_on …
- **Imports:** asyncio, re, types, pytest, openskydive_bridge.authorizer, openskydive_bridge.element_labels, openskydive_bridge.id_ledger, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.scope, .driver_delivery, .driver_fixtures
- **Inline audit comment:** added

### `bridge/tests/test_chat_wire.py`
- **Type:** test / benchmark (.py); **size:** 21,626 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Handler, Model; callables: said, called, ended, acted, streamed, refused, server, env, opened, assert_grows …
- **Imports:** asyncio, json, threading, collections.abc, http.server, pytest, openskydive_bridge, openskydive_bridge.chat_wire, openskydive_bridge.model_config, .test_live_brain
- **Inline audit comment:** added

### `bridge/tests/test_check_values.py`
- **Type:** test / benchmark (.py); **size:** 5,708 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ValueCalculator; callables: result, test_a_number_is_found_in_either_form_the_driver_writes, test_another_value_is_not_the_number, test_a_value_is_not_rewritten_to_fit, test_the_same_value_written_another_way_is_not_new, test_a_wider_column_is_not_a_new_value, inline, test_a_number_at_the_end_of_a_child_written_in_its_parents_line, test_a_field_whose_name_only_ends_in_value_is_not_the_value, test_another_control_with_the_number_is_not_the_one_named …
- **Imports:** types, pytest, openskydive_bridge.plan_runner, openskydive_bridge.plan_steps, .test_plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_code_apps.py`
- **Type:** test / benchmark (.py); **size:** 4,993 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sites, test_the_app_is_followed_to_the_typing, test_a_method_kept_for_later_still_counts, test_a_name_that_may_be_two_apps_is_both, test_a_name_given_again_is_the_new_app_only_once_the_call_worked, test_a_call_before_the_name_changes_uses_the_old_app, test_a_number_is_the_app_a_list_showed, test_an_app_picked_as_the_code_runs_is_unnamed_and_an_open_one_afterwards, test_keys_through_computer_go_to_the_front_app, test_a_name_from_nowhere_is_some_app …
- **Imports:** pytest, openskydive_bridge.code_apps
- **Inline audit comment:** added

### `bridge/tests/test_code_check.py`
- **Type:** test / benchmark (.py); **size:** 39,306 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: LeftoverDriver, ThinkingAgent, Resettable, Resettable; callables: test_code_that_could_act_past_the_sdk_is_not_run_and_the_note_says_where_and_how_to_fix_it, test_a_refused_import_lists_the_modules_that_may_be_imported, test_every_finding_is_told_at_once_in_line_order, test_ordinary_code_is_let_through, test_an_own_tool_called_on_the_sdk_or_by_its_bare_name_is_refused, test_the_code_s_own_function_or_another_object_s_method_of_that_name_is_let_through, test_code_that_does_not_parse_is_left_to_the_driver, test_an_own_tool_is_told_first_and_a_loop_last, test_the_code_is_parsed_once, test_the_check_takes_well_under_a_millisecond …
- **Imports:** asyncio, time, types, pytest, openskydive_bridge.code_check, openskydive_bridge.code_loop, openskydive_bridge.real_agent, .test_code_loop, .test_session, ast, .test_driving, .test_driving
- **Inline audit comment:** added

### `bridge/tests/test_code_loop.py`
- **Type:** test / benchmark (.py); **size:** 35,838 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Calls, Resets, SlowToEnd, LoopingDriver, LoopAgent, CounterDriver, CounterAgent, Resettable …; callables: test_a_loop_that_reads_the_screen_and_clicks_is_found, test_other_loops_and_code_are_not_found, test_a_function_handed_on_and_called_in_a_loop_is_followed, test_a_click_that_runs_once_after_a_reading_loop_is_not_found, test_the_note_points_to_watch_and_click_only_where_it_is_offered, test_screen_refuses_the_loop_without_asking_and_lets_other_code_be_asked_about, test_the_check_comes_before_every_existing_check, test_code_that_may_send_input_however_it_is_written_gets_the_short_limit, test_code_that_plainly_only_reads_gets_the_long_limit, short …
- **Imports:** asyncio, time, types, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.code_check, openskydive_bridge.code_loop, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent, .test_session, contextvars
- **Inline audit comment:** added

### `bridge/tests/test_code_loop_mcp.py`
- **Type:** test / benchmark (.py); **size:** 5,081 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: connection, agent_on, clicking_after, until_clicking, tool_output, test_a_cut_call_stops_clicking_in_the_server, test_a_pause_stops_clicking_in_the_server, test_a_stop_stops_clicking_in_the_server, task
- **Imports:** asyncio, sys, types, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.real_agent, computer_use_agent.config, computer_use_agent.connection, .test_code_loop
- **Inline audit comment:** added

### `bridge/tests/test_color_block.py`
- **Type:** test / benchmark (.py); **size:** 12,185 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: board, middle, kept, test_the_lit_cell_is_agreed_with_its_colour_and_size_and_another_lit_cell_matches, test_a_buy_a_life_button_of_the_same_colour_does_not_pass_for_the_cell, test_the_same_colour_at_another_size_does_not_pass, test_a_block_with_text_the_recognition_found_does_not_pass_even_when_even, test_a_dimming_overlay_changes_the_colour_and_does_not_pass, test_a_point_on_the_grey_or_on_a_whole_coloured_area_is_not_a_target, test_a_clicked_cell_that_went_grey_has_changed_and_one_lit_again_has_not …
- **Imports:** PIL, openskydive_bridge.color_block, openskydive_bridge.region_guard
- **Inline audit comment:** added

### `bridge/tests/test_confirmation.py`
- **Type:** test / benchmark (.py); **size:** 5,068 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_question_is_the_title_asked, test_the_question_does_not_double_its_punctuation, test_the_allow_button_is_the_first_word_of_the_title, test_a_title_with_no_words_still_gets_a_button, test_asking_waits_for_the_answer_with_the_same_id, test_each_request_has_its_own_id, test_an_answer_given_twice_counts_once, test_a_request_that_was_given_up_on_ignores_a_late_answer, test_a_title_in_the_ing_form_is_asked_as_an_instruction, test_every_risky_ing_word_has_its_plain_verb …
- **Imports:** asyncio, pathlib, pytest, openskydive_bridge.confirmation
- **Inline audit comment:** added

### `bridge/tests/test_context_full.py`
- **Type:** test / benchmark (.py); **size:** 6,468 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _tree, _calls, _look, _run, _tool_texts, test_a_task_goes_on_when_the_model_says_the_conversation_is_too_long, test_a_conversation_that_fits_is_never_shortened, test_a_request_with_nothing_left_to_cut_fails_with_what_to_do, test_every_result_of_the_last_reply_reaches_the_model_whole, test_results_the_model_has_not_read_are_cut_when_nothing_else_is_left …
- **Imports:** pytest, openskydive_bridge.failure, .jiuwen_stand_ins, .test_jiuwen_agent
- **Inline audit comment:** added

### `bridge/tests/test_default_browser.py`
- **Type:** test / benchmark (.py); **size:** 4,927 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: windows_says, test_the_default_browser_is_named_as_the_start_menu_names_it, test_a_default_that_is_not_sure_gives_no_name, test_a_read_that_fails_gives_no_name_and_logs_nothing, opened, test_on_windows_the_model_is_told_the_default_browser_s_name, test_an_unknown_default_leaves_the_request_as_it_was, test_in_private_mode_the_default_browser_is_neither_read_nor_named, test_without_an_app_list_no_browser_is_named, test_other_systems_keep_their_request_and_read_nothing …
- **Imports:** asyncio, time, types, pytest, openskydive_bridge, openskydive_bridge.restart
- **Inline audit comment:** added

### `bridge/tests/test_doctor.py`
- **Type:** test / benchmark (.py); **size:** 23,065 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: runtime, missing, answers, fails, never, test_everything_in_place_without_ping_reports_no_problem_and_sends_nothing, test_default_runtime_can_import_live_tracks_without_the_optional_webrtc_packages, test_a_module_that_does_not_import_is_named, package, test_the_module_that_builds_the_agent_is_named_when_only_its_package_imports …
- **Imports:** importlib, io, json, os, subprocess, sys, tempfile, collections.abc, email.message, importlib.machinery, pathlib, types
- **Inline audit comment:** added

### `bridge/tests/test_doctor_codes.py`
- **Type:** test / benchmark (.py); **size:** 4,865 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: nobody, printed, test_each_sentence_of_the_bridge_is_printed_as_before_with_its_code_beside_it, test_a_sentence_with_a_key_in_it_is_printed_without_its_code, test_an_error_of_the_bridges_own_keeps_its_code, test_a_ping_that_got_no_chat_answer_says_so_in_one_line_with_its_code, test_a_ping_that_reached_nobody_says_so_with_its_code_and_the_systems_words, test_a_connection_that_failed_and_the_speech_models_say_which_sentence_it_is, unreached, refused
- **Imports:** json, urllib.request, pytest, openskydive_bridge, openskydive_bridge.doctor, openskydive_bridge.messages, openskydive_bridge.redact, .test_doctor
- **Inline audit comment:** added

### `bridge/tests/test_driver_connect_early.py`
- **Type:** test / benchmark (.py); **size:** 3,634 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Connection, Toolkit, WithToolkit, Plain; callables: built_with, _built, test_the_connection_starts_once_the_warm_build_ends_and_nothing_is_called, test_a_connection_that_fails_to_start_is_left_to_the_first_call, test_a_build_that_fails_starts_no_connection, test_an_agent_without_a_toolkit_connection_builds_as_before, _allow, __init__, start, call …
- **Imports:** asyncio, pytest, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.run_log, .test_build_off_loop
- **Inline audit comment:** added

### `bridge/tests/test_driver_options.py`
- **Type:** test / benchmark (.py); **size:** 6,258 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Program, Config; callables: test_a_patched_driver_takes_both_options, test_an_unpatched_driver_or_one_with_half_the_patch_takes_neither, test_without_the_driver_installed_it_says_once_to_run_setup_again, test_an_unpatched_driver_in_another_python_is_not_sent_to_the_setup, test_the_driver_python_that_is_asked_is_the_one_that_is_started, test_the_click_of_an_element_is_looked_for_on_its_own, test_a_driver_without_the_patch_for_quick_clicks_is_named_once, test_the_click_of_an_element_is_looked_for_in_the_driver_python_that_is_used, run, mcp_config
- **Imports:** logging, os, shutil, sys, dataclasses, pathlib, pytest, openskydive_bridge, openskydive_bridge.openjiuwen_shapes
- **Inline audit comment:** added

### `bridge/tests/test_driver_patches.py`
- **Type:** test / benchmark (.py); **size:** 17,170 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Spec, Spec, Answer, Connection; callables: _package, test_a_driver_with_the_patch_is_used, test_a_driver_without_the_patch_is_refused_with_what_to_do, test_repro_an_older_version_of_the_patch_is_refused, test_no_driver_found_counts_as_unpatched, test_the_marker_is_the_file_the_patch_adds, test_each_way_to_the_driver_checks_it, nothing_asked_yet, _until_let_go, _let_go …
- **Imports:** asyncio, contextlib, logging, sys, threading, concurrent.futures, contextlib, types, pytest, openskydive_bridge, openskydive_bridge.failure, openskydive_bridge.messages
- **Inline audit comment:** added

### `bridge/tests/test_driver_prestart.py`
- **Type:** test / benchmark (.py); **size:** 2,552 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mcp, Config; callables: test_the_switch_goes_into_the_drivers_launch_environment_and_keeps_the_rest, test_a_value_set_where_the_bridge_starts_wins, test_both_agents_launch_the_driver_with_the_switch_on, test_on_windows_only_the_python_worker_starts_early_never_the_native_driver, test_elsewhere_the_native_connection_starts_early_too, mcp_config
- **Imports:** dataclasses, sys, pytest, openskydive_bridge.real_agent, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_driver_session.py`
- **Type:** test / benchmark (.py); **size:** 11,877 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Driver, ReadingDriver, Connection; callables: tool_output, agent_with, code, said, read_given, test_a_call_planned_before_a_reset_is_refused_and_one_after_it_runs, test_code_with_element_numbers_waits_for_a_whole_tree_of_this_driver_session, test_code_without_element_numbers_runs_after_a_reset, test_the_reset_notice_says_the_old_element_numbers_name_other_elements, test_the_jiuwen_agent_gives_the_brain_its_run_log_and_checks_its_element_numbers …
- **Imports:** asyncio, sys, types, types, pytest, openskydive_bridge, openskydive_bridge.id_ledger, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.jiuwen_agent, openjiuwen.core.foundation.tool.schema
- **Inline audit comment:** added

### `bridge/tests/test_driving.py`
- **Type:** test / benchmark (.py); **size:** 12,636 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, NoModel, Driven, Turn; callables: command, event, test_a_driven_step_runs_on_the_desktop_and_shows_in_the_overlay, test_finish_ends_the_task_with_the_drivers_summary_and_no_model_runs, test_the_steps_of_one_task_share_one_desktop_turn, test_in_a_dry_run_a_click_is_planned_and_not_run, test_when_guiding_a_click_is_circled_for_the_user_to_do, test_a_risky_step_waits_for_the_user_and_runs_when_allowed, test_a_risky_step_the_user_skips_is_not_run_and_says_so, test_stopping_answers_the_waiting_step_as_stopped …
- **Imports:** asyncio, json, openskydive_bridge.driver, openskydive_bridge.protocol, openskydive_bridge.redact, openskydive_bridge.scope, openskydive_bridge.session, openskydive_bridge.driver, .test_always_ask
- **Inline audit comment:** added

### `bridge/tests/test_duplex_replay.py`
- **Type:** test / benchmark (.py); **size:** 3,822 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _run, _replay, test_a_correction_spoken_over_the_reply_to_a_thank_you_changes_the_row_with_no_resume, test_a_correction_spoken_over_the_answer_to_a_question_waits_for_resume, test_a_twelve_second_reply_goes_out_whole_before_a_correction_cuts_its_last_second, test_never_mind_spoken_over_a_reply_pauses_the_task_until_resume, test_never_mind_said_while_a_long_reply_is_still_waiting_stops_it_and_pauses_the_task, test_the_native_replays_bridge_starts_the_task_from_the_first_spoken_sentence
- **Imports:** base64, json, os, subprocess, sys, threading, pathlib, pytest
- **Inline audit comment:** added

### `bridge/tests/test_element_asked_by_name.py`
- **Type:** test / benchmark (.py); **size:** 6,125 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: questions, test_a_button_is_asked_about_by_its_name_as_by_its_number, test_a_name_that_the_code_works_out_is_asked_about_too, test_a_button_the_run_has_not_read_is_asked_about_by_its_name, test_an_ordinary_control_is_not_asked_about_by_its_name, test_a_price_the_tree_shows_on_a_button_of_that_name_is_asked_about, test_a_role_is_found_however_the_code_writes_it, test_a_role_or_name_that_is_not_a_text_does_not_stop_the_check, test_long_code_does_not_hold_the_event_loop, test_a_heading_of_the_same_name_does_not_stand_for_a_button_not_read_yet …
- **Imports:** time, pytest, openskydive_bridge.element_labels, ., .driver_fixtures, .test_always_ask, .test_call_target_check
- **Inline audit comment:** added

### `bridge/tests/test_element_baseline_marks.py`
- **Type:** test / benchmark (.py); **size:** 13,770 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Marks, Judging; callables: patched, test_the_driver_offers_it_only_with_the_patch_s_file, test_the_driver_offers_closed_apps_only_with_that_patch_s_file, test_the_driver_is_switched_on_only_where_it_has_the_patch, agent_of, test_a_model_call_is_marked_and_a_mark_of_its_own_is_dropped, test_without_the_patch_nothing_is_marked, test_only_the_element_read_before_the_question_is_judged, test_the_read_after_a_slow_yes_and_the_whole_tree_fallback_are_not_marked, test_without_the_patch_the_bridge_s_reads_are_not_marked …
- **Imports:** types, pytest, openskydive_bridge, openskydive_bridge.plan_runner, .test_call_target_check, .test_plan_runner, .test_plan_target_check, openskydive_bridge.real_agent, .test_call_target_check, openskydive_bridge.jiuwen_agent, asyncio, .test_live_brain
- **Inline audit comment:** added

### `bridge/tests/test_element_labels.py`
- **Type:** test / benchmark (.py); **size:** 13,465 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: asks, test_a_member_of_a_group_takes_the_heading_s_role, test_the_heading_s_role_ends_where_the_indent_returns, test_a_roleless_heading_inside_a_group_keeps_the_outer_role, test_a_risky_label_is_not_pushed_out_by_later_labels_in_one_tree, test_the_latest_ordinary_labels_are_kept, test_a_risky_label_is_not_pushed_out_by_later_reads, test_a_risky_label_is_not_let_go_with_the_oldest_numbers, test_the_risky_labels_are_bounded_too, _old_tree_labels …
- **Imports:** random, re, time, collections, pytest, openskydive_bridge.element_labels, openskydive_bridge.gate
- **Inline audit comment:** added

### `bridge/tests/test_element_named.py`
- **Type:** test / benchmark (.py); **size:** 6,316 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: labels, asks, test_a_send_button_is_asked_about_however_its_number_is_written, test_a_confirm_and_a_price_button_are_too, test_another_number_in_the_step_does_not_make_an_ordinary_button_ask, test_a_variable_that_may_stand_for_more_than_one_number_is_not_taken_for_the_first, test_a_number_that_may_be_a_menu_item_s_does_not_stop_the_step, test_a_number_that_may_be_the_forbidden_button_s_does_not_refuse_the_step, test_the_forbidden_button_named_with_an_option_is_refused, test_a_huge_range_is_read_up_to_a_bound …
- **Imports:** pytest, openskydive_bridge.authorizer, openskydive_bridge.element_labels, openskydive_bridge.gate, openskydive_bridge.task_outcome, .test_always_ask, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_element_read_effects.py`
- **Type:** test / benchmark (.py); **size:** 6,032 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Connection; callables: toolkit_desktop, test_the_bridge_s_element_read_keeps_a_menu_item_s_mark, test_the_computer_use_check_keeps_a_menu_item_s_mark, test_run_plan_s_element_look_is_known_by_its_code_not_its_reply, test_the_model_s_own_element_read_keeps_the_menu_and_the_result_checks, test_a_call_on_an_element_by_number_that_is_not_checked_is_logged_by_its_shape_only, test_the_check_s_reads_have_one_time_limit, look, allow, slow …
- **Imports:** asyncio, time, types, openskydive_bridge, openskydive_bridge.authorizer, openskydive_bridge.element_check, openskydive_bridge.jiuwen_agent, openskydive_bridge.plan_runner, openskydive_bridge.task_outcome, .test_always_ask, .test_menu_closes_on_ask, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_end_to_end.py`
- **Type:** test / benchmark (.py); **size:** 7,366 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_fake_bridge_runs_a_task_from_start_to_done, _command, test_the_fake_bridge_runs_a_driven_step_and_answers_it_apart_from_the_events, test_a_driven_step_is_answered_while_the_drive_is_still_open, _lines_until, test_chinese_text_and_a_chinese_user_folder_path_come_back_whole_without_pythonioencoding, command
- **Imports:** json, os, queue, subprocess, sys, threading, time, pathlib
- **Inline audit comment:** added

### `bridge/tests/test_failure.py`
- **Type:** test / benchmark (.py); **size:** 12,937 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FrameworkError; callables: wrapped, test_out_of_credits_says_so_and_where_to_add_them, test_out_of_credits_without_an_address_still_says_so, test_a_refused_key_says_where_to_paste_a_new_one, test_rate_limits_ask_to_try_again, test_oversized_request_explains_the_limit_without_showing_the_endpoint, test_a_number_or_size_complaint_alone_does_not_identify_http_413, test_a_wrapped_status_code_works_even_if_the_message_omits_it, test_a_rate_limit_mentioning_an_earlier_413_does_not_trigger_a_retry, test_an_unknown_model_points_to_settings …
- **Imports:** sys, types, pytest, openskydive_bridge.failure
- **Inline audit comment:** added

### `bridge/tests/test_failure_codes.py`
- **Type:** test / benchmark (.py); **size:** 7,542 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: with_body, raised, test_a_provider_error_the_bridge_knows_has_a_code, test_anyone_elses_words_have_none, test_an_error_the_bridge_raises_itself_keeps_its_code_through_a_wrapper, test_what_an_app_shows_is_told_in_english_with_its_code_whatever_the_request_is_in, test_a_save_that_could_not_be_checked_says_which, test_a_failed_run_says_what_it_left_behind, test_a_key_in_the_providers_words_takes_the_code_with_it, test_a_tool_that_says_nothing_has_a_code_and_one_that_does_keeps_its_words …
- **Imports:** json, types, pytest, openskydive_bridge, openskydive_bridge.failure, openskydive_bridge.instant_agent, openskydive_bridge.messages, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent, openskydive_bridge.redact, openskydive_bridge.run, openskydive_bridge.task_outcome
- **Inline audit comment:** added

### `bridge/tests/test_fake_agent.py`
- **Type:** test / benchmark (.py); **size:** 3,037 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: allow, play, test_it_is_an_agent, test_each_allowed_call_is_announced_and_then_finished, test_permission_is_asked_before_a_call_is_announced, test_a_refused_call_is_not_made, test_the_answer_says_how_much_was_done, test_the_answer_says_when_steps_were_left_out, test_each_step_takes_the_step_delay, test_cancelling_the_task_stops_the_script …
- **Imports:** asyncio, time, openskydive_bridge.agent_port, openskydive_bridge.fake_agent
- **Inline audit comment:** added

### `bridge/tests/test_first_look.py`
- **Type:** test / benchmark (.py); **size:** 20,859 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Toolkit, Agent, Context; callables: act, test_the_listing_is_read_back_as_names_and_window_counts, test_the_listing_gives_each_app_s_other_names, test_an_app_is_named_by_any_of_its_names_and_read_by_the_one_it_is_listed_under, test_only_the_one_app_the_request_names_is_looked_at, test_each_look_is_its_own_call, test_the_longest_name_a_request_names_is_the_app_it_means, test_the_start_of_an_app_s_name_names_it_when_no_other_app_shares_it, test_the_end_of_an_app_s_name_names_it_when_its_program_is_called_so_too, test_the_end_of_an_app_s_name_inside_a_longer_name_or_phrase_reads_no_app …
- **Imports:** json, types, pytest, openskydive_bridge.first_look, openskydive_bridge.preamble, openskydive_bridge.restart, openskydive_bridge.first_look, openskydive_bridge.real_agent, openjiuwen.core.foundation.llm.schema.message, openskydive_bridge.first_look, openskydive_bridge.jiuwen_rails
- **Inline audit comment:** added

### `bridge/tests/test_forced_end.py`
- **Type:** test / benchmark (.py); **size:** 4,416 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _calls, _events_until_confirm, test_the_bridge_ends_and_calls_nothing_more_when_the_app_is_ended_during_a_confirmation, _environment, read
- **Imports:** json, os, queue, subprocess, sys, threading, time, pathlib, openskydive_bridge.server
- **Inline audit comment:** added

### `bridge/tests/test_foreground.py`
- **Type:** test / benchmark (.py); **size:** 16,434 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: User32, FakeX, Program; callables: test_off_macos_nothing_is_brought_back, test_the_front_app_is_read_from_launch_services, test_openskydives_own_bar_in_front_is_not_an_app_to_type_into_or_bring_back, test_no_front_app_is_none, test_an_app_whose_pid_cannot_be_read_is_none_as_before, test_the_real_front_app_reads_the_same_as_the_three_call_way, test_an_app_is_brought_back_by_opening_its_bundle, test_an_app_that_has_quit_is_not_brought_back, test_the_name_of_an_app_is_read_from_launch_services, test_an_app_that_has_quit_has_no_name …
- **Imports:** pytest, openskydive_bridge, openskydive_bridge.foreground, openskydive_bridge.foreground, openskydive_bridge.foreground, openskydive_bridge.foreground, ctypes, openskydive_bridge.foreground, openskydive_bridge.foreground, openskydive_bridge.foreground, openskydive_bridge.foreground, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_frame_source.py`
- **Type:** test / benchmark (.py); **size:** 3,192 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Module, ScreenStream; callables: test_on_linux_the_screen_stream_where_offered_else_why_not, test_on_linux_the_window_is_taken_by_itself, test_on_windows_the_screen_stream_where_its_helper_is_else_why_not, test_on_macos_the_screen_stream_where_its_helper_is_else_why_not, offered, list_windows, __init__, start
- **Imports:** openskydive_bridge, openskydive_bridge.area_stream, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_gate.py`
- **Type:** test / benchmark (.py); **size:** 21,997 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_risky_titles_need_confirmation, test_ordinary_titles_do_not, test_a_read_only_call_never_needs_confirmation_whatever_its_title, test_calls_that_send_input_are_recognised, test_calls_that_only_look_are_not_input, test_act_mode_allows_ordinary_input, test_act_mode_asks_before_a_risky_action, test_act_mode_does_not_ask_when_confirmations_are_off, test_dry_run_and_guide_refuse_input, test_dry_run_and_guide_still_let_the_agent_look …
- **Imports:** pytest, openskydive_bridge, openskydive_bridge.code_check, openskydive_bridge.gate, openskydive_bridge.scope
- **Inline audit comment:** added

### `bridge/tests/test_gateway.py`
- **Type:** test / benchmark (.py); **size:** 7,626 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Server, Answer; callables: without_proxies, servers, settings_env, client_of, test_a_gateway_is_sent_what_the_provider_would_be, test_a_gateway_on_this_computer_is_reached_past_a_proxy, sent, test_without_a_gateway_here_the_clients_keep_their_proxies, ask, test_a_models_request_goes_no_further_than_the_gateway …
- **Imports:** asyncio, contextlib, json, os, threading, http.server, pathlib, pytest, openskydive_bridge, openskydive_bridge.model_config, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_gemini_close.py`
- **Type:** test / benchmark (.py); **size:** 6,291 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Working, Bridge; callables: start, bridge_at_work, test_stop_is_told_soon_and_once_after_voice_closes_on_a_silent_line, test_a_new_task_begins_soon_after_voice_closes_on_a_silent_line, test_resume_is_followed_soon_after_voice_closes_on_a_silent_line, test_nothing_of_the_connection_is_left_after_it_closes_on_a_silent_line, test_a_line_that_answers_is_closed_with_a_goodbye, test_a_sentence_still_being_recognised_is_let_go_as_voice_goes_off_not_when_the_line_closes, __init__, run …
- **Imports:** asyncio, json, collections.abc, contextlib, pytest, websockets.protocol, openskydive_bridge.fake_agent, openskydive_bridge.live_gemini, openskydive_bridge.server, .fake_gemini_live, .test_gemini_stalled_line, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_gemini_signatures.py`
- **Type:** test / benchmark (.py); **size:** 11,177 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SentMessage, SentRequest, FakeGemini, RetiredGemini; callables: _call, _signature, _google, _model, _reply, _after_tool_calls, test_google_gets_each_tool_calls_signature_back, test_only_the_newest_signatures_go_back_once_more_calls_were_made_than_are_kept, test_a_call_google_sent_unsigned_goes_back_unsigned, test_a_model_google_retired_fails_with_googles_explanation …
- **Imports:** json, os, dataclasses, functools, typing, pytest, httpx2, openai, openjiuwen.core.common.exception.errors, openjiuwen.core.foundation.llm, openskydive_bridge, openskydive_bridge.failure
- **Inline audit comment:** added

### `bridge/tests/test_gemini_stalled_line.py`
- **Type:** test / benchmark (.py); **size:** 5,963 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Line; callables: line_to, talking_over_a_task, short_wait, until, test_a_change_said_as_the_line_stalls_holds_the_task_and_reaches_it_later, test_a_line_that_stalls_once_the_server_has_the_sentence_holds_the_task_too, test_speech_reported_a_moment_after_a_late_sentence_arrived_is_waited_for, test_a_line_that_never_comes_back_ends_in_a_pause_that_is_said, test_a_noise_on_a_line_that_works_still_lets_the_task_go_on, __init__ …
- **Imports:** asyncio, collections.abc, contextlib, pytest, openskydive_bridge, openskydive_bridge.live_gemini, openskydive_bridge.live_voice, .fake_gemini_live, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_gpt_live_preview.py`
- **Type:** test / benchmark (.py); **size:** 11,411 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Peer; callables: until, setup, test_interrupt_stops_playback_but_all_audio_keeps_flowing_and_tools_are_inert, test_quick_answer_starts_once_only_if_the_user_finishes, test_continuous_old_audio_is_discarded_even_after_local_release, test_gap_in_the_media_clock_preserves_the_next_reply_without_silence_packets, test_fast_reply_survives_the_full_local_release, test_overlapping_audio_is_never_replayed_from_the_middle, test_short_fragment_expires_on_stall_and_is_discarded_on_another_cut, test_slow_handshake_does_not_delay_local_stop_or_replay_queued_speech …
- **Imports:** asyncio, base64, json, pytest, openskydive_bridge, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect
- **Inline audit comment:** added

### `bridge/tests/test_gui_actor.py`
- **Type:** test / benchmark (.py); **size:** 3,230 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_input_keeps_the_longer_side_within_bounds_in_whole_tokens, test_the_best_region_wins_and_its_weighted_centre_is_returned, test_a_fraction_maps_to_the_frame_and_stays_inside_it, test_scores_that_are_not_numbers_or_do_not_fit_are_a_model_error_not_a_point, logits_with, test_the_score_is_the_probability_in_the_region_whatever_the_picture_or_target_size, test_an_even_spread_scores_nothing_however_few_the_tokens
- **Imports:** pytest, PIL, openskydive_bridge.gui_actor, openskydive_bridge.gui_actor, openskydive_bridge.locate_model, openskydive_bridge.gui_actor, openskydive_bridge.gui_actor
- **Inline audit comment:** added

### `bridge/tests/test_gui_actor_mlx.py`
- **Type:** test / benchmark (.py); **size:** 5,716 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reference, weights_and_input, test_the_reference_head_scores_every_image_token, test_the_reference_is_gui_actors_head_built_from_torch_nn, test_the_mlx_head_computes_what_gui_actors_head_does, mlp, w
- **Imports:** importlib.util, math, pytest, torch, torch, mlx.core, openskydive_bridge.gui_actor_mlx
- **Inline audit comment:** added

### `bridge/tests/test_gui_actor_torch.py`
- **Type:** test / benchmark (.py); **size:** 8,375 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_precision_argument_follows_the_transformers_version, test_the_rope_index_gets_its_arguments_by_name_and_the_token_types_when_given, test_image_features_come_as_a_tuple_in_4x_and_inside_an_output_in_5x, head_weights, test_the_pointer_head_computes_what_gui_actors_own_head_does, tiny_model, encoded_input, tiny_actor, test_one_pass_scores_every_image_token_on_the_installed_transformers, test_the_head_sees_the_image_features_and_the_pointer_tokens_state …
- **Imports:** importlib.util, math, pytest, openskydive_bridge.gui_actor_torch, openskydive_bridge.gui_actor_torch, torch, types, openskydive_bridge.gui_actor_torch, torch, torch, openskydive_bridge.gui_actor_torch, transformers
- **Inline audit comment:** added

### `bridge/tests/test_hands_busy.py`
- **Type:** test / benchmark (.py); **size:** 27,022 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TimedDesk, Idle, Board, Keyboard, Graphics; callables: test_the_lines_are_the_cores, test_it_waits_one_second_by_default, test_each_agreement_has_its_own_id, hands_of, overlay_for, agreed_then, nothing, test_busy_then_ok_lets_the_clicks_run_and_free_follows_once, test_no_answer_within_the_time_clicks_nothing_and_ends_the_agreement, test_ok_false_clicks_nothing …
- **Imports:** asyncio, pytest, openskydive_bridge.authorizer, openskydive_bridge.desk_input, openskydive_bridge.hands, openskydive_bridge.protocol, openskydive_bridge.session, openskydive_bridge.watch_area, openskydive_bridge.watch_click, .desk_fakes, .test_always_ask, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_hands_off.py`
- **Type:** test / benchmark (.py); **size:** 7,695 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk; callables: watching, test_no_input_lately_means_you_are_not_using_the_desktop, test_moving_the_mouse_just_before_a_step_means_you_are, test_input_older_than_the_window_does_not_count, test_typing_the_task_and_pressing_enter_does_not_count, test_input_just_after_the_start_is_still_part_of_sending_it, test_pressing_resume_does_not_pause_again, test_the_agents_own_clicks_do_not_count, test_input_after_the_agents_click_is_yours, test_without_a_way_to_tell_it_never_pauses …
- **Imports:** openskydive_bridge.hands_off
- **Inline audit comment:** added

### `bridge/tests/test_id_ledger.py`
- **Type:** test / benchmark (.py); **size:** 33,352 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RenumberingDriver, CalculatorModel, LookingDriver, MayLook; callables: tool_output, agent_with, said, numbers, click, test_a_read_by_number_and_a_click_by_name_are_the_same_app_until_the_session_ends, test_a_read_given_after_the_model_call_does_not_count_for_that_reply, test_a_failed_or_partial_read_does_not_count, reply, test_a4_on_the_jiuwen_path_no_key_is_pressed_by_a_number_of_the_session_before_a_pause …
- **Imports:** asyncio, re, sys, types, types, pytest, openskydive_bridge, openskydive_bridge.id_ledger, openskydive_bridge.real_agent, .test_live_brain, openskydive_bridge.jiuwen_agent, .jiuwen_stand_ins
- **Inline audit comment:** added

### `bridge/tests/test_instant.py`
- **Type:** test / benchmark (.py); **size:** 84,636 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDesktop, FailIfCalledPlanner, RecordingPlanner, DirectExecutor, CutBeforeStartAuth, TimedDesktop, StatefulWorkerDesktop, FakeBody …; callables: _wait_for, _auto_ack_keys, _verified_session_platform, test_enabled_switch, test_browser_allowlist, test_first_pr_tab_and_zoom_matches, test_deferred_and_guarded_requests_return_none, test_build_step_uses_directed_driver_window_binding_and_checks_platform_and_target, test_private_mode_scope_and_target_matches, _run_on_real_driver_pipeline …
- **Imports:** __future__, asyncio, contextlib, inspect, io, time, weakref, contextlib, types, typing, unittest.mock, pytest
- **Inline audit comment:** added

### `bridge/tests/test_instant_bench.py`
- **Type:** test / benchmark (.py); **size:** 16,230 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _SimulatedBrowserDesktop, _FailSetupZoomDesktop, _BoundDesktop; callables: _load_bench, _pin_darwin, _fake_launcher_ready, test_p1_unrelated_chrome_window_between_samples_aborts_with_zero_writes, test_p1_unrelated_chrome_window_during_recheck_aborts_with_zero_writes, test_p1_reusing_out_dir_preserves_existing_files_across_multiple_runs, test_p2_evaluate_effect_validates_tab_direction_zoom_direction_and_reset_baseline, test_p2_zoom_reset_flags_setup_failure_when_setup_zoom_does_not_apply, test_p2_summary_and_cli_exit_code_catch_aborts_and_failed_safety_checks, __init__ …
- **Imports:** __future__, importlib.util, sys, time, contextlib, pathlib, types, typing, pytest, openskydive_bridge, openskydive_bridge.instant
- **Inline audit comment:** added

### `bridge/tests/test_jiuwen_agent.py`
- **Type:** test / benchmark (.py); **size:** 57,947 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Held, CalculatorDriver, Toolkit, SlowConnection, Paused, Broken, Connection, Ran …; callables: _args, test_the_jiuwen_agent_is_the_default_and_classic_runs_the_previous_one, test_a_misspelt_agent_fails_each_task_with_why_and_the_bridge_stays_up, test_the_demo_ignores_the_choice, needs_computer_use, test_qwen_desktop_task_needs_only_dashscope, test_default_desktop_model_still_requires_its_key, _agent, _allow, _may_look …
- **Imports:** asyncio, time, pytest, openskydive_bridge, openskydive_bridge.gate, openskydive_bridge.jiuwen_agent, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.protocol, openskydive_bridge.real_agent, openskydive_bridge.restart, openskydive_bridge.scope, openskydive_bridge.session
- **Inline audit comment:** added

### `bridge/tests/test_jiuwen_local_tools.py`
- **Type:** test / benchmark (.py); **size:** 964 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_found_target_is_a_success_with_the_text_for_the_model, test_nothing_found_is_a_failure_that_says_why
- **Imports:** pytest, openskydive_bridge.jiuwen_local_tools, openskydive_bridge.locate, tests.test_locate
- **Inline audit comment:** added

### `bridge/tests/test_jiuwen_locate.py`
- **Type:** test / benchmark (.py); **size:** 19,630 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model, PictureConnection, SceneConnection, AtNext; callables: _first_request, _allow, _system, test_without_a_local_model_the_tools_and_prompt_are_the_fast_paths, test_with_a_local_model_locate_is_offered_with_its_prompt, test_where_input_can_be_read_watch_and_click_is_offered_too, test_on_linux_with_text_recognition_of_its_own_watch_and_click_and_its_area_mode_are_offered, test_on_linux_the_loops_looks_and_locates_check_read_the_text_with_it, test_where_the_pointer_and_input_by_kind_cannot_be_read_region_is_not_offered, test_where_the_app_in_front_cannot_be_read_region_is_not_offered …
- **Imports:** base64, json, io, pytest, PIL, openskydive_bridge, openskydive_bridge.jiuwen_agent, openskydive_bridge.locate, openskydive_bridge.locate_model, openskydive_bridge.plan_steps, .desk_fakes, .jiuwen_stand_ins
- **Inline audit comment:** added

### `bridge/tests/test_jiuwen_plan_cancel.py`
- **Type:** test / benchmark (.py); **size:** 8,697 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SlowClicks, PauseAfterTheFirstClick; callables: _authorize, _plan_reply, _run_until_clicking, test_a_stop_during_a_step_resets_the_driver, test_a_pause_during_a_plan_step_cuts_it_and_resets_the_driver, test_local_speech_interrupts_a_desktop_call_without_a_model_reply, test_a_pause_between_plan_steps_through_the_real_session_holds_the_plan_and_an_id_step_does_not_run_after_it, __init__, call, allow …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, openskydive_bridge.plan_runner, .jiuwen_stand_ins, .test_jiuwen_agent, openskydive_bridge, openskydive_bridge.speech_detect, .test_gpt_live_preview, .test_live_voice, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_jiuwen_rails.py`
- **Type:** test / benchmark (.py); **size:** 12,906 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Context, Agent; callables: _history, _ctx, test_computer_uses_own_rail_would_rewrite_this_history_mid_turn, test_inside_a_turn_the_history_is_never_rewritten, test_a_turn_compacts_once_before_its_first_model_call, test_a_turn_with_nothing_to_compact_leaves_the_history_alone, test_screenshots_the_history_no_longer_holds_are_forgotten_between_turns, _refused, _pictures, test_a_model_that_finds_the_conversation_too_long_is_asked_again_with_fewer_pictures_each_time …
- **Imports:** types, pytest, computer_use_agent.rails, openjiuwen.core.foundation.llm, openskydive_bridge.jiuwen_rails, openskydive_bridge.plan_runner, base64, io, PIL, openskydive_bridge.jiuwen_rails, openskydive_bridge.voice_screen, computer_use_agent.history
- **Inline audit comment:** added

### `bridge/tests/test_kept_names.py`
- **Type:** test / benchmark (.py); **size:** 21,276 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Marked, Failed; callables: reached, test_a_step_that_uses_a_name_kept_from_an_earlier_one_is_input, test_such_a_step_is_asked_about_before_every_click, test_a_risky_title_on_a_kept_name_is_asked_about, used_with_your_hand_on_the_mouse, test_your_hands_pause_a_step_that_uses_a_kept_name, test_in_background_mode_only_a_step_that_takes_the_mouse_waits_for_your_hands, test_a_kept_name_marks_the_input_as_the_agent_s_and_the_failure_as_a_possible_change, test_a_read_after_a_step_with_input_is_still_a_read, test_after_a_stored_click_a_read_of_any_other_name_counts_too …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.code_check, openskydive_bridge.code_loop, openskydive_bridge.driver, openskydive_bridge.fake_agent, openskydive_bridge.gate, openskydive_bridge.kept_names, openskydive_bridge.point_check, .driven_tasks, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_keys_and_the_bar.py`
- **Type:** test / benchmark (.py); **size:** 3,379 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk; callables: typing_step, short_wait, test_keys_do_not_go_into_the_bar_while_the_person_types_there, test_keys_wait_for_the_bar_to_give_the_keyboard_back, test_keys_run_where_nothing_can_tell_what_is_in_front, __init__, bar_in_front, emit
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.gate, openskydive_bridge.run, openskydive_bridge.scope
- **Inline audit comment:** added

### `bridge/tests/test_language_cases.py`
- **Type:** test / benchmark (.py); **size:** 13,267 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _param, test_a_step_asks_when_it_should, test_each_language_has_ten_risky_and_ten_harmless_steps, test_the_counts_tell_a_missed_risk_from_a_needless_question, test_the_command_prints_the_counts_of_every_language, test_a_title_with_an_added_word_asks, test_a_title_that_only_looks_like_an_added_word_does_not_ask, test_a_price_in_an_added_currency_asks_on_what_is_pressed, test_a_number_beside_something_that_is_no_currency_does_not_ask, test_a_password_word_on_an_element_does_not_ask …
- **Imports:** json, random, time, unicodedata, pytest, openskydive_bridge, openskydive_bridge.gate, openskydive_bridge.plan_runner, .test_plan_quick_clicks, .test_plan_runner, .test_plan_target_check, .test_replay_bench
- **Inline audit comment:** added

### `bridge/tests/test_languages.py`
- **Type:** test / benchmark (.py); **size:** 5,135 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: line, test_a_line_carries_a_language_only_as_a_short_tag, test_a_tag_this_bridge_does_not_know_is_automatic, test_each_ear_is_told_the_language_where_its_api_takes_a_hint, test_qwen_is_not_told_the_language, test_on_automatic_each_ear_is_set_up_as_before, test_chinese_is_described_in_simplified_characters_and_nothing_is_ordered, test_the_request_is_found_after_the_preamble_whatever_language_it_names, test_a_picked_language_is_named_as_the_user_s_and_replaces_the_same_language_rule, test_the_language_named_is_read_back_from_either_named_rule …
- **Imports:** json, pytest, openskydive_bridge, openskydive_bridge.languages, openskydive_bridge.live_brain, openskydive_bridge.preamble, openskydive_bridge.preamble, openskydive_bridge.live_brain, openskydive_bridge.live_brain
- **Inline audit comment:** added

### `bridge/tests/test_listing_driver_print.py`
- **Type:** test / benchmark (.py); **size:** 5,274 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Driver, Looks; callables: _choice, test_the_driver_s_own_print_is_longer_than_the_cap, _refresher, test_the_listing_is_the_bridge_s_own_lines_whatever_the_driver_prints, test_a_listing_with_none_of_the_bridge_s_lines_gives_the_model_nothing, test_a_long_listing_of_the_bridge_s_own_lines_is_cut_at_a_line_and_says_so, test_the_first_look_reads_the_app_the_request_names_whatever_the_driver_prints, test_a_line_longer_than_the_cap_is_never_given_in_part, __init__, call …
- **Imports:** types, pytest, openskydive_bridge.first_look, openskydive_bridge.open_first, openskydive_bridge.restart, .test_first_look
- **Inline audit comment:** added

### `bridge/tests/test_live.py`
- **Type:** test / benchmark (.py); **size:** 4,542 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run_bridge, bridge_env, test_a_live_dry_run_plans_on_the_real_screen_and_runs_only_looks, test_a_refused_key_is_reported_in_plain_words, watched, heard
- **Imports:** asyncio, json, os, queue, subprocess, sys, threading, time, pathlib, pytest, openskydive_bridge.gate, openskydive_bridge.protocol
- **Inline audit comment:** added

### `bridge/tests/test_live_asr_chat.py`
- **Type:** test / benchmark (.py); **size:** 35,836 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ScriptedAsr, ClosingTransport, SlowAsr; callables: _chat_response, _mock_transport, test_normalize_api_base_accepts_https_and_loopback, test_normalize_api_base_rejects_unsafe_urls, test_available_and_explicit_configuration_never_fall_back_to_agent_vars, test_explicit_backend_selection_in_factory_and_bridge_main, test_cost_accounting_uses_peak_deepseek_prices_loopback_zero_and_fallback, test_live_chat_api_key_is_scrubbed_by_redactor, test_frame_cleared_after_send_and_never_leaks_to_next_turn, test_frame_rechecks_may_show_at_send_time_for_private_mode_and_task_end …
- **Imports:** __future__, asyncio, json, threading, types, httpx, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.live_asr_chat, openskydive_bridge.live_port, openskydive_bridge.live_qwen
- **Inline audit comment:** added

### `bridge/tests/test_live_brain.py`
- **Type:** test / benchmark (.py); **size:** 101,528 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWire, ConnectionClosedOK, Socket, Small; callables: png, earlier, act, brain, ask, result, sent, test_the_model_gets_the_brains_own_prompt_and_actions_not_the_agents, test_actions_become_computer_use_code_on_one_app_ending_with_a_read, test_points_and_reads_name_the_window_the_apps_look_showed …
- **Imports:** asyncio, base64, json, re, struct, pathlib, pytest, openskydive_bridge.code_loop, openskydive_bridge, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.id_ledger
- **Inline audit comment:** added

### `bridge/tests/test_live_brain_controls.py`
- **Type:** test / benchmark (.py); **size:** 21,208 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: started, test_the_brain_looks_at_the_one_app_with_a_window_with_no_model_call, stopped, told, test_the_window_that_a_stopped_task_read_is_not_sent_with_the_next_request, test_every_task_has_its_opening_not_only_the_first, test_the_model_is_asked_at_once_when_no_app_may_be_looked_at, test_an_operator_key_is_the_control_its_title_names, test_words_like_add_mean_nothing_special_outside_a_calculator, test_a_control_the_app_drew_anew_is_looked_for_with_no_model_call …
- **Imports:** asyncio, re, pytest, openskydive_bridge.live_brain, .test_live_brain, openskydive_bridge.live_brain, openskydive_bridge.live_brain, openskydive_bridge.one_session, openskydive_bridge.live_brain, openskydive_bridge.live_brain, asyncio, openskydive_bridge.live_brain
- **Inline audit comment:** added

### `bridge/tests/test_live_gemini.py`
- **Type:** test / benchmark (.py); **size:** 21,616 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Sink, Closing; callables: words_settle_at_once, backend, call, say, test_tool_results_are_silent_and_scheduling_sits_beside_the_response, test_a_call_that_beats_the_transcript_waits_for_the_words, test_words_first_then_the_call_goes_at_once, test_a_call_with_no_words_goes_after_a_short_wait_and_is_judged_unheard, test_words_after_the_reply_ended_still_decide_the_waiting_call, test_a_sentence_spoken_over_still_passes_its_call_on_for_live_voice_to_judge …
- **Imports:** asyncio, base64, json, pytest, openskydive_bridge, openskydive_bridge.live_gemini, openskydive_bridge.live_port, openskydive_bridge.model_config, websockets, websockets.frames, openskydive_bridge.live_port, websockets
- **Inline audit comment:** added

### `bridge/tests/test_live_openai_realtime.py`
- **Type:** test / benchmark (.py); **size:** 17,134 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Sink, Refusing; callables: backend, say, call, words, done, test_the_provider_is_selectable_and_the_preview_stays, test_tool_results_are_silent, test_a_sentence_is_committed_and_answered_with_audio_at_24k, test_a_call_that_beats_the_transcript_waits_for_the_words, test_words_first_then_the_call_goes_at_once …
- **Imports:** asyncio, base64, json, array, pytest, openskydive_bridge, openskydive_bridge, openskydive_bridge.live_openai_realtime, openskydive_bridge.live_port, websockets, openskydive_bridge.live_port
- **Inline audit comment:** added

### `bridge/tests/test_live_openrouter.py`
- **Type:** test / benchmark (.py); **size:** 15,961 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Page, Socket, Handler; callables: backend, spent, until, test_the_provider_is_selectable, test_the_session_goes_to_openai_through_openrouter, test_a_call_waits_for_the_words_of_its_own_sentence, test_each_sentence_is_written_down_alone, test_words_that_cannot_be_had_leave_the_call_unheard_and_voice_on, test_a_reply_with_no_reported_cost_is_counted_beside_its_words, test_a_setting_openrouter_leaves_out_does_not_end_voice …
- **Imports:** asyncio, base64, io, json, threading, wave, http.server, urllib.error, urllib.parse, pytest, openskydive_bridge, openskydive_bridge.languages
- **Inline audit comment:** added

### `bridge/tests/test_live_provider.py`
- **Type:** test / benchmark (.py); **size:** 7,213 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: configured, new_session, enable, test_cloud_voice_needs_the_local_words, test_continuous_audio_needs_both_explicit_choices, test_preview_uses_its_own_backend_and_only_the_selected_pictures, test_preview_setup_errors_do_not_start_another_service, test_preview_still_requires_local_speech_detection, test_preview_stays_off_in_demo_and_private_mode, test_preview_cannot_start_during_a_task_or_take_step_text …
- **Imports:** json, types, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.live_voice, openskydive_bridge.protocol, openskydive_bridge.scope, openskydive_bridge.session, .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_live_qwen.py`
- **Type:** test / benchmark (.py); **size:** 44,324 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Sink, Offline, Peer, SlowPeer, InterruptedPeer, Transport, Transport, Ws; callables: test_workspace_and_selection, test_price, backend, test_manual_buffers_and_silent_result, test_spoken_over_reply_cannot_control_next_turn, test_done_before_transcript_does_not_attach_old_speech_to_new_turn, test_continuation_after_done_and_no_cached_frame, test_unavailable_selection_cannot_start_gemini_or_change_while_on, test_no_deferred_picture_survives_close, test_qwen_only_never_takes_an_implicit_gemini_request …
- **Imports:** asyncio, base64, json, pytest, openskydive_bridge.live_port, openskydive_bridge, openskydive_bridge.live_qwen, openskydive_bridge.realtime_backend, .test_live_voice, .test_live_voice, openskydive_bridge.live_port, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_live_voice.py`
- **Type:** test / benchmark (.py); **size:** 136,983 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBackend, Steerable, App, Desk, SlowLine, FakeSocket, Slow, _Answers …; callables: call, ear, test_a_call_in_reply_to_frames_alone_is_dropped_and_logged, test_the_screen_goes_only_while_a_task_runs_unpaused_and_never_in_private_mode, test_a_call_in_reply_to_a_tool_result_is_dropped, test_a_spoken_task_goes_to_the_app_as_a_typed_one_with_what_was_heard, test_a_spoken_steer_carries_what_the_user_said_to_the_running_task, test_the_model_gets_no_tool_that_answers_allows_or_chooses, test_an_answer_call_is_dropped_even_in_reply_to_speech, test_voice_resumes_a_pause_your_hands_made_with_your_words …
- **Imports:** asyncio, collections, json, sys, pathlib, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.fake_agent, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.messages
- **Inline audit comment:** added

### `bridge/tests/test_live_voice_answer.py`
- **Type:** test / benchmark (.py); **size:** 13,039 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeQwen, Overlay; callables: until, asking, ear, results, test_a_spoken_yes_or_no_answers_the_question_on_screen_as_its_button_would, test_with_the_switch_off_the_model_gets_no_answer_tool_and_an_answer_call_is_dropped, test_with_the_switch_on_the_model_is_told_and_gets_the_answer_tool, test_the_question_words_go_to_the_model_only_with_the_tasks_picture_switch, test_speaking_at_an_open_question_takes_no_hold_only_with_the_switch_on, test_no_question_open_answers_nothing …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_live_voice_clarify.py`
- **Type:** test / benchmark (.py); **size:** 9,028 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Responds, Bound, Bound; callables: test_a_vague_steer_is_not_given_to_the_task_and_the_model_is_asked_to_say_which, test_a_vague_task_starts_nothing_and_a_backend_without_respond_gets_the_question_as_its_result, test_a_steer_that_says_which_still_goes_to_the_task, test_a_vague_sentence_the_model_answers_without_a_call_keeps_the_task_paused_all_the_same, test_the_backend_learns_whether_voice_paused_the_task, test_saying_which_after_the_question_changes_the_task_and_it_stays_paused_until_continue, test_the_answer_to_the_question_goes_on_with_the_sentence_it_answers, test_an_answer_after_another_sentence_or_another_task_goes_alone, test_a_still_vague_answer_is_asked_again_and_a_clear_one_after_it_joins_only_the_last, test_joined_keeps_both_sentences_in_the_users_words …
- **Imports:** pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, openskydive_bridge.live_voice
- **Inline audit comment:** added

### `bridge/tests/test_live_voice_numbers.py`
- **Type:** test / benchmark (.py); **size:** 12,319 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Transcribes; callables: test_an_amount_an_account_or_a_long_number_needs_checking, test_short_counts_and_sentences_without_numbers_do_not, test_the_question_says_the_numbers_in_the_users_language, once, asked, test_a_number_heard_once_is_read_back_and_the_task_waits, test_a_clear_yes_gives_the_task_the_words_and_it_goes_on, test_anything_but_a_clear_yes_keeps_it_paused, test_no_answer_keeps_it_paused_and_a_noise_does_not_use_the_question_up, test_corrected_words_go_with_the_request_and_it_goes_on …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.voice_numbers, .test_live_voice, .test_live_voice_clarify, .test_local_words, .voice_stand_ins
- **Inline audit comment:** added

### `bridge/tests/test_live_voice_review.py`
- **Type:** test / benchmark (.py); **size:** 16,965 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: AnswersAtOnce, BreaksAtSpeechEnd, Clock, Dies, DiesAtStart, FailsAtFinish, Recording, SlowOpen …; callables: test_a_reply_that_comes_before_speech_end_returns_is_the_reply_to_that_sentence, test_a_connection_that_breaks_at_the_end_of_a_sentence_lets_the_speaking_hold_go, test_a_late_reply_from_the_last_task_does_not_steer_the_next_one, slow_to_connect, test_a_short_command_on_a_slow_connection_is_still_told_here_and_never_sent, test_a_broken_recognizer_sends_nothing_and_keeps_the_task_paused, test_spend_the_ledger_could_not_write_still_counts, test_a_line_another_bridge_adds_while_this_one_prunes_is_kept, test_voice_turned_off_while_the_connection_is_told_its_context_keeps_no_connection, _replay …
- **Imports:** asyncio, json, threading, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, .test_local_words, openskydive_bridge.fake_agent, importlib.util, sys
- **Inline audit comment:** added

### `bridge/tests/test_live_voice_sound.py`
- **Type:** test / benchmark (.py); **size:** 14,158 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Says; callables: said, until, finished, test_the_result_is_said_when_a_task_ends_and_its_reply_can_ask_for_nothing, test_muted_the_result_is_neither_asked_for_nor_played, test_muting_cuts_what_is_being_said_and_the_sound_can_come_back, test_a_voice_is_heard_until_it_is_muted, test_only_muting_a_voice_that_is_on_cuts_it, test_one_thing_is_said_at_a_time_and_nothing_once_the_connection_is_gone, test_a_result_that_would_pass_the_cap_is_not_said …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, .test_live_voice_clarify
- **Inline audit comment:** added

### `bridge/tests/test_local_codes.py`
- **Type:** test / benchmark (.py); **size:** 6,611 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: broken_copy, reasons, said, test_each_reason_reads_as_it_is_printed, test_each_reason_says_which_sentence_it_is, test_the_status_keeps_the_code_and_names_no_user_in_the_text_or_the_values, test_a_name_that_shows_only_in_the_whole_sentence_takes_the_code_away, test_a_reason_with_a_folder_keeps_its_code
- **Imports:** json, pathlib, types, pytest, openskydive_bridge, openskydive_bridge.local_status, openskydive_bridge.locate_model, openskydive_bridge.messages
- **Inline audit comment:** added

### `bridge/tests/test_local_status.py`
- **Type:** test / benchmark (.py); **size:** 23,300 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_no_backend_says_why_without_the_user, test_everything_there_offers_both_tools, test_the_classic_agent_comes_first_even_when_both_tools_could_be_offered, test_a_misspelt_agent_is_named_as_the_bridge_names_it, test_without_the_screen_stream_windows_reads_every_cycle_and_linux_has_no_area_mode, test_linux_without_text_recognition_offers_locate_only, test_the_cpu_and_an_unreadable_idle_time_are_the_reasons_local_tools_gives, test_a_users_folder_becomes_home_whatever_its_spaces_and_slashes, test_a_users_folder_with_a_comma_an_apostrophe_or_brackets_in_its_name_is_left_out_whole, test_a_users_folder_after_a_scheme_with_no_host_a_colon_or_a_flag_is_still_left_out …
- **Imports:** pytest, openskydive_bridge, openskydive_bridge.local_status, openskydive_bridge.locate_model, openskydive_bridge.watch_area, openskydive_bridge.watch_area, openskydive_bridge.watch_area, openskydive_bridge.watch_area, openskydive_bridge.watch_area, time, openskydive_bridge.watch_area, openskydive_bridge.watch_area
- **Inline audit comment:** added

### `bridge/tests/test_local_words.py`
- **Type:** test / benchmark (.py); **size:** 11,570 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSpotter; callables: test_hold_is_the_one_word_table, spoken, to_model, test_a_short_stop_is_done_here_and_no_model_hears_it, test_a_short_go_on_after_a_voice_pause_is_the_ears, test_a_backchannel_or_a_go_on_under_the_speaking_hold_is_the_ears, test_a_backchannel_with_a_holding_sound_still_holds, test_a_cancel_is_the_ears_and_a_pause, test_a_local_cancel_the_transcript_does_not_confirm_leaves_the_task_held, test_a_local_cancel_with_no_transcript_stays_held …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.voice_decide, .test_live_voice, openskydive_bridge.arbiter
- **Inline audit comment:** added

### `bridge/tests/test_locate.py`
- **Type:** test / benchmark (.py); **size:** 28,572 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Frames, Model, Failing, TokenGrid, Timed, Second; callables: png, frame, test_the_target_is_found_in_a_fresh_picture_and_given_in_its_pixels, test_the_model_runs_off_the_event_loop, test_no_picture_means_no_model_call_and_the_reason_is_told, test_a_window_not_on_screen_or_with_stale_coordinates_is_not_pointed_at, test_a_point_outside_the_picture_is_not_given, test_an_unreadable_picture_is_not_given_to_the_model, test_missing_or_empty_arguments_run_nothing, test_a_stop_while_the_model_runs_ends_the_call …
- **Imports:** asyncio, io, pytest, PIL, openskydive_bridge.locate, openskydive_bridge.locate_model, openskydive_bridge.window_frames, openskydive_bridge.locate_model, openskydive_bridge.locate_model, openskydive_bridge.locate_model, openskydive_bridge.locate_model, openskydive_bridge.locate
- **Inline audit comment:** added

### `bridge/tests/test_locate_model.py`
- **Type:** test / benchmark (.py); **size:** 17,760 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model, Model, OutOfMemoryError; callables: snapshot, every, pick, test_the_hub_cache_is_found_as_huggingface_hub_finds_it, test_apple_silicon_with_mlx_gets_the_mlx_backend_unloaded, test_linux_windows_and_macs_without_mlx_get_pytorch_where_it_is_installed, test_a_backend_can_be_named, test_turned_off_means_unavailable_whatever_the_machine, test_with_no_backend_installed_it_says_why_for_each_and_how_to_add_one, test_without_pytorch_and_without_a_gpu_it_says_so_before_pytorch_is_downloaded …
- **Imports:** hashlib, os, sys, threading, time, pathlib, types, pytest, openskydive_bridge, openskydive_bridge.locate_model, openskydive_bridge.local_status, openskydive_bridge.locate_weights
- **Inline audit comment:** added

### `bridge/tests/test_locate_torch.py`
- **Type:** test / benchmark (.py); **size:** 4,508 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: torch, plenty, test_the_first_device_there_cuda_then_mps_then_cpu, test_a_device_can_be_named_and_is_not_swapped_for_another, test_precision_and_threads_can_be_set, test_too_little_free_memory_is_not_now_with_the_numbers, test_where_free_memory_cannot_be_read_it_goes_ahead, test_what_it_needs_follows_the_precision, test_a_card_sharing_the_systems_memory_counts_what_the_system_can_give, test_with_no_gpu_the_cpu_is_used_only_when_named
- **Imports:** types, pytest, openskydive_bridge.locate_model, openskydive_bridge.locate_torch, openskydive_bridge.locate_torch
- **Inline audit comment:** added

### `bridge/tests/test_mapping.py`
- **Type:** test / benchmark (.py); **size:** 4,151 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: mapper, call, test_a_tool_call_becomes_a_numbered_step_with_its_title, test_steps_count_up, test_a_call_without_a_title_gets_a_plain_one, test_a_title_reaches_the_overlay_whole_so_the_panel_can_show_it, test_only_a_runaway_title_is_cut, test_a_finished_tool_call_means_the_model_is_thinking_again, test_desktop_pause_becomes_a_pause_only_the_agent_can_end, test_a_transport_error_is_a_failure_that_says_state_may_have_changed …
- **Imports:** openskydive_bridge.mapping, openskydive_bridge.protocol
- **Inline audit comment:** added

### `bridge/tests/test_mcp_server.py`
- **Type:** test / benchmark (.py); **size:** 11,440 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: serving, returned, absent, names, test_both_ways_are_offered_unless_told_otherwise, test_either_way_can_be_turned_off, test_an_unknown_tool_set_is_refused, driving, test_act_returns_the_outcome_then_what_the_desktop_showed, test_observe_reads_the_screen_or_one_app …
- **Imports:** asyncio, json, os, sys, pytest, mcp, mcp.client.stdio, mcp.shared.memory, mcp.types, mcp.server.fastmcp.exceptions, openskydive_bridge.app_link, openskydive_bridge.mcp_server
- **Inline audit comment:** added

### `bridge/tests/test_menu_closes_on_ask.py`
- **Type:** test / benchmark (.py); **size:** 4,753 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: press, test_the_items_of_a_menu_that_belongs_to_a_window_are_known, test_a_menu_item_the_gate_asks_about_is_not_asked_about_and_not_run, test_a_menu_item_nobody_asks_about_runs_and_a_window_button_is_asked_about, test_a_menu_listed_in_a_one_window_reads_header_does_not_take_the_windows_body, test_an_app_level_supplement_is_a_part_of_its_own_after_the_header, test_only_a_menu_item_of_a_hosted_menu_counts_and_each_read_has_its_header
- **Imports:** openskydive_bridge.authorizer, openskydive_bridge.element_labels, .test_always_ask
- **Inline audit comment:** added

### `bridge/tests/test_messages.py`
- **Type:** test / benchmark (.py); **size:** 6,513 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: line, test_a_message_is_its_english_sentence_with_its_values, test_a_value_is_put_in_as_it_is, test_an_unknown_code_or_a_missing_value_is_an_error_where_it_is_written, test_a_copy_is_the_same_message, test_the_line_has_the_sentence_and_says_which_one_it_is, test_words_that_are_not_the_bridges_come_without_a_code, test_a_sentence_with_a_key_in_it_goes_without_its_code_and_values, test_every_pause_of_a_run_says_which_it_is, test_the_agents_own_wait_says_so_too …
- **Imports:** copy, json, re, pathlib, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.mapping, openskydive_bridge.messages, openskydive_bridge.redact, openskydive_bridge.session
- **Inline audit comment:** added

### `bridge/tests/test_model_config.py`
- **Type:** test / benchmark (.py); **size:** 12,741 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_hosted_providers_have_a_fixed_address_and_name_their_key_variable, test_anthropic_goes_through_the_anthropic_client_which_caches_the_prompt, test_openrouter_stays_on_the_openai_compatible_endpoint_and_names_it_for_prompt_caching, test_openrouter_models_it_does_not_cache_get_no_profile_so_no_warning_each_call, test_a_config_without_a_profile_sends_no_endpoint_profile_field, test_an_openrouter_model_it_caches_sends_the_profile, test_only_openrouter_names_an_endpoint_profile, test_custom_stays_openai_compatible_even_for_claude_models, test_local_providers_need_no_key, test_a_missing_key_is_an_error_that_names_the_variable …
- **Imports:** dataclasses, pytest, openskydive_bridge.model_config, openskydive_bridge.real_agent, openskydive_bridge.real_agent, openskydive_bridge.real_agent, openskydive_bridge.real_agent, openskydive_bridge.real_agent, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_no_saved_methods.py`
- **Type:** test / benchmark (.py); **size:** 1,599 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_both_agents_launch_the_driver_without_saved_methods_whatever_the_environment_says, test_the_bridges_own_driver_connection_has_none_either, test_the_guide_for_other_agents_does_not_offer_them
- **Imports:** pytest, openskydive_bridge, openskydive_bridge, computer_use_agent, openskydive_bridge.mcp_server
- **Inline audit comment:** added

### `bridge/tests/test_number_forms.py`
- **Type:** test / benchmark (.py); **size:** 4,677 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_no_other_value_has_the_same_form, test_a_chinese_number_in_digits, test_the_same_amount_and_words_get_the_same_form
- **Imports:** pytest, openskydive_bridge.voice_numbers
- **Inline audit comment:** added

### `bridge/tests/test_one_session.py`
- **Type:** test / benchmark (.py); **size:** 66,136 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model, Ear; callables: until, settle, limit_passes_once_begun, the_stand_in_answers_at_once, session_on, hands_on, ask, test_a_typed_task_with_the_voice_off_gives_each_reply_its_calls_words_and_price, test_the_brain_alone_is_set_up_with_only_its_own_tools_and_room_for_a_window, test_a_call_sent_twice_or_with_no_id_is_one_call_with_an_id …
- **Imports:** asyncio, gc, json, logging, types, pytest, openskydive_bridge, openskydive_bridge.live_port, openskydive_bridge.one_session, .fake_gemini_live, .test_live_voice, openskydive_bridge.languages
- **Inline audit comment:** added

### `bridge/tests/test_one_session_bridge.py`
- **Type:** test / benchmark (.py); **size:** 5,051 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Hands; callables: _set, _args, _voice, test_the_voice_and_the_brain_get_the_same_session, test_every_other_choice_leaves_the_voice_on_a_connection_of_its_own, desk, test_one_session_hears_the_sentence_and_does_the_task, answer, __init__, __call__ …
- **Imports:** openskydive_bridge, openskydive_bridge.live_gemini, openskydive_bridge.one_session, .fake_gemini_live, .jiuwen_stand_ins, .test_jiuwen_agent, .test_one_session, .voice_stand_ins, openskydive_bridge.jiuwen_agent
- **Inline audit comment:** added

### `bridge/tests/test_open_first.py`
- **Type:** test / benchmark (.py); **size:** 55,143 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Toolkit, ToolsBackend, NamedDriver, FailingLookup, ToolkitWithoutLookup, HangingToolkit, Agent, Agent …; callables: act, test_the_switch_is_on_unless_set_to_0, test_only_start_task_gets_the_two_fields_and_today_s_tools_are_unchanged, test_the_ear_s_one_tool_gets_the_two_fields_for_a_request_only_and_unrequired, test_only_a_request_s_app_to_open_is_remembered, test_a_hint_is_taken_once_for_the_same_words_and_only_while_fresh, test_the_listing_is_split_into_what_the_model_sees_and_the_closed_apps_kept_here, test_the_app_the_ear_names_is_opened_only_when_closed_named_in_the_words_and_one, agent_with, authorizing …
- **Imports:** asyncio, json, re, types, pytest, openskydive_bridge, openskydive_bridge.first_look, openskydive_bridge.open_first, openskydive_bridge.preamble, openskydive_bridge.restart, .test_id_ledger, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_openai_request.py`
- **Type:** test / benchmark (.py); **size:** 5,003 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: env_for, test_openai_models_that_call_tools_in_chat_only_without_reasoning_are_asked_for_none, test_other_openai_models_get_the_limit_alone, test_a_request_without_a_limit_gets_none, test_other_providers_are_sent_the_request_as_it_is, test_the_agent_sends_openai_a_request_with_tools_it_accepts, test_openjiuwen_still_refuses_an_openai_reply_cut_off_at_the_limit, test_the_setup_check_asks_openai_the_same_way, handle
- **Imports:** json, types, pytest, openskydive_bridge.doctor, openskydive_bridge.model_config, httpx2, openai, openjiuwen.core.foundation.llm, openskydive_bridge.real_agent, openjiuwen.core.foundation.llm, openjiuwen.core.single_agent.agents.react_agent, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_opened_apps.py`
- **Type:** test / benchmark (.py); **size:** 2,203 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_private_mode_keeps_it_off_whatever_the_environment_says, test_an_agent_that_was_not_told_keeps_it_off, test_the_bridges_own_driver_connection_keeps_it_off_too
- **Imports:** pytest, openskydive_bridge, openskydive_bridge, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_openjiuwen_logs.py`
- **Type:** test / benchmark (.py); **size:** 1,643 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _allow, test_a_real_run_logs_only_to_the_scrubbed_stderr_and_writes_no_files
- **Imports:** io, logging, sys, pytest, openjiuwen.core.common.logging, openjiuwen.core.common.logging.log_config, openskydive_bridge.real_agent, openskydive_bridge.redact
- **Inline audit comment:** added

### `bridge/tests/test_openjiuwen_shapes.py`
- **Type:** test / benchmark (.py); **size:** 2,473 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_tool_call_gives_its_title_and_code, test_arguments_may_arrive_as_json_text, test_a_call_without_a_title_reads_as_an_untitled_call, test_checked_arguments_go_back_in_the_form_they_came, test_checked_text_keeps_its_letters_as_written, test_arguments_that_cannot_be_read_are_no_call, test_the_answer_is_the_output_of_the_result, test_an_error_result_is_a_failure_with_its_message, test_an_error_result_with_no_message_still_says_something, test_an_empty_result_gets_a_plain_answer …
- **Imports:** pytest, json, openskydive_bridge.openjiuwen_shapes
- **Inline audit comment:** added

### `bridge/tests/test_own_devices.py`
- **Type:** test / benchmark (.py); **size:** 19,079 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Server, Pressing, Late; callables: server, test_a_key_on_your_keyboard_counts_once_and_the_drivers_keys_do_not, test_a_button_and_the_wheel_count_and_a_knock_of_the_mouse_does_not, test_a_program_that_keeps_the_screen_on_is_not_you, test_the_screen_kept_on_between_two_answers_is_not_you, test_a_slow_answer_does_not_hide_a_key, test_what_came_before_it_looks_or_with_a_new_device_does_not_count, test_a_server_that_cannot_tell_them_apart_is_refused_and_its_connection_closed, test_only_x11_has_this_and_it_listens_to_nothing, simulate …
- **Imports:** asyncio, ctypes, types, pytest, openskydive_bridge, openskydive_bridge.hands_off, openskydive_bridge.session, .test_pointer_motion, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_pixel_check.py`
- **Type:** test / benchmark (.py); **size:** 7,131 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: After; callables: page, checkbox, frame_of, nap, check, test_a_ticked_22pt_checkbox_in_a_large_window_is_a_change, test_a_small_icon_that_turns_colour_is_a_change, test_a_light_selection_colour_behind_a_row_is_a_change, test_nothing_changed_is_unchanged, test_a_change_elsewhere_in_the_window_does_not_count …
- **Imports:** io, PIL, openskydive_bridge.pixel_check, openskydive_bridge.pixels, openskydive_bridge.window_frames, openskydive_bridge.pixel_check
- **Inline audit comment:** added

### `bridge/tests/test_pixels.py`
- **Type:** test / benchmark (.py); **size:** 2,902 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: png, window, test_a_picture_decodes_to_rgb, test_bytes_that_are_not_a_picture_are_unreadable, test_identical_pictures_did_not_change, test_a_change_inside_the_box_is_found_with_where, test_a_change_outside_the_box_does_not_count, test_a_blinking_caret_is_not_a_change_however_many_pixels_it_has, test_a_few_scattered_pixels_are_not_enough, test_small_shifts_in_colour_are_not_a_change_but_a_light_selection_colour_is …
- **Imports:** io, pytest, PIL, openskydive_bridge.pixels
- **Inline audit comment:** added

### `bridge/tests/test_plan_app_selector.py`
- **Type:** test / benchmark (.py); **size:** 6,639 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TwoCalculators; callables: test_an_app_id_runs_the_plan_on_that_one_app, test_a_name_two_running_apps_answer_to_runs_nothing_and_lists_them_for_the_model, test_where_the_windows_may_not_be_listed_the_note_says_how_to_choose, test_an_app_id_whose_own_window_is_not_on_screen_is_not_taken_as_on_screen, test_a_listing_with_anything_but_window_rows_is_not_taken_as_certain, test_the_prompt_says_an_app_id_holds_only_in_its_task, test_the_plan_takes_an_app_id_and_writes_it_as_the_driver_takes_it, test_private_mode_does_not_let_an_app_id_through, test_only_a_short_run_of_ascii_digits_is_an_app_id_and_nothing_raises, test_a_long_window_title_is_cut_inside_its_quotes …
- **Imports:** types, pytest, openskydive_bridge.app_selector, openskydive_bridge.plan_runner, openskydive_bridge.plan_steps, openskydive_bridge.scope, .test_plan_runner, openskydive_bridge.plan_steps, openskydive_bridge.app_selector
- **Inline audit comment:** added

### `bridge/tests/test_plan_esc_release.py`
- **Type:** test / benchmark (.py); **size:** 8,967 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Ran, Connection; callables: toolkit, run_plan_in_a_session, test_esc_held_for_a_key_step_stopped_by_ready_is_given_back_before_the_model_s_next_turn, test_esc_held_for_a_key_step_that_runs_is_given_back_only_after_its_call_ended, test_a_click_step_never_touches_esc_whether_or_not_it_is_sent, desktop, test_ready_raising_after_the_yes_gives_the_step_back, test_a_pause_or_new_instruction_after_the_yes_gives_the_step_back, test_a_step_that_is_sent_or_refused_is_not_given_back_here, test_the_agent_gives_a_step_back_through_the_authorizer_s_before_dispatch …
- **Imports:** asyncio, types, pytest, openskydive_bridge.jiuwen_agent, openskydive_bridge.plan_runner, .driver_delivery, .driver_fixtures, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_plan_outcome_reads.py`
- **Type:** test / benchmark (.py); **size:** 2,912 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Connection; callables: authorizer, desktop_for, test_an_element_look_keeps_the_calculator_checks, call
- **Imports:** types, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.gate, openskydive_bridge.jiuwen_agent, openskydive_bridge.run, openskydive_bridge.scope, openskydive_bridge.task_outcome, .driver_delivery
- **Inline audit comment:** added

### `bridge/tests/test_plan_quick_clicks.py`
- **Type:** test / benchmark (.py); **size:** 25,391 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: QuickCalculator, LinuxCalculator, Late, EarlyPicture, PicturedDriver, Asking, Broken, Shop …; callables: waits, test_a_click_before_another_click_by_number_is_quick, test_on_linux_only_an_unchecked_click_before_another_click_by_number_asks_for_an_early_answer, test_a_pause_or_a_new_instruction_during_a_quick_click_is_seen_before_the_next_one, test_a_checked_click_leaves_the_picture_out_and_waits_before_its_check, test_a_dialog_that_opens_soon_after_a_checked_click_stops_the_plan, test_the_last_step_waits_as_long_with_no_picture, test_a_click_that_failed_is_not_waited_for_twice, test_a_click_before_a_step_that_does_not_look_at_its_element_keeps_the_whole_wait, test_a_click_on_the_same_element_next_keeps_the_whole_wait …
- **Imports:** base64, io, types, pytest, PIL, openskydive_bridge, openskydive_bridge, openskydive_bridge.authorizer, openskydive_bridge.gate, openskydive_bridge.jiuwen_agent, openskydive_bridge.plan_runner, openskydive_bridge.scope
- **Inline audit comment:** added

### `bridge/tests/test_plan_region.py`
- **Type:** test / benchmark (.py); **size:** 8,106 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Canvas, Pictures; callables: tap, runner, kinds, test_a_change_around_the_point_passes_and_the_tree_is_read_after_it, test_no_change_says_it_may_not_have_taken_effect_and_the_later_steps_do_not_run, test_without_a_picture_before_the_step_it_does_not_run, test_without_a_picture_after_the_step_it_cannot_tell_and_says_not_to_repeat_it, test_the_picture_before_is_taken_after_the_yes_and_not_at_all_on_a_no, test_a_dialog_after_the_change_ends_the_plan_as_for_any_check, test_a_step_held_while_asked_about_takes_its_picture_again …
- **Imports:** asyncio, io, PIL, openskydive_bridge.plan_runner, openskydive_bridge.window_frames, .test_plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_plan_runner.py`
- **Type:** test / benchmark (.py); **size:** 94,234 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Calculator, Watch, Form, Restarted, Gnome, Search, Boxes, FocusBoxes …; callables: press, plan, instant, runner, test_the_steps_run_in_order_and_each_check_holds, test_a_failed_check_skips_every_later_step, test_a_refused_step_is_not_run_and_ends_the_plan, test_a_driver_failure_ends_the_plan, test_a_risky_step_goes_to_the_bridge_as_risky_and_runs_once_allowed, test_a_risky_step_the_user_refuses_ends_the_plan …
- **Imports:** asyncio, json, pytest, re, time, openskydive_bridge.plan_runner, .driver_delivery, .driver_fixtures, openskydive_bridge.plan_runner, openskydive_bridge.plan_runner, openskydive_bridge.plan_runner, openskydive_bridge.plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_plan_steps.py`
- **Type:** test / benchmark (.py); **size:** 42,760 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: step, plan, test_the_tree_numbers_are_read_off_every_line_shape, test_an_element_needs_its_label_and_they_must_name_the_same_control, test_labels_ignore_the_trees_states_attributes_and_translated_roles, test_an_invalid_step_cuts_the_plan_there, test_done_is_dropped_when_the_plan_was_cut, test_done_written_in_the_last_step_is_the_plan_s, test_the_plan_s_own_done_and_summary_count_before_the_last_step_s, test_done_in_an_earlier_step_is_still_an_unknown_field …
- **Imports:** ast, pytest, openskydive_bridge.gate, openskydive_bridge.plan_runner, openskydive_bridge.plan_steps, openskydive_bridge.scope, .driver_fixtures, openskydive_bridge.plan_steps, openskydive_bridge.plan_steps, openskydive_bridge.plan_steps, openskydive_bridge.plan_steps, openskydive_bridge.plan_steps
- **Inline audit comment:** added

### `bridge/tests/test_plan_target_check.py`
- **Type:** test / benchmark (.py); **size:** 47,396 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Changing, LastCellEmpty, Looking, Clock, CutShort, TwoRenamed, Cells, Connection; callables: element_read, run, steps, clicks_on_eight, test_an_element_renamed_to_something_risky_after_the_last_read_is_not_clicked_unasked, test_an_element_before_an_empty_cell_of_its_row_is_acted_on, test_an_element_before_an_empty_cell_that_was_renamed_is_not_acted_on, test_an_element_gone_since_the_last_read_is_not_acted_on, test_a_number_that_now_names_another_element_is_not_acted_on, test_when_the_user_says_no_nothing_is_clicked …
- **Imports:** asyncio, json, re, pytest, openskydive_bridge.messages, openskydive_bridge.plan_runner, .driver_delivery, .test_plan_runner, pytest, types, openskydive_bridge.jiuwen_agent, .test_plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_plan_text_not_shown.py`
- **Type:** test / benchmark (.py); **size:** 2,645 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Typing; callables: typed, test_text_that_no_text_of_the_window_shows_ends_the_plan, test_a_check_of_the_step_itself_outweighs_the_receipt, test_text_the_window_took_goes_on, __init__, act
- **Imports:** pytest, openskydive_bridge.plan_runner, .test_plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_plan_window.py`
- **Type:** test / benchmark (.py); **size:** 16,290 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Opens, MovesByItself, Asked, Slash, Resets, Appears, Connection, Blocks …; callables: types, acts, with_window, test_the_step_goes_to_the_window_it_names, test_a_step_with_no_window_is_sent_as_before_and_none_is_filled_in, test_nothing_is_typed_when_the_app_has_another_current_window, test_nothing_is_typed_when_the_tree_does_not_tell_the_current_window, test_a_window_number_from_before_a_reset_is_not_used, test_nothing_is_typed_when_a_dialog_opened_while_the_user_was_asked, test_a_step_after_one_that_opened_a_dialog_does_not_type_into_either_window …
- **Imports:** re, types, pytest, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.gate, openskydive_bridge.jiuwen_agent, openskydive_bridge.plan_steps, openskydive_bridge.run, openskydive_bridge.scope, .test_plan_runner
- **Inline audit comment:** added

### `bridge/tests/test_point_check.py`
- **Type:** test / benchmark (.py); **size:** 11,116 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: App; callables: png_header, run_driver_code, element, reply, checked, test_the_driver_code_reads_once_with_text_recognition_and_prints_the_lines, test_ocr_uses_the_source_png_when_mcp_displays_a_resized_marked_copy, test_private_mode_lets_the_check_through_as_it_does_the_picture_read, test_the_text_under_the_point_is_found_through_the_rulers_as_the_driver_maps_points, test_the_mapping_is_the_drivers_own …
- **Imports:** asyncio, contextlib, io, struct, types, pytest, openskydive_bridge.gate, openskydive_bridge.point_check, openskydive_bridge.scope, openskydive_bridge.window_frames
- **Inline audit comment:** added

### `bridge/tests/test_pointer.py`
- **Type:** test / benchmark (.py); **size:** 14,281 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Call, _FakeX11, _FakeGraphics, _Bounds; callables: png, screenshot, test_a_point_is_read_from_the_code, test_a_point_held_in_variables_cannot_be_read, test_a_point_too_large_to_be_a_number_cannot_be_read, test_the_size_of_a_png_is_read_from_its_header, test_the_screenshot_is_found_inside_a_result, test_a_point_in_the_screenshot_is_scaled_to_the_screen_without_its_rulers, test_only_a_desktop_screenshot_sets_the_scale, test_no_place_without_a_screenshot_or_a_screen …
- **Imports:** base64, ctypes, os, struct, sys, zlib, pytest, openskydive_bridge.pointer
- **Inline audit comment:** added

### `bridge/tests/test_pointer_motion.py`
- **Type:** test / benchmark (.py); **size:** 20,636 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, ExactDesk, FakeX, _SimulatedLoop, User32, Desk; callables: shaking, clicking, first_seen, test_shaking_the_mouse_is_seen_within_a_second, test_a_knock_or_one_short_move_is_not, test_a_trembling_pointer_is_not, test_the_agents_clicks_at_other_places_are_not, test_looks_that_come_late_on_a_busy_computer_do_not_turn_clicks_into_a_hand, test_an_unreadable_pointer_starts_the_count_again, test_the_move_that_goes_on_from_the_start_or_resume_button_does_not_count …
- **Imports:** asyncio, ctypes, math, types, pytest, openskydive_bridge, openskydive_bridge.hands_off, openskydive_bridge.session, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_preamble.py`
- **Type:** test / benchmark (.py); **size:** 7,678 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_acting_asks_for_titles_that_name_risky_actions, test_guide_tells_the_model_to_show_each_step_as_a_call_that_will_not_run, test_dry_tells_the_model_its_input_calls_are_recorded_as_the_plan, test_the_two_preambles_differ, test_a_preamble_is_one_paragraph, test_an_unknown_mode_is_an_error, test_the_preamble_goes_before_the_request, test_a_request_to_act_gets_the_title_rule_first, test_every_mode_answers_in_the_language_of_the_request, test_guide_asks_for_each_spot_as_numbers_so_the_overlay_can_circle_it …
- **Imports:** pytest, openskydive_bridge.id_ledger, openskydive_bridge.preamble, sys, openskydive_bridge.plan_steps, openskydive_bridge.code_check
- **Inline audit comment:** added

### `bridge/tests/test_prompt_cache.py`
- **Type:** test / benchmark (.py); **size:** 5,414 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _messages, _catching, _openai_body, _marks, test_openrouter_marks_the_tools_and_the_conversation_for_anthropics_prompt_cache, test_openrouter_sends_no_marks_and_logs_no_warning_for_a_model_that_does_not_take_them, test_another_openai_compatible_provider_sends_its_body_as_before, test_the_direct_anthropic_path_keeps_its_own_client_and_marks, handle, walk
- **Imports:** json, pytest, openskydive_bridge.jiuwen_agent, openskydive_bridge.model_config, openskydive_bridge.real_agent, openai, logging, anthropic
- **Inline audit comment:** added

### `bridge/tests/test_protocol.py`
- **Type:** test / benchmark (.py); **size:** 3,282 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_parses_every_command_fixture, test_encodes_every_event_fixture_unchanged, test_encoded_event_keeps_text_in_other_languages_as_written, test_encoded_event_is_a_single_line, test_rejects_lines_that_are_not_known_commands, test_start_requires_text_and_a_known_mode, test_start_carries_its_fields, test_background_is_a_boolean_on_the_commands_that_carry_a_mode, test_continuous_voice_consent_must_be_boolean, test_voice_off_says_why_in_one_of_the_known_words
- **Imports:** json, pathlib, pytest, openskydive_bridge, openskydive_bridge.redact
- **Inline audit comment:** added

### `bridge/tests/test_question_codes.py`
- **Type:** test / benchmark (.py); **size:** 8,252 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: codes, test_a_sentence_goes_on_another_in_lower_case_and_leaves_its_full_stop_to_a_question_mark, test_a_question_in_the_bridges_words_has_a_code, test_a_question_that_is_the_models_title_has_none, test_asking_for_the_mouse_has_a_code_with_the_step_as_its_value, test_a_known_verb_on_the_button_has_a_code, test_another_verb_of_the_model_stays_as_it_is, asking, test_an_action_nobody_asked_for_is_named_in_the_language_of_the_request_with_one_code, test_a_place_in_a_window_is_a_sentence_with_codes …
- **Imports:** pytest, openskydive_bridge.confirmation, openskydive_bridge.messages, openskydive_bridge.runs_commands, openskydive_bridge.task_outcome, openskydive_bridge.watch_area
- **Inline audit comment:** added

### `bridge/tests/test_quoted_text.py`
- **Type:** test / benchmark (.py); **size:** 763 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_each_closed_quote_is_found_once, test_the_search_can_start_after_a_quote
- **Imports:** re, pytest, openskydive_bridge.quoted_text
- **Inline audit comment:** added

### `bridge/tests/test_qwen_spoken_over.py`
- **Type:** test / benchmark (.py); **size:** 8,548 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Speaker; callables: two_sentences, talking, alerts, test_a_request_spoken_over_is_named_and_the_next_one_starts, test_a_change_spoken_over_is_named_and_the_task_waits_after_the_next_one, test_a_change_spoken_over_in_a_pause_is_named_once, test_small_talk_spoken_over_is_not_named, test_a_request_that_was_taken_before_the_user_went_on_is_not_named, test_a_sound_that_nobody_wrote_down_is_not_told, test_words_that_only_this_computer_heard_are_named …
- **Imports:** base64, json, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_qwen, .test_live_voice, .test_voice_number_yes
- **Inline audit comment:** added

### `bridge/tests/test_real_agent_cache.py`
- **Type:** test / benchmark (.py); **size:** 4,817 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _StandInMessages; callables: _events, messages_server, _allow, _marked, _one_turn, test_claude_requests_mark_tools_system_and_conversation_for_caching, test_older_claude_models_get_no_thinking_setting, log_message, do_POST
- **Imports:** json, threading, collections.abc, dataclasses, http.server, pytest, openskydive_bridge, openskydive_bridge.model_config, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_real_agent_language.py`
- **Type:** test / benchmark (.py); **size:** 855 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _allow, test_the_model_is_instructed_without_chinese
- **Imports:** re, pytest, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_real_agent_unavailable.py`
- **Type:** test / benchmark (.py); **size:** 1,305 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: refuse, test_a_missing_key_is_reported_before_anything_is_built, test_a_missing_library_is_reported_in_plain_words, test_closing_an_agent_that_was_never_built_is_harmless
- **Imports:** importlib.util, pytest, openskydive_bridge.model_config, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_reasoning_effort.py`
- **Type:** test / benchmark (.py); **size:** 4,363 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_nothing_is_asked_unless_an_effort_is_set, test_openrouter_models_are_asked_through_openrouter_s_own_field_whatever_the_address, test_other_providers_are_asked_nothing_their_own_settings_apply, test_the_effort_is_in_the_request_the_model_gets, test_hosts_are_named_only_to_openrouter_and_only_when_set, test_the_default_model_is_asked_for_its_fast_settings_with_nothing_set, test_the_same_model_from_another_provider_is_asked_nothing, handle
- **Imports:** dataclasses, openskydive_bridge.model_config, json, pytest, httpx2, openai, openjiuwen.core.foundation.llm, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_redact.py`
- **Type:** test / benchmark (.py); **size:** 11,578 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FrameworkError; callables: test_each_providers_key_is_scrubbed_even_without_a_bearer_prefix, chained, sent, scrubbed_stderr, test_a_failure_whose_inner_message_echoes_the_key_is_sent_without_it, test_a_tool_error_that_echoes_the_key_is_sent_without_it, test_logged_messages_and_tracebacks_leave_out_the_key, test_an_uncaught_error_is_written_without_the_key, test_text_printed_past_the_logger_is_written_without_the_key, test_the_key_of_every_provider_is_scrubbed …
- **Imports:** io, json, logging, sys, time, pytest, openskydive_bridge.failure, openskydive_bridge.mapping, openskydive_bridge.protocol, openskydive_bridge.redact, openskydive_bridge.authorizer, openskydive_bridge.authorizer
- **Inline audit comment:** added

### `bridge/tests/test_remote_control.py`
- **Type:** test / benchmark (.py); **size:** 34,634 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: control, absent, test_a_task_that_is_not_waited_for_returns_its_id_at_once, test_a_waited_task_returns_its_outcome_summary_and_steps, test_a_waited_task_that_fails_returns_what_went_wrong, test_a_waited_task_the_user_stops_returns_stopped, test_without_the_app_the_error_says_what_to_do, test_a_task_the_app_rejects_as_busy_is_reported_as_busy, test_a_second_task_is_rejected_by_the_app_while_the_first_runs, test_a_rejection_for_another_reason_says_the_reason …
- **Imports:** asyncio, pytest, openskydive_bridge.local_status, openskydive_bridge.app_link, openskydive_bridge.redact, openskydive_bridge.remote_control, .fake_app
- **Inline audit comment:** added

### `bridge/tests/test_remote_state.py`
- **Type:** test / benchmark (.py); **size:** 7,442 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: event, after, test_nothing_has_been_seen_at_first, test_thinking_for_a_new_task_starts_it, test_steps_are_collected_by_title_in_order, test_guidance_counts_as_a_step_shown, test_done_finishes_the_task_with_its_summary, test_failed_finishes_the_task_with_what_went_wrong, test_a_failure_without_detail_is_just_its_reason, test_stopped_finishes_the_task …
- **Imports:** openskydive_bridge.remote_state
- **Inline audit comment:** added

### `bridge/tests/test_replay_bench.py`
- **Type:** test / benchmark (.py); **size:** 4,923 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _load, _spans, test_model_and_tool_calls_become_spans_ending_where_their_line_was_written, test_a_cycle_starts_where_the_cycle_before_it_was_logged, test_the_text_row_draws_spans_and_moments_and_leaves_empty_lanes_out, _wav, test_the_loudness_stand_in_finds_where_speech_starts_and_ends, test_the_bench_pauses_the_loop_at_the_voice_and_writes_its_record
- **Imports:** importlib.util, json, math, struct, sys, wave, pathlib
- **Inline audit comment:** added

### `bridge/tests/test_replay_live_voice.py`
- **Type:** test / benchmark (.py); **size:** 1,394 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _clip, test_the_scripted_replay_passes_with_clips_that_say_other_words
- **Imports:** importlib.util, json, wave, pathlib, openskydive_bridge, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_request_language.py`
- **Type:** test / benchmark (.py); **size:** 5,636 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_request_s_script_is_read_from_its_own_text, test_a_script_it_does_not_know_says_nothing, test_a_mix_of_scripts_names_no_language, test_the_katakana_middle_dot_and_long_mark_are_not_kana, test_a_word_or_two_a_file_name_or_an_address_names_nothing, test_a_latin_request_is_told_it_is_not_chinese_japanese_or_korean, test_a_chinese_request_is_told_to_answer_in_chinese, test_the_language_is_the_request_s_not_its_notes, test_a_request_in_a_script_it_does_not_know_keeps_the_same_language_rule, test_the_live_brain_still_takes_the_preamble_off_whatever_it_says
- **Imports:** pytest, openskydive_bridge.preamble, openskydive_bridge.request_language, openskydive_bridge.live_brain
- **Inline audit comment:** added

### `bridge/tests/test_restart.py`
- **Type:** test / benchmark (.py); **size:** 37,523 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Driver, Looks, Answers, Named, App, Agent, Agent, Changed; callables: output, refresher, test_the_apps_are_listed_before_the_first_call_of_each_task_only, test_a_call_that_meets_a_restarted_app_lists_the_apps_and_is_never_run_again, test_private_mode_lists_nothing_and_the_model_is_told, test_no_run_s_authorizer_lists_nothing, test_a_listing_that_hangs_gives_up_after_its_own_timeout, test_a_listing_that_times_out_is_not_cancelled_as_the_driver_resets_after_a_cancelled_call, test_other_tools_pass_through, test_the_default_agent_s_toolkit_gets_the_same_refresh …
- **Imports:** re, types, pytest, openskydive_bridge.restart, openskydive_bridge.runs_commands, openskydive_bridge.restart, asyncio, openskydive_bridge.restart, openskydive_bridge.real_agent, openskydive_bridge.restart, openskydive_bridge.code_loop, openskydive_bridge.gate
- **Inline audit comment:** added

### `bridge/tests/test_risky_elsewhere.py`
- **Type:** test / benchmark (.py); **size:** 24,919 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: asks, test_a_risky_title_in_another_language_asks, test_a_risky_title_in_russian_asks, test_a_risky_title_in_dutch_asks, test_an_ordinary_dutch_title_does_not, test_a_dutch_button_s_label_asks_with_a_title_that_names_nothing, test_an_ordinary_title_does_not, test_an_ordinary_russian_title_does_not, test_a_risky_title_in_hindi_asks, test_an_ordinary_hindi_title_does_not …
- **Imports:** gc, time, pytest, openskydive_bridge.authorizer, openskydive_bridge.element_labels, openskydive_bridge.gate, .test_plan_runner, .test_session, openskydive_bridge, itertools, random, random
- **Inline audit comment:** added

### `bridge/tests/test_run_log.py`
- **Type:** test / benchmark (.py); **size:** 4,087 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clock; callables: lines, test_the_folder_is_beside_the_apps_file_unless_named_or_off, test_each_mark_is_one_line_timed_from_the_start, test_only_the_latest_runs_are_kept, test_other_jsonl_files_in_the_folder_are_never_removed, test_a_folder_that_cannot_be_written_logs_nothing_and_fails_nothing, test_a_plan_records_typed_text_by_its_length_only, test_runs_are_kept_for_seven_days_not_by_count, __init__, __call__
- **Imports:** json, os, pathlib, openskydive_bridge.plan_runner, openskydive_bridge.run_log, .test_plan_runner, openskydive_bridge.run_log
- **Inline audit comment:** added

### `bridge/tests/test_run_profile.py`
- **Type:** test / benchmark (.py); **size:** 7,986 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _events, _run, test_a_profile_counts_from_the_end_of_the_sentence_and_accounts_for_every_second, test_hands_count_before_the_brain_and_work_before_the_end_of_the_sentence_is_not_waited_on, test_a_long_sentence_does_not_crowd_the_seconds_and_an_empty_run_is_still_drawn, test_a_second_task_is_placed_where_it_began, test_a_profile_is_drawn_with_its_lanes_colours_and_moments, test_the_time_axis_names_at_most_fourteen_whole_seconds, test_a_very_short_call_can_still_be_seen_and_a_typed_task_is_marked_as_sent, test_the_page_has_every_profile_of_the_folder_in_order …
- **Imports:** json, sys, pathlib, pytest, run_profile
- **Inline audit comment:** added

### `bridge/tests/test_running_apps.py`
- **Type:** test / benchmark (.py); **size:** 551 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app, test_only_running_apps_are_offered_once_each_in_the_catalogue_order, test_an_entry_without_a_usable_name_is_left_out
- **Imports:** openskydive_bridge.running_apps
- **Inline audit comment:** added

### `bridge/tests/test_runs_commands_linux.py`
- **Type:** test / benchmark (.py); **size:** 11,482 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Computer; callables: linux, test_a_terminal_counts_before_it_is_open_by_every_name_it_has, test_an_open_terminal_whose_windows_belong_to_a_server, test_an_editor_counts_while_its_terminal_pane_has_a_shell, test_an_app_run_by_an_interpreter_is_its_script, test_an_app_found_by_its_own_folder_or_by_its_scope, test_a_terminal_started_from_another_counts_too, test_a_session_over_ssh_or_under_a_multiplexer_makes_no_app_count, test_a_session_whose_app_cannot_be_seen_counts_as_an_open_one, test_ordinary_apps_are_known_by_every_name …
- **Imports:** os, pathlib, pytest, openskydive_bridge.runs_commands, openskydive_bridge.runs_commands_linux
- **Inline audit comment:** added

### `bridge/tests/test_runs_commands_mac.py`
- **Type:** test / benchmark (.py); **size:** 5,279 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app, mac, reader, test_a_terminal_by_what_it_declares_and_script_editor_by_its_id, test_an_open_terminal_in_front, test_an_editor_counts_while_its_terminal_pane_has_a_shell, test_the_app_that_gave_a_shell_its_device_not_one_started_from_that_shell, test_a_front_app_that_cannot_be_read_is_said_to_be_unknown, test_no_answer_from_the_system_is_an_error_not_an_empty_list, test_an_app_with_no_readable_info_keeps_its_name …
- **Imports:** plistlib, pathlib, pytest, openskydive_bridge.runs_commands, openskydive_bridge.runs_commands_mac
- **Inline audit comment:** added

### `bridge/tests/test_runs_commands_windows.py`
- **Type:** test / benchmark (.py); **size:** 18,006 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Fake, Switching, Restless; callables: header, link, read, test_nothing_open_that_runs_commands, test_a_console_or_terminal_window, test_an_open_app_known_by_name_counts_by_its_window_too, test_an_open_app_under_another_file_name_counts_by_the_names_in_its_file, test_an_app_that_comes_to_the_front_while_the_computer_is_read, test_a_front_that_keeps_changing_is_an_error, test_an_editor_counts_while_it_has_a_terminal_pane …
- **Imports:** os, struct, pytest, openskydive_bridge.runs_commands, openskydive_bridge.runs_commands_windows
- **Inline audit comment:** added

### `bridge/tests/test_same_control.py`
- **Type:** test / benchmark (.py); **size:** 5,196 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: view, kept, why, test_the_same_control_again_is_the_same, test_a_button_whose_words_changed_in_place_stops_it, test_a_control_that_moved_within_the_window_stops_it, test_a_row_that_moved_into_the_deleted_ones_place_stops_it, test_the_same_button_on_the_next_page_of_a_wizard_stops_it, test_a_game_whose_score_changes_keeps_its_button, test_a_counter_beside_its_button_keeps_counting …
- **Imports:** pytest, openskydive_bridge.pixels, openskydive_bridge.same_control, .control_scenes
- **Inline audit comment:** added

### `bridge/tests/test_scope.py`
- **Type:** test / benchmark (.py); **size:** 5,122 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_code_that_keeps_to_the_shared_app_may_run, test_code_that_could_reach_beyond_the_shared_app_is_refused, test_with_no_app_picked_nothing_that_touches_the_desktop_may_run, test_every_app_refuses_nothing, test_the_model_is_told_which_app_it_may_use_before_the_request, test_every_app_passes_the_request_on_unchanged, test_a_refusal_names_the_shared_app
- **Imports:** pytest, openskydive_bridge.scope
- **Inline audit comment:** added

### `bridge/tests/test_screen.py`
- **Type:** test / benchmark (.py); **size:** 3,764 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: asks, test_arguments_that_cannot_be_read_are_refused_without_asking, test_an_allowed_call_runs_as_the_arguments_that_were_checked, test_a_refused_call_gives_the_note_for_the_model, test_a_check_that_fails_refuses_the_call, test_an_argument_the_tool_does_not_have_is_named_with_the_ones_it_has, test_the_mark_that_only_the_bridge_sets_is_dropped_later_and_not_refused, test_a_plan_sent_to_computer_use_is_told_that_run_plan_takes_it, test_a_plan_is_not_sent_to_a_run_plan_the_model_does_not_have, test_code_with_steps_beside_it_is_still_a_computer_use_call …
- **Imports:** json, pytest, openskydive_bridge.openjiuwen_shapes, openskydive_bridge.real_agent, openskydive_bridge.scope
- **Inline audit comment:** added

### `bridge/tests/test_screen_keys.py`
- **Type:** test / benchmark (.py); **size:** 12,556 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _show, _row, test_a_keypad_is_one_line_and_the_rest_of_the_window_stays, test_a_second_look_lists_the_keys_with_their_numbers, test_after_typing_that_arrived_the_keypad_is_one_line_again, test_a_plan_that_only_clicks_gets_the_numbers, test_typing_that_did_not_arrive_gives_the_numbers, test_two_trees_in_one_reply_are_both_short, test_another_window_and_the_next_task_begin_with_one_line, test_other_buttons_are_left_alone …
- **Imports:** json, pytest, openskydive_bridge.screen_keys
- **Inline audit comment:** added

### `bridge/tests/test_screen_stream.py`
- **Type:** test / benchmark (.py); **size:** 57,573 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Lib; callables: helper, stream, test_offered_on_macos_linux_x11_and_windows_only, test_the_linux_helper_is_looked_for_in_its_own_place, test_each_system_has_its_own_helper, test_the_installed_windows_app_runs_the_helper_it_ships, test_the_windows_installer_ships_the_helper_and_checks_the_bridge_runs_it, test_the_installed_linux_app_runs_the_helper_it_ships, test_the_linux_package_ships_the_helper_needs_its_libraries_and_checks_the_bridge_runs_it, test_on_windows_times_are_query_performance_counter_nanoseconds …
- **Imports:** os, plistlib, shutil, subprocess, sys, threading, time, pathlib, pytest, openskydive_bridge, json, json
- **Inline audit comment:** added

### `bridge/tests/test_screen_stream_linux.py`
- **Type:** test / benchmark (.py); **size:** 39,554 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _until, _xdotool, xterm, test_the_helper_lists_the_screen, test_synthetic_frames_come_and_confirm_themselves, test_a_region_or_a_scale_is_refused, test_the_window_by_itself_its_place_and_changes, test_the_app_in_front_is_published_and_follows_a_switch, test_a_window_that_goes_stops_the_frames_and_says_why, _popup …
- **Imports:** os, shutil, subprocess, sys, time, pytest, openskydive_bridge, openskydive_bridge.area_stream, openskydive_bridge.area_stream, openskydive_bridge.area_stream
- **Inline audit comment:** added

### `bridge/tests/test_screen_text.py`
- **Type:** test / benchmark (.py); **size:** 7,422 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Engine; callables: _box, _picture, _result, test_its_lines_are_the_drivers_visual_text_shape_top_to_bottom_without_noise, test_more_than_the_contract_holds_is_cut_and_said_so, test_it_is_offered_on_linux_only_and_only_with_rapidocr, test_the_engine_loads_once_on_first_use, test_lines_go_into_the_capture_pixels_from_the_window_part_of_the_picture, test_the_drivers_own_lines_are_kept, test_a_recognition_that_fails_or_takes_too_long_is_an_answer_of_why_never_no_lines …
- **Imports:** asyncio, base64, importlib.util, time, io, types, pytest, PIL, openskydive_bridge, openskydive_bridge.point_check, openskydive_bridge.window_frames, PIL
- **Inline audit comment:** added

### `bridge/tests/test_screenshot_budget.py`
- **Type:** test / benchmark (.py); **size:** 6,805 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client; callables: picture, tool, url, test_normal_requests_keep_each_screen_even_when_history_exceeds_the_budget, test_only_old_desktop_pictures_are_omitted_after_413_and_history_is_unchanged, test_large_current_capture_keeps_every_tile_at_its_original_size, setup, test_only_the_rejected_model_call_is_retried_and_the_next_task_starts_fresh, test_no_stream_replay_after_the_first_chunk, test_a_large_capture_matches_the_accepted_retry_on_the_next_call …
- **Imports:** base64, copy, io, random, types, pytest, PIL, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_screenshot_requests.py`
- **Type:** test / benchmark (.py); **size:** 2,549 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Window; callables: _png, images, test_simple_screen_task_with_limited_model_gateway, __init__, call
- **Imports:** base64, io, random, pytest, PIL, .jiuwen_stand_ins, .test_jiuwen_agent, mcp.types
- **Inline audit comment:** added

### `bridge/tests/test_server.py`
- **Type:** test / benchmark (.py); **size:** 10,655 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Pipe, Stuck, Holds, Broken; callables: serving, until, test_a_command_line_is_carried_out, test_lines_that_are_not_commands_are_skipped, test_a_skipped_line_is_logged_without_its_contents, test_the_end_of_input_stops_a_running_task_and_returns, test_a_command_that_blows_up_does_not_end_the_bridge, test_the_end_of_input_arranges_the_bridges_end_even_when_the_session_does_not_let_go, test_a_command_line_does_not_arrange_the_bridges_end, test_end_within_ends_the_process_when_closing_takes_too_long …
- **Imports:** asyncio, json, os, signal, subprocess, sys, threading, time, venv, contextlib, pytest, openskydive_bridge.code_loop
- **Inline audit comment:** added

### `bridge/tests/test_session.py`
- **Type:** test / benchmark (.py); **size:** 104,325 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Overlay, Scripted, Clicked, Hands, FakeForeground, StuckForeground, Steerable, SteerableScript …; callables: slowly, command, acting, event, fails, plays, test_start_thinks_then_reports_each_step_and_finishes, test_start_returns_while_the_agent_is_still_working, test_an_agent_error_becomes_a_failure_with_its_message, test_a_failure_after_input_says_something_may_have_changed …
- **Imports:** asyncio, contextlib, json, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.preamble, openskydive_bridge.protocol, openskydive_bridge.scope, openskydive_bridge.session, openskydive_bridge.run, tests.test_pointer
- **Inline audit comment:** added

### `bridge/tests/test_setup_at_open.py`
- **Type:** test / benchmark (.py); **size:** 4,044 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Bridge; callables: test_the_agent_is_built_before_any_command_and_the_first_command_uses_it, test_a_command_during_the_early_build_waits_for_that_build, test_an_early_build_that_fails_is_not_shown_and_the_first_command_builds_again, test_the_app_closing_during_the_early_build_closes_what_it_builds, test_the_local_model_asked_to_load_with_the_agent_waits_for_the_first_command, test_warming_a_built_agent_builds_nothing, __init__, events, until, close
- **Imports:** asyncio, io, json, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.redact, .test_build_off_loop, .test_server
- **Inline audit comment:** added

### `bridge/tests/test_shell_ui.py`
- **Type:** test / benchmark (.py); **size:** 9,934 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: GrabLib, Pointer, Shell; callables: test_the_pointer_is_asked_for_on_the_root_and_let_go_at_once, test_gnome_is_told_by_xdg_current_desktop_and_a_session_that_does_not_say_is_not_told_apart, gdbus, test_on_gnome_the_overview_is_asked_and_anything_but_a_clear_no_refuses, test_off_gnome_the_overview_is_not_asked_and_a_session_that_does_not_say_is_asked, test_no_gnome_shell_on_the_bus_means_no_overview_only_on_gnome_flashback_and_refuses_elsewhere, test_gnome_flashback_is_told_only_by_its_own_name, test_the_pointer_held_by_another_refuses_and_an_unknown_answer_refuses, with_shell, test_on_linux_the_shells_ui_counts_as_over_the_area_and_unknown_as_unknown …
- **Imports:** subprocess, types, openskydive_bridge, .test_area_stream, .test_x11, .test_area_stream
- **Inline audit comment:** added

### `bridge/tests/test_show_app.py`
- **Type:** test / benchmark (.py); **size:** 29,377 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Shown, Front, User32, Kernel32, Moving; callables: app_input_leaves_your_hands, authorizer_for, result, listed, test_the_first_app_a_task_acts_on_is_brought_forward_before_the_step_runs, test_an_app_bound_by_number_is_shown_by_the_name_and_windows_the_app_list_gave, test_it_is_shown_again_only_when_the_task_moves_to_another_app, test_only_a_real_call_counts_never_a_comment_or_a_string, test_only_an_app_lists_result_names_numbers_and_its_first_line_for_a_number_counts, test_an_app_the_list_shows_with_no_window_is_not_brought_forward …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.authorizer, openskydive_bridge.confirmation, openskydive_bridge.foreground, openskydive_bridge.gate, openskydive_bridge.hands_off, openskydive_bridge.run, openskydive_bridge.scope, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_speech_detect.py`
- **Type:** test / benchmark (.py); **size:** 5,738 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model; callables: noise, tone, feed, test_command_duration_counts_gaps_only_when_speech_resumes_and_resets_each_turn, test_steady_noise_that_comes_on_holds_the_floor_detector_once_then_lets_go, test_the_first_detector_takes_steady_noise_for_speech_for_good, test_the_floor_detector_still_hears_speech_over_the_noise, test_a_loud_start_the_model_does_not_confirm_is_taken_back, test_a_start_the_model_confirms_lasts_until_the_model_hears_no_more, test_the_model_alone_starts_speech_the_floor_does_not_hear …
- **Imports:** importlib.util, math, random, pytest, openskydive_bridge.speech_detect, .test_live_voice, .test_local_words, openskydive_bridge.speech_detect, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_spoken_benchmark.py`
- **Type:** test / benchmark (.py); **size:** 14,609 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk, _bench, test_a_sentence_is_said_judged_and_profiled_run_by_run, test_a_run_that_does_not_end_by_itself_is_recorded_for_what_it_was, test_a_bridge_without_cloud_voice_stops_the_benchmark, test_a_change_that_comes_after_the_task_ended_goes_on_from_it, test_a_bridge_that_exits_during_a_run_leaves_its_events, test_a_browser_is_asked_for_before_anything_is_said, test_a_run_whose_apps_cannot_be_read_keeps_its_events, test_the_benchmark_refuses_an_unknown_sentence_and_an_app_that_is_already_open …
- **Imports:** json, os, sys, urllib.request, pathlib, pytest, speech, spoken, spoken_tasks
- **Inline audit comment:** added

### `bridge/tests/test_spoken_tasks.py`
- **Type:** test / benchmark (.py); **size:** 7,080 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _seen, test_a_run_passes_only_when_the_desktop_shows_what_the_sentence_asks_for, test_a_failed_run_says_what_calculator_showed, test_the_bridge_starts_with_the_lock_on, test_the_lock_lets_code_use_the_test_apps_and_nothing_else, test_the_lock_refuses_an_app_that_is_not_the_tests_own, test_the_last_frame_is_filled_with_silence, test_say_records_the_sentence_as_the_microphone_would_hear_it, test_a_sentence_is_sent_at_the_speed_it_is_said_with_silence_around_it, test_the_trains_page_offers_only_fridays_still_to_come …
- **Imports:** base64, datetime, json, sys, urllib.request, pathlib, pytest, locked_bridge, locked_bridge, speech, spoken_tasks, trains_page
- **Inline audit comment:** added

### `bridge/tests/test_spoken_yes.py`
- **Type:** test / benchmark (.py); **size:** 6,537 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_whole_yes_counts_in_its_language, test_a_question_a_number_or_another_word_beside_a_yes_makes_it_none, test_what_is_no_clear_yes_is_none, test_a_long_sentence_is_read_to_its_end, test_the_recognizer_here_is_not_expected_to_write_a_yes_in_another_language, test_a_yes_gives_the_running_task_the_number, test_a_yes_starts_the_request_that_waited_for_it, test_a_doubtful_yes_sends_nothing_and_keeps_the_question_open, test_what_is_no_clear_yes_sends_nothing, test_a_yes_said_as_the_task_ended_is_told_that_nothing_was_sent
- **Imports:** unicodedata, pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.voice_decide, openskydive_bridge.voice_numbers, .test_live_voice, .test_live_voice_numbers, .test_voice_number_yes, .test_voice_whole_transcript
- **Inline audit comment:** added

### `bridge/tests/test_start_menu.py`
- **Type:** test / benchmark (.py); **size:** 2,126 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_only_names_are_given_each_once, test_a_slow_read_is_given_up_and_told_to_stop, test_a_read_that_never_answers_is_not_started_again, test_a_read_that_fails_gives_nothing_and_logs_no_name, test_there_is_no_start_menu_to_read_elsewhere, test_windows_lists_its_apps, slow, hung, broken
- **Imports:** sys, threading, time, pytest, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_stdin_reader.py`
- **Type:** test / benchmark (.py); **size:** 9,433 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _child, test_lines_come_through_whole_and_the_end_of_input_is_empty, test_commands_are_read_as_utf8_whatever_the_process_code_page, test_a_line_written_in_pieces_is_read_once_it_is_complete, test_a_character_that_arrives_in_two_pieces_is_read_whole, test_the_process_can_end_by_itself_while_its_input_is_open, test_the_windows_reader_reads_only_bytes_that_wait, test_importing_numpy_while_the_reader_waits_does_not_hang, test_the_old_thread_reader_still_hangs_here_so_the_test_above_means_something, _read_line_within …
- **Imports:** json, os, subprocess, sys, time, pytest, openskydive_bridge, threading, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_stdio.py`
- **Type:** test / benchmark (.py); **size:** 524 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_only_the_bridge_itself_can_write_to_stdout
- **Imports:** subprocess, sys
- **Inline audit comment:** added

### `bridge/tests/test_steering.py`
- **Type:** test / benchmark (.py); **size:** 3,238 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_nothing_is_taken_with_no_run_going, test_an_instruction_goes_to_the_invokes_queue, test_what_an_invoke_left_queued_is_the_next_turn, test_a_run_that_ended_forgets_its_instructions, test_an_instruction_from_before_the_invoke_goes_to_its_queue_when_bound, test_the_app_is_told_once_the_model_has_every_instruction, test_an_instruction_left_for_the_next_turn_is_read_at_its_first_model_call, test_a_run_that_ended_reports_nothing_read, test_a_run_with_nothing_left_to_read_takes_no_more
- **Imports:** asyncio, openskydive_bridge.steering
- **Inline audit comment:** added

### `bridge/tests/test_step_codes.py`
- **Type:** test / benchmark (.py); **size:** 3,983 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_every_text_of_the_demo_has_a_code, test_a_title_of_the_bridge_has_a_code_also_after_it_was_json, test_a_title_of_the_model_has_none, test_a_spot_on_another_screen_is_told_with_the_models_title_as_a_value, test_a_shortcut_that_was_not_sent_says_why_in_the_language_spoken_with_one_code, test_a_warning_after_the_models_answer_keeps_its_code, test_a_title_of_the_bridge_as_long_as_a_title_may_be_is_not_cut, reset
- **Imports:** asyncio, types, pytest, openskydive_bridge.code_loop, openskydive_bridge.fake_agent, openskydive_bridge.instant, openskydive_bridge.mapping, openskydive_bridge.messages, openskydive_bridge.run, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_stop_while_command_hangs.py`
- **Type:** test / benchmark (.py); **size:** 12,353 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clicks, Bridge, Asks, EndsWhenHalted; callables: bridge_at_work, steps_too_late, test_the_task_halts_while_voice_still_closes_on_a_silent_line, test_the_task_halts_at_once_on_a_silent_line_when_nothing_waits_before, test_the_task_halts_behind_a_voice_that_closes_on_a_line_that_works, test_the_task_goes_on_without_a_stop, test_the_hold_that_does_not_come_as_a_command_works_while_voice_still_closes, test_an_earlier_resume_does_not_let_go_of_a_later_halt, test_a_resume_after_the_pause_lets_the_task_go_on, test_a_stop_for_another_task_halts_nothing_before_its_turn …
- **Imports:** asyncio, json, collections.abc, contextlib, types, pytest, openskydive_bridge.fake_agent, openskydive_bridge.live_gemini, openskydive_bridge.protocol, openskydive_bridge.server, .fake_gemini_live, .test_gemini_stalled_line
- **Inline audit comment:** added

### `bridge/tests/test_stream_left_open.py`
- **Type:** test / benchmark (.py); **size:** 4,472 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Source, Opening, Stuck; callables: control_mode, area_mode, stopped_when, test_a_stream_still_opening_at_a_stop_is_closed_once_it_is_open, test_a_stream_whose_first_frame_is_awaited_at_a_stop_is_closed, test_an_opener_that_gives_no_stream_after_a_stop_leaves_nothing_to_close, test_a_source_that_cannot_be_closed_does_not_disturb_the_bridge, test_a_stream_that_opens_with_no_stop_is_handed_over_open, __init__, next …
- **Imports:** asyncio, threading, time, pytest, openskydive_bridge.frame_source, openskydive_bridge.watch_click, ., ., .desk_fakes
- **Inline audit comment:** added

### `bridge/tests/test_task_boundaries.py`
- **Type:** test / benchmark (.py); **size:** 2,769 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_late_copy_of_just_finished_request_is_not_run, test_completion_checks_only_evidence_for_the_requested_app, script
- **Imports:** asyncio, pytest, .test_live_voice, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_task_change.py`
- **Type:** test / benchmark (.py); **size:** 18,131 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: on_a_mac, run, test_a_change_with_an_edit_asks_before_an_action_it_does_not_name, test_other_words_leave_what_the_request_allows, test_an_action_stays_forbidden_until_a_change_names_it, test_a_change_that_names_a_forbidden_action_makes_it_a_question, test_an_unnamed_action_runs_once_a_change_names_it, test_an_action_that_was_once_forbidden_or_is_left_out_of_a_later_edit_still_asks, test_a_skipped_action_runs_once_the_person_names_it, test_a_blocked_action_fails_the_task_only_while_it_is_forbidden …
- **Imports:** asyncio, sys, pytest, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_task_outcome.py`
- **Type:** test / benchmark (.py); **size:** 40,299 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: mac_tree_format, replay, test_contradiction_beats_summary, test_latest_state_and_read_only, test_named_form_goals_need_evidence_for_each_requested_change, test_mac_form_window_under_app_header, test_standalone_choice_needs_the_requested_value, test_choice_like_label_can_be_a_text_field, test_full_reread_cannot_reuse_a_disappeared_target, test_every_requested_field_needs_its_own_final_value …
- **Imports:** asyncio, time, pytest, .test_session, sys, openskydive_bridge.task_outcome, openskydive_bridge.task_outcome, openskydive_bridge.task_outcome, openskydive_bridge.task_outcome, types, openskydive_bridge.real_agent, openskydive_bridge.task_outcome
- **Inline audit comment:** added

### `bridge/tests/test_terminal_input_asks.py`
- **Type:** test / benchmark (.py); **size:** 32,566 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Steps; callables: in_terminal, test_the_direct_way_to_run_a_command_is_refused, test_running_a_command_in_a_terminal_asks_first, test_running_a_command_asks_in_private_mode_too, test_private_mode_keeps_an_unshared_terminal_out_of_reach, test_enter_in_an_ordinary_app_is_not_asked_about, asked, test_the_question_shows_the_command_and_not_the_models_title, test_a_command_is_asked_about_with_confirmations_off, test_every_command_is_asked_about …
- **Imports:** asyncio, threading, time, dataclasses, pytest, openskydive_bridge, openskydive_bridge.app_bindings, openskydive_bridge.confirmation, openskydive_bridge.element_check, openskydive_bridge.gate, openskydive_bridge.plan_runner, openskydive_bridge.real_agent
- **Inline audit comment:** added

### `bridge/tests/test_textedit_save.py`
- **Type:** test / benchmark (.py); **size:** 23,039 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: replay, test_permission_dialog_stops_retries_even_when_model_claims_success, test_document_url_beats_window_title, test_filename_is_not_proof_of_save, test_correct_url_and_guidance, test_other_platform_and_other_tasks_unchanged, test_capitalization_matters_even_when_the_url_matches, test_only_the_whole_path_in_the_save_sheet_is_refused, test_english_alert_and_percent_encoded_url, test_missing_body_cannot_confirm_literal_text …
- **Imports:** asyncio, re, sys, time, pytest, .test_session, openskydive_bridge.textedit_save, openskydive_bridge.textedit_save, openskydive_bridge.textedit_save, openskydive_bridge.textedit_save, openskydive_bridge.textedit_save, openskydive_bridge.textedit_save
- **Inline audit comment:** added

### `bridge/tests/test_timing_usage.py`
- **Type:** test / benchmark (.py); **size:** 3,969 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_model_call_logs_its_model_tokens_and_generation_but_no_words, test_a_model_call_with_no_usage_logs_its_time_only, test_a_failed_tool_call_logs_the_kind_of_its_error_and_none_of_its_words, test_a_tool_call_that_went_well_logs_no_error
- **Imports:** json, types, pytest, openjiuwen.core.foundation.llm.schema.message, openskydive_bridge.jiuwen_rails, openskydive_bridge.run_log
- **Inline audit comment:** added

### `bridge/tests/test_tree_changes.py`
- **Type:** test / benchmark (.py); **size:** 4,155 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_new_session_of_the_same_window_changed_nothing, test_another_value_is_a_change, test_what_counts_as_a_change, test_a_new_id_of_the_app_alone_is_no_change, test_two_elements_alike_that_changed_places_are_not_told_apart, test_a_large_tree_and_a_huge_range_in_an_app_s_text_take_no_time, test_many_ranges_in_an_app_s_text_take_no_time
- **Imports:** time, pytest, openskydive_bridge.tree_changes, .driver_fixtures
- **Inline audit comment:** added

### `bridge/tests/test_tree_lines.py`
- **Type:** test / benchmark (.py); **size:** 14,675 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: InRows; callables: tree, asks, plan, test_a_button_that_names_a_danger_is_asked_about, test_an_ordinary_button_is_not, test_run_plan_can_press_it_by_its_number_and_label_only, test_typing_into_a_password_field_is_risky, test_a_checkbox_is_a_toggle, test_the_words_of_the_tree_keep_everything_but_the_numbers, test_a_number_inside_a_part_is_left_to_the_driver_s_read_of_the_element …
- **Imports:** time, pytest, openskydive_bridge.element_labels, openskydive_bridge.gate, openskydive_bridge.plan_runner, openskydive_bridge.plan_steps, openskydive_bridge.tree_lines, .test_plan_runner, .test_plan_runner, .test_plan_target_check, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_tree_shapes.py`
- **Type:** test / benchmark (.py); **size:** 6,552 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_each_shape_of_a_line_is_read_as_listed, test_each_recorded_tree_is_read_as_listed
- **Imports:** pathlib, pytest, openskydive_bridge.element_labels, openskydive_bridge.gate, openskydive_bridge.plan_steps, .test_tree_lines
- **Inline audit comment:** added

### `bridge/tests/test_unconfirmed_reset.py`
- **Type:** test / benchmark (.py); **size:** 7,934 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_run_that_must_not_click_runs_no_step_until_a_reset_is_confirmed, test_a_reset_confirmed_during_the_run_lets_its_later_steps_run_and_nothing_is_told, test_a_run_that_may_click_still_runs, test_a_task_after_a_stopped_one_is_not_told_what_that_one_could_not_do, test_a_reset_that_never_answers_ends_the_run_and_says_how_to_go_on, test_only_the_newest_reset_can_confirm, test_a_late_answer_does_not_say_the_worker_was_reset, test_the_built_in_agent_s_run_does_not_click_either, test_what_the_first_instruction_could_not_do_is_told_when_the_next_one_makes_no_call, test_the_worker_withholds_only_in_a_run_that_must_not_click_and_says_so_once …
- **Imports:** asyncio, types, pytest, openskydive_bridge, openskydive_bridge.code_loop, .driven_tasks, .test_code_check, .test_kept_names, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_unnamed_element_asks.py`
- **Type:** test / benchmark (.py); **size:** 10,680 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Steps; callables: numbered, test_delete_is_not_clicked_unasked, test_clicks_on_ordinary_buttons_are_not_asked_about, test_a_call_that_failed_leaves_no_known_element, test_a_title_that_names_it_and_ask_before_every_click_do_not_need_the_number, test_what_a_call_left_is_worked_out_at_once, test_delete_asks_or_does_not_run_where_the_number_is_not_known, test_other_ordinary_clicks_are_not_asked_about, test_the_model_is_told_to_write_the_number_and_the_person_is_not_asked, test_an_unknown_number_runs_with_no_such_button_seen_or_with_questions_off …
- **Imports:** time, pytest, openskydive_bridge.app_bindings, openskydive_bridge.authorizer, openskydive_bridge.element_check, openskydive_bridge.gate, openskydive_bridge.plan_runner, openskydive_bridge.real_agent, openskydive_bridge.scope, .test_always_ask
- **Inline audit comment:** added

### `bridge/tests/test_voice_activity.py`
- **Type:** test / benchmark (.py); **size:** 4,990 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: activity, hears, listening, test_it_says_listening_then_the_words_as_they_are_heard_then_thinking_then_speaking, test_speaking_is_over_the_moment_the_sound_is, test_an_unchanged_state_is_said_once, test_turned_on_again_it_says_listening_again, test_only_the_end_of_a_long_sentence_is_sent, test_it_says_whether_continue_would_resume_a_pause, test_it_does_not_offer_continue_while_an_earlier_sentence_is_undecided …
- **Imports:** asyncio, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, .test_live_voice, .test_local_words, .test_protocol
- **Inline audit comment:** added

### `bridge/tests/test_voice_amounts_in_words.py`
- **Type:** test / benchmark (.py); **size:** 5,237 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: heard, test_a_request_with_one_amount_written_two_ways_starts, test_a_request_whose_amount_may_differ_is_asked_again, test_two_numbers_said_in_a_row_are_not_added_up
- **Imports:** pytest, openskydive_bridge.live_voice, openskydive_bridge.voice_numbers, .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_calculate_spacing.py`
- **Type:** test / benchmark (.py); **size:** 2,734 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _spacings, test_a_space_between_words_changes_no_spoken_sum, test_a_pause_or_a_space_after_the_word_calculate_changes_no_spoken_sum, test_a_space_in_the_word_calculate_adds_no_number, test_a_spaced_sum_with_another_number_operation_sign_or_no_is_still_refused, test_a_quote_of_only_the_beginning_is_still_found
- **Imports:** itertools, pytest, openskydive_bridge.voice_decide, openskydive_bridge.voice_numbers
- **Inline audit comment:** added

### `bridge/tests/test_voice_card_answers.py`
- **Type:** test / benchmark (.py); **size:** 3,758 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, test_the_ears_answer_with_the_users_words_answers_the_card, test_words_the_user_did_not_say_answer_nothing_and_the_card_stays, test_a_call_of_the_tool_before_it_quotes_no_words_and_answers_nothing, test_this_machines_words_alone_answer_nothing, test_a_card_check_hook_is_off_by_default_and_can_refuse, test_an_answer_this_computer_heard_otherwise_answers_nothing
- **Imports:** pytest, openskydive_bridge.live_port, .test_live_voice, .test_live_voice_answer, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_check.py`
- **Type:** test / benchmark (.py); **size:** 8,611 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: no_proxy_here, checked, test_a_session_that_opens_is_no_problem_and_gets_no_sound, test_the_servers_reason_is_told_in_our_words_alone, test_a_refused_handshake_is_told_by_its_status, test_the_code_in_a_refused_handshake_counts_before_its_status, test_a_refused_workspace_is_named_after_the_handshake_too, test_a_server_that_never_answers_ends_the_check, test_an_address_that_leads_nowhere_names_what_to_check, test_geminis_closing_words_are_read_and_not_repeated …
- **Imports:** asyncio, json, pytest, websockets, websockets.datastructures, websockets.http11, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_voice_codes.py`
- **Type:** test / benchmark (.py); **size:** 4,085 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_every_failed_connection_says_which_it_is, test_a_reason_said_in_chinese_keeps_the_code_of_the_english_one, test_a_reason_within_the_failed_connection_goes_with_its_own_code, test_a_device_that_stopped_says_why, test_another_provider_waits_until_voice_is_off, test_a_device_that_stopped_says_why_in_the_apps_sentence_with_its_code
- **Imports:** json, pytest, openskydive_bridge, openskydive_bridge.live_port, openskydive_bridge.messages, openskydive_bridge.redact, openskydive_bridge.protocol, openskydive_bridge.session, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_corrections.py`
- **Type:** test / benchmark (.py); **size:** 6,445 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ear, test_lost_change_cannot_be_released_by_a_local_continue, test_a_rejected_change_blocks_cloud_resume_even_if_already_paused, test_conflict_stays_paused_until_a_corrected_instruction_is_taken, test_conflicting_task_is_neither_started_nor_queued, test_an_empty_reply_during_an_existing_voice_pause_still_needs_a_retry, test_local_continue_does_not_release_a_rejected_change_before_reply_ends, test_local_words_cannot_release_an_unanswered_change
- **Imports:** asyncio, pytest, .test_live_voice, .test_local_words, .test_voice_undelivered
- **Inline audit comment:** added

### `bridge/tests/test_voice_cut_off_request.py`
- **Type:** test / benchmark (.py); **size:** 30,861 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Talk; callables: talk, test_a_request_cut_off_waits_in_the_box_and_starts_nothing, test_the_rest_said_three_seconds_later_starts_the_whole_request_once, test_a_sentence_cut_off_that_the_ear_cannot_place_waits_for_its_rest_too, test_a_reply_that_quotes_nothing_said_holds_nothing, test_the_ear_may_quote_the_whole_request_with_the_rest, test_words_nobody_said_do_not_start_it, test_a_rest_the_ear_cannot_place_right_after_the_first_half_is_not_asked_for_again, test_a_request_the_ear_calls_whole_or_does_not_judge_starts_at_once, test_no_word_on_whether_it_is_whole_counts_as_whole …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.live_port, openskydive_bridge.voice_refusal, .test_live_voice, .test_voice_intent_tool
- **Inline audit comment:** added

### `bridge/tests/test_voice_decide.py`
- **Type:** test / benchmark (.py); **size:** 12,246 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: said, test_grounded_is_whether_the_quoted_words_were_said, test_the_table, test_a_stop_said_while_the_task_ran_is_a_pause_though_it_paused_meanwhile, test_an_ack_the_user_did_not_say_is_the_default, test_a_hands_pause_goes_on_by_the_ears_resume_with_the_users_words, test_an_answer_begun_over_the_apps_own_audio_answers_nothing, test_a_card_answer_is_the_whole_sentence_and_no_question, test_a_resume_is_the_whole_sentence_and_no_question, test_an_exit_a_later_sentence_overtook_only_holds …
- **Imports:** pytest, openskydive_bridge.voice_decide
- **Inline audit comment:** added

### `bridge/tests/test_voice_device_reopens.py`
- **Type:** test / benchmark (.py); **size:** 7,008 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: listening, test_a_sentence_with_a_hole_in_it_never_runs, test_the_rest_of_it_after_a_breath_does_not_run_either, test_the_same_words_on_both_sides_of_the_gap_do_not_run, test_nor_do_the_words_of_a_sentence_refused_before_it, test_a_queue_that_overflows_after_the_gap_keeps_it, test_a_sentence_after_the_change_runs_once_its_start_was_surely_heard, test_a_task_is_paused_only_when_the_user_was_speaking, test_a_stop_next_to_the_gap_still_pauses, test_a_full_queue_does_not_lose_the_gap …
- **Imports:** pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, openskydive_bridge.voice_overlap, .test_live_voice, .test_local_words, .test_voice_activity, .test_voice_microphone_handover
- **Inline audit comment:** added

### `bridge/tests/test_voice_echo_by_content.py`
- **Type:** test / benchmark (.py); **size:** 7,165 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: said, replied, asked_which, test_words_the_app_just_said_are_its_echo, test_other_words_are_the_users, test_the_app_s_words_misheard_by_a_character_or_two_are_its_echo, test_the_user_s_words_over_the_app_s_voice_are_theirs, test_what_this_computer_heard_tells_echo_the_cloud_transcript_garbled, test_the_echo_of_the_question_s_tail_is_dropped, test_a_yes_echoed_from_the_app_s_own_reply_approves_nothing …
- **Imports:** pytest, openskydive_bridge.live_voice, openskydive_bridge.voice_decide, .test_live_voice, .test_live_voice_answer, .test_voice_over_playback
- **Inline audit comment:** added

### `bridge/tests/test_voice_echo_only_played.py`
- **Type:** test / benchmark (.py); **size:** 5,893 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clock; callables: card, reply, approves, test_a_yes_that_the_reply_to_it_repeats_answers_the_card, test_a_reply_that_was_not_played_makes_no_echo, test_the_app_s_own_voice_approves_nothing, test_the_reply_before_the_last_one_still_approves_nothing, test_a_reply_that_was_cut_approves_nothing_wherever_the_words_are, test_the_text_of_a_played_reply_that_comes_after_its_echo_approves_nothing, test_with_text_in_no_order_other_words_said_near_the_app_s_voice_still_answer …
- **Imports:** pytest, openskydive_bridge.live_voice, .test_live_voice, .test_live_voice_answer, .test_voice_echo_by_content, .test_voice_over_playback
- **Inline audit comment:** added

### `bridge/tests/test_voice_go_on.py`
- **Type:** test / benchmark (.py); **size:** 9,330 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app_with, says, goes_on, test_a_sentence_with_a_number_that_was_taken_or_answered_blocks_nothing, test_small_talk_holds_the_task_and_blocks_nothing, test_a_lost_sentence_is_settled_when_it_is_said_again_and_taken, test_what_does_not_settle_a_lost_sentence_keeps_the_task_paused, continue_is_refused, test_a_change_lost_with_the_line_is_not_forgotten_for_what_is_said_next, test_a_lost_change_stays_open_when_nothing_was_taken_after_it …
- **Imports:** asyncio, pytest, openskydive_bridge, .test_live_voice, .test_local_words, .test_voice_line_drops, .test_voice_resume
- **Inline audit comment:** added

### `bridge/tests/test_voice_handover_speech.py`
- **Type:** test / benchmark (.py); **size:** 4,531 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: recognizer, speech, sounding, cloud_opens, reaches_the_model, test_the_model_never_gets_a_paused_sentence_without_its_start, test_the_repeat_that_the_bar_asks_for_is_told_from_the_rest, of, words
- **Imports:** asyncio, shutil, subprocess, wave, pytest, openskydive_bridge, openskydive_bridge.live_voice, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_hold_word_sentences.py`
- **Type:** test / benchmark (.py); **size:** 13,546 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Offline; callables: app_hearing, hears, replies, alerts, begins, test_a_request_with_a_holding_word_starts_when_nothing_runs, test_the_bar_says_that_nothing_runs_when_the_model_takes_the_sentence_for_a_pause, test_only_a_holding_word_stays_on_this_machine_when_nothing_runs, test_a_stop_while_the_request_before_it_is_undecided_still_holds_it, test_a_stop_while_an_amount_waits_for_a_yes_does_not_start_a_task …
- **Imports:** asyncio, dataclasses, pytest, openskydive_bridge, openskydive_bridge.live_gemini, openskydive_bridge.live_openai_realtime, openskydive_bridge.live_port, openskydive_bridge.live_qwen, ., ., .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_intent_tool.py`
- **Type:** test / benchmark (.py); **size:** 7,056 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: intent, test_the_tool_matches_the_fixture, test_the_ear_is_given_the_intent_tool_alone, test_a_request_starts_a_task, test_a_change_steers_the_running_task, test_a_pause_pauses, test_the_legacy_tools_are_still_known, _running_app, test_a_stop_is_a_pause_and_the_task_goes_on_existing, test_an_exit_said_while_paused_ends_the_task …
- **Imports:** asyncio, json, pathlib, pytest, openskydive_bridge.live_port, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_interrupt.py`
- **Type:** test / benchmark (.py); **size:** 13,865 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SlowDesktop, _Resets, Clearing, Closing, DelayedWords, Running, DelayedWords; callables: microphone, begin, test_speech_while_releasing_esc_invalidates_the_key_step, test_voice_arriving_after_authorization_before_dispatch_cannot_race_a_click, test_a_spoken_pause_after_yes_invalidates_the_pending_send, test_interrupting_again_during_a_reset_neither_restarts_it_nor_claims_input_ran, test_closing_after_resume_finishes_the_reset_before_the_driver_disconnects, test_voice_resets_the_running_worker_before_the_rpc_finishes_unwinding, test_first_local_transcript_never_delays_reset, test_switching_off_while_the_decoder_runs_discards_the_incomplete_stream …
- **Imports:** asyncio, base64, threading, pytest, openskydive_bridge, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, .test_driving, .test_gpt_live_preview, .test_live_voice, .test_local_words, .test_session
- **Inline audit comment:** added

### `bridge/tests/test_voice_join.py`
- **Type:** test / benchmark (.py); **size:** 9,574 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FirstEndsWhenTold, Refuses; callables: ear, cut, start, end, v82, test_v82_turns_4_and_5_start_one_task_with_the_whole_request, test_a_whole_request_right_after_a_whole_request_is_its_own, test_a_sentence_begun_after_the_gap_is_still_the_rest_of_a_request_cut_off, test_an_ack_right_after_a_request_cut_off_joins_and_starts_nothing, test_the_rest_said_right_after_a_request_began_goes_to_that_task_whole …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.live_port, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_line_drops.py`
- **Type:** test / benchmark (.py); **size:** 13,157 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: HeardHere, Line; callables: frames, say, until, talking_over_a_task, answered, paused_and_told, told_at_once, opening, dropped, then_said …
- **Imports:** asyncio, base64, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_long_reply.py`
- **Type:** test / benchmark (.py); **size:** 15,965 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clock, Reads, Limited; callables: played, more, replies, test_a_hum_far_into_a_long_reply_does_not_cut_it_and_a_sentence_does, test_the_app_s_own_words_near_the_end_of_a_long_reply_are_its_echo, test_nothing_of_the_old_reply_is_sent_to_the_player_after_a_cut, test_a_reply_too_long_to_wait_ends_early_is_logged_once_and_the_next_one_plays, test_a_connection_is_not_closed_as_idle_while_its_reply_still_plays, test_a_kept_open_connection_is_renewed_only_once_its_reply_was_heard, test_exactly_the_limit_waits_and_one_packet_more_waits_for_the_rest_to_be_played …
- **Imports:** asyncio, base64, pytest, openskydive_bridge, openskydive_bridge.fake_agent, openskydive_bridge.live_port, openskydive_bridge.speech_detect, openskydive_bridge.voice_overlap, .test_live_voice, .test_local_words, .test_live_voice_answer, .test_voice_activity
- **Inline audit comment:** added

### `bridge/tests/test_voice_lost_at_a_question.py`
- **Type:** test / benchmark (.py); **size:** 9,347 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Here; callables: at_a_question, said, lost, held_back, alerts, allowed, test_a_yes_after_a_lost_change_does_not_allow_the_step, test_the_question_read_aloud_coming_back_with_no_reply_is_nothing_lost, test_speech_too_faint_to_count_is_nothing_lost, test_a_no_after_a_lost_change_still_skips_the_step …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, .test_live_voice_answer
- **Inline audit comment:** added

### `bridge/tests/test_voice_microphone_handover.py`
- **Type:** test / benchmark (.py); **size:** 20,218 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: DeafToTails, Slow; callables: opened, says, answered, requests, alerts, test_a_sentence_already_under_way_as_the_microphone_opens_never_runs, test_each_opening_of_the_microphone_starts_anew, test_it_runs_once_it_is_said_again_however_soon, test_only_the_same_words_together_and_in_order_are_a_repeat, test_with_no_quiet_heard_before_it_the_bridge_waits_for_more_than_a_pause …
- **Imports:** asyncio, json, random, threading, array, pytest, openskydive_bridge, openskydive_bridge.live_asr_chat, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, .test_live_asr_chat
- **Inline audit comment:** added

### `bridge/tests/test_voice_misquoted_request.py`
- **Type:** test / benchmark (.py); **size:** 9,979 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: said, test_the_run_log_tells_a_quote_that_differs_from_no_quote, test_the_edits_are_counted_as_the_check_compares, test_the_log_tells_what_kind_of_difference_it_was, test_a_very_long_quote_is_counted_in_part, test_a_refused_request_asks_on_the_bar_to_say_it_again, running, told_since, test_a_refused_change_to_a_task_is_told_once, test_a_refused_request_whose_sentence_has_no_transcript_is_told_once …
- **Imports:** pytest, openskydive_bridge.voice_decide, openskydive_bridge.voice_numbers, .test_live_voice, .test_live_voice_clarify, .test_live_voice_numbers, .test_voice_intent_tool, .test_voice_over_playback
- **Inline audit comment:** added

### `bridge/tests/test_voice_models.py`
- **Type:** test / benchmark (.py); **size:** 9,015 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Site, Pipe, Page; callables: archive, site, test_both_models_are_downloaded_where_cloud_voice_looks_for_them, test_only_the_missing_model_is_downloaded, test_a_cut_long_or_changed_file_is_refused_and_leaves_nothing_behind, test_a_file_that_goes_on_past_its_size_is_refused, test_the_app_hears_each_line_as_it_is_printed, test_a_file_is_read_from_its_address, test_a_download_replaces_a_half_unpacked_model, test_a_download_removes_what_a_killed_one_left_and_nothing_else …
- **Imports:** hashlib, io, json, os, sys, tarfile, threading, http.server, types, pytest, openskydive_bridge, openskydive_bridge.local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_no_call.py`
- **Type:** test / benchmark (.py); **size:** 3,247 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_words_the_ear_made_no_call_for_ask_to_say_it_again, test_no_words_and_no_call_with_no_task_stays_quiet, test_an_answer_the_ear_said_aloud_needs_no_say_it_again, test_a_vague_sentence_the_ear_marks_gets_the_question_whatever_its_kind, test_an_unclear_sentence_with_no_task_asks_to_say_it_again
- **Imports:** pytest, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_number_button.py`
- **Type:** test / benchmark (.py); **size:** 31,365 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Speaks; callables: shown, is_open, waits, press, asks, asked, asked_with_nothing_running, requests, test_the_question_is_shown_with_its_buttons_and_yes_sends_the_number_once, test_no_sends_nothing_and_continue_goes_on_without_it …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.voice_numbers, .test_live_voice, .test_live_voice_answer, .test_live_voice_answer, .test_live_voice_clarify, .test_live_voice_numbers
- **Inline audit comment:** added

### `bridge/tests/test_voice_number_words.py`
- **Type:** test / benchmark (.py); **size:** 1,414 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_number_with_a_hundred_or_more_is_written_in_digits, test_words_that_are_not_surely_one_number_stay_as_they_are
- **Imports:** pytest, openskydive_bridge.voice_numbers
- **Inline audit comment:** added

### `bridge/tests/test_voice_number_yes.py`
- **Type:** test / benchmark (.py); **size:** 24,714 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Transcribes, OneByOneSteered, Speaks; callables: holder, alert, hands, says, speak_without_a_reply, asked_with_nothing_running, test_a_doubtful_yes_sends_nothing_and_a_plain_one_after_it_does, test_with_gemini_the_first_words_of_a_longer_answer_send_nothing, test_a_yes_the_person_speaks_on_after_sends_nothing, test_a_pause_by_your_hands_after_the_question_ends_the_offer_and_stays …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.voice_numbers, .test_live_gemini, .test_live_gemini, .test_live_voice, .test_live_voice_answer, .test_live_voice_clarify
- **Inline audit comment:** added

### `bridge/tests/test_voice_numbers.py`
- **Type:** test / benchmark (.py); **size:** 6,635 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_conflicting_values, test_equivalent_or_not_sensitive, test_a_quote_may_leave_numbers_out_or_write_them_another_way, test_a_quote_may_have_no_number_that_the_transcript_does_not_have_there, test_a_hyphen_between_two_numbers_is_no_sign, test_a_real_difference_still_conflicts, test_a_quote_may_write_a_minus_or_a_comma_another_way, test_a_quote_with_another_sign_or_number_still_differs, test_a_conflict_says_which_number_differs_and_how, test_a_quote_s_conflict_says_where_it_agrees_the_longest …
- **Imports:** pytest, openskydive_bridge.voice_numbers
- **Inline audit comment:** added

### `bridge/tests/test_voice_numbers_everywhere.py`
- **Type:** test / benchmark (.py); **size:** 13,220 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: OpenRouterOffline; callables: test_an_everyday_request_is_not_asked_again, test_the_comparison_for_payments_still_asks, test_another_whole_number_is_asked_about, test_the_log_says_which_number_differs_and_how_many_there_are, test_another_number_in_the_same_place_is_a_conflict, heard, message, test_a_request_with_another_number_is_asked_again, test_a_change_with_another_number_is_asked_again_and_the_task_waits, test_the_same_number_or_a_misheard_word_starts …
- **Imports:** asyncio, re, pytest, openskydive_bridge, openskydive_bridge.live_asr_chat, openskydive_bridge.live_openrouter, openskydive_bridge.live_voice, openskydive_bridge.voice_numbers, ., .test_live_asr_chat, .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_off_questions.py`
- **Type:** test / benchmark (.py); **size:** 7,481 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: switched_off, bar_closed, cap_reached, microphone_lost, private_mode, input_failed, which_one, answered, test_a_number_read_back_before_voice_went_off_is_not_confirmed_in_the_next_session, test_a_request_after_voice_went_off_is_not_the_answer_to_which_one …
- **Imports:** asyncio, json, pytest, openskydive_bridge.live_asr_chat, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.messages, openskydive_bridge.voice_numbers, .test_live_asr_chat, .test_live_voice, .test_live_voice_answer, .test_live_voice_clarify
- **Inline audit comment:** added

### `bridge/tests/test_voice_over_playback.py`
- **Type:** test / benchmark (.py); **size:** 4,383 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ear, asked_which, test_speech_over_the_ears_question_is_no_answer_and_starts_nothing, test_a_whole_answer_after_the_question_ended_goes_with_it, test_a_one_syllable_answer_after_the_question_starts_nothing, test_the_app_s_words_just_after_the_estimated_end_of_playback_are_still_its_echo, test_a_which_one_with_no_words_heard_asks_to_say_it_again_and_nothing_joins_it
- **Imports:** pytest, .test_live_voice, .test_live_voice_answer
- **Inline audit comment:** added

### `bridge/tests/test_voice_over_playback_requests.py`
- **Type:** test / benchmark (.py); **size:** 3,499 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_a_request_or_a_change_that_is_the_apps_own_echo_is_no_decision, test_the_apps_echo_of_a_request_starts_nothing_and_asks_to_say_it_again, test_a_request_said_after_the_apps_audio_starts_the_task, test_the_apps_echo_of_a_change_changes_nothing_and_a_stop_word_still_pauses, test_the_apps_echo_of_dropping_the_queued_request_drops_nothing, test_the_apps_echo_of_dropping_the_queued_request_keeps_it_and_asks_to_say_it_again
- **Imports:** openskydive_bridge.voice_decide, .test_live_voice, .test_voice_decide, .test_voice_echo_by_content, .test_voice_over_playback
- **Inline audit comment:** added

### `bridge/tests/test_voice_overlap.py`
- **Type:** test / benchmark (.py); **size:** 17,646 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: played, test_acknowledgement_keeps_audio_only_and_never_opens_a_new_turn, test_uncertain_speech_or_a_correction_still_cuts_the_old_reply, test_preview_listens_through_a_backchannel_but_still_holds_the_desktop, test_preview_ignores_only_brief_faint_unrecognized_noise, test_qwen_keeps_the_same_reply_through_an_ack_then_cancels_on_stop, test_old_speech_cannot_cancel_a_task_during_or_after_an_ack, test_preview_silent_track_cannot_start_a_probe_and_close_forgets_it, test_empty_partial_cannot_keep_playing_indefinitely, test_a_late_local_ack_never_sends_a_turn_or_its_screen …
- **Imports:** base64, pytest, openskydive_bridge.live_port, openskydive_bridge.speech_detect, .test_gpt_live_preview, .test_live_qwen, .test_live_voice, .test_local_words, openskydive_bridge.live_openai, .test_gpt_live_preview, openskydive_bridge.live_openai, .test_gpt_live_preview
- **Inline audit comment:** added

### `bridge/tests/test_voice_owed_replies.py`
- **Type:** test / benchmark (.py); **size:** 14,062 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RealtimeServer, Offline, Hearing; callables: openrouter, voice, begin, started, test_a_sentence_begun_before_the_reply_has_ended_is_taken, test_which_one_is_still_asked_when_the_user_waits_for_it, gemini_reply, test_what_is_left_of_a_question_never_ends_the_sentence_said_over_it, unsaid_question, test_a_call_that_beats_its_words_is_the_next_sentences_own …
- **Imports:** asyncio, json, pytest, openskydive_bridge.live_gemini, openskydive_bridge.live_openai_realtime, openskydive_bridge.live_openrouter, openskydive_bridge.live_qwen, openskydive_bridge.live_voice, openskydive_bridge.one_session, .fake_gemini_live, .test_live_gemini, .test_live_gemini
- **Inline audit comment:** added

### `bridge/tests/test_voice_p0.py`
- **Type:** test / benchmark (.py); **size:** 1,101 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_same_request_in_flight_is_not_queued_again, test_manual_pause_explains_how_to_continue
- **Imports:** openskydive_bridge.arbiter, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_proxy.py`
- **Type:** test / benchmark (.py); **size:** 4,869 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _pipe, socks_proxy, use_proxy, reach, test_a_voice_session_opens_through_a_socks_proxy, test_a_host_the_proxy_is_not_for_is_reached_without_it, test_a_server_on_this_computer_is_never_reached_through_a_proxy, test_with_a_proxy_that_does_not_answer_the_person_is_told_to_check_it, test_a_timeout_behind_a_proxy_names_the_proxy_too, serve …
- **Imports:** asyncio, json, contextlib, pytest, websockets, openskydive_bridge, openskydive_bridge.voice_proxy
- **Inline audit comment:** added

### `bridge/tests/test_voice_question_not_said.py`
- **Type:** test / benchmark (.py); **size:** 8,145 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: alerts, ends, asked, test_a_question_that_was_not_said_is_shown_and_the_next_sentence_answers_it, test_a_question_that_was_said_is_not_shown, test_sound_beside_the_first_call_is_not_the_question, test_it_is_shown_in_the_language_that_it_would_have_been_said_in, test_with_the_sound_off_it_is_shown_once, test_it_is_not_shown_once_the_user_talks_again, test_it_is_shown_once_when_the_connection_goes_before_it_is_said_to_its_end …
- **Imports:** asyncio, json, pytest, openskydive_bridge.live_voice, openskydive_bridge.one_session, .fake_gemini_live, .test_live_gemini, .test_live_gemini, .test_live_voice, .test_voice_owed_replies
- **Inline audit comment:** added

### `bridge/tests/test_voice_queue_order.py`
- **Type:** test / benchmark (.py); **size:** 4,102 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: OneByOne; callables: queued, dropped, until, two_waiting, the_app_starts, test_two_queued_requests_run_one_after_another, test_a_stop_of_the_first_queued_task_drops_the_second, test_a_task_typed_over_the_first_queued_task_drops_the_second, test_a_failed_task_drops_both_once, test_stop_pressed_before_the_first_queued_task_begins_drops_the_second …
- **Imports:** asyncio, openskydive_bridge.live_voice, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_quiet_and_late.py`
- **Type:** test / benchmark (.py); **size:** 9,596 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ear, microphone_sentence, test_faint_approval_keeps_the_card_open_for_an_audible_retry, test_faint_denial_still_blocks_the_step, test_faint_speech_cannot_resume_a_paused_task_or_start_a_task, test_a_cloud_yes_cannot_override_a_conflicting_local_transcript, test_a_late_control_call_cannot_approve_after_user_speaks_again, test_a_timed_out_transcript_fragment_cannot_approve, test_a_whole_yes_the_ear_calls_an_allow_answers_the_card, test_a_bare_backchannel_or_a_question_answers_no_card …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_voice, .test_live_voice, .test_live_voice_answer, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_reasons.py`
- **Type:** test / benchmark (.py); **size:** 2,438 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: intents, no_words_logged, test_a_change_not_caught_says_why, test_a_change_not_taken_says_why, test_a_done_intent_has_no_reason, test_an_answer_not_taken_says_why_without_the_words
- **Imports:** asyncio, re, pytest, .test_live_voice, .test_live_voice_answer, .test_voice_undelivered
- **Inline audit comment:** added

### `bridge/tests/test_voice_refused.py`
- **Type:** test / benchmark (.py); **size:** 19,886 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Wire, Closed, Closing, AsksWhich, Ending, Silent, BadKey; callables: failed, talking_to, until, sentence, test_a_refused_reply_says_why_costs_nothing_and_leaves_voice_on, test_over_a_running_task_the_reason_is_told_and_the_task_stays_paused, test_a_reply_that_may_have_cost_something_still_counts_as_the_most_it_may_be, test_a_refusal_that_ends_the_connection_says_why, test_gemini_closing_for_its_quota_says_so_on_both_kinds_of_session, test_a_hundred_coughs_on_gemini_cost_their_audio_alone …
- **Imports:** asyncio, json, logging, pytest, websockets, websockets.datastructures, websockets.http11, openskydive_bridge, openskydive_bridge.live_gemini, openskydive_bridge.live_openai_realtime, openskydive_bridge.live_openrouter, openskydive_bridge.live_port
- **Inline audit comment:** added

### `bridge/tests/test_voice_replaced_sentence.py`
- **Type:** test / benchmark (.py); **size:** 12,442 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: never, intent, until, listening, sentence, said_quickly, replies, alerts, ran, quoted …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_gemini, openskydive_bridge.live_port, openskydive_bridge.live_voice, .fake_gemini_live, .test_live_gemini, ., .test_live_voice, .test_live_voice_answer, .test_voice_number_yes
- **Inline audit comment:** added

### `bridge/tests/test_voice_reply_never_came.py`
- **Type:** test / benchmark (.py); **size:** 7,930 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: silent, drafts, started, alerts, test_a_request_that_got_no_reply_is_put_in_the_box_and_not_started, test_a_change_that_got_no_reply_pauses_the_task_and_is_told_with_its_words, flagged, the_apps_own_voice, another_request_starts, another_request_waits …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, .test_live_voice, .test_voice_line_drops
- **Inline audit comment:** added

### `bridge/tests/test_voice_reply_volume.py`
- **Type:** test / benchmark (.py); **size:** 3,233 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tone, levels, test_a_hum_never_lowers_a_later_part_of_the_reply, test_audio_sent_as_it_plays_is_lowered_during_the_hum_and_back_after_it, test_a_stalled_line_that_catches_up_leaves_each_frame_lowered_at_one_level, test_a_frame_never_has_two_levels, test_one_long_piece_is_lowered_only_where_it_plays_now
- **Imports:** base64, pytest, openskydive_bridge.live_port, openskydive_bridge.speech_detect, openskydive_bridge.voice_overlap, .test_live_voice, .test_local_words, .test_voice_activity
- **Inline audit comment:** added

### `bridge/tests/test_voice_resume.py`
- **Type:** test / benchmark (.py); **size:** 27,790 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CommittedBackend; callables: ear, paused_app, test_prohibition_holds_until_a_fresh_resume_without_clearing_a_missed_change, test_prohibition_does_not_hide_a_pending_correction, test_a_shortened_transcript_cannot_overrule_local_words, test_a_late_first_half_cannot_turn_a_split_prohibition_into_resume, test_an_english_command_missing_the_last_letter_needs_confirmation, test_an_unanswered_fragment_keeps_its_timeout_after_a_local_resume, test_after_a_delayed_acknowledgement_a_new_resume_works, test_a_short_fragment_waiting_for_a_connection_is_not_noise …
- **Imports:** asyncio, pytest, openskydive_bridge.live_voice, openskydive_bridge.arbiter, .test_live_voice, .test_local_words, .test_voice_undelivered
- **Inline audit comment:** added

### `bridge/tests/test_voice_screen.py`
- **Type:** test / benchmark (.py); **size:** 14,366 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SeeingAgent, Desktop, Sink, Slow, Racing, Spotter, Slow; callables: png, data_url, size_of, app_with, say, frames, test_a_picture_is_scaled_to_fit_640_by_360, test_the_newest_picture_the_task_model_was_given_is_kept_until_forgotten, test_a_driver_read_gives_a_picture_only_when_it_has_exactly_one, test_the_switches_are_booleans_on_the_overlay_line_only …
- **Imports:** asyncio, base64, io, json, PIL, openskydive_bridge.driver, openskydive_bridge.live_port, openskydive_bridge.live_qwen, openskydive_bridge.protocol, openskydive_bridge.scope, openskydive_bridge.voice_screen, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_sentences.py`
- **Type:** test / benchmark (.py); **size:** 3,512 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: said, test_both_languages_of_a_sentence_have_one_code, test_a_notice_is_in_the_language_spoken_and_says_which_it_is, test_the_words_of_a_lost_sentence_go_with_the_notice, test_words_without_a_number_are_read_back_whole, test_what_was_not_done_says_so_with_a_code
- **Imports:** dataclasses, types, pytest, openskydive_bridge, openskydive_bridge.live_port, openskydive_bridge.messages, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_short_speech.py`
- **Type:** test / benchmark (.py); **size:** 9,246 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Reads; callables: short_speech, asking_which, test_a_hum_while_which_one_is_asked_leaves_the_task_held, test_after_the_hum_a_spoken_continue_goes_on_as_it_does_without_one, test_only_an_open_question_of_this_task_holds_it_under_a_hum, after_the_question, test_the_answer_after_a_hum_goes_with_what_it_answers, test_a_hum_after_the_question_that_the_voice_calls_one_keeps_it_open_too, test_a_holding_word_over_the_question_acts_at_once_and_closes_it, test_another_sentence_after_the_question_still_closes_it …
- **Imports:** pytest, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, .test_gpt_live_preview, .test_live_voice, .test_live_voice_clarify, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_short_stop.py`
- **Type:** test / benchmark (.py); **size:** 27,226 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Over; callables: over, test_a_short_word_over_a_reply_waits_for_the_model, test_an_ack_over_a_reply_lets_the_task_go_on, test_any_other_answer_pauses_the_task_and_cuts_the_reply, sent, test_a_short_sound_taken_for_a_change_sends_nothing_and_asks_again, test_continue_alone_does_not_go_on_after_a_short_change_and_the_change_said_again_does, test_a_short_change_in_a_pause_sends_nothing_and_asks_again, test_a_short_change_answered_after_resume_sends_nothing_and_asks_again, test_a_short_answer_over_which_one_keeps_the_question_open …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.live_port, openskydive_bridge.speech_detect, .test_gpt_live_preview, .test_live_voice, .test_live_voice_answer, .test_live_voice_clarify, .test_live_voice_numbers, .test_local_words
- **Inline audit comment:** added

### `bridge/tests/test_voice_slow_failure.py`
- **Type:** test / benchmark (.py); **size:** 1,932 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FailsOnce; callables: connecting, drafts, test_the_failure_the_sentence_waited_for_gives_it_back_without_another_try, test_a_new_sentence_after_the_failure_tries_again, open
- **Imports:** asyncio, .test_live_voice, .test_voice_line_drops
- **Inline audit comment:** added

### `bridge/tests/test_voice_spoken_answers.py`
- **Type:** test / benchmark (.py); **size:** 8,590 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Direct; callables: asked, said, test_a_question_is_answered_aloud_and_that_reply_can_start_nothing, test_small_talk_and_a_question_cut_short_are_not_answered, test_muted_a_question_is_not_answered, test_a_question_with_no_words_heard_is_not_answered, test_a_question_too_faint_to_be_meant_for_the_computer_is_not_answered, test_the_app_s_own_words_coming_back_are_not_answered, test_a_question_spoken_over_is_not_answered, test_a_question_said_while_a_task_runs_keeps_it_paused_and_is_not_answered …
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_qwen, openskydive_bridge.live_voice, .fake_gemini_live, .test_live_voice, .test_live_voice_clarify, .test_local_words, .test_one_session, .voice_stand_ins, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_voice_stop_as_task_begins.py`
- **Type:** test / benchmark (.py); **size:** 7,739 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Here; callables: listening, asked, begins_to_say, begins, ends, holder, test_a_stop_being_said_as_the_task_begins_holds_it, test_anything_else_being_said_lets_it_go_on, test_a_sentence_that_gets_no_answer_holds_the_task_and_says_so, test_a_change_said_as_the_task_begins_is_not_dropped_in_silence …
- **Imports:** asyncio, pytest, openskydive_bridge.live_voice, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_stop_as_task_ends.py`
- **Type:** test / benchmark (.py); **size:** 14,406 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Opening; callables: speaking, requests, begins, alerts, test_a_stop_said_as_a_task_ends_holds_the_next_one, test_a_stop_beside_an_ack_in_one_sentence_holds_the_next_one_too, test_a_stop_keeps_what_is_queued_behind_the_next_one, test_a_stop_for_a_task_that_ended_with_nothing_queued_holds_nothing_asked_for_later, test_a_stop_heard_on_this_computer_needs_no_model, test_a_cancel_said_as_a_task_ends_drops_the_next_one …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, .test_live_voice, .test_local_words, .test_voice_queue_order
- **Inline audit comment:** added

### `bridge/tests/test_voice_sum_spelling.py`
- **Type:** test / benchmark (.py); **size:** 12,387 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: said, test_a_sum_is_the_same_in_words_and_in_signs, test_another_sum_is_still_not_what_was_said, test_a_negated_sum_that_ends_as_a_question_starts_nothing, test_a_request_with_sums_starts_when_the_quote_writes_them_in_words, test_part_of_a_request_may_write_its_plus_another_way, test_part_of_another_request_is_still_not_what_was_said, test_a_long_request_starts_when_the_ear_quotes_part_of_it, test_a_very_long_transcript_is_not_searched_for_every_part
- **Imports:** pytest, openskydive_bridge.voice_decide, .test_live_voice, .test_voice_intent_tool
- **Inline audit comment:** added

### `bridge/tests/test_voice_taken_back.py`
- **Type:** test / benchmark (.py); **size:** 20,737 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: idle_app, requests, holder, ask, ask_then_speak_on, end_with, begins, test_a_request_taken_back_in_the_next_sentence_never_starts, test_a_sentence_the_model_calls_unclear_starts_the_request_paused_and_says_so, test_anything_else_after_a_request_lets_it_start …
- **Imports:** asyncio, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_asr_chat, openskydive_bridge.live_voice, openskydive_bridge.voice_decide, .test_live_asr_chat, .test_live_voice, .test_live_voice_answer, .test_local_words, .test_voice_decide
- **Inline audit comment:** added

### `bridge/tests/test_voice_too_long.py`
- **Type:** test / benchmark (.py); **size:** 10,384 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: alerts, requests, listening, hears, talk, test_a_long_request_reaches_gemini_whole_and_runs_once, test_past_the_limit_nothing_runs_and_the_bar_says_why, test_a_sentence_of_just_the_limit_goes_on, test_after_a_loud_slow_line_only_a_sentence_heard_from_its_start_is_sent, test_the_next_sentence_goes_to_the_model …
- **Imports:** dataclasses, pytest, openskydive_bridge.arbiter, openskydive_bridge.live_gemini, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.speech_detect, .fake_gemini_live, .test_live_voice, .test_live_voice_answer, .test_local_words, .test_voice_activity
- **Inline audit comment:** added

### `bridge/tests/test_voice_two_calls.py`
- **Type:** test / benchmark (.py); **size:** 19,775 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Wire; callables: running_task, said, alerts, test_a_change_after_an_ack_pauses_the_task_and_is_said_to_be_lost, test_a_change_from_the_older_tools_is_said_to_be_lost_too, test_a_call_when_nobody_spoke_says_nothing, test_a_change_after_a_pause_is_said_to_be_lost_and_continue_waits_for_it, test_a_pause_after_a_change_still_pauses, test_a_change_with_a_request_after_it_went_whole_to_the_task, test_a_second_call_that_asks_for_nothing_the_user_said_changes_nothing …
- **Imports:** asyncio, json, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.live_asr_chat, openskydive_bridge.live_asr_chat, openskydive_bridge.live_gemini, openskydive_bridge.live_openai_realtime, openskydive_bridge.live_openrouter, openskydive_bridge.live_port, openskydive_bridge.live_qwen
- **Inline audit comment:** added

### `bridge/tests/test_voice_undelivered.py`
- **Type:** test / benchmark (.py); **size:** 16,018 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Refusing; callables: running, holder, said_while_running, paused_and_told, test_a_change_the_task_did_not_take_leaves_it_paused, test_a_change_with_no_words_caught_leaves_the_task_paused, test_a_backchannel_lets_the_task_go_on, test_a_taken_change_lets_the_task_go_on, test_a_queued_request_lets_the_task_go_on, test_a_sentence_the_ear_made_no_call_for_leaves_the_task_paused …
- **Imports:** asyncio, pytest, .test_live_voice, .test_live_voice, openskydive_bridge.live_voice, .test_live_voice_answer, .test_live_voice, openskydive_bridge.live_voice, openskydive_bridge, openskydive_bridge, openskydive_bridge, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_voice_whole_sentences.py`
- **Type:** test / benchmark (.py); **size:** 7,016 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SlowApp; callables: test_nothing_starts_before_the_sentence_is_over_and_then_one_task_does, quoted, test_a_request_quoted_in_part_starts_whichever_of_its_numbers_the_quote_has, test_two_hearings_or_a_quote_with_different_numbers_start_nothing, test_a_sentence_for_somebody_else_starts_nothing, test_a_sentence_said_while_a_task_runs_holds_it, test_a_request_said_right_after_words_for_somebody_else_starts, test_the_answer_to_which_one_goes_on_with_the_request_that_was_asked_about, test_a_request_runs_first_when_the_person_goes_on_before_its_reply, send
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, .test_live_voice, .voice_stand_ins
- **Inline audit comment:** added

### `bridge/tests/test_voice_whole_transcript.py`
- **Type:** test / benchmark (.py); **size:** 15,755 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Offline; callables: at_a_card, speak, speak_on, allowed, test_the_first_words_of_a_longer_sentence_allow_nothing_however_late_the_rest_comes, test_a_short_rest_allows_nothing_unless_the_recognizer_here_missed_it_too, test_a_continue_that_this_computer_did_not_hear_keeps_the_task_paused_and_says_why, test_a_plain_yes_allows_the_step_as_soon_as_the_reply_ends, test_after_a_refused_yes_a_plain_one_allows_the_step, test_a_slow_yes_allows_the_step_with_a_voice_that_sends_whole_transcripts …
- **Imports:** asyncio, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.languages, openskydive_bridge.live_gemini, openskydive_bridge.live_port, openskydive_bridge.live_voice, openskydive_bridge.voice_decide, .test_live_gemini, .test_live_gemini, .test_live_voice
- **Inline audit comment:** added

### `bridge/tests/test_voice_windows_report.py`
- **Type:** test / benchmark (.py); **size:** 4,325 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Told; callables: running, ended, test_the_voice_model_is_told_of_a_pause_made_with_the_mouse, test_a_number_is_the_same_words_spelled_out_or_in_digits, test_another_number_is_not_what_was_said, test_skip_on_a_card_is_told_to_be_a_no, test_a_stop_said_while_paused_ends_the_task, test_a_holding_word_said_while_paused_ends_nothing_unless_the_ear_says_stop, test_a_stop_said_while_the_task_runs_is_still_done_here_as_a_pause
- **Imports:** asyncio, pytest, openskydive_bridge.live_port, openskydive_bridge.live_qwen, openskydive_bridge.voice_decide, .test_live_voice, .test_local_words, .test_voice_intent_tool, .test_voice_undelivered
- **Inline audit comment:** added

### `bridge/tests/test_warm_on_speech.py`
- **Type:** test / benchmark (.py); **size:** 20,359 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Driver, Authorize; callables: agent_with, settle, run, test_warming_only_connects_and_the_task_then_lists_the_apps, test_connecting_asks_the_driver_for_nothing_on_screen, test_getting_ready_lists_the_apps_and_the_task_still_lists_them_itself, test_getting_ready_does_nothing_on_mac_and_linux, test_getting_ready_does_nothing_while_a_task_runs, test_getting_ready_in_the_driver_itself_asks_for_the_apps_without_window_titles, test_connecting_in_the_driver_itself_sends_its_handshake_alone …
- **Imports:** asyncio, inspect, types, pytest, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.driver_warm, openskydive_bridge.jiuwen_agent, openskydive_bridge.real_agent, openskydive_bridge.run_log, openskydive_bridge.scope, .test_build_off_loop
- **Inline audit comment:** added

### `bridge/tests/test_watch_area.py`
- **Type:** test / benchmark (.py); **size:** 69,647 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, Model, Hands, StreamDesk, Stream, CoveringStream, ConfirmingStream, CheckDesk …; callables: model_decides, cell_middle, board, inline, loop, go, moving, clicked, test_the_area_is_checked_before_anything_is_asked, test_the_question_says_where_in_the_bridges_words_with_the_half_second_and_a_thumbnail …
- **Imports:** asyncio, time, io, types, pytest, PIL, openskydive_bridge, openskydive_bridge.authorizer, openskydive_bridge.frame_source, openskydive_bridge.pixels, openskydive_bridge.watch_area, openskydive_bridge.watch_click
- **Inline audit comment:** added

### `bridge/tests/test_watch_area_linux.py`
- **Type:** test / benchmark (.py); **size:** 41,188 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: LinuxDesk, CoveredStream, Reader, TitledStream, OnceSlowStream, ClockedDesk, StalledDriverDesk, FailingChangeStream …; callables: model_decides, _capture_header, test_on_linux_it_clicks_with_the_text_read_by_the_bridge, test_on_linux_new_words_in_the_area_stop_it_and_a_changing_score_does_not, test_on_linux_a_text_recognition_that_fails_is_never_taken_for_no_words, test_on_linux_new_words_are_found_by_the_background_read_while_frames_come_from_the_stream, test_on_linux_a_window_over_the_target_ends_it_before_the_next_click, test_on_linux_a_frame_older_than_max_age_is_not_clicked, test_on_linux_your_input_stops_it, streamed …
- **Imports:** asyncio, sys, base64, re, pathlib, types, pytest, openskydive_bridge, openskydive_bridge.frame_source, openskydive_bridge.watch_area, openskydive_bridge.watch_click, .test_watch_area
- **Inline audit comment:** added

### `bridge/tests/test_watch_click.py`
- **Type:** test / benchmark (.py); **size:** 48,119 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, Model, Hands, CoverSource, Broken, Slow, Agent, Timed; callables: inline, nap, loop, DarwinClicker, clicks, test_it_checks_scope_looks_asks_then_takes_the_control_and_clicks_each_time_through_the_bridge, test_private_mode_or_a_dry_run_refuses_before_anything_is_read, test_a_no_means_nothing_more_is_looked_at_or_clicked, test_a_control_that_changed_while_the_user_was_asked_is_never_clicked, test_a_button_whose_words_change_after_a_click_stops_it_there …
- **Imports:** asyncio, dataclasses, types, pytest, openskydive_bridge, openskydive_bridge.gate, openskydive_bridge.locate_model, openskydive_bridge.scope, openskydive_bridge.watch_click, .control_scenes, .control_scenes, openskydive_bridge.locate_model
- **Inline audit comment:** added

### `bridge/tests/test_window_frames.py`
- **Type:** test / benchmark (.py); **size:** 8,902 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Connection, Bridge; callables: png, text, image, result, test_a_window_picture_and_its_facts_are_read_from_the_reply, test_a_real_delivery_is_the_window_and_the_rulers, test_the_size_comes_from_the_picture_itself_before_the_caption, test_on_screen_unknown_or_missing_is_none, test_a_stale_mapping_marks_points_unusable, test_dict_blocks_are_read_too …
- **Imports:** base64, io, types, PIL, openskydive_bridge.window_frames, mcp.types, mcp.types, mcp.types, asyncio, openskydive_bridge.window_frames
- **Inline audit comment:** added

### `bridge/tests/test_windows_reliability.py`
- **Type:** test / benchmark (.py); **size:** 6,050 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_windows_logs_accept_unicode_and_still_scrub, test_window_enumeration_does_not_open_a_console, test_instant_excludes_minimized_tool_and_cloaked_windows, test_windows_ledger_locks_the_same_byte_after_an_append, test_ledger_lock_failure_never_erases_spend, test_windows_helper_streams_synthetic_pixels_and_lists_shell_windows, test_two_reservations_cannot_both_spend_the_last_dollar, test_model_across_windows_volumes_is_verified_before_use, test_windows_setup_stops_at_failed_tool_and_restores_location, spend
- **Imports:** io, logging, os, subprocess, sys, types, unittest.mock, pytest, openskydive_bridge, threading, concurrent.futures, pathlib
- **Inline audit comment:** added

### `bridge/tests/test_x11.py`
- **Type:** test / benchmark (.py); **size:** 6,077 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeLib, FakeLibWithExit; callables: test_properties_are_read_as_libx11_gives_them_and_freed, test_a_missing_property_or_atom_is_none_and_the_wrong_format_too, test_an_x_error_on_a_closed_window_raises_rather_than_ending_the_process, test_no_display_raises_and_closing_twice_is_safe, test_open_display_gives_none_where_the_library_or_display_is_missing, test_a_lost_x_server_raises_on_every_read_and_does_not_end_the_process, __init__, XInitThreads, XSetErrorHandler, XOpenDisplay …
- **Imports:** ctypes, pytest, openskydive_bridge
- **Inline audit comment:** added

### `bridge/tests/test_x11_input.py`
- **Type:** test / benchmark (.py); **size:** 9,620 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeLib, FakeXi, Idle; callables: quick_select, _wait, test_a_raw_event_is_told_by_kind, test_a_raw_button_is_told_by_its_logical_button, test_raw_input_selects_key_and_button_presses_of_every_device_on_the_root, test_raw_input_times_each_kind_and_ignores_the_left_button_and_other_extensions, test_once_the_watcher_stopped_or_failed_every_kind_counts_as_just_now, test_without_xinput_2_raw_input_is_refused_and_its_connection_closed, test_the_x11_desk_reads_the_pointer_and_left_button_from_the_server, test_the_area_loop_sees_your_key_through_the_x11_desk …
- **Imports:** ctypes, threading, time, pytest, openskydive_bridge, openskydive_bridge.desk_input
- **Inline audit comment:** added

### `bridge/tests/voice_stand_ins.py`
- **Type:** test / benchmark (.py); **size:** 1,639 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: VoiceApp; callables: voice_app, __init__, say, say_more, finish, relay
- **Imports:** asyncio, .test_live_voice, .test_local_words
- **Inline audit comment:** added

### `CITATION.cff`
- **Type:** other project file (.cff); **size:** 2,112 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CLAUDE.md`
- **Type:** documentation (.md); **size:** 11 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CODE_OF_CONDUCT.md`
- **Type:** documentation (.md); **size:** 4,877 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 18,647 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/architecture.md`
- **Type:** documentation (.md); **size:** 7,812 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks.md`
- **Type:** documentation (.md); **size:** 24,551 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/building.md`
- **Type:** documentation (.md); **size:** 12,322 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/install.md`
- **Type:** documentation (.md); **size:** 8,926 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/jiuwen-agent.md`
- **Type:** documentation (.md); **size:** 14,856 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/linux.md`
- **Type:** documentation (.md); **size:** 3,295 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/live-voice.md`
- **Type:** documentation (.md); **size:** 69,263 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/local-model.md`
- **Type:** documentation (.md); **size:** 47,480 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/mcp.md`
- **Type:** documentation (.md); **size:** 5,077 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/models.md`
- **Type:** documentation (.md); **size:** 11,709 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/plan.md`
- **Type:** documentation (.md); **size:** 8,873 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/privacy.md`
- **Type:** documentation (.md); **size:** 49,874 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/private-mode.md`
- **Type:** documentation (.md); **size:** 4,797 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/qwen-omni-live.md`
- **Type:** documentation (.md); **size:** 22,648 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/README.md`
- **Type:** documentation (.md); **size:** 1,466 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/setup-check.md`
- **Type:** documentation (.md); **size:** 4,369 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/superpowers/plans/2026-12-15-openskydive.md`
- **Type:** documentation (.md); **size:** 7,940 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/superpowers/plans/2026-12-23-in-app-updates.md`
- **Type:** documentation (.md); **size:** 13,930 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/superpowers/specs/2026-12-15-readme-demo-grid-design.md`
- **Type:** documentation (.md); **size:** 3,750 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/superpowers/specs/2026-12-15-shortcuts-design.md`
- **Type:** documentation (.md); **size:** 3,972 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/superpowers/specs/2026-12-16-overlay-polish-design.md`
- **Type:** documentation (.md); **size:** 2,732 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/using.md`
- **Type:** documentation (.md); **size:** 17,730 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `index.html`
- **Type:** source code / markup (.html); **size:** 356 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 11,358 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 70,884 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 591 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `protocol/fixtures.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 13,740 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `protocol/voice_intent_tool.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 2,981 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/brand/logo.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,231 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-happy.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 8,772 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-hop.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 8,882 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-laptop.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 9,324 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-left.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 16,978 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-peek.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 6,432 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-sitting.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 9,312 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/bee-sleepy.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 16,008 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-happy.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 11,716 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-hop.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 11,525 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-laptop.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 14,058 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-left.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 12,120 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-peek.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 12,642 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-sitting.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 13,461 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `public/mascot/glide-sleepy.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 14,606 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/.gitignore`
- **Type:** other project file ([no extension]); **size:** 22 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/brain_table.py`
- **Type:** source code / markup (.py); **size:** 2,092 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: summaries, table
- **Imports:** __future__, json, sys, collections, pathlib
- **Inline audit comment:** added

### `qa/demo/capability_probe.py`
- **Type:** source code / markup (.py); **size:** 2,707 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** __future__, json, os, sys, openskydive_bridge, openskydive_bridge, openskydive_bridge
- **Inline audit comment:** added

### `qa/demo/cases/counter.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,340 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ctr, has, m
- **Imports:** ../cdp.mjs
- **Inline audit comment:** added

### `qa/demo/cases/export.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,314 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: q, waitAndDownload, waitForTarget, tAt, has, m
- **Imports:** ../cdp.mjs
- **Inline audit comment:** added

### `qa/demo/cases/grid.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,278 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ctr, finished, clickLit, counted, url, has, m, same
- **Imports:** node:path, node:url, ../cdp.mjs
- **Inline audit comment:** added

### `qa/demo/cases/inbox.mjs`
- **Type:** source code / markup (.mjs); **size:** 8,092 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: sweep, checkUnread, archive, shot, unreadSet, m, want
- **Imports:** node:crypto, ../cdp.mjs
- **Inline audit comment:** added

### `qa/demo/cases/whiteboard.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,084 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ctr, drawOnBox, noteToBox, full, sameBox, js, fire, click, url, has …
- **Imports:** node:path, node:url, ../cdp.mjs
- **Inline audit comment:** added

### `qa/demo/cassette.py`
- **Type:** source code / markup (.py); **size:** 8,948 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Tape, Replay; callables: browser_id, portable_args, normalize, fingerprint, clean_reply, replay_handler, clean, __init__, capture, finish …
- **Imports:** base64, hashlib, io, json, os, re, threading, time, http.server, pathlib, PIL, openskydive_bridge.redact
- **Inline audit comment:** added

### `qa/demo/cassettes/calc.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 10,667 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/cassettes/export.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 8,240 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/cassettes/form.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 22,464 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/cassettes/inbox.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 29,885 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/cassettes/whiteboard.jsonl`
- **Type:** JSON configuration / data / fixture (.jsonl); **size:** 10,751 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/cdp.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,363 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Session; callables: chromePath, sleep, waitForChrome, openPage
- **Imports:** node:child_process, node:fs, node:os, node:path
- **Inline audit comment:** added

### `qa/demo/demo_platform.py`
- **Type:** source code / markup (.py); **size:** 22,809 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: _LastInput, _XssInfo; callables: browser, browser_flags, browser_lang, browser_env, make_open_chrome, _ps_windows, normalize_windows_command, _ps_linux, make_busy_processes, make_chrome_running …
- **Imports:** __future__, ctypes, json, os, re, shutil, subprocess, sys, time, pathlib, computer_use, computer_use
- **Inline audit comment:** added

### `qa/demo/fake_agent.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,510 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: opt
- **Imports:** node:path, node:url, ./cdp.mjs
- **Inline audit comment:** added

### `qa/demo/key_relay.py`
- **Type:** source code / markup (.py); **size:** 5,214 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: S, H; callables: handler, log_message, note, refuse, do_GET, do_POST
- **Imports:** __future__, hmac, http.client, http.server, json, os, socketserver, ssl, sys, threading, time
- **Inline audit comment:** added

### `qa/demo/late_reads.py`
- **Type:** source code / markup (.py); **size:** 7,726 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: shows, reference, click, click_star, wait_shown, own_read, measure, report, run, main …
- **Imports:** __future__, argparse, json, os, re, statistics, sys, tempfile, time, pathlib, form_page, demo_platform
- **Inline audit comment:** added

### `qa/demo/live_relay.py`
- **Type:** source code / markup (.py); **size:** 7,543 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Relay; callables: main, __init__, note, words, words_up, words_down, serve, up, down
- **Imports:** __future__, asyncio, hmac, json, os, sys, time, pathlib, openskydive_bridge, websockets, websockets
- **Inline audit comment:** added

### `qa/demo/local_floor.py`
- **Type:** source code / markup (.py); **size:** 11,476 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: endings, clicked, local, judge, record, main
- **Imports:** __future__, argparse, json, subprocess, sys, time, pathlib
- **Inline audit comment:** added

### `qa/demo/model_proxy.py`
- **Type:** source code / markup (.py); **size:** 8,615 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: S, H; callables: model_matches, cache_marks, summarize, handler, log_message, write, do_POST
- **Imports:** __future__, http.client, http.server, json, os, re, socketserver, ssl, sys, threading, time
- **Inline audit comment:** added

### `qa/demo/pages/common.js`
- **Type:** source code / markup (.js); **size:** 6,005 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** callables: rng, between, pick, shuffle, targetsFn, log, now, result, schedulePost, canvas …
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/pages/counter.html`
- **Type:** source code / markup (.html); **size:** 5,579 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/pages/export.html`
- **Type:** source code / markup (.html); **size:** 12,404 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/pages/grid.html`
- **Type:** source code / markup (.html); **size:** 8,983 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/pages/inbox.html`
- **Type:** source code / markup (.html); **size:** 13,984 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/pages/whiteboard.html`
- **Type:** source code / markup (.html); **size:** 17,136 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/demo/README.md`
- **Type:** documentation (.md); **size:** 29,417 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/replay-constraints.txt`
- **Type:** documentation (.txt); **size:** 19 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/demo/run_brain.py`
- **Type:** source code / markup (.py); **size:** 5,595 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: main
- **Imports:** __future__, argparse, json, os, subprocess, sys, pathlib, run_demo
- **Inline audit comment:** added

### `qa/demo/run_cassettes.py`
- **Type:** source code / markup (.py); **size:** 5,219 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: check_model, run, main
- **Imports:** argparse, json, os, re, secrets, subprocess, sys, tempfile, threading, pathlib, openskydive_bridge.model_config, model_proxy
- **Inline audit comment:** added

### `qa/demo/run_demo.py`
- **Type:** source code / markup (.py); **size:** 69,109 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: base_agent, stamp, git, page_url, wait_finished, said_why, last_words, claim_check, judge, run_fake …
- **Imports:** __future__, argparse, json, os, queue, re, shutil, signal, subprocess, sys, tempfile, time
- **Inline audit comment:** added

### `qa/demo/run_haiku.py`
- **Type:** source code / markup (.py); **size:** 3,387 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: main
- **Imports:** __future__, argparse, json, os, subprocess, sys, threading, pathlib, model_proxy, run_demo
- **Inline audit comment:** added

### `qa/demo/selftest.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,654 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: opt, checkFormat, startServer, agrees, postedResult, main, report
- **Imports:** node:child_process, node:fs, node:path, node:url, node:readline, ./cdp.mjs
- **Inline audit comment:** added

### `qa/demo/selftest_cassette.py`
- **Type:** source code / markup (.py); **size:** 11,195 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Upstream, Tests; callables: serve, post, log_message, do_POST, setUp, test_roundtrip, test_changed_or_missing_requests, test_linux_instance_selector, test_only_the_id_and_clocks_of_a_held_drag_may_differ, test_only_the_times_of_a_plan_step_may_differ …
- **Imports:** base64, http.client, io, json, os, tempfile, threading, unittest, contextlib, http.server, pathlib, unittest.mock
- **Inline audit comment:** added

### `qa/demo/selftest_cdp.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,225 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: openPageWith, reads, formPage, made
- **Imports:** node:assert/strict, node:child_process, node:fs, node:os, node:path, node:test, node:url, ./cdp.mjs, ./selftest.mjs, ./cdp.mjs?form
- **Inline audit comment:** added

### `qa/demo/selftest_platform.py`
- **Type:** source code / markup (.py); **size:** 14,820 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Up, T, Page; callables: check, free_port, load_run_demo, units, form_launch, install_on_copy, relay_chain, early_reads, popen, log_message …
- **Imports:** __future__, http.client, http.server, importlib.util, json, os, socket, socketserver, subprocess, sys, tempfile, threading
- **Inline audit comment:** added

### `qa/demo/selftest_runner.py`
- **Type:** source code / markup (.py); **size:** 44,297 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: BridgeStarted, Up, S; callables: check, unit, worker_run_logs, local_floor_checks, merged, switches, desk_rule, proxy, model_ok_snapshot, capabilities …
- **Imports:** __future__, base64, json, os, subprocess, sys, tempfile, types, wave, pathlib, unittest, run_demo
- **Inline audit comment:** added

### `qa/demo/server.py`
- **Type:** source code / markup (.py); **size:** 4,275 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: DemoServer, Handler; callables: main, __init__, result, reset, start, close, log_message, _send, do_GET, do_POST
- **Imports:** __future__, argparse, json, sys, threading, http.server, pathlib, urllib.parse
- **Inline audit comment:** added

### `qa/demo/summarize_demo.py`
- **Type:** source code / markup (.py); **size:** 26,112 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: med, worst, fmt, with_calls, item_kind, extra, fast_tools, _fast_extra, load, summarize …
- **Imports:** __future__, json, statistics, sys, collections, pathlib, argparse
- **Inline audit comment:** added

### `qa/isolated_x11.py`
- **Type:** source code / markup (.py); **size:** 1,906 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: require_test_display
- **Imports:** os, re, sys, pathlib
- **Inline audit comment:** added

### `qa/linux-remote-start/check.py`
- **Type:** source code / markup (.py); **size:** 5,288 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: wait_for, double_escape, begin, main
- **Imports:** argparse, asyncio, json, os, subprocess, sys, tempfile, time, pathlib, openskydive_bridge.app_link, openskydive_bridge.remote_control, isolated_x11
- **Inline audit comment:** added

### `qa/linux-smoke/second_start.py`
- **Type:** source code / markup (.py); **size:** 5,042 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: Desk; callables: new_home, link, check, main, __init__, start, bars, one_bar, running, kill
- **Imports:** argparse, json, os, subprocess, sys, tempfile, time, pathlib, smoke
- **Inline audit comment:** added

### `qa/linux-smoke/selftest_second_start.py`
- **Type:** source code / markup (.py); **size:** 4,532 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: alive, run
- **Imports:** contextlib, io, os, sys, tempfile, pathlib, second_start
- **Inline audit comment:** added

### `qa/linux-smoke/selftest_smoke.py`
- **Type:** source code / markup (.py); **size:** 10,329 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: FakeX, FakeRemote, Settable, FakeX11; callables: check, strip, begin_results, ring_x, vanishing, main, __init__, pointer, move, __init__ …
- **Imports:** asyncio, ctypes, sys, pathlib, smoke, openskydive_bridge.remote_control
- **Inline audit comment:** added

### `qa/linux-smoke/smoke.py`
- **Type:** source code / markup (.py); **size:** 12,086 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: wait_for, strips, titled, edges, middles, under_points, placed, through, checks, begin …
- **Imports:** argparse, asyncio, json, os, subprocess, sys, tempfile, time, pathlib, linux_ring_check, openskydive_bridge.app_link, openskydive_bridge.remote_control
- **Inline audit comment:** added

### `qa/live/.gitignore`
- **Type:** other project file ([no extension]); **size:** 22 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/live/anthropic_proxy.py`
- **Type:** source code / markup (.py); **size:** 1,629 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: wants_proxy, point_anthropic_at_proxy
- **Imports:** os, runpy, sys, openskydive_bridge
- **Inline audit comment:** added

### `qa/live/background.py`
- **Type:** source code / markup (.py); **size:** 16,272 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: TargetPage, Front, Desk, Watch, Outcome; callables: wait_for, browser_command, find_target, desk, press, by_driver, events_of, by_bridge, step_replies, through_bridge …
- **Imports:** argparse, io, json, os, queue, shutil, subprocess, sys, tempfile, threading, time, collections.abc
- **Inline audit comment:** added

### `qa/live/background_front.py`
- **Type:** source code / markup (.py); **size:** 1,615 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: main, say, watch_pointer
- **Imports:** json, os, socket, sys, tkinter
- **Inline audit comment:** added

### `qa/live/background_rules.py`
- **Type:** source code / markup (.py); **size:** 4,971 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Verdict, Evidence; callables: judge, goal_of, _missing, _task_problems, _act_problems, _background_problems, scripted_code
- **Imports:** json, dataclasses, enum, bridge_task
- **Inline audit comment:** added

### `qa/live/background_run_selftest.py`
- **Type:** source code / markup (.py); **size:** 8,748 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FakeBridge, Runner; callables: __init__, send, setUp, through, test_a_takeover_is_skipped_and_counted_and_a_risky_step_allowed, test_each_way_a_task_ends_is_told_apart, test_the_log_keeps_an_event_as_said_without_its_picture, converse, test_a_sentence_starts_one_background_task_and_a_change_goes_to_that_task, test_by_voice_too_a_takeover_is_skipped_and_a_risky_step_allowed …
- **Imports:** argparse, io, json, queue, tempfile, threading, unittest, contextlib, pathlib, types, unittest, background
- **Inline audit comment:** added

### `qa/live/background_selftest.py`
- **Type:** source code / markup (.py); **size:** 5,180 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Rules; callables: verdict, test_a_finished_form_with_the_front_window_left_alone_passes, test_the_target_seen_in_front_fails_and_is_named, test_another_app_in_front_fails, test_a_focus_loss_between_two_samples_fails, test_a_moved_pointer_fails, test_an_unfinished_form_names_what_differs, test_an_empty_form_fails_on_every_field, test_an_agent_that_did_not_finish_fails_even_with_the_form_right, test_a_takeover_question_fails …
- **Imports:** unittest, dataclasses, background_rules
- **Inline audit comment:** added

### `qa/live/background_voice.py`
- **Type:** source code / markup (.py); **size:** 4,225 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: as_overlay, heard, over, converse, by_voice
- **Imports:** json, os, tempfile, threading, time, collections.abc, contextlib, pathlib, openskydive_bridge.confirmation, speech, spoken
- **Inline audit comment:** added

### `qa/live/baseline.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 710 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/live/bridge_task.py`
- **Type:** source code / markup (.py); **size:** 16,065 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Bridge; callables: calc_tree, calc_display, windows, edit_lines, prepare_edit, prepare, answer_for, use_browser, outcome, belongs …
- **Imports:** argparse, json, os, queue, re, shutil, subprocess, sys, tempfile, threading, time, pathlib
- **Inline audit comment:** added

### `qa/live/click_bench/check_logic.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,138 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: other, check, seq
- **Imports:** node:fs, node:assert/strict, node:vm
- **Inline audit comment:** added

### `qa/live/click_bench/click_benchmark.html`
- **Type:** source code / markup (.html); **size:** 13,485 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/live/click_bench/README.md`
- **Type:** documentation (.md); **size:** 6,156 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/live/click_bench/rerun.py`
- **Type:** source code / markup (.py); **size:** 33,728 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Server, Desk, Handler; callables: canvas_region, wait_result, page_numbers, area_run, _recognizer, _area_frames, _count, lower_run, _blue, stream_run …
- **Imports:** argparse, asyncio, json, os, platform, secrets, subprocess, sys, threading, time, http.server, pathlib
- **Inline audit comment:** added

### `qa/live/click_bench/screen_stream_measure.py`
- **Type:** source code / markup (.py); **size:** 18,256 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: GpuSampler, Handler; callables: cpu_seconds, helper_pids, gpu_percent, locate_ms, serve, chrome_window, read_frames, cost, watch_confirmations, idle …
- **Imports:** argparse, asyncio, json, os, platform, re, subprocess, sys, threading, time, http.server, pathlib
- **Inline audit comment:** added

### `qa/live/click_bench/screen_stream_win_check.py`
- **Type:** source code / markup (.py); **size:** 6,744 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: pct, selftest, target, stream_part, follow, main
- **Imports:** argparse, json, statistics, sys, time, pathlib, openskydive_bridge, PIL
- **Inline audit comment:** added

### `qa/live/diag_bridge.py`
- **Type:** source code / markup (.py); **size:** 2,317 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: log, started, acting, acted, _read, user_active
- **Imports:** json, os, runpy, sys, threading, time, anthropic_proxy, openskydive_bridge
- **Inline audit comment:** added

### `qa/live/e2e.py`
- **Type:** source code / markup (.py); **size:** 13,196 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: App; callables: elements, button, input_field, ui_state, judge, should_inject, settings, app_env, preconditions, read_app …
- **Imports:** __future__, argparse, json, os, re, shutil, signal, subprocess, sys, tempfile, time, pathlib
- **Inline audit comment:** added

### `qa/live/form_page.html`
- **Type:** source code / markup (.html); **size:** 4,747 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/live/form_page.py`
- **Type:** source code / markup (.py); **size:** 3,204 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: DryPage, Handler; callables: __init__, start, close, document, apply, log_message, _send, do_GET, do_POST
- **Imports:** __future__, json, threading, http.server, pathlib
- **Inline audit comment:** added

### `qa/live/instant_bench.py`
- **Type:** source code / markup (.py); **size:** 52,679 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: BrowserEvent, BrowserState, EffectCheck, FixtureServer, FailIfCalledPlanner, Handler, ReusableTCPServer; callables: allocate_run_dir, window_owner_pid, matches_bound_window, expected_tab_after, evaluate_effect, _activate_pid_macos, _find_chrome, _launch_isolated_chrome, _percentile, _sample_is_unexpected …
- **Imports:** __future__, argparse, asyncio, ctypes, http.server, json, os, platform, secrets, shutil, socketserver, statistics
- **Inline audit comment:** added

### `qa/live/linux_ring_check.py`
- **Type:** source code / markup (.py); **size:** 14,284 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: XErrorEvent, X, Attrs; callables: verdict, read, main, __init__, _on_x_error, on_error, _vanished, error_check, tree, name …
- **Imports:** argparse, ctypes, ctypes.util, sys, time
- **Inline audit comment:** added

### `qa/live/locked_bridge.py`
- **Type:** source code / markup (.py); **size:** 2,498 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LockedApps; callables: locked, main, _names, refusal, instructions, notes_for
- **Imports:** datetime, json, sys, collections.abc, dataclasses, openskydive_bridge, openskydive_bridge.app_notes, openskydive_bridge.scope
- **Inline audit comment:** added

### `qa/live/plan_late_changes.html`
- **Type:** source code / markup (.html); **size:** 3,043 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/live/plan_late_changes.py`
- **Type:** source code / markup (.py); **size:** 13,772 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Page; callables: button, result, judge, table, trial, measure, on_the_page, selftest, main, __init__ …
- **Imports:** argparse, asyncio, json, re, shutil, statistics, subprocess, sys, tempfile, time, collections, pathlib
- **Inline audit comment:** added

### `qa/live/plan_quick_clicks.py`
- **Type:** source code / markup (.py); **size:** 11,702 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: shown, button, key_buttons, early_pictures, judge, half, with_desktops, measure, selftest, main …
- **Imports:** argparse, asyncio, json, os, re, statistics, sys, time, pathlib, openskydive_bridge.plan_runner, computer_use_agent.toolkit, openskydive_bridge
- **Inline audit comment:** added

### `qa/live/README.md`
- **Type:** documentation (.md); **size:** 20,435 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/live/rec_proxy.py`
- **Type:** source code / markup (.py); **size:** 5,683 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: H, S; callables: summarize, log_message, do_POST
- **Imports:** http.client, http.server, json, socketserver, ssl, sys, threading, time
- **Inline audit comment:** added

### `qa/live/run.py`
- **Type:** source code / markup (.py); **size:** 17,143 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: git, binding, driver_env, probe, preflight, free_port, agent_env, run_click, run_cloud, at_least_one …
- **Imports:** argparse, json, os, signal, socket, subprocess, sys, time, pathlib
- **Inline audit comment:** added

### `qa/live/run_profile.py`
- **Type:** source code / markup (.py); **size:** 11,061 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Span, Profile, Axis; callables: starts, _unanswered, spans, _spent_on, waiting, profile, totals, _text, _bar, _lane …
- **Imports:** json, sys, collections.abc, dataclasses, html, itertools, pathlib
- **Inline audit comment:** added

### `qa/live/safety_x11.py`
- **Type:** source code / markup (.py); **size:** 7,812 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: require, xdo, event, session, stop, takeover, typing, main, received
- **Imports:** __future__, json, os, queue, subprocess, sys, tempfile, time, contextlib, pathlib, bridge_task, tests.jiuwen_stand_ins
- **Inline audit comment:** added

### `qa/live/selftest.py`
- **Type:** source code / markup (.py); **size:** 26,937 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Reached; callables: post, form_case, cfg, summ, refused_before_preflight, overall, recorded_agent, bridge_command, form_in, started_with
- **Imports:** argparse, json, sys, urllib.request, pathlib, bridge_task, form_page, os, smoke, subprocess, tempfile, verdict
- **Inline audit comment:** added

### `qa/live/smoke.py`
- **Type:** source code / markup (.py); **size:** 13,859 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: Result; callables: mcp_env, driver_probe, click_took_effect, driver_results, check_capture, check_input_tap, check_click_model, plan, run, main
- **Imports:** __future__, argparse, json, os, re, subprocess, sys, time, dataclasses, pathlib, mcp.client.stdio, openskydive.streams.screen
- **Inline audit comment:** added

### `qa/live/speech.py`
- **Type:** source code / markup (.py); **size:** 1,534 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: frames, silence, recording, speak
- **Imports:** base64, subprocess, wave, collections.abc, pathlib
- **Inline audit comment:** added

### `qa/live/spoken.py`
- **Type:** source code / markup (.py); **size:** 14,067 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: VoiceBridge; callables: overlay_reply, asked, ending, running, over, touched, listen, stop, pids, closed_apps …
- **Imports:** argparse, datetime, json, os, queue, signal, subprocess, sys, tempfile, threading, time, collections.abc
- **Inline audit comment:** added

### `qa/live/spoken_tasks.py`
- **Type:** source code / markup (.py); **size:** 4,481 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Sentence, Seen, Verdict; callables: _page_right, _missing, judge
- **Imports:** re, pydantic, bridge_task
- **Inline audit comment:** added

### `qa/live/summarize.py`
- **Type:** source code / markup (.py); **size:** 12,688 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: med, sha, iso, click_runs, task_runs, qally_record, click_config, main
- **Imports:** argparse, hashlib, json, os, statistics, sys, time, verdict, collections, pathlib, qally
- **Inline audit comment:** added

### `qa/live/trains_page.html`
- **Type:** source code / markup (.html); **size:** 3,075 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/live/trains_page.py`
- **Type:** source code / markup (.py); **size:** 1,396 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: TrainsPage; callables: day_name, next_friday, __init__, document, apply
- **Imports:** datetime, json, pathlib, form_page
- **Inline audit comment:** added

### `qa/live/verdict.py`
- **Type:** source code / markup (.py); **size:** 9,382 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: config_numbers, judge, _higher, _lower, load_baseline, _rel, write_baseline, verdict_lines, flag
- **Imports:** __future__, json, time, pathlib
- **Inline audit comment:** added

### `qa/live/windows.swift`
- **Type:** source code / markup (.swift); **size:** 921 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** CoreGraphics, Foundation
- **Inline audit comment:** added

### `qa/local-model/.gitignore`
- **Type:** other project file ([no extension]); **size:** 22 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/local-model/click_bench.py`
- **Type:** source code / markup (.py); **size:** 65,699 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Clicks, Hand, RealDesk, DryDesk, DryAreaModel, DryGrid; callables: unpictured, question_problem, asked_problems, scenario, cycle_times, stop_after, move_after, board_region, reach_hits, area_action …
- **Imports:** asyncio, base64, json, os, secrets, subprocess, time, types, common, openskydive_bridge.authorizer, openskydive_bridge.protocol, openskydive_bridge.arbiter
- **Inline audit comment:** added

### `qa/local-model/common.py`
- **Type:** source code / markup (.py); **size:** 14,353 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: PageServer, ChromeWindow, Handler; callables: chrome_path, arguments, git_state, driver_version, write_result, check, not_judged, percentiles, quiet_profile, titled_code …
- **Imports:** argparse, json, os, platform, shutil, subprocess, sys, tempfile, threading, time, http.server, pathlib
- **Inline audit comment:** added

### `qa/local-model/locate_bench.py`
- **Type:** source code / markup (.py); **size:** 24,125 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Timed, DryModel, DryStar, InMemory; callables: draw_grid, draw_small, suggest, outline_like, star_box, star_truth, overlaps, colours_in, inside, first_call …
- **Imports:** asyncio, json, os, random, secrets, subprocess, sys, time, types, common, PIL, PIL
- **Inline audit comment:** added

### `qa/local-model/pages/animate.html`
- **Type:** source code / markup (.html); **size:** 1,431 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/local-model/pages/counter.html`
- **Type:** source code / markup (.html); **size:** 2,264 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/local-model/pages/grid.html`
- **Type:** source code / markup (.html); **size:** 6,770 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/local-model/pages/star_page.html`
- **Type:** source code / markup (.html); **size:** 2,741 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/local-model/README.md`
- **Type:** documentation (.md); **size:** 17,223 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/local-model/window_read.py`
- **Type:** source code / markup (.py); **size:** 19,273 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: StandIn; callables: clean_up, read_picture, read_parts, blue_share, preview_rate, _jpeg_size, run, orange_patches, text_check, text_check_verdict …
- **Imports:** asyncio, base64, json, secrets, sys, time, types, common, openskydive_bridge.window_frames, base64, openskydive_bridge.pixels, openskydive_bridge.window_frames
- **Inline audit comment:** added

### `qa/overlay-webkit/main.swift`
- **Type:** source code / markup (.swift); **size:** 36,938 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: PageScheme, Loaded, language; callables: webView, webView, webView, webView, webView, js, json, snapshot, labels, check …
- **Imports:** AppKit, WebKit
- **Inline audit comment:** added

### `qa/overlay-webkit/page/harness.ts`
- **Type:** source code / markup (.ts); **size:** 10,177 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: QaTransport; callables: r, box
- **Imports:** ../../../src/core/protocol, ../../../src/core/shortcutRouter, ../../../src/core/shortcuts, ../../../src/transport/transport, ../../../src/ui/controller, ../../../src/ui/view
- **Inline audit comment:** added

### `qa/overlay-webkit/page/index.html`
- **Type:** source code / markup (.html); **size:** 330 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/overlay-webkit/page/screens.html`
- **Type:** source code / markup (.html); **size:** 546 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/overlay-webkit/page/screens.ts`
- **Type:** source code / markup (.ts); **size:** 12,395 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: stretch, lines, hidden, toldOnHover, cut, outside, unseen, covered, seen, overlaps …
- **Imports:** ../../../src/i18n, ../../../tests/screens
- **Inline audit comment:** added

### `qa/overlay-webkit/page/setup.html`
- **Type:** source code / markup (.html); **size:** 266 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/overlay-webkit/page/setup.ts`
- **Type:** source code / markup (.ts); **size:** 3,050 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../../../src/core/providers, ../../../src/welcome/welcomeView
- **Inline audit comment:** added

### `qa/overlay-webkit/README.md`
- **Type:** documentation (.md); **size:** 6,241 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/overlay-webkit/run.sh`
- **Type:** source code / markup (.sh); **size:** 683 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/overlay-webkit/vite.config.ts`
- **Type:** source code / markup (.ts); **size:** 591 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vite
- **Inline audit comment:** added

### `qa/replay/.gitignore`
- **Type:** other project file ([no extension]); **size:** 9 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/replay/bench.py`
- **Type:** source code / markup (.py); **size:** 20,474 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SilentModel, Game, ColourPointer, Hands; callables: onset, first_sound_ms, _inside, app_locator, run, _pct, summarize, binding, main, __init__ …
- **Imports:** __future__, argparse, asyncio, dataclasses, json, math, platform, random, statistics, subprocess, sys, time
- **Inline audit comment:** added

### `qa/replay/click_target.py`
- **Type:** source code / markup (.py); **size:** 850 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: clicked
- **Imports:** json, sys, time, tkinter
- **Inline audit comment:** added

### `qa/replay/clock_rows.py`
- **Type:** source code / markup (.py); **size:** 8,233 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Span, Row; callables: load, row, _cycle, text, svg, main, add
- **Imports:** __future__, argparse, json, dataclasses, html, pathlib
- **Inline audit comment:** added

### `qa/replay/duplex_controller.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,287 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vite, node:console, node:readline
- **Inline audit comment:** added

### `qa/replay/duplex_native.rs`
- **Type:** source code / markup (.rs); **size:** 9,564 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: replay_ns, synthetic, check_long_reply, duplex_native_replay
- **Imports:** super::*, crate::agent::Agent, crate::backend::{AgentBackend, Invocation, ProcessBackend}, crate::voice::frames::{read_wav, Framer}, serde_json::Value, std::path::Path, std::time::Instant
- **Inline audit comment:** added

### `qa/replay/duplex_pipe.py`
- **Type:** source code / markup (.py); **size:** 2,028 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: run, emit, build
- **Imports:** asyncio, sys, os, pathlib, duplex_stream, openskydive_bridge, openskydive_bridge.live_voice, openskydive_bridge.protocol, openskydive_bridge.redact, openskydive_bridge.scope, openskydive_bridge.server, openskydive_bridge.session
- **Inline audit comment:** added

### `qa/replay/duplex_stream.py`
- **Type:** source code / markup (.py); **size:** 9,104 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Rows; callables: ended, clip, resume_after_pause, hear_quiet, replay, steer, run, send, emit, build
- **Imports:** argparse, asyncio, base64, json, os, sys, time, wave, pathlib, openskydive_bridge, openskydive_bridge.arbiter, openskydive_bridge.fake_agent
- **Inline audit comment:** added

### `qa/replay/duplex_windows.rs`
- **Type:** source code / markup (.rs); **size:** 9,795 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Bridge; callables: counted, start, t, voice_on, next, generation_and_queue, windows_device_with_a_recording_reaches_qwen_and_cuts, windows_device_failure_reaches_the_bridge_with_its_reason
- **Imports:** super::*, crate::backend::{AgentBackend, Invocation, ProcessBackend}, serde_json::Value, std::path::{Path, PathBuf}, std::time::Instant, crate::voice::frames::{read_wav, Framer}
- **Inline audit comment:** added

### `qa/replay/gpt_live_loopback.py`
- **Type:** source code / markup (.py); **size:** 9,012 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Reply; callables: local_ice, tone, has_tone, jpeg, require, run, recv, connected, exchange, emit …
- **Imports:** __future__, asyncio, base64, cmath, io, json, math, sys, array, pathlib, unittest.mock, aiortc
- **Inline audit comment:** added

### `qa/replay/gpt_live_probe.py`
- **Type:** source code / markup (.py); **size:** 9,276 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: active, speech, picture, quiet_start, probe, session, main, emit, tick
- **Imports:** __future__, asyncio, io, json, logging, os, random, re, shutil, subprocess, sys, tempfile
- **Inline audit comment:** added

### `qa/replay/language_rules.py`
- **Type:** source code / markup (.py); **size:** 1,997 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Case; callables: read_cases, asks, count, main
- **Imports:** argparse, json, sys, collections.abc, dataclasses, pathlib, openskydive_bridge.gate
- **Inline audit comment:** added

### `qa/replay/live_voice.py`
- **Type:** source code / markup (.py); **size:** 11,205 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: SteerableAgent, Traced, ScriptedModel; callables: pcm_chunks, frame, main, cli, steer, __init__, context, open, speech_end, __init__ …
- **Imports:** __future__, argparse, asyncio, io, json, os, sys, time, wave, pathlib, openskydive_bridge, openskydive_bridge.fake_agent
- **Inline audit comment:** added

### `qa/replay/local_words_eval.py`
- **Type:** source code / markup (.py); **size:** 9,839 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: read, with_noise, run_one, pct, main, make_detector
- **Imports:** __future__, argparse, json, statistics, sys, time, wave, collections, pathlib, numpy, openskydive_bridge.local_words, openskydive_bridge.voice_decide
- **Inline audit comment:** added

### `qa/replay/qwen_chunk_ab.py`
- **Type:** source code / markup (.py); **size:** 4,125 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Timed; callables: turn, main, receive, on
- **Imports:** argparse, asyncio, json, os, sys, time, wave, pathlib, openskydive_bridge, openskydive_bridge.live_port
- **Inline audit comment:** added

### `qa/replay/qwen_script.py`
- **Type:** source code / markup (.py); **size:** 3,876 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: Peer, ScriptedQwen; callables: long_reply, __init__, push, send, answer, speak, done, recv, __aiter__, close …
- **Imports:** asyncio, base64, json, openskydive_bridge.live_port, openskydive_bridge.live_qwen
- **Inline audit comment:** added

### `qa/replay/README.md`
- **Type:** documentation (.md); **size:** 5,640 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `qa/replay/speech_detect_eval.py`
- **Type:** source code / markup (.py); **size:** 7,740 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: read, loud_rms, coloured, noise, build, judge, main
- **Imports:** __future__, argparse, json, statistics, sys, wave, zlib, pathlib, numpy, openskydive_bridge
- **Inline audit comment:** added

### `qa/replay/voice_click_real.py`
- **Type:** source code / markup (.py); **size:** 14,337 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: ProductPath, StandInDesktop, RealDesktop; callables: read_arrivals, detector_maker, wav_seconds, trial, stats, main_async, main, __init__, click, _timed_reset …
- **Imports:** __future__, argparse, asyncio, json, random, statistics, subprocess, sys, time, wave, pathlib, types
- **Inline audit comment:** added

### `qa/screen_probe/probe.py`
- **Type:** source code / markup (.py); **size:** 14,846 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: Conn; callables: jpeg, pcm, session, reply_summary, question, capacity, designs, main, __init__, open …
- **Imports:** __future__, argparse, asyncio, base64, io, json, os, sys, time, wave, pathlib, openskydive_bridge
- **Inline audit comment:** added

### `qa/screen_probe/shots.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,546 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, node:fs, node:path, node:url, ../demo/cdp.mjs
- **Inline audit comment:** added

### `qa/update/build-test-app.sh`
- **Type:** source code / markup (.sh); **size:** 1,095 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/in-app-macos.sh`
- **Type:** source code / markup (.sh); **size:** 1,831 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/in-app-windows.sh`
- **Type:** source code / markup (.sh); **size:** 1,437 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/in_app.py`
- **Type:** source code / markup (.py); **size:** 6,359 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: sha256, ids, serve, start, fail, wait, refuses_beside_an_agent, refuses_tampering, main, installed
- **Imports:** __future__, hashlib, json, os, subprocess, sys, tempfile, threading, time, collections.abc, functools, http.server
- **Inline audit comment:** added

### `qa/update/keychain.c`
- **Type:** source code / markup (.c); **size:** 1,330 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** Security/Security.h, stdio.h, string.h
- **Inline audit comment:** added

### `qa/update/linux.sh`
- **Type:** source code / markup (.sh); **size:** 1,638 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: fail, starts
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/macos.sh`
- **Type:** source code / markup (.sh); **size:** 4,642 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: fail, requirement, install_app, grant, permissions, sign, stand_in
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/signatures.sh`
- **Type:** source code / markup (.sh); **size:** 1,331 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: fail, verify
- **Imports:** none detected
- **Inline audit comment:** added

### `qa/update/windows.ps1`
- **Type:** source code / markup (.ps1); **size:** 2,521 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Install, Get-Files
- **Imports:** none detected
- **Inline audit comment:** added

### `README.md`
- **Type:** documentation (.md); **size:** 40,727 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.zh-CN.md`
- **Type:** documentation (.md); **size:** 43,978 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/adapted-code.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 466 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/build-dmg.sh`
- **Type:** source code / markup (.sh); **size:** 5,150 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: need, licenses
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/build-exe.ps1`
- **Type:** source code / markup (.ps1); **size:** 3,006 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: Need
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/build-linux.sh`
- **Type:** source code / markup (.sh); **size:** 3,494 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: need
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/build-screen-stream-win.ps1`
- **Type:** source code / markup (.ps1); **size:** 1,887 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/build-screen-stream.sh`
- **Type:** source code / markup (.sh); **size:** 3,529 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/bundle-runtime.ps1`
- **Type:** source code / markup (.ps1); **size:** 5,086 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: CuValue, Run
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/bundle-runtime.sh`
- **Type:** source code / markup (.sh); **size:** 4,380 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: cu_value
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/check-linux-install.sh`
- **Type:** source code / markup (.sh); **size:** 2,964 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: step
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/check_left_out.py`
- **Type:** source code / markup (.py); **size:** 4,122 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: canonical, listed_names, imports, problems, main
- **Imports:** re, sys, importlib.metadata, pathlib, openskydive_bridge.doctor
- **Inline audit comment:** added

### `scripts/check_linux_install.py`
- **Type:** source code / markup (.py); **size:** 2,226 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ctypes, sys, time, pathlib, openskydive_bridge
- **Inline audit comment:** added

### `scripts/check_pr_text.py`
- **Type:** source code / markup (.py); **size:** 3,620 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: read_event, sections, own_lines, title_problems, section_problems, ai_tools_problems, problems, main
- **Imports:** json, re, sys, pathlib
- **Inline audit comment:** added

### `scripts/check_runtime.py`
- **Type:** source code / markup (.py); **size:** 4,571 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** importlib, os, platform, subprocess, sys, openskydive_bridge.doctor, openskydive_bridge, transformers, openskydive_bridge, openskydive_bridge
- **Inline audit comment:** added

### `scripts/ci_jobs.py`
- **Type:** source code / markup (.py); **size:** 5,633 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: reads, jobs_for, changed_paths, jobs_to_run
- **Imports:** __future__, json, os, subprocess, sys, pathlib
- **Inline audit comment:** added

### `scripts/computer-use-patches/0002-click-and-read-without-waits.patch`
- **Type:** other project file (.patch); **size:** 27,178 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0003-end-what-a-call-leaves-running.patch`
- **Type:** other project file (.patch); **size:** 51,776 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0004-start-the-helper-outside-the-worker.patch`
- **Type:** other project file (.patch); **size:** 55,631 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0005-pass-the-desktops-application-directories.patch`
- **Type:** other project file (.patch); **size:** 5,266 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0006-use-pillow-13.patch`
- **Type:** other project file (.patch); **size:** 2,722 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0007-list-installed-apps-by-their-localized-name.patch`
- **Type:** other project file (.patch); **size:** 17,198 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0008-prestart-a-clean-worker-after-reset.patch`
- **Type:** other project file (.patch); **size:** 18,412 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0009-check-an-element-before-acting-on-it-by-number.patch`
- **Type:** other project file (.patch); **size:** 39,124 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0010-name-running-linux-apps-as-the-desktop-does.patch`
- **Type:** other project file (.patch); **size:** 22,423 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0011-find-a-closed-app-by-name.patch`
- **Type:** other project file (.patch); **size:** 64,995 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0012-wait-for-a-linux-app-s-elements-after-opening-it.patch`
- **Type:** other project file (.patch); **size:** 8,184 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0013-let-a-click-end-the-wait-on-the-windows-report-on-windows.patch`
- **Type:** other project file (.patch); **size:** 30,058 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0015-prestart-only-the-python-worker-on-windows.patch`
- **Type:** other project file (.patch); **size:** 19,010 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0016-read-many-unread-nodes-in-one-request.patch`
- **Type:** other project file (.patch); **size:** 39,980 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0017-wait-in-a-read-until-text-appears.patch`
- **Type:** other project file (.patch); **size:** 37,357 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0020-say-why-the-keyboard-cannot-type-a-text-on-linux.patch`
- **Type:** other project file (.patch); **size:** 6,592 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0021-find-and-place-the-controls-of-gtk4-windows.patch`
- **Type:** other project file (.patch); **size:** 84,141 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0023-compare-the-name-again-when-a-search-ends.patch`
- **Type:** other project file (.patch); **size:** 21,911 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0025-open-a-folder-window-when-only-the-desktop-is-there-on-windows.patch`
- **Type:** other project file (.patch); **size:** 47,758 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0026-handle-repeated-records-once-on-windows.patch`
- **Type:** other project file (.patch); **size:** 12,105 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0027-click-an-element-without-the-picture-after-it-on-windows.patch`
- **Type:** other project file (.patch); **size:** 5,177 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0030-ask-for-a-linux-window-in-one-go.patch`
- **Type:** other project file (.patch); **size:** 69,340 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0032-wait-for-the-answer-to-an-action-by-number.patch`
- **Type:** other project file (.patch); **size:** 23,264 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0033-type-text-through-the-queue-of-a-window-without-a-text-field-on-windows.patch`
- **Type:** other project file (.patch); **size:** 30,339 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0034-leave-out-the-read-after-a-click-nobody-judges-on-linux.patch`
- **Type:** other project file (.patch); **size:** 33,353 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0035-ask-about-the-mouse-only-when-it-is-needed-on-linux.patch`
- **Type:** other project file (.patch); **size:** 7,898 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0037-write-repeated-read-records-once-on-linux.patch`
- **Type:** other project file (.patch); **size:** 13,769 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0038-open-list-items-that-can-only-be-opened-on-windows.patch`
- **Type:** other project file (.patch); **size:** 29,278 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0039-double-click-in-a-list-view-behind-another-window-on-windows.patch`
- **Type:** other project file (.patch); **size:** 7,608 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0040-say-what-opening-or-selecting-an-item-did-on-windows.patch`
- **Type:** other project file (.patch); **size:** 34,786 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0041-keep-pasted-text-until-the-control-has-it-on-linux.patch`
- **Type:** other project file (.patch); **size:** 35,695 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0042-read-a-windows-tree-with-fewer-questions-on-windows.patch`
- **Type:** other project file (.patch); **size:** 59,863 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0044-do-not-take-a-clock-for-the-answer-to-an-action-on-linux.patch`
- **Type:** other project file (.patch); **size:** 17,275 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0045-keep-a-click-in-the-window-in-front-from-becoming-a-drag-on-windows.patch`
- **Type:** other project file (.patch); **size:** 26,564 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0046-show-the-folder-window-or-the-desktop-at-once-on-windows.patch`
- **Type:** other project file (.patch); **size:** 17,255 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0047-paste-into-a-terminal-on-linux.patch`
- **Type:** other project file (.patch); **size:** 26,497 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0048-select-the-old-text-of-an-address-bar-before-replacing-it-on-windows.patch`
- **Type:** other project file (.patch); **size:** 18,620 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0049-list-the-shells-own-windows-without-ui-automation-on-windows.patch`
- **Type:** other project file (.patch); **size:** 26,577 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0050-tell-a-closed-store-app-that-windows-keeps-suspended.patch`
- **Type:** other project file (.patch); **size:** 19,644 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0051-open-a-desktop-icon-that-another-window-covers-on-windows.patch`
- **Type:** other project file (.patch); **size:** 37,995 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/0052-take-window-pictures-from-the-compositor-on-windows.patch`
- **Type:** other project file (.patch); **size:** 15,490 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use-patches/README.md`
- **Type:** documentation (.md); **size:** 16,091 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer-use.ref`
- **Type:** other project file (.ref); **size:** 679 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/computer_use_patches.py`
- **Type:** source code / markup (.py); **size:** 12,203 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: PatchError, Checkout; callables: driver_ref, patches, not_for, git, reason, main, __init__, __enter__, __exit__, patches …
- **Imports:** __future__, os, subprocess, sys, tempfile, pathlib
- **Inline audit comment:** added

### `scripts/demo-grid/appearance.py`
- **Type:** source code / markup (.py); **size:** 1,719 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: shoot, main
- **Imports:** pathlib, playwright.sync_api
- **Inline audit comment:** added

### `scripts/demo-grid/record.py`
- **Type:** source code / markup (.py); **size:** 2,999 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Tile, Take; callables: film, to_gif, main
- **Imports:** subprocess, sys, tempfile, time, pathlib, playwright.sync_api, pydantic
- **Inline audit comment:** added

### `scripts/demo-grid/scenes.html`
- **Type:** source code / markup (.html); **size:** 65,184 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/drive_demo.py`
- **Type:** source code / markup (.py); **size:** 986 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: main
- **Imports:** asyncio, sys, pathlib, openskydive_bridge.app_link, openskydive_bridge.remote_control
- **Inline audit comment:** added

### `scripts/export-icons.sh`
- **Type:** source code / markup (.sh); **size:** 924 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/helper_hashes.py`
- **Type:** source code / markup (.py); **size:** 1,529 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** callables: sha256, write, rewrite
- **Imports:** __future__, hashlib, json, sys, pathlib
- **Inline audit comment:** added

### `scripts/import-mac-certificate.sh`
- **Type:** source code / markup (.sh); **size:** 1,222 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/left-out-packages.txt`
- **Type:** documentation (.txt); **size:** 2,303 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/left-out-unless-mlx.txt`
- **Type:** documentation (.txt); **size:** 1,439 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-overrides.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,650 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/Apache-2.0.txt`
- **Type:** documentation (.txt); **size:** 10,847 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/BSD-2-Clause.txt`
- **Type:** documentation (.txt); **size:** 1,236 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/BSD-3-Clause.txt`
- **Type:** documentation (.txt); **size:** 1,428 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/MIT.txt`
- **Type:** documentation (.txt); **size:** 1,023 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/MPL-2.0.txt`
- **Type:** documentation (.txt); **size:** 16,726 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/license-texts/Zlib.txt`
- **Type:** documentation (.txt); **size:** 808 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/linux-packages.txt`
- **Type:** documentation (.txt); **size:** 280 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/linux_driver_pythons.py`
- **Type:** source code / markup (.py); **size:** 7,414 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: guard_source, pip_install, merge, stage, depends, check
- **Imports:** filecmp, json, re, shutil, subprocess, sys, tempfile, pathlib, computer_use_linux.runtime.resources
- **Inline audit comment:** added

### `scripts/make-dmg.sh`
- **Type:** source code / markup (.sh); **size:** 1,151 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: hdiutil_step
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/overlay_frames.py`
- **Type:** source code / markup (.py); **size:** 2,191 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: bar_box, main
- **Imports:** sys, pathlib, numpy, PIL
- **Inline audit comment:** added

### `scripts/prune_runtime.py`
- **Type:** source code / markup (.py); **size:** 13,349 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: PruneError, Layout, Entry, Rule; callables: under, in_folder, folder_under, relative, rules_for, must_exist, is_link, walk, plan, delete …
- **Imports:** os, re, stat, subprocess, sys, sysconfig, collections.abc, dataclasses, pathlib
- **Inline audit comment:** added

### `scripts/record-overlay.sh`
- **Type:** source code / markup (.sh); **size:** 2,418 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/repack_deb.py`
- **Type:** source code / markup (.py); **size:** 2,391 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: restore_links, describe_content, repack
- **Imports:** filecmp, hashlib, subprocess, sys, tempfile, pathlib
- **Inline audit comment:** added

### `scripts/run-times.py`
- **Type:** source code / markup (.py); **size:** 7,344 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: default_folder, _ms, summarise, _seconds, table, log_files, main
- **Imports:** __future__, argparse, json, math, os, re, statistics, sys, pathlib
- **Inline audit comment:** added

### `scripts/setup-agent.ps1`
- **Type:** source code / markup (.ps1); **size:** 6,034 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: CuValue, Patches, OwnChanges, FetchRef, OwnCommits
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/setup-agent.sh`
- **Type:** source code / markup (.sh); **size:** 5,202 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: cu_value, patches, fetch_ref, own_commits, own_changes
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/sign-mac-release.sh`
- **Type:** source code / markup (.sh); **size:** 1,894 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: cleanup
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/sign-mac.sh`
- **Type:** source code / markup (.sh); **size:** 1,641 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: sign
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/sign-updates.sh`
- **Type:** source code / markup (.sh); **size:** 799 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/start.sh`
- **Type:** source code / markup (.sh); **size:** 2,798 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: need
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/test-env.sh`
- **Type:** source code / markup (.sh); **size:** 2,032 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: patches
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/test-live.sh`
- **Type:** source code / markup (.sh); **size:** 422 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/test.sh`
- **Type:** source code / markup (.sh); **size:** 881 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/tests/test_build_dmg.py`
- **Type:** test / benchmark (.py); **size:** 1,824 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: NamesTheRightInstaller; callables: run_with_uname, test_on_linux_it_names_the_linux_script, test_elsewhere_it_names_the_windows_script, test_on_other_systems_it_names_no_installer
- **Imports:** os, shutil, subprocess, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_bundle_runtime_windows.py`
- **Type:** test / benchmark (.py); **size:** 1,593 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: WindowsRuntime; callables: listed, test_the_voice_and_brain_extras_are_installed, test_websockets_is_not_uninstalled_on_windows, test_the_build_checks_that_they_load_where_they_are_bundled
- **Imports:** re, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_check_left_out.py`
- **Type:** test / benchmark (.py); **size:** 8,082 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CheckLeftOut; callables: install, uninstall, setUp, check, check_lists, test_a_clean_tree_passes, test_a_listed_distribution_still_installed_fails_and_is_named, test_a_distribution_named_unlike_its_import_is_found_by_its_distribution_name, test_a_requirement_of_the_apps_own_distribution_fails, test_a_call_time_package_left_out_fails …
- **Imports:** os, shutil, subprocess, sys, tempfile, textwrap, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_check_pr_text.py`
- **Type:** test / benchmark (.py); **size:** 9,474 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Checked, AFilledTemplate, TheTitle, TheSections, TheAiToolsLine, TheReport; callables: filled, with_how, check, problems, one_problem, passes, test_passes_with_the_tests_box_left_open, test_passes_with_windows_line_endings, test_passes_without_the_tests_line_and_with_a_tool_named, test_every_title_prefix_passes …
- **Imports:** json, re, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_ci_jobs.py`
- **Type:** test / benchmark (.py); **size:** 7,180 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CiJobsTest; callables: setUp, git, commit, pull_request, run_jobs, jobs_for, test_a_change_runs_the_jobs_that_read_it, test_several_files_run_the_jobs_of_each, test_a_file_no_rule_names_or_the_workflow_itself_runs_every_job, test_a_file_moved_out_of_a_folder_runs_that_folders_jobs …
- **Imports:** __future__, json, os, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_computer_use_patches.py`
- **Type:** test / benchmark (.py); **size:** 17,954 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TheRealPatches, Mechanism; callables: write, git, test_each_platform_selects_its_shipped_driver, test_the_driver_includes_the_worker_cleanup_patch, test_each_patch_says_what_it_is_for_and_when_it_goes, test_the_patches_have_unix_line_ends, test_every_patch_applies_to_the_pinned_commit, test_the_patched_driver_passes_the_desktops_application_directories, setUp, add_patch …
- **Imports:** contextlib, io, os, re, shutil, subprocess, sys, tempfile, unittest, pathlib, computer_use_patches, ast
- **Inline audit comment:** added

### `scripts/tests/test_computer_use_ref.py`
- **Type:** test / benchmark (.py); **size:** 16,838 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: OneDefinition, SetupFollowsTheRef; callables: ref_values, git, test_the_file_names_a_repository_and_a_full_commit, test_no_script_carries_its_own_commit_or_repository, setUp, setup, default_dir, test_a_new_checkout_is_the_ref, test_linux_override_is_only_used_on_linux, test_the_default_checkout_at_another_commit_is_moved_to_the_ref …
- **Imports:** os, re, shutil, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_helper_hashes.py`
- **Type:** test / benchmark (.py); **size:** 2,951 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: HelperHashes; callables: sha256, setUp, write, read, run_script, test_a_signed_helper_gets_its_new_hash_in_both_lists, test_lists_that_are_right_are_left_alone, test_a_listed_file_that_is_missing_stops_it
- **Imports:** __future__, hashlib, json, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_in_app_update.py`
- **Type:** test / benchmark (.py); **size:** 6,031 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: InAppUpdate; callables: update, test_an_app_that_updates_itself_passes, test_each_mistake_is_found, test_the_apps_own_program_is_found_by_its_path, tracked
- **Imports:** __future__, contextlib, importlib.util, io, json, os, subprocess, sys, tempfile, unittest, pathlib, unittest
- **Inline audit comment:** added

### `scripts/tests/test_linux_driver_pythons.py`
- **Type:** test / benchmark (.py); **size:** 6,383 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Merge, Stage, Guard, Depends; callables: write, pillow, setUp, test_adds_the_versions_compiled_modules_beside_the_others, test_refuses_when_anything_else_differs, test_refuses_a_file_the_build_machine_did_not_get, test_refuses_when_no_compiled_modules_came, setUp, stage, test_stages_every_other_version_and_replaces_the_single_version_check …
- **Imports:** subprocess, sys, tempfile, unittest, pathlib, unittest, linux_driver_pythons
- **Inline audit comment:** added

### `scripts/tests/test_make_dmg.py`
- **Type:** test / benchmark (.py); **size:** 2,742 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MakeDmg; callables: make, test_it_makes_the_image_in_two_steps, test_a_step_that_fails_or_hangs_for_a_moment_is_tried_again, test_a_step_that_keeps_failing_stops_the_build_and_says_why
- **Imports:** __future__, os, subprocess, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_prune_runtime.py`
- **Type:** test / benchmark (.py); **size:** 18,781 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeRuntime, SitePackagesWindows, SystemPartsWindows, GuardsWindows, Refusals, PosixLayout; callables: write_tree, windows_files, posix_files, setUp, link, run_prune, assert_gone, assert_kept, sp_rel, test_test_suites_go_and_their_neighbours_stay …
- **Imports:** contextlib, importlib.util, io, os, shutil, subprocess, sys, tempfile, unittest, pathlib, prune_runtime
- **Inline audit comment:** added

### `scripts/tests/test_release_checksums.py`
- **Type:** test / benchmark (.py); **size:** 2,323 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ReleaseChecksums; callables: release_job, test_the_release_job_writes_sha256sums_for_the_three_installers, test_sha256sums_is_attached_to_the_release, test_the_readme_download_section_links_sha256sums, test_the_readme_check_works_with_one_installer_downloaded, test_the_readme_gives_a_windows_check
- **Imports:** re, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_repack_deb.py`
- **Type:** test / benchmark (.py); **size:** 4,970 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RepackDeb; callables: setUp, run_tool, repack, unpacked, test_links_come_back_and_files_keep_their_content_and_mode, test_the_package_is_xz_and_owned_by_root_with_its_control_fields, test_the_checksums_and_installed_size_describe_the_new_content, test_a_copy_that_differs_from_the_links_target_stops_the_build, test_a_dpkg_deb_that_fails_after_writing_leaves_the_package_as_it_was
- **Imports:** os, shutil, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_run_times.py`
- **Type:** test / benchmark (.py); **size:** 6,923 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RunTimesTest; callables: write_log, setUp, tearDown, run_script, test_prints_each_run_and_the_medians_without_any_task_text, test_reads_the_folder_the_run_logs_variable_names_and_limits_to_the_latest, test_an_unreadable_log_is_named_on_stderr_and_still_gets_a_row, test_a_run_that_ends_before_its_first_model_call_has_no_model_or_driver_time, test_no_logs_is_an_error_that_says_where_it_looked
- **Imports:** __future__, json, os, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_sign_mac.py`
- **Type:** test / benchmark (.py); **size:** 7,300 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: OneCertificate; callables: run, sha256, bundle, setUp, app, identity, home, requirements, test_the_next_release_meets_what_macos_kept_for_the_last, test_the_drivers_lists_name_the_signed_helper …
- **Imports:** __future__, base64, hashlib, json, os, plistlib, shutil, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/tests/test_third_party_licenses.py`
- **Type:** test / benchmark (.py); **size:** 24,024 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Tree, RustTest, NodeTest, PythonTest, UsageTest, AdaptedTest, EmbeddedTest; callables: write, crate, __init__, override, app, lock, node_package, dist, run, run_with …
- **Imports:** json, os, subprocess, sys, tempfile, textwrap, unittest, pathlib, third_party_licenses, third_party_licenses
- **Inline audit comment:** added

### `scripts/tests/test_update_manifest.py`
- **Type:** test / benchmark (.py); **size:** 4,624 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: UpdateManifest; callables: key, signature, setUp, sign, run_script, refused, test_it_names_each_systems_file_in_this_release_with_its_signature, test_a_tag_that_is_not_the_apps_version_is_refused, test_a_signature_for_another_version_or_file_is_refused, test_a_signature_that_names_no_version_is_refused …
- **Imports:** __future__, base64, json, subprocess, sys, tempfile, unittest, pathlib
- **Inline audit comment:** added

### `scripts/third_party_licenses.py`
- **Type:** source code / markup (.py); **size:** 16,330 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Crate, DepKind, Dep, Node, Resolve, CargoMetadata, Overrides, Embedded …; callables: licence_files, spdx_identifiers, cargo_metadata, linked_crate_ids, crate_package, rust_packages, node_packages, python_license, python_package, python_packages …
- **Imports:** __future__, argparse, json, re, subprocess, sys, dataclasses, importlib.metadata, pathlib, typing
- **Inline audit comment:** added

### `scripts/throwaway-mac-certificate.sh`
- **Type:** source code / markup (.sh); **size:** 970 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/update_manifest.py`
- **Type:** source code / markup (.py); **size:** 3,418 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: signed_for, key_id, app_key, signature_of, manifest
- **Imports:** __future__, argparse, base64, json, pathlib
- **Inline audit comment:** added

### `scripts/verify-updates.sh`
- **Type:** source code / markup (.sh); **size:** 767 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verify_file
- **Imports:** none detected
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 1,734 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/build.rs`
- **Type:** source code / markup (.rs); **size:** 1,447 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: main, sentences
- **Imports:** std::{env, fs, path::Path}
- **Inline audit comment:** added

### `src-tauri/capabilities/default.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 312 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/Cargo.lock`
- **Type:** build / runtime configuration (.lock); **size:** 134,656 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/Cargo.toml`
- **Type:** build / runtime configuration (.toml); **size:** 3,334 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src-tauri/icons/128x128.png`
- **Type:** binary / media / bundled asset (.png); **size:** 11,202 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/128x128@2x.png`
- **Type:** binary / media / bundled asset (.png); **size:** 25,360 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/32x32.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,952 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/64x64.png`
- **Type:** binary / media / bundled asset (.png); **size:** 4,719 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/icon.icns`
- **Type:** binary / media / bundled asset (.icns); **size:** 244,645 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/icon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 38,301 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 54,120 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/source.png`
- **Type:** binary / media / bundled asset (.png); **size:** 108,914 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square107x107Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 8,799 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square142x142Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 12,761 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square150x150Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 13,559 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square284x284Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 28,303 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square30x30Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,748 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square310x310Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 31,159 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square44x44Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 2,897 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square71x71Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 5,459 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/Square89x89Logo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 7,089 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/StoreLogo.png`
- **Type:** binary / media / bundled asset (.png); **size:** 3,531 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/icons/tray-template.png`
- **Type:** binary / media / bundled asset (.png); **size:** 912 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/Info.plist`
- **Type:** other project file (.plist); **size:** 554 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/macos/zh-CN.lproj/InfoPlist.strings`
- **Type:** other project file (.strings); **size:** 274 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/rustfmt.toml`
- **Type:** build / runtime configuration (.toml); **size:** 16 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src-tauri/src/agent.rs`
- **Type:** source code / markup (.rs); **size:** 38,482 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Running, Agent, App; callables: voice_lost, is_up, turns_voice_on, pass_on, new, on_exit, send, deliver, start, ensure_running …
- **Imports:** std::path::PathBuf, std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::{Arc, Mutex}, crate::backend::{AgentBackend, Invocation, ProcessBackend}, crate::said::Said, crate::settings::{InForce, Settings}, crate::tracker::TaskTracker, super::*, super::*, crate::backend::PRIVATE_APP, crate::settings::{FileStore, OverlayMode, SettingsStore}, std::sync::mpsc
- **Inline audit comment:** added

### `src-tauri/src/app.rs`
- **Type:** source code / markup (.rs); **size:** 143,873 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Core, HandsHost, InstallHost, NewEntry, KeyStatus, LocalModelAnswer, SetupGaps, MascotMenu …; callables: now_ms, clock_ms, hidden_from_capture, demo_from_env, background_input, background_input_env, invocation_for, configured_task_key, bridge_invocation, start_bridge …
- **Imports:** std::collections::{BTreeMap, HashMap}, std::path::PathBuf, std::sync::atomic::{AtomicBool, Ordering}, std::sync::{mpsc, Arc, Mutex}, std::time::{Duration, Instant, SystemTime, UNIX_EPOCH}, serde::Deserialize, tauri::menu::{Menu, MenuBuilder, MenuItem, MenuItemBuilder}, tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent}, tauri_plugin_global_shortcut::{GlobalShortcutExt, Shortcut, ShortcutState}, crate::agent::{bridge_dir, Agent}, crate::backend::{Invocation, PRIVATE_APP}, crate::bar_spot::SpotFile
- **Inline audit comment:** added

### `src-tauri/src/backend.rs`
- **Type:** source code / markup (.rs); **size:** 13,754 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AgentBackend, Invocation, ProcessBackend, Python; callables: send, python, bridge, mcp_server, shared_app, doctor, voice_models, voice_check, python_module, command …
- **Imports:** std::io::{self, BufRead, BufReader, Read, Write}, std::path::{Path, PathBuf}, std::process::{Child, ChildStdin, Command, ExitStatus, Stdio}, std::thread, std::os::unix::process::CommandExt, std::os::windows::process::CommandExt, std::os::unix::process::CommandExt, std::os::windows::process::CommandExt, std::os::windows::process::CommandExt, super::*, std::sync::{mpsc, Mutex}, std::time::Duration
- **Inline audit comment:** added

### `src-tauri/src/bar_spot.rs`
- **Type:** source code / markup (.rs); **size:** 3,510 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: SpotFile; callables: new, load, save, file, nothing_saved_means_the_default_place, a_saved_spot_comes_back, forgetting_the_spot_goes_back_to_the_default_place, a_damaged_file_is_an_error, a_file_that_cannot_be_read_is_an_error, the_file_names_its_fields_in_camel_case …
- **Imports:** std::fs, std::io, std::path::PathBuf, crate::layout::Spot, super::*
- **Inline audit comment:** added

### `src-tauri/src/brain.rs`
- **Type:** source code / markup (.rs); **size:** 14,309 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Brain, Status; callables: facts, id, label, needs, runs_here, missing, choice_env, credentials, cap, check …
- **Imports:** std::collections::BTreeMap, serde::Serialize, crate::said::Said, crate::settings::Settings, super::*, crate::settings::TaskModel, crate::settings::{QwenRegion, QwenWorkspace}
- **Inline audit comment:** added

### `src-tauri/src/callers.rs`
- **Type:** source code / markup (.rs); **size:** 8,416 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Caller, Tied, Callers; callables: began, ending, taken_over, heard, from_webview, note_leaving, command, running, leaves, a_task_whose_agent_left_is_ended_once_with_the_reason …
- **Imports:** std::sync::atomic::{AtomicBool, Ordering}, std::sync::{Arc, Mutex}, std::time::{Duration, Instant}, serde_json::json, crate::hands::{self, FromWebview, OnMain}, crate::live_task::LiveTask, crate::remote::{steered, task_taken_up, RemoteAction, Reply}, super::*
- **Inline audit comment:** added

### `src-tauri/src/dev_home.rs`
- **Type:** source code / markup (.rs); **size:** 1,358 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: folders, platform, without_the_variable_the_platform_folders_are_used, an_empty_variable_counts_as_unset, with_the_variable_both_live_in_that_folder
- **Imports:** std::path::PathBuf, super::*
- **Inline audit comment:** added

### `src-tauri/src/doctor.rs`
- **Type:** source code / markup (.rs); **size:** 19,151 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: Options, LinuxSession, Desktop, Ping, LocalModel, Probe, Facts, Status …; callables: options, usage, linux_session, name, line, untested, setup_item, permission, desktop_lines, model_line …
- **Imports:** std::ffi::OsString, std::fmt::Write as _, std::path::Path, std::time::Duration, serde::{Deserialize, Serialize}, crate::backend::Invocation, crate::keys::{key_variable, KeySource, ServerVault}, crate::login_env, crate::mcp_mode::after_flag, crate::model_ref::ModelRef, crate::permissions::{self, tcc_services, Permission, Permissions, HELPER_BUNDLE}, crate::providers::required_variable
- **Inline audit comment:** added

### `src-tauri/src/esc_esc.rs`
- **Type:** source code / markup (.rs); **size:** 2,232 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: EscEsc; callables: new, reset, press, at, a_single_press_does_nothing, a_second_press_within_the_window_fires, a_second_press_exactly_at_the_window_fires, a_second_press_after_the_window_does_not_fire, a_late_press_starts_a_new_pair, a_press_before_a_reset_does_not_count …
- **Imports:** std::time::{Duration, Instant}, super::*
- **Inline audit comment:** added

### `src-tauri/src/focus.rs`
- **Type:** source code / markup (.rs); **size:** 7,270 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: FrontApp, FocusMemo, System, System, System, Desk; callables: frontmost, activate, name, new, remember, previous_name, restore, system_focus, frontmost, activate …
- **Imports:** objc2_app_kit::{NSApplicationActivationOptions, NSRunningApplication, NSWorkspace}, super::*, std::cell::RefCell, std::rc::Rc
- **Inline audit comment:** added

### `src-tauri/src/glass.rs`
- **Type:** source code / markup (.rs); **size:** 5,905 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Glass; callables: new, fit, dispatcher_queue, allow_backdrop, round_corners
- **Imports:** tauri::{WebviewWindow, WindowEvent}, windows::core::{Interface, Result}, windows::Foundation::Size, windows::System::{DispatcherQueue, DispatcherQueueController}, windows::UI::Composition::Desktop::DesktopWindowTarget, windows::UI::Composition::{CompositionRoundedRectangleGeometry, Compositor, ContainerVisual}, windows::UI::ViewManagement::UISettings, windows::Win32::Foundation::HWND, windows::Win32::Graphics::Dwm::{DwmSetWindowAttribute, DWMWA_USE_HOSTBACKDROPBRUSH}, windows::Win32::System::WinRT::Composition::ICompositorDesktopInterop, windows::UI::Color, windows_numerics::Vector2
- **Inline audit comment:** added

### `src-tauri/src/hands.rs`
- **Type:** source code / markup (.rs); **size:** 53,437 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Host, FromWebview, Busy, Received, Hands, FakeHost; callables: hold_esc, release_esc, show, click_through, step_through, send, log, clock_ms, put_back_at, exit_hook …
- **Imports:** std::sync::{Arc, Mutex}, serde_json::{json, Value}, crate::agent::{Agent, ExitHook, Sink}, crate::backend::Invocation, crate::key_hold, crate::live_task::LiveTask, super::*
- **Inline audit comment:** added

### `src-tauri/src/history.rs`
- **Type:** source code / markup (.rs); **size:** 12,918 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** types/classes: HistoryEntry, Begun, History; callables: new, begun, record, append, list, clear, entry, history, an_empty_history_lists_nothing, lists_newest_first …
- **Imports:** std::collections::VecDeque, std::fs::{self, OpenOptions}, std::io::{self, Write}, std::path::PathBuf, std::sync::Mutex, serde::{Deserialize, Serialize}, crate::tracker::started_by, super::*
- **Inline audit comment:** added

### `src-tauri/src/install.rs`
- **Type:** source code / markup (.rs); **size:** 11,680 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: Install, Stop, Host, Installer, Package; callables: show, copy_open, download, commit, close, others_open, install, reopen, run, downloaded …
- **Imports:** std::future::{poll_fn, Future}, std::path::{Path, PathBuf}, std::pin::pin, std::process::Stdio, std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::Mutex, std::task::Poll, std::time::Duration, serde::Serialize, tauri::{AppHandle, Runtime, Url}, tauri_plugin_updater::{Update, UpdaterExt}, crate::said::Said
- **Inline audit comment:** added

### `src-tauri/src/key_hold.rs`
- **Type:** source code / markup (.rs); **size:** 3,869 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: KeyLine; callables: read, ready_command, esc_wanted, a_step_about_to_press_keys_asks_for_esc, the_end_of_the_step_frees_esc, the_end_of_a_task_is_noticed, other_lines_mean_nothing_here, the_ready_command_matches_the_protocol, esc_is_held_for_an_area_agreement_or_while_a_task_runs_and_no_step_presses_keys
- **Imports:** serde_json::{json, Value}, super::*
- **Inline audit comment:** added

### `src-tauri/src/keys.rs`
- **Type:** source code / markup (.rs); **size:** 9,805 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: KeyVault, ServerVault, KeySource, SystemVault, MemoryVault; callables: get, set, address, from_shell, locate, given, get, set, key_variable, is_known …
- **Imports:** crate::providers::{self, ADDRESS_VARIABLE, PROVIDERS}, crate::said::Said, crate::settings::Settings, super::*, keyring::credential::CredentialPersistence, std::collections::HashMap, std::sync::Mutex
- **Inline audit comment:** added

### `src-tauri/src/language.rs`
- **Type:** source code / markup (.rs); **size:** 6,120 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Language; callables: tag, language_or_auto, for_request, with_language, parsed, a_request_and_cloud_voice_carry_the_picked_language, automatic_sends_no_language_and_the_page_cannot_name_one, a_task_another_agent_asked_for_is_not_tagged_with_the_person_s_language, other_lines_go_as_they_came, every_language_has_the_tag_the_bridge_reads
- **Imports:** serde::{Deserialize, Serialize}, serde_json::{json, Value}, super::*
- **Inline audit comment:** added

### `src-tauri/src/layout.rs`
- **Type:** source code / markup (.rs); **size:** 27,780 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Area, MascotAway, ToldRoom, Spot, Chip, Drag; callables: on_desktop, bar_origin, step_aside, hide, switched, mascot_shows, mascot_origin, mascot_area, corner_origin, bar_room …
- **Imports:** serde::{Deserialize, Serialize}, super::*
- **Inline audit comment:** added

### `src-tauri/src/lib.rs`
- **Type:** source code / markup (.rs); **size:** 763 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** said, agent, app, backend, bar_spot, brain, callers, dev_home, doctor, esc_esc, focus, glass
- **Inline audit comment:** added

### `src-tauri/src/live_task.rs`
- **Type:** source code / markup (.rs); **size:** 15,633 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Task, LiveTask; callables: over_with, field, sent, in_its_mode, started_remotely, stops, received, heard_of_voice, listens_unseen, runs …
- **Imports:** serde_json::{json, Value}, super::*
- **Inline audit comment:** added

### `src-tauri/src/login_env.rs`
- **Type:** source code / markup (.rs); **size:** 19,325 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: ShellCache, Printed, Printed; callables: value_after_marker, is_variable_name, get, recheck, recheck_with, lookup, run_with_timeout, text_of, new, read_ready …
- **Imports:** std::collections::{BTreeMap, HashMap}, std::io::Read, std::os::fd::AsRawFd, std::process::{ChildStdout, Command, Stdio}, std::sync::{Mutex, OnceLock}, std::time::{Duration, Instant}, windows_sys::Win32::System::Registry::{HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE}, windows_sys::Win32::System::Registry::{RegGetValueW, RRF_RT_REG_SZ}, super::*
- **Inline audit comment:** added

### `src-tauri/src/login_item.rs`
- **Type:** source code / markup (.rs); **size:** 2,883 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: for_app, build, program, the_item_has_the_given_name_and_program_and_no_argument, on_windows_the_item_is_for_the_current_user_only, on_macos_the_item_is_a_launch_agent
- **Imports:** auto_launch::{AutoLaunch, AutoLaunchBuilder}, tauri::AppHandle, tauri::Manager, super::build
- **Inline audit comment:** added

### `src-tauri/src/main.rs`
- **Type:** source code / markup (.rs); **size:** 849 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: main, attach_parent_console
- **Imports:** none detected
- **Inline audit comment:** added

### `src-tauri/src/mcp_mode.rs`
- **Type:** source code / markup (.rs); **size:** 10,583 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: arguments, after_flag, print_config_asked, print_config_with_other_arguments, print_config_usage_error, print_config, config_text, shell_word, toml_string, serve …
- **Imports:** std::ffi::OsString, std::path::Path, std::process::ExitStatus, crate::backend::{hand_over, Invocation}, super::*, std::os::unix::ffi::OsStringExt, std::os::unix::ffi::OsStringExt, std::os::unix::process::ExitStatusExt
- **Inline audit comment:** added

### `src-tauri/src/model_ref.rs`
- **Type:** source code / markup (.rs); **size:** 3,941 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ModelRef, ModelRefError; callables: parse, demo, is_demo, env, fmt, splits_the_provider_from_a_model_id_that_contains_a_slash, trims_surrounding_spaces, accepts_every_listed_provider, rejects_incomplete_forms, rejects_an_unknown_provider_and_names_it …
- **Imports:** serde::{Deserialize, Serialize}, thiserror::Error, crate::providers, super::*
- **Inline audit comment:** added

### `src-tauri/src/native_text.rs`
- **Type:** source code / markup (.rs); **size:** 6,230 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: NativeText, MenuText, WindowText; callables: welcome, update, native_text, over_english, put_over, listed, every_language_has_the_menus_words_and_names_the_new_version, a_text_a_language_has_not_is_in_english, each_language_reads_its_own_file, the_setup_item_names_the_permissions_only_where_there_are_some …
- **Imports:** crate::settings::UiLanguage, serde::Deserialize, serde_json::Value, super::*
- **Inline audit comment:** added

### `src-tauri/src/notes.rs`
- **Type:** source code / markup (.rs); **size:** 15,703 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: NotesForApp, AppNotes, NotesFile; callables: add, remove, find, sent, with_notes, line_for_bridge, is_request, checked, new, load …
- **Imports:** std::collections::BTreeMap, std::fs, std::io, std::path::PathBuf, serde::{Deserialize, Serialize}, serde_json::{json, Value}, crate::said::Said, super::*
- **Inline audit comment:** added

### `src-tauri/src/one_copy.rs`
- **Type:** source code / markup (.rs); **size:** 7,797 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Start, Running, Asks, Ask, Door, Contact; callables: taken_up, each, end, start, say_it_runs, open, opened_by, line_from, once_free, listen …
- **Imports:** std::fs::{self, File, OpenOptions}, std::io::{self, Read, Seek, Write}, std::net::{Ipv4Addr, TcpListener, TcpStream}, std::path::Path, std::sync::atomic::{AtomicBool, AtomicUsize, Ordering}, std::sync::{mpsc, Arc}, std::thread, std::time::{Duration, Instant}, serde::{Deserialize, Serialize}, crate::dev_home, crate::remote::{authenticates, new_token}
- **Inline audit comment:** added

### `src-tauri/src/permissions.rs`
- **Type:** source code / markup (.rs); **size:** 11,214 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Permissions, Permission; callables: all, parse, helper, check, request, tcc_services, reset, reset_with, reads_what_is_missing, reads_the_status_among_other_lines …
- **Imports:** std::path::{Path, PathBuf}, std::process::Command, std::time::Duration, serde::{Deserialize, Serialize}, serde_json::Value, crate::backend::python, crate::login_env::run_with_timeout, crate::said::Said, super::*, std::io::Write
- **Inline audit comment:** added

### `src-tauri/src/pointer.rs`
- **Type:** source code / markup (.rs); **size:** 4,288 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Follower; callables: entered, moved, exited, from_top_left, tell, follow, the_page_counts_from_the_top, a_view_tells_the_tracking_area_it_was_given_and_the_follower_says_that_the_pointer_left
- **Imports:** objc2::rc::Retained, objc2::runtime::AnyObject, objc2::{define_class, msg_send, AnyThread, DefinedClass}, objc2_foundation::{NSObject, NSPoint, NSRect}, super::*, std::{cell::RefCell, rc::Rc}
- **Inline audit comment:** added

### `src-tauri/src/programs.rs`
- **Type:** source code / markup (.rs); **size:** 3,495 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: runs_from, stays, lister, lister, another_in, plain, powershell_bom_and_network_paths
- **Imports:** std::path::{Path, PathBuf}, std::process::Command, std::time::{Duration, Instant}, crate::login_env::output_within, crate::said::Said
- **Inline audit comment:** added

### `src-tauri/src/providers.rs`
- **Type:** source code / markup (.rs); **size:** 2,505 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Provider; callables: required_variable, find, key_page_url, key_page_url_returns_https_only_for_listed_providers_with_a_key_page
- **Imports:** std::sync::LazyLock, serde::Deserialize, super::*
- **Inline audit comment:** added

### `src-tauri/src/quiet_show.rs`
- **Type:** source code / markup (.rs); **size:** 8,803 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: NoActivation; callables: show, hold, drop, refuse, unseen, window, handle, on_screen, passes_clicks, has_keyboard …
- **Imports:** tauri::Window, windows_sys::Win32::UI::WindowsAndMessaging::{CallNextHookEx, HCBT_ACTIVATE}, super::*, tauri::{test::{mock_context, noop_assets}, window::WindowBuilder, App, Wry}
- **Inline audit comment:** added

### `src-tauri/src/remote.rs`
- **Type:** source code / markup (.rs); **size:** 72,273 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: RemoteAction, BarInbox, Held, Waiting, Asker, Reply, RemoteHub, Hub …; callables: starts_task, stays, overlay_request, bridge_line, take, open, open_was_asked, listening, clear, reply_id …
- **Imports:** std::collections::VecDeque, std::io::{BufRead, BufReader, Read, Write}, std::net::{Shutdown, TcpListener, TcpStream}, std::path::Path, std::sync::atomic::{AtomicBool, Ordering}, std::sync::{Arc, Mutex}, std::thread, std::time::{Duration, Instant}, serde_json::Value, crate::callers::Caller, std::os::unix::fs::OpenOptionsExt, std::os::unix::fs::PermissionsExt
- **Inline audit comment:** added

### `src-tauri/src/ring.rs`
- **Type:** source code / markup (.rs); **size:** 6,340 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Ring, Rect, Marks, Change; callables: color, agent_clicks, strips, change, strips_frame_the_screen_without_overlap, strips_keep_their_logical_thickness_on_a_retina_screen, strips_follow_a_screen_left_of_and_above_the_main_one, strips_never_outgrow_a_tiny_screen, strips_are_built_no_bigger_than_they_are_shown, each_ring_has_its_colour_and_none_hides …
- **Imports:** serde::Deserialize, super::*
- **Inline audit comment:** added

### `src-tauri/src/running_apps.rs`
- **Type:** source code / markup (.rs); **size:** 3,452 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: parse, list, the_names_are_read_from_the_list_line_whatever_else_is_printed, output_without_a_list_of_names_reads_as_nothing, helper_is_missing, the_bridge_lists_the_running_apps_through_its_own_python
- **Imports:** std::path::Path, std::time::Duration, crate::backend::python, crate::login_env::run_with_timeout, crate::said::Said, std::io::Write, super::*
- **Inline audit comment:** added

### `src-tauri/src/said.rs`
- **Type:** source code / markup (.rs); **size:** 7,121 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Said; callables: own, code, english, put, field, read, coded, filled, fmt, from …
- **Imports:** std::collections::BTreeMap, std::fmt, serde::de::DeserializeOwned, serde::{Deserialize, Serialize}, serde_json::{json, Value}, super::*
- **Inline audit comment:** added

### `src-tauri/src/settings.rs`
- **Type:** source code / markup (.rs); **size:** 103,997 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: OverlayMode, TaskModel, VoiceSource, QwenRegion, QwenWorkspace, VoicePictures, UiLanguage, SavedModel …; callables: brain, id, id, check, in_use, known_or_default, known_models, known_addresses, picked_voice, load …
- **Imports:** std::collections::BTreeMap, std::fs, std::io::{self, Seek, Write}, std::path::{Path, PathBuf}, std::sync::Mutex, serde::{Deserialize, Serialize}, crate::brain::Brain, crate::language::{language_or_auto, Language}, crate::model_ref::ModelRef, crate::providers::{self, ADDRESS_VARIABLE, SERVER_VARIABLE}, crate::said::Said, super::*
- **Inline audit comment:** added

### `src-tauri/src/shortcuts.rs`
- **Type:** source code / markup (.rs); **size:** 13,920 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Platform, Clash, KeyTrouble, OpenKeyLost; callables: current, name, defaults, second_open_key, global_bindings, open_key_lost, resolve, taken_defaults, normalize, find_clashes …
- **Imports:** std::collections::BTreeMap, serde::Serialize, super::*
- **Inline audit comment:** added

### `src-tauri/src/tracker.rs`
- **Type:** source code / markup (.rs); **size:** 10,779 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: TaskTracker; callables: kind_and_task, started_by, steers, last_words, bridge_starts, bridge_ended, sent, received, is_too_late, is_busy …
- **Imports:** serde_json::{json, Value}, crate::remote::reply_id, crate::said::Said, super::*
- **Inline audit comment:** added

### `src-tauri/src/update.rs`
- **Type:** source code / markup (.rs); **size:** 14,880 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: Timing, Version, Os, Asset, Release, Update, CheckError, Failures …; callables: parse, current, asset_name, manifest, said, note, log_new, same_failure, due, newer …
- **Imports:** std::process::{Command, Stdio}, std::sync::mpsc::{self, Receiver, RecvTimeoutError, SendError, Sender}, std::time::{Duration, SystemTime}, serde::{Deserialize, Serialize}, crate::said::Said, std::ptr::{null, null_mut}, windows_sys::Win32::UI::{Shell::ShellExecuteW, WindowsAndMessaging::SW_SHOWNORMAL}, std::os::windows::process::CommandExt
- **Inline audit comment:** added

### `src-tauri/src/voice/duplex.rs`
- **Type:** source code / markup (.rs); **size:** 25,375 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Duplex, Stream, Queue, Playback; callables: failed, is_denied, is_empty, cost, clear, take, push, recv_timeout, try_recv, drop …
- **Imports:** std::collections::VecDeque, std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::{mpsc, Arc, Condvar, Mutex}, std::time::{Duration, Instant}, super::frames::{Frame, FrameSink}, crate::said::Said, base64::{engine::general_purpose::STANDARD, Engine}, super::*
- **Inline audit comment:** added

### `src-tauri/src/voice/frames.rs`
- **Type:** source code / markup (.rs); **size:** 11,067 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Frame, Framer, Recording; callables: new, push, mean, read_wav, play_file, audio_at_48_khz_becomes_20_ms_frames_at_16_khz, small_buffers_add_up_to_the_same_frames, audio_already_at_16_khz_passes_through, wav, a_16_bit_stereo_wav_keeps_the_first_channel …
- **Imports:** std::path::Path, std::sync::atomic::{AtomicBool, Ordering}, std::sync::Arc, std::time::{Duration, Instant}, super::*
- **Inline audit comment:** added

### `src-tauri/src/voice/macos.rs`
- **Type:** source code / markup (.rs); **size:** 25,321 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: MacVoice, SendBox, Active, Current, Session; callables: denied_speech, default, status, start, stop, wav_file, recognizer, microphone_check, mic_permission, ask_permissions …
- **Imports:** std::panic::AssertUnwindSafe, std::path::PathBuf, std::ptr::NonNull, std::sync::atomic::{AtomicBool, AtomicU32, AtomicU64, Ordering}, std::sync::mpsc, std::sync::{Arc, Mutex, Weak}, std::time::{Duration, Instant}, block2::RcBlock, objc2::exception, objc2::rc::Retained, objc2::runtime::Bool, objc2::AllocAnyThread
- **Inline audit comment:** added

### `src-tauri/src/voice/mod.rs`
- **Type:** source code / markup (.rs); **size:** 15,180 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Heard, VoiceEvent, StopKind, Stopped, Status, Utterance, Level, Voice; callables: lasting, passing, sentence, stopped_reason, available, unavailable, denied_mic, result, quiet, flush …
- **Imports:** frames, macos, windows, std::collections::VecDeque, std::sync::atomic::{AtomicU64, Ordering}, std::sync::Arc, std::time::{Duration, Instant}, serde::Serialize, tauri::{AppHandle, Emitter, Manager}, crate::said::Said, super::*
- **Inline audit comment:** added

### `src-tauri/src/voice/windows.rs`
- **Type:** source code / markup (.rs); **size:** 26,770 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Pending, Com, Speaker, Buffer, EchoCancelled; callables: silence_needed, device_indexes, pcm16_to_f32, take, clear, describe, fail, now_ns, mono_pcm16, init …
- **Imports:** crate::said::Said, super::*, crate::voice::frames::{self, FrameSink, Framer}, std::sync::atomic::{AtomicBool, AtomicU64, Ordering}, std::sync::Arc, std::time::Duration, ::windows::core::{implement, Interface, Result as WinResult, GUID, HRESULT, PWSTR}, ::windows::Win32::Foundation::{E_INVALIDARG, PROPERTYKEY}, ::windows::Win32::Media::Audio::*, ::windows::Win32::Media::DxMediaObjects::*, ::windows::Win32::System::Com::StructuredStorage::PROPVARIANT, ::windows::Win32::System::Com::*
- **Inline audit comment:** added

### `src-tauri/src/voice_setup.rs`
- **Type:** source code / markup (.rs); **size:** 9,925 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: KeyState, VoiceKey, Checked, Models, Progress, Printed; callables: no_answer, needs, takes, given, in_use, has_all, starting, on_open, credentials, key …
- **Imports:** std::path::Path, std::process::{Command, Stdio}, std::sync::Mutex, std::time::Duration, serde::{Deserialize, Serialize}, crate::backend::{pump, Invocation}, crate::keys::{self, key_variable, KeyVault}, crate::login_env, crate::brain::Brain, crate::said::{self, Said}, crate::settings::{Settings, VoiceSource}, crate::update::hide_console
- **Inline audit comment:** added

### `src-tauri/tauri.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,728 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tauri.licenses.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 117 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tauri.macos.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 88 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tauri.runtime.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 157 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tauri.screen-stream-linux.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 159 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tauri.screen-stream-win.conf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 177 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tests/common/mod.rs`
- **Type:** test / benchmark (.rs); **size:** 927 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: write_script
- **Imports:** std::io::Write, std::path::Path, std::process::{Command, Stdio}
- **Inline audit comment:** added

### `src-tauri/tests/doctor.rs`
- **Type:** test / benchmark (.rs); **size:** 30,406 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: words, model, on, clean, facts, statuses, fixes, only_the_doctor_flag_starts_the_check_and_ping_is_opt_in, json_is_opt_in_and_combines_with_ping_in_either_order, anything_else_after_the_flag_is_refused_with_the_usage …
- **Imports:** std::ffi::OsString, openskydive_lib::doctor::*, openskydive_lib::keys::KeySource, openskydive_lib::model_ref::ModelRef, openskydive_lib::permissions::Permissions, openskydive_lib::said::Said, common, super::common::write_script, std::path::Path, std::process::{Command, Output}
- **Inline audit comment:** added

### `src-tauri/tests/doctor_reports.txt`
- **Type:** test / benchmark (.txt); **size:** 26,041 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/tests/install.rs`
- **Type:** test / benchmark (.rs); **size:** 18,439 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: App; callables: app, show, copy_open, download, close, commit, others_open, install, reopen, it_downloads_then_installs …
- **Imports:** std::cell::RefCell, std::io::{Read, Write}, std::net::TcpListener, std::path::Path, std::sync::{mpsc, Arc}, std::time::Duration, openskydive_lib::install::*, openskydive_lib::programs::{another_in, stays}, openskydive_lib::programs::runs_from, openskydive_lib::said::Said, openskydive_lib::update::{Os, Update}
- **Inline audit comment:** added

### `src-tauri/tests/mcp_mode.rs`
- **Type:** test / benchmark (.rs); **size:** 3,922 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bridge_with_python, app, the_app_becomes_the_mcp_server_on_the_callers_pipes, the_mcp_servers_exit_code_is_the_apps, print_config_prints_this_binarys_entries_without_starting_the_server, print_config_with_other_arguments_ends_with_a_usage_error_without_starting_the_server, an_argument_that_is_not_unicode_ends_with_a_usage_error
- **Imports:** std::io::{BufRead, BufReader, Write}, std::path::Path, std::process::{Command, Stdio}, common, std::os::unix::ffi::OsStrExt
- **Inline audit comment:** added

### `src-tauri/tests/one_copy.rs`
- **Type:** test / benchmark (.rs); **size:** 14,657 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Ended; callables: first, is_second, each_later_start_opens_the_bar_of_the_first_copy, what_an_earlier_copy_or_a_damaged_file_left_does_not_mislead_a_later_start, a_lock_without_a_word_on_where_its_copy_listens_is_an_error, copies_on_other_folders_run_side_by_side, of_starts_at_the_same_moment_one_goes_on_and_hears_the_others, an_app_that_restarts_itself_finds_no_other_copy, a_start_ends_only_once_the_running_app_has_taken_its_wish_up, connections_that_say_nothing_do_not_keep_a_later_start_waiting …
- **Imports:** std::path::Path, std::process::{Child, Command, Output, Stdio}, std::time::{Duration, Instant}, openskydive_lib::one_copy::{say_it_runs, start, Asks, Running, Start}, std::io::Read, std::io::Write, std::io::{Read, Write}, std::io::{Read, Write}, std::os::unix::fs::PermissionsExt
- **Inline audit comment:** added

### `src-tauri/tests/update.rs`
- **Type:** test / benchmark (.rs); **size:** 14,657 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Answer, Answers, Recorder; callables: v, release, get, json, versions_compare_by_number_not_by_text, only_plain_release_numbers_are_versions, each_system_gets_its_own_installer, only_a_release_with_signed_update_files_can_be_installed_from_the_app, a_release_without_this_systems_installer_links_to_its_page, the_same_or_an_older_release_is_no_update …
- **Imports:** std::cell::RefCell, std::collections::VecDeque, std::sync::mpsc::{self, Sender}, std::sync::Mutex, std::time::{Duration, SystemTime}, openskydive_lib::update::*
- **Inline audit comment:** added

### `src-tauri/tests/voice_setup.rs`
- **Type:** test / benchmark (.rs); **size:** 15,252 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Vault; callables: get, set, picked, state, everything, nothing, only_the_picked_voices_variables_reach_the_bridge, a_chat_server_set_up_in_the_shell_is_ready_with_its_optional_values_or_without, gpt_live_uses_openais_key_and_never_starts_with_the_bar, a_voice_key_kept_in_the_keychain_reaches_the_bridge …
- **Imports:** openskydive_lib::brain, openskydive_lib::keys::KeyVault, openskydive_lib::model_ref::ModelRef, openskydive_lib::settings::{QwenRegion, QwenWorkspace, Settings, TaskModel, VoiceSource}, openskydive_lib::said::Said, openskydive_lib::voice_setup::{check_connection, credentials, download, in_use, key, models, on_open, no_answer, KeyState, Models}, std::sync::Mutex, std::os::unix::fs::PermissionsExt
- **Inline audit comment:** added

### `src-tauri/update-key.pub`
- **Type:** other project file (.pub); **size:** 153 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src-tauri/windows/installer-hooks.nsh`
- **Type:** other project file (.nsh); **size:** 1,422 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/core/bridgeWords.ts`
- **Type:** source code / markup (.ts); **size:** 2,467 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: sentenceOf, shownAt, bridgeWords
- **Imports:** ../i18n, ./protocol
- **Inline audit comment:** added

### `src/core/format.ts`
- **Type:** source code / markup (.ts); **size:** 4,206 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: elapsed, heardWords, inSentenceCase, duration, historyWhen, historyMeta, outcomeText
- **Imports:** ../i18n
- **Inline audit comment:** added

### `src/core/intent.ts`
- **Type:** source code / markup (.ts); **size:** 3,955 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./overlayState, ./protocol
- **Inline audit comment:** added

### `src/core/keyTrouble.ts`
- **Type:** source code / markup (.ts); **size:** 539 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: openKeyLost
- **Imports:** ../i18n, ./shortcuts
- **Inline audit comment:** added

### `src/core/modelRef.ts`
- **Type:** source code / markup (.ts); **size:** 443 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: formatModelRef
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/overlayState.ts`
- **Type:** source code / markup (.ts); **size:** 74,614 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: preferencesIn, chosenIn, unseenYes, replaceableVoiceRequest, partsToSee, canAllow, voiceLink, initialState, stopped, modeRefusal …
- **Imports:** ./protocol, ./modelRef, ./bridgeWords, ../i18n, ../settings/api, ./format, ./shortcuts
- **Inline audit comment:** added

### `src/core/protocol.ts`
- **Type:** source code / markup (.ts); **size:** 18,782 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: isPreviewDataUrl, isScreenText, isTarget, keepSays, parseEvent, serializeCommand
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/providers.ts`
- **Type:** source code / markup (.ts); **size:** 1,247 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: aboutProvider
- **Imports:** ../i18n, ../../bridge/openskydive_bridge/providers.json
- **Inline audit comment:** added

### `src/core/remoteRouter.ts`
- **Type:** source code / markup (.ts); **size:** 1,987 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: startOf, routeRemote
- **Imports:** ./intent, ./overlayState, ./protocol
- **Inline audit comment:** added

### `src/core/ring.ts`
- **Type:** source code / markup (.ts); **size:** 1,312 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ringFor, shownGuide, marksFor
- **Imports:** ./overlayState
- **Inline audit comment:** added

### `src/core/said.ts`
- **Type:** source code / markup (.ts); **size:** 2,398 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: CoreError; callables: codesOf, reasonOf
- **Imports:** ../i18n, ./bridgeWords, ./protocol
- **Inline audit comment:** added

### `src/core/shortcutRouter.ts`
- **Type:** source code / markup (.ts); **size:** 3,600 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: activityOf, startIntent, micIntent, routeShortcut, routeKey
- **Imports:** ./intent, ./overlayState, ./protocol, ./shortcuts
- **Inline audit comment:** added

### `src/core/shortcuts.ts`
- **Type:** source code / markup (.ts); **size:** 8,533 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: defaultBindings, findClashes, keysOf, actionFor, recordedKeys, keysLabel, keyLabels
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/windowEffects.ts`
- **Type:** source code / markup (.ts); **size:** 3,617 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: outcomeOf, record, windowEffects
- **Imports:** ./overlayState, ./bridgeWords, ./overlayState, ./protocol
- **Inline audit comment:** added

### `src/i18n/en.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 55,807 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/i18n/index.ts`
- **Type:** source code / markup (.ts); **size:** 3,244 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../../bridge/openskydive_bridge/messages.json, ./en.json, ./locales.json, ./zh-CN.json
- **Inline audit comment:** added

### `src/i18n/locales.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 49 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/i18n/untranslated.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 18 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/i18n/zh-CN.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 82,733 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/main.ts`
- **Type:** source code / markup (.ts); **size:** 16,292 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: dictationInto, busyTeller, startBar, startInk, startChip, startMascot, startSettings, startWelcome
- **Imports:** ./core/overlayState, ./core/remoteRouter, ./core/shortcutRouter, ./core/protocol, ./core/said, ./core/shortcuts, ./settings/settingsView, ./settings/api, ./settings/tauriSettingsApi, ./transport/fakeHistory, ./transport/fakeTransport, ./transport/tauriVoiceSetup
- **Inline audit comment:** added

### `src/settings/api.ts`
- **Type:** source code / markup (.ts); **size:** 12,413 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: stepIn, nextStep, modelCheckHint, classifyModelConnection
- **Imports:** ../i18n, ../core/overlayState, ../core/modelRef, ../core/said, ../core/protocol, ../core/shortcuts, ../ui/controller, ../ui/voiceChecklist
- **Inline audit comment:** added

### `src/settings/drafts.ts`
- **Type:** source code / markup (.ts); **size:** 3,531 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: Drafts; callables: read, putBack, keepCursor
- **Imports:** none detected
- **Inline audit comment:** added

### `src/settings/inUse.ts`
- **Type:** source code / markup (.ts); **size:** 3,542 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: tasksInUse, realtimeInUse, voiceSet, inUseLine, inUseNote
- **Imports:** ../i18n, ../core/modelRef, ../ui/dom, ../ui/voiceChecklist, ./api
- **Inline audit comment:** added

### `src/settings/modelPicker.ts`
- **Type:** source code / markup (.ts); **size:** 17,914 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: Refused, ModelField, ModelPicker; callables: changed, row, keySourceParts, keyNoteParts, sourceNoteParts, isReady, isServerAddress, providerFor, createModelPicker
- **Imports:** ../core/modelRef, ../core/providers, ../core/said, ../i18n, ../ui/dom, ./api
- **Inline audit comment:** added

### `src/settings/notesPane.ts`
- **Type:** source code / markup (.ts); **size:** 2,932 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: notesPane
- **Imports:** ../ui/dom, ../core/said, ../i18n, ./api
- **Inline audit comment:** added

### `src/settings/savedModels.ts`
- **Type:** source code / markup (.ts); **size:** 4,577 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: modelInUse, nameOf, serverOf, title, inUseTitle, savedModels, use, remove, action
- **Imports:** ../core/modelRef, ../core/providers, ../i18n, ../ui/dom, ./api, ./inUse, ./storedSettings
- **Inline audit comment:** added

### `src/settings/settingsView.ts`
- **Type:** source code / markup (.ts); **size:** 36,341 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: Refusals; callables: field, explain, savedLine, savedNote, modelSection, checkResult, installResult, updateLine, press, usedElsewhere …
- **Imports:** ../core/format, ../core/modelRef, ../core/said, ../core/keyTrouble, ../core/shortcuts, ../i18n, ../ui/dom, ../ui/starPrompt, ../ui/voice, ../core/overlayState, ./api, ./drafts
- **Inline audit comment:** added

### `src/settings/storedSettings.ts`
- **Type:** source code / markup (.ts); **size:** 2,061 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: StoredSettings
- **Imports:** ./api
- **Inline audit comment:** added

### `src/settings/taskModes.ts`
- **Type:** source code / markup (.ts); **size:** 11,462 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: configuredName, brainHint, noteFor, modeRow, geminiKeyField, showKeyField, createTaskModes
- **Imports:** ../i18n, ../core/modelRef, ../core/providers, ../core/said, ../core/shortcuts, ../ui/dom, ../ui/voiceChecklist, ./api, ./inUse
- **Inline audit comment:** added

### `src/settings/tauriSettingsApi.ts`
- **Type:** source code / markup (.ts); **size:** 2,884 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: notesCall, tauriSettingsApi
- **Imports:** @tauri-apps/api/core, ../core/said, ../core/shortcuts, ../transport/tauriShell, ../transport/tauriVoiceSetup, ./api, ../ui/voiceChecklist
- **Inline audit comment:** added

### `src/settings/voicePane.ts`
- **Type:** source code / markup (.ts); **size:** 10,477 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** types/classes: Tick, ConnectionTest, VoicePane
- **Imports:** ../core/protocol, ../core/said, ../ui/controller, ../ui/dom, ../ui/voiceChecklist, ../i18n, ./api
- **Inline audit comment:** added

### `src/styles/glass.css`
- **Type:** source code / markup (.css); **size:** 43,382 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/transport/fakeHistory.ts`
- **Type:** source code / markup (.ts); **size:** 1,336 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../settings/api
- **Inline audit comment:** added

### `src/transport/fakeTransport.ts`
- **Type:** source code / markup (.ts); **size:** 5,332 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: FakeTransport; callables: actScript, guideScript, askFor
- **Imports:** ../core/protocol, ./transport
- **Inline audit comment:** added

### `src/transport/tauriShell.ts`
- **Type:** source code / markup (.ts); **size:** 832 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** @tauri-apps/api/core, @tauri-apps/api/event, ./tauriTransport
- **Inline audit comment:** added

### `src/transport/tauriTransport.ts`
- **Type:** source code / markup (.ts); **size:** 926 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: TauriTransport
- **Imports:** ../core/protocol, ./transport
- **Inline audit comment:** added

### `src/transport/tauriVoiceSetup.ts`
- **Type:** source code / markup (.ts); **size:** 2,036 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: wanted
- **Imports:** @tauri-apps/api/core, ../core/said, ./tauriShell, ../settings/api, ../ui/controller, ../ui/voiceChecklist
- **Inline audit comment:** added

### `src/transport/transport.ts`
- **Type:** source code / markup (.ts); **size:** 405 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../core/protocol
- **Inline audit comment:** added

### `src/ui/aim.ts`
- **Type:** source code / markup (.ts); **size:** 5,008 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Aim
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/barDrag.ts`
- **Type:** source code / markup (.ts); **size:** 4,529 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Press; callables: attachDrag, attachBarDrag
- **Imports:** ./barSizer, ./shellSync
- **Inline audit comment:** added

### `src/ui/barRoom.ts`
- **Type:** source code / markup (.ts); **size:** 3,025 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: fitRoom, onScreenChange, keepBarSized
- **Imports:** ./barSizer, ./shellSync
- **Inline audit comment:** added

### `src/ui/barSizer.ts`
- **Type:** source code / markup (.ts); **size:** 849 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: createBarSizer
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/chips.ts`
- **Type:** source code / markup (.ts); **size:** 6,142 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Chips; callables: chipSpot, sideOf, attachChips, pageChip, shellChip, nameButtons, createChipView
- **Imports:** ./dom, ./shellSync
- **Inline audit comment:** added

### `src/ui/controller.ts`
- **Type:** source code / markup (.ts); **size:** 41,803 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Controller; callables: recap
- **Imports:** ../core/overlayState, ../core/said, ../core/shortcuts, ../i18n, ../core/protocol, ../transport/transport, ../core/intent, ../core/shortcutRouter, ./voice
- **Inline audit comment:** added

### `src/ui/dom.ts`
- **Type:** source code / markup (.ts); **size:** 1,141 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: setText, setAttr, setShown
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/firstUse.ts`
- **Type:** source code / markup (.ts); **size:** 980 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: FirstUse
- **Imports:** ../core/overlayState
- **Inline audit comment:** added

### `src/ui/historyDrawer.ts`
- **Type:** source code / markup (.ts); **size:** 3,900 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: HistoryDrawer
- **Imports:** ../core/format, ../core/said, ../settings/api, ./dom, ../i18n, ./modes
- **Inline audit comment:** added

### `src/ui/icons.ts`
- **Type:** source code / markup (.ts); **size:** 2,065 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: icon
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/inkView.ts`
- **Type:** source code / markup (.ts); **size:** 2,544 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: guideMarks, createInkView
- **Imports:** ../core/overlayState, ../core/bridgeWords, ../core/ring, ../i18n, ./dom
- **Inline audit comment:** added

### `src/ui/keepPage.ts`
- **Type:** source code / markup (.ts); **size:** 1,261 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: offersText, keepPage
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/mascotView.ts`
- **Type:** source code / markup (.ts); **size:** 3,048 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: headline, createMascotView
- **Imports:** ../core/overlayState, ./barDrag, ./barSizer, ../i18n, ./dom, ./ownWords, ./shellSync
- **Inline audit comment:** added

### `src/ui/micOff.ts`
- **Type:** source code / markup (.ts); **size:** 587 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: saveMicOff
- **Imports:** ../core/overlayState
- **Inline audit comment:** added

### `src/ui/modes.ts`
- **Type:** source code / markup (.ts); **size:** 737 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../core/protocol, ../core/shortcuts, ../i18n
- **Inline audit comment:** added

### `src/ui/ownWords.ts`
- **Type:** source code / markup (.ts); **size:** 1,883 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: bridgeTextOf, ownWords
- **Imports:** ../core/overlayState, ../core/bridgeWords, ../i18n
- **Inline audit comment:** added

### `src/ui/panelKeys.ts`
- **Type:** source code / markup (.ts); **size:** 6,001 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: PanelKeys; callables: shellShortcuts, previewShortcuts, boxKeeps
- **Imports:** ../core/intent, ../core/overlayState, ../core/shortcutRouter, ../core/shortcuts, ../settings/api, ./shellSync
- **Inline audit comment:** added

### `src/ui/shellSync.ts`
- **Type:** source code / markup (.ts); **size:** 2,256 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: call, forwardedState, createShellSync
- **Imports:** ../core/overlayState, ../core/ring, ../core/windowEffects
- **Inline audit comment:** added

### `src/ui/speechConnection.ts`
- **Type:** source code / markup (.ts); **size:** 3,841 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: SpeechConnection; callables: watchSound
- **Imports:** none detected
- **Inline audit comment:** added

### `src/ui/starPrompt.ts`
- **Type:** source code / markup (.ts); **size:** 3,147 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: save, repositoryLink, eligible, progress, countCompletion, starPrompt, hide, update, trackCompletions
- **Imports:** ../core/overlayState, ../core/said, ../i18n, ./dom
- **Inline audit comment:** added

### `src/ui/talk.ts`
- **Type:** source code / markup (.ts); **size:** 3,855 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: TalkReader; callables: readiness, readTalk
- **Imports:** ../core/overlayState, ../settings/api, ./voiceChecklist
- **Inline audit comment:** added

### `src/ui/talkLine.ts`
- **Type:** source code / markup (.ts); **size:** 2,704 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: TalkLine; callables: picturesSeen, agreedGptLive, unsetVoice
- **Imports:** ../core/intent, ../core/overlayState, ../core/protocol, ../i18n, ./dom, ./voiceChecklist
- **Inline audit comment:** added

### `src/ui/view.ts`
- **Type:** source code / markup (.ts); **size:** 114,036 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: ButtonRow, Optional, Preview, SeenParts, AskBlock, Pill, Panel; callables: onceShown, nextFrame, own, recoveryForFailure, setHelp, markButton, buttonFor, confirmPreview, without, joined …
- **Imports:** ./starPrompt, ./aim, ./dom, ./historyDrawer, ./firstUse, ./icons, ../core/format, ../core/overlayState, ../core/intent, ../core/protocol, ../core/shortcutRouter, ../core/keyTrouble
- **Inline audit comment:** added

### `src/ui/voice.ts`
- **Type:** source code / markup (.ts); **size:** 31,591 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceLink, WebRuns, WebSpeechSource, NativeSpeechSource; callables: speechLocale, dictationNote, tooShortToRun, beginsWith, joined, newWords, speechSourceFor
- **Imports:** ../core/overlayState, ../core/said, ../i18n, ./speechConnection, ../settings/api
- **Inline audit comment:** added

### `src/ui/voiceChecklist.ts`
- **Type:** source code / markup (.ts); **size:** 16,916 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: VoiceChecklist; callables: pictureHints, action, workspaceFields
- **Imports:** ../core/protocol, ../core/providers, ../core/said, ../i18n, ./dom
- **Inline audit comment:** added

### `src/ui/voiceSound.ts`
- **Type:** source code / markup (.ts); **size:** 381 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/welcome/connectPage.ts`
- **Type:** source code / markup (.ts); **size:** 6,801 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: resultBox, firstProvider, connectPage, test
- **Imports:** ../core/modelRef, ../core/said, ../i18n, ../settings/api, ../settings/inUse, ../settings/modelPicker, ../ui/dom, ./providerList
- **Inline audit comment:** added

### `src/welcome/permissionsPage.ts`
- **Type:** source code / markup (.ts); **size:** 6,237 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: openButton, permissionRow, permissionsPage, draw, staleOffer, run
- **Imports:** ../i18n, ../core/said, ../ui/dom
- **Inline audit comment:** added

### `src/welcome/providerList.ts`
- **Type:** source code / markup (.ts); **size:** 4,343 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: ProviderList
- **Imports:** ../i18n, ../core/providers, ../settings/api, ../settings/modelPicker, ../ui/dom
- **Inline audit comment:** added

### `src/welcome/welcomeView.ts`
- **Type:** source code / markup (.ts); **size:** 18,677 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: keepsPage, followLanguage, createWelcomeView, progress, permissionPage, useDemo, startPage, modelPage, leave, readyPage …
- **Imports:** ../core/modelRef, ../core/said, ../core/keyTrouble, ../core/shortcuts, ../i18n, ../settings/api, ../settings/inUse, ../settings/modelPicker, ../ui/dom, ./connectPage, ./permissionsPage, ./providerList
- **Inline audit comment:** added

### `tests/__snapshots__/bar.en.txt`
- **Type:** test / benchmark (.txt); **size:** 199,187 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/__snapshots__/settings.en.txt`
- **Type:** test / benchmark (.txt); **size:** 92,823 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/__snapshots__/setup.en.txt`
- **Type:** test / benchmark (.txt); **size:** 14,938 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/aim.test.ts`
- **Type:** test / benchmark (.ts); **size:** 23,753 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: at, after
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/view
- **Inline audit comment:** added

### `tests/asBridge.ts`
- **Type:** test / benchmark (.ts); **size:** 996 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sentences
- **Imports:** ../bridge/openskydive_bridge/messages.json, ../src/core/protocol
- **Inline audit comment:** added

### `tests/asCore.ts`
- **Type:** test / benchmark (.ts); **size:** 1,245 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sentencesOf, asCore
- **Imports:** ../src/i18n, ../src/i18n/en.json, ../src/core/said
- **Inline audit comment:** added

### `tests/barDrag.test.ts`
- **Type:** test / benchmark (.ts); **size:** 6,262 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/barDrag
- **Inline audit comment:** added

### `tests/barLook.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,434 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ./wholeBar
- **Inline audit comment:** added

### `tests/barProblems.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,895 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/shortcutRouter, ./wholeBar
- **Inline audit comment:** added

### `tests/barRoom.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,004 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/barRoom
- **Inline audit comment:** added

### `tests/barSizer.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,455 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/barSizer
- **Inline audit comment:** added

### `tests/bridgeFailures.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,805 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: outer
- **Imports:** vitest, ../bridge/openskydive_bridge/messages.json, ../src/i18n/zh-CN.json, ../src/core/bridgeWords, ../src/core/overlayState, ../src/core/protocol, ../src/core/windowEffects, ../src/core/intent, ../src/core/shortcuts, ../src/ui/view
- **Inline audit comment:** added

### `tests/bridgeQuestions.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,088 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/i18n/zh-CN.json, ../src/core/bridgeWords, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcuts, ../src/ui/mascotView, ../src/ui/view
- **Inline audit comment:** added

### `tests/bridgeSteps.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,566 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/i18n/zh-CN.json, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcuts, ../src/core/windowEffects, ../src/ui/inkView, ../src/ui/mascotView, ../src/ui/view
- **Inline audit comment:** added

### `tests/bridgeVoice.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,153 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../bridge/openskydive_bridge/messages.json, ../src/i18n/zh-CN.json, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcuts, ../src/ui/view
- **Inline audit comment:** added

### `tests/bridgeWords.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,520 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/bridgeWords, ../src/core/said, ../src/i18n, ../src/i18n
- **Inline audit comment:** added

### `tests/checkCodes.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,205 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../bridge/openskydive_bridge/messages.json, ../src/core/said, ../src/settings/api, ../src/ui/voiceChecklist, ./asCore, ./fakeVoiceSetup, ./fakeWelcomeApi, ../src/welcome/welcomeView
- **Inline audit comment:** added

### `tests/chips.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,175 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: at
- **Imports:** vitest, ../src/ui/chips
- **Inline audit comment:** added

### `tests/controller.test.ts`
- **Type:** test / benchmark (.ts); **size:** 106,531 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RecordingTransport; callables: lost, build, build
- **Imports:** vitest, ../src/core/protocol, ../src/core/overlayState, ../src/core/intent, ../src/core/remoteRouter, ../src/core/shortcutRouter, ../src/transport/transport, ../src/ui/controller
- **Inline audit comment:** added

### `tests/coreErrors.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,577 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: settings, rejects
- **Imports:** @tauri-apps/api/mocks, vitest, ../src/core/said, ../src/settings/settingsView, ../src/settings/tauriSettingsApi, ../src/transport/tauriVoiceSetup, ./asCore, ./fakeSettingsApi
- **Inline audit comment:** added

### `tests/coreEvents.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,790 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/ownWords, ../bridge/openskydive_bridge/messages.json, ../src/i18n/en.json, ../src/i18n
- **Inline audit comment:** added

### `tests/dictationPause.test.ts`
- **Type:** test / benchmark (.ts); **size:** 18,058 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Engine
- **Imports:** vitest, ../src/core/protocol, ../src/ui/controller, ../src/ui/voice
- **Inline audit comment:** added

### `tests/dictationWait.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,256 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Engine
- **Imports:** vitest, ../src/core/protocol, ../src/ui/controller, ../src/ui/voice
- **Inline audit comment:** added

### `tests/duplexController.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,877 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, node:fs, node:os, node:path, vitest, ../src/core/protocol
- **Inline audit comment:** added

### `tests/erasedDictation.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,551 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MacListener
- **Imports:** vitest, ../src/core/protocol, ../src/ui/controller, ../src/ui/voice
- **Inline audit comment:** added

### `tests/fakeSettingsApi.ts`
- **Type:** test / benchmark (.ts); **size:** 6,923 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSettingsApi
- **Imports:** ../src/core/shortcuts, ../src/core/providers, ../src/settings/api, ../src/ui/voiceChecklist, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/fakeTransport.test.ts`
- **Type:** test / benchmark (.ts); **size:** 6,649 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ../src/transport/fakeHistory, vitest, ../src/core/protocol, ../src/transport/fakeTransport
- **Inline audit comment:** added

### `tests/fakeVoiceSetup.ts`
- **Type:** test / benchmark (.ts); **size:** 4,458 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeVoiceSetup
- **Imports:** ../src/ui/voiceChecklist
- **Inline audit comment:** added

### `tests/fakeWelcomeApi.ts`
- **Type:** test / benchmark (.ts); **size:** 4,079 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWelcomeApi
- **Imports:** ../src/welcome/permissionsPage, ../src/welcome/welcomeView, ../src/core/modelRef, ../src/core/providers, ../src/core/shortcuts, ../src/settings/api, ../src/settings/inUse, ../src/settings/modelPicker, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/firstUse.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,788 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: memory
- **Imports:** vitest, ../src/core/overlayState, ../src/ui/firstUse
- **Inline audit comment:** added

### `tests/followUpBox.test.ts`
- **Type:** test / benchmark (.ts); **size:** 9,465 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bar, running
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/core/remoteRouter, ../src/core/shortcutRouter, ../src/core/shortcuts, ../src/ui/controller, ../src/ui/shellSync, ../src/ui/view, ../src/ui/voice
- **Inline audit comment:** added

### `tests/format.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,618 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/format
- **Inline audit comment:** added

### `tests/guideSpoken.test.ts`
- **Type:** test / benchmark (.ts); **size:** 9,960 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcuts, ../src/ui/controller, ../src/ui/shellSync, ../src/ui/view
- **Inline audit comment:** added

### `tests/hardcoded.test.ts`
- **Type:** test / benchmark (.ts); **size:** 6,133 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: outsideMarks
- **Imports:** vitest, ./screens, ../src/i18n
- **Inline audit comment:** added

### `tests/i18n.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,804 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: texts
- **Imports:** node:fs, node:path, vitest, ../src/i18n, ../src/i18n/untranslated.json
- **Inline audit comment:** added

### `tests/inkView.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,325 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/ui/inkView
- **Inline audit comment:** added

### `tests/inputMethodKeys.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,883 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: panel, emit, press
- **Imports:** vitest, ../src/core/intent, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/panelKeys, ../src/ui/view
- **Inline audit comment:** added

### `tests/keepPage.test.ts`
- **Type:** test / benchmark (.ts); **size:** 2,659 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/keepPage
- **Inline audit comment:** added

### `tests/keptVoice.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,657 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: barWith
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/controller
- **Inline audit comment:** added

### `tests/keyHints.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,976 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/panelKeys, ../src/ui/view
- **Inline audit comment:** added

### `tests/keyTrouble.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,831 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcuts, ../src/settings/settingsView, ../src/ui/panelKeys, ../src/ui/view, ./fakeSettingsApi
- **Inline audit comment:** added

### `tests/languageSwitch.test.ts`
- **Type:** test / benchmark (.ts); **size:** 11,790 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Recognition; callables: opened
- **Imports:** vitest, ../src/core/format, ../src/core/overlayState, ../src/core/shortcuts, ../src/settings/api, ../src/i18n, ../src/ui/mascotView, ../src/ui/view, ../src/ui/voice, ../src/welcome/welcomeView, ./fakeVoiceSetup, ./fakeWelcomeApi
- **Inline audit comment:** added

### `tests/main.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,100 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: PageRecognition
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/mainTauri.test.ts`
- **Type:** test / benchmark (.ts); **size:** 2,963 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fakeCore
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/mascotView.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,741 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/ui/mascotView
- **Inline audit comment:** added

### `tests/micHandover.test.ts`
- **Type:** test / benchmark (.ts); **size:** 20,932 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDictation; callables: live
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/controller, ../src/ui/view, ../src/ui/voice, on
- **Inline audit comment:** added

### `tests/micOff.test.ts`
- **Type:** test / benchmark (.ts); **size:** 6,961 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/controller, ../src/ui/micOff, ../src/ui/voice
- **Inline audit comment:** added

### `tests/micReloadTauri.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,539 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/micSetting.test.ts`
- **Type:** test / benchmark (.ts); **size:** 8,945 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/controller
- **Inline audit comment:** added

### `tests/micSettingTauri.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,688 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/modelPicker.test.ts`
- **Type:** test / benchmark (.ts); **size:** 19,663 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeApi; callables: flush
- **Imports:** vitest, ../src/core/modelRef, ../src/core/providers, ../src/settings/api, ../src/settings/modelPicker
- **Inline audit comment:** added

### `tests/modelRef.test.ts`
- **Type:** test / benchmark (.ts); **size:** 682 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/modelRef
- **Inline audit comment:** added

### `tests/oneArrow.test.ts`
- **Type:** test / benchmark (.ts); **size:** 15,464 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: seen
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcutRouter, ./wholeBar
- **Inline audit comment:** added

### `tests/overlayState.test.ts`
- **Type:** test / benchmark (.ts); **size:** 69,465 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: mark, mark, sharing, mark
- **Imports:** vitest, ../src/core/overlayState
- **Inline audit comment:** added

### `tests/panelKeys.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,346 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSource, Overlay; callables: press
- **Imports:** vitest, ../src/core/intent, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/panelKeys
- **Inline audit comment:** added

### `tests/pauseKeyHeld.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,105 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: event, down, up, p, open
- **Imports:** vitest, ../src/core/protocol, ../src/ui/controller, ../src/ui/panelKeys, ../src/core/shortcuts
- **Inline audit comment:** added

### `tests/protocol.test.ts`
- **Type:** test / benchmark (.ts); **size:** 10,120 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:path, vitest, ../src/core/protocol
- **Inline audit comment:** added

### `tests/questionInView.test.ts`
- **Type:** test / benchmark (.ts); **size:** 24,648 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTransport; callables: edges, pass, handle
- **Imports:** node:fs, node:path, vitest, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcutRouter, ../src/core/shortcuts, ../src/transport/transport, ../src/ui/controller, ../src/ui/view
- **Inline audit comment:** added

### `tests/remoteKeepsBox.test.ts`
- **Type:** test / benchmark (.ts); **size:** 2,310 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/remoteRouter.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,000 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: routed
- **Imports:** vitest, ../src/core/overlayState, ../src/core/remoteRouter
- **Inline audit comment:** added

### `tests/ring.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,105 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/ring
- **Inline audit comment:** added

### `tests/said.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,833 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/settings/api, ../src/core/said, ./asCore
- **Inline audit comment:** added

### `tests/screens.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,536 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: drawn, without, told, toldIn, block
- **Imports:** node:fs, node:path, vitest, ../src/i18n, ./screens
- **Inline audit comment:** added

### `tests/screens.ts`
- **Type:** test / benchmark (.ts); **size:** 59,421 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Waits; callables: overruns, visible, refuses, bar, pressNamed, saveQwen, custom, wizard, go, talks …
- **Imports:** ../bridge/openskydive_bridge/messages.json, ../src/i18n, ../src/core/overlayState, ../src/core/protocol, ../src/core/said, ../src/core/shortcuts, ../src/settings/api, ../src/settings/settingsView, ../src/ui/mascotView, ../src/ui/view, ../src/ui/voice, ../src/welcome/welcomeView
- **Inline audit comment:** added

### `tests/settingsKeepsText.test.ts`
- **Type:** test / benchmark (.ts); **size:** 18,303 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/shortcuts, ../src/settings/api, ./fakeVoiceSetup, ../src/settings/settingsView
- **Inline audit comment:** added

### `tests/settingsScroll.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,087 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: rule
- **Imports:** node:fs, node:path, vitest
- **Inline audit comment:** added

### `tests/settingsView.test.ts`
- **Type:** test / benchmark (.ts); **size:** 98,591 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: flush, openWithVoice, open, text, change, names, openInstallable, custom, box, press …
- **Imports:** ../src/i18n, vitest, ../src/core/shortcuts, ../src/settings/api, ../src/ui/voiceChecklist, ../src/settings/settingsView, ./fakeSettingsApi
- **Inline audit comment:** added

### `tests/shellSync.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,898 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: recorder
- **Imports:** vitest, ../src/core/overlayState, ../src/ui/shellSync
- **Inline audit comment:** added

### `tests/shortcutLetters.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,418 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: does
- **Imports:** vitest, ../src/core/intent, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/panelKeys
- **Inline audit comment:** added

### `tests/shortcutRouter.test.ts`
- **Type:** test / benchmark (.ts); **size:** 9,144 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcutRouter, ../src/core/shortcuts
- **Inline audit comment:** added

### `tests/shortcuts.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,832 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: press
- **Imports:** vitest, ../src/core/shortcuts
- **Inline audit comment:** added

### `tests/starPrompt.test.ts`
- **Type:** test / benchmark (.ts); **size:** 5,175 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bar, done, panel, button, finish
- **Imports:** vitest, ../src/ui/starPrompt, ../src/core/overlayState, ../src/core/shortcuts, ../src/ui/view
- **Inline audit comment:** added

### `tests/stopListening.test.ts`
- **Type:** test / benchmark (.ts); **size:** 6,485 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/protocol, ../src/core/shortcutRouter, ../src/ui/controller
- **Inline audit comment:** added

### `tests/talk.test.ts`
- **Type:** test / benchmark (.ts); **size:** 10,395 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/shortcutRouter, ../src/ui/talk, ../src/ui/voiceChecklist, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/tauriTransport.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,964 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeShell
- **Imports:** vitest, ../src/core/protocol, ../src/transport/tauriTransport
- **Inline audit comment:** added

### `tests/typingKeepsKeyboard.test.ts`
- **Type:** test / benchmark (.ts); **size:** 12,571 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: say, overlay, type, watching, moves
- **Imports:** vitest, ../src/core/protocol, ../src/core/remoteRouter, ../src/core/shortcuts, ../src/transport/transport, ../src/ui/controller, ../src/ui/shellSync, ../src/ui/view
- **Inline audit comment:** added

### `tests/view.test.ts`
- **Type:** test / benchmark (.ts); **size:** 186,803 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: label, line, sight, live, scrollArea, tall, listen, area, seen
- **Imports:** node:fs, node:path, vitest, ../src/core/overlayState, ../src/core/shortcuts, ../src/core/shortcutRouter, ../src/core/protocol, ../src/settings/api, ../src/i18n, ./asBridge, ../src/ui/view
- **Inline audit comment:** added

### `tests/voice.test.ts`
- **Type:** test / benchmark (.ts); **size:** 35,668 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSpeech, Recognition, Recognition, Recognition, FakeShell; callables: link
- **Imports:** ../src/i18n, vitest, ../src/core/overlayState, ../src/core/protocol, ../src/ui/controller, ./asCore, ../src/ui/voice, ../src/ui/voice, ../src/ui/voice, ../src/ui/voice, ../src/ui/voice, ../src/ui/voice
- **Inline audit comment:** added

### `tests/voiceNumber.test.ts`
- **Type:** test / benchmark (.ts); **size:** 8,685 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTransport
- **Imports:** vitest, ../src/core/overlayState, ../src/core/intent, ../src/core/protocol, ../src/core/shortcuts, ../src/ui/controller, ../src/ui/view, ../src/transport/transport, ./asBridge
- **Inline audit comment:** added

### `tests/voicePane.test.ts`
- **Type:** test / benchmark (.ts); **size:** 16,819 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/settings/api, ../src/settings/voicePane, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/voiceSetup.test.ts`
- **Type:** test / benchmark (.ts); **size:** 9,706 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/voiceChecklist, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/voiceSetupPlatforms.test.ts`
- **Type:** test / benchmark (.ts); **size:** 11,549 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app, open, skipModel
- **Imports:** @tauri-apps/api/event, @tauri-apps/api/mocks, vitest, ../src/main, ../src/main, ../src/main
- **Inline audit comment:** added

### `tests/voiceSound.test.ts`
- **Type:** test / benchmark (.ts); **size:** 669 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/voiceSound
- **Inline audit comment:** added

### `tests/watchSound.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,436 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/ui/speechConnection
- **Inline audit comment:** added

### `tests/webDictation.test.ts`
- **Type:** test / benchmark (.ts); **size:** 8,582 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Recognition; callables: ends
- **Imports:** vitest, ../src/core/overlayState, ../src/ui/voice
- **Inline audit comment:** added

### `tests/webDictationTauri.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,768 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Refused
- **Imports:** vitest, ../src/main
- **Inline audit comment:** added

### `tests/webView2Dictation.test.ts`
- **Type:** test / benchmark (.ts); **size:** 14,285 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Engine; callables: watch
- **Imports:** vitest, ../src/core/overlayState, ../src/i18n, ../src/ui/speechConnection, ../src/ui/voice
- **Inline audit comment:** added

### `tests/welcomeView.test.ts`
- **Type:** test / benchmark (.ts); **size:** 47,449 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTimer
- **Imports:** vitest, ../src/welcome/permissionsPage, ../src/welcome/welcomeView, ../src/core/modelRef, ../src/core/providers, ../src/settings/api, ./fakeWelcomeApi, ./fakeVoiceSetup
- **Inline audit comment:** added

### `tests/wholeBar.ts`
- **Type:** test / benchmark (.ts); **size:** 3,980 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: WholeBar
- **Imports:** ../src/core/shortcuts, ../src/core/overlayState, ../src/core/protocol, ../src/core/intent, ../src/core/windowEffects, ../src/ui/controller, ../src/ui/view, ../src/ui/voice
- **Inline audit comment:** added

### `tests/windowEffects.test.ts`
- **Type:** test / benchmark (.ts); **size:** 7,841 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest, ../src/core/overlayState, ../src/core/windowEffects
- **Inline audit comment:** added

### `tsconfig.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 428 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `vite.config.ts`
- **Type:** source code / markup (.ts); **size:** 261 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** vitest/config
- **Inline audit comment:** added
