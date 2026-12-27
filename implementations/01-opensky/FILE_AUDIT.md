# File-by-file audit — Opensky

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **671**
- Source/config files annotated: **347**
- Source snapshot bytes before comments: **62,826,190**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.editorconfig`
- **Type:** other project file ([no extension]); **size:** 172 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.gitattributes`
- **Type:** other project file ([no extension]); **size:** 32 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/CODEOWNERS`
- **Type:** CI / repository automation ([no extension]); **size:** 91 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/copilot-instructions.md`
- **Type:** CI / repository automation (.md); **size:** 777 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/dependabot.yml`
- **Type:** CI / repository automation (.yml); **size:** 263 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug-linux.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,649 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug-macos.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,626 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug-windows.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,630 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,644 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/config.yml`
- **Type:** CI / repository automation (.yml); **size:** 992 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/proposal.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,983 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/PULL_REQUEST_TEMPLATE.md`
- **Type:** CI / repository automation (.md); **size:** 1,761 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 10,638 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/linux-downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 3,024 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/verify-downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 13,880 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/windows-arm.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,997 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 137 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.npmrc`
- **Type:** other project file ([no extension]); **size:** 227 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.prettierignore`
- **Type:** other project file ([no extension]); **size:** 23 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `AGENTS.md`
- **Type:** documentation (.md); **size:** 5,924 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ANNOUNCEMENT.md`
- **Type:** documentation (.md); **size:** 7,799 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/ai.js`
- **Type:** source code / markup (.js); **size:** 5,492 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: recognize, serviceFor, serviceName, modelName, isLive, livePair
- **Imports:** none detected
- **Inline audit comment:** added

### `app/audio.js`
- **Type:** source code / markup (.js); **size:** 560 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: PCM
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar-bounds.js`
- **Type:** source code / markup (.js); **size:** 5,345 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: BarBounds; callables: within, trim, onlyRoom, geometry, layout, watchDisplays
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.css`
- **Type:** source code / markup (.css); **size:** 3,162 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.html`
- **Type:** source code / markup (.html); **size:** 2,132 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.js`
- **Type:** source code / markup (.js); **size:** 28,969 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, lastBarButton, wantedWidth, resize, fit, setRoom, announce, refresh, show, answerUpdate …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/browser-commands.js`
- **Type:** source code / markup (.js); **size:** 3,221 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: browserCommand, browserProposal, browserMessage
- **Imports:** ./browser, ./commands, ./controls/cost, ./controls/map
- **Inline audit comment:** added

### `app/browser/control.js`
- **Type:** source code / markup (.js); **size:** 13,056 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: locate, normalize, visible, kind, labelText, label, activeRoot, container, optionFor, stateOf …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/browser/index.js`
- **Type:** source code / markup (.js); **size:** 13,409 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: BrowserError; callables: fail, browserURL, sameOrigin, windowFor, guard, locateControl, call, preview, createBrowser, isOpen …
- **Imports:** node:crypto, ../controls/map, ./control, electron
- **Inline audit comment:** added

### `app/certificates.js`
- **Type:** source code / markup (.js); **size:** 879 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: trustSystem
- **Imports:** node:tls
- **Inline audit comment:** added

### `app/chat-completions.js`
- **Type:** source code / markup (.js); **size:** 13,839 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ChatCompletions; callables: desktopAsText, requestFailure, movesOn, leavesTraces, same
- **Imports:** ./conversation, ./speech, ./chat-stream, ./realtime, ./commands, ./zoom,  + label + ,  + label + 
- **Inline audit comment:** added

### `app/chat-stream.js`
- **Type:** source code / markup (.js); **size:** 8,002 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: IncompleteResponseError; callables: invalid, parse, object, cancel, appendTool, wholeMessage, readMessage
- **Imports:**  + label + 
- **Inline audit comment:** added

### `app/coach.html`
- **Type:** source code / markup (.html); **size:** 657 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/coach.js`
- **Type:** source code / markup (.js); **size:** 1,614 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, tell, guide
- **Imports:** none detected
- **Inline audit comment:** added

### `app/codex.js`
- **Type:** source code / markup (.js); **size:** 22,280 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Server, Subscription; callables: macNode, command, tooOld, inspect, frameHash, correction, start
- **Imports:** node:child_process, node:crypto, node:readline, node:os, node:path, node:fs, ./commands, ./zoom, ./complete, ./local-services, ./realtime, ./speech
- **Inline audit comment:** added

### `app/commands.js`
- **Type:** source code / markup (.js); **size:** 19,281 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: LocalCommands, InvalidPlan, InvalidPosition, InvalidStepCount, InvalidEffect, UnsupportedCommand; callables: appName, normalizeShortcut, withoutCommandPrefix, spoken, cleanTranscript, chineseCommands, local, navigation, repeats, supportsReferences …
- **Imports:** ./languages, ./shortcuts, ./windows-apps, ./controls/cost
- **Inline audit comment:** added

### `app/complete.js`
- **Type:** source code / markup (.js); **size:** 813 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: complete
- **Imports:** ./commands, ./controls/numbers
- **Inline audit comment:** added

### `app/connections.js`
- **Type:** source code / markup (.js); **size:** 10,372 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Refused, Unusable; callables: googleRejection, cancel, checkKey, likelySighted, unlikely, serverRequest, look, ask, answer, localServer …
- **Imports:** ./ai, ./trouble, ./chat-stream, ./gateway-url
- **Inline audit comment:** added

### `app/connector.js`
- **Type:** source code / markup (.js); **size:** 6,486 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Extract; callables: useConnectorFolder, installed, connectorPath, text, extract, installConnector, install
- **Imports:** node:fs, node:path, node:stream/promises, node:stream, node:zlib, ./download
- **Inline audit comment:** added

### `app/controls/answer.js`
- **Type:** source code / markup (.js); **size:** 2,369 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Answer; callables: bare, spokenAnswer
- **Imports:** ../speech, ../wave, ../languages
- **Inline audit comment:** added

### `app/controls/cost.js`
- **Type:** source code / markup (.js); **size:** 7,792 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: named, submits, key, command, cost, needsHand
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/detail.js`
- **Type:** source code / markup (.js); **size:** 2,425 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: jpeg, compositorDetail, displayKey, bindScreen, ensureDisplay, check, check
- **Imports:** ../zoom, ../screen-sample
- **Inline audit comment:** added

### `app/controls/forward-mac.js`
- **Type:** source code / markup (.js); **size:** 3,877 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: accessibility, open, own, close, get, bringForward
- **Imports:** ./window-mac, ./front, koffi
- **Inline audit comment:** added

### `app/controls/front.js`
- **Type:** source code / markup (.js); **size:** 8,561 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: LastApp; callables: mac, string, windows, macWindow, frontWindow, settledWindow, frontApp, bringForward, insistForward, keepFront …
- **Imports:** node:timers/promises, koffi, koffi, koffi, koffi
- **Inline audit comment:** added

### `app/controls/guard.js`
- **Type:** source code / markup (.js); **size:** 66,264 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: Guard; callables: centerButton, expectedState, needsReview, mutates, upToNextLook, signature, repeats, asClick, stale, redrawn …
- **Imports:** node:timers/promises, ./map, ../commands, ../window-only, ./cost
- **Inline audit comment:** added

### `app/controls/linux.js`
- **Type:** source code / markup (.js); **size:** 13,210 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: token, createAdapter, run, check, focus
- **Imports:** node:child_process, ./map
- **Inline audit comment:** added

### `app/controls/mac.js`
- **Type:** source code / markup (.js); **size:** 18,000 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: same, createAdapter, bind, string, flag, choice, pid, bounds, forget, remember …
- **Imports:** node:crypto, ./map, koffi
- **Inline audit comment:** added

### `app/controls/map.js`
- **Type:** source code / markup (.js); **size:** 6,434 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: cleanName, focusData, box, controlMap, center, hints, only, hit, pointTarget, findLabel
- **Imports:** node:crypto
- **Inline audit comment:** added

### `app/controls/numbers.js`
- **Type:** source code / markup (.js); **size:** 6,704 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Numbers; callables: selection, names, numberCommand, layout, crowded, free
- **Imports:** ../commands, ./map
- **Inline audit comment:** added

### `app/controls/outcome.js`
- **Type:** source code / markup (.js); **size:** 10,172 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: scrollMoved, pixel, column, at, difference, flat, places, worth, look, several …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/platform.js`
- **Type:** source code / markup (.js); **size:** 6,891 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Access; callables: macAdapter, close, start, reset, warm, done, invoke, finish, abort, hit …
- **Imports:** node:worker_threads, electron, ./windows, ./linux, ./linux
- **Inline audit comment:** added

### `app/controls/question.js`
- **Type:** source code / markup (.js); **size:** 5,605 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: visible, keyNames, question, pressing, clicking, effect
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review-preload.js`
- **Type:** source code / markup (.js); **size:** 2,657 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: get, frame, edge, read
- **Imports:** electron
- **Inline audit comment:** added

### `app/controls/review.css`
- **Type:** source code / markup (.css); **size:** 1,160 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.html`
- **Type:** source code / markup (.html); **size:** 1,616 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.js`
- **Type:** source code / markup (.js); **size:** 15,893 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: placeOf, around, at, region, patchMatches, apart, differs, movement, pixels, blockOf …
- **Imports:** node:path, electron, ./question, ./map, ../visibility
- **Inline audit comment:** added

### `app/controls/wave-view.js`
- **Type:** source code / markup (.js); **size:** 229 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/window-mac.js`
- **Type:** source code / markup (.js); **size:** 4,246 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: createReader, key, integer, find, windows, createHit
- **Imports:** ../window-only, koffi, koffi
- **Inline audit comment:** added

### `app/controls/windows-helper.cs`
- **Type:** source code / markup (.cs); **size:** 17,753 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: ControlInfo, Place, FocusInfo, ActiveWindow, WindowRect, Pixel, Helper; callables: Same, Real, From, Box, Identity, ActiveWindow, ActiveWindow, Active, Focus, Role …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/windows.js`
- **Type:** source code / markup (.js); **size:** 14,156 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: token, item, snapshotData, sameTarget, helperPath, openHelper, createAdapter, run, finish, cancel …
- **Imports:** node:child_process, node:path, ./map
- **Inline audit comment:** added

### `app/controls/worker.js`
- **Type:** source code / markup (.js); **size:** 693 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:worker_threads, ./mac
- **Inline audit comment:** added

### `app/conversation.js`
- **Type:** source code / markup (.js); **size:** 2,311 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: conversation
- **Imports:** none detected
- **Inline audit comment:** added

### `app/deepseek.js`
- **Type:** source code / markup (.js); **size:** 1,084 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: DeepSeek; callables: deepseekModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/diagnostics.js`
- **Type:** source code / markup (.js); **size:** 3,350 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: desktopCommand, computerCheck, probe, add, available
- **Imports:** ./commands
- **Inline audit comment:** added

### `app/download.js`
- **Type:** source code / markup (.js); **size:** 4,705 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: DownloadError; callables: download, saved, attempt, alive
- **Imports:** node:crypto, node:fs, node:path, node:timers/promises
- **Inline audit comment:** added

### `app/examples.js`
- **Type:** source code / markup (.js); **size:** 2,965 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: box
- **Imports:** none detected
- **Inline audit comment:** added

### `app/gateway-url.js`
- **Type:** source code / markup (.js); **size:** 2,143 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: isLoopback, isPrivateHost, normalizeBaseUrl, chatCompletionsPath
- **Imports:** none detected
- **Inline audit comment:** added

### `app/gemini-wire.js`
- **Type:** source code / markup (.js); **size:** 7,636 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: prompt, google, turn, router, item, message
- **Imports:** ./commands, ./realtime
- **Inline audit comment:** added

### `app/gemini.js`
- **Type:** source code / markup (.js); **size:** 25,837 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ScreenStream, Gemini; callables: finalReply, openingFailure, unchanged, current, fail, setup, retryHandshake, expire
- **Imports:** node:util, node:timers/promises, ./commands, ./pointing, ./speech, ./gemini-wire, ./providers, ./trouble, ./proxy
- **Inline audit comment:** added

### `app/gnome-portal.py`
- **Type:** source code / markup (.py); **size:** 30,601 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Names, Keyboard, Activity, Desktop; callables: layout_keys, can_share, unanswered, describe, main, __init__, layout, active, text, shortcut …
- **Imports:** ctypes, importlib.util, json, os, re, sys, time, gi.repository
- **Inline audit comment:** added

### `app/gnome.js`
- **Type:** source code / markup (.js); **size:** 14,522 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Portal; callables: isGnomeWayland, usesX11Overlay, needsX11Relaunch, relaunchX11, portalDisplay, near, portalPoint, portalSource, current, ended …
- **Imports:** node:child_process, node:path
- **Inline audit comment:** added

### `app/headless/approve.js`
- **Type:** source code / markup (.js); **size:** 4,187 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: openTerminal, escapeCodeUnit, printable, quote, pointer, describe, answer, cleanup, finish, onLine …
- **Imports:** node:fs, node:tty, node:crypto, node:readline
- **Inline audit comment:** added

### `app/headless/capture.js`
- **Type:** source code / markup (.js); **size:** 13,673 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: run, guard, jpeg, png, fit, region, windowId, x11, bounds, grab …
- **Imports:** node:child_process, node:fs/promises, node:os, node:path, ../linux, koffi, koffi
- **Inline audit comment:** added

### `app/headless/cli.js`
- **Type:** source code / markup (.js); **size:** 15,715 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: usageError, usage, parse, selectProvider, defaultDriver, describe, reporter, print, createSession, track …
- **Imports:** node:util, node:readline, ../providers, ../commands, ../workflows, ../controls/numbers, ../diagnostics, ../browser-commands, ../languages, ../input-guard, ../controls/guard, ./runner
- **Inline audit comment:** added

### `app/headless/open.js`
- **Type:** source code / markup (.js); **size:** 3,660 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: linuxFolder, folderPath, detach, createOpen, open
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../commands, ../windows-apps
- **Inline audit comment:** added

### `app/headless/runner.js`
- **Type:** source code / markup (.js); **size:** 8,010 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: toScreen, supported, createRunner, align, atTarget, execute, cancelled, send, read, pause …
- **Imports:** node:timers/promises, ../commands, ../input-guard, ../pointer, ./open
- **Inline audit comment:** added

### `app/headless/target.js`
- **Type:** source code / markup (.js); **size:** 5,740 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: pointer, keyboard, same, changed, cancelled, patch, start, bindTarget, read, focus …
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/helper.html`
- **Type:** source code / markup (.html); **size:** 801 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/helper.js`
- **Type:** source code / markup (.js); **size:** 1,339 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $
- **Imports:** none detected
- **Inline audit comment:** added

### `app/hotkey.js`
- **Type:** source code / markup (.js); **size:** 5,489 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Hotkey; callables: parse, labels, systemShortcuts, conflict
- **Imports:** node:child_process, node:util
- **Inline audit comment:** added

### `app/i18n.js`
- **Type:** source code / markup (.js); **size:** 178,029 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: language, translate, translateDocument, tr, setUiLanguage
- **Imports:** none detected
- **Inline audit comment:** added

### `app/idle.js`
- **Type:** source code / markup (.js); **size:** 1,335 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: idleSince
- **Imports:** none detected
- **Inline audit comment:** added

### `app/input-guard.js`
- **Type:** source code / markup (.js); **size:** 11,244 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: pointerMode, distance, movedDuringAction, watchMovement, alignWindowsPointer, atTarget, windowsKeyboard, held, windowsTyping, windowsClick …
- **Imports:** node:timers/promises, node:timers/promises
- **Inline audit comment:** added

### `app/label-worker.js`
- **Type:** source code / markup (.js); **size:** 3,753 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: mask, createEngine, getEngine, resetEngine, run, handle
- **Imports:** node:worker_threads, node:fs, node:path, node:zlib, tesseract-wasm
- **Inline audit comment:** added

### `app/label.css`
- **Type:** source code / markup (.css); **size:** 3,704 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/label.js`
- **Type:** source code / markup (.js); **size:** 1,943 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: inside, bubble, pointer, placeLabel, placeCaption
- **Imports:** none detected
- **Inline audit comment:** added

### `app/languages.js`
- **Type:** source code / markup (.js); **size:** 5,925 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: name, languageCode, whisperLanguage, languageInstructions, phraseId, shortcutLanguage, withoutTrailingPunctuation, sentence, normalize, stopText …
- **Imports:** ./phrases.json
- **Inline audit comment:** added

### `app/linux.js`
- **Type:** source code / markup (.js); **size:** 17,390 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, chord, desktopApps, start, launch, rule, giveBack, linux, supported, dispatch …
- **Imports:** node:child_process, node:os, ./gnome, ./commands, ./wayland, ./x11-keys
- **Inline audit comment:** added

### `app/local-services.js`
- **Type:** source code / markup (.js); **size:** 14,677 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperUnavailable; callables: endpoint, usePackagedWhisper, canPreviewSpeech, get, localModel, studioId, studioModel, verifyOllama, ready, localSetup …
- **Imports:** ./languages, ./commands, ./i18n
- **Inline audit comment:** added

### `app/local-vision.js`
- **Type:** source code / markup (.js); **size:** 20,761 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: LocalVision; callables: format, at, step, strict, waits, stuck, marker, requestError
- **Imports:** ./conversation, ./commands, ./zoom, ./complete, ./controls/map, ./realtime, ./speech, ./local-services
- **Inline audit comment:** added

### `app/login.js`
- **Type:** source code / markup (.js); **size:** 7,480 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Login; callables: quote, entryValue, command, program, disabled, owned
- **Imports:** node:fs, node:os, node:path
- **Inline audit comment:** added

### `app/main.js`
- **Type:** source code / markup (.js); **size:** 153,013 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: tr, provider, namesShared, account, list, setupHandler, packagedPrograms, packagedWhisper, toBar, ui …
- **Imports:** electron, ./linux, ./native, ./gnome, node:fs, node:path, node:crypto, node:child_process, node:util, node:timers/promises, node:net, ./languages
- **Inline audit comment:** added

### `app/menu-preload.js`
- **Type:** source code / markup (.js); **size:** 288 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/menu.css`
- **Type:** source code / markup (.css); **size:** 1,579 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/menu.html`
- **Type:** source code / markup (.html); **size:** 499 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/menu.js`
- **Type:** source code / markup (.js); **size:** 1,687 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/minicpm.js`
- **Type:** source code / markup (.js); **size:** 5,640 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: MiniCPM; callables: end
- **Imports:** ws, ./local-services
- **Inline audit comment:** added

### `app/native.js`
- **Type:** source code / markup (.js); **size:** 16,742 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: quartz, emit, windows, cloaked, standing, className, rectangle, monitorInfo, inBrowser, scan …
- **Imports:** koffi, ./input-guard, ./commands
- **Inline audit comment:** added

### `app/on-device.js`
- **Type:** source code / markup (.js); **size:** 5,833 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ModelServer, OnDevice; callables: program
- **Imports:** node:fs, node:os, node:path, ./whisper, ./download
- **Inline audit comment:** added

### `app/openai.js`
- **Type:** source code / markup (.js); **size:** 3,851 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAI, Google; callables: input, readResponse
- **Imports:** ./vercel, ./chat-stream, ./zoom
- **Inline audit comment:** added

### `app/openrouter.js`
- **Type:** source code / markup (.js); **size:** 1,586 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenRouter, OpenRouterText; callables: catalog, quick
- **Imports:** ./chat-completions, ./vercel, ./providers
- **Inline audit comment:** added

### `app/options.js`
- **Type:** source code / markup (.js); **size:** 1,315 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: flag, setOption
- **Imports:** ./languages, ./input-guard
- **Inline audit comment:** added

### `app/overlay.html`
- **Type:** source code / markup (.html); **size:** 524 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/overlay.js`
- **Type:** source code / markup (.js); **size:** 3,359 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: overlayPoint, place, add, drawBox, drawLine, movePointer, tapPointer
- **Imports:** none detected
- **Inline audit comment:** added

### `app/paste.js`
- **Type:** source code / markup (.js); **size:** 4,082 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: raw, prompt, save, owns, paste
- **Imports:** node:crypto, node:timers/promises
- **Inline audit comment:** added

### `app/permissions.js`
- **Type:** source code / markup (.js); **size:** 4,329 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: OldAccess; callables: available, permissions, requestMicrophone
- **Imports:** node:child_process, node:fs, node:path
- **Inline audit comment:** added

### `app/phrases.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 25,184 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/pipewire.py`
- **Type:** source code / markup (.py); **size:** 12,990 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Cursor, Meta, Chunk, Data, Contents, Buffer, Events, Picture …; callables: value, number, pair, choice, table, read_table, library, pointers, formats, needs …
- **Imports:** ctypes, struct, time
- **Inline audit comment:** added

### `app/pointer.js`
- **Type:** source code / markup (.js); **size:** 3,925 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Pointer, Unseen; callables: ready, gridPoint, offset
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/pointing.js`
- **Type:** source code / markup (.js); **size:** 7,867 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: LabelPool; callables: matchLabel, clean, decodeFrame, readWords, closeLabelWorker, readLabel
- **Imports:** node:worker_threads, electron
- **Inline audit comment:** added

### `app/preload.js`
- **Type:** source code / markup (.js); **size:** 846 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/presence.js`
- **Type:** source code / markup (.js); **size:** 10,082 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Presence; callables: entries, back, task, show, discard, beside
- **Imports:** electron, node:path, ./visibility
- **Inline audit comment:** added

### `app/providers.js`
- **Type:** source code / markup (.js); **size:** 12,589 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: reviewLevel, askLess, listensOnOpen, takeProviderEnvironment, sharesNames, availableKey, modelSettings, customEnvRoot, activeVariable, forgetKey …
- **Imports:** ./languages, ./local-services, ./gateway-url
- **Inline audit comment:** added

### `app/proxy.js`
- **Type:** source code / markup (.js); **size:** 3,953 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ProxiedSocket; callables: direct, proxyIn, systemProxy, find, take, followSystemProxy, followProxy, proxyVariables
- **Imports:** node:http, node:https, ws, ./gateway-url
- **Inline audit comment:** added

### `app/realtime.js`
- **Type:** source code / markup (.js); **size:** 16,694 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Live; callables: toolSteps, connectionFailure, refused
- **Imports:** ./proxy, ./commands
- **Inline audit comment:** added

### `app/screen-sample.js`
- **Type:** source code / markup (.js); **size:** 2,027 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: detailRect, drawScreen, detailSample
- **Imports:** none detected
- **Inline audit comment:** added

### `app/settings.js`
- **Type:** source code / markup (.js); **size:** 30,231 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: followsWindow, here, set, attempt, quietly, languageName, accessRows, fix, add, watchAccess …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup-preload.js`
- **Type:** source code / markup (.js); **size:** 808 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/setup-window.js`
- **Type:** source code / markup (.js); **size:** 11,870 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Setup; callables: whenDrawn, loaded, cancel, once, on
- **Imports:** electron, node:path, ./speech, ./visibility
- **Inline audit comment:** added

### `app/setup.css`
- **Type:** source code / markup (.css); **size:** 12,109 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup.html`
- **Type:** source code / markup (.html); **size:** 1,002 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup.js`
- **Type:** source code / markup (.js); **size:** 46,597 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, mac, here, path, at, rail, announce, copy, link, primary …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/share.js`
- **Type:** source code / markup (.js); **size:** 6,976 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WorkScreen; callables: matches, x11Source, pairX11, fits, primarySource, only, createShare
- **Imports:** none detected
- **Inline audit comment:** added

### `app/shortcuts.js`
- **Type:** source code / markup (.js); **size:** 3,046 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: press, shortcut
- **Imports:** none detected
- **Inline audit comment:** added

### `app/sky.js`
- **Type:** source code / markup (.js); **size:** 6,301 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Sky; callables: hex, mix, css, smooth, puff, step
- **Imports:** none detected
- **Inline audit comment:** added

### `app/speech.js`
- **Type:** source code / markup (.js); **size:** 13,383 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Room, Speech; callables: wave, power, isLoud, noTranscript, cancel
- **Imports:** ./local-services
- **Inline audit comment:** added

### `app/tokens.css`
- **Type:** source code / markup (.css); **size:** 1,644 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/trouble.js`
- **Type:** source code / markup (.js); **size:** 8,712 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: dismiss, googleLocationError, kind, trouble, button, unanswered, unsure
- **Imports:** ./ai
- **Inline audit comment:** added

### `app/trustedrouter.js`
- **Type:** source code / markup (.js); **size:** 1,265 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: TrustedRouter; callables: trustedRouterModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/ui.css`
- **Type:** source code / markup (.css); **size:** 11,140 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/ui.js`
- **Type:** source code / markup (.js); **size:** 6,717 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: icon, draw, h, platformName, setPlatform, btn, two, round, words, opens …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/updates.js`
- **Type:** source code / markup (.js); **size:** 11,451 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Updates; callables: newer, findUpdate, verifyManifest, installsItself
- **Imports:** node:fs, node:path, ./i18n, electron-updater
- **Inline audit comment:** added

### `app/vercel.js`
- **Type:** source code / markup (.js); **size:** 2,072 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperGateway, Vercel, CustomGateway; callables: gatewayModels
- **Imports:** ./chat-completions, ./complete, ./local-services, ./gateway-url, ./providers
- **Inline audit comment:** added

### `app/visibility.js`
- **Type:** source code / markup (.js); **size:** 9,873 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Visibility, MarkVisibility; callables: sameWindow, remap, finish, input, watch, blur, focus, reveal, coverage, part …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wave.js`
- **Type:** source code / markup (.js); **size:** 3,374 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Wave; callables: hash, noise, ridge, drawWave, step, measureAudio, loudness
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wayland.js`
- **Type:** source code / markup (.js); **size:** 4,362 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: scrollSteps, focused, waylandCommands, read, active, target, send, check
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/whisper.js`
- **Type:** source code / markup (.js); **size:** 6,908 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: PackagedServer, WhisperServer; callables: programs, forArm, files, freePort, end
- **Imports:** node:child_process, node:crypto, node:fs, node:net, node:path, node:timers/promises, ./speech
- **Inline audit comment:** added

### `app/window-only.js`
- **Type:** source code / markup (.js); **size:** 4,869 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WindowOnly; callables: requireWindow, sameRect, windowNumber, scopedBatch
- **Imports:** none detected
- **Inline audit comment:** added

### `app/windows-apps.js`
- **Type:** source code / markup (.js); **size:** 3,423 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: office, isFile, registered, openWindowsApp, add
- **Imports:** node:child_process, node:events, node:fs, node:path, koffi
- **Inline audit comment:** added

### `app/windows-capture.js`
- **Type:** source code / markup (.js); **size:** 1,802 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: stored, capturesOff
- **Imports:** koffi
- **Inline audit comment:** added

### `app/workflow-learning.js`
- **Type:** source code / markup (.js); **size:** 3,352 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WorkflowLesson; callables: learningCommand
- **Imports:** ./commands
- **Inline audit comment:** added

### `app/workflows.js`
- **Type:** source code / markup (.js); **size:** 13,019 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: request, managesWorkflows, isWorkflow, json, compile, bind, save, pause, replay, sameWindow …
- **Imports:** node:fs, node:path, node:crypto, node:timers/promises, ./commands, ./languages, ./controls/map, ./workflow-learning
- **Inline audit comment:** added

### `app/x11-idle.js`
- **Type:** source code / markup (.js); **size:** 987 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: saver, x11Idle
- **Imports:** ./x11
- **Inline audit comment:** added

### `app/x11-keys.js`
- **Type:** source code / markup (.js); **size:** 4,927 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: symbol, scriptOf, layout, give, done, spareKeys, present, look, assign, later …
- **Imports:** node:timers/promises, ./x11
- **Inline audit comment:** added

### `app/x11.js`
- **Type:** source code / markup (.js); **size:** 4,953 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: padded, displayOf, cookieFor, field, x11, start, failed, look, ask, answer …
- **Imports:** node:net, node:os, node:path, node:fs/promises
- **Inline audit comment:** added

### `app/zoom.js`
- **Type:** source code / markup (.js); **size:** 7,668 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: View; callables: desktopTool, validRegion, inline, matchesCrop, inside, translate
- **Imports:** ./commands
- **Inline audit comment:** added

### `assets/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 244,086 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 417 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/tray.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,784 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bin/opensky-cli.js`
- **Type:** source code / markup (.js); **size:** 548 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:net, ../app/certificates, ../app/headless/cli
- **Inline audit comment:** added

### `CLAUDE.md`
- **Type:** documentation (.md); **size:** 11 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 18,318 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/bar.css`
- **Type:** source code / markup (.css); **size:** 10,338 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/cut.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,412 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/desktop/build.sh`
- **Type:** source code / markup (.sh); **size:** 1,471 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/desktop/cut.html`
- **Type:** source code / markup (.html); **size:** 9,622 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/desktop/cut.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 2,996 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/desktop/music.py`
- **Type:** source code / markup (.py); **size:** 7,682 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: add, clock, noise, note, kick, rim, air, pad, pop, lift
- **Imports:** pathlib, json, sys, numpy, soundfile, scipy.signal, scipy.ndimage
- **Inline audit comment:** added

### `demo/desktop/README.md`
- **Type:** documentation (.md); **size:** 6,515 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/desktop/render.cjs`
- **Type:** source code / markup (.cjs); **size:** 3,156 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron, node:fs, node:path, node:events, node:child_process
- **Inline audit comment:** added

### `demo/desktop/run.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 3,738 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/desktop/studio.py`
- **Type:** source code / markup (.py); **size:** 11,518 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: rgb, mat, finish, box, tube, ball, torus, line, area, plant
- **Imports:** bpy, sys, json, os, random, mathutils, math, bpy_extras.object_utils
- **Inline audit comment:** added

### `demo/desktop/voice.py`
- **Type:** source code / markup (.py); **size:** 753 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** pathlib, json, sys, numpy, soundfile, kokoro_onnx
- **Inline audit comment:** added

### `demo/desktop/wallpapers.cpp`
- **Type:** source code / markup (.cpp); **size:** 9,425 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: C
- **Imports:** algorithm, cmath, cstdint, cstdio, cstdlib
- **Inline audit comment:** added

### `demo/finish.py`
- **Type:** source code / markup (.py); **size:** 2,809 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ffmpeg, stamp, captions, movie
- **Imports:** pathlib, json, os, subprocess, sys
- **Inline audit comment:** added

### `demo/label.css`
- **Type:** source code / markup (.css); **size:** 1,196 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/label.js`
- **Type:** source code / markup (.js); **size:** 666 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: placeLabel, clamp
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/README.md`
- **Type:** documentation (.md); **size:** 8,840 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/report.cjs`
- **Type:** source code / markup (.cjs); **size:** 2,511 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: median, summarize
- **Imports:** ./results/cues.json, node:fs, node:path
- **Inline audit comment:** added

### `demo/results/astra-fast.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 4,751 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/results/cues.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,042 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/results/gemini-3.8-live.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 3,938 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/results/gemini-4-live.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 4,355 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/results/openrouter.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 3,939 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/results/qwen-local.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 5,576 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/run.cjs`
- **Type:** source code / markup (.cjs); **size:** 12,446 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: file, read, json, ff, invoke, capture, init, picture, record, clock …
- **Imports:** electron, node:fs, node:path, node:url, node:timers/promises, node:child_process, node:events, ../app/local-vision, ../app/codex, ../app/gemini, ../app/providers, ../app/speech
- **Inline audit comment:** added

### `demo/scene.css`
- **Type:** source code / markup (.css); **size:** 6,979 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/scene.html`
- **Type:** source code / markup (.html); **size:** 5,558 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/scene.js`
- **Type:** source code / markup (.js); **size:** 6,278 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: $, unit, ease, mins, setup, draw, titles, spot
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/score.py`
- **Type:** source code / markup (.py); **size:** 5,868 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: add, clock, noise, note, kick, rim, air
- **Imports:** pathlib, json, sys, numpy, soundfile, scipy.signal, scipy.ndimage
- **Inline audit comment:** added

### `demo/voice.py`
- **Type:** source code / markup (.py); **size:** 1,287 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** pathlib, json, sys, numpy, soundfile, kokoro_onnx, scipy.signal
- **Inline audit comment:** added

### `DESIGN.md`
- **Type:** documentation (.md); **size:** 16,091 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/COMPONENTS.md`
- **Type:** documentation (.md); **size:** 17,466 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/FLOWS.md`
- **Type:** documentation (.md); **size:** 17,940 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/legacy.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 136 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/prototype.html`
- **Type:** source code / markup (.html); **size:** 209,779 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `design/SCREENS.md`
- **Type:** documentation (.md); **size:** 18,056 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/access-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 53,962 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/access-drag.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 56,353 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/access.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 62,245 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ai.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 71,397 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-cancelled.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,135 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-click.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 78,635 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-delete.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,792 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-pay.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,118 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-record.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,928 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-send.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,238 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-timeout.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,078 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ask-type.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 75,363 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,652 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-listening.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,228 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-long.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 94,362 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-missed.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,887 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-paused.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 71,139 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-pointer.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,924 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-recording.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,917 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-reply.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 80,335 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-typing.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,755 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar-working.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,514 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/bar.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,422 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/chatgpt-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 62,593 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/chatgpt.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 51,200 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/key-google.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 65,105 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/key-openrouter.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 64,563 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/key-unknown.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 61,067 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/key-which.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 58,204 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/key.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 58,359 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/linux-share.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 56,001 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/linux-voice.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 53,700 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/local-getting.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 62,448 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/local-space.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 58,645 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/local-stopped.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 62,420 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/local.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 59,029 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mark-box.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,248 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mark-label.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 72,307 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mark-line.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,211 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mark-numbers.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 73,709 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-dock.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 73,721 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-mac.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,600 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-mic-off.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 79,831 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-taskbar.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,615 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-tray.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 72,032 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/menu-working.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 78,853 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mic-prompt.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 51,704 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/mic.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 55,973 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-access.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 56,837 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-key.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,949 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-limit.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,760 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-mic-later.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 78,478 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-mic-settings.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 55,638 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-mic.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 57,755 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-offline.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 75,939 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-old-connector.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 79,005 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-protected.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,817 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-ready.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 65,513 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-server.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,911 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-signed-out.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,061 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-signin.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 61,010 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-task.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 73,878 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/off-unsure.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,153 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/practice-1-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 59,020 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/practice-1.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 67,823 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/practice-2.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,487 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/practice-3-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 48,156 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/practice-3.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,855 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/ready.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 63,459 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/server-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,158 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/server-name.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,748 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/server-none.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 69,825 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/server.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 59,702 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-access.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,234 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-ai-google.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 79,110 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-ai.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 77,695 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-ask-never.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 81,645 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-ask.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 78,227 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-checks-off.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 82,726 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-checks.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 82,423 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-commands.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 82,038 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-instructions.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 74,811 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-language.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 70,631 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-more.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 79,993 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-shortcut-record.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 73,734 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-shortcut-taken.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,551 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-shortcut.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 71,383 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-switch.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 79,683 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-updates.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 72,918 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-voice-chatgpt.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,714 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-voice-google.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 75,329 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-voice.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,829 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings-window.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 81,868 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/settings.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 75,983 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/shortcut-done.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 53,368 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/shortcut.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 49,363 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/update-asks-less.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 78,668 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/update-daily.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 81,488 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/update-getting.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 72,819 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/update-manual.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 76,256 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/update-ready.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 75,713 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/voice-heard.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 68,253 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/voice-try.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 61,850 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/welcome.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 55,153 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-ai.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 71,163 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-mic.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 52,971 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-practice.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 66,251 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-settings.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 73,457 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-shortcut.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 47,870 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/screens/win-welcome.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 53,705 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `design/tokens.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 6,772 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/.nojekyll`
- **Type:** other project file ([no extension]); **size:** 0 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/gemini.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 804 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/gemma3-4b.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 909 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/minicpm-saver-repeat.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 608 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/minicpm-saver.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 608 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/minicpm-start.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 551 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/minicpm-warm.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 610 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/overlay.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 133 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen-2b-480.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 956 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen-2b-640.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 917 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen-4b-480.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 916 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen-4b-640.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 917 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen3-vl-2b.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 915 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen3-vl-4b-repeat.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 906 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen3-vl-4b.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 915 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/qwen3-vl-8b.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 915 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/README.md`
- **Type:** test / benchmark (.md); **size:** 2,690 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/command.png`
- **Type:** test / benchmark (.png); **size:** 43,385 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/connect.png`
- **Type:** test / benchmark (.png); **size:** 154,476 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/gemini.png`
- **Type:** test / benchmark (.png); **size:** 145,543 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/listening.png`
- **Type:** test / benchmark (.png); **size:** 58,244 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/openrouter.png`
- **Type:** test / benchmark (.png); **size:** 129,063 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/permissions.png`
- **Type:** test / benchmark (.png); **size:** 168,394 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/screenshots/preferences.png`
- **Type:** test / benchmark (.png); **size:** 127,527 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/scroll-chatgpt.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 1,604 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/scroll-local.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 1,597 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/studio-qwen4-saver.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 920 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/studio-qwen4.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 902 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/whisper-languages.json`
- **Type:** test / benchmark (.json); **size:** 9,299 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/whisper-repeat.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 540 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/whisper.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 540 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/whisper.md`
- **Type:** test / benchmark (.md); **size:** 3,354 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/browser.md`
- **Type:** documentation (.md); **size:** 4,465 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/cli.md`
- **Type:** documentation (.md); **size:** 11,125 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/commands.md`
- **Type:** documentation (.md); **size:** 23,225 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/costs.md`
- **Type:** documentation (.md); **size:** 9,872 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/local.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 3,376,528 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/local.vtt`
- **Type:** other project file (.vtt); **size:** 588 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opensky.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 738,544 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opensky.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 15,707,276 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opensky.vtt`
- **Type:** other project file (.vtt); **size:** 435 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/poster.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 156,277 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/replay.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 111,189 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/replay.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 3,154,192 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/replay.vtt`
- **Type:** other project file (.vtt); **size:** 588 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/shopping-preview.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 160,309 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/shopping.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 154,210 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/shopping.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 3,044,655 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/shopping.vtt`
- **Type:** other project file (.vtt); **size:** 407 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/stargazing-preview.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 147,897 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/stargazing.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 141,818 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/stargazing.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 16,002,428 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/stargazing.vtt`
- **Type:** other project file (.vtt); **size:** 2,693 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/desktop-benchmarks.md`
- **Type:** documentation (.md); **size:** 11,535 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fast-voice.md`
- **Type:** documentation (.md); **size:** 13,761 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 417 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/index.html`
- **Type:** source code / markup (.html); **size:** 29,105 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/index.html-1.png`
- **Type:** binary / media / bundled asset (.png); **size:** 90,080 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/index.html-2.png`
- **Type:** binary / media / bundled asset (.png); **size:** 90,080 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/checkbox.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,716 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/cover.png`
- **Type:** binary / media / bundled asset (.png); **size:** 261,604 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/explorer.js`
- **Type:** source code / markup (.js); **size:** 2,087 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: byId, drawPoint, position
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opensky/index.html`
- **Type:** source code / markup (.html); **size:** 29,876 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opensky/live.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,262 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/pointing.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,685 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/post.css`
- **Type:** source code / markup (.css); **size:** 6,518 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opensky/README.md`
- **Type:** documentation (.md); **size:** 18,469 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opensky/routes.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,376 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/af.md`
- **Type:** documentation (.md); **size:** 15,044 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ak.md`
- **Type:** documentation (.md); **size:** 14,811 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/am.md`
- **Type:** documentation (.md); **size:** 17,691 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ar.md`
- **Type:** documentation (.md); **size:** 17,561 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/az.md`
- **Type:** documentation (.md); **size:** 15,505 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/bg.md`
- **Type:** documentation (.md); **size:** 25,065 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/bn.md`
- **Type:** documentation (.md); **size:** 22,688 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ca.md`
- **Type:** documentation (.md); **size:** 18,449 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/cs.md`
- **Type:** documentation (.md); **size:** 18,193 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/da.md`
- **Type:** documentation (.md); **size:** 17,626 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/de.md`
- **Type:** documentation (.md); **size:** 14,702 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/el.md`
- **Type:** documentation (.md); **size:** 26,714 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/es.md`
- **Type:** documentation (.md); **size:** 14,677 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/et.md`
- **Type:** documentation (.md); **size:** 14,214 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fa.md`
- **Type:** documentation (.md); **size:** 18,551 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fi.md`
- **Type:** documentation (.md); **size:** 18,083 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fil.md`
- **Type:** documentation (.md); **size:** 15,822 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fr.md`
- **Type:** documentation (.md); **size:** 15,098 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/gu.md`
- **Type:** documentation (.md); **size:** 22,122 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ha.md`
- **Type:** documentation (.md); **size:** 14,468 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/he.md`
- **Type:** documentation (.md); **size:** 16,347 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hi.md`
- **Type:** documentation (.md); **size:** 23,330 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hr.md`
- **Type:** documentation (.md); **size:** 17,447 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hu.md`
- **Type:** documentation (.md); **size:** 19,289 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/id.md`
- **Type:** documentation (.md); **size:** 15,057 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ig.md`
- **Type:** documentation (.md); **size:** 15,165 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/it.md`
- **Type:** documentation (.md); **size:** 18,390 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ja.md`
- **Type:** documentation (.md); **size:** 17,381 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/kk.md`
- **Type:** documentation (.md); **size:** 20,399 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/kn.md`
- **Type:** documentation (.md); **size:** 24,743 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ko.md`
- **Type:** documentation (.md); **size:** 17,152 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ln.md`
- **Type:** documentation (.md); **size:** 14,793 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/lt.md`
- **Type:** documentation (.md); **size:** 18,910 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/lv.md`
- **Type:** documentation (.md); **size:** 14,733 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/mg.md`
- **Type:** documentation (.md); **size:** 15,622 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ml.md`
- **Type:** documentation (.md); **size:** 26,971 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/mr.md`
- **Type:** documentation (.md); **size:** 22,595 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ms.md`
- **Type:** documentation (.md); **size:** 15,486 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/nb.md`
- **Type:** documentation (.md); **size:** 17,413 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ne.md`
- **Type:** documentation (.md); **size:** 23,308 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/nl.md`
- **Type:** documentation (.md); **size:** 17,964 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ny.md`
- **Type:** documentation (.md); **size:** 14,966 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/om.md`
- **Type:** documentation (.md); **size:** 15,124 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pa.md`
- **Type:** documentation (.md); **size:** 22,953 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pl.md`
- **Type:** documentation (.md); **size:** 18,394 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pt-BR.md`
- **Type:** documentation (.md); **size:** 18,244 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pt.md`
- **Type:** documentation (.md); **size:** 18,375 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/README.md`
- **Type:** documentation (.md); **size:** 5,413 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ro.md`
- **Type:** documentation (.md); **size:** 18,670 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ru.md`
- **Type:** documentation (.md); **size:** 20,392 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/rw.md`
- **Type:** documentation (.md); **size:** 14,927 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sk.md`
- **Type:** documentation (.md); **size:** 18,150 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sl.md`
- **Type:** documentation (.md); **size:** 17,533 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sn.md`
- **Type:** documentation (.md); **size:** 14,569 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/so.md`
- **Type:** documentation (.md); **size:** 15,272 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sr-Latn.md`
- **Type:** documentation (.md); **size:** 17,647 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sr.md`
- **Type:** documentation (.md); **size:** 24,473 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/st.md`
- **Type:** documentation (.md); **size:** 14,870 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sv.md`
- **Type:** documentation (.md); **size:** 17,746 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sw.md`
- **Type:** documentation (.md); **size:** 15,324 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ta.md`
- **Type:** documentation (.md); **size:** 27,070 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/te.md`
- **Type:** documentation (.md); **size:** 24,110 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/th.md`
- **Type:** documentation (.md); **size:** 23,323 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/tr.md`
- **Type:** documentation (.md); **size:** 15,989 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/uk.md`
- **Type:** documentation (.md); **size:** 25,194 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ur.md`
- **Type:** documentation (.md); **size:** 17,942 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/uz.md`
- **Type:** documentation (.md); **size:** 15,402 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/vi.md`
- **Type:** documentation (.md); **size:** 16,528 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/wo.md`
- **Type:** documentation (.md); **size:** 14,556 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/xh.md`
- **Type:** documentation (.md); **size:** 14,898 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/yo.md`
- **Type:** documentation (.md); **size:** 16,411 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/yue.md`
- **Type:** documentation (.md); **size:** 14,667 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zh-Hant.md`
- **Type:** documentation (.md); **size:** 19,661 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zh.md`
- **Type:** documentation (.md); **size:** 19,581 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zu.md`
- **Type:** documentation (.md); **size:** 14,937 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/latency.md`
- **Type:** documentation (.md); **size:** 16,087 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/linux.md`
- **Type:** documentation (.md); **size:** 13,721 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/llms.txt`
- **Type:** documentation (.txt); **size:** 4,837 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/local.md`
- **Type:** documentation (.md); **size:** 13,690 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/bar-reply.png`
- **Type:** binary / media / bundled asset (.png); **size:** 49,233 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/bar-typing.png`
- **Type:** binary / media / bundled asset (.png); **size:** 18,523 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/preferences.png`
- **Type:** binary / media / bundled asset (.png); **size:** 193,869 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-ask.png`
- **Type:** binary / media / bundled asset (.png); **size:** 93,969 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-main.png`
- **Type:** binary / media / bundled asset (.png); **size:** 113,032 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-more.png`
- **Type:** binary / media / bundled asset (.png); **size:** 118,200 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-voice.png`
- **Type:** binary / media / bundled asset (.png); **size:** 69,636 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/setup-access.png`
- **Type:** binary / media / bundled asset (.png); **size:** 494,172 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/setup-ai.png`
- **Type:** binary / media / bundled asset (.png); **size:** 679,359 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/setup-welcome.png`
- **Type:** binary / media / bundled asset (.png); **size:** 512,881 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/site.css`
- **Type:** source code / markup (.css); **size:** 15,923 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/site.js`
- **Type:** source code / markup (.js); **size:** 13,331 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: $, $$, hash, noise, ridge, hex, mix, css, smooth, peak …
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/sitemap.xml`
- **Type:** source code / markup (.xml); **size:** 247 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/skyline.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,024 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/social.png`
- **Type:** binary / media / bundled asset (.png); **size:** 307,628 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/voice-paths.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,979 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/wallpapers/Daybreak.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 259,025 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/wallpapers/Eclipse.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 499,727 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/wallpapers/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 417 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/wallpapers/index.html`
- **Type:** source code / markup (.html); **size:** 9,323 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/wallpapers/Orbit.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 846,147 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/wallpapers/Tidal.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 507,073 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `GEMINI.md`
- **Type:** documentation (.md); **size:** 13 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `GOVERNANCE.md`
- **Type:** documentation (.md); **size:** 3,796 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,092 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 137,216 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 7,079 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/entitlements.mac.plist`
- **Type:** other project file (.plist); **size:** 454 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/omarchy/opensky.lua`
- **Type:** other project file (.lua); **size:** 636 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/servers/parent.cmake`
- **Type:** other project file (.cmake); **size:** 255 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/servers/parent.cpp`
- **Type:** source code / markup (.cpp); **size:** 399 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Parent
- **Imports:** cstdio, cstdlib, thread
- **Inline audit comment:** added

### `PRODUCT.md`
- **Type:** documentation (.md); **size:** 137,522 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 39,642 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ROADMAP.md`
- **Type:** documentation (.md); **size:** 10,741 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/assets.js`
- **Type:** source code / markup (.js); **size:** 411 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/browser-fixture.js`
- **Type:** source code / markup (.js); **size:** 756 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: waitForFixturePaint
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/browser-smoke.js`
- **Type:** source code / markup (.js); **size:** 15,120 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: click, type, select, run, test, evalFixture, approve, testControls, allow, refuse …
- **Imports:** node:assert/strict, electron, ../app/browser, ./browser-fixture
- **Inline audit comment:** added

### `scripts/check-chatgpt.js`
- **Type:** source code / markup (.js); **size:** 2,501 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: run
- **Imports:** electron, node:fs, node:path, node:timers/promises, node:assert/strict, node:os, ../app/main
- **Inline audit comment:** added

### `scripts/check-dependencies.js`
- **Type:** source code / markup (.js); **size:** 990 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ./check-lockfile
- **Inline audit comment:** added

### `scripts/check-device-model.js`
- **Type:** source code / markup (.js); **size:** 2,116 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: check
- **Imports:** node:assert/strict, node:fs, node:os, node:path, ../app/on-device, ../app/local-vision
- **Inline audit comment:** added

### `scripts/check-gemini.js`
- **Type:** source code / markup (.js); **size:** 3,644 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: check, frame
- **Imports:** ../app/gemini, ../app/providers, ./synthetic-speech, node:fs, node:path
- **Inline audit comment:** added

### `scripts/check-gnome.js`
- **Type:** source code / markup (.js); **size:** 5,064 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: fail, sessions, sharing, until, run, command, label, stop
- **Imports:** electron, node:child_process, node:timers/promises, node:assert/strict, node:fs, node:os, node:path, ../app/gnome, ../app/i18n, ../app/codex, ../app/main
- **Inline audit comment:** added

### `scripts/check-languages.js`
- **Type:** source code / markup (.js); **size:** 3,331 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: clip, measure, main
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../app/local-services, ../app/commands
- **Inline audit comment:** added

### `scripts/check-linux-launch.js`
- **Type:** source code / markup (.js); **size:** 6,376 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: launchEnvironment, hasProfile, checkOwner, run, argsFor, ownsProfile, windowOwner
- **Imports:** node:child_process, node:fs, node:path, node:timers/promises
- **Inline audit comment:** added

### `scripts/check-llama.js`
- **Type:** source code / markup (.js); **size:** 2,153 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: main
- **Imports:** node:assert/strict, node:child_process, node:events, node:path, ../app/on-device
- **Inline audit comment:** added

### `scripts/check-local.js`
- **Type:** source code / markup (.js); **size:** 7,243 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: now, elapsed, picture, log, sample, point, phrase, play, memory, read …
- **Imports:** node:fs, node:path, node:timers/promises, ../app/local-vision, ../app/minicpm, ../app/providers, ../app/local-services, ../app/speech, ./synthetic-speech, ./pointing, electron, node:child_process
- **Inline audit comment:** added

### `scripts/check-lockfile.js`
- **Type:** source code / markup (.js); **size:** 2,028 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkLockfile, checkProject
- **Imports:** node:fs, node:path, ../package.json, ../package-lock.json
- **Inline audit comment:** added

### `scripts/check-mac-launch.js`
- **Type:** source code / markup (.js); **size:** 2,884 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: readId
- **Imports:** node:assert/strict, node:fs, node:path, node:child_process, electron, ../package.json, electron
- **Inline audit comment:** added

### `scripts/check-mac-release.swift`
- **Type:** source code / markup (.swift); **size:** 5,917 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Failure; callables: trusted, setupID, verify
- **Imports:** Foundation, CoreGraphics
- **Inline audit comment:** added

### `scripts/check-overlay-pixels.js`
- **Type:** source code / markup (.js); **size:** 2,966 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: checkOverlayPixels, run, check, tip
- **Imports:** node:assert/strict
- **Inline audit comment:** added

### `scripts/check-scroll-pictures.js`
- **Type:** source code / markup (.js); **size:** 10,611 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: random, some, list, text, article, page, names, small, main, run …
- **Imports:** electron, node:assert/strict, ../app/controls/outcome, electron
- **Inline audit comment:** added

### `scripts/check-scroll.js`
- **Type:** source code / markup (.js); **size:** 7,002 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: NoTurns; callables: now, report, clip, run, request, ms, main
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../app/codex, ../app/local-vision, ../app/local-services, ../app/speech, ./synthetic-speech
- **Inline audit comment:** added

### `scripts/check-sorting.js`
- **Type:** source code / markup (.js); **size:** 6,503 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: main
- **Imports:** ../app/on-device, ../app/local-vision
- **Inline audit comment:** added

### `scripts/check-understanding.js`
- **Type:** source code / markup (.js); **size:** 10,042 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: perform, send, mouse, press, attempt, evaluate, picture, ask, brief, middle …
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../app/codex, ../app/local-vision, ../app/on-device, ../app/controls/guard, ../app/controls/detail, ./understanding-apps
- **Inline audit comment:** added

### `scripts/check-voice.js`
- **Type:** source code / markup (.js); **size:** 8,845 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: random, burst, clip, normal, words, mistakes, play, each, middle, main
- **Imports:** node:crypto, node:fs, node:path, node:timers/promises, ../app/whisper, ../app/local-services, ../app/complete, ../app/commands, ./native-build, ./synthetic-speech
- **Inline audit comment:** added

### `scripts/check-whisper.js`
- **Type:** source code / markup (.js); **size:** 5,493 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: recording, main, read, alive, parent
- **Imports:** node:assert/strict, node:child_process, node:crypto, node:fs, node:path, node:timers/promises, ../app/whisper, ../app/local-services, ../app/languages, ../app/speech, ./spoken-workflow
- **Inline audit comment:** added

### `scripts/costs.js`
- **Type:** source code / markup (.js); **size:** 4,802 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: geminiHourly, hourly, table
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/covers.js`
- **Type:** source code / markup (.js); **size:** 3,403 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: draw
- **Imports:** electron, node:fs, node:path
- **Inline audit comment:** added

### `scripts/demo-previews.js`
- **Type:** source code / markup (.js); **size:** 1,670 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron, node:fs, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/design-screens.js`
- **Type:** source code / markup (.js); **size:** 5,219 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: wait, photograph, run, sheets
- **Imports:** electron, node:fs, node:os, node:path, ./design
- **Inline audit comment:** added

### `scripts/design.js`
- **Type:** source code / markup (.js); **size:** 4,209 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: file, read, css, inject, screens, catalog, slug, raw, countRaw
- **Imports:** node:fs, node:path
- **Inline audit comment:** added

### `scripts/desktop-bench-fixture.js`
- **Type:** source code / markup (.js); **size:** 3,698 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, receive, render, snapshot
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/desktop-bench-window.js`
- **Type:** source code / markup (.js); **size:** 3,992 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: checkPlayer, paint, read, show, before, main, run
- **Imports:** electron, node:assert/strict, ../app/controls/guard, ../app/controls/review, ./desktop-bench-fixture, ./desktop-bench, ./report-task, ./inventory-task
- **Inline audit comment:** added

### `scripts/desktop-bench.js`
- **Type:** source code / markup (.js); **size:** 9,272 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desktop, check, run, trial, benchmark, report
- **Imports:** node:fs, node:path, node:os, node:util, ../app/commands, ../app/controls/guard, ../app/workflows, ../app/workflow-learning, ./desktop-bench-fixture
- **Inline audit comment:** added

### `scripts/figures.js`
- **Type:** source code / markup (.js); **size:** 7,084 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rect, line, dot, figure, routes, box, path, live, x, chart …
- **Imports:** ./results, ./pointing
- **Inline audit comment:** added

### `scripts/inventory-task.js`
- **Type:** source code / markup (.js); **size:** 8,160 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: inventory, inventoryTask, evaluate, reset, frame, pixels, exercise
- **Imports:** node:assert/strict, electron, ../app/controls/review, ../app/local-vision, ./desktop-bench
- **Inline audit comment:** added

### `scripts/llama.js`
- **Type:** source code / markup (.js); **size:** 1,151 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./native-build
- **Inline audit comment:** added

### `scripts/native-build.js`
- **Type:** source code / markup (.js); **size:** 6,171 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: digest, run, windowsOptions, serverBuilds, compile, folder
- **Imports:** node:child_process, node:crypto, node:fs, node:os, node:path, ../app/whisper
- **Inline audit comment:** added

### `scripts/pointing.js`
- **Type:** source code / markup (.js); **size:** 1,071 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: fixture, score
- **Imports:** node:path
- **Inline audit comment:** added

### `scripts/post.js`
- **Type:** source code / markup (.js); **size:** 6,464 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: save
- **Imports:** node:fs, node:path, marked, ./results, ./pointing, ./figures, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/report-task.js`
- **Type:** source code / markup (.js); **size:** 7,538 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: editor, modelTask, reportTask, evaluate, exercise, replay
- **Imports:** node:assert/strict, ../app/local-vision, ../app/workflows, ../app/whisper, ./spoken-workflow, ./desktop-bench
- **Inline audit comment:** added

### `scripts/results.js`
- **Type:** source code / markup (.js); **size:** 4,192 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rows, median, scroll, pointing
- **Imports:** node:fs, node:path, ./pointing
- **Inline audit comment:** added

### `scripts/run-window.js`
- **Type:** source code / markup (.js); **size:** 1,727 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:os, node:path, node:child_process, ../app/gnome, ./windows-arrow-fixture, ./x11-capture, electron
- **Inline audit comment:** added

### `scripts/screen-fixture.js`
- **Type:** source code / markup (.js); **size:** 574 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: twoScreens
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/screenshots.js`
- **Type:** source code / markup (.js); **size:** 3,683 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: find, shot
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../package.json, ../app/codex, ../app/login, ../app/main
- **Inline audit comment:** added

### `scripts/shopping-gif.js`
- **Type:** source code / markup (.js); **size:** 2,420 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: caption
- **Imports:** node:child_process, node:fs, node:os, node:path, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/smoke-browser-commands.js`
- **Type:** source code / markup (.js); **size:** 7,351 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: checkBrowserCommands, reject, done, reply, page, state, review, get, answer, options
- **Imports:** node:assert/strict, node:timers/promises, electron, ../app/controls/review, ./browser-fixture
- **Inline audit comment:** added

### `scripts/smoke-controls.js`
- **Type:** source code / markup (.js); **size:** 6,007 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkControls, isolated, image, press
- **Imports:** electron, node:assert/strict, node:events, node:timers/promises, ../app/controls/review, ../app/i18n, ../app/gnome
- **Inline audit comment:** added

### `scripts/smoke-diagnostics.js`
- **Type:** source code / markup (.js); **size:** 2,935 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: testChecks, inspect
- **Imports:** node:assert/strict, electron
- **Inline audit comment:** added

### `scripts/smoke-setup.js`
- **Type:** source code / markup (.js); **size:** 10,550 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkSetup, find, run, sees, title, next, type, guide, ask, tab
- **Imports:** node:assert/strict, electron, node:timers/promises, ../app/local-services
- **Inline audit comment:** added

### `scripts/smoke-wayland.js`
- **Type:** source code / markup (.js); **size:** 4,862 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: forbidden, run
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:timers/promises, ../app/codex, ../app/workflows, ../app/linux, ../app/main
- **Inline audit comment:** added

### `scripts/smoke-workflows.js`
- **Type:** source code / markup (.js); **size:** 5,685 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: page, testReplay
- **Imports:** node:assert/strict, node:fs, node:path, electron, ../app/controls/guard
- **Inline audit comment:** added

### `scripts/smoke.js`
- **Type:** source code / markup (.js); **size:** 79,253 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: extends; callables: logTiming, checkCompactBounds, until, run, check, secondLaunch, prefs, saved, open, row …
- **Imports:** electron, node:timers/promises, node:net, node:tls, node:assert/strict, ./screen-fixture, ../app/i18n, node:fs, node:path, node:os, node:path, node:path
- **Inline audit comment:** added

### `scripts/spoken-window-apps.js`
- **Type:** source code / markup (.js); **size:** 7,129 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: tell, open, run, draw
- **Imports:** node:fs, electron
- **Inline audit comment:** added

### `scripts/spoken-window.js`
- **Type:** source code / markup (.js); **size:** 20,482 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: log, stop, xdotool, front, verify, until, run, tell, shown, button …
- **Imports:** node:assert/strict, node:child_process, node:fs, node:path, node:timers/promises, electron, ../app/main, ../app/native, ../app/controls/front, koffi
- **Inline audit comment:** added

### `scripts/spoken-workflow.js`
- **Type:** source code / markup (.js); **size:** 2,413 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: spokenWorkflow
- **Imports:** node:assert/strict, node:fs, node:path, ../app/local-services, ../app/local-vision, ../app/workflows
- **Inline audit comment:** added

### `scripts/start.js`
- **Type:** source code / markup (.js); **size:** 660 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ../app/gnome, ./windows-helper, electron
- **Inline audit comment:** added

### `scripts/synthetic-speech.js`
- **Type:** source code / markup (.js); **size:** 833 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: speech
- **Imports:** node:child_process, node:fs, node:path, node:os
- **Inline audit comment:** added

### `scripts/test-release.sh`
- **Type:** source code / markup (.sh); **size:** 1,069 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/test-windows-launch.ps1`
- **Type:** source code / markup (.ps1); **size:** 3,406 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: Check-LaunchEvents
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/two-screens.conf`
- **Type:** other project file (.conf); **size:** 434 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/understanding-apps.js`
- **Type:** source code / markup (.js); **size:** 31,772 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: open, read, draw, inside, draw, draw, edit, draw, draw, on …
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-linux-launch.sh`
- **Type:** source code / markup (.sh); **size:** 775 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-mac.sh`
- **Type:** source code / markup (.sh); **size:** 1,661 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-package.js`
- **Type:** source code / markup (.js); **size:** 4,737 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifyResources
- **Imports:** node:fs, node:path, ./verify-sources, ./verify-programs, builder-util, ../package.json, ../app/whisper
- **Inline audit comment:** added

### `scripts/verify-programs.js`
- **Type:** source code / markup (.js); **size:** 2,419 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifyPrograms, verifyMachine
- **Imports:** node:crypto, node:fs, node:path, ../app/whisper, ../app/on-device, ../app/controls/windows
- **Inline audit comment:** added

### `scripts/verify-sources.js`
- **Type:** source code / markup (.js); **size:** 2,801 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifySources, verifyReleaseIdentity
- **Imports:** node:fs, node:path, @electron/asar
- **Inline audit comment:** added

### `scripts/verify-windows.ps1`
- **Type:** source code / markup (.ps1); **size:** 3,592 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Assert-Publisher
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/whisper.js`
- **Type:** source code / markup (.js); **size:** 3,072 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: requestModel, download, main
- **Imports:** node:fs, node:path, node:timers/promises, ../app/whisper, ./native-build
- **Inline audit comment:** added

### `scripts/windows-arrow-fixture.js`
- **Type:** source code / markup (.js); **size:** 3,211 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: checkRunner, legacyUp, exercise, read, focused
- **Imports:** node:assert/strict, node:timers/promises
- **Inline audit comment:** added

### `scripts/windows-arrows.js`
- **Type:** source code / markup (.js); **size:** 5,648 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: verify
- **Imports:** node:assert/strict, node:timers/promises, ./windows-arrow-fixture, electron, ./windows-wheel-fixture, ../app/native, koffi
- **Inline audit comment:** added

### `scripts/windows-focus-peer.js`
- **Type:** source code / markup (.js); **size:** 835 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./windows-arrow-fixture, ../app/controls/platform
- **Inline audit comment:** added

### `scripts/windows-helper.js`
- **Type:** source code / markup (.js); **size:** 1,975 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: build
- **Imports:** node:child_process, node:crypto, node:fs, node:path, ../app/controls/windows
- **Inline audit comment:** added

### `scripts/windows-readback.js`
- **Type:** source code / markup (.js); **size:** 9,504 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: observer, until, windowForTest, url, handle, verify, run, focused, switchWindow, restore …
- **Imports:** ./windows-arrow-fixture, node:assert/strict, node:child_process, node:events, node:timers/promises, electron, ./windows-typing-fixture, ../app/controls/guard, ../app/input-guard, ../app/controls/review, ../app/visibility, ../app/native
- **Inline audit comment:** added

### `scripts/windows-typing-fixture.js`
- **Type:** source code / markup (.js); **size:** 3,087 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: typeInField, quiet, check, stable, pause
- **Imports:** node:assert/strict, node:timers/promises, ../app/commands, ../app/input-guard
- **Inline audit comment:** added

### `scripts/windows-wheel-fixture.js`
- **Type:** source code / markup (.js); **size:** 6,049 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: scrollSample, pointerTarget, check, firstWheel, read, initial, clickSample, firstClick, read, fresh
- **Imports:** node:assert/strict, node:timers/promises, ../app/commands
- **Inline audit comment:** added

### `scripts/x11-capture.js`
- **Type:** source code / markup (.js); **size:** 4,749 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: checkXvfb, checkPicture, matches, run
- **Imports:** node:assert/strict, node:fs, node:path, electron, ../app/share, electron
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 51,546 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/action-outcomes.test.js`
- **Type:** test / benchmark (.js); **size:** 19,597 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: frame, chance, page, pointed, page, page, both, desk, noop, after
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/controls/outcome, ../app/trouble
- **Inline audit comment:** added

### `test/approval.test.js`
- **Type:** test / benchmark (.js); **size:** 21,492 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tr, click, press, item, ask, ask, block, say, setup, send …
- **Imports:** node:test, node:assert/strict, ../app/controls/cost, ../app/controls/question, ../app/controls/answer, ../app/wave, ../app/controls/guard, ../app/i18n, ../app/commands
- **Inline audit comment:** added

### `test/bar-bounds.test.js`
- **Type:** test / benchmark (.js); **size:** 10,040 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: monitors, resize
- **Imports:** node:test, node:assert/strict, ../app/bar-bounds
- **Inline audit comment:** added

### `test/bar-preview.test.js`
- **Type:** test / benchmark (.js); **size:** 41,482 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: loadBar, element, get, h, text, room, enter, tab, notice, update …
- **Imports:** node:fs, node:path, node:vm, node:test, node:assert/strict, ../app/i18n
- **Inline audit comment:** added

### `test/benchmarks.test.js`
- **Type:** test / benchmark (.js); **size:** 2,257 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/results, ../scripts/pointing, node:fs
- **Inline audit comment:** added

### `test/browser-commands.test.js`
- **Type:** test / benchmark (.js); **size:** 6,525 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tr, tr
- **Imports:** node:test, node:assert/strict, ../app/browser-commands, ../app/controls/question, ../app/i18n
- **Inline audit comment:** added

### `test/browser.test.js`
- **Type:** test / benchmark (.js); **size:** 8,613 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Window; callables: harness
- **Imports:** node:test, node:assert/strict, ../app/browser, node:events
- **Inline audit comment:** added

### `test/capture-binding.test.js`
- **Type:** test / benchmark (.js); **size:** 4,908 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: noop, setup, bind
- **Imports:** node:test, node:assert/strict, ../app/controls/guard
- **Inline audit comment:** added

### `test/certificates.test.js`
- **Type:** test / benchmark (.js); **size:** 4,371 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: use, certificates, file, run, serve, load, talk
- **Imports:** node:assert/strict, node:child_process, node:fs, node:https, node:os, node:path, node:test, node:events, ws, ../app/certificates, node:tls
- **Inline audit comment:** added

### `test/chat-completions.test.js`
- **Type:** test / benchmark (.js); **size:** 21,676 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeClient, words, toolResponse, options, failed, tr, step, toolCall, click, press …
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/i18n, ../app/commands, ../app/openrouter, ../app/vercel, ../app/deepseek
- **Inline audit comment:** added

### `test/chat-stream.test.js`
- **Type:** test / benchmark (.js); **size:** 14,516 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: response, event, delta, tool, calls, streaming, later
- **Imports:** node:test, node:assert/strict, ../app/chat-stream, ../app/openrouter, ../app/vercel
- **Inline audit comment:** added

### `test/codex-command.test.js`
- **Type:** test / benchmark (.js); **size:** 2,485 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:vm, node:module
- **Inline audit comment:** added

### `test/codex-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 2,359 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:fs, node:os, node:path, ../app/codex
- **Inline audit comment:** added

### `test/codex-protocol.test.js`
- **Type:** test / benchmark (.js); **size:** 9,715 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, Mock; callables: withFakeCodex, send, start, call, done
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:timers/promises, node:fs, node:os, node:path, ../app/codex, ../app/connector, ../app/codex
- **Inline audit comment:** added

### `test/connection-save.test.js`
- **Type:** test / benchmark (.js); **size:** 15,548 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, invoke, connect, choose, choose, enter
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:fs, node:module, node:vm, node:events, ../app/providers, ../app/connections
- **Inline audit comment:** added

### `test/connections.test.js`
- **Type:** test / benchmark (.js); **size:** 18,955 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, request, inspect, check, server, says, inspect, reply, inspect, inspect …
- **Imports:** node:test, node:assert/strict, ../app/connections, ../app/gateway-url, ../app/options, ../app/providers, ../app/ai
- **Inline audit comment:** added

### `test/control-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 40,523 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: view, noop, setup, focus, start, painted, link, change
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/controls/guard, ../app/controls/map, ../app/controls/platform, ../app/providers, ../app/options
- **Inline audit comment:** added

### `test/control-references.test.js`
- **Type:** test / benchmark (.js); **size:** 16,245 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: choose, rows, noop, setup, bind, entry, named
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/controls/detail, ../app/controls/map, ../app/commands, ../app/zoom, ../app/vercel
- **Inline audit comment:** added

### `test/conversation.test.js`
- **Type:** test / benchmark (.js); **size:** 6,162 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, reply
- **Imports:** node:test, node:assert/strict, ../app/conversation, ../app/vercel, ../app/local-vision
- **Inline audit comment:** added

### `test/core.test.js`
- **Type:** test / benchmark (.js); **size:** 11,873 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: setup, done
- **Imports:** node:test, node:assert/strict, node:events, ../app/commands, ../app/realtime
- **Inline audit comment:** added

### `test/costs.test.js`
- **Type:** test / benchmark (.js); **size:** 819 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, ../scripts/costs
- **Inline audit comment:** added

### `test/custom-gateway.test.js`
- **Type:** test / benchmark (.js); **size:** 11,500 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: save, key, client, chat, desktop, gateway
- **Imports:** node:test, node:assert/strict, node:http, node:events, ../app/gateway-url, ../app/providers, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/deepseek.test.js`
- **Type:** test / benchmark (.js); **size:** 13,696 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, client, toolStream, desktop
- **Imports:** node:test, node:assert/strict, ../app/deepseek, ../app/commands, ../app/providers
- **Inline audit comment:** added

### `test/demo.test.js`
- **Type:** test / benchmark (.js); **size:** 1,924 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../demo/report.cjs, ../demo/results/cues.json, ../demo/results/gemini-4-live.json
- **Inline audit comment:** added

### `test/design.test.js`
- **Type:** test / benchmark (.js); **size:** 6,196 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: app, parse, light, over
- **Imports:** node:test, node:assert/strict, node:fs, node:path, prettier, ../scripts/design
- **Inline audit comment:** added

### `test/desktop-benchmarks.test.js`
- **Type:** test / benchmark (.js); **size:** 2,317 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/desktop-bench, ../scripts/desktop-bench-fixture
- **Inline audit comment:** added

### `test/desktop-demo.test.js`
- **Type:** test / benchmark (.js); **size:** 1,864 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:path, ../app/commands, ../demo/desktop/run.json, ../demo/desktop/cut.json
- **Inline audit comment:** added

### `test/detail.test.js`
- **Type:** test / benchmark (.js); **size:** 7,041 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: picture, setup
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/controls/detail, ../app/vercel
- **Inline audit comment:** added

### `test/diagnostics.test.js`
- **Type:** test / benchmark (.js); **size:** 4,101 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fail, count
- **Imports:** node:test, node:assert/strict, ../app/diagnostics
- **Inline audit comment:** added

### `test/early-transcription.test.js`
- **Type:** test / benchmark (.js); **size:** 30,848 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, input, busySpeech, input, waiting, push, push, push, roomSpeech, push
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:timers/promises, ../app/local-services, ../app/speech, ../app/local-vision, ../app/vercel, ../app/openrouter, ../app/deepseek, ../app/complete
- **Inline audit comment:** added

### `test/fixtures/blue.jpg`
- **Type:** test / benchmark (.jpg); **size:** 2,817 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/circle-blue.jpg`
- **Type:** test / benchmark (.jpg); **size:** 10,478 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/circle-green.jpg`
- **Type:** test / benchmark (.jpg); **size:** 9,811 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/circle-red.jpg`
- **Type:** test / benchmark (.jpg); **size:** 10,316 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/daily-report.pcm`
- **Type:** test / benchmark (.pcm); **size:** 48,126 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/red.jpg`
- **Type:** test / benchmark (.jpg); **size:** 2,798 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/stop-listening.pcm`
- **Type:** test / benchmark (.pcm); **size:** 28,828 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/ui-strings.js`
- **Type:** test / benchmark (.js); **size:** 2,513 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: files, walk, text, tree, translated, written
- **Imports:** node:fs, node:path, prettier/plugins/babel
- **Inline audit comment:** added

### `test/front.test.js`
- **Type:** test / benchmark (.js); **size:** 4,227 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk, opened
- **Imports:** node:test, node:assert/strict, ../app/controls/front
- **Inline audit comment:** added

### `test/gemini.test.js`
- **Type:** test / benchmark (.js); **size:** 54,952 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket, extends, extends, extends; callables: results, picture, setup, start, videos, tr, tr, word, read, scroll …
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/gemini, ../app/commands, ../app/controls/guard, ../app/trouble, ../app/i18n, ../app/input-guard, ../app/providers, ../app/controls/guard
- **Inline audit comment:** added

### `test/gnome-pointer.py`
- **Type:** test / benchmark (.py); **size:** 33,693 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: KeyboardTest, GrantTest, FrameTest, StreamTest, LeavingTest, PointerCase, InitialPointerTest, SilentScreenTest …; callables: picture, setUp, sources, assert_paused, test_settings_require_the_input_source_schema_and_both_keys, test_empty_ambiguous_and_unknown_sources_do_not_send_keys, test_recent_variant_and_non_latin_shortcut, test_input_method_paste_rechecks_the_source_after_the_clipboard_wait, start, test_a_missing_portal_says_what_to_install …
- **Imports:** ctypes, runpy, unittest, pathlib, unittest.mock
- **Inline audit comment:** added

### `test/gnome.test.js`
- **Type:** test / benchmark (.js); **size:** 27,059 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: helper, spawn, area, quiet, state
- **Imports:** node:test, node:assert/strict, node:events, node:child_process, node:path, ../app/gnome, ../app/linux, ../app/permissions
- **Inline audit comment:** added

### `test/gtk-delivery.py`
- **Type:** test / benchmark (.py); **size:** 6,164 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: position, x11, wait_for, observe, adapter, start_reply
- **Imports:** json, os, re, runpy, subprocess, sys, time, pathlib, unittest.mock, gi, gi.repository
- **Inline audit comment:** added

### `test/headless-approve.test.js`
- **Type:** test / benchmark (.js); **size:** 6,630 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: terminal, ask, count
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:events, node:stream, ../app/headless/approve
- **Inline audit comment:** added

### `test/headless-capture.test.js`
- **Type:** test / benchmark (.js); **size:** 12,152 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fake, exec, pngHeader, macExec, captureWith
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, ../app/headless/capture
- **Inline audit comment:** added

### `test/headless-cli.test.js`
- **Type:** test / benchmark (.js); **size:** 60,489 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model, FakeClient, extends; callables: run, detectedGateway, ask, message, interruptible, exec, send, interrupt, until, typed …
- **Imports:** node:module, node:test, node:assert/strict, node:events, node:stream, node:timers/promises, node:child_process, node:events, node:fs, node:os, node:path, ../app/headless/runner
- **Inline audit comment:** added

### `test/headless-runner.test.js`
- **Type:** test / benchmark (.js); **size:** 22,030 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk, runner, input, at, before, delay, fakeSpawn, open, write, open …
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:events, ../app/headless/runner, ../app/headless/open, ../app/windows-apps
- **Inline audit comment:** added

### `test/i18n.test.js`
- **Type:** test / benchmark (.js); **size:** 8,515 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: gaps, tr
- **Imports:** node:test, node:assert/strict, ../app/i18n, ../app/commands, ./fixtures/ui-strings, ../app/i18n, ../app/i18n, ../app/i18n, ../app/ai, ../app/trouble, ../app/examples, ../app/permissions
- **Inline audit comment:** added

### `test/idle.test.js`
- **Type:** test / benchmark (.js); **size:** 3,528 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk
- **Imports:** node:test, node:assert/strict, ../app/idle
- **Inline audit comment:** added

### `test/input-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 12,033 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: point, state, pixel, nothing, check, keySamples, held, approvalKeys, enterKeys, move …
- **Imports:** node:test, node:assert/strict, ../app/input-guard
- **Inline audit comment:** added

### `test/keyboard-approval.test.js`
- **Type:** test / benchmark (.js); **size:** 54,797 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: extends; callables: desktop, read, turn, hyprland, focus, blur, remap, down, lift, pause …
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, node:events, ../app/linux, ../app/controls/front, ../app/controls/front, node:child_process, node:path, node:readline
- **Inline audit comment:** added

### `test/languages.test.js`
- **Type:** test / benchmark (.js); **size:** 10,851 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: examples, request, downloads
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/commands, ../app/languages, ../app/phrases.json, ../app/providers, ../app/local-services
- **Inline audit comment:** added

### `test/linux-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 12,660 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec, exec
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/controls/linux
- **Inline audit comment:** added

### `test/linux-launch.test.js`
- **Type:** test / benchmark (.js); **size:** 8,815 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: launchFixture, check, sourceArgs
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:path, node:vm, ../app/gnome, ../scripts/check-linux-launch, node:path, ../app/gnome
- **Inline audit comment:** added

### `test/linux.test.js`
- **Type:** test / benchmark (.js); **size:** 16,881 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec, opened
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:timers/promises, ../app/linux
- **Inline audit comment:** added

### `test/local-punctuation.test.js`
- **Type:** test / benchmark (.js); **size:** 5,287 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: hear, saved, run
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../app/commands, ../app/controls/numbers, ../app/local-services, ../app/workflows
- **Inline audit comment:** added

### `test/local-services.test.js`
- **Type:** test / benchmark (.js); **size:** 5,511 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, timedOut, request, expire, request
- **Imports:** node:test, node:assert/strict, ../app/local-services, ../app/commands
- **Inline audit comment:** added

### `test/local-vision.test.js`
- **Type:** test / benchmark (.js); **size:** 26,582 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, studioInfo, setup, tr, tr, expire, timedOut, onDevice, ask, click …
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/trouble, ../app/commands, ../app/i18n, ../app/i18n
- **Inline audit comment:** added

### `test/local.test.js`
- **Type:** test / benchmark (.js); **size:** 11,867 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: ok, studio, liveHealth, callbacks, connected
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/local-services, ../app/local-vision, ../app/minicpm
- **Inline audit comment:** added

### `test/lockfile.test.js`
- **Type:** test / benchmark (.js); **size:** 1,955 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, ../scripts/check-lockfile
- **Inline audit comment:** added

### `test/login.test.js`
- **Type:** test / benchmark (.js); **size:** 15,048 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: temp, desktop, execValue, execArgs, file, login, starts, fakeApp
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../app/login
- **Inline audit comment:** added

### `test/long-approval.test.js`
- **Type:** test / benchmark (.js); **size:** 3,574 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: BrowserWindow; callables: tr, ask
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:module, node:vm, ../app/i18n
- **Inline audit comment:** added

### `test/mac-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 22,128 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Worker, Worker; callables: fixture, point, size, add, retain, put, target, loadAccess, load
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:vm, ../app/controls/mac, ../app/controls/platform, ../app/controls/guard
- **Inline audit comment:** added

### `test/mac-forward.test.js`
- **Type:** test / benchmark (.js); **size:** 2,705 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, ../app/controls/forward-mac
- **Inline audit comment:** added

### `test/mac-release-startup.test.js`
- **Type:** test / benchmark (.js); **size:** 735 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:child_process, node:path
- **Inline audit comment:** added

### `test/mac-scroll.test.js`
- **Type:** test / benchmark (.js); **size:** 1,224 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, koffi, ../app/native
- **Inline audit comment:** added

### `test/mac-typing.test.js`
- **Type:** test / benchmark (.js); **size:** 5,286 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: type, calculator, pieces
- **Imports:** node:test, node:assert/strict, ../app/native, ../app/input-guard
- **Inline audit comment:** added

### `test/minicpm.test.js`
- **Type:** test / benchmark (.js); **size:** 3,429 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: ok, liveHealth, connected
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/minicpm
- **Inline audit comment:** added

### `test/native-build.test.js`
- **Type:** test / benchmark (.js); **size:** 2,777 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, node:fs, node:os, node:path, ../scripts/native-build, ../scripts/native-build, ../app/whisper
- **Inline audit comment:** added

### `test/numbers.test.js`
- **Type:** test / benchmark (.js); **size:** 15,127 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, parse
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/commands, ../app/controls/numbers, ../app/vercel, ../app/local-vision
- **Inline audit comment:** added

### `test/ollama.test.js`
- **Type:** test / benchmark (.js); **size:** 7,471 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/local-services
- **Inline audit comment:** added

### `test/onboarding.test.js`
- **Type:** test / benchmark (.js); **size:** 13,161 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: router, mock, push, open, plist, make
- **Imports:** node:test, node:assert/strict, ../app/providers, ../app/permissions, ../app/visibility, ../app/openrouter, ../app/speech, node:fs, node:path, ../package.json, ../package.json
- **Inline audit comment:** added

### `test/openai.test.js`
- **Type:** test / benchmark (.js); **size:** 6,065 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: stream, completed, message, call, client
- **Imports:** node:test, node:assert/strict, ../app/openai, ../app/local-services, ../app/providers
- **Inline audit comment:** added

### `test/paste.test.js`
- **Type:** test / benchmark (.js); **size:** 9,898 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ClipboardItem; callables: raw, place, run, reply, stalled
- **Imports:** node:test, node:assert/strict, ../app/paste
- **Inline audit comment:** added

### `test/pointer.test.js`
- **Type:** test / benchmark (.js); **size:** 6,926 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk, fine, act, check, check, delay, read
- **Imports:** node:test, node:assert/strict, ../app/pointer
- **Inline audit comment:** added

### `test/pointing-pool.test.js`
- **Type:** test / benchmark (.js); **size:** 13,666 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWorker; callables: wait, decode, poolWith, word, find, find, job, engineFor, create, shared
- **Imports:** node:test, node:assert/strict, node:events, ../app/pointing, ../app/label-worker
- **Inline audit comment:** added

### `test/preload.test.js`
- **Type:** test / benchmark (.js); **size:** 4,617 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: load, bar, review
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:vm
- **Inline audit comment:** added

### `test/presence.test.js`
- **Type:** test / benchmark (.js); **size:** 13,382 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: extends, extends, extends, extends, extends; callables: tr, ids, screen, loadMenu, loadPresence, trayMenu, open, close
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:module, node:path, node:vm
- **Inline audit comment:** added

### `test/provider-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 5,575 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: read, save, at
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/providers, node:child_process
- **Inline audit comment:** added

### `test/proxy.test.js`
- **Type:** test / benchmark (.js); **size:** 6,511 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: resolve
- **Imports:** node:assert/strict, node:http, node:test, node:events, ../app/proxy
- **Inline audit comment:** added

### `test/realtime.test.js`
- **Type:** test / benchmark (.js); **size:** 14,576 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: setup, speech, tr, folder
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/realtime, ../app/i18n, ../app/realtime
- **Inline audit comment:** added

### `test/setup-voice.test.js`
- **Type:** test / benchmark (.js); **size:** 7,598 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: voiceSetup, load, open, invoke, speak
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:module, node:vm
- **Inline audit comment:** added

### `test/setup-window.test.js`
- **Type:** test / benchmark (.js); **size:** 19,201 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: renderSetup, submit, fixture
- **Imports:** node:test, node:assert/strict, node:events, node:module, ../app/setup-window, node:fs, node:vm, ../app/ai, ../app/ai, ../app/ai, ../app/ai, node:fs
- **Inline audit comment:** added

### `test/setup.test.js`
- **Type:** test / benchmark (.js); **size:** 27,876 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: folder, tr, keyboard, apple, used, save, fail, shortcutPage, press, reply …
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, node:vm, node:zlib, ../app/hotkey, ../app/download, ../app/connector, ../app/on-device
- **Inline audit comment:** added

### `test/share.test.js`
- **Type:** test / benchmark (.js); **size:** 17,549 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: source, later, unused, number, open, number
- **Imports:** node:test, node:assert/strict, ../app/native, ../app/share, ../scripts/screen-fixture
- **Inline audit comment:** added

### `test/shortcuts.test.js`
- **Type:** test / benchmark (.js); **size:** 18,855 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/linux, ../app/local-vision, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/spoken-workflow.test.js`
- **Type:** test / benchmark (.js); **size:** 1,863 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/spoken-workflow
- **Inline audit comment:** added

### `test/subscription.test.js`
- **Type:** test / benchmark (.js); **size:** 40,348 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, extends, extends, extends, extends, extends, VisionOnly, Fast …; callables: client, screenshot, catalog, desktopCall, withWhisper, push, push, call
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/codex, ../app/commands, ../app/speech, ../app/local-services, node:timers/promises, ../app/i18n
- **Inline audit comment:** added

### `test/target-check.test.js`
- **Type:** test / benchmark (.js); **size:** 76,563 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: nativeImage, loadReview, box, fine, desktop, look, stops, ask, press, after …
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, ../app/controls/guard
- **Inline audit comment:** added

### `test/trustedrouter.test.js`
- **Type:** test / benchmark (.js); **size:** 4,531 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/trustedrouter, ../app/providers
- **Inline audit comment:** added

### `test/typed-command.test.js`
- **Type:** test / benchmark (.js); **size:** 48,549 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client, Client, Client, Client, Client, Client, Client, Client …; callables: loadCommand, stub, submit, tr, running, select, refusal, image, read, words
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:module, node:vm, node:events, node:timers/promises, ../app/commands, ../app/controls/front, ../app/controls/front
- **Inline audit comment:** added

### `test/updates.test.js`
- **Type:** test / benchmark (.js); **size:** 16,949 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: release, latest, fixture, daily, installs, image, asked
- **Imports:** node:test, node:assert/strict, ../app/updates, ../app/i18n
- **Inline audit comment:** added

### `test/vercel.test.js`
- **Type:** test / benchmark (.js); **size:** 10,382 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, tool, client
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/providers, ../app/local-services
- **Inline audit comment:** added

### `test/verify-programs.test.js`
- **Type:** test / benchmark (.js); **size:** 4,900 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: check, own, put, check
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, ../scripts/verify-programs, ../app/whisper, ../app/on-device, ../app/controls/windows, ../package.json, ../scripts/verify-programs
- **Inline audit comment:** added

### `test/verify-sources.test.js`
- **Type:** test / benchmark (.js); **size:** 3,732 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, check, check
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, @electron/asar, ../scripts/verify-sources
- **Inline audit comment:** added

### `test/verify-windows.ps1`
- **Type:** test / benchmark (.ps1); **size:** 6,496 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: Get-AuthenticodeSignature, Expect-Failure, Test-Launch, Get-Process, Start-Sleep, Start-Process, Get-WinEvent
- **Imports:** none detected
- **Inline audit comment:** added

### `test/wave.test.js`
- **Type:** test / benchmark (.js); **size:** 1,056 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/wave
- **Inline audit comment:** added

### `test/wayland.test.js`
- **Type:** test / benchmark (.js); **size:** 6,389 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, reply
- **Imports:** node:test, node:assert/strict, ../app/linux, ../app/commands
- **Inline audit comment:** added

### `test/website.test.js`
- **Type:** test / benchmark (.js); **size:** 1,966 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../package.json
- **Inline audit comment:** added

### `test/whisper-download.test.js`
- **Type:** test / benchmark (.js); **size:** 4,058 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: busy, build
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:vm, ../app/whisper, ../scripts/native-build
- **Inline audit comment:** added

### `test/whisper.test.js`
- **Type:** test / benchmark (.js); **size:** 19,523 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, healthy, fixture, spawn, list, request, speak, read, spoken, request …
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:os, node:path, ../app/whisper, ../app/on-device, ../app/local-vision, ../app/local-services, ../app/i18n, ../app/speech
- **Inline audit comment:** added

### `test/window-lifecycle.test.js`
- **Type:** test / benchmark (.js); **size:** 10,268 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fakeWindow, assertAlive, area, focus
- **Imports:** node:test, node:assert/strict, node:timers/promises, node:events, node:fs, node:path, ../app/visibility, ../app/visibility
- **Inline audit comment:** added

### `test/window-only.test.js`
- **Type:** test / benchmark (.js); **size:** 5,269 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, ../app/window-only, ../app/options, ../app/controls/guard, ../app/window-only
- **Inline audit comment:** added

### `test/windows-apps.test.js`
- **Type:** test / benchmark (.js); **size:** 7,739 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: launch, exists
- **Imports:** node:test, node:assert/strict, node:events, ../app/commands, ../app/windows-apps
- **Inline audit comment:** added

### `test/windows-arrow-fixture.test.js`
- **Type:** test / benchmark (.js); **size:** 3,891 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, send
- **Imports:** node:assert/strict, node:events, node:test, ../scripts/windows-arrow-fixture
- **Inline audit comment:** added

### `test/windows-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 32,742 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Check; callables: bridge, at, ask, at, keys, turn, ready, probe, start
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:os, node:path, node:stream, node:child_process, ../app/controls/windows, ../app/controls/guard, ../app/controls/platform, ../scripts/windows-helper
- **Inline audit comment:** added

### `test/windows-extended-keys.test.js`
- **Type:** test / benchmark (.js); **size:** 15,041 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: events, at, next, mock, attempt, write, take
- **Imports:** node:test, node:assert/strict, ../app/native, ../app/trouble
- **Inline audit comment:** added

### `test/windows-handover.test.js`
- **Type:** test / benchmark (.js); **size:** 85,281 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desktop, pass, passes, next, nearest, shared, submit, ends, slowBlur, working …
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, node:events, node:stream, ../app/input-guard, ../app/controls/platform, ../app/controls/windows, ../app/visibility, ../app/codex
- **Inline audit comment:** added

### `test/windows-pixels.test.js`
- **Type:** test / benchmark (.js); **size:** 3,044 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: create, source
- **Imports:** node:test, node:assert/strict, node:fs, node:vm, ../app/pointer, ../app/input-guard
- **Inline audit comment:** added

### `test/windows-readback.test.js`
- **Type:** test / benchmark (.js); **size:** 2,757 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../scripts/windows-typing-fixture
- **Inline audit comment:** added

### `test/windows-wheel-fixture.test.js`
- **Type:** test / benchmark (.js); **size:** 7,556 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, clickFixture
- **Imports:** node:assert/strict, node:events, node:test, ../scripts/windows-wheel-fixture
- **Inline audit comment:** added

### `test/workflows.test.js`
- **Type:** test / benchmark (.js); **size:** 30,383 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, button, named, reader, attempt
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:os, ../app/workflows, ../app/workflow-learning, ../app/commands, ../app/chat-completions, ../app/local-vision, ../app/controls/guard, ../scripts/desktop-bench
- **Inline audit comment:** added

### `test/x11-capture.test.js`
- **Type:** test / benchmark (.js); **size:** 2,433 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, node:test, node:vm, ../scripts/x11-capture
- **Inline audit comment:** added

### `test/x11-fields.py`
- **Type:** test / benchmark (.py); **size:** 1,234 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: record_tab, report, request
- **Imports:** json, sys, tkinter
- **Inline audit comment:** added

### `test/x11-idle.test.js`
- **Type:** test / benchmark (.js); **size:** 6,180 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: entry, u16, server, send, reply, size, find
- **Imports:** node:test, node:assert/strict, node:net, node:fs, node:os, node:path, node:events, ../app/x11-idle, ../app/x11
- **Inline audit comment:** added

### `test/x11-keys.test.js`
- **Type:** test / benchmark (.js); **size:** 6,087 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: keyboard, exec, check, moved
- **Imports:** node:test, node:assert/strict, node:net, node:events, node:timers/promises, ../app/x11-keys, ../app/linux
- **Inline audit comment:** added

### `test/zoom.test.js`
- **Type:** test / benchmark (.js); **size:** 16,996 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: picture, setup, chat, current, current
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/openai, ../app/zoom, ../app/local-vision, ../app/commands
- **Inline audit comment:** added
