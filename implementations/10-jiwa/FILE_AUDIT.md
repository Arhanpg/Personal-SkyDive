# File-by-file audit — Jiwa

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **389**
- Source/config files annotated: **337**
- Source snapshot bytes before comments: **8,987,643**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.gitattributes`
- **Type:** other project file ([no extension]); **size:** 99 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/ABOUT.md`
- **Type:** CI / repository automation (.md); **size:** 824 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 4,133 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 488 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.npmrc`
- **Type:** other project file ([no extension]); **size:** 224 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ANALYTICS.md`
- **Type:** documentation (.md); **size:** 2,341 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/ai.js`
- **Type:** source code / markup (.js); **size:** 5,868 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: recognize, serviceFor, serviceName, modelName, isLive, livePair
- **Imports:** none detected
- **Inline audit comment:** added

### `app/aimlapi.js`
- **Type:** source code / markup (.js); **size:** 1,484 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: AIMLAPI; callables: aimlapiModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/analytics.js`
- **Type:** source code / markup (.js); **size:** 6,306 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: payload, allowed, page, createTransport, initialize, analytics, send, start, toggle
- **Imports:** node:crypto, electron
- **Inline audit comment:** added

### `app/audio.js`
- **Type:** source code / markup (.js); **size:** 1,937 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: PCM
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar-bounds.js`
- **Type:** source code / markup (.js); **size:** 2,015 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: BarBounds; callables: within
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.css`
- **Type:** source code / markup (.css); **size:** 3,794 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.html`
- **Type:** source code / markup (.html); **size:** 2,324 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.js`
- **Type:** source code / markup (.js); **size:** 22,777 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, wantedWidth, resize, shortcutHint, fit, setRoom, announce, refresh, show, closeSheet …
- **Imports:**  + (track.label || 
- **Inline audit comment:** added

### `app/brand.css`
- **Type:** source code / markup (.css); **size:** 1,382 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/browser-tabs.js`
- **Type:** source code / markup (.js); **size:** 13,504 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: browserName, validateTab, tabCommand, action, targets, closeTabs, read, openTab, read, navigateTab …
- **Imports:** node:timers/promises, ./browser-voice
- **Inline audit comment:** added

### `app/browser-voice.js`
- **Type:** source code / markup (.js); **size:** 13,309 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: pageScroll, wheelCommand, browserControl, tabWords, tabContext, mapSearch, destination, destinationURL, liveBrowserSpeech
- **Imports:** ./workspace, ./workspace
- **Inline audit comment:** added

### `app/chat-completions.js`
- **Type:** source code / markup (.js); **size:** 11,741 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ChatCompletions; callables: desktopAsText, requestFailure
- **Imports:** ./conversation, ./speech, ./chat-stream, ./realtime, ./commands,  + label + ,  + label + 
- **Inline audit comment:** added

### `app/chat-stream.js`
- **Type:** source code / markup (.js); **size:** 7,861 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: IncompleteResponseError; callables: invalid, parse, object, cancel, appendTool, readMessage
- **Imports:**  + label + 
- **Inline audit comment:** added

### `app/coach.html`
- **Type:** source code / markup (.html); **size:** 663 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/coach.js`
- **Type:** source code / markup (.js); **size:** 1,028 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, tell, guide
- **Imports:** none detected
- **Inline audit comment:** added

### `app/codex.js`
- **Type:** source code / markup (.js); **size:** 16,597 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Server, Subscription; callables: command, navigation, frameHash
- **Imports:** node:child_process, node:crypto, node:readline, node:os, node:path, node:fs, ./commands, ./local-services, ./realtime, ./speech, ./providers, ./connector
- **Inline audit comment:** added

### `app/commands.js`
- **Type:** source code / markup (.js); **size:** 23,981 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: LocalCommands; callables: appName, normalizeShortcut, withoutCommandPrefix, spoken, chineseCommands, windowsLaunch, local, correctedLaunch, declinedAction, launchRequest …
- **Imports:** ./languages, ./jiwa-commands, ./shortcuts, ./browser-tabs, ./windows-apps, ./window-control, ./task-files, ./jiwa-commands, ./browser-voice, ./desktop-voice, ./controls/cost
- **Inline audit comment:** added

### `app/connections.js`
- **Type:** source code / markup (.js); **size:** 6,635 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Refused; callables: checkKey, likelySighted, unlikely, serverRequest, sees, inspectServer
- **Imports:** ./ai, ./gateway-url
- **Inline audit comment:** added

### `app/connector.js`
- **Type:** source code / markup (.js); **size:** 5,799 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Extract; callables: useConnectorFolder, connectorPath, hostPath, connectorReady, text, extractAll, extract, installConnector
- **Imports:** node:fs, node:path, node:stream/promises, node:stream, node:zlib, ./download
- **Inline audit comment:** added

### `app/context-memory.js`
- **Type:** source code / markup (.js); **size:** 4,706 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ContextMemory; callables: excerpt
- **Imports:** node:fs, ./controls/map, ./task-plan, ./desktop-voice
- **Inline audit comment:** added

### `app/control-choice.js`
- **Type:** source code / markup (.js); **size:** 3,682 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: ControlChoice; callables: hoveredControl
- **Imports:** ./controls/map
- **Inline audit comment:** added

### `app/controls/answer.js`
- **Type:** source code / markup (.js); **size:** 2,372 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Answer; callables: bare, spokenAnswer
- **Imports:** ../speech, ./email
- **Inline audit comment:** added

### `app/controls/confirmation-speech.js`
- **Type:** source code / markup (.js); **size:** 1,824 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: offlineConfirmation
- **Imports:** node:child_process, node:fs, node:path, ../whisper
- **Inline audit comment:** added

### `app/controls/cost.js`
- **Type:** source code / markup (.js); **size:** 8,749 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: named, submits, key, costs, cost, needsHand
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/email.js`
- **Type:** source code / markup (.js); **size:** 2,736 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: SentDrafts; callables: phrase, emailRequest, emailAnswer, verified, sameDraft
- **Imports:** ../hinglish
- **Inline audit comment:** added

### `app/controls/front.js`
- **Type:** source code / markup (.js); **size:** 4,331 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: mac, string, windows, identify, frontApp
- **Imports:** koffi, koffi, ../open-check
- **Inline audit comment:** added

### `app/controls/gmail-probe.js`
- **Type:** source code / markup (.js); **size:** 7,359 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/guard.js`
- **Type:** source code / markup (.js); **size:** 33,667 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: Changed, Guard; callables: centerButton, needsReview, mutates, signature, repeats, stale, halt, next, unchanged
- **Imports:** node:timers/promises, ./map, ./cost, ./policy, ./secrets, ./email, ../evidence, ../window-control
- **Inline audit comment:** added

### `app/controls/linux.js`
- **Type:** source code / markup (.js); **size:** 10,203 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: token, createAdapter, run, check
- **Imports:** node:child_process
- **Inline audit comment:** added

### `app/controls/mac.js`
- **Type:** source code / markup (.js); **size:** 19,499 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: same, createAdapter, bind, string, flag, selectedState, pid, bounds, dispose, run …
- **Imports:** node:crypto, ./map, koffi
- **Inline audit comment:** added

### `app/controls/map.js`
- **Type:** source code / markup (.js); **size:** 7,837 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: cleanName, controlMap, hints, hit, pointTarget, labelText, findLabel, words, within, nameScore …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/numbers.js`
- **Type:** source code / markup (.js); **size:** 5,508 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Numbers; callables: selection, numberCommand, layout, crowded, free
- **Imports:** ../commands, ./map
- **Inline audit comment:** added

### `app/controls/platform.js`
- **Type:** source code / markup (.js); **size:** 3,097 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Access; callables: macAdapter, close, invoke, reset, finish, abort, platformAccess
- **Imports:** node:worker_threads, ./windows, ./linux
- **Inline audit comment:** added

### `app/controls/policy.js`
- **Type:** source code / markup (.js); **size:** 5,252 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: destructiveCommand, consequence, permanent, decide, blocked
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/question.js`
- **Type:** source code / markup (.js); **size:** 5,837 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: visible, keyNames, question, pressing, clicking, effect
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review-preload.js`
- **Type:** source code / markup (.js); **size:** 2,579 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: get, frame, edge, read
- **Imports:** electron
- **Inline audit comment:** added

### `app/controls/review.css`
- **Type:** source code / markup (.css); **size:** 2,097 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.html`
- **Type:** source code / markup (.html); **size:** 1,653 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.js`
- **Type:** source code / markup (.js); **size:** 10,390 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: region, patchMatches, skip, pictureOf, approve, trusted, respond, reached, painted, finish …
- **Imports:** node:path, electron, ./question, ./email
- **Inline audit comment:** added

### `app/controls/secrets.js`
- **Type:** source code / markup (.js); **size:** 2,978 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: luhn, looksSecret, secretText, handoff
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/spoken.js`
- **Type:** source code / markup (.js); **size:** 7,420 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: details, verifyChoices, choose, spokenControl, mediaName, mediaControl
- **Imports:** ./map, ./cost
- **Inline audit comment:** added

### `app/controls/wave-view.js`
- **Type:** source code / markup (.js); **size:** 229 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/windows.js`
- **Type:** source code / markup (.js); **size:** 33,086 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: ControlInfo, BrowserTab, ActiveWindow; callables: token, item, snapshotData, sameTarget, openHelper, createAdapter, run, finish, cancel, tabReader …
- **Imports:** node:child_process, node:path, ./map, ./gmail-probe, node:readline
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

### `app/deepseek-task.js`
- **Type:** source code / markup (.js); **size:** 14,766 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: DeepSeekTask; callables: requestedGoals, checkTool, parse
- **Imports:** ./commands, ./controls/cost, ./controls/map, ./desktop-voice
- **Inline audit comment:** added

### `app/deepseek.js`
- **Type:** source code / markup (.js); **size:** 3,115 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: DeepSeek; callables: deepseekModels
- **Imports:** ./vercel, ./providers, ./deepseek-task, ./chat-stream, ./commands
- **Inline audit comment:** added

### `app/desktop-state.js`
- **Type:** source code / markup (.js); **size:** 11,511 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Desktop; callables: findApp, findSite, tabTitle, findWindow, describe, windowsBackend, key, read, list, focus …
- **Imports:** node:timers/promises, ./open-check, koffi, ./controls/front, node:util, node:child_process
- **Inline audit comment:** added

### `app/desktop-voice.js`
- **Type:** source code / markup (.js); **size:** 15,499 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: clean, targetName, layoutRequest, quickDesktop, namedPointer, desktopRequest
- **Imports:** ./commands, ./window-control, ./browser-voice
- **Inline audit comment:** added

### `app/dictate.ps1`
- **Type:** source code / markup (.ps1); **size:** 861 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/double-space.js`
- **Type:** source code / markup (.js); **size:** 4,827 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: DoubleTap; callables: watchDoubleSpace, span, windowsSpaceKey
- **Imports:** none detected
- **Inline audit comment:** added

### `app/download.js`
- **Type:** source code / markup (.js); **size:** 2,846 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: DownloadError; callables: download, alive
- **Imports:** node:crypto, node:fs, node:path
- **Inline audit comment:** added

### `app/evidence.js`
- **Type:** source code / markup (.js); **size:** 9,175 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Attempts, Progress; callables: semantic, expectation, button, buttonRenamed, proves, verifyGoal
- **Imports:** node:crypto, ./controls/map, ./controls/spoken, ./controls/cost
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
- **Type:** source code / markup (.js); **size:** 7,662 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: prompt, pcm, google, router, item, message
- **Imports:** ./commands, ./realtime
- **Inline audit comment:** added

### `app/gemini.js`
- **Type:** source code / markup (.js); **size:** 60,958 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ScreenStream, Gemini; callables: joinSpeech, quickVoiceRequest, navigationHint, openingFailure, current, fail, setup, retryHandshake, expire, results …
- **Imports:** ws, node:util, node:timers/promises, ./commands, ./pointing, ./speech, ./gemini-wire, ./providers, ./window-control, ./controls/guard, ./live-navigation, ./browser-voice
- **Inline audit comment:** added

### `app/gnome-portal.py`
- **Type:** source code / markup (.py); **size:** 22,211 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Names, Keyboard, Activity, Desktop; callables: layout_keys, describe, main, __init__, layout, active, text, shortcut, __init__, settle …
- **Imports:** ctypes, json, os, sys, time, gi, gi.repository
- **Inline audit comment:** added

### `app/gnome.js`
- **Type:** source code / markup (.js); **size:** 10,761 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Portal; callables: isGnomeWayland, portalDisplay, portalSource, current, ended, gnome
- **Imports:** node:child_process, node:path
- **Inline audit comment:** added

### `app/headless/approve.js`
- **Type:** source code / markup (.js); **size:** 3,077 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: openTerminal, escapeCodeUnit, printable, quote, pointer, describe, answer, abort, terminalApprover, approve
- **Imports:** node:fs, node:tty, node:crypto, node:readline
- **Inline audit comment:** added

### `app/headless/capture.js`
- **Type:** source code / markup (.js); **size:** 13,268 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: run, guard, jpeg, png, fit, region, windowId, x11, bounds, grab …
- **Imports:** node:child_process, node:fs/promises, node:os, node:path, ../linux, koffi, koffi
- **Inline audit comment:** added

### `app/headless/cli.js`
- **Type:** source code / markup (.js); **size:** 15,034 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: usageError, usage, parse, selectProvider, defaultDriver, describe, reporter, print, createSession, track …
- **Imports:** node:util, node:readline, ../providers, ../commands, ../workflows, ../controls/numbers, ../languages, ../input-guard, ../controls/guard, ./runner, ./target, ./approve
- **Inline audit comment:** added

### `app/headless/open.js`
- **Type:** source code / markup (.js); **size:** 2,251 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: detach, createOpen, open
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../commands, ../windows-apps
- **Inline audit comment:** added

### `app/headless/runner.js`
- **Type:** source code / markup (.js); **size:** 7,750 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: toScreen, supported, createRunner, align, atTarget, execute, cancelled, send, read, pause …
- **Imports:** node:timers/promises, ../commands, ../input-guard, ./open, ../task-files, ../window-control
- **Inline audit comment:** added

### `app/headless/target.js`
- **Type:** source code / markup (.js); **size:** 5,740 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: pointer, keyboard, same, changed, cancelled, patch, start, bindTarget, read, focus …
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/helper.html`
- **Type:** source code / markup (.html); **size:** 835 bytes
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

### `app/hinglish.js`
- **Type:** source code / markup (.js); **size:** 7,759 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: nfc, parse, dropSchwa, spell, romanizeWord, romanize
- **Imports:** none detected
- **Inline audit comment:** added

### `app/hotkey.js`
- **Type:** source code / markup (.js); **size:** 5,497 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Hotkey; callables: parse, labels, systemShortcuts, conflict
- **Imports:** node:child_process, node:util
- **Inline audit comment:** added

### `app/i18n.js`
- **Type:** source code / markup (.js); **size:** 143,619 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: language, translate, translateDocument, tr, setUiLanguage
- **Imports:** none detected
- **Inline audit comment:** added

### `app/input-guard.js`
- **Type:** source code / markup (.js); **size:** 7,423 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: pointerMode, distance, movedDuringAction, watchMovement, watchSettling, alignWindowsPointer, atTarget, filterIdleKeyState, held, windowsTyping …
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/intelligence.js`
- **Type:** source code / markup (.js); **size:** 2,767 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: AudioRing, Shadow; callables: startShadow
- **Imports:** node:worker_threads, node:fs, node:path
- **Inline audit comment:** added

### `app/intent.js`
- **Type:** source code / markup (.js); **size:** 7,178 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: boundary, readings, latest, deletionRequest, scope
- **Imports:** ./hinglish
- **Inline audit comment:** added

### `app/island-preload.js`
- **Type:** source code / markup (.js); **size:** 500 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/island-ui.js`
- **Type:** source code / markup (.js); **size:** 2,902 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: $, leftWidth
- **Imports:** none detected
- **Inline audit comment:** added

### `app/island.css`
- **Type:** source code / markup (.css); **size:** 6,874 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/island.html`
- **Type:** source code / markup (.html); **size:** 1,514 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/island.js`
- **Type:** source code / markup (.js); **size:** 16,235 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Island; callables: objc, send, haptic, workspace, readNotches, frontApp, giveFront, findNotch, islandLayout, nextMode …
- **Imports:** node:path, koffi, electron
- **Inline audit comment:** added

### `app/jiwa-commands.js`
- **Type:** source code / markup (.js); **size:** 7,960 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: translateCommand, search, splitCommand, dictationFor
- **Imports:** ./wake.json
- **Inline audit comment:** added

### `app/jiwa-preload.js`
- **Type:** source code / markup (.js); **size:** 396 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/jiwa-view.js`
- **Type:** source code / markup (.js); **size:** 24,919 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, refreshMicrophones, tab, toast, mode, paintUpdate, paint, action, studioAction, jobHint …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/jiwa.css`
- **Type:** source code / markup (.css); **size:** 12,061 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/jiwa.html`
- **Type:** source code / markup (.html); **size:** 17,840 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/jiwa.js`
- **Type:** source code / markup (.js); **size:** 23,713 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: chrome, openPage, script, start, state, chime, disableWake, enableWake, failed, standby …
- **Imports:** electron, node:path, node:fs, node:util, node:child_process, ./jiwa-commands, electron, ./wake, node:readline, electron, electron, node:readline
- **Inline audit comment:** added

### `app/jiwa.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 366 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/journal.js`
- **Type:** source code / markup (.js); **size:** 1,434 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Journal
- **Imports:** none detected
- **Inline audit comment:** added

### `app/lab.py`
- **Type:** source code / markup (.py); **size:** 808 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** queue, sys, time, pathlib, live_bridge
- **Inline audit comment:** added

### `app/label-worker.js`
- **Type:** source code / markup (.js); **size:** 3,767 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: mask, createEngine, getEngine, resetEngine, run, handle
- **Imports:** node:worker_threads, node:fs, node:path, node:zlib, tesseract-wasm
- **Inline audit comment:** added

### `app/label.css`
- **Type:** source code / markup (.css); **size:** 2,160 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/label.js`
- **Type:** source code / markup (.js); **size:** 1,790 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: inside, bubble, pointer, placeLabel, placeCaption
- **Imports:** none detected
- **Inline audit comment:** added

### `app/languages.js`
- **Type:** source code / markup (.js); **size:** 5,605 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: name, languageCode, whisperLanguage, languageInstructions, phraseId, shortcutLanguage, normalize, quickCommand, languageCatalog
- **Imports:** ./phrases.json
- **Inline audit comment:** added

### `app/layout.js`
- **Type:** source code / markup (.js); **size:** 9,259 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Layouts; callables: layoutArea, cells, top, bottom, at, fits, arrange, resolveWindow
- **Imports:** node:timers/promises, ./workspace
- **Inline audit comment:** added

### `app/linux.js`
- **Type:** source code / markup (.js); **size:** 8,195 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, chord, launch, linux, supported, dispatch
- **Imports:** node:child_process, node:os, ./gnome, ./commands, ./wayland
- **Inline audit comment:** added

### `app/live-navigation.js`
- **Type:** source code / markup (.js); **size:** 6,060 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Navigation; callables: destination, parseNavigation, consume, correctedDestination, follows
- **Imports:** ./hinglish
- **Inline audit comment:** added

### `app/live-speech-worker.js`
- **Type:** source code / markup (.js); **size:** 2,203 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: close
- **Imports:** node:worker_threads, node:path, koffi
- **Inline audit comment:** added

### `app/live-speech.js`
- **Type:** source code / markup (.js); **size:** 4,503 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: LiveSpeech; callables: startLiveSpeech
- **Imports:** node:worker_threads, node:path, node:fs, ./live-navigation, ./speech
- **Inline audit comment:** added

### `app/local-services.js`
- **Type:** source code / markup (.js); **size:** 10,896 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperUnavailable; callables: endpoint, usePackagedWhisper, get, localModel, studioId, studioModel, verifyOllama, ready, localSetup, whisperReady …
- **Imports:** ./languages, ./i18n
- **Inline audit comment:** added

### `app/local-vision.js`
- **Type:** source code / markup (.js); **size:** 17,374 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: LocalVision; callables: at, step, repeats, marker, requestError
- **Imports:** ./conversation, ./commands, ./controls/map, ./realtime, ./speech, ./local-services
- **Inline audit comment:** added

### `app/login.js`
- **Type:** source code / markup (.js); **size:** 6,238 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Login; callables: quote, entryValue, command, disabled, owned
- **Imports:** node:fs, node:os, node:path
- **Inline audit comment:** added

### `app/mac-layout.js`
- **Type:** source code / markup (.js); **size:** 4,787 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, runScript, fail, macLayout, macEntry, access, minimizeMacWindows
- **Imports:** node:child_process, Foundation, ./window-control
- **Inline audit comment:** added

### `app/main.js`
- **Type:** source code / markup (.js); **size:** 172,204 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: ownNames, desktop, rememberAction, rememberLaunch, desktopRequest, showPlan, tr, provider, rememberModels, account …
- **Imports:** electron, ./linux, ./native, node:fs, node:path, node:child_process, node:util, node:timers/promises, ./languages, ./commands, ./windows-apps, ./realtime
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
- **Type:** source code / markup (.html); **size:** 543 bytes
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

### `app/mic-check.js`
- **Type:** source code / markup (.js); **size:** 2,831 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: microphoneCheck, release, stop, start, disconnected
- **Imports:** none detected
- **Inline audit comment:** added

### `app/mic-input.js`
- **Type:** source code / markup (.js); **size:** 2,452 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: micIssue, openMicrophoneInput, microphone, startMicPcm, micPower
- **Imports:** none detected
- **Inline audit comment:** added

### `app/minicpm.js`
- **Type:** source code / markup (.js); **size:** 5,592 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: MiniCPM; callables: end
- **Imports:** ws, ./local-services
- **Inline audit comment:** added

### `app/motion.js`
- **Type:** source code / markup (.js); **size:** 4,288 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: minimumJerk, clampTo, duration, stroke, humanPath, settleBeforeClick, wheelPath
- **Imports:** none detected
- **Inline audit comment:** added

### `app/native.js`
- **Type:** source code / markup (.js); **size:** 10,688 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: quartz, emit, windows, activeHeight, pointerPosition, pointerWindow, scrollPoint, focusedControl, key
- **Imports:** koffi, ./input-guard, ./commands, ./double-space
- **Inline audit comment:** added

### `app/on-device.js`
- **Type:** source code / markup (.js); **size:** 5,271 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ModelServer, OnDevice; callables: program
- **Imports:** node:fs, node:os, node:path, ./whisper, ./download
- **Inline audit comment:** added

### `app/open-check.js`
- **Type:** source code / markup (.js); **size:** 5,160 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: expects, knownWindow, matchesApp, hostedConsole, checkOpened
- **Imports:** node:timers/promises, ./windows-apps
- **Inline audit comment:** added

### `app/openai.js`
- **Type:** source code / markup (.js); **size:** 3,835 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAI, Google; callables: input, readResponse
- **Imports:** ./vercel, ./chat-stream, ./commands
- **Inline audit comment:** added

### `app/openrouter.js`
- **Type:** source code / markup (.js); **size:** 1,586 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenRouter, OpenRouterText; callables: catalog, quick
- **Imports:** ./chat-completions, ./vercel, ./providers
- **Inline audit comment:** added

### `app/options.js`
- **Type:** source code / markup (.js); **size:** 1,159 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: flag, setOption
- **Imports:** ./languages, ./input-guard
- **Inline audit comment:** added

### `app/overlay.html`
- **Type:** source code / markup (.html); **size:** 920 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/overlay.js`
- **Type:** source code / markup (.js); **size:** 2,856 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: place, add, drawBox, drawLine
- **Imports:** none detected
- **Inline audit comment:** added

### `app/paste.js`
- **Type:** source code / markup (.js); **size:** 3,972 bytes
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
- **Type:** JSON configuration / data / fixture (.json); **size:** 22,151 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/pointer-tracking.js`
- **Type:** source code / markup (.js); **size:** 5,190 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: glide, followControl, current, track, pageWheel, clickReload, read
- **Imports:** node:timers/promises, ./controls/map
- **Inline audit comment:** added

### `app/pointing.js`
- **Type:** source code / markup (.js); **size:** 7,950 bytes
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
- **Type:** source code / markup (.js); **size:** 6,796 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Presence; callables: entries, task, show, beside
- **Imports:** electron, node:path
- **Inline audit comment:** added

### `app/providers.js`
- **Type:** source code / markup (.js); **size:** 10,808 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: takeProviderEnvironment, availableKey, modelSettings, customEnvRoot, activeVariable, credentials, readKey, validModel, saveConfig, codexModels …
- **Imports:** ./languages, ./local-services, ./gateway-url
- **Inline audit comment:** added

### `app/pulse-preload.js`
- **Type:** source code / markup (.js); **size:** 284 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/pulse.css`
- **Type:** source code / markup (.css); **size:** 2,632 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/pulse.html`
- **Type:** source code / markup (.html); **size:** 664 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/pulse.js`
- **Type:** source code / markup (.js); **size:** 2,454 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, chime
- **Imports:** none detected
- **Inline audit comment:** added

### `app/realtime.js`
- **Type:** source code / markup (.js); **size:** 18,408 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Live; callables: toolSteps, connectionFailure, refused
- **Imports:** ws, ./commands
- **Inline audit comment:** added

### `app/research.js`
- **Type:** source code / markup (.js); **size:** 7,142 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: plain, read, research, html, report, hash, save, encode, draft
- **Imports:** node:crypto, node:fs/promises, node:path
- **Inline audit comment:** added

### `app/settings.js`
- **Type:** source code / markup (.js); **size:** 23,574 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: here, set, attempt, quietly, languageName, accessRows, fix, add, watchAccess, aiLine …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup-preload.js`
- **Type:** source code / markup (.js); **size:** 808 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/setup-window.js`
- **Type:** source code / markup (.js); **size:** 10,411 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Setup; callables: whenDrawn, loaded, cancel, once, on
- **Imports:** electron, node:path, ./speech
- **Inline audit comment:** added

### `app/setup.css`
- **Type:** source code / markup (.css); **size:** 12,109 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup.html`
- **Type:** source code / markup (.html); **size:** 1,046 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup.js`
- **Type:** source code / markup (.js); **size:** 42,294 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, mac, here, path, at, rail, announce, copy, link, primary …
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

### `app/speak.ps1`
- **Type:** source code / markup (.ps1); **size:** 259 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/speech.js`
- **Type:** source code / markup (.js); **size:** 9,859 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Speech; callables: wave, isLoud, noTranscript, mayContinue, suspicious
- **Imports:** none detected
- **Inline audit comment:** added

### `app/studio.js`
- **Type:** source code / markup (.js); **size:** 16,252 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Studio; callables: field, label, permitted, parseCommand, duration, intent, current, settled
- **Imports:** node:fs, node:path, node:crypto, ./commands, ./desktop-voice, ./task-plan, ./research
- **Inline audit comment:** added

### `app/task-files.js`
- **Type:** source code / markup (.js); **size:** 6,825 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: TaskFiles; callables: validateFile, gmailURL, identity, windowsChooser, klass, text, check
- **Imports:** node:fs/promises, node:path, node:crypto, node:timers/promises, koffi, ./controls/front
- **Inline audit comment:** added

### `app/task-plan.js`
- **Type:** source code / markup (.js); **size:** 10,851 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: ordinalTarget, specific, part, tabTask, planRequest, build, heading, uncertain, resumable
- **Imports:** ./commands, ./desktop-voice, ./workspace, ./evidence, ./browser-voice, ./voice-math
- **Inline audit comment:** added

### `app/tokens.css`
- **Type:** source code / markup (.css); **size:** 1,644 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/trouble.js`
- **Type:** source code / markup (.js); **size:** 6,006 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: dismiss, kind, trouble, button, unanswered, unsure
- **Imports:** ./ai
- **Inline audit comment:** added

### `app/trustedrouter.js`
- **Type:** source code / markup (.js); **size:** 1,265 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: TrustedRouter; callables: trustedRouterModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/ui.css`
- **Type:** source code / markup (.css); **size:** 10,828 bytes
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
- **Type:** source code / markup (.js); **size:** 11,634 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Updates; callables: newer, findUpdate, verifyManifest
- **Imports:** ./i18n, ../package.json, electron-updater
- **Inline audit comment:** added

### `app/vercel.js`
- **Type:** source code / markup (.js); **size:** 2,027 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperGateway, Vercel, CustomGateway; callables: gatewayModels
- **Imports:** ./chat-completions, ./local-services, ./gateway-url, ./providers
- **Inline audit comment:** added

### `app/visibility.js`
- **Type:** source code / markup (.js); **size:** 1,683 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Visibility; callables: watchActiveWindow
- **Imports:** none detected
- **Inline audit comment:** added

### `app/visual-target.js`
- **Type:** source code / markup (.js); **size:** 8,396 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: closeVision, locate, zoomTarget, ordered, identify, same, videoTitle
- **Imports:** ./pointing, ./controls/map, ./controls/spoken, ./evidence, ./control-choice, electron
- **Inline audit comment:** added

### `app/voice-math.js`
- **Type:** source code / markup (.js); **size:** 5,690 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: small, operand, answer, calculation
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wake.js`
- **Type:** source code / markup (.js); **size:** 1,471 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Listener
- **Imports:** ./wake.json
- **Inline audit comment:** added

### `app/wake.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,246 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/wake.ps1`
- **Type:** source code / markup (.ps1); **size:** 1,846 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wave.js`
- **Type:** source code / markup (.js); **size:** 3,057 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Wave; callables: hash, noise, ridge, drawWave, step, loudness
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wayland.js`
- **Type:** source code / markup (.js); **size:** 4,362 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: scrollSteps, focused, waylandCommands, read, active, target, send, check
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/whisper.js`
- **Type:** source code / markup (.js); **size:** 6,266 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: PackagedServer, WhisperServer; callables: programs, files, freePort, end
- **Imports:** node:child_process, node:crypto, node:fs, node:net, node:path, node:timers/promises, ./speech
- **Inline audit comment:** added

### `app/window-control.js`
- **Type:** source code / markup (.js); **size:** 25,053 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: windowTarget, windowCommand, placement, choose, atPlacement, fittedPlacement, dragToEdge, backgroundWindow, ensure, windowsBackend …
- **Imports:** node:timers/promises, ./open-check, ./windows-apps, koffi, koffi, ./controls/front, ./mac-layout, node:util, node:child_process
- **Inline audit comment:** added

### `app/windows-apps.js`
- **Type:** source code / markup (.js); **size:** 10,384 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: office, displayName, indexDesktopApps, indexStoreApps, loadStoreApps, refreshApplications, readApplications, storeId, installedPath, isWindowsApp …
- **Imports:** node:child_process, node:events, node:fs, node:path, node:child_process, koffi, koffi
- **Inline audit comment:** added

### `app/workflows.js`
- **Type:** source code / markup (.js); **size:** 8,108 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: request, managesWorkflows, isWorkflow, json, compile, bind, save, pause, replay, sameWindow …
- **Imports:** node:fs, node:path, node:crypto, node:timers/promises, ./commands, ./controls/map
- **Inline audit comment:** added

### `app/workspace.js`
- **Type:** source code / markup (.js); **size:** 13,648 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: slot, workspace, openSite, siteWindow, reposition, knownSite, siteURL, macSite, run, run …
- **Imports:** node:child_process, node:util, node:timers/promises, ./desktop-voice, ./windows-apps, ./jiwa, ./window-control
- **Inline audit comment:** added

### `assets/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,150,683 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 912 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/jiwa.png`
- **Type:** binary / media / bundled asset (.png); **size:** 14,526 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/tray.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,297 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/tray@2x.png`
- **Type:** binary / media / bundled asset (.png); **size:** 3,157 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/guide.md`
- **Type:** documentation (.md); **size:** 10,332 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,149 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/card-done.png`
- **Type:** binary / media / bundled asset (.png); **size:** 14,523 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/card-listening.png`
- **Type:** binary / media / bundled asset (.png); **size:** 13,720 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/connections.png`
- **Type:** binary / media / bundled asset (.png); **size:** 103,146 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/dashboard-dark.png`
- **Type:** binary / media / bundled asset (.png); **size:** 78,779 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/dashboard-light.png`
- **Type:** binary / media / bundled asset (.png); **size:** 78,502 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/floating-bar.png`
- **Type:** binary / media / bundled asset (.png); **size:** 11,912 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/hero.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,096,984 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/hey-jiwa.png`
- **Type:** binary / media / bundled asset (.png); **size:** 141,549 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/jiwa-demo.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 2,445,809 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/jiwa-social.png`
- **Type:** binary / media / bundled asset (.png); **size:** 667,139 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/jiwa-stars.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 7,210 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `media/voice.png`
- **Type:** binary / media / bundled asset (.png); **size:** 132,808 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/benchmark.js`
- **Type:** source code / markup (.js); **size:** 3,340 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: benchmark, workerCheck
- **Imports:** node:path, node:assert, ../app/intelligence, ./inference, node:fs
- **Inline audit comment:** added

### `ml/cues.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 836 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/examples.py`
- **Type:** source code / markup (.py); **size:** 6,473 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: public, examples
- **Imports:** pathlib, csv, re, random
- **Inline audit comment:** added

### `ml/fetch.js`
- **Type:** source code / markup (.js); **size:** 3,060 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: prepare, hash
- **Imports:** node:crypto, node:fs/promises, node:path
- **Inline audit comment:** added

### `ml/inference.js`
- **Type:** source code / markup (.js); **size:** 4,719 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: classify, load, json, open, int64, predict, input, reset, speech
- **Imports:** node:fs, node:path, onnxruntime-node, @huggingface/tokenizers, ../app/intent
- **Inline audit comment:** added

### `ml/package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 10,591 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 101 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/README.md`
- **Type:** documentation (.md); **size:** 4,696 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/requirements.txt`
- **Type:** documentation (.txt); **size:** 66 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ml/train.py`
- **Type:** source code / markup (.py); **size:** 5,062 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: fit
- **Imports:** json, re, unicodedata, collections, numpy, onnxruntime, torch, torch, tokenizers, examples
- **Inline audit comment:** added

### `ml/worker.js`
- **Type:** source code / markup (.js); **size:** 1,119 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: start
- **Imports:** node:worker_threads, ./inference
- **Inline audit comment:** added

### `package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 137,906 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 5,386 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/entitlements.mac.plist`
- **Type:** other project file (.plist); **size:** 474 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 8,024 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.6.0.md`
- **Type:** documentation (.md); **size:** 1,573 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.6.2.md`
- **Type:** documentation (.md); **size:** 1,402 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.6.3.md`
- **Type:** documentation (.md); **size:** 1,531 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.7.0.md`
- **Type:** documentation (.md); **size:** 3,560 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.8.0.md`
- **Type:** documentation (.md); **size:** 4,373 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.9.0.md`
- **Type:** documentation (.md); **size:** 6,209 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.9.2.md`
- **Type:** documentation (.md); **size:** 3,377 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.9.3.md`
- **Type:** documentation (.md); **size:** 1,447 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `releases/v0.9.5.md`
- **Type:** documentation (.md); **size:** 4,339 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/assets.js`
- **Type:** source code / markup (.js); **size:** 507 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/check-analytics.js`
- **Type:** source code / markup (.js); **size:** 1,064 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron, ../app/analytics, node:fs, node:path, node:os, ../package.json
- **Inline audit comment:** added

### `scripts/check-browser-tabs.js`
- **Type:** source code / markup (.js); **size:** 11,208 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: smoke, focused, check, expectTitle
- **Imports:** node:fs, node:path, node:os, node:child_process, node:url, node:timers/promises, koffi, ../app/native, koffi, ../app/controls/windows, ../app/desktop-state, node:assert/strict
- **Inline audit comment:** added

### `scripts/check-chatgpt-mic.js`
- **Type:** source code / markup (.js); **size:** 5,439 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Mock, extends; callables: find, until, js
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:os, node:timers/promises, ../app/codex, ../app/main
- **Inline audit comment:** added

### `scripts/check-chatgpt.js`
- **Type:** source code / markup (.js); **size:** 2,501 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: run
- **Imports:** electron, node:fs, node:path, node:timers/promises, node:assert/strict, node:os, ../app/main
- **Inline audit comment:** added

### `scripts/check-command-chain.js`
- **Type:** source code / markup (.js); **size:** 7,948 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: find, until, mockWindow, js, state, fg, id, focusHub, safe, here …
- **Imports:** electron, node:fs, node:path, node:os, node:assert/strict, node:timers/promises, koffi, ../app/controls/front, node:child_process, ../app/main, ../app/native, ../app/native
- **Inline audit comment:** added

### `scripts/check-deepseek.js`
- **Type:** source code / markup (.js); **size:** 7,768 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: id, until, mockWindow, js, state, active, check
- **Imports:** electron, node:fs, node:os, node:path, node:assert/strict, node:timers/promises
- **Inline audit comment:** added

### `scripts/check-dependencies.js`
- **Type:** source code / markup (.js); **size:** 990 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ./check-lockfile
- **Inline audit comment:** added

### `scripts/check-editor-task.js`
- **Type:** source code / markup (.js); **size:** 4,025 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: ownsFocus, call
- **Imports:** node:fs, node:path, node:child_process, node:timers/promises, node:assert/strict, ../app/desktop-state, ../app/windows-apps, ../app/native, koffi, ../app/controls/front
- **Inline audit comment:** added

### `scripts/check-email-task.js`
- **Type:** source code / markup (.js); **size:** 8,059 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: show, send, title, ours, state, changed, call, until, report
- **Imports:** node:fs, node:path, node:url, node:child_process, node:timers/promises, node:assert/strict, ../app/native, koffi
- **Inline audit comment:** added

### `scripts/check-floating-bar.js`
- **Type:** source code / markup (.js); **size:** 2,760 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: home, prompt, visible
- **Imports:** node:assert/strict, node:timers/promises, node:path, node:fs, electron
- **Inline audit comment:** added

### `scripts/check-gemini-mic.js`
- **Type:** source code / markup (.js); **size:** 6,214 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Live, extends; callables: find, until, js, barJS, start
- **Imports:** electron, node:events, node:fs, node:path, node:timers/promises, node:assert/strict, node:os
- **Inline audit comment:** added

### `scripts/check-gemini-pause.js`
- **Type:** source code / markup (.js); **size:** 15,604 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: extends; callables: find, until, tapSpace, js, barJS, changed
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:os, node:timers/promises, electron, ../app/gemini, ../app/native, ./check-editor-task, ./check-email-task, ./check-live-navigation
- **Inline audit comment:** added

### `scripts/check-gemini.js`
- **Type:** source code / markup (.js); **size:** 3,587 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: check, frame
- **Imports:** ../app/gemini, ../app/providers, ./synthetic-speech, node:fs, node:path
- **Inline audit comment:** added

### `scripts/check-gnome.js`
- **Type:** source code / markup (.js); **size:** 4,588 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: fail, sessions, sharing, until, run, answer, label, stop
- **Imports:** electron, node:child_process, node:timers/promises, node:assert/strict, node:fs, node:os, node:path, ../app/gnome, ../app/i18n, ../app/codex, ../app/main
- **Inline audit comment:** added

### `scripts/check-languages.js`
- **Type:** source code / markup (.js); **size:** 3,331 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: clip, measure, main
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../app/local-services, ../app/commands
- **Inline audit comment:** added

### `scripts/check-layout.js`
- **Type:** source code / markup (.js); **size:** 4,825 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: run
- **Imports:** electron, node:fs, node:os, node:path, node:assert/strict, node:timers/promises, ../app/layout, ../app/window-control, ../app/desktop-voice, ../app/controls/front, node:util, node:child_process
- **Inline audit comment:** added

### `scripts/check-live-navigation.js`
- **Type:** source code / markup (.js); **size:** 5,604 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: open
- **Imports:** node:assert/strict, node:fs, node:path, node:url, node:child_process, node:timers/promises, ../app/desktop-state, ../app/jiwa, ../app/controls/front, ../app/controls/windows
- **Inline audit comment:** added

### `scripts/check-live-voice.js`
- **Type:** source code / markup (.js); **size:** 8,449 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: clip, run
- **Imports:** electron, node:fs, node:path, node:child_process, node:timers/promises, ../app/gemini, ../app/providers, ../app/speech, ../app/task-plan, ../app/desktop-voice, ../app/commands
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

### `scripts/check-paint-snap.js`
- **Type:** source code / markup (.js); **size:** 2,810 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: testPaint, fresh, check, read
- **Imports:** node:timers/promises, node:assert/strict, electron, ../app/desktop-state, ../app/windows-apps, ../app/native, koffi, ../app/controls/front
- **Inline audit comment:** added

### `scripts/check-scroll.js`
- **Type:** source code / markup (.js); **size:** 7,002 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: NoTurns; callables: now, report, clip, run, request, ms, main
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../app/codex, ../app/local-vision, ../app/local-services, ../app/speech, ./synthetic-speech
- **Inline audit comment:** added

### `scripts/check-tasks.js`
- **Type:** source code / markup (.js); **size:** 4,686 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: run, check
- **Imports:** electron, node:fs, node:path, node:os, node:assert/strict, ../app/studio
- **Inline audit comment:** added

### `scripts/check-update-ui.js`
- **Type:** source code / markup (.js); **size:** 4,935 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: run
- **Imports:** electron, node:path, node:fs, node:assert/strict, node:os
- **Inline audit comment:** added

### `scripts/check-whisper.js`
- **Type:** source code / markup (.js); **size:** 3,673 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: main, alive, parent
- **Imports:** node:assert/strict, node:child_process, node:crypto, node:path, node:timers/promises, ../app/whisper, ../app/local-services
- **Inline audit comment:** added

### `scripts/check-window-lifecycle.js`
- **Type:** source code / markup (.js); **size:** 5,776 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: fail, windows, page, checkWindows, inspect, settings
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:os, node:timers/promises, electron, ../app/main, ./check-floating-bar, koffi
- **Inline audit comment:** added

### `scripts/check-window-tasks.js`
- **Type:** source code / markup (.js); **size:** 3,529 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: run, page
- **Imports:** electron, node:timers/promises, node:fs, node:path, node:os, node:assert/strict, koffi, ../app/controls/front, ../app/window-control, ../app/task-files
- **Inline audit comment:** added

### `scripts/check-windows-launch.js`
- **Type:** source code / markup (.js); **size:** 2,818 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, matches
- **Imports:** node:timers/promises, node:assert/strict, ../app/desktop-state, ../app/controls/front, ../app/commands, ../app/windows-apps, ../app/open-check, koffi, ../app/windows-apps, ../app/windows-apps
- **Inline audit comment:** added

### `scripts/confirmation-speech.js`
- **Type:** source code / markup (.js); **size:** 2,165 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: asset, main
- **Imports:** node:fs, node:path, node:crypto, node:child_process, ../app/whisper
- **Inline audit comment:** added

### `scripts/costs.js`
- **Type:** source code / markup (.js); **size:** 4,646 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: geminiHourly, hourly, table
- **Imports:** none detected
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
- **Type:** source code / markup (.js); **size:** 4,220 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: file, read, css, inject, screens, catalog, slug, raw, countRaw
- **Imports:** node:fs, node:path
- **Inline audit comment:** added

### `scripts/figures.js`
- **Type:** source code / markup (.js); **size:** 7,084 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rect, line, dot, figure, routes, box, path, live, x, chart …
- **Imports:** ./results, ./pointing
- **Inline audit comment:** added

### `scripts/jiwa-check.js`
- **Type:** source code / markup (.js); **size:** 6,560 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: fail, find, until, js, view
- **Imports:** electron, node:fs, node:path, node:assert/strict, node:timers/promises, node:os, node:child_process, node:events, node:stream, ../app/jiwa, ../app/main, ../app/native
- **Inline audit comment:** added

### `scripts/jiwa-native-check.js`
- **Type:** source code / markup (.js); **size:** 3,320 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: pos, safe, onPoint
- **Imports:** electron, koffi, node:assert/strict, node:timers/promises, node:fs, node:path, node:os, ../app/native
- **Inline audit comment:** added

### `scripts/jiwa-review-smoke.js`
- **Type:** source code / markup (.js); **size:** 1,491 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: fail, start
- **Imports:** electron, node:assert/strict, ../app/controls/review, ../app/i18n
- **Inline audit comment:** added

### `scripts/jiwa-speech-check.ps1`
- **Type:** source code / markup (.ps1); **size:** 909 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/llama.js`
- **Type:** source code / markup (.js); **size:** 1,256 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./native-build, ../app/on-device
- **Inline audit comment:** added

### `scripts/native-build.js`
- **Type:** source code / markup (.js); **size:** 4,518 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: digest, run, compile, folder
- **Imports:** node:child_process, node:crypto, node:fs, node:os, node:path
- **Inline audit comment:** added

### `scripts/pointing.js`
- **Type:** source code / markup (.js); **size:** 1,069 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: fixture, score
- **Imports:** ./reference-data
- **Inline audit comment:** added

### `scripts/post.js`
- **Type:** source code / markup (.js); **size:** 6,464 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: save
- **Imports:** node:fs, node:path, marked, ./results, ./pointing, ./figures, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/reference-data.js`
- **Type:** source code / markup (.js); **size:** 2,973 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: prepare, git
- **Imports:** node:fs, node:path, node:child_process, node:crypto
- **Inline audit comment:** added

### `scripts/results.js`
- **Type:** source code / markup (.js); **size:** 4,196 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rows, median, scroll, pointing
- **Imports:** node:fs, node:path, ./pointing, ./reference-data
- **Inline audit comment:** added

### `scripts/screenshots.js`
- **Type:** source code / markup (.js); **size:** 3,682 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: find, shot
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../package.json, ../app/codex, ../app/login, ../app/main
- **Inline audit comment:** added

### `scripts/sequence.js`
- **Type:** source code / markup (.js); **size:** 2,290 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: fail, find
- **Imports:** electron, node:child_process, node:assert/strict, node:timers/promises, fs, path, os, events, ../app/main
- **Inline audit comment:** added

### `scripts/shopping-gif.js`
- **Type:** source code / markup (.js); **size:** 2,420 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: caption
- **Imports:** node:child_process, node:fs, node:os, node:path, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/smoke-controls.js`
- **Type:** source code / markup (.js); **size:** 5,730 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkControls, isolated, image, press
- **Imports:** electron, node:assert/strict, node:events, node:timers/promises, ../app/controls/review, ../app/i18n, ../app/gnome
- **Inline audit comment:** added

### `scripts/smoke-setup.js`
- **Type:** source code / markup (.js); **size:** 7,666 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkSetup, find, run, sees, title, next, type, guide
- **Imports:** node:assert/strict, electron, node:timers/promises
- **Inline audit comment:** added

### `scripts/smoke-wayland.js`
- **Type:** source code / markup (.js); **size:** 4,552 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: forbidden, run
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:timers/promises, ../app/codex, ../app/workflows, ../app/linux, ../app/main
- **Inline audit comment:** added

### `scripts/smoke-workflows.js`
- **Type:** source code / markup (.js); **size:** 3,087 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: testReplay
- **Imports:** node:assert/strict, electron, ../app/controls/guard
- **Inline audit comment:** added

### `scripts/smoke.js`
- **Type:** source code / markup (.js); **size:** 44,896 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: logTiming, until, run, check, secondLaunch, prefs, saved, open, row, setupWindow …
- **Imports:** electron, node:timers/promises, node:assert/strict, ../app/i18n, node:fs, node:path, node:os, node:path, node:path, node:child_process, ../app/linux, ../app/native
- **Inline audit comment:** added

### `scripts/start.js`
- **Type:** source code / markup (.js); **size:** 568 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ../app/gnome, electron
- **Inline audit comment:** added

### `scripts/stream-speech.js`
- **Type:** source code / markup (.js); **size:** 2,316 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: asset, main
- **Imports:** node:crypto, node:child_process, node:path, node:fs
- **Inline audit comment:** added

### `scripts/synthetic-speech.js`
- **Type:** source code / markup (.js); **size:** 833 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: speech
- **Imports:** node:child_process, node:fs, node:path, node:os
- **Inline audit comment:** added

### `scripts/test-windows-launch.ps1`
- **Type:** source code / markup (.ps1); **size:** 1,763 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-mac.sh`
- **Type:** source code / markup (.sh); **size:** 1,481 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-package.js`
- **Type:** source code / markup (.js); **size:** 3,269 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:path, ./verify-sources, builder-util, @electron/asar, ../package.json
- **Inline audit comment:** added

### `scripts/verify-programs.js`
- **Type:** source code / markup (.js); **size:** 1,320 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifyPrograms
- **Imports:** node:crypto, node:fs, node:path, ../app/whisper, ../app/on-device
- **Inline audit comment:** added

### `scripts/verify-sources.js`
- **Type:** source code / markup (.js); **size:** 2,356 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifySources
- **Imports:** node:fs, node:path, @electron/asar
- **Inline audit comment:** added

### `scripts/verify-update.js`
- **Type:** source code / markup (.js); **size:** 1,092 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: read
- **Imports:** node:fs, node:path, node:crypto, node:assert/strict, js-yaml, ../app/updates, ../package.json
- **Inline audit comment:** added

### `scripts/verify-windows.ps1`
- **Type:** source code / markup (.ps1); **size:** 3,533 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Assert-Publisher
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/whisper.js`
- **Type:** source code / markup (.js); **size:** 2,118 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: download, main
- **Imports:** node:fs, node:path, ../app/whisper, ./native-build
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 2,057 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/aim.test.js`
- **Type:** test / benchmark (.js); **size:** 7,934 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: control, at, pixels, moved
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/controls/guard, ../app/controls/map, ../app/controls/platform, ../app/controls/guard
- **Inline audit comment:** added

### `test/aimlapi.test.js`
- **Type:** test / benchmark (.js); **size:** 8,210 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: connectAimlapi, existing
- **Imports:** node:test, node:assert/strict, ../app/aimlapi, ../app/providers, ../app/ai, ../app/connections
- **Inline audit comment:** added

### `test/analytics.test.js`
- **Type:** test / benchmark (.js); **size:** 2,527 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/analytics
- **Inline audit comment:** added

### `test/approval.test.js`
- **Type:** test / benchmark (.js); **size:** 18,327 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tr, click, press, item, chrome, block, say, setup, send, run …
- **Imports:** node:test, node:assert/strict, ../app/controls/cost, ../app/controls/question, ../app/controls/answer, ../app/controls/guard, ../app/i18n
- **Inline audit comment:** added

### `test/bar-bounds.test.js`
- **Type:** test / benchmark (.js); **size:** 4,162 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/bar-bounds
- **Inline audit comment:** added

### `test/bar-preview.test.js`
- **Type:** test / benchmark (.js); **size:** 15,124 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: loadBar, element, get, h, text, update, send
- **Imports:** node:fs, node:path, node:vm, node:test, node:assert/strict, ../app/i18n
- **Inline audit comment:** added

### `test/benchmarks.test.js`
- **Type:** test / benchmark (.js); **size:** 2,257 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/results, ../scripts/pointing, node:fs
- **Inline audit comment:** added

### `test/browser-tabs.test.js`
- **Type:** test / benchmark (.js); **size:** 5,841 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: strip, ids, fixture
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/browser-tabs
- **Inline audit comment:** added

### `test/browser-voice.test.js`
- **Type:** test / benchmark (.js); **size:** 7,127 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: parse
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/task-plan, ../app/desktop-voice, ../app/browser-voice, ../app/browser-tabs
- **Inline audit comment:** added

### `test/chat-completions.test.js`
- **Type:** test / benchmark (.js); **size:** 11,064 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeClient, toolResponse, options, failed, tr
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/i18n, ../app/openrouter, ../app/vercel, ../app/deepseek
- **Inline audit comment:** added

### `test/chat-stream.test.js`
- **Type:** test / benchmark (.js); **size:** 11,702 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: response, event, delta, tool, calls, streaming
- **Imports:** node:test, node:assert/strict, ../app/chat-stream, ../app/openrouter, ../app/vercel
- **Inline audit comment:** added

### `test/codex-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 1,756 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:fs, node:os, node:path, ../app/codex
- **Inline audit comment:** added

### `test/codex-protocol.test.js`
- **Type:** test / benchmark (.js); **size:** 6,430 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, Mock, Mock; callables: withFakeCodex
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:timers/promises, node:fs, node:os, node:path, ../app/codex, ../app/codex, ../app/codex
- **Inline audit comment:** added

### `test/connections.test.js`
- **Type:** test / benchmark (.js); **size:** 7,171 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, inspect
- **Imports:** node:test, node:assert/strict, ../app/connections, ../app/gateway-url, ../app/options, ../app/providers, ../app/ai
- **Inline audit comment:** added

### `test/control-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 22,787 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: view, noop, setup
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/controls/guard, ../app/controls/map, ../app/controls/platform, ../app/providers
- **Inline audit comment:** added

### `test/conversation.test.js`
- **Type:** test / benchmark (.js); **size:** 6,162 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, reply
- **Imports:** node:test, node:assert/strict, ../app/conversation, ../app/vercel, ../app/local-vision
- **Inline audit comment:** added

### `test/core.test.js`
- **Type:** test / benchmark (.js); **size:** 10,708 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: setup, done
- **Imports:** node:test, node:assert/strict, node:events, ../app/commands, ../app/realtime
- **Inline audit comment:** added

### `test/costs.test.js`
- **Type:** test / benchmark (.js); **size:** 850 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, ../scripts/costs, ../scripts/reference-data
- **Inline audit comment:** added

### `test/custom-gateway.test.js`
- **Type:** test / benchmark (.js); **size:** 7,495 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: save, key, client
- **Imports:** node:test, node:assert/strict, node:http, node:events, ../app/gateway-url, ../app/providers, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/deepseek-desktop.test.js`
- **Type:** test / benchmark (.js); **size:** 20,901 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: call, sse, result, setup, noop, speak, quiet
- **Imports:** node:test, node:assert/strict, ../app/deepseek, ../app/chat-stream, ../app/commands, ../app/controls/guard, ../app/window-control, ../app/task-plan, ../app/speech, ../app/controls/policy, ../app/controls/secrets
- **Inline audit comment:** added

### `test/deepseek.test.js`
- **Type:** test / benchmark (.js); **size:** 6,808 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, client
- **Imports:** node:test, node:assert/strict, ../app/deepseek, ../app/providers
- **Inline audit comment:** added

### `test/demo.test.js`
- **Type:** test / benchmark (.js); **size:** 2,012 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/reference-data
- **Inline audit comment:** added

### `test/design.test.js`
- **Type:** test / benchmark (.js); **size:** 7,582 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: file, app, parse, light, over
- **Imports:** node:test, node:assert/strict, node:fs, node:path, prettier, ../scripts/design, ../scripts/reference-data
- **Inline audit comment:** added

### `test/desktop-demo.test.js`
- **Type:** test / benchmark (.js); **size:** 1,927 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:path, ../app/commands, ../scripts/reference-data
- **Inline audit comment:** added

### `test/desktop-state.test.js`
- **Type:** test / benchmark (.js); **size:** 5,802 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: win
- **Imports:** node:test, node:assert/strict, ../app/desktop-state, ../app/journal, ../app/commands
- **Inline audit comment:** added

### `test/desktop-tasks.test.js`
- **Type:** test / benchmark (.js); **size:** 8,856 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs/promises, node:path, node:os, ../app/commands, ../app/window-control, ../app/task-files, ../app/motion, ../app/controls/guard, ../app/controls/cost
- **Inline audit comment:** added

### `test/double-space.test.js`
- **Type:** test / benchmark (.js); **size:** 8,060 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: play, windowsPlay
- **Imports:** node:test, node:assert/strict, ../app/double-space
- **Inline audit comment:** added

### `test/early-transcription.test.js`
- **Type:** test / benchmark (.js); **size:** 10,554 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, input
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../app/local-services, ../app/local-vision, ../app/vercel, ../app/openrouter, ../app/i18n, ../app/speech, ../app/commands, ../app/commands
- **Inline audit comment:** added

### `test/email-confirmation.test.js`
- **Type:** test / benchmark (.js); **size:** 7,242 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Panel; callables: tr, recording, feed, preview
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:vm, node:module, ../app/controls/answer, ../app/controls/email, ../app/controls/question
- **Inline audit comment:** added

### `test/field-focus.test.js`
- **Type:** test / benchmark (.js); **size:** 2,208 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: field, guard
- **Imports:** node:test, node:assert/strict, ../app/evidence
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

### `test/fixtures/red.jpg`
- **Type:** test / benchmark (.jpg); **size:** 2,798 bytes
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

### `test/gemini.test.js`
- **Type:** test / benchmark (.js); **size:** 67,534 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket, extends, extends, extends; callables: setup, start, blocks, desktopCall, videos, tr, word, read, click, scroll …
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/gemini, ../app/i18n, ../app/input-guard, ../app/providers, ../app/pointing, ../app/controls/guard, ../app/controls/guard, ../app/pointing
- **Inline audit comment:** added

### `test/gnome-pointer.py`
- **Type:** test / benchmark (.py); **size:** 4,050 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FrameTest, PointerTest; callables: setUp, push, test_cursor_only_update_preserves_pixels, test_incomplete_frame_is_rejected, setUp, sample, test_delayed, test_no_metadata, test_moved_after_confirmation, test_stopped
- **Imports:** runpy, unittest, pathlib, unittest.mock
- **Inline audit comment:** added

### `test/gnome.test.js`
- **Type:** test / benchmark (.js); **size:** 16,359 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: helper, spawn, quiet, state
- **Imports:** node:test, node:assert/strict, node:events, node:child_process, node:path, ../app/gnome, ../app/linux, ../app/permissions
- **Inline audit comment:** added

### `test/guardrails.test.js`
- **Type:** test / benchmark (.js); **size:** 18,412 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desktop, typed, mailDesktop
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, node:events
- **Inline audit comment:** added

### `test/headless-approve.test.js`
- **Type:** test / benchmark (.js); **size:** 3,288 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: terminal
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:stream, ../app/headless/approve
- **Inline audit comment:** added

### `test/headless-capture.test.js`
- **Type:** test / benchmark (.js); **size:** 9,355 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fake, exec, pngHeader, macExec
- **Imports:** node:test, node:assert/strict, node:fs, ../app/headless/capture
- **Inline audit comment:** added

### `test/headless-cli.test.js`
- **Type:** test / benchmark (.js); **size:** 53,751 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Model, FakeClient, extends; callables: ask, interruptible, exec, send, interrupt, until, typed, desk, formFill, answer …
- **Imports:** node:module, node:test, node:assert/strict, node:events, node:stream, node:timers/promises, node:child_process, node:events, node:fs, node:os, node:path, ../app/headless/runner
- **Inline audit comment:** added

### `test/headless-runner.test.js`
- **Type:** test / benchmark (.js); **size:** 14,677 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desk, runner, input, at, fakeSpawn, exec
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:events, ../app/headless/runner, ../app/headless/open, ../app/windows-apps
- **Inline audit comment:** added

### `test/hinglish.test.js`
- **Type:** test / benchmark (.js); **size:** 2,301 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/hinglish, ../app/languages
- **Inline audit comment:** added

### `test/i18n.test.js`
- **Type:** test / benchmark (.js); **size:** 6,020 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: gaps, tr
- **Imports:** node:test, node:assert/strict, ../app/i18n, ./fixtures/ui-strings, ../app/i18n, ../app/i18n, ../app/i18n, ../app/ai, ../app/trouble, ../app/examples
- **Inline audit comment:** added

### `test/input-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 12,174 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: point, held, state, check, keySamples, held, approvalKeys, enterKeys, move, click
- **Imports:** node:test, node:assert/strict, ../app/input-guard
- **Inline audit comment:** added

### `test/intelligence.test.js`
- **Type:** test / benchmark (.js); **size:** 2,793 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reply
- **Imports:** node:test, node:assert/strict, node:events, ../app/intelligence, ../app/controls/guard
- **Inline audit comment:** added

### `test/intent.test.js`
- **Type:** test / benchmark (.js); **size:** 3,413 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reads
- **Imports:** node:test, node:assert/strict, ../app/intent
- **Inline audit comment:** added

### `test/island.test.js`
- **Type:** test / benchmark (.js); **size:** 9,720 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: block
- **Imports:** node:test, node:assert/strict, ../app/island
- **Inline audit comment:** added

### `test/jiwa-090.test.js`
- **Type:** test / benchmark (.js); **size:** 19,737 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: request, noop, ctl, map, find, temp, setup, response
- **Imports:** node:test, node:assert/strict, node:path, node:fs, node:os, ../app/controls/map, ../app/controls/guard, ../app/evidence, ../app/visual-target, ../app/task-plan, ../app/commands, ../app/layout
- **Inline audit comment:** added

### `test/jiwa.test.js`
- **Type:** test / benchmark (.js); **size:** 6,134 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: channels
- **Imports:** node:test, node:assert/strict, ../app/jiwa-commands, ../app/commands, ../app/jiwa-commands, ../app/jiwa-commands
- **Inline audit comment:** added

### `test/keyboard-approval.test.js`
- **Type:** test / benchmark (.js); **size:** 7,363 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desktop
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, node:events, ../app/linux
- **Inline audit comment:** added

### `test/language-guides.test.js`
- **Type:** test / benchmark (.js); **size:** 4,419 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: downloads
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/commands, ../app/languages, ../app/phrases.json, ../app/providers, ../scripts/reference-data
- **Inline audit comment:** added

### `test/languages.test.js`
- **Type:** test / benchmark (.js); **size:** 5,677 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: examples, request
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/languages, ../app/phrases.json, ../app/providers, ../app/local-services
- **Inline audit comment:** added

### `test/layout.test.js`
- **Type:** test / benchmark (.js); **size:** 10,553 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: parse, desk, add, run
- **Imports:** node:test, node:assert/strict, ../app/desktop-voice, ../app/layout, ../app/mac-layout, ../app/commands
- **Inline audit comment:** added

### `test/linux-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 9,013 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec, exec
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/controls/linux
- **Inline audit comment:** added

### `test/linux.test.js`
- **Type:** test / benchmark (.js); **size:** 4,329 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec
- **Imports:** node:test, node:assert/strict, ../app/linux
- **Inline audit comment:** added

### `test/live-navigation.test.js`
- **Type:** test / benchmark (.js); **size:** 9,435 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: call, session, say, ready
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/live-navigation, ../app/live-speech, ../app/gemini, ../app/providers
- **Inline audit comment:** added

### `test/local-services.test.js`
- **Type:** test / benchmark (.js); **size:** 3,248 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, timedOut, request
- **Imports:** node:test, node:assert/strict, ../app/local-services
- **Inline audit comment:** added

### `test/local-vision.test.js`
- **Type:** test / benchmark (.js); **size:** 12,228 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, studioInfo, setup, timedOut, onDevice
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/i18n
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
- **Type:** test / benchmark (.js); **size:** 11,852 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: temp, desktop, execValue, execArgs, fakeApp
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../app/login
- **Inline audit comment:** added

### `test/mac-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 9,804 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, point, size, add, retain, put, target
- **Imports:** node:test, node:assert/strict, ../app/controls/mac
- **Inline audit comment:** added

### `test/mic-check.test.js`
- **Type:** test / benchmark (.js); **size:** 2,468 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: microphone
- **Imports:** node:test, node:assert/strict, node:fs, node:vm, node:timers/promises
- **Inline audit comment:** added

### `test/mic-signal.test.js`
- **Type:** test / benchmark (.js); **size:** 2,647 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: processor, getUserMedia
- **Imports:** node:test, node:assert/strict, node:fs, node:vm, ../app/wave
- **Inline audit comment:** added

### `test/minicpm.test.js`
- **Type:** test / benchmark (.js); **size:** 3,165 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: ok, liveHealth, connected
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/minicpm
- **Inline audit comment:** added

### `test/motion.test.js`
- **Type:** test / benchmark (.js); **size:** 2,499 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: seeded
- **Imports:** node:test, node:assert/strict, ../app/motion
- **Inline audit comment:** added

### `test/numbers.test.js`
- **Type:** test / benchmark (.js); **size:** 11,681 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, parse
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/commands, ../app/controls/numbers, ../app/vercel, ../app/local-vision
- **Inline audit comment:** added

### `test/ollama.test.js`
- **Type:** test / benchmark (.js); **size:** 7,171 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/local-services
- **Inline audit comment:** added

### `test/onboarding.test.js`
- **Type:** test / benchmark (.js); **size:** 11,930 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: router, mock, push, open, plist, make
- **Imports:** node:test, node:assert/strict, ../app/providers, ../app/permissions, ../app/visibility, ../app/openrouter, ../app/speech, node:fs, node:path, ../package.json, ../package.json
- **Inline audit comment:** added

### `test/open-check.test.js`
- **Type:** test / benchmark (.js); **size:** 4,496 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: clock, sequence, win
- **Imports:** node:test, node:assert/strict, ../app/open-check, ../app/providers, ../app/realtime, ../app/wake
- **Inline audit comment:** added

### `test/openai.test.js`
- **Type:** test / benchmark (.js); **size:** 5,856 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: stream, completed, message, call, client
- **Imports:** node:test, node:assert/strict, ../app/openai, ../app/local-services, ../app/providers
- **Inline audit comment:** added

### `test/paste.test.js`
- **Type:** test / benchmark (.js); **size:** 7,695 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ClipboardItem; callables: raw, place, run
- **Imports:** node:test, node:assert/strict, ../app/paste
- **Inline audit comment:** added

### `test/pointer-tracking.test.js`
- **Type:** test / benchmark (.js); **size:** 9,346 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: item, run, noop, delay, fixture, item, start, read, ask
- **Imports:** node:test, node:assert/strict, ../app/control-choice, ../app/evidence, ../app/pointer-tracking
- **Inline audit comment:** added

### `test/pointing-pool.test.js`
- **Type:** test / benchmark (.js); **size:** 10,815 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWorker; callables: wait, decode, poolWith, job, engineFor, create, shared
- **Imports:** node:test, node:assert/strict, node:events, ../app/pointing, ../app/label-worker
- **Inline audit comment:** added

### `test/policy.test.js`
- **Type:** test / benchmark (.js); **size:** 4,727 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/controls/policy, ../app/intent, ../app/controls/guard
- **Inline audit comment:** added

### `test/preload.test.js`
- **Type:** test / benchmark (.js); **size:** 4,357 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: load, bar, review
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:vm
- **Inline audit comment:** added

### `test/presence.test.js`
- **Type:** test / benchmark (.js); **size:** 2,301 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tr, ids, screen
- **Imports:** node:test, node:assert/strict, ../app/presence
- **Inline audit comment:** added

### `test/provider-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 3,185 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/providers, node:child_process
- **Inline audit comment:** added

### `test/realtime.test.js`
- **Type:** test / benchmark (.js); **size:** 10,286 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: setup, speech, tr
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/realtime, ../app/i18n
- **Inline audit comment:** added

### `test/recover.test.js`
- **Type:** test / benchmark (.js); **size:** 20,329 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: desktop, movingButton, go
- **Imports:** node:test, node:assert/strict, node:fs, node:module, node:vm, node:events, ../app/task-plan, ../app/task-plan
- **Inline audit comment:** added

### `test/secrets.test.js`
- **Type:** test / benchmark (.js); **size:** 2,051 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/controls/secrets
- **Inline audit comment:** added

### `test/setup-key.test.js`
- **Type:** test / benchmark (.js); **size:** 11,389 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Node; callables: openKeyScreen, find, settle, provider, write, connect, stillWorks
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:vm, ../app/providers, ../app/connections
- **Inline audit comment:** added

### `test/setup-window.test.js`
- **Type:** test / benchmark (.js); **size:** 1,622 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, node:events, node:module, ../app/setup-window
- **Inline audit comment:** added

### `test/setup.test.js`
- **Type:** test / benchmark (.js); **size:** 12,348 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: folder, tr, keyboard, apple, used, reply, tar, after, ask
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, node:zlib, ../app/hotkey, ../app/download, ../app/connector, ../app/on-device, ../app/trouble
- **Inline audit comment:** added

### `test/shortcuts.test.js`
- **Type:** test / benchmark (.js); **size:** 16,708 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/linux, ../app/local-vision, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/spoken-targets.test.js`
- **Type:** test / benchmark (.js); **size:** 10,790 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: button, map, ignore, rig
- **Imports:** node:test, node:assert/strict, ../app/controls/map, ../app/controls/spoken, ../app/visual-target, ../app/evidence, ../app/task-plan, ../app/desktop-voice
- **Inline audit comment:** added

### `test/subscription.test.js`
- **Type:** test / benchmark (.js); **size:** 18,185 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, extends, VisionOnly, Fast; callables: client, screenshot, desktopCall, withWhisper, push
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/codex, ../app/speech, ../app/local-services, node:timers/promises, ../app/i18n
- **Inline audit comment:** added

### `test/trustedrouter.test.js`
- **Type:** test / benchmark (.js); **size:** 4,531 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/trustedrouter, ../app/providers
- **Inline audit comment:** added

### `test/typed-command.test.js`
- **Type:** test / benchmark (.js); **size:** 5,525 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client, Client; callables: loadCommand, stub
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:events, node:timers/promises, ../app/main, electron
- **Inline audit comment:** added

### `test/updates.test.js`
- **Type:** test / benchmark (.js); **size:** 12,768 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Notification; callables: release, latest, fixture, asked
- **Imports:** node:test, ../package.json, node:assert/strict, ../app/updates, ../app/i18n
- **Inline audit comment:** added

### `test/vercel.test.js`
- **Type:** test / benchmark (.js); **size:** 9,341 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, tool, client
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/providers, ../app/local-services
- **Inline audit comment:** added

### `test/verified-actions.test.js`
- **Type:** test / benchmark (.js); **size:** 6,024 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: parse, browser, run
- **Imports:** node:test, node:assert/strict, ../app/desktop-voice, ../app/browser-tabs, ../app/window-control, ../app/controls/map, ../app/input-guard
- **Inline audit comment:** added

### `test/verify-programs.test.js`
- **Type:** test / benchmark (.js); **size:** 2,136 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: check
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, ../scripts/verify-programs, ../app/whisper, ../app/on-device, ../package.json
- **Inline audit comment:** added

### `test/verify-sources.test.js`
- **Type:** test / benchmark (.js); **size:** 2,887 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, check
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, @electron/asar, ../scripts/verify-sources
- **Inline audit comment:** added

### `test/verify-windows.ps1`
- **Type:** test / benchmark (.ps1); **size:** 2,819 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: Get-AuthenticodeSignature, Expect-Failure
- **Imports:** none detected
- **Inline audit comment:** added

### `test/voice-continuation.test.js`
- **Type:** test / benchmark (.js); **size:** 8,026 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: clip, feed, live, phrase
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../app/speech, ../app/gemini, ../app/providers, ../app/commands
- **Inline audit comment:** added

### `test/voice-understanding.test.js`
- **Type:** test / benchmark (.js); **size:** 11,032 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: direct, parse
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/task-plan, ../app/desktop-voice, ../app/browser-voice, ../app/voice-math
- **Inline audit comment:** added

### `test/wake.test.js`
- **Type:** test / benchmark (.js); **size:** 2,057 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/wake, ../app/commands, ../app/wake
- **Inline audit comment:** added

### `test/wayland.test.js`
- **Type:** test / benchmark (.js); **size:** 6,389 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, reply
- **Imports:** node:test, node:assert/strict, ../app/linux, ../app/commands
- **Inline audit comment:** added

### `test/whisper.test.js`
- **Type:** test / benchmark (.js); **size:** 7,742 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, healthy, fixture, spawn, request
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:os, node:path, ../app/whisper, ../app/local-services, ../app/i18n
- **Inline audit comment:** added

### `test/window-lifecycle.test.js`
- **Type:** test / benchmark (.js); **size:** 3,902 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fakeWindow, assertAlive
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../app/visibility
- **Inline audit comment:** added

### `test/window-targets.test.js`
- **Type:** test / benchmark (.js); **size:** 7,189 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/windows-apps, ../app/window-control, ../app/open-check, node:events
- **Inline audit comment:** added

### `test/windows-apps.test.js`
- **Type:** test / benchmark (.js); **size:** 9,638 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: launch, exists
- **Imports:** node:test, node:assert/strict, node:events, ../app/commands, ../app/windows-apps, ../app/commands, ../app/open-check, ../app/windows-apps
- **Inline audit comment:** added

### `test/windows-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 9,552 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bridge
- **Imports:** node:test, node:assert/strict, node:events, node:stream, node:child_process, ../app/controls/windows
- **Inline audit comment:** added

### `test/windows-extended-keys.test.js`
- **Type:** test / benchmark (.js); **size:** 2,010 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: events
- **Imports:** node:test, node:assert/strict, ../app/native
- **Inline audit comment:** added

### `test/workflows.test.js`
- **Type:** test / benchmark (.js); **size:** 9,954 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, button
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:os, ../app/workflows, ../app/commands, ../app/chat-completions, ../app/local-vision
- **Inline audit comment:** added

### `TESTING.md`
- **Type:** documentation (.md); **size:** 4,644 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type
