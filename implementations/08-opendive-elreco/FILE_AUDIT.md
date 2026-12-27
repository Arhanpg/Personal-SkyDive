# File-by-file audit — OpenDive (elreco)

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **592**
- Source/config files annotated: **312**
- Source snapshot bytes before comments: **48,431,054**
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

### `.github/dependabot.yml`
- **Type:** CI / repository automation (.yml); **size:** 263 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,365 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/config.yml`
- **Type:** CI / repository automation (.yml); **size:** 429 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/PULL_REQUEST_TEMPLATE.md`
- **Type:** CI / repository automation (.md); **size:** 342 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 379 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/releases/v1.11.14.md`
- **Type:** CI / repository automation (.md); **size:** 746 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.15.md`
- **Type:** CI / repository automation (.md); **size:** 774 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.3.md`
- **Type:** CI / repository automation (.md); **size:** 542 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.4.md`
- **Type:** CI / repository automation (.md); **size:** 1,292 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.5.md`
- **Type:** CI / repository automation (.md); **size:** 848 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.6.md`
- **Type:** CI / repository automation (.md); **size:** 960 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/releases/v1.11.9.md`
- **Type:** CI / repository automation (.md); **size:** 735 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/bench.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,811 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 6,466 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/cua-updates.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,336 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/desktop-downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 10,200 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/linux-downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,589 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/store.yml`
- **Type:** CI / repository automation (.yml); **size:** 3,229 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/verify-downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 5,797 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 139 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.npmrc`
- **Type:** other project file ([no extension]); **size:** 228 bytes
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

### `app/activity.js`
- **Type:** source code / markup (.js); **size:** 7,711 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: updateScope, resetWindowOptions, activityAction, taskStrip, renderActivity, line, refreshActivity
- **Imports:** none detected
- **Inline audit comment:** added

### `app/agent.js`
- **Type:** source code / markup (.js); **size:** 1,589 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: clientFor, createAgent
- **Imports:** ./realtime, ./gemini, ./local-vision, ./minicpm, ./codex, ./openrouter, ./openrouter, ./trustedrouter, ./vercel, ./vercel, ./deepseek, ./guide
- **Inline audit comment:** added

### `app/app-notes.js`
- **Type:** source code / markup (.js); **size:** 2,490 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: normalize, read, save, context
- **Imports:** none detected
- **Inline audit comment:** added

### `app/audio.js`
- **Type:** source code / markup (.js); **size:** 560 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: PCM
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar-bounds.js`
- **Type:** source code / markup (.js); **size:** 3,102 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: BarBounds; callables: reviewBounds, onlyRoom
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.html`
- **Type:** source code / markup (.html); **size:** 35,161 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/bar.js`
- **Type:** source code / markup (.js); **size:** 26,240 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, preview, clearPreview, applyLanguage, resizeBar, syncResponse, foldBar, muteMic, refresh, showApprovalReset …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/browser.js`
- **Type:** source code / markup (.js); **size:** 14,133 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Access; callables: files, definitions, restrict, supported, english, connectionError, prepare, verify, exactState, bind
- **Imports:** none detected
- **Inline audit comment:** added

### `app/chat-completions.js`
- **Type:** source code / markup (.js); **size:** 11,548 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ChatCompletions; callables: desktopAsText, requestFailure
- **Imports:** ./live-recovery, ./turn-result, ./driver-tools, ./conversation, ./speech, ./chat-stream, ./realtime, ./commands,  + label + ,  + label + 
- **Inline audit comment:** added

### `app/chat-stream.js`
- **Type:** source code / markup (.js); **size:** 7,960 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: IncompleteResponseError; callables: invalid, parse, object, cancel, appendTool, readMessage
- **Imports:** eventsource-parser,  + label + 
- **Inline audit comment:** added

### `app/codex.js`
- **Type:** source code / markup (.js); **size:** 20,292 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Server, Subscription; callables: command, navigation, frameHash
- **Imports:** ./turn-result, ./driver-tools, node:child_process, node:crypto, node:readline, node:os, node:path, node:fs, ./commands, ./local-services, ./realtime, ./speech
- **Inline audit comment:** added

### `app/commands.js`
- **Type:** source code / markup (.js); **size:** 19,176 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: LocalCommands; callables: appName, normalizeShortcut, withoutCommandPrefix, trimSentence, spoken, chineseCommands, local, validate, modelSteps, planFeedback
- **Imports:** ./languages, ./shortcuts, ./windows-apps, ./websites, ./controls/cost, ./cua-actions
- **Inline audit comment:** added

### `app/companion.css`
- **Type:** source code / markup (.css); **size:** 7,580 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/companion.js`
- **Type:** source code / markup (.js); **size:** 11,655 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: companion, label, full, mode, locked, time, start, paint, render, sync …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/continuation.js`
- **Type:** source code / markup (.js); **size:** 1,897 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Continuation; callables: checkpoint, prompt
- **Imports:** ./workspace
- **Inline audit comment:** added

### `app/controls/answer.js`
- **Type:** source code / markup (.js); **size:** 2,061 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Answer; callables: bare, spokenAnswer
- **Imports:** ../speech
- **Inline audit comment:** added

### `app/controls/cost.js`
- **Type:** source code / markup (.js); **size:** 7,093 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: named, submits, key, cost, needsHand
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/front.js`
- **Type:** source code / markup (.js); **size:** 3,572 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: mac, string, read, windows, readFront, frontApp, frontProcess, focusApp
- **Imports:** koffi, koffi
- **Inline audit comment:** added

### `app/controls/guard.js`
- **Type:** source code / markup (.js); **size:** 31,149 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: Guard; callables: sameField, centerButton, needsReview, mutates, signature, repeats, stale, shifted, matchesWindow, verify …
- **Imports:** ./cost, ./front, node:timers/promises, ./map, ../tasks
- **Inline audit comment:** added

### `app/controls/linux.js`
- **Type:** source code / markup (.js); **size:** 10,430 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: token, createAdapter, run, check
- **Imports:** node:child_process
- **Inline audit comment:** added

### `app/controls/mac.js`
- **Type:** source code / markup (.js); **size:** 12,835 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: same, createAdapter, bind, string, flag, pid, bounds, dispose, run, check …
- **Imports:** node:crypto, ./map
- **Inline audit comment:** added

### `app/controls/map.js`
- **Type:** source code / markup (.js); **size:** 4,222 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: cleanName, controlMap, hints, hit, pointTarget, findLabel
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/numbers.js`
- **Type:** source code / markup (.js); **size:** 4,564 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Numbers; callables: selection, numberCommand, layout
- **Imports:** ../commands, ./map
- **Inline audit comment:** added

### `app/controls/platform.js`
- **Type:** source code / markup (.js); **size:** 3,716 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Access; callables: macAdapter, close, invoke, reset, finish, received, abort, platformAccess
- **Imports:** node:child_process, ./windows, ./linux
- **Inline audit comment:** added

### `app/controls/review-preload.js`
- **Type:** source code / markup (.js); **size:** 1,720 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/controls/review.css`
- **Type:** source code / markup (.css); **size:** 2,134 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.html`
- **Type:** source code / markup (.html); **size:** 748 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/controls/review.js`
- **Type:** source code / markup (.js); **size:** 12,072 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: region, fieldPatch, patchMatches, sample, approve, placement, raise, reposition, visible, exposed …
- **Imports:** node:path, ../bar-bounds, electron, ../native
- **Inline audit comment:** added

### `app/controls/windows.js`
- **Type:** source code / markup (.js); **size:** 16,562 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: ControlInfo, KeyboardTarget, ActiveWindow; callables: token, item, snapshotData, sameTarget, openHelper, createAdapter, run, finish, cancel
- **Imports:** node:child_process, node:path, ./map
- **Inline audit comment:** added

### `app/controls/worker.js`
- **Type:** source code / markup (.js); **size:** 713 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./mac, koffi
- **Inline audit comment:** added

### `app/conversation.js`
- **Type:** source code / markup (.js); **size:** 3,283 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: conversation, scopedHistory, remember
- **Imports:** none detected
- **Inline audit comment:** added

### `app/cua-actions.js`
- **Type:** source code / markup (.js); **size:** 36,311 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: reviewGuidance, guideFor, parseTool, readOnlyTool, windowTool, makeInput, buttonInput, nativeStep, openWindowsBrowser, windows …
- **Imports:** ./cua, ./tasks, ./driver-tools, ./browser, node:path, node:timers/promises, ./websites, ./websites
- **Inline audit comment:** added

### `app/cua.js`
- **Type:** source code / markup (.js); **size:** 17,692 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Cua; callables: normalize, appsFrom, resolveApp, suggestApp, key, appArgs, unpack, embeddedEntry, cli
- **Imports:** node:path, node:fs, node:child_process, node:util, node:url, @modelcontextprotocol/sdk/client/index.js, @modelcontextprotocol/sdk/client/stdio.js, ../package.json, @modelcontextprotocol/sdk/client/stdio.js, ./browser
- **Inline audit comment:** added

### `app/deepseek.js`
- **Type:** source code / markup (.js); **size:** 1,267 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: DeepSeek; callables: deepseekModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/driver-tools.js`
- **Type:** source code / markup (.js); **size:** 10,498 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: editGuidance, definitions, catalog, supports, actions, plan
- **Imports:** ./commands, ./browser, ./browser, ./workspace
- **Inline audit comment:** added

### `app/gateway-url.js`
- **Type:** source code / markup (.js); **size:** 1,329 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: normalizeBaseUrl, chatCompletionsPath
- **Imports:** none detected
- **Inline audit comment:** added

### `app/gemini-wire.js`
- **Type:** source code / markup (.js); **size:** 8,242 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: prompt, google, router, item, message
- **Imports:** ./commands, ./realtime
- **Inline audit comment:** added

### `app/gemini.js`
- **Type:** source code / markup (.js); **size:** 28,995 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ScreenStream, Gemini; callables: openingFailure, stale, current, recover, fail, setup, retryHandshake, expire
- **Imports:** ./turn-result, ./driver-tools, ws, node:timers/promises, ./commands, ./pointing, ./live-recovery, ./speech, ./gemini-wire, ./providers
- **Inline audit comment:** added

### `app/gnome-portal.py`
- **Type:** source code / markup (.py); **size:** 21,983 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Names, Keyboard, Activity, Desktop; callables: layout_keys, describe, main, __init__, layout, active, text, shortcut, __init__, settle …
- **Imports:** ctypes, json, os, sys, time, gi, gi.repository
- **Inline audit comment:** added

### `app/gnome.js`
- **Type:** source code / markup (.js); **size:** 10,842 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Portal; callables: portalDisplay, portalSource, current, ended, gnome
- **Imports:** node:child_process, node:path, ./linux-startup
- **Inline audit comment:** added

### `app/guide.js`
- **Type:** source code / markup (.js); **size:** 5,138 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: position, annotation, guideOptions
- **Imports:** ./commands, ./workflows
- **Inline audit comment:** added

### `app/i18n.js`
- **Type:** source code / markup (.js); **size:** 4,675 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: language, uiLanguageCode, resolveLocale, messagesFor, translate, translateDocument, tr, setUiLanguage
- **Imports:** none detected
- **Inline audit comment:** added

### `app/input-guard.js`
- **Type:** source code / markup (.js); **size:** 11,402 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: InputPause; callables: pointerMode, usesPointer, distance, movedDuringAction, watchMovement, alignWindowsPointer, atTarget, exact, settlePointer, windowsKeyboard …
- **Imports:** node:timers/promises, node:timers/promises, node:timers/promises
- **Inline audit comment:** added

### `app/label-worker.js`
- **Type:** source code / markup (.js); **size:** 3,753 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: mask, createEngine, getEngine, resetEngine, run, handle
- **Imports:** node:worker_threads, node:fs, node:path, node:zlib, tesseract-wasm
- **Inline audit comment:** added

### `app/label.css`
- **Type:** source code / markup (.css); **size:** 1,196 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/label.js`
- **Type:** source code / markup (.js); **size:** 666 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: placeLabel, clamp
- **Imports:** none detected
- **Inline audit comment:** added

### `app/languages.js`
- **Type:** source code / markup (.js); **size:** 5,192 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: name, languageCode, whisperLanguage, languageInstructions, phraseId, shortcutLanguage, normalize, quickCommand, languageCatalog
- **Imports:** ./phrases.json
- **Inline audit comment:** added

### `app/linux-startup.js`
- **Type:** source code / markup (.js); **size:** 645 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: isGnomeWayland, needsX11
- **Imports:** none detected
- **Inline audit comment:** added

### `app/linux.js`
- **Type:** source code / markup (.js); **size:** 3,879 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, chord, linux, dispatch
- **Imports:** node:child_process, ./gnome, ./commands, ./wayland
- **Inline audit comment:** added

### `app/live-offer.js`
- **Type:** source code / markup (.js); **size:** 3,429 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: instructions, liveResult, answerOffer
- **Imports:** openai
- **Inline audit comment:** added

### `app/live-recovery.js`
- **Type:** source code / markup (.js); **size:** 1,904 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: transientDisconnect, recoverIdle, ready, requestModel
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/live-video.js`
- **Type:** source code / markup (.js); **size:** 9,307 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: livePrompt, liveTurns, clearSample, joined, words, update, reply, receive, liveVideo, close …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/local-services.js`
- **Type:** source code / markup (.js); **size:** 10,233 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperUnavailable; callables: endpoint, get, localModel, studioId, studioModel, verifyOllama, ready, visionModels, worker, localSetup …
- **Imports:** ./languages, ./i18n
- **Inline audit comment:** added

### `app/local-vision.js`
- **Type:** source code / markup (.js); **size:** 12,294 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: LocalVision; callables: responseFormat, marker
- **Imports:** ./live-recovery, ./turn-result, ./conversation, ./commands, ./controls/map, ./realtime, ./speech, ./local-services
- **Inline audit comment:** added

### `app/locales/fr.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 69,080 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/locales/ko.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 72,794 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/locales/zh-Hans.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 63,359 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/locales/zh-Hant.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 64,143 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/login.js`
- **Type:** source code / markup (.js); **size:** 6,291 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Login; callables: quote, entryValue, command, disabled, owned
- **Imports:** node:fs, node:os, node:path
- **Inline audit comment:** added

### `app/main.js`
- **Type:** source code / markup (.js); **size:** 121,326 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: tr, provider, account, list, setupHandler, ui, scopedImage, targetName, chooseBrowserFiles, browserStep …
- **Imports:** ./agent, ./app-notes, ./live-video, ./guide, electron, ./linux, ./native, node:fs, node:path, ./cua, ./cua-actions, node:timers/promises
- **Inline audit comment:** added

### `app/mcp-server.js`
- **Type:** source code / markup (.js); **size:** 5,485 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: text, refused, createServer, clear, stop, register, start
- **Imports:** @modelcontextprotocol/sdk/server/mcp.js, @modelcontextprotocol/sdk/server/stdio.js, node:stream, node:crypto, zod, ./commands, ../package.json
- **Inline audit comment:** added

### `app/minicpm.js`
- **Type:** source code / markup (.js); **size:** 5,889 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: MiniCPM; callables: end
- **Imports:** ws, ./local-services
- **Inline audit comment:** added

### `app/model-mode.js`
- **Type:** source code / markup (.js); **size:** 3,090 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: providerScope, modelMode
- **Imports:** none detected
- **Inline audit comment:** added

### `app/native.js`
- **Type:** source code / markup (.js); **size:** 4,491 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: quartz, windows
- **Imports:** koffi, ./input-guard, ./controls/front, node:path, node:os, node:fs, ./screen-capture
- **Inline audit comment:** added

### `app/notes.css`
- **Type:** source code / markup (.css); **size:** 1,206 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/notes.js`
- **Type:** source code / markup (.js); **size:** 6,860 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: notesEditor, value, relabel, element, load, update, render, choose, choices
- **Imports:** none detected
- **Inline audit comment:** added

### `app/openrouter.js`
- **Type:** source code / markup (.js); **size:** 1,197 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: extends, OpenRouter, RouterText; callables: catalog, withRouter
- **Imports:** ./chat-completions, ./providers, ./vercel
- **Inline audit comment:** added

### `app/overlay-display.js`
- **Type:** source code / markup (.js); **size:** 3,500 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: overlayDisplay, show, clearCaption, clear, mark, position, caption
- **Imports:** ./reader
- **Inline audit comment:** added

### `app/overlay.html`
- **Type:** source code / markup (.html); **size:** 5,073 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/overlay.js`
- **Type:** source code / markup (.js); **size:** 4,435 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: svgElement, stroke
- **Imports:** none detected
- **Inline audit comment:** added

### `app/paste.js`
- **Type:** source code / markup (.js); **size:** 3,973 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: raw, prompt, save, owns, paste
- **Imports:** node:crypto, node:timers/promises
- **Inline audit comment:** added

### `app/pending-plan.js`
- **Type:** source code / markup (.js); **size:** 7,481 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: PendingPlan; callables: observationTool, operation, operations
- **Imports:** node:crypto, ./commands
- **Inline audit comment:** added

### `app/permissions.js`
- **Type:** source code / markup (.js); **size:** 4,810 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: available, permissions, requestMicrophone, installedBundleId, repairAccess
- **Imports:** node:fs, node:child_process, node:path
- **Inline audit comment:** added

### `app/phrases.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 22,151 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `app/pointing.js`
- **Type:** source code / markup (.js); **size:** 7,867 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: LabelPool; callables: matchLabel, clean, decodeFrame, readWords, closeLabelWorker, readLabel
- **Imports:** node:worker_threads, electron
- **Inline audit comment:** added

### `app/practice.css`
- **Type:** source code / markup (.css); **size:** 3,966 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/practice.js`
- **Type:** source code / markup (.js); **size:** 7,672 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: practiceDemo, localize, disclosure, t, setup, t, add, render, exit
- **Imports:** ./i18n
- **Inline audit comment:** added

### `app/preload.js`
- **Type:** source code / markup (.js); **size:** 1,331 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/providers.js`
- **Type:** source code / markup (.js); **size:** 12,885 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: takeProviderEnvironment, replyVoice, availableKey, modelSettings, customEnvRoot, activeVariable, credentials, readKey, validModel, saveConfig …
- **Imports:** ./languages, ./local-services, ./gateway-url, ./model-mode
- **Inline audit comment:** added

### `app/reader.js`
- **Type:** source code / markup (.js); **size:** 4,756 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: engineFor, plainReply, words, googleAudio, openaiAudio, finish, cancel, synthesize
- **Imports:** ./providers, marked, @google/genai, openai/realtime/ws
- **Inline audit comment:** added

### `app/realtime.js`
- **Type:** source code / markup (.js); **size:** 20,528 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Live; callables: toolSteps, connectionFailure, refused, current, recover
- **Imports:** ./turn-result, ./driver-tools, ws, ./commands, ./live-recovery, ./speech
- **Inline audit comment:** added

### `app/reply-stream.js`
- **Type:** source code / markup (.js); **size:** 766 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: replyStream, flush, preview, cancel, status
- **Imports:** none detected
- **Inline audit comment:** added

### `app/reply.js`
- **Type:** source code / markup (.js); **size:** 3,775 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: renderReply, make, append, children
- **Imports:** none detected
- **Inline audit comment:** added

### `app/screen-capture.js`
- **Type:** source code / markup (.js); **size:** 1,332 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: bindScreenCapture
- **Imports:** koffi
- **Inline audit comment:** added

### `app/settings-nav.css`
- **Type:** source code / markup (.css); **size:** 3,653 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/settings-nav.js`
- **Type:** source code / markup (.js); **size:** 5,151 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: settingsNav, attach, move, row, relabel, show
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup-guide.js`
- **Type:** source code / markup (.js); **size:** 7,580 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: showChoices, keyAvailable, suggest
- **Imports:** none detected
- **Inline audit comment:** added

### `app/setup.js`
- **Type:** source code / markup (.js); **size:** 50,873 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: selected, modelId, chatWhisper, videoSelected, routerWhisper, usesWhisper, languageEntry, speechBlocked, canSpeak, loadLanguages …
- **Imports:** none detected
- **Inline audit comment:** added

### `app/share.js`
- **Type:** source code / markup (.js); **size:** 1,218 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: primarySource, createShare
- **Imports:** none detected
- **Inline audit comment:** added

### `app/shortcuts.js`
- **Type:** source code / markup (.js); **size:** 3,046 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: press, shortcut
- **Imports:** none detected
- **Inline audit comment:** added

### `app/speaker.js`
- **Type:** source code / markup (.js); **size:** 4,298 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: ReplyAudio; callables: done
- **Imports:** none detected
- **Inline audit comment:** added

### `app/speech.js`
- **Type:** source code / markup (.js); **size:** 6,902 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: NoiseFloor, SpeechOnset, Speech; callables: wave, beginUtterance, noTranscript
- **Imports:** ./voice-queue
- **Inline audit comment:** added

### `app/studio-main.js`
- **Type:** source code / markup (.js); **size:** 6,265 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: studio, tr, trusted
- **Imports:** electron, node:path
- **Inline audit comment:** added

### `app/studio-preload.js`
- **Type:** source code / markup (.js); **size:** 359 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `app/studio.css`
- **Type:** source code / markup (.css); **size:** 5,848 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/studio.html`
- **Type:** source code / markup (.html); **size:** 3,650 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/studio.js`
- **Type:** source code / markup (.js); **size:** 7,904 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, status, output, applyCatalogLabels, show, updateCount, filter, lock, applyLocale, load
- **Imports:** none detected
- **Inline audit comment:** added

### `app/style.css`
- **Type:** source code / markup (.css); **size:** 29,088 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/talk-shortcut.js`
- **Type:** source code / markup (.js); **size:** 1,172 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: talkShortcut, release, down, enable
- **Imports:** none detected
- **Inline audit comment:** added

### `app/tasks.js`
- **Type:** source code / markup (.js); **size:** 16,161 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Journal, Recovery; callables: preview, toolName, stopReason, navigation, revise, voiceRevision, waitForIdle, beforeInput, nativeInputs, sameUncertainInput …
- **Imports:** node:util, ./pending-plan, ./input-guard, node:timers/promises, ./turn-result
- **Inline audit comment:** added

### `app/theme.css`
- **Type:** source code / markup (.css); **size:** 744 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/trustedrouter.js`
- **Type:** source code / markup (.js); **size:** 1,265 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: TrustedRouter; callables: trustedRouterModels
- **Imports:** ./vercel, ./providers
- **Inline audit comment:** added

### `app/turn-result.js`
- **Type:** source code / markup (.js); **size:** 4,945 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: unconfirmed, reminder, uncertainResult, turnOutcome, reviewCompletion, toolLimit
- **Imports:** none detected
- **Inline audit comment:** added

### `app/updates.js`
- **Type:** source code / markup (.js); **size:** 9,517 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Updates; callables: newer, findUpdate, verifyManifest
- **Imports:** ./i18n, electron-updater
- **Inline audit comment:** added

### `app/vercel.js`
- **Type:** source code / markup (.js); **size:** 1,890 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: WhisperGateway, Vercel, CustomGateway; callables: gatewayModels
- **Imports:** ./chat-completions, ./local-services, ./providers, ./gateway-url
- **Inline audit comment:** added

### `app/visibility.js`
- **Type:** source code / markup (.js); **size:** 1,910 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: Visibility; callables: watchActiveWindow
- **Imports:** none detected
- **Inline audit comment:** added

### `app/voice-queue.js`
- **Type:** source code / markup (.js); **size:** 1,761 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceQueue
- **Imports:** none detected
- **Inline audit comment:** added

### `app/wayland.js`
- **Type:** source code / markup (.js); **size:** 4,365 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: scrollSteps, focused, waylandCommands, read, active, target, send, check
- **Imports:** node:timers/promises
- **Inline audit comment:** added

### `app/websites.js`
- **Type:** source code / markup (.js); **size:** 1,758 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: website, webCommand, openWebsite
- **Imports:** none detected
- **Inline audit comment:** added

### `app/windows-apps.js`
- **Type:** source code / markup (.js); **size:** 233 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `app/workflows.js`
- **Type:** source code / markup (.js); **size:** 8,553 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: request, isWorkflow, json, compile, bind, save, pause, replay, sameWindow, workflow
- **Imports:** node:fs, node:path, node:crypto, node:timers/promises, ./commands, ./controls/map
- **Inline audit comment:** added

### `app/workspace.js`
- **Type:** source code / markup (.js); **size:** 9,233 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: exact, choices, restricted, confirmTarget, summary, instructions, nextStep, planNotice, diagnostic
- **Imports:** ./cua-actions, ./browser, ./browser
- **Inline audit comment:** added

### `assets/dm-sans-LICENSE.txt`
- **Type:** documentation (.txt); **size:** 4,502 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/dm-sans.woff2`
- **Type:** binary / media / bundled asset (.woff2); **size:** 36,932 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 66,725 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 558 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/tray.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,239 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `bin/opendive.cjs`
- **Type:** source code / markup (.cjs); **size:** 2,476 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: close
- **Imports:** node:path, node:fs, node:child_process, electron
- **Inline audit comment:** added

### `CODE_OF_CONDUCT.md`
- **Type:** documentation (.md); **size:** 1,039 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 10,664 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/cut.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,412 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/desktop/build.sh`
- **Type:** source code / markup (.sh); **size:** 1,473 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/desktop/cut.html`
- **Type:** source code / markup (.html); **size:** 9,624 bytes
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
- **Type:** documentation (.md); **size:** 6,962 bytes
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

### `demo/drive/README.md`
- **Type:** documentation (.md); **size:** 1,590 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/finish.py`
- **Type:** source code / markup (.py); **size:** 2,815 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ffmpeg, stamp, captions, movie
- **Imports:** pathlib, json, os, subprocess, sys
- **Inline audit comment:** added

### `demo/guide/README.md`
- **Type:** documentation (.md); **size:** 2,750 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/README.md`
- **Type:** documentation (.md); **size:** 9,591 bytes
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
- **Type:** source code / markup (.cjs); **size:** 12,505 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: file, read, json, ff, invoke, capture, init, picture, record, clock …
- **Imports:** electron, node:fs, node:path, node:url, node:timers/promises, node:child_process, node:events, ../app/local-vision, ../app/codex, ../app/gemini, ../app/providers, ../app/speech
- **Inline audit comment:** added

### `demo/scene.css`
- **Type:** source code / markup (.css); **size:** 7,320 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/scene.html`
- **Type:** source code / markup (.html); **size:** 5,582 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/scene.js`
- **Type:** source code / markup (.js); **size:** 6,671 bytes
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

### `demo/showcase/finish.cjs`
- **Type:** source code / markup (.cjs); **size:** 4,259 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: music, note, phrase
- **Imports:** node:fs, node:path, node:child_process, node:os
- **Inline audit comment:** added

### `demo/showcase/index.html`
- **Type:** source code / markup (.html); **size:** 1,807 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/showcase/README.md`
- **Type:** documentation (.md); **size:** 2,559 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `demo/showcase/render.cjs`
- **Type:** source code / markup (.cjs); **size:** 3,885 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: render, run
- **Imports:** electron, node:fs, node:path, node:child_process, node:events, ../../app/commands, node:os
- **Inline audit comment:** added

### `demo/showcase/scene.js`
- **Type:** source code / markup (.js); **size:** 26,756 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: clamp, ease, phase, group, paint, rect, circle, line, path, text …
- **Imports:** none detected
- **Inline audit comment:** added

### `demo/showcase/voice.cjs`
- **Type:** source code / markup (.cjs); **size:** 900 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: render
- **Imports:** kokoro-js, node:path, node:os
- **Inline audit comment:** added

### `demo/voice.py`
- **Type:** source code / markup (.py); **size:** 1,287 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** pathlib, json, sys, numpy, soundfile, kokoro_onnx, scipy.signal
- **Inline audit comment:** added

### `docs/.nojekyll`
- **Type:** other project file ([no extension]); **size:** 0 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/banner.png`
- **Type:** binary / media / bundled asset (.png); **size:** 253,508 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/banner.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 734 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/desktop-1.6.0-win-x64.json`
- **Type:** test / benchmark (.json); **size:** 8,573 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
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

### `docs/benchmarks/performance.svg`
- **Type:** test / benchmark (.svg); **size:** 4,454 bytes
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
- **Type:** test / benchmark (.md); **size:** 3,661 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/recovery-1.8.0-win-x64.json`
- **Type:** test / benchmark (.json); **size:** 28,083 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/recovery-1x-astra-win-x64.json`
- **Type:** test / benchmark (.json); **size:** 3,580 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/recovery-linux-qwen3-vl.json`
- **Type:** test / benchmark (.json); **size:** 15,369 bytes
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
- **Type:** test / benchmark (.md); **size:** 3,520 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/coast.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 94,788 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/commands.md`
- **Type:** documentation (.md); **size:** 18,536 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/costs.md`
- **Type:** documentation (.md); **size:** 9,698 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/cua-driver.md`
- **Type:** documentation (.md); **size:** 30,835 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/activation.excalidraw`
- **Type:** other project file (.excalidraw); **size:** 15,976 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/draft-check.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 662,777 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/drive.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,534,474 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/funnel.fr.vtt`
- **Type:** other project file (.vtt); **size:** 778 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/funnel.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 197,887 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/funnel.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 7,101,614 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/funnel.vtt`
- **Type:** other project file (.vtt); **size:** 752 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/funnel/index.html`
- **Type:** source code / markup (.html); **size:** 10,387 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/demo/local.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 2,816,343 bytes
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

### `docs/demo/mix-preview.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 126,816 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/mix.fr.vtt`
- **Type:** other project file (.vtt); **size:** 360 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/mix.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 193,500 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/mix.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 1,438,079 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/mix.vtt`
- **Type:** other project file (.vtt); **size:** 318 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/mix/index.html`
- **Type:** source code / markup (.html); **size:** 8,672 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/demo/opendive.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 2,843,020 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 11,412,560 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive.vtt`
- **Type:** other project file (.vtt); **size:** 442 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders-preview.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 146,091 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders.fr.vtt`
- **Type:** other project file (.vtt); **size:** 737 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 219,794 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 5,522,839 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders.vtt`
- **Type:** other project file (.vtt); **size:** 686 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/orders/index.html`
- **Type:** source code / markup (.html); **size:** 9,838 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/demo/poster.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 229,638 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/replay.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 164,239 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/replay.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 2,713,264 bytes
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

### `docs/desktop-companion.md`
- **Type:** documentation (.md); **size:** 5,118 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/desktop-input-audit.md`
- **Type:** documentation (.md); **size:** 4,914 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/download/download.css`
- **Type:** source code / markup (.css); **size:** 5,457 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/download/download.js`
- **Type:** source code / markup (.js); **size:** 6,017 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: desktopTarget, releaseUpdate, refreshDownloads, replace, suggest
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/download/index.html`
- **Type:** source code / markup (.html); **size:** 18,487 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/draft-lab.css`
- **Type:** source code / markup (.css); **size:** 2,174 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/draft-lab.js`
- **Type:** source code / markup (.js); **size:** 1,758 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: reset
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/fast-voice.md`
- **Type:** documentation (.md); **size:** 11,104 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fonts/dm-sans-LICENSE.txt`
- **Type:** documentation (.txt); **size:** 4,502 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fonts/dm-sans.woff2`
- **Type:** binary / media / bundled asset (.woff2); **size:** 36,932 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fonts/instrument-serif-italic.woff2`
- **Type:** binary / media / bundled asset (.woff2); **size:** 22,128 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fonts/instrument-serif-LICENSE.txt`
- **Type:** documentation (.txt); **size:** 4,532 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/fr/index.html`
- **Type:** source code / markup (.html); **size:** 27,101 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/grain.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 288 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/guides.css`
- **Type:** source code / markup (.css); **size:** 4,704 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/commands/index.html`
- **Type:** source code / markup (.html); **size:** 9,772 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/desktop-control/index.html`
- **Type:** source code / markup (.html); **size:** 14,778 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/desktop-mcp/index.html`
- **Type:** source code / markup (.html); **size:** 12,232 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/feed.xml`
- **Type:** source code / markup (.xml); **size:** 3,395 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/index.html`
- **Type:** source code / markup (.html); **size:** 8,497 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/linux/index.html`
- **Type:** source code / markup (.html); **size:** 9,381 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/offline/index.html`
- **Type:** source code / markup (.html); **size:** 9,665 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/verify-ai-actions/index.html`
- **Type:** source code / markup (.html); **size:** 11,169 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/vibe-coding/index.html`
- **Type:** source code / markup (.html); **size:** 12,342 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/guides/voice/index.html`
- **Type:** source code / markup (.html); **size:** 17,402 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 558 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/index.html`
- **Type:** source code / markup (.html); **size:** 33,571 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/indexnow.txt`
- **Type:** documentation (.txt); **size:** 32 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/checkbox.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,707 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/cover.png`
- **Type:** binary / media / bundled asset (.png); **size:** 171,188 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/explorer.js`
- **Type:** source code / markup (.js); **size:** 1,865 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: byId, drawPoint, position
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opendive/index.html`
- **Type:** source code / markup (.html); **size:** 34,684 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opendive/live.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,262 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/pointing.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,685 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/post.css`
- **Type:** source code / markup (.css); **size:** 6,520 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/inside-opendive/README.md`
- **Type:** documentation (.md); **size:** 19,048 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/routes.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,379 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/command.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,471 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/connect.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,855 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/gemini.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,785 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/listening.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 1,983 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/openrouter.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,754 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/permissions.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,161 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/inside-opendive/samples/preferences.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,286 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/keyboard-check.md`
- **Type:** documentation (.md); **size:** 1,058 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/af.md`
- **Type:** documentation (.md); **size:** 16,802 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ak.md`
- **Type:** documentation (.md); **size:** 15,945 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/am.md`
- **Type:** documentation (.md); **size:** 19,297 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ar.md`
- **Type:** documentation (.md); **size:** 19,563 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/az.md`
- **Type:** documentation (.md); **size:** 16,942 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/bg.md`
- **Type:** documentation (.md); **size:** 32,609 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/bn.md`
- **Type:** documentation (.md); **size:** 25,958 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ca.md`
- **Type:** documentation (.md); **size:** 23,358 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/cs.md`
- **Type:** documentation (.md); **size:** 23,138 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/da.md`
- **Type:** documentation (.md); **size:** 22,187 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/de.md`
- **Type:** documentation (.md); **size:** 16,291 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/el.md`
- **Type:** documentation (.md); **size:** 35,097 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/es.md`
- **Type:** documentation (.md); **size:** 16,321 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/et.md`
- **Type:** documentation (.md); **size:** 15,808 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fa.md`
- **Type:** documentation (.md); **size:** 20,658 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fi.md`
- **Type:** documentation (.md); **size:** 23,000 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fil.md`
- **Type:** documentation (.md); **size:** 18,259 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/fr.md`
- **Type:** documentation (.md); **size:** 18,308 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/gu.md`
- **Type:** documentation (.md); **size:** 25,543 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ha.md`
- **Type:** documentation (.md); **size:** 15,751 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/he.md`
- **Type:** documentation (.md); **size:** 17,959 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hi.md`
- **Type:** documentation (.md); **size:** 27,407 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hr.md`
- **Type:** documentation (.md); **size:** 21,967 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/hu.md`
- **Type:** documentation (.md); **size:** 24,801 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/id.md`
- **Type:** documentation (.md); **size:** 17,207 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ig.md`
- **Type:** documentation (.md); **size:** 16,606 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/it.md`
- **Type:** documentation (.md); **size:** 23,406 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ja.md`
- **Type:** documentation (.md); **size:** 20,235 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/kk.md`
- **Type:** documentation (.md); **size:** 24,337 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/kn.md`
- **Type:** documentation (.md); **size:** 28,653 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ko.md`
- **Type:** documentation (.md); **size:** 19,974 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ln.md`
- **Type:** documentation (.md); **size:** 15,970 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/lt.md`
- **Type:** documentation (.md); **size:** 23,916 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/lv.md`
- **Type:** documentation (.md); **size:** 16,449 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/mg.md`
- **Type:** documentation (.md); **size:** 16,839 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ml.md`
- **Type:** documentation (.md); **size:** 31,646 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/mr.md`
- **Type:** documentation (.md); **size:** 26,286 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ms.md`
- **Type:** documentation (.md); **size:** 17,709 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/nb.md`
- **Type:** documentation (.md); **size:** 21,886 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ne.md`
- **Type:** documentation (.md); **size:** 27,403 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/nl.md`
- **Type:** documentation (.md); **size:** 22,841 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ny.md`
- **Type:** documentation (.md); **size:** 16,174 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/om.md`
- **Type:** documentation (.md); **size:** 16,213 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pa.md`
- **Type:** documentation (.md); **size:** 26,389 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pl.md`
- **Type:** documentation (.md); **size:** 23,234 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pt-BR.md`
- **Type:** documentation (.md); **size:** 23,217 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/pt.md`
- **Type:** documentation (.md); **size:** 23,286 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/README.md`
- **Type:** documentation (.md); **size:** 4,915 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ro.md`
- **Type:** documentation (.md); **size:** 23,579 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ru.md`
- **Type:** documentation (.md); **size:** 24,177 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/rw.md`
- **Type:** documentation (.md); **size:** 16,005 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sk.md`
- **Type:** documentation (.md); **size:** 22,999 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sl.md`
- **Type:** documentation (.md); **size:** 22,034 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sn.md`
- **Type:** documentation (.md); **size:** 15,539 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/so.md`
- **Type:** documentation (.md); **size:** 16,628 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sr-Latn.md`
- **Type:** documentation (.md); **size:** 22,077 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sr.md`
- **Type:** documentation (.md); **size:** 31,138 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/st.md`
- **Type:** documentation (.md); **size:** 16,120 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sv.md`
- **Type:** documentation (.md); **size:** 22,369 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/sw.md`
- **Type:** documentation (.md); **size:** 16,995 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ta.md`
- **Type:** documentation (.md); **size:** 31,873 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/te.md`
- **Type:** documentation (.md); **size:** 27,944 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/th.md`
- **Type:** documentation (.md); **size:** 27,005 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/tr.md`
- **Type:** documentation (.md); **size:** 18,215 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/uk.md`
- **Type:** documentation (.md); **size:** 33,071 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/ur.md`
- **Type:** documentation (.md); **size:** 19,956 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/uz.md`
- **Type:** documentation (.md); **size:** 17,852 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/vi.md`
- **Type:** documentation (.md); **size:** 19,056 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/wo.md`
- **Type:** documentation (.md); **size:** 15,762 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/xh.md`
- **Type:** documentation (.md); **size:** 16,208 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/yo.md`
- **Type:** documentation (.md); **size:** 17,718 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/yue.md`
- **Type:** documentation (.md); **size:** 16,701 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zh-Hant.md`
- **Type:** documentation (.md); **size:** 19,008 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zh.md`
- **Type:** documentation (.md); **size:** 18,952 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/languages/zu.md`
- **Type:** documentation (.md); **size:** 16,301 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/latency.md`
- **Type:** documentation (.md); **size:** 41,249 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/linux.md`
- **Type:** documentation (.md); **size:** 12,434 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/llms.txt`
- **Type:** documentation (.txt); **size:** 9,172 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/local.md`
- **Type:** documentation (.md); **size:** 17,774 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/mcp.md`
- **Type:** documentation (.md); **size:** 3,038 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/ms-store-fr.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 30,674 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/ms-store.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 26,424 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/navigation.css`
- **Type:** source code / markup (.css); **size:** 3,620 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/navigation.js`
- **Type:** source code / markup (.js); **size:** 2,180 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: updateLinks, currentSection, updateBar, schedule
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/openai-skydive-alternative/compare.css`
- **Type:** source code / markup (.css); **size:** 3,021 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/openai-skydive-alternative/index.html`
- **Type:** source code / markup (.html); **size:** 12,245 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/performance.css`
- **Type:** source code / markup (.css); **size:** 6,025 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/players.css`
- **Type:** source code / markup (.css); **size:** 5,174 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/players.js`
- **Type:** source code / markup (.js); **size:** 9,679 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: icon, time, install, find, button, reveal, playback, updateTime, updateVolume, toggleMute …
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/privacy/index.html`
- **Type:** source code / markup (.html); **size:** 11,186 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/screenshots/activity.png`
- **Type:** binary / media / bundled asset (.png); **size:** 65,299 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/choose.png`
- **Type:** binary / media / bundled asset (.png); **size:** 55,462 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/command.png`
- **Type:** binary / media / bundled asset (.png); **size:** 47,107 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/compact.png`
- **Type:** binary / media / bundled asset (.png); **size:** 12,171 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/companion.png`
- **Type:** binary / media / bundled asset (.png); **size:** 41,291 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/connect.png`
- **Type:** binary / media / bundled asset (.png); **size:** 67,730 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/custom.png`
- **Type:** binary / media / bundled asset (.png); **size:** 75,300 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/drive-live.png`
- **Type:** binary / media / bundled asset (.png); **size:** 65,763 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/gemini.png`
- **Type:** binary / media / bundled asset (.png); **size:** 108,100 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/guide-live.png`
- **Type:** binary / media / bundled asset (.png); **size:** 60,548 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/languages.png`
- **Type:** binary / media / bundled asset (.png); **size:** 103,899 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/listening.png`
- **Type:** binary / media / bundled asset (.png); **size:** 47,567 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/minicpm.png`
- **Type:** binary / media / bundled asset (.png); **size:** 109,795 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/openrouter-neon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 111,560 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/permissions.png`
- **Type:** binary / media / bundled asset (.png); **size:** 76,336 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/preferences.png`
- **Type:** binary / media / bundled asset (.png); **size:** 105,546 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-connection.png`
- **Type:** binary / media / bundled asset (.png); **size:** 86,131 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/settings-voice.png`
- **Type:** binary / media / bundled asset (.png); **size:** 147,602 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/simulation.png`
- **Type:** binary / media / bundled asset (.png); **size:** 54,374 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/steer.png`
- **Type:** binary / media / bundled asset (.png); **size:** 61,040 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/studio.png`
- **Type:** binary / media / bundled asset (.png); **size:** 110,119 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/suggestion.png`
- **Type:** binary / media / bundled asset (.png); **size:** 60,614 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/toolbar.png`
- **Type:** binary / media / bundled asset (.png); **size:** 19,428 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/screenshots/vercel.png`
- **Type:** binary / media / bundled asset (.png); **size:** 96,953 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/site.css`
- **Type:** source code / markup (.css); **size:** 12,604 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/site.js`
- **Type:** source code / markup (.js); **size:** 1,343 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/sitemap.xml`
- **Type:** source code / markup (.xml); **size:** 3,072 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/skyline.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 94,854 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/social.png`
- **Type:** binary / media / bundled asset (.png); **size:** 219,933 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/social.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 722 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/stage.css`
- **Type:** source code / markup (.css); **size:** 11,893 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/stage.js`
- **Type:** source code / markup (.js); **size:** 16,008 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: clamp, smooth, plane, project, face, point, draw, box, dot, event …
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/sun.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 500 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/voice-paths.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,980 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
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
- **Type:** JSON configuration / data / fixture (.json); **size:** 195,404 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 6,431 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/cua/LICENSE.md`
- **Type:** documentation (.md); **size:** 1,069 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/cua/sunset.cua-theme`
- **Type:** other project file (.cua-theme); **size:** 839 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/cua/sunset.lottie`
- **Type:** other project file (.lottie); **size:** 8,507 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/cua/THIRD_PARTY_NOTICES.md`
- **Type:** documentation (.md); **size:** 20,756 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/entitlements.mac.plist`
- **Type:** other project file (.plist); **size:** 454 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/macos/screen-capture.m`
- **Type:** other project file (.m); **size:** 5,163 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/omarchy/opendive.lua`
- **Type:** other project file (.lua); **size:** 644 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Assets/Small.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,339 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Assets/Splash.png`
- **Type:** binary / media / bundled asset (.png); **size:** 9,288 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Assets/Store.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,629 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Assets/Tile.png`
- **Type:** binary / media / bundled asset (.png); **size:** 6,668 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Build.ps1`
- **Type:** source code / markup (.ps1); **size:** 4,603 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `packaging/store/Manifest.xml`
- **Type:** source code / markup (.xml); **size:** 3,447 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `packaging/store/README.md`
- **Type:** documentation (.md); **size:** 3,102 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `packaging/store/Widget.cpp`
- **Type:** source code / markup (.cpp); **size:** 4,579 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: WidgetApp; callables: brush, request
- **Imports:** windows.h, winrt/Windows.ApplicationModel.h, winrt/Windows.ApplicationModel.Activation.h, winrt/Windows.Foundation.Collections.h, winrt/Windows.Globalization.h, winrt/Windows.UI.h, winrt/Windows.UI.Core.h, winrt/Windows.UI.Xaml.h, winrt/Windows.UI.Xaml.Controls.h, winrt/Windows.UI.Xaml.Controls.Primitives.h, winrt/Windows.UI.Xaml.Media.h, winrt/Windows.UI.Xaml.Media.Imaging.h
- **Inline audit comment:** added

### `README.md`
- **Type:** documentation (.md); **size:** 15,601 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/assets.js`
- **Type:** source code / markup (.js); **size:** 750 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/bench-native.js`
- **Type:** source code / markup (.js); **size:** 6,602 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: plan, run
- **Imports:** node:assert/strict, node:path, node:timers/promises, electron, ../app/cua, ../app/cua-actions, ../app/driver-tools, ../app/workspace, ./bench-results
- **Inline audit comment:** added

### `scripts/bench-results.js`
- **Type:** source code / markup (.js); **size:** 2,529 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: score, distribution, percentile, summarize, localEndpoint
- **Imports:** node:os, ../package.json, ./cua-runtime.json
- **Inline audit comment:** added

### `scripts/bench-tasks.js`
- **Type:** source code / markup (.js); **size:** 4,764 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: cases, challenges
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/bench.js`
- **Type:** source code / markup (.js); **size:** 14,621 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: install, advance, show, run, observe, elapsed, chosen, frame, act, click …
- **Imports:** electron, node:timers/promises, node:crypto, ../app/tasks, ../app/controls/map, ../app/workspace, ../app/turn-result, ./bench-results, ./bench-tasks, ../app/agent, ../app/providers, ../app/commands
- **Inline audit comment:** added

### `scripts/check-agent.js`
- **Type:** source code / markup (.js); **size:** 4,578 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: scenario, fixture
- **Imports:** node:fs, node:path, ../app/agent, ../app/cua, ../app/cua-actions, ../app/providers
- **Inline audit comment:** added

### `scripts/check-browser.js`
- **Type:** source code / markup (.js); **size:** 7,575 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: scenario
- **Imports:** node:assert/strict, node:crypto, node:http, node:path, node:fs, ../app/agent, ../app/cua, ../app/browser, ../app/workspace, ../app/cua-actions, ../app/providers, ../app/controls/guard
- **Inline audit comment:** added

### `scripts/check-chatgpt.js`
- **Type:** source code / markup (.js); **size:** 3,843 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: run
- **Imports:** electron, node:fs, node:path, node:timers/promises, node:assert/strict, node:os, ../app/main, ../app/native
- **Inline audit comment:** added

### `scripts/check-cua-x11.js`
- **Type:** source code / markup (.js); **size:** 7,044 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: exercise, capture, check
- **Imports:** node:assert/strict, node:path, node:events, node:timers/promises, electron, ../app/controls/guard, ../app/controls/review, ../app/cua, ../app/cua-actions, ../app/driver-tools
- **Inline audit comment:** added

### `scripts/check-cua.js`
- **Type:** source code / markup (.js); **size:** 6,046 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: test, state
- **Imports:** node:path, node:assert/strict, node:child_process, node:timers/promises, ./cua-runtime.json, ./cua-browser-runtime.json, ../app/browser
- **Inline audit comment:** added

### `scripts/check-dependencies.js`
- **Type:** source code / markup (.js); **size:** 1,239 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ../package-lock.json
- **Inline audit comment:** added

### `scripts/check-gemini.js`
- **Type:** source code / markup (.js); **size:** 3,587 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: check, frame
- **Imports:** ../app/gemini, ../app/providers, ./synthetic-speech, node:fs, node:path
- **Inline audit comment:** added

### `scripts/check-gnome.js`
- **Type:** source code / markup (.js); **size:** 5,205 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: fail, sessions, sharing, until, run, answer, label, stop
- **Imports:** electron, node:child_process, node:timers/promises, node:assert/strict, node:fs, node:os, node:path, ../app/gnome, ../app/i18n, ../app/codex, ../app/main
- **Inline audit comment:** added

### `scripts/check-languages.js`
- **Type:** source code / markup (.js); **size:** 3,335 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: clip, measure, main
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../app/local-services, ../app/commands
- **Inline audit comment:** added

### `scripts/check-local.js`
- **Type:** source code / markup (.js); **size:** 7,245 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: now, elapsed, picture, log, sample, point, phrase, play, memory, read …
- **Imports:** node:fs, node:path, node:timers/promises, ../app/local-vision, ../app/minicpm, ../app/providers, ../app/local-services, ../app/speech, ./synthetic-speech, ./pointing, electron, node:child_process
- **Inline audit comment:** added

### `scripts/check-macos-focus.js`
- **Type:** source code / markup (.js); **size:** 3,846 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: until, run
- **Imports:** node:assert/strict, node:fs, node:path, node:os, node:child_process, node:events, node:timers/promises, electron, ../app/native, ../app/main
- **Inline audit comment:** added

### `scripts/check-mcp.js`
- **Type:** source code / markup (.js); **size:** 1,844 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: run, call, get
- **Imports:** node:assert/strict, node:path, node:fs, @modelcontextprotocol/sdk/client/index.js, @modelcontextprotocol/sdk/client/stdio.js, node:os
- **Inline audit comment:** added

### `scripts/check-native-batch.js`
- **Type:** source code / markup (.js); **size:** 16,744 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: checkDraft, state, review, dispatch, verify, compare, checkStop, events, run
- **Imports:** node:assert/strict, node:path, node:timers/promises, electron, ../app/cua, ../app/workspace, ../app/tasks, ../app/driver-tools, ../app/cua-actions, ../app/native
- **Inline audit comment:** added

### `scripts/check-scroll.js`
- **Type:** source code / markup (.js); **size:** 7,006 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: NoTurns; callables: now, report, clip, run, request, ms, main
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../app/codex, ../app/local-vision, ../app/local-services, ../app/speech, ./synthetic-speech
- **Inline audit comment:** added

### `scripts/check-site.js`
- **Type:** source code / markup (.js); **size:** 9,489 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: pageText, findAll, read, one, visit, attr, hasClass
- **Imports:** node:fs, node:path, node:assert/strict, parse5
- **Inline audit comment:** added

### `scripts/check-studio.js`
- **Type:** source code / markup (.js); **size:** 2,647 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: run, ready
- **Imports:** electron, node:assert/strict, node:fs, node:os, node:path, node:timers/promises
- **Inline audit comment:** added

### `scripts/check-window-task.js`
- **Type:** source code / markup (.js); **size:** 8,840 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: getScenario, install, buttons, confirm, fixture, run, exercise, run, inspect, finish …
- **Imports:** node:assert/strict, node:crypto, node:child_process, node:events, node:fs, node:os, node:path, node:timers/promises, electron, ./window-scenarios, ../app/main
- **Inline audit comment:** added

### `scripts/check-windows-focus.js`
- **Type:** source code / markup (.js); **size:** 16,103 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: checkBackground, test, check
- **Imports:** electron, node:fs, node:path, node:assert/strict, node:child_process, node:events, node:timers/promises, ../app/cua, ../app/cua-actions, ../app/controls/guard, ../app/controls/platform, ../app/native
- **Inline audit comment:** added

### `scripts/check-xwayland.sh`
- **Type:** source code / markup (.sh); **size:** 1,553 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: launch, expect_bar
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/costs.js`
- **Type:** source code / markup (.js); **size:** 4,646 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: geminiHourly, hourly, table
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/cua-browser-runtime.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 575 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/cua-package.js`
- **Type:** source code / markup (.js); **size:** 3,934 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: stage, unpack, verified
- **Imports:** node:fs, node:path, node:crypto, node:child_process, ./cua-updates, ./cua-runtime.json, ./cua-browser-runtime.json, ../package.json, builder-util
- **Inline audit comment:** added

### `scripts/cua-runtime.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 575 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/cua-updates.js`
- **Type:** source code / markup (.js); **size:** 2,976 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: newer, parts, archiveName, manifest, json, run
- **Imports:** node:fs, ./cua-runtime.json, ../package.json, node:assert/strict
- **Inline audit comment:** added

### `scripts/demo-previews.js`
- **Type:** source code / markup (.js); **size:** 1,833 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron, node:fs, node:os, node:path, @resvg/resvg-js
- **Inline audit comment:** added

### `scripts/figures.js`
- **Type:** source code / markup (.js); **size:** 7,078 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rect, line, dot, figure, routes, box, path, live, x, chart …
- **Imports:** ./results, ./pointing
- **Inline audit comment:** added

### `scripts/performance.js`
- **Type:** source code / markup (.js); **size:** 11,058 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: compare, count, seconds, width, graphic, time, section, t, time
- **Imports:** node:assert/strict, ./results
- **Inline audit comment:** added

### `scripts/pointing-preview.js`
- **Type:** source code / markup (.js); **size:** 8,347 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: preview, rect, text, logo, field, bar, settings
- **Imports:** node:fs, node:path
- **Inline audit comment:** added

### `scripts/pointing.js`
- **Type:** source code / markup (.js); **size:** 1,066 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: fixture, score
- **Imports:** node:path
- **Inline audit comment:** added

### `scripts/post.js`
- **Type:** source code / markup (.js); **size:** 7,997 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: save
- **Imports:** node:fs, node:path, marked, ./results, ./pointing, ./figures, @resvg/resvg-js, ./pointing-preview
- **Inline audit comment:** added

### `scripts/prepare-downloads.js`
- **Type:** source code / markup (.js); **size:** 3,901 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: prepare
- **Imports:** node:fs, node:crypto, node:path, ../package.json, node:assert/strict
- **Inline audit comment:** added

### `scripts/release.js`
- **Type:** source code / markup (.js); **size:** 5,940 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: exec, api, stable, nextVersion, plan, verifyAssets, publish, check
- **Imports:** node:assert/strict, node:child_process, node:fs, ./prepare-downloads, ../package.json
- **Inline audit comment:** added

### `scripts/results.js`
- **Type:** source code / markup (.js); **size:** 4,192 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: rows, median, scroll, pointing
- **Imports:** node:fs, node:path, ./pointing
- **Inline audit comment:** added

### `scripts/screenshots.js`
- **Type:** source code / markup (.js); **size:** 6,695 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: run, shot
- **Imports:** electron, node:fs, node:os, node:path, node:timers/promises, ../package.json, ../app/codex, ../app/openrouter, ../app/vercel, ../app/local-services, ../app/local-services, ../app/main
- **Inline audit comment:** added

### `scripts/site.js`
- **Type:** source code / markup (.js); **size:** 20,983 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: read, esc, json, save, clean, original, videoHTML, cues, links, publish …
- **Imports:** node:fs, node:path, marked, ./performance
- **Inline audit comment:** added

### `scripts/smoke-capture.js`
- **Type:** source code / markup (.js); **size:** 2,920 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: Socket, extends; callables: checkCapture, count
- **Imports:** node:assert/strict, node:events, electron, ../app/gemini, ../app/providers, ../app/vercel, ../app/main
- **Inline audit comment:** added

### `scripts/smoke-controls.js`
- **Type:** source code / markup (.js); **size:** 10,960 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: checkClick, jpeg, check, run, checkTheme, surface, checkControls, image, accept
- **Imports:** electron, node:assert/strict, node:events, node:timers/promises, ../app/controls/review, ../app/i18n, ../app/gnome, ../app/controls/guard, ../app/cua-actions, ../app/native, koffi
- **Inline audit comment:** added

### `scripts/smoke-wayland.js`
- **Type:** source code / markup (.js); **size:** 4,246 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: forbidden, run
- **Imports:** electron, node:assert/strict, node:fs, node:path, node:timers/promises, ../app/codex, ../app/workflows, ../app/linux, ../app/main
- **Inline audit comment:** added

### `scripts/smoke-workflows.js`
- **Type:** source code / markup (.js); **size:** 8,945 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: testReplay, checkContinuation, run, call, checkRevision, run
- **Imports:** node:assert/strict, electron, ../app/controls/guard
- **Inline audit comment:** added

### `scripts/smoke.js`
- **Type:** source code / markup (.js); **size:** 86,065 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: nextPhase, logTiming, secondLaunch, run, check, send, waitForLabel, check, check, check …
- **Imports:** electron, node:timers/promises, node:assert/strict, node:fs, node:path, node:os, node:path, node:path, node:child_process, ../app/linux, ../app/native, ../app/linux
- **Inline audit comment:** added

### `scripts/start.js`
- **Type:** source code / markup (.js); **size:** 578 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:child_process, ../app/linux-startup, electron
- **Inline audit comment:** added

### `scripts/synthetic-speech.js`
- **Type:** source code / markup (.js); **size:** 834 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: speech
- **Imports:** node:child_process, node:fs, node:path, node:os
- **Inline audit comment:** added

### `scripts/verify-mac.sh`
- **Type:** source code / markup (.sh); **size:** 1,195 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/verify-package.js`
- **Type:** source code / markup (.js); **size:** 4,649 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:path, ./verify-sources, builder-util
- **Inline audit comment:** added

### `scripts/verify-sources.js`
- **Type:** source code / markup (.js); **size:** 2,343 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: verifySources
- **Imports:** node:fs, node:path, @electron/asar
- **Inline audit comment:** added

### `scripts/window-scenarios.js`
- **Type:** source code / markup (.js); **size:** 2,888 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: scenario, matches
- **Imports:** ./bench-tasks
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 24,896 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/fr.html`
- **Type:** source code / markup (.html); **size:** 12,608 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/guides/commands.md`
- **Type:** documentation (.md); **size:** 2,392 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/desktop-control.md`
- **Type:** documentation (.md); **size:** 6,327 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/desktop-mcp.md`
- **Type:** documentation (.md); **size:** 4,225 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/linux.md`
- **Type:** documentation (.md); **size:** 2,273 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/offline.md`
- **Type:** documentation (.md); **size:** 2,444 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/verify-ai-actions.md`
- **Type:** documentation (.md); **size:** 3,435 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/vibe-coding.md`
- **Type:** documentation (.md); **size:** 4,555 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/guides/voice.md`
- **Type:** documentation (.md); **size:** 8,618 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/app-notes.test.js`
- **Type:** test / benchmark (.js); **size:** 3,444 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/app-notes
- **Inline audit comment:** added

### `test/approval.test.js`
- **Type:** test / benchmark (.js); **size:** 6,180 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: click, press, item, block, say
- **Imports:** node:test, node:assert/strict, ../app/controls/cost, ../app/controls/answer
- **Inline audit comment:** added

### `test/bar-bounds.test.js`
- **Type:** test / benchmark (.js); **size:** 4,713 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/bar-bounds, ../app/bar-bounds
- **Inline audit comment:** added

### `test/bar-preview.test.js`
- **Type:** test / benchmark (.js); **size:** 17,816 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: AudioContext, AudioWorkletNode; callables: loadBar, element
- **Imports:** node:fs, node:path, node:vm, node:test, node:assert/strict, ../app/model-mode, ../app/speaker
- **Inline audit comment:** added

### `test/benchmarks.test.js`
- **Type:** test / benchmark (.js); **size:** 6,667 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: article
- **Imports:** node:test, node:assert/strict, ../scripts/results, ../scripts/pointing, node:fs, node:path, ../scripts/pointing-preview, ../scripts/performance, ../docs/benchmarks/desktop-1.6.0-win-x64.json, ../scripts/bench-results, ../scripts/bench-results
- **Inline audit comment:** added

### `test/browser.test.js`
- **Type:** test / benchmark (.js); **size:** 13,335 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: step, fixture, save, call, tools
- **Imports:** node:assert/strict, node:test, ../app/browser, ../app/i18n, ../app/providers, ../app/driver-tools, ../app/cua-actions, ../app/workspace, ../app/cua, ../app/driver-tools
- **Inline audit comment:** added

### `test/chat-completions.test.js`
- **Type:** test / benchmark (.js); **size:** 16,457 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeClient, toolResponse, options, failed, tr, call, reply
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/i18n, ../app/openrouter, ../app/vercel, ../app/deepseek, ../app/input-guard, ../app/driver-tools, ../app/agent
- **Inline audit comment:** added

### `test/chat-stream.test.js`
- **Type:** test / benchmark (.js); **size:** 11,702 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: response, event, delta, tool, calls, streaming
- **Imports:** node:test, node:assert/strict, ../app/chat-stream, ../app/openrouter, ../app/vercel
- **Inline audit comment:** added

### `test/codex-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 1,758 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:fs, node:os, node:path, ../app/codex
- **Inline audit comment:** added

### `test/codex-protocol.test.js`
- **Type:** test / benchmark (.js); **size:** 10,977 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, Mock, Mock, Mock, Mock, Mock; callables: withFakeCodex, call
- **Imports:** node:test, node:assert/strict, node:child_process, node:events, node:stream, node:timers/promises, node:fs, node:os, node:path, ../app/codex, ../app/codex, ../app/codex
- **Inline audit comment:** added

### `test/continuation.test.js`
- **Type:** test / benchmark (.js); **size:** 4,082 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: batch
- **Imports:** node:test, node:assert/strict, ../app/continuation, ../app/tasks
- **Inline audit comment:** added

### `test/control-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 44,722 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: view, noop, setup, run, send, send, check
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/controls/guard, ../app/cua-actions, ../app/controls/map, ../app/controls/platform, ../app/providers, node:child_process, node:fs, node:path, node:os
- **Inline audit comment:** added

### `test/conversation.test.js`
- **Type:** test / benchmark (.js); **size:** 10,405 bytes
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
- **Type:** test / benchmark (.js); **size:** 819 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, ../scripts/costs
- **Inline audit comment:** added

### `test/cua-updates.test.js`
- **Type:** test / benchmark (.js); **size:** 3,720 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/cua-updates, ../scripts/cua-runtime.json, ../package.json, ../package-lock.json, node:fs, node:path, ../scripts/cua-browser-runtime.json
- **Inline audit comment:** added

### `test/cua.test.js`
- **Type:** test / benchmark (.js); **size:** 21,621 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: run, run, run, run, send, safe, run
- **Imports:** node:test, node:assert/strict, ../app/cua-actions, ../app/commands, ../app/cua, node:path, node:url, ../app/speaker, ../app/gemini-wire, ../app/realtime, node:events, ../package.json
- **Inline audit comment:** added

### `test/custom-gateway.test.js`
- **Type:** test / benchmark (.js); **size:** 7,499 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: save, key, client
- **Imports:** node:test, node:assert/strict, node:http, node:events, ../app/gateway-url, ../app/providers, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/deepseek.test.js`
- **Type:** test / benchmark (.js); **size:** 6,588 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, client
- **Imports:** node:test, node:assert/strict, ../app/deepseek, ../app/providers
- **Inline audit comment:** added

### `test/demo.test.js`
- **Type:** test / benchmark (.js); **size:** 1,924 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../demo/report.cjs, ../demo/results/cues.json, ../demo/results/gemini-4-live.json
- **Inline audit comment:** added

### `test/desktop-demo.test.js`
- **Type:** test / benchmark (.js); **size:** 1,870 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:path, ../app/commands, ../demo/desktop/run.json, ../demo/desktop/cut.json
- **Inline audit comment:** added

### `test/downloads.test.js`
- **Type:** test / benchmark (.js); **size:** 4,352 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: check
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../docs/download/download.js
- **Inline audit comment:** added

### `test/draft-lab.test.js`
- **Type:** test / benchmark (.js); **size:** 1,855 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: read, collect, get
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:vm, parse5
- **Inline audit comment:** added

### `test/driver-tools.test.js`
- **Type:** test / benchmark (.js); **size:** 23,968 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: entry, request, tool, description, run, control, retry, props
- **Imports:** node:test, node:assert/strict, ../app/driver-tools, ../app/cua-actions, ../app/cua, ../app/commands, ../app/turn-result, ../app/tasks, ../app/turn-result
- **Inline audit comment:** added

### `test/early-transcription.test.js`
- **Type:** test / benchmark (.js); **size:** 11,011 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, input
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../app/local-services, ../app/local-vision, ../app/vercel, ../app/openrouter, ../app/i18n, ../app/speech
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

### `test/fixtures/desktop/Daybreak.jpg`
- **Type:** test / benchmark (.jpg); **size:** 259,025 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/desktop/Eclipse.jpg`
- **Type:** test / benchmark (.jpg); **size:** 499,727 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/desktop/icon.svg`
- **Type:** test / benchmark (.svg); **size:** 558 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/desktop/index.html`
- **Type:** test / benchmark (.html); **size:** 8,901 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `test/fixtures/desktop/Orbit.jpg`
- **Type:** test / benchmark (.jpg); **size:** 846,147 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/desktop/Tidal.jpg`
- **Type:** test / benchmark (.jpg); **size:** 507,073 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/command.png`
- **Type:** test / benchmark (.png); **size:** 43,385 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/connect.png`
- **Type:** test / benchmark (.png); **size:** 154,476 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/gemini.png`
- **Type:** test / benchmark (.png); **size:** 145,543 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/listening.png`
- **Type:** test / benchmark (.png); **size:** 58,244 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/openrouter.png`
- **Type:** test / benchmark (.png); **size:** 129,063 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/permissions.png`
- **Type:** test / benchmark (.png); **size:** 168,394 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/fixtures/pointing/preferences.png`
- **Type:** test / benchmark (.png); **size:** 127,527 bytes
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

### `test/gemini.test.js`
- **Type:** test / benchmark (.js); **size:** 60,563 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket, extends, extends, extends; callables: setup, start, videos, tr, tr, word, read, find, line, link …
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/gemini, ../app/i18n, ../app/input-guard, ../app/providers, ../app/pointing, ../app/pointing, ../app/driver-tools, ../app/input-guard
- **Inline audit comment:** added

### `test/gnome-pointer.py`
- **Type:** test / benchmark (.py); **size:** 2,783 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: PointerTest; callables: setUp, sample, test_delayed, test_no_metadata, test_moved_after_confirmation, test_stopped
- **Imports:** runpy, unittest, pathlib, unittest.mock
- **Inline audit comment:** added

### `test/gnome.test.js`
- **Type:** test / benchmark (.js); **size:** 17,257 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: helper, spawn, quiet, state
- **Imports:** node:test, node:assert/strict, node:events, node:child_process, node:path, ../app/gnome, ../app/linux, ../app/permissions
- **Inline audit comment:** added

### `test/guide.test.js`
- **Type:** test / benchmark (.js); **size:** 5,644 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fail, teacher
- **Imports:** node:test, node:assert/strict, ../app/agent, ../app/guide, ../app/providers, ../app/commands, ../app/driver-tools
- **Inline audit comment:** added

### `test/i18n.test.js`
- **Type:** test / benchmark (.js); **size:** 15,071 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: walk, walkJs
- **Imports:** node:test, node:assert/strict, node:fs, node:path, parse5, ../app/i18n, ../app/model-mode, node:fs
- **Inline audit comment:** added

### `test/input-guard.test.js`
- **Type:** test / benchmark (.js); **size:** 21,504 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: point, state, check, keySamples, held, approvalKeys, enterKeys, move, click, reason …
- **Imports:** node:test, node:assert/strict, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard, ../app/input-guard
- **Inline audit comment:** added

### `test/insert.test.js`
- **Type:** test / benchmark (.js); **size:** 1,177 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../app/controls/guard
- **Inline audit comment:** added

### `test/languages.test.js`
- **Type:** test / benchmark (.js); **size:** 10,712 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: examples, request, downloads
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/commands, ../app/languages, ../app/phrases.json, ../app/providers, ../app/local-services
- **Inline audit comment:** added

### `test/linux-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 9,428 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec, exec
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/controls/linux
- **Inline audit comment:** added

### `test/linux-startup.test.js`
- **Type:** test / benchmark (.js); **size:** 1,249 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/linux-startup
- **Inline audit comment:** added

### `test/linux.test.js`
- **Type:** test / benchmark (.js); **size:** 1,055 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/linux
- **Inline audit comment:** added

### `test/live-video.test.js`
- **Type:** test / benchmark (.js); **size:** 11,038 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SDK, Bad; callables: input, delegate, duplex, speech, speak, delegate
- **Imports:** node:test, node:assert/strict, ../app/live-video, ../app/live-offer, ../app/providers
- **Inline audit comment:** added

### `test/local-services.test.js`
- **Type:** test / benchmark (.js); **size:** 4,242 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, timedOut, request
- **Imports:** node:test, node:assert/strict, ../app/local-services, ../app/local-services
- **Inline audit comment:** added

### `test/local-vision.test.js`
- **Type:** test / benchmark (.js); **size:** 9,104 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: ok, studioInfo, setup, timedOut
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/i18n, ../app/input-guard
- **Inline audit comment:** added

### `test/local.test.js`
- **Type:** test / benchmark (.js); **size:** 10,320 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: ok, studio, liveHealth, callbacks, connected
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/local-services, ../app/local-vision, ../app/minicpm
- **Inline audit comment:** added

### `test/login.test.js`
- **Type:** test / benchmark (.js); **size:** 11,867 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: temp, desktop, execValue, execArgs, fakeApp
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../app/login
- **Inline audit comment:** added

### `test/mac-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 9,910 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, point, size, add, retain, put, target
- **Imports:** node:test, node:assert/strict, ../app/controls/mac
- **Inline audit comment:** added

### `test/mcp-server.test.js`
- **Type:** test / benchmark (.js); **size:** 4,277 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, call, observe
- **Imports:** node:test, node:assert/strict, @modelcontextprotocol/sdk/client/index.js, @modelcontextprotocol/sdk/inMemory.js, ../app/mcp-server
- **Inline audit comment:** added

### `test/minicpm.test.js`
- **Type:** test / benchmark (.js); **size:** 3,879 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: ok, liveHealth, connected
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/minicpm
- **Inline audit comment:** added

### `test/model-mode.test.js`
- **Type:** test / benchmark (.js); **size:** 1,399 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: mode
- **Imports:** node:test, node:assert/strict, ../app/model-mode
- **Inline audit comment:** added

### `test/numbers.test.js`
- **Type:** test / benchmark (.js); **size:** 11,215 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, parse
- **Imports:** node:test, node:assert/strict, ../app/controls/guard, ../app/commands, ../app/controls/numbers, ../app/vercel, ../app/local-vision
- **Inline audit comment:** added

### `test/ollama.test.js`
- **Type:** test / benchmark (.js); **size:** 7,300 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../app/local-vision, ../app/local-services
- **Inline audit comment:** added

### `test/onboarding.test.js`
- **Type:** test / benchmark (.js); **size:** 11,262 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: router, mock, push, open, run
- **Imports:** node:test, node:assert/strict, ../app/providers, ../app/permissions, ../app/visibility, ../app/openrouter, ../app/speech, node:fs, node:path, ../package.json
- **Inline audit comment:** added

### `test/overlay-caption.test.js`
- **Type:** test / benchmark (.js); **size:** 3,550 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: loadOverlay, makeNode
- **Imports:** node:test, node:assert/strict, node:fs, node:vm
- **Inline audit comment:** added

### `test/overlay-display.test.js`
- **Type:** test / benchmark (.js); **size:** 4,017 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, node:events, ../app/overlay-display
- **Inline audit comment:** added

### `test/paste.test.js`
- **Type:** test / benchmark (.js); **size:** 7,780 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ClipboardItem; callables: raw, place, run
- **Imports:** node:test, node:assert/strict, ../app/paste
- **Inline audit comment:** added

### `test/pending-plan.test.js`
- **Type:** test / benchmark (.js); **size:** 12,306 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: native, batch, record, outcome
- **Imports:** node:test, node:assert/strict, ../app/tasks, ../app/turn-result, ../app/controls/guard, ../app/workspace, ../app/continuation, ../app/driver-tools
- **Inline audit comment:** added

### `test/pointing-pool.test.js`
- **Type:** test / benchmark (.js); **size:** 10,815 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWorker; callables: wait, decode, poolWith, job, engineFor, create, shared
- **Imports:** node:test, node:assert/strict, node:events, ../app/pointing, ../app/label-worker
- **Inline audit comment:** added

### `test/practice.test.js`
- **Type:** test / benchmark (.js); **size:** 3,987 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, node, get
- **Imports:** node:test, node:assert/strict, node:fs, node:vm, ../app/practice
- **Inline audit comment:** added

### `test/provider-environment.test.js`
- **Type:** test / benchmark (.js); **size:** 3,134 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, ../app/providers, node:child_process
- **Inline audit comment:** added

### `test/reader.test.js`
- **Type:** test / benchmark (.js); **size:** 3,346 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client, Client
- **Imports:** node:test, node:assert/strict, node:events, ../app/reader, ../app/speaker
- **Inline audit comment:** added

### `test/realtime.test.js`
- **Type:** test / benchmark (.js); **size:** 24,246 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: setup, speech, tr, finish, ready, propose, views
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/realtime, ../app/i18n, ../app/input-guard, ../app/driver-tools, ../app/driver-tools, ../app/cua-actions, ../app/controls/guard, ../app/tasks
- **Inline audit comment:** added

### `test/release.test.js`
- **Type:** test / benchmark (.js); **size:** 4,251 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: choose, digest
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:crypto, ../package.json, ../scripts/release, ../scripts/prepare-downloads
- **Inline audit comment:** added

### `test/reply-stream.test.js`
- **Type:** test / benchmark (.js); **size:** 928 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/reply-stream
- **Inline audit comment:** added

### `test/share.test.js`
- **Type:** test / benchmark (.js); **size:** 1,398 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/share
- **Inline audit comment:** added

### `test/shortcuts.test.js`
- **Type:** test / benchmark (.js); **size:** 17,593 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/linux, ../app/local-vision, ../app/vercel, ../app/local-services
- **Inline audit comment:** added

### `test/subscription.test.js`
- **Type:** test / benchmark (.js); **size:** 25,042 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Mock, extends, VisionOnly, Fast; callables: client, screenshot, desktopCall, withWhisper, push
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../app/codex, ../app/speech, ../app/local-services, node:timers/promises, ../app/i18n, ../app/tasks, ../app/input-guard, ../app/driver-tools
- **Inline audit comment:** added

### `test/talk-shortcut.test.js`
- **Type:** test / benchmark (.js); **size:** 1,671 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/talk-shortcut
- **Inline audit comment:** added

### `test/tasks.test.js`
- **Type:** test / benchmark (.js); **size:** 21,816 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sleep, check, send, run, cb, make, read, batch, next, push …
- **Imports:** node:test, node:assert/strict, ../app/tasks, ../app/controls/guard, ../app/cua-actions, ../app/chat-stream, ../app/tasks, ../app/cua-actions, ../app/cua, ../app/providers, ../app/tasks, ../app/workspace
- **Inline audit comment:** added

### `test/trustedrouter.test.js`
- **Type:** test / benchmark (.js); **size:** 4,531 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/trustedrouter, ../app/providers
- **Inline audit comment:** added

### `test/turn-outcome.test.js`
- **Type:** test / benchmark (.js); **size:** 7,673 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: record
- **Imports:** node:test, node:assert/strict, ../app/cua-actions, ../app/realtime, ../app/workspace, ../app/turn-result, ../app/tasks, ../app/turn-result, ../app/commands, ../app/driver-tools, ../app/tasks, ../app/turn-result
- **Inline audit comment:** added

### `test/typed-command.test.js`
- **Type:** test / benchmark (.js); **size:** 22,970 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Client, Client, Client, extends, Client, extends, Client, extends …; callables: loadCommand, stub, action
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../app/providers, ../app/providers, ../app/main, ../app/main, ../app/controls/guard, ../app/websites, ../app/input-guard, ../app/controls/guard
- **Inline audit comment:** added

### `test/updates.test.js`
- **Type:** test / benchmark (.js); **size:** 8,698 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Notification; callables: release, latest, fixture
- **Imports:** node:test, node:assert/strict, ../app/updates, ../app/i18n
- **Inline audit comment:** added

### `test/vercel.test.js`
- **Type:** test / benchmark (.js); **size:** 17,311 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, reply, tool, client, click
- **Imports:** node:test, node:assert/strict, ../app/vercel, ../app/providers, ../app/local-services, ../app/agent, ../app/tasks, ../app/turn-result, ../app/workspace, ../app/tasks, ../app/turn-result, ../app/workspace
- **Inline audit comment:** added

### `test/verify-sources.test.js`
- **Type:** test / benchmark (.js); **size:** 2,891 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, check
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, @electron/asar, ../scripts/verify-sources
- **Inline audit comment:** added

### `test/voice-queue.test.js`
- **Type:** test / benchmark (.js); **size:** 7,168 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: TestProvider; callables: deferred, makeClient, responseOf
- **Imports:** node:test, node:assert/strict, ../app/chat-completions, ../app/voice-queue
- **Inline audit comment:** added

### `test/wayland.test.js`
- **Type:** test / benchmark (.js); **size:** 6,254 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: session, reply
- **Imports:** node:test, node:assert/strict, ../app/linux, ../app/commands
- **Inline audit comment:** added

### `test/websites.test.js`
- **Type:** test / benchmark (.js); **size:** 4,662 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: send
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/websites, ../app/tasks
- **Inline audit comment:** added

### `test/window-lifecycle.test.js`
- **Type:** test / benchmark (.js); **size:** 4,450 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fakeWindow, assertAlive
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../app/visibility
- **Inline audit comment:** added

### `test/window-scenarios.test.js`
- **Type:** test / benchmark (.js); **size:** 1,927 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../scripts/window-scenarios
- **Inline audit comment:** added

### `test/windows-apps.test.js`
- **Type:** test / benchmark (.js); **size:** 4,213 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/commands, ../app/cua-actions
- **Inline audit comment:** added

### `test/windows-controls.test.js`
- **Type:** test / benchmark (.js); **size:** 8,179 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: bridge
- **Imports:** node:test, node:assert/strict, node:events, node:stream, node:child_process, ../app/controls/windows
- **Inline audit comment:** added

### `test/windows-extended-keys.test.js`
- **Type:** test / benchmark (.js); **size:** 1,771 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../app/native
- **Inline audit comment:** added

### `test/windows-scaled-click.test.js`
- **Type:** test / benchmark (.js); **size:** 2,341 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: scaledScreen, move
- **Imports:** node:test, node:assert/strict, ../app/input-guard
- **Inline audit comment:** added

### `test/windows-store.test.js`
- **Type:** test / benchmark (.js); **size:** 1,281 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, node:test, ../app/login, ../app/updates
- **Inline audit comment:** added

### `test/workflows.test.js`
- **Type:** test / benchmark (.js); **size:** 10,856 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, button
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:os, ../app/workflows, ../app/commands, ../app/chat-completions, ../app/local-vision, ../app/commands
- **Inline audit comment:** added

### `test/workspace.test.js`
- **Type:** test / benchmark (.js); **size:** 6,242 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: step, check, call, save
- **Imports:** node:test, node:assert/strict, ../app/workspace, ../app/cua-actions, ../app/driver-tools, ../app/providers, ../scripts/bench-tasks
- **Inline audit comment:** added
