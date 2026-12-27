# File-by-file audit — Open Skydive (Valen Team)

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **461**
- Source/config files annotated: **338**
- Source snapshot bytes before comments: **101,851,179**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.env.example`
- **Type:** build / runtime configuration (.example); **size:** 7,360 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,039 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/installers.yml`
- **Type:** CI / repository automation (.yml); **size:** 23,283 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 104 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/chromium-search-zh.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 623,076 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/chromium-search.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 677,111 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.icns`
- **Type:** binary / media / bundled asset (.icns); **size:** 965,920 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 50,159 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 95,483 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/icon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 929 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `assets/Open-Skydive.pdf`
- **Type:** other project file (.pdf); **size:** 1,544,728 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `Casks/open-skydive.rb`
- **Type:** other project file (.rb); **size:** 630 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `desktop/action-stream.mjs`
- **Type:** source code / markup (.mjs); **size:** 21,808 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: StreamError; callables: invalid, candidates, singleTag, responses, anthropic, geminiUsage, gemini, completion, consume, readCompletion …
- **Imports:** ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/anthropic.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,785 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: splitImage, planAnthropic, request
- **Imports:** ../src/actions.mjs, ./vision.mjs, ./action-stream.mjs
- **Inline audit comment:** added

### `desktop/app-preferences.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,205 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: validate, appPreferences, load, list, edit, recover, bindPreferences
- **Imports:** node:fs, node:path, node:crypto, ../src/workflows.mjs
- **Inline audit comment:** added

### `desktop/ax-linux.mjs`
- **Type:** source code / markup (.mjs); **size:** 55,432 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: sanitizeText, normKey, isSensitiveRole, mapRole, validRect, rectsIntersect, rectContained, rectNear, pointInRect, intersectRects …
- **Imports:** node:crypto, node:module, ../src/viewport.mjs, ./wayland.mjs, ./x11.mjs
- **Inline audit comment:** added

### `desktop/ax-macos.mjs`
- **Type:** source code / markup (.mjs); **size:** 52,626 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: sanitizeText, normKey, isSensitiveRole, mapRole, validRect, rectsIntersect, rectContained, rectNear, pointInRect, clamp …
- **Imports:** node:crypto, node:module, ./window-policy.mjs, ./window-policy.mjs
- **Inline audit comment:** added

### `desktop/ax-windows.mjs`
- **Type:** source code / markup (.mjs); **size:** 74,205 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: sanitizeText, normKey, isSensitiveControl, mapRole, validRect, rectsIntersect, rectContained, rectNear, pointInRect, clamp …
- **Imports:** node:crypto, node:module, ../src/viewport.mjs
- **Inline audit comment:** added

### `desktop/ax-worker.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,539 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: loadDefaultBackend, runAxWorker, ensureBackend
- **Imports:** node:worker_threads, ./ax-macos.mjs, ./ax-linux.mjs, ./ax-windows.mjs
- **Inline audit comment:** added

### `desktop/ax.mjs`
- **Type:** source code / markup (.mjs); **size:** 28,127 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: sameRect, sameRectList, pointInRawRect, isLocalAxEnabled, canUseAxCollector, isEligibleAxPlan, resolveAxFocusTarget, numberAxCandidates, localAxFallbackHint, createLocalAxAccess …
- **Imports:** node:util, node:worker_threads, ../src/actions.mjs, ./capture.mjs, ./native-route.mjs
- **Inline audit comment:** added

### `desktop/background-browser.mjs`
- **Type:** source code / markup (.mjs); **size:** 28,318 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: isVisible, clean, abortError, waitAbortable, onAbort, createBackgroundBrowser, assertSupported, run, onExternalAbort, isStale …
- **Imports:** node:crypto, ../src/background-browser.mjs
- **Inline audit comment:** added

### `desktop/bridge.mjs`
- **Type:** source code / markup (.mjs); **size:** 33,550 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: digest, tokensEqual, authorized, generateBridgeToken, isPidAlive, defaultBridgeDir, bridgeDiscoveryPath, localAdminSid, verifyWindowsSddl, defaultWindowsAcl …
- **Imports:** node:child_process, node:crypto, node:fs, node:http, node:os, node:path, ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/capture.mjs`
- **Type:** source code / markup (.mjs); **size:** 20,017 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: panelColour, panelPixel, visualEvidence, comparable, distance, targetRadius, targetPadding, targetArea, inspectTarget, isTargetStable …
- **Imports:** ../src/actions.mjs, ../src/viewport.mjs, ./virtual-pointer.mjs
- **Inline audit comment:** added

### `desktop/chat-vision.mjs`
- **Type:** source code / markup (.mjs); **size:** 19,775 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: isDeepSeekVisionModel, isPrivateIpv4, isPrivateNetworkUrl, openHub, disconnect, request, finish, cancel, send, receive …
- **Imports:** ../src/actions.mjs, ./vision.mjs, ./action-stream.mjs, ./text-model.mjs, ../src/key-detect.mjs
- **Inline audit comment:** added

### `desktop/codex-bootstrap.mjs`
- **Type:** source code / markup (.mjs); **size:** 28,287 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: bootstrapError, codexAssetInfo, privateCodexDir, privateCodexPath, macCodexCandidates, resolveCodexCandidates, resolveCodexBinary, secureHttpsUrl, codexDownloadSources, readWindowsEnv …
- **Imports:** node:child_process, node:crypto, node:fs, node:fs/promises, node:path, node:util
- **Inline audit comment:** added

### `desktop/codex-planner.mjs`
- **Type:** source code / markup (.mjs); **size:** 47,711 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: CodexAppServer; callables: setCodexUserDataDir, codedError, buildIsolationArgs, verifyIsolation, serverRequestRefusal, normalizeStructuredActions, classifyCodexError, resolveCodexCandidates, resolveCodexBinary, detectCodexCli …
- **Imports:** node:child_process, node:fs, node:os, node:path, node:util, ../package.json, ../src/actions.mjs, ../src/openai-models.mjs, ./codex-bootstrap.mjs, ./vision.mjs
- **Inline audit comment:** added

### `desktop/config.mjs`
- **Type:** source code / markup (.mjs); **size:** 11,784 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: endpoint, loadConfig, profile, hasExplicitOpenAiKey, chatReady, defaultVisionSlot, selectModel, modelMenu, describe
- **Imports:** ./live/config.mjs, node:util, node:fs, ./valen-decision.mjs, ./anthropic.mjs, ./live/providers/gemini.mjs, ./openai-realtime.mjs, ./gemini-vision.mjs, ./local-discovery.mjs, ./chat-vision.mjs, ./text-model.mjs, ../src/key-detect.mjs
- **Inline audit comment:** added

### `desktop/control-index.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,880 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: ControlIndex; callables: key, direct, candidates, miss
- **Imports:** node:crypto, ./voice-intent.mjs, ./capture.mjs
- **Inline audit comment:** added

### `desktop/control-numbers.mjs`
- **Type:** source code / markup (.mjs); **size:** 37,797 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: validRawRect, sameRect, rectContained, expandRect, rectCenter, clamp, canonicalControlRole, isInteractiveRole, normalizeControlLabel, stripLabelDecorators …
- **Imports:** ../src/actions.mjs, ../src/viewport.mjs, ../src/safety-floor.mjs
- **Inline audit comment:** added

### `desktop/control.mjs`
- **Type:** source code / markup (.mjs); **size:** 44,006 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Control; callables: contains, normalizeCapabilities, createDryRunDriver, refuse, applyControlCapabilitiesToSettings, createGuideOnlyDriver, rejectInput, emit, checkInput, guard …
- **Imports:** ../src/actions.mjs, ../src/planning-turn.mjs, ./ocr.mjs, ../src/viewport.mjs, ./virtual-pointer.mjs, ./x11.mjs, ./macos.mjs, ./windows.mjs, ./window-policy.mjs, ./wayland.mjs
- **Inline audit comment:** added

### `desktop/decision-answer.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,671 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: label, choiceAnswer
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/decision-provider.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,046 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: developmentDecisions, jevProvider, decisionsProvider, decisionProvider, buildDeciders, configureExecution
- **Imports:** ./dual-brain.mjs, ./goal-check.mjs, ./jev-decision.mjs, ./native-route.mjs, ./valen-decision.mjs
- **Inline audit comment:** added

### `desktop/deepseek-vision.mjs`
- **Type:** source code / markup (.mjs); **size:** 9,615 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: query, resolveTags, position, planDeepSeek, indexDeepSeek, voiceReview, requestImage, request
- **Imports:** ../src/actions.mjs, ./action-stream.mjs, ./vision.mjs, ./voice-intent.mjs
- **Inline audit comment:** added

### `desktop/demonstration.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,157 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: demonstrate, update, inspect, invalidate, sample
- **Imports:** ./control-numbers.mjs, ../src/workflows.mjs
- **Inline audit comment:** added

### `desktop/dictation.mjs`
- **Type:** source code / markup (.mjs); **size:** 864 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: dictionary
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/doctor.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,941 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: checkNode, checkTesseract, checkPlatformPermissions, checkModels, checkWaylandPortal, checkLocalTts, runDoctor
- **Imports:** node:child_process, node:util, ./chat-vision.mjs, ./gemini-vision.mjs, ./ocr.mjs, ./speech.mjs, ./wayland.mjs, ./tts.mjs
- **Inline audit comment:** added

### `desktop/dual-brain.mjs`
- **Type:** source code / markup (.mjs); **size:** 24,650 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: unit, near, decisionQuestion, verdict, createDecider, decideSpeech, routeSpeech, actionEvidence, expectedEffect, stepEvidence …
- **Imports:** ./decision-answer.mjs, ../src/actions.mjs, ../src/planning-turn.mjs, ../src/safety-floor.mjs, ./ocr.mjs, ./valen-decision.mjs, ./voice-intent.mjs
- **Inline audit comment:** added

### `desktop/duplex-preview.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,829 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: DuplexPreview; callables: previewLabel
- **Imports:** ../src/actions.mjs, ../src/local.mjs, ./ocr.mjs
- **Inline audit comment:** added

### `desktop/duplex.mjs`
- **Type:** source code / markup (.mjs); **size:** 23,551 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: AudioCoordinator, SpeechTurns; callables: contextLine, speechEvidence, continueSpeech
- **Imports:** ./voice-intent.mjs, ./ptt.mjs, ./voice-flow.mjs, ../src/local.mjs
- **Inline audit comment:** added

### `desktop/frame-delta-codec.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,327 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: decode, chunk, encode
- **Imports:** node:child_process, node:zlib
- **Inline audit comment:** added

### `desktop/frame-delta.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,887 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: FrameDeltaSession; callables: validate, full, diffFrame, flush
- **Imports:** node:crypto
- **Inline audit comment:** added

### `desktop/gemini-live.mjs`
- **Type:** source code / markup (.mjs); **size:** 354 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./live/session.mjs, ./live/session.mjs, ./live/providers/gemini.mjs, ./live/tools.mjs
- **Inline audit comment:** added

### `desktop/gemini-vision.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,230 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: normalizeGeminiModel, isGemini25Flash, geminiThinkingConfig, geminiEndpoint, splitImage, extractGeminiText, planGemini, request
- **Imports:** ../src/actions.mjs, ./vision.mjs, ./action-stream.mjs
- **Inline audit comment:** added

### `desktop/global-ptt.mjs`
- **Type:** source code / markup (.mjs); **size:** 18,124 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: detectGlobalPttCapability, createPlatformKeyStateReader, loadShortcutPreferences, saveShortcutPreferences, createGlobalPttController, setAccelerator, clearTimers, closeReader, emitState, checkLockedFailClosed …
- **Imports:** node:crypto, node:fs, node:path, ../src/shortcuts.mjs, ./macos.mjs, ./windows.mjs, ./x11.mjs, ./window-policy.mjs, ./wayland.mjs
- **Inline audit comment:** added

### `desktop/goal-check.mjs`
- **Type:** source code / markup (.mjs); **size:** 13,934 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: questionForGoal, requiresSave, awaitingSave, checkWithValen, checkWithJev, nativeGoalVerifier, createGoalVerifier, checkGoal, finishes, guardOutcome …
- **Imports:** node:timers/promises, ./dual-brain.mjs, ./decision-answer.mjs, ./config.mjs, ./jev-decision.mjs, ./valen-decision.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/grid.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,919 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: gridCells, parseGrid, createGrid, clear, report, assertScope, verify, monitor, run, assertTarget
- **Imports:** ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/incremental.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,553 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: VoiceOnset, IncrementalPlan; callables: speechRoute, locate, eligible, abort
- **Imports:** ../src/actions.mjs, ../src/activity.mjs, ../src/fast.mjs, ./ocr.mjs, ./voice-intent.mjs
- **Inline audit comment:** added

### `desktop/jev-decision.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,400 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: isJevModel, unit, nonempty, object, jevState, jevQuestions, readBox, readChoice, officialJev, requestJev …
- **Imports:** node:crypto, ./action-stream.mjs
- **Inline audit comment:** added

### `desktop/landmarks.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,268 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: regions, flush, tagLiveFrame, numberRegions, ink, landmarks
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/live/config.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,939 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: realtimeEndpoint, bounded, qwenConfig, resolveQwenConfig, publicQwenConfig
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/live/follow-up.mjs`
- **Type:** source code / markup (.mjs); **size:** 11,805 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: LiveFollowUpGuard; callables: explicitRequest, spokenQuestion, selectionLabel, selectionRequest, maskControlLabel, classifySpeech, inputKey
- **Imports:** node:crypto, ../../src/local.mjs, ../../src/paused-questions.mjs, ../voice-flow.mjs, ../voice-intent.mjs
- **Inline audit comment:** added

### `desktop/live/index.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,464 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: liveOptions
- **Imports:** ./session.mjs, ./providers/qwen.mjs, ../landmarks.mjs, ./session.mjs, ./tools.mjs
- **Inline audit comment:** added

### `desktop/live/interruption.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,097 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: LiveGoal; callables: summary, target, explicitRequest, panelRevision
- **Imports:** ../../src/session.mjs, ../../src/paused-questions.mjs, ../../src/safety-floor.mjs, ../../src/workflows.mjs, ../voice-intent.mjs, ./follow-up.mjs, ./tools.mjs
- **Inline audit comment:** added

### `desktop/live/providers/gemini.mjs`
- **Type:** source code / markup (.mjs); **size:** 586 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: normalizeGeminiLiveModel
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/live/providers/qwen.mjs`
- **Type:** source code / markup (.mjs); **size:** 23,624 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: QwenRealtime; callables: content, redactGoal, isRevision, extractRevisionTarget, pendingActionKind, classifyQwenUtterance
- **Imports:** node:crypto, node:timers/promises, ../../../src/local.mjs, ../../../src/paused-questions.mjs, ../../../src/session.mjs, ../../../src/workflows.mjs, ../../voice-intent.mjs, ../follow-up.mjs, ../interruption.mjs, ../streams/synthetic.mjs, ../tools.mjs
- **Inline audit comment:** added

### `desktop/live/session.mjs`
- **Type:** source code / markup (.mjs); **size:** 37,541 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LiveSession; callables: parseLiveFrame, float32ToPcm16Base64, parseSampleRate, frameDigest, audioSeconds, decodeMessageData, attachSocketListener, onOpen, onMessage, onError …
- **Imports:** ./interruption.mjs, node:crypto, ../../src/paused-questions.mjs, ../../src/actions.mjs, ./follow-up.mjs, ./providers/gemini.mjs, ./tools.mjs
- **Inline audit comment:** added

### `desktop/live/streams/synthetic.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,352 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: synthesize, fail
- **Imports:** node:child_process, node:path
- **Inline audit comment:** added

### `desktop/live/tools.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,273 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: isLiveInput, isSingleLiveInteraction, liveToolDeclarations, submitLiveProposal, fromLiveFrame, project, formatToolOutcome
- **Imports:** ../../src/actions.mjs
- **Inline audit comment:** added

### `desktop/local-discovery.mjs`
- **Type:** source code / markup (.mjs); **size:** 8,070 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: isLikelyVisionModel, visionRank, rankLocalModels, ollamaInventory, localModelPost, loopbackRequest, done, onAbort, fetchViaCustomTransport, isOllamaCloudModel …
- **Imports:** node:http
- **Inline audit comment:** added

### `desktop/local-guide.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,100 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: localCapacity, fittingTiers, localChoices, sampleToolbar, localTag, guideLocalModel, service, installed
- **Imports:** node:child_process, node:fs/promises, node:os, node:path, node:util, ./local-discovery.mjs
- **Inline audit comment:** added

### `desktop/mac-permissions.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,581 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: requestScreen, confirmation, pick, createMacPermissionRequest, granted
- **Imports:** node:child_process, node:module, node:path, node:util
- **Inline audit comment:** added

### `desktop/macos.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,205 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: pasteMac, ownsPaste, macScreenLocked, loadMacHidApi, createMacKeyStateReader, ensure, isKeyDown, getFlags, isScreenLocked, shouldSkipMacWindow …
- **Imports:** node:module, node:timers/promises, ../src/actions.mjs, ./window-policy.mjs, ./window-policy.mjs
- **Inline audit comment:** added

### `desktop/main.mjs`
- **Type:** source code / markup (.mjs); **size:** 178,354 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: screenshotSize, nativePlanner, syncDeciders, prefs, send, speechResolveOpts, speechPacksSnapshot, activeSpeechConfig, restrict, request …
- **Imports:** node:fs, node:crypto, ./windows.mjs, ./windows-input-verifier.mjs, ../src/actions.mjs, ./dual-brain.mjs, ./decision-provider.mjs, ./duplex-preview.mjs, ./duplex.mjs, ../src/live-paused.mjs, ./live/index.mjs, ./openai-realtime.mjs
- **Inline audit comment:** added

### `desktop/mcp-clients.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,222 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** callables: clientCommand, conflict, codex, cursor, object, read, registration
- **Imports:** node:crypto, node:fs, node:os, node:path
- **Inline audit comment:** added

### `desktop/mcp.mjs`
- **Type:** source code / markup (.mjs); **size:** 64,049 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: SkyDpi; callables: splitDataUrl, readImageFile, captureNative, hasExplicitBridgeEnv, bridgeUrlFromEnv, createBridgeClient, call, summarizeVerification, interpretVerification, isPlainObject …
- **Imports:** node:child_process, node:crypto, node:fs, node:fs/promises, node:os, node:path, node:readline, node:url, node:util, ../package.json, ../src/actions.mjs, ../src/local.mjs
- **Inline audit comment:** added

### `desktop/narrow-target.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,544 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: chooseTarget, controlStrip, narrowTarget, stale, observe, blocked, refresh
- **Imports:** ../src/workflows.mjs, ../src/safety-floor.mjs, ./chat-vision.mjs
- **Inline audit comment:** added

### `desktop/native-route.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,458 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: supportsAxTree, nativePlanner, verifyScreenGoal, inspectWalkthroughScreen, executionSettings, readTarget, visualReviewer, read
- **Imports:** ./config.mjs, ../src/safety-floor.mjs, ./vision.mjs, ./valen-decision.mjs, ./anthropic.mjs, ./gemini-vision.mjs, ./chat-vision.mjs, ./deepseek-vision.mjs, ./codex-planner.mjs, ./voice-intent.mjs, ./voice-flow.mjs, ./walkthrough.mjs
- **Inline audit comment:** added

### `desktop/notes-search.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,348 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: inside, fail, searchNotes, hold, attr, unique, visible, check, focus, children …
- **Imports:** ./ax-macos.mjs, ./virtual-pointer.mjs
- **Inline audit comment:** added

### `desktop/ocr-comparison.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,461 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: normalized, measured, comparisonRequested, requestText, invalid, compareRows, left
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/ocr-region-delta.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,839 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: union, touches, area, pad, merge, validBox, pixelBox, cropFrame, remap, clipped …
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/ocr.mjs`
- **Type:** source code / markup (.mjs); **size:** 11,887 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: readBoxes, box, mergeBoxes, overlaps, readEnv, tesseractEnv, decodeImage, recognize, createOcrReader, clearCache …
- **Imports:** node:child_process, node:crypto, ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/openai-realtime.mjs`
- **Type:** source code / markup (.mjs); **size:** 51,163 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OpenAiRealtimeSession; callables: isLiveInput, normalizeOpenAiRealtimeModel, normalizeOpenAiRealtimeVoice, officialOpenAiKeyOrEmpty, resolveOpenAiRealtimeApiKey, validateOpenAiRealtimeEndpoint, resampleFloat32, float32ToPcm16Base64, encodeRealtimeAudioBase64, openaiRealtimeTools …
- **Imports:** ./live/interruption.mjs, node:crypto, ../src/actions.mjs, ../src/key-detect.mjs, ./live/follow-up.mjs, ./gemini-live.mjs
- **Inline audit comment:** added

### `desktop/overlay.cjs`
- **Type:** source code / markup (.cjs); **size:** 188 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `desktop/picker.cjs`
- **Type:** source code / markup (.cjs); **size:** 167 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `desktop/planning-watch.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,337 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: watchPlanning, stop, stale, schedule, inspect, sample, check
- **Imports:** ../src/actions.mjs, ../src/planning-turn.mjs, ./capture.mjs
- **Inline audit comment:** added

### `desktop/preload.cjs`
- **Type:** source code / markup (.cjs); **size:** 387 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron
- **Inline audit comment:** added

### `desktop/probe.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,747 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: imageResult, failure, readBoundedJson, geminiFailure, checkConnection, nonempty, probeQwenConnection, probeConnection
- **Imports:** node:crypto, node:https, ./setup.mjs, ./live/index.mjs, ./config.mjs, ./anthropic.mjs, ./chat-vision.mjs, ./codex-planner.mjs, ./gemini-vision.mjs
- **Inline audit comment:** added

### `desktop/ptt.mjs`
- **Type:** source code / markup (.mjs); **size:** 8,960 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: PttSession; callables: joinUtteranceParts
- **Imports:** ./voice-intent.mjs, ./voice-flow.mjs
- **Inline audit comment:** added

### `desktop/selection.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,158 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: requestSelection, selectionReview, close, read, apply
- **Imports:** ./chat-vision.mjs
- **Inline audit comment:** added

### `desktop/setup.mjs`
- **Type:** source code / markup (.mjs); **size:** 11,545 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: digest, proxyUrl, connection, modelId, draftConfig, createSetup, qwenDraft, createQwenSetup, connectionStore, canPersist …
- **Imports:** node:crypto, node:fs, node:os, node:path, ../src/key-detect.mjs, ../src/openai-models.mjs, ./local-discovery.mjs, ./config.mjs, ./live/config.mjs, ./chat-vision.mjs, ./gemini-vision.mjs
- **Inline audit comment:** added

### `desktop/single-instance.mjs`
- **Type:** source code / markup (.mjs); **size:** 525 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: claimSingleInstance, revealWindow
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/speech-hotwords.mjs`
- **Type:** source code / markup (.mjs); **size:** 17,916 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: cjkPinyin, fuzzySyllable, sharesExactSyllable, sharesFuzzySyllable, escapeRegExp, parseSpeechHotwords, replaceCjkHomophones, isUnlocked, lockSpan, replaceMixedHotwords …
- **Imports:** ./voice-intent.mjs
- **Inline audit comment:** added

### `desktop/speech-packs.mjs`
- **Type:** source code / markup (.mjs); **size:** 36,598 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: normalizeSpeechHotwords, parseSpeechPackId, normalizeSpeechPackId, getSpeechPack, normalizeSpeechLanguage, languageRequiresMultilingual, nonEmptyFile, zipformerModelFiles, whisperModelFiles, findWhisperFiles …
- **Imports:** node:crypto, node:child_process, node:fs, node:fs/promises, node:os, node:path, node:url, node:util, ../tools/voice-download.mjs
- **Inline audit comment:** added

### `desktop/speech-pool.mjs`
- **Type:** source code / markup (.mjs); **size:** 8,564 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: SpeechPool
- **Imports:** node:worker_threads, ./speech-packs.mjs
- **Inline audit comment:** added

### `desktop/speech-worker.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,311 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: runSpeechWorker, emit
- **Imports:** node:worker_threads, ./speech.mjs
- **Inline audit comment:** added

### `desktop/speech.mjs`
- **Type:** source code / markup (.mjs); **size:** 21,563 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: PcmRing, SpeechLead, ShortCommandHint, WhisperSpeech, Qwen3Speech, Speech; callables: endpointSilence, pendingRepair, normalizeWhisperLanguage, cleanWhisperTranscript, buildWhisperConfig, qwen3ThreadCount, buildQwen3Config
- **Imports:** node:module, node:os, ./speech-packs.mjs, ./speech-hotwords.mjs, ./voice-intent.mjs, ./speech-packs.mjs
- **Inline audit comment:** added

### `desktop/start.mjs`
- **Type:** source code / markup (.mjs); **size:** 546 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** electron, ./mcp.mjs, ./main.mjs
- **Inline audit comment:** added

### `desktop/text-model.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,265 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: isDeepSeekTextModel, stripJsonFence, extractMessageText, cancelBody, readJson, rejectedOptionalParams, screenRows, screenColumns, textPlan, resolveTextActions …
- **Imports:** ../src/actions.mjs, ../src/canvas-state.mjs, ./ocr.mjs, ./ocr-comparison.mjs, ./vision.mjs
- **Inline audit comment:** added

### `desktop/tray.mjs`
- **Type:** source code / markup (.mjs); **size:** 16,000 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: supportsOpenAtLogin, isSilentLoginLaunch, normalizePreferences, loadTrayPreferences, saveTrayPreferences, syncLoginItem, normalizeLanguage, menuLabels, buildTrayMenuTemplate, createTrayIcon …
- **Imports:** node:crypto, node:fs, node:path
- **Inline audit comment:** added

### `desktop/trial-scroll.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,871 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: runTrialScroll, checkTarget, sample
- **Imports:** ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/tts.mjs`
- **Type:** source code / markup (.mjs); **size:** 27,493 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: EchoGuard, LocalTts; callables: readWindowsEnv, ttsSubprocessEnv, resolvePowerShellCommand, isOfflineVoiceName, parseMacVoices, parseWindowsVoices, parseEspeakVoices, detectTextLanguage, pickOfflineVoice, probeLocalTts …
- **Imports:** node:child_process, node:fs, node:path, node:util
- **Inline audit comment:** added

### `desktop/tutorials.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,799 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: step, fields, plain, parseTutorial, normalize, tutorialReader, match, pause
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/undo.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,705 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: trackScroll, check
- **Imports:** ../src/actions.mjs, ./capture.mjs
- **Inline audit comment:** added

### `desktop/updater.mjs`
- **Type:** source code / markup (.mjs); **size:** 30,538 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: compareVersions, isLoopbackHost, parseUpdateUrl, isWritable, resolveMacBundlePath, detectInstallTarget, canonicalAssetName, fileSha256, cancelStream, linkAbort …
- **Imports:** node:crypto, node:child_process, node:fs, node:fs/promises, node:path
- **Inline audit comment:** added

### `desktop/valen-decision.mjs`
- **Type:** source code / markup (.mjs); **size:** 15,271 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: cancelBody, readJson, decisionsUrl, clamp, cleanLabel, validUnit, isPlainObject, parseBox, normalizeGoal, commandText …
- **Imports:** ../src/actions.mjs, ./action-stream.mjs
- **Inline audit comment:** added

### `desktop/virtual-pointer.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,246 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: JitterFilter; callables: sameRect, pointDistance, getDisplaysList, findDisplayById, resolveDisplay, sameDisplayMetrics, listDisplays, isSyntheticMove, shouldTakeOver, createOverlayCaptureGuard …
- **Imports:** ../src/planning-turn.mjs
- **Inline audit comment:** added

### `desktop/vision.mjs`
- **Type:** source code / markup (.mjs); **size:** 18,706 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: historyPayload, plannerInstructions, withScreenshotCoordinates, uiControlsFor, systemInstructions, requestText, responseEstimate, infer, request
- **Imports:** ../src/actions.mjs, ./action-stream.mjs
- **Inline audit comment:** added

### `desktop/visual-stream.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,124 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: VisualStream; callables: cancelled, waitFor, abort
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/voice-flow.mjs`
- **Type:** source code / markup (.mjs); **size:** 22,869 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceFlow; callables: uncertainContext, strip, normalized, changed, uncertain, splitCorrection, vetoSpeech, awaitingReplacement, repairUnit, amendSpeech …
- **Imports:** ./voice-intent.mjs
- **Inline audit comment:** added

### `desktop/voice-intent.mjs`
- **Type:** source code / markup (.mjs); **size:** 14,550 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: cancelled, localControl, recordingIntent, unfinished, localOnly, unquote, parseCommand, voiceIntent, voiceLabel, voicePreview …
- **Imports:** ../src/local.mjs
- **Inline audit comment:** added

### `desktop/walkthrough.mjs`
- **Type:** source code / markup (.mjs); **size:** 30,294 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** types/classes: GuidedWalkthrough; callables: cleanText, walkthroughLanguage, isWalkthroughPauseCommand, isWalkthroughRequest, parseWalkthroughRevision, defaultCompleteMessage, defaultPausedMessage, defaultExpectedState, blockedInputMessage, normalizeHighlight …
- **Imports:** ../src/actions.mjs
- **Inline audit comment:** added

### `desktop/wayland-portal.py`
- **Type:** source code / markup (.py); **size:** 31,478 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: PortalError, PipeWireGrabber, WaylandPortalHelper; callables: _load_gi, _load_gst, _get_props, probe_environment, parse_stream_entry, run_stdio, main, __init__, __init__, _ensure_pipeline …
- **Imports:** __future__, base64, json, os, signal, sys, threading, uuid, gi, gi.repository, gi.repository
- **Inline audit comment:** added

### `desktop/wayland.mjs`
- **Type:** source code / markup (.mjs); **size:** 23,928 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: isWaylandSession, isWaylandPortalDisabled, waylandPortalHelperPath, waylandProbeEnv, mapPointToStream, sameAspect, positionMatches, resolveStreamDisplay, verifyStreamCaptureMatch, hasVerifiedWaylandEmergencyStop …
- **Imports:** node:child_process, node:readline, node:url, ../src/planning-turn.mjs
- **Inline audit comment:** added

### `desktop/window-layout.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,879 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: layoutCommand, appBundles, frameFor, inside, same, windowLayout, windows, forget, close, run …
- **Imports:** node:fs, node:path, ./ax-macos.mjs
- **Inline audit comment:** added

### `desktop/window-policy.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,706 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: macWindowLevels, classifyMacSystemWindow, sameWindowUrl, shortcutCandidates, createGuideEscape, registerShortcuts, tryRegister, shouldMinimizeOnClose, assertScreenUnlocked, applyPanelBounds …
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/window-share.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,080 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: windowShare, check, windows, find, show, request
- **Imports:** none detected
- **Inline audit comment:** added

### `desktop/windows-input-verifier.mjs`
- **Type:** source code / markup (.mjs); **size:** 26,811 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: validRect, rectsIntersect, rectContained, isHighSurrogate, isLowSurrogate, isValidUtf16Boundary, utf16OffsetToCodePointOffset, normalizeWindowTarget, normalizeAuthId, validateAuthorization …
- **Imports:** node:crypto, ./ax-windows.mjs
- **Inline audit comment:** added

### `desktop/windows.mjs`
- **Type:** source code / markup (.mjs); **size:** 20,207 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: readGuiFocus, readVirtualScreen, clampNormalized, virtualMousePoint, loadWinKeyStateApi, createWindowsKeyStateReader, ensure, isKeyDown, foregroundApi, windowToken …
- **Imports:** node:module, ../src/actions.mjs, ../src/viewport.mjs
- **Inline audit comment:** added

### `desktop/workflows.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,863 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: currentUid, assertRegularPrivateFile, createWorkflowStore, readStore, writeStore, list, get, save, remove, exportJson …
- **Imports:** node:crypto, node:fs, node:path, ../src/actions.mjs, ../src/workflows.mjs, ./bridge.mjs
- **Inline audit comment:** added

### `desktop/x11.mjs`
- **Type:** source code / markup (.mjs); **size:** 28,979 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: windowReader, atom, readUint32List, parentOf, childrenOf, ancestorXids, ownPid, frameClientInfo, focusName, focusPid …
- **Imports:** node:module, ../src/actions.mjs, ../src/viewport.mjs
- **Inline audit comment:** added

### `docs/benchmark.md`
- **Type:** documentation (.md); **size:** 2,316 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/after-x11.json`
- **Type:** test / benchmark (.json); **size:** 2,213 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/before-x11.json`
- **Type:** test / benchmark (.json); **size:** 2,265 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/continuous-voice.json`
- **Type:** test / benchmark (.json); **size:** 29,692 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/deb-x11.json`
- **Type:** test / benchmark (.json); **size:** 2,219 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/dual-decision.json`
- **Type:** test / benchmark (.json); **size:** 23,099 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/duplex-streaming.json`
- **Type:** test / benchmark (.json); **size:** 5,063 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/frames04.json`
- **Type:** test / benchmark (.json); **size:** 490 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/native-browser.json`
- **Type:** test / benchmark (.json); **size:** 2,418 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/ocr-next.json`
- **Type:** test / benchmark (.json); **size:** 874 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/speech03.json`
- **Type:** test / benchmark (.json); **size:** 3,625 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/speech04.json`
- **Type:** test / benchmark (.json); **size:** 3,173 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/streaming-navigation.json`
- **Type:** test / benchmark (.json); **size:** 49,980 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/x11-after-next.json`
- **Type:** test / benchmark (.json); **size:** 2,217 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/x11-before-next.json`
- **Type:** test / benchmark (.json); **size:** 2,219 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/benchmarks/x11-deb-04.json`
- **Type:** test / benchmark (.json); **size:** 2,209 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/dual-decision.zh-CN.md`
- **Type:** documentation (.md); **size:** 4,876 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/examples/browser-timings.xlsx`
- **Type:** other project file (.xlsx); **size:** 6,423 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/examples/Chasing-light.pptx`
- **Type:** other project file (.pptx); **size:** 1,881,697 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/examples/Report.html`
- **Type:** source code / markup (.html); **size:** 134,837 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/examples/Studio.pptx`
- **Type:** other project file (.pptx); **size:** 1,863,084 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/examples/Study.ipynb`
- **Type:** other project file (.ipynb); **size:** 10,302 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/examples/voice-commands.md`
- **Type:** documentation (.md); **size:** 2,809 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/field-guide-zh.html`
- **Type:** source code / markup (.html); **size:** 7,915 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/field-guide.html`
- **Type:** source code / markup (.html); **size:** 7,864 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/getting-started.md`
- **Type:** documentation (.md); **size:** 42,898 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/getting-started.zh-CN.md`
- **Type:** documentation (.md); **size:** 40,789 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/licenses/onnxruntime.txt`
- **Type:** documentation (.txt); **size:** 1,073 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/licenses/x-asr-notice.txt`
- **Type:** documentation (.txt); **size:** 1,174 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/mcp.md`
- **Type:** documentation (.md); **size:** 13,951 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/agenda.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 609,971 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/calc-averages.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 745,430 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/canvas.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 686,135 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/chromium-search-zh.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 447 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/chromium-search-zh.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 328,675 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/chromium-search.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 429 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/chromium-search.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 340,964 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/connection-en.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 136,414 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/connection-zh-CN.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 135,648 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/desktop-tasks.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,660,900 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/desktop.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 402,753 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/first-run-en.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 123,891 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/first-run-en.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 442,112 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/first-run-zh.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 122,270 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/first-run-zh.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 430,289 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/guide.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 300,422 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/impress-voice.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 806,536 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/impress-voice.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 6,196,748 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/jupyter-analysis.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 295,946 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/jupyter-voice.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 616,460 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/jupyter-voice.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 2,261,516 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/launch-en.png`
- **Type:** binary / media / bundled asset (.png); **size:** 590,489 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/launch-zh.png`
- **Type:** binary / media / bundled asset (.png); **size:** 591,135 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/linux-dual-settings.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 290,117 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/linux-dual-tabs.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 212,632 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/linux-single-settings.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 283,484 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/linux-single-tabs.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 197,812 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/open-skydive-demo-en.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 4,722,959 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/open-skydive-demo-en.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 11,988,447 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/open-skydive-demo-zh.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 4,626,053 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/open-skydive-demo-zh.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 11,968,016 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/poster-en.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 131,797 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/poster-zh-CN.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 131,012 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quote-to-draft-en.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,100,280 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quote-to-draft-en.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 1,733,489 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quote-to-draft-zh.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 1,085,041 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quote-to-draft-zh.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 1,730,672 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quotes-en.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 986,263 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quotes-zh.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 988,225 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/quotes.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 898,450 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/start-en.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 377,203 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/start-zh-CN.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 369,459 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/vision.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 49,847 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/voice-en.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 350,930 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/voice-takeover.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 616,756 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/voice-takeover.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 317,613 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/voice-zh-CN.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 344,537 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/wechat-group-compact.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 189,932 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/wechat-group.png`
- **Type:** binary / media / bundled asset (.png); **size:** 142,238 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/wordmark-dark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 6,888 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/wordmark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 6,888 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/workshop-en.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 796,457 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/media/workshop-zh.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 805,409 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/after.excalidraw`
- **Type:** other project file (.excalidraw); **size:** 21,084 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/before.excalidraw`
- **Type:** other project file (.excalidraw); **size:** 21,068 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/editor.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 802,541 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/instrument.html`
- **Type:** source code / markup (.html); **size:** 16,746 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/moon-beat/moon-beat.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 10,421,787 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/music.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 4,499,180 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/one-sentence.excalidraw`
- **Type:** other project file (.excalidraw); **size:** 19,199 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/one-sentence.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 664,847 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/poster.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,037,111 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/preview.gif`
- **Type:** binary / media / bundled asset (.gif); **size:** 2,331,836 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/seats.html`
- **Type:** source code / markup (.html); **size:** 21,519 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/moon-beat/seats.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 1,533,786 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/vision-date.excalidraw`
- **Type:** other project file (.excalidraw); **size:** 21,069 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/vision-date.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,990 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/moon-beat/vision-date.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 424,438 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/observations.md`
- **Type:** documentation (.md); **size:** 4,565 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/packaging.md`
- **Type:** documentation (.md); **size:** 20,695 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/performance.md`
- **Type:** documentation (.md); **size:** 59,004 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/releases/v0.6.4.md`
- **Type:** documentation (.md); **size:** 1,667 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/releases/v0.6.5.md`
- **Type:** documentation (.md); **size:** 3,260 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/standalone-frame-delta.md`
- **Type:** documentation (.md); **size:** 4,943 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/streaming-planner.zh-CN.md`
- **Type:** documentation (.md); **size:** 10,660 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/testing.md`
- **Type:** documentation (.md); **size:** 29,776 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/windows-input-verifier.md`
- **Type:** documentation (.md); **size:** 3,946 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/windows-input-verifier.zh-CN.md`
- **Type:** documentation (.md); **size:** 4,700 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 11,357 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 39,510 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 1,829 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 23,781 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.zh-CN.md`
- **Type:** documentation (.md); **size:** 23,648 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/install.ps1`
- **Type:** source code / markup (.ps1); **size:** 7,817 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: Install-OpenSkydive, ConvertTo-MirrorUrl, Test-LoopbackHost, Assert-ValidReleaseUrl, Assert-ValidAssetName, Assert-ValidAssetUrl
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/install.sh`
- **Type:** source code / markup (.sh); **size:** 12,111 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: usage, need_cmd, valid_version, valid_sha256, valid_asset_name, is_loopback_http_url, valid_release_url, valid_asset_url, apply_mirror, compute_sha256 …
- **Imports:** none detected
- **Inline audit comment:** added

### `skills/open-skydive/SKILL.md`
- **Type:** documentation (.md); **size:** 6,318 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/actions.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,044 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: isModelOutputError, number, string, validRawRect, pointInRawRect, rectIntersectsRawRect, attachAxRef, isAxContext, cleanAxLabel, projectAxCandidate …
- **Imports:** ./safety-floor.mjs
- **Inline audit comment:** added

### `src/activity.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,631 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: TaskBudget, Activity; callables: tokenCounts, parseBudget, warn, total, count
- **Imports:** none detected
- **Inline audit comment:** added

### `src/background-browser.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,588 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: normalizeHost, parseIpv4, isPrivateOrReservedIpv4, parseIpv6, parsePart, isPrivateOrReservedIpv6, isLoopbackHost, isPrivateOrReservedHost, isSafeVerifiedSourceUrl, isReadOnlyMethod …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/canvas-state.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,275 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: canvasGoal, canvasGoalMet
- **Imports:** none detected
- **Inline audit comment:** added

### `src/fast.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,592 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: addressRequest, withdrawnAddress, browserAddress, quickPlan, one
- **Imports:** ./actions.mjs, ./local.mjs
- **Inline audit comment:** added

### `src/key-detect.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,337 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: isLoopbackUrl, providerHost, inspectApiKey, requiresProviderConfirmation
- **Imports:** none detected
- **Inline audit comment:** added

### `src/live-paused.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,895 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: redactLivePausedText, sanitizeLivePaused, formatLiveState, applyPausedChoice
- **Imports:** none detected
- **Inline audit comment:** added

### `src/local.mjs`
- **Type:** source code / markup (.mjs); **size:** 20,460 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: shortcut, unquoted, clauses, veto, declined, expectsLabel, withdrawnCommand, withdrawn, stripPolite, parseControlNumberCommand …
- **Imports:** ./actions.mjs
- **Inline audit comment:** added

### `src/openai-models.mjs`
- **Type:** source code / markup (.mjs); **size:** 653 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: isCodexEffort, codexEffortFor
- **Imports:** none detected
- **Inline audit comment:** added

### `src/paused-questions.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,337 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: requestClauses, changeIntent, hasQuestionEnding, questionClause, questionKind, kind, progressOf, statusText, label, explain …
- **Imports:** ./local.mjs
- **Inline audit comment:** added

### `src/planning-turn.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,152 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: StalePlan, PlanningTurn; callables: untilAbort, abort, cancel, clear, notify, finish
- **Imports:** ./actions.mjs
- **Inline audit comment:** added

### `src/safety-floor.mjs`
- **Type:** source code / markup (.mjs); **size:** 32,294 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: isValidAskPolicy, migrateAskPolicy, resolveAskPolicy, isTerminalApp, hasMultilineText, isDangerousKey, isSensitiveRole, isSensitiveLabel, looksLikeSecretText, isHighRiskText …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/session.mjs`
- **Type:** source code / markup (.mjs); **size:** 134,154 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Session; callables: canCountdown, isInput, canRecoverValidation, canRepeatNavigation, oscillatingScroll, sameSpot, recentClicks, justTypedDraft, canRepeatClick, repeatedClickFeedback …
- **Imports:** ./actions.mjs, ./safety-floor.mjs, ./workflows.mjs, ./planning-turn.mjs, ./paused-questions.mjs, ./activity.mjs, ./fast.mjs, ./background-browser.mjs, ./local.mjs
- **Inline audit comment:** added

### `src/shortcuts.mjs`
- **Type:** source code / markup (.mjs); **size:** 21,387 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: defaultShortcuts, defaultShortcutConfig, canonicalKeyToken, parseAccelerator, normalizeAccelerator, resolveAccelerator, acceleratorFromKeyEvent, formatAccelerator, winVkForKey, x11KeysymForKey …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/viewport.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,920 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: validRect, rectsOverlap, projectWindowBounds, viewport, frameLayout, maskScreenRect, panelPositions, panelCornerPosition, panelPointsFor, intersectsPanel …
- **Imports:** ./actions.mjs
- **Inline audit comment:** added

### `src/voice-test.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,834 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: testPhraseFor, normalizeTranscript, phraseMatch, createVoiceTest, stop, finish
- **Imports:** none detected
- **Inline audit comment:** added

### `src/workflows.mjs`
- **Type:** source code / markup (.mjs); **size:** 47,784 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: normText, normalizeRole, assertSafeObjectTree, containsSecretOrSensitive, assertNoSensitivePayload, isSensitiveWorkflowStep, cleanSingleLine, cleanStepText, validateParamName, normalizeRelativePoint …
- **Imports:** ./actions.mjs, ./local.mjs, ./safety-floor.mjs
- **Inline audit comment:** added

### `tests/action-feedback.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 15,038 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: start, makeObs, makeObs
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../src/session.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/action-stream.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 28,701 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: json, sse, event, live, send, packet, send, streamObservation, send
- **Imports:** node:assert/strict, node:test, ../desktop/deepseek-vision.mjs, ../desktop/chat-vision.mjs, ../desktop/anthropic.mjs, ../desktop/vision.mjs, ../src/activity.mjs, ../src/actions.mjs, ../desktop/action-stream.mjs
- **Inline audit comment:** added

### `tests/actions.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 40,863 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: review, makeObservation, check, mem
- **Imports:** node:test, node:assert/strict, ../src/actions.mjs, ../src/safety-floor.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/activity.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,675 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, node:test, ../src/activity.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/app-preferences.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,844 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, build
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../desktop/app-preferences.mjs, ../desktop/vision.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/appimage.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 7,282 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: hexSha, writePkg
- **Imports:** node:test, node:assert/strict, node:crypto, node:child_process, node:fs, node:os, node:path, ../tools/stage-app.mjs, ../tools/package-desktop.mjs
- **Inline audit comment:** added

### `tests/ax-linux.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 60,404 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeFakeLinuxApi, makeRef, nodeOf, invoke, defaultStates, hitRef, makeTree, bridge, makeWin, snapshot …
- **Imports:** node:test, node:assert/strict, node:events, node:child_process, koffi, ../src/actions.mjs, ../desktop/vision.mjs, ../desktop/ax-worker.mjs, ../desktop/x11.mjs, ../desktop/ax.mjs, ../desktop/ax-linux.mjs, node:assert/strict
- **Inline audit comment:** added

### `tests/ax-macos.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 84,605 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: NeverWorker, ControlledWorker, StubbornWorker, WarmupWorker; callables: hit, makeCase, makeNodes, makeScenario, runCase
- **Imports:** node:test, node:assert/strict, node:events, ../desktop/ax-macos.mjs, ../desktop/ax.mjs, ../desktop/ax-worker.mjs, ../tools/ax-test-helpers.mjs
- **Inline audit comment:** added

### `tests/ax-windows.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 63,169 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: BudgetWorker, PreviewWorker; callables: makeFakeWinApi, makeRef, nodeOf, invoke, addRelease, makeObj, fakeBstr, decodeFn, addRelease, makeObj …
- **Imports:** node:test, node:assert/strict, node:events, ../src/actions.mjs, ../desktop/vision.mjs, ../desktop/ax-worker.mjs, ../desktop/ax.mjs, ../desktop/ax-windows.mjs
- **Inline audit comment:** added

### `tests/background-browser.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 44,834 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MockWindow, MockWindow
- **Imports:** node:test, node:assert/strict, node:http, node:events, node:fs, node:fs/promises, node:module, node:os, node:path, playwright-core, ../tools/launch-practice.mjs, ../src/background-browser.mjs
- **Inline audit comment:** added

### `tests/benchmark-browser.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 7,505 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sample, score, trial
- **Imports:** node:test, node:assert/strict, node:child_process, node:url, ../tools/benchmark-browser-targets.mjs, ../tools/benchmark-browser-results.mjs
- **Inline audit comment:** added

### `tests/benchmark-suite.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 11,630 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, node:fs, node:os, node:path, ../desktop/control.mjs, ../tools/benchmark-suite.mjs
- **Inline audit comment:** added

### `tests/bridge.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 28,113 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: saved
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:net, node:os, node:path, ../desktop/bridge.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/budget.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,572 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: b
- **Imports:** node:test, node:assert/strict, ../src/activity.mjs, ../src/session.mjs, ../desktop/vision.mjs, ../desktop/dual-brain.mjs, ../desktop/action-stream.mjs
- **Inline audit comment:** added

### `tests/bundled-speech.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 19,609 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: writeMockModel, hexSha
- **Imports:** node:test, node:assert/strict, node:crypto, node:child_process, node:fs, node:os, node:path, ../desktop/speech.mjs, ../desktop/config.mjs, ../desktop/doctor.mjs, ../tools/stage-app.mjs, ../tools/build-installers.mjs
- **Inline audit comment:** added

### `tests/canvas-guard.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 9,679 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: plan, optIn, reply, run, onStreamAction
- **Imports:** node:assert/strict, node:test, ../desktop/chat-vision.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/capture.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 28,978 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: pixel, mockFrame, image, capture, reject, inPanel, run, tagged
- **Imports:** node:assert/strict, node:test, ../src/actions.mjs, ../src/viewport.mjs, ../desktop/capture.mjs, ../desktop/text-model.mjs, ../desktop/vision.mjs, ../src/viewport.mjs
- **Inline audit comment:** added

### `tests/codex-planner.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 50,184 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: isolatedFeatures, makeScenePng, crc32, chunk, createFakeCodexSpawn, spawn, send, sendRaw, defaultRpcHandler, request …
- **Imports:** node:assert/strict, node:events, node:fs, node:module, node:os, node:path, node:stream, node:test, node:zlib, ../package.json, ../desktop/codex-planner.mjs, ../desktop/config.mjs
- **Inline audit comment:** added

### `tests/control-index.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 12,651 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: describe, setup, row, fail
- **Imports:** node:test, node:assert/strict, ../desktop/control-index.mjs, ../desktop/capture.mjs, ../desktop/deepseek-vision.mjs
- **Inline audit comment:** added

### `tests/control-numbers.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 71,069 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeCandidate, makeObservation, makeHarness, makeNode, toggle, saveButton, flushPoint, pointRecording, dragWindow, dropSample …
- **Imports:** node:test, node:assert/strict, ../desktop/ptt.mjs, ../src/local.mjs, ../desktop/narrow-target.mjs, ../desktop/grid.mjs, ../src/fast.mjs, ../src/session.mjs, ../src/safety-floor.mjs, ../src/actions.mjs, ../desktop/ax-macos.mjs, ../tools/ax-test-helpers.mjs
- **Inline audit comment:** added

### `tests/control.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 64,586 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: harness, run, verifyPrefix, runScenario, showPopup, wrappedBefore, makeBitmapNativeImage, fillRect, describeFrame, makeObs …
- **Imports:** node:test, node:assert/strict, node:http, node:timers/promises, ../desktop/control.mjs, ../desktop/ax-macos.mjs, ../desktop/ax.mjs, ../desktop/capture.mjs, ../desktop/config.mjs, ../desktop/decision-provider.mjs, ../desktop/native-route.mjs, ../tools/ax-test-helpers.mjs
- **Inline audit comment:** added

### `tests/countdown.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,425 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/actions.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/decision-answer.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 2,987 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: entry, read
- **Imports:** node:test, node:assert/strict, ../desktop/decision-answer.mjs
- **Inline audit comment:** added

### `tests/decision-provider.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 24,903 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: select, source, noFallback, decide, review, vote, setupFixture, assertNoDeciders, build, check …
- **Imports:** node:assert/strict, node:fs, node:os, node:path, node:test, ../desktop/config.mjs, ../desktop/decision-provider.mjs, ../desktop/dual-brain.mjs, ../src/planning-turn.mjs, ../desktop/goal-check.mjs, ../desktop/setup.mjs
- **Inline audit comment:** added

### `tests/deepseek-vision.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,098 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: unchecked, inspect, send, run
- **Imports:** node:test, node:assert/strict, ../desktop/deepseek-vision.mjs, ../desktop/vision.mjs, ../src/activity.mjs, ../src/session.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/demonstration.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,144 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, sample, click
- **Imports:** node:test, node:assert/strict, ../desktop/demonstration.mjs, ../src/workflows.mjs
- **Inline audit comment:** added

### `tests/dictation.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,651 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../desktop/ax-macos.mjs, ../desktop/dictation.mjs, ../desktop/ptt.mjs, ../desktop/global-ptt.mjs
- **Inline audit comment:** added

### `tests/doctor.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 13,389 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: runWin
- **Imports:** node:test, node:assert/strict, node:child_process, node:url, ../desktop/config.mjs, ../desktop/doctor.mjs
- **Inline audit comment:** added

### `tests/dual-brain.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 38,659 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: answer, check, decide, fallback, fallback, fallback, decide, shouldSkip, decide, review …
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../desktop/duplex.mjs, node:os, ../desktop/config.mjs, ../desktop/native-route.mjs, ../desktop/dual-brain.mjs, ../src/actions.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/duplex-execution.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 9,270 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tick, setup
- **Imports:** node:assert/strict, node:test, ../desktop/control.mjs, ../src/actions.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/duplex-preview.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,968 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, tick
- **Imports:** node:test, node:assert/strict, ../desktop/duplex-preview.mjs
- **Inline audit comment:** added

### `tests/duplex.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 26,567 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, reviewing, reserve
- **Imports:** node:assert/strict, node:test, node:fs, node:vm, node:timers/promises, ../desktop/duplex.mjs, ../desktop/incremental.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/easy-ai-setup.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 27,479 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sha256Buffer, makeFakeCodexTarball, makeSafeStorage, fetchImpl, fetchImpl, fetchImpl, makeSpawn, spawn, send, start
- **Imports:** node:assert/strict, node:child_process, node:crypto, node:events, node:fs, node:os, node:path, node:stream, node:test, ../desktop/codex-bootstrap.mjs, ../desktop/codex-planner.mjs, ../desktop/config.mjs
- **Inline audit comment:** added

### `tests/fast.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 16,074 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: harness
- **Imports:** node:test, node:assert/strict, ../src/fast.mjs, ../src/session.mjs, ../desktop/ocr.mjs
- **Inline audit comment:** added

### `tests/fixtures/recovery-scenarios.mjs`
- **Type:** test / benchmark (.mjs); **size:** 9,738 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: getRecoveryScenario
- **Imports:** none detected
- **Inline audit comment:** added

### `tests/frame-delta-codec.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 1,873 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, ../desktop/frame-delta-codec.mjs, ../desktop/frame-delta.mjs, ../desktop/ocr-region-delta.mjs
- **Inline audit comment:** added

### `tests/frame-delta.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,948 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: frame, change
- **Imports:** node:assert/strict, node:test, ../desktop/frame-delta.mjs
- **Inline audit comment:** added

### `tests/gemini-live.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 81,574 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeAudioContext; callables: tagFrame, encodeWsFrame, createMockWsServer, check, createFakeAudioContext, waitUntil, finishTurn, serverInterrupt, reviewedSession, followUpSession …
- **Imports:** node:test, node:assert/strict, node:http, node:crypto, node:fs, node:os, node:zlib, ../src/session.mjs, ../src/planning-turn.mjs, ../src/actions.mjs, ../desktop/duplex.mjs, ../desktop/config.mjs
- **Inline audit comment:** added

### `tests/gemini-vision.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 17,597 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sse, chunk, liveStream, send
- **Imports:** node:assert/strict, node:test, ../desktop/gemini-vision.mjs, ../src/activity.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/global-ptt.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 38,242 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeVirtualClock, voiceToggle, emergencyStop, setBits, makeRegistry
- **Imports:** node:test, node:assert/strict, node:child_process, node:fs, node:os, node:path, ../src/shortcuts.mjs, ../desktop/global-ptt.mjs, ../desktop/macos.mjs, ../desktop/windows.mjs, ../desktop/x11.mjs, ../desktop/ptt.mjs
- **Inline audit comment:** added

### `tests/goal-check.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 18,050 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: failure, observe, verify, observe, valenReply, jevReply
- **Imports:** node:test, node:assert/strict, ../src/activity.mjs, ../src/actions.mjs, ../desktop/config.mjs, ../desktop/goal-check.mjs, ../src/canvas-state.mjs
- **Inline audit comment:** added

### `tests/grid.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,665 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:test, node:assert/strict, ../desktop/grid.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/helpers/recovery-editor.mjs`
- **Type:** test / benchmark (.mjs); **size:** 26,724 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: createDeferred, codePointLength, isLowSurrogate, isHighSurrogate, isValidUtf16Boundary, utf16OffsetToCodePointOffset, codePointOffsetToUtf16Offset, normalizeWindowSpec, makeFieldState, evaluateTextComparison …
- **Imports:** node:crypto
- **Inline audit comment:** added

### `tests/incremental.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 16,943 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, tick, voiced, silence, packet, segment
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../desktop/incremental.mjs, ../desktop/duplex.mjs, ../src/session.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/installed-mcp.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,464 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: change, change
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:os, node:stream, ../desktop/mcp-clients.mjs, ../desktop/mcp.mjs
- **Inline audit comment:** added

### `tests/integration-combinations.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 30,158 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTray, MockWorker; callables: makeDisplay, makePanel, makeFakeSafeStorage, size, makeFakeImg, makePwImg
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../desktop/openai-realtime.mjs, ../desktop/control-numbers.mjs, ../tools/benchmark-suite.mjs, ../src/session.mjs, ../src/actions.mjs, ../src/fast.mjs, ../desktop/control.mjs
- **Inline audit comment:** added

### `tests/jev-decision.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 7,338 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reply, check, send, send, send
- **Imports:** node:test, node:assert/strict, node:fs, ../desktop/jev-decision.mjs
- **Inline audit comment:** added

### `tests/jev-routing.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,246 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reply, checkRoute, load
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:url, ../tools/stage-app.mjs, ../desktop/config.mjs, ../desktop/decision-provider.mjs, ../desktop/goal-check.mjs
- **Inline audit comment:** added

### `tests/keyless-desktop-trial.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 21,042 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeHarness, patternedFrame, realTrial, wheels, run, inRect, run
- **Imports:** node:test, node:assert/strict, node:fs, ../desktop/control.mjs, ../desktop/native-route.mjs, ../desktop/undo.mjs, ../desktop/capture.mjs, ../desktop/trial-scroll.mjs, ../desktop/config.mjs, ../src/session.mjs, ../src/local.mjs, ../src/safety-floor.mjs
- **Inline audit comment:** added

### `tests/landmarks.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,059 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: respond, id, paint, send, check
- **Imports:** node:test, node:assert/strict, ../desktop/landmarks.mjs, ../desktop/deepseek-vision.mjs, ../desktop/native-route.mjs
- **Inline audit comment:** added

### `tests/language-es.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,493 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: loadLanguage, restore
- **Imports:** node:test, node:assert/strict, node:fs, ../desktop/tray.mjs, ../desktop/voice-intent.mjs, ../desktop/speech.mjs, ../src/local.mjs, ../desktop/tts.mjs
- **Inline audit comment:** added

### `tests/live-follow-up.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,972 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: readOnly
- **Imports:** node:assert/strict, node:test, ../desktop/live/follow-up.mjs
- **Inline audit comment:** added

### `tests/live-interruption.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 34,834 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket; callables: connect, frame, commit, say, speak, propose, correctSelection, part, part
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../desktop/gemini-live.mjs, ../desktop/openai-realtime.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/live-paused-ui.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 12,546 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: extractUiHelpers, isLivePaused, refreshTray, loadLanguage, restore, makeEl, createMockUiHarness, $, choose
- **Imports:** node:test, node:assert/strict, node:fs, ../src/live-paused.mjs
- **Inline audit comment:** added

### `tests/local-guide.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,445 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run
- **Imports:** node:test, node:assert/strict, ../desktop/local-guide.mjs, ../desktop/local-discovery.mjs
- **Inline audit comment:** added

### `tests/mac-permissions.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,667 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: harness, run
- **Imports:** node:test, node:assert/strict, ../desktop/mac-permissions.mjs
- **Inline audit comment:** added

### `tests/macos.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 19,350 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ClipboardItem; callables: fixture, assertFocus, weChatFixture
- **Imports:** node:test, node:assert/strict, ../desktop/macos.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/mcp-hardening.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 61,063 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: callTool, waitForAbort, send, fetcher, openStdioHarness, write, request
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:fs/promises, node:os, node:path, node:stream, ../desktop/bridge.mjs, ../desktop/mcp.mjs, ../desktop/valen-decision.mjs
- **Inline audit comment:** added

### `tests/mcp.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 38,908 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fetcher, record, decide, call, makeController, fakeExec, exec
- **Imports:** node:test, node:assert/strict, node:stream, node:fs, node:os, node:path, ../package.json, ../desktop/bridge.mjs, ../desktop/mcp.mjs, ../desktop/valen-decision.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/media.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 11,513 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeAudioContext, FakeAudioWorkletNode; callables: makeError, createFakeStream, installBrowserEnv, loadLanguage, restore
- **Imports:** node:assert/strict, node:test, ../ui/media.mjs
- **Inline audit comment:** added

### `tests/model-onboarding.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 12,341 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, node:test, node:http, node:os, ../src/key-detect.mjs, ../desktop/local-discovery.mjs, ../desktop/config.mjs, ../desktop/setup.mjs, ../desktop/decision-provider.mjs, ../desktop/native-route.mjs
- **Inline audit comment:** added

### `tests/multilingual-speech.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 40,199 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MockWorker; callables: sha256, makeZipformerDir, makePinnedZipformerDir, makeWhisperDir, tempDir
- **Imports:** node:assert/strict, node:test, node:crypto, node:events, node:fs, node:os, node:path, ../desktop/duplex.mjs, ../desktop/doctor.mjs, ../desktop/speech-packs.mjs, ../desktop/speech.mjs, ../desktop/speech-pool.mjs
- **Inline audit comment:** added

### `tests/native-outcome.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 12,080 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: observe, decide, decide, retry
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../src/planning-turn.mjs, ../desktop/goal-check.mjs
- **Inline audit comment:** added

### `tests/native-route.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 27,815 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, node:os, node:test, node:timers/promises, ../desktop/config.mjs, ../desktop/native-route.mjs, ../src/actions.mjs, ../src/safety-floor.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/note.jpg`
- **Type:** test / benchmark (.jpg); **size:** 20,452 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/notes-search.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,070 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture
- **Imports:** node:test, node:assert/strict, ../desktop/notes-search.mjs
- **Inline audit comment:** added

### `tests/observation-admission-race.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,771 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: parse, gate, setup, latch, obs, legacy, checkFresh
- **Imports:** node:test, node:assert/strict, ../desktop/mcp.mjs
- **Inline audit comment:** added

### `tests/ocr-cache.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 8,261 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: scan
- **Imports:** node:test, node:assert/strict, node:events, node:timers/promises, ../desktop/ocr.mjs, ../src/planning-turn.mjs
- **Inline audit comment:** added

### `tests/ocr-comparison.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,030 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: read, evaluate
- **Imports:** node:test, node:assert/strict, ../src/activity.mjs, ../src/actions.mjs, ../desktop/ocr-comparison.mjs, ../desktop/text-model.mjs
- **Inline audit comment:** added

### `tests/ocr-observe-delta.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,163 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: observe
- **Imports:** node:test, node:assert/strict, ../desktop/mcp.mjs
- **Inline audit comment:** added

### `tests/ocr-region-delta.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 2,027 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../desktop/ocr-region-delta.mjs
- **Inline audit comment:** added

### `tests/ocr.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 21,835 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tsvLine, text, text, answer, label, fakeExec, spyExec, fakeExec, abortingExec, lateExec …
- **Imports:** node:test, node:assert/strict, ../desktop/ocr.mjs, ../src/planning-turn.mjs, ../desktop/text-model.mjs, ../src/activity.mjs
- **Inline audit comment:** added

### `tests/openai-realtime.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 73,672 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeAudioContext, SpySocket; callables: tagFrame, encodeWsFrame, createMockRealtimeWsServer, check, createFakeAudioContext, waitUntil, findToolOutput, waitForToolOutput, connectedRealtime, scroll …
- **Imports:** node:test, node:assert/strict, node:http, node:crypto, node:fs, node:os, node:zlib, ../src/session.mjs, ../src/planning-turn.mjs, ../src/actions.mjs, ../desktop/duplex.mjs, ../desktop/config.mjs
- **Inline audit comment:** added

### `tests/paused-questions.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 18,417 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, review, budget
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../src/session.mjs
- **Inline audit comment:** added

### `tests/paused-speech.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 22,529 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: reviewing, say, active
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../desktop/duplex.mjs, ../desktop/ptt.mjs, ../desktop/tts.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/planning-watch.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,295 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: picture, paintField, inspect
- **Imports:** node:test, node:assert/strict, node:timers/promises, ../desktop/capture.mjs, ../desktop/planning-watch.mjs, ../src/planning-turn.mjs, ../src/actions.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/probe.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 21,458 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: send, send, send, send, fallbackSend, send, send, send, send, send …
- **Imports:** node:assert/strict, node:test, node:crypto, node:http, ../desktop/probe.mjs, ../desktop/live/config.mjs
- **Inline audit comment:** added

### `tests/providers.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 29,710 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: deepseekSse, anthropicSse
- **Imports:** node:test, node:assert/strict, node:stream, ../desktop/config.mjs, ../desktop/setup.mjs, ../desktop/probe.mjs, ../desktop/chat-vision.mjs, ../desktop/anthropic.mjs, ../desktop/gemini-vision.mjs, ../desktop/deepseek-vision.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/quota-retry.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,524 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: planTask, event, sse, ok, limited, withBackoff, send, send, send, send …
- **Imports:** node:assert/strict, node:test, ../desktop/action-stream.mjs, ../desktop/deepseek-vision.mjs, ../desktop/vision.mjs
- **Inline audit comment:** added

### `tests/qwen-live.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 62,141 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Socket, FailingSetupSocket; callables: connect, start, finish, results, propose, launch, say, events, say, say …
- **Imports:** node:test, node:assert/strict, node:events, node:stream, node:timers/promises, ../desktop/live/config.mjs, ../desktop/live/index.mjs, ../desktop/native-route.mjs, ../src/session.mjs, ../desktop/live/tools.mjs, ../desktop/live/providers/qwen.mjs, ../desktop/live/streams/synthetic.mjs
- **Inline audit comment:** added

### `tests/qwen3-speech.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 16,780 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MockWorker; callables: sha256, tempDir, makeQwen3Dir
- **Imports:** node:assert/strict, node:test, node:crypto, node:events, node:fs, node:os, node:path, ../desktop/doctor.mjs, ../desktop/speech-packs.mjs, ../desktop/speech-hotwords.mjs, ../desktop/speech.mjs, ../desktop/speech-pool.mjs
- **Inline audit comment:** added

### `tests/recovery-editor.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 9,731 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeAuth
- **Imports:** node:test, node:assert/strict, ./helpers/recovery-editor.mjs, ./fixtures/recovery-scenarios.mjs
- **Inline audit comment:** added

### `tests/region-watch.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 2,195 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: frames
- **Imports:** node:test, node:assert/strict, ../desktop/ocr.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/release-and-install.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 23,683 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: hexSha, jobSection, runPs1
- **Imports:** node:test, node:assert/strict, node:crypto, node:child_process, node:http, node:events, node:util, node:fs, node:os, node:path, ../tools/stage-app.mjs, ../tools/release-manifest.mjs
- **Inline audit comment:** added

### `tests/revalidate.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 8,309 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: modelClick, send, send, verify
- **Imports:** node:test, node:assert/strict, ../src/session.mjs, ../src/actions.mjs, ../desktop/ocr.mjs, ../desktop/text-model.mjs
- **Inline audit comment:** added

### `tests/risk-guardrail.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 6,712 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: event, sse, reply, verdict, withEnv
- **Imports:** node:test, node:assert/strict, ../src/activity.mjs, ../desktop/chat-vision.mjs
- **Inline audit comment:** added

### `tests/rolling-flow.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 7,159 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: click, first, tick
- **Imports:** node:test, node:assert/strict, ../desktop/voice-flow.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/selection.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,065 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: message, setup
- **Imports:** node:test, node:assert/strict, ../desktop/selection.mjs
- **Inline audit comment:** added

### `tests/session.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 180,108 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: harness, onAccepted, tick, reviewAfter, draftPlan, dualSession, axObs, round1Reviews, reviewIds, reviews …
- **Imports:** node:test, node:assert/strict, ../src/session.mjs, ../desktop/dual-brain.mjs, ../src/actions.mjs, ../src/planning-turn.mjs, ../src/local.mjs, ./helpers/recovery-editor.mjs
- **Inline audit comment:** added

### `tests/setup.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 27,244 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, start, open, open, begin
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, ../desktop/config.mjs, ../desktop/chat-vision.mjs, ../desktop/setup.mjs, ../desktop/live/index.mjs
- **Inline audit comment:** added

### `tests/single-instance.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 1,760 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fakeApp
- **Imports:** node:test, node:assert/strict, ../desktop/single-instance.mjs
- **Inline audit comment:** added

### `tests/speech-drain.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 6,819 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Decoder, Worker, SyncDrainWorker; callables: fixture, start, segment
- **Imports:** node:assert/strict, node:events, node:test, ../desktop/speech-pool.mjs, ../desktop/speech-worker.mjs, ../desktop/speech.mjs
- **Inline audit comment:** added

### `tests/speech-lookahead.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,907 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, feed
- **Imports:** node:assert/strict, node:test, ../desktop/speech.mjs
- **Inline audit comment:** added

### `tests/speech-pool.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,785 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MockWorker; callables: fixture, start, push
- **Imports:** node:test, node:assert/strict, node:events, ../desktop/speech-pool.mjs, ../desktop/speech-worker.mjs
- **Inline audit comment:** added

### `tests/speech.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,690 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../desktop/speech.mjs, ../tools/benchmark-speech.mjs
- **Inline audit comment:** added

### `tests/stage-app.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,483 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: writePkg
- **Imports:** node:test, node:assert/strict, node:fs, node:crypto, node:os, node:path, esbuild, ../desktop/speech.mjs, ../tools/stage-app.mjs
- **Inline audit comment:** added

### `tests/stream-output-tolerance.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 2,803 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: event, sse
- **Imports:** node:test, node:assert/strict, ../src/actions.mjs, ../src/session.mjs, ../desktop/chat-vision.mjs
- **Inline audit comment:** added

### `tests/streaming-session.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 23,520 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, liveResponse, write, push, makeObs
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../src/session.mjs, ../src/actions.mjs, ../desktop/deepseek-vision.mjs, ../desktop/goal-check.mjs
- **Inline audit comment:** added

### `tests/studio.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,142 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: chosen
- **Imports:** node:assert/strict, node:test, ../ui/studio.mjs, ../ui/ripple.mjs, ../ui/poster-file.mjs
- **Inline audit comment:** added

### `tests/text-model.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 10,737 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: okJson
- **Imports:** node:test, node:assert/strict, ../src/activity.mjs, ../desktop/text-model.mjs
- **Inline audit comment:** added

### `tests/tray-ptt.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 36,418 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeTray, StalledWorker, FakeSpeech, InlineWorker; callables: makeFakeElectron, makeFakeWindow, makeFakeApp, get, start
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:os, node:path, ../desktop/bridge.mjs, ../desktop/single-instance.mjs, ../desktop/window-policy.mjs, ../desktop/tray.mjs, ../desktop/ptt.mjs, ../ui/ptt.mjs
- **Inline audit comment:** added

### `tests/tts.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 24,777 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeFakeChild, feed
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:stream, ../desktop/duplex.mjs, ../desktop/incremental.mjs, ../desktop/tts.mjs
- **Inline audit comment:** added

### `tests/tutorials.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 3,975 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: box, start, inspect
- **Imports:** node:test, node:assert/strict, ../src/session.mjs, ../desktop/walkthrough.mjs, ../desktop/tutorials.mjs
- **Inline audit comment:** added

### `tests/updater.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 36,527 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: hexSha, makeFetch, fetchImpl, withGuard, linuxTarget, manifestBody, markCancel
- **Imports:** node:test, node:assert/strict, node:crypto, node:http, node:events, node:fs, node:os, node:path, ../desktop/updater.mjs
- **Inline audit comment:** added

### `tests/valen-decision.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 30,758 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: plan, clickPayload, okResponse, spyFetcher, spyFetcher, clickPayload, makeStalled
- **Imports:** node:test, node:assert/strict, ../desktop/config.mjs, ../desktop/valen-decision.mjs, ../desktop/goal-check.mjs, ../src/activity.mjs, ../src/actions.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/virtual-pointer-displays.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 51,073 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeHarness, draw, buildFrame, makeThumb
- **Imports:** node:test, node:assert/strict, node:fs, node:os, ../desktop/control.mjs, ../desktop/capture.mjs, ../desktop/config.mjs, ../desktop/native-route.mjs, ../desktop/virtual-pointer.mjs, ../src/actions.mjs, ../src/viewport.mjs, ../ui/overlay.mjs
- **Inline audit comment:** added

### `tests/vision.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 11,634 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../desktop/config.mjs, ../desktop/vision.mjs, ../src/actions.mjs, ../src/session.mjs, ../desktop/vision.mjs
- **Inline audit comment:** added

### `tests/visual-evidence.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 14,529 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: label, screen, evidence, button, frame, reviewAction, field
- **Imports:** node:test, node:assert/strict, ../desktop/capture.mjs
- **Inline audit comment:** added

### `tests/visual-stream.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 9,938 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: flush, signal, setup, advance, measure
- **Imports:** node:test, node:assert/strict, ../desktop/visual-stream.mjs
- **Inline audit comment:** added

### `tests/voice-assessment.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 16,639 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../desktop/duplex.mjs, ../desktop/voice-flow.mjs
- **Inline audit comment:** added

### `tests/voice-download.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 13,312 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: rangeOf, respond, probe, fetchImpl, fetchImpl, fetchImpl, fixture, fetchImpl, fetchImpl, fetchImpl
- **Imports:** node:assert/strict, node:test, node:crypto, node:fs, node:os, node:path, ../tools/voice-download.mjs
- **Inline audit comment:** added

### `tests/voice-flow.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 37,589 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: click, signal, setup, createFlow, allowed, segmentedTurn, steps, makeFlow
- **Imports:** node:assert/strict, node:test, ../src/actions.mjs, ../desktop/duplex.mjs, ../desktop/voice-flow.mjs
- **Inline audit comment:** added

### `tests/voice-input-guard.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,842 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: speak, review, interrupt
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../desktop/control.mjs, ../desktop/macos.mjs, ../desktop/incremental.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/voice-install.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 16,090 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: exec, exec, fetchImpl
- **Imports:** node:test, node:assert/strict, node:crypto, node:fs, node:os, node:path, ../desktop/speech.mjs, ../tools/voice-install.mjs
- **Inline audit comment:** added

### `tests/voice-intent.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 6,988 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../desktop/voice-intent.mjs
- **Inline audit comment:** added

### `tests/voice-interrupt.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 28,279 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, approve, isEcho, onset, active
- **Imports:** node:assert/strict, node:test, node:timers/promises, ../desktop/ptt.mjs, ../desktop/tts.mjs, ../ui/ptt.mjs, ../desktop/global-ptt.mjs, ../desktop/duplex.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tests/voice-retry-transcript.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,205 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: loadLanguage, restore, send
- **Imports:** node:assert/strict, node:test, node:fs, node:timers/promises, ../desktop/duplex.mjs
- **Inline audit comment:** added

### `tests/voice-test.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 6,046 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: harness
- **Imports:** node:assert/strict, node:test, ../desktop/duplex.mjs, ../src/voice-test.mjs
- **Inline audit comment:** added

### `tests/voice-trial.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,650 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: profile
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../tools/voice-trial.mjs
- **Inline audit comment:** added

### `tests/walkthrough.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 51,669 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: deferred, makeFixtureWorld, rect, observeState, inspectWorld, makeWalkthroughSession, makeImage, nativeSteps, highlight
- **Imports:** node:test, node:assert/strict, node:fs/promises, node:crypto, ../src/actions.mjs, ../desktop/window-policy.mjs, ../src/session.mjs, ../desktop/control.mjs, ../desktop/capture.mjs, ../desktop/virtual-pointer.mjs, ../desktop/native-route.mjs, ../desktop/text-model.mjs
- **Inline audit comment:** added

### `tests/wayland.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 48,765 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeVariant, FakeGLib, FakeGio, DBusCallFlags, DBusSignalFlags, FakeBus, Params; callables: createFakePortalProcess, defaultAuthResult
- **Imports:** node:test, node:assert/strict, node:events, node:stream, node:child_process, node:module, ../desktop/control.mjs, ../desktop/capture.mjs, ../desktop/wayland.mjs, node:readline, node:readline, node:readline
- **Inline audit comment:** added

### `tests/window-layout.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,806 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: scope, setup
- **Imports:** node:test, node:assert/strict, ../desktop/window-layout.mjs
- **Inline audit comment:** added

### `tests/window-policy.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 6,126 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: unavailable
- **Imports:** node:test, node:assert/strict, ../desktop/window-policy.mjs
- **Inline audit comment:** added

### `tests/window-share.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,942 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: setup, image, preview
- **Imports:** node:test, node:assert/strict, ../desktop/window-share.mjs
- **Inline audit comment:** added

### `tests/windows-input-verifier.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 38,379 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeFakeVerifierApi, makeRef, nodeOf, isSensitiveNode, makeEditNode, auth, mkState
- **Imports:** node:test, node:assert/strict, ../desktop/ax-windows.mjs, ../desktop/windows-input-verifier.mjs
- **Inline audit comment:** added

### `tests/windows.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 30,534 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: position, fixture, assertFocus
- **Imports:** node:test, node:assert/strict, ../desktop/windows.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/workflow-suggestions.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,048 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: record, run
- **Imports:** node:test, node:assert/strict, ../src/workflows.mjs, ../src/actions.mjs, ../src/session.mjs, ../desktop/goal-check.mjs
- **Inline audit comment:** added

### `tests/workflows.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 55,362 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeTempDir, makeAxObservation
- **Imports:** node:test, node:assert/strict, node:fs, node:path, node:os, ../src/actions.mjs, ../src/safety-floor.mjs, ../src/session.mjs, ../src/workflows.mjs, ../desktop/ax.mjs, ../desktop/vision.mjs, ../desktop/workflows.mjs
- **Inline audit comment:** added

### `tests/workspace.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 4,694 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: spoken
- **Imports:** node:test, node:assert/strict, ../src/viewport.mjs, ../src/actions.mjs, ../src/local.mjs, ../src/session.mjs, ../desktop/ocr.mjs
- **Inline audit comment:** added

### `tests/ws-hub-transport.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,813 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWebSocket; callables: setup
- **Imports:** node:test, node:assert/strict, ../desktop/chat-vision.mjs
- **Inline audit comment:** added

### `tests/x11-driver.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 8,559 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: fixture, assertFocus
- **Imports:** node:test, node:assert/strict, ../desktop/x11.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tests/x11.test.mjs`
- **Type:** test / benchmark (.mjs); **size:** 5,961 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: resolve
- **Imports:** node:test, node:assert/strict, node:child_process, node:module, ../desktop/x11.mjs, node:assert/strict, node:module, ./desktop/x11.mjs, ./desktop/control.mjs
- **Inline audit comment:** added

### `tools/ax-test-helpers.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,468 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: makeFakeAxApi, makeRef
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/background-ax/main.swift`
- **Type:** source code / markup (.swift); **size:** 10,969 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: Counter; callables: observe, increment, startTarget, attribute, findButton, send, fail, focused, typeLocal, finish …
- **Imports:** AppKit, ApplicationServices
- **Inline audit comment:** added

### `tools/background-ax/README.md`
- **Type:** documentation (.md); **size:** 2,837 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tools/background-ax/run.sh`
- **Type:** source code / markup (.sh); **size:** 254 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/background-browser-electron-runner.mjs`
- **Type:** source code / markup (.mjs); **size:** 29,084 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: htmlPage, startFixtureServers, val, createForegroundEditorWindow, runChecks, typingPromise, runApproved
- **Imports:** node:assert/strict, node:http, node:events, electron, ../desktop/background-browser.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tools/benchmark-browser-results.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,819 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: summarize, relative, offsets
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/benchmark-browser-shared.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,363 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: xdo, privateDisplay, observeAudio, listen, injectAudio, at, installAudio, readWave, launchAgent
- **Imports:** node:module, playwright-core, ./voice-trial.mjs, node:child_process, node:fs/promises
- **Inline audit comment:** added

### `tools/benchmark-browser-targets.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,034 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: expectedSteps, link, prepareTodos, allowResources, watchBrowser, prepareBrowser, openBrowser, measure, verifyDestination, browserEvents
- **Imports:** node:fs/promises, node:path, playwright-core
- **Inline audit comment:** added

### `tools/benchmark-browser-video.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,804 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: record, done, finish
- **Imports:** node:child_process, node:util, node:path
- **Inline audit comment:** added

### `tools/benchmark-browser.mjs`
- **Type:** source code / markup (.mjs); **size:** 15,519 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: stage, check, run, launchDesktop, disturb, waitForTiming, review, trial
- **Imports:** node:fs/promises, node:os, node:path, ../src/actions.mjs, ./benchmark-browser-results.mjs, ./voice-trial.mjs, node:util, ./benchmark-browser-targets.mjs, ./benchmark-browser-shared.mjs, ./benchmark-browser-video.mjs
- **Inline audit comment:** added

### `tools/benchmark-deepseek-input.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,383 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: run, send, median
- **Imports:** node:fs/promises, node:util, ../desktop/config.mjs, ../desktop/deepseek-vision.mjs, ../desktop/text-model.mjs, ../desktop/ocr.mjs
- **Inline audit comment:** added

### `tools/benchmark-ocr.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,336 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: ms, measure
- **Imports:** node:fs, ../desktop/ocr.mjs, node:assert/strict
- **Inline audit comment:** added

### `tools/benchmark-speech.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,865 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: pcmMs, decodeFile, makeRunner, run, createSpeech, compareSpeech
- **Imports:** node:child_process, node:fs, node:path, node:url, ../desktop/speech.mjs
- **Inline audit comment:** added

### `tools/benchmark-streaming.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,944 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: packet, run, stamp, send, plan, median
- **Imports:** node:assert/strict, node:timers/promises, ../desktop/deepseek-vision.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tools/benchmark-suite.mjs`
- **Type:** source code / markup (.mjs); **size:** 107,410 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: MockAxWorker, MockWorker; callables: round2, nearestRankPercentile, summarizeLatency, safeExec, collectEnvironment, tryImportOptional, readWavPcm16Mono, synthesizeMacPcm16k, pickTtsVoice, windowsTtsVoices …
- **Imports:** node:child_process, node:fs, node:os, node:path, node:url, ../src/session.mjs, ../src/actions.mjs, ../src/fast.mjs, ../src/safety-floor.mjs, ../desktop/control.mjs, ../desktop/ax.mjs, ../desktop/ax-macos.mjs
- **Inline audit comment:** added

### `tools/benchmark-voice-desktop.mjs`
- **Type:** source code / markup (.mjs); **size:** 18,170 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: check, makeFixture, readFixture, hitsMatch, eligibleTime, approve, trial, finish, relative
- **Imports:** ./benchmark-browser-shared.mjs, node:fs/promises, node:os, node:path, node:util, ./launch-practice.mjs, ./voice-trial.mjs, ../src/actions.mjs
- **Inline audit comment:** added

### `tools/benchmark-x11.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,251 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, id, now, waitPhase, trial, elapsed, stats, percentile
- **Imports:** node:child_process, node:fs/promises, node:module, node:os, node:path, playwright-core, ./launch-practice.mjs
- **Inline audit comment:** added

### `tools/benchmark.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,445 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, ../desktop/config.mjs, ../desktop/vision.mjs, ../desktop/ocr.mjs, ../desktop/text-model.mjs
- **Inline audit comment:** added

### `tools/build-demo.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,712 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: bundle
- **Imports:** ./field-guide.mjs, esbuild, node:fs/promises, node:crypto
- **Inline audit comment:** added

### `tools/build-installers.mjs`
- **Type:** source code / markup (.mjs); **size:** 16,324 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: parseBuildArgs, macRuntime, developerIdentities, runCli, exec, write, copy, deliver, smoke, buildMac …
- **Imports:** node:child_process, node:fs, node:path, node:os, node:url, ../desktop/speech.mjs, ./stage-app.mjs, @electron/get, koffi, node:module, node:path, ./desktop/speech.mjs
- **Inline audit comment:** added

### `tools/check-ax.mjs`
- **Type:** source code / markup (.mjs); **size:** 34,963 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: FakeWorker; callables: parseArgs, percentile, findPidByName, readAppVersion, runSyntheticSuite, makeRef, makeRef, probeLiveApp, main
- **Imports:** node:child_process, node:events, node:fs, ../desktop/ax.mjs, ../desktop/ax-macos.mjs, ../desktop/ax-linux.mjs, ../desktop/ax-windows.mjs, ../desktop/native-route.mjs, ../desktop/config.mjs, ./ax-test-helpers.mjs
- **Inline audit comment:** added

### `tools/check-background-browser.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,255 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: runElectronBackgroundBrowserCheck
- **Imports:** node:child_process, node:fs/promises, node:module, node:os, node:path, node:url, node:util
- **Inline audit comment:** added

### `tools/check-desktop.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,719 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: $, take, wait, submit, shortcuts
- **Imports:** ./launch-practice.mjs, playwright-core, node:path, node:fs/promises, node:os, node:assert/strict, node:module
- **Inline audit comment:** added

### `tools/check-dual-brain.mjs`
- **Type:** source code / markup (.mjs); **size:** 27,745 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: imageReply, streamImage, part, holdUntilCancelled, $, boot, reset, allowCanvasInput, waitPhase, capture …
- **Imports:** node:assert/strict, node:crypto, node:http, node:fs/promises, node:module, node:os, node:path, node:timers/promises, playwright-core, ./launch-practice.mjs, ./voice-trial.mjs
- **Inline audit comment:** added

### `tools/check-incremental-ui.mjs`
- **Type:** source code / markup (.mjs); **size:** 170,253 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: checkIncrementalUI, listMicrophones, openMic, endMic, speechSnapshot, $, emit, desktopOptions, screenshot, noteInView …
- **Imports:** node:crypto, node:path, node:url, ../desktop/walkthrough.mjs, node:assert/strict, ../desktop/doctor.mjs, ../desktop/speech-packs.mjs, ./launch-practice.mjs, /ui/overlay.mjs, /src/session.mjs
- **Inline audit comment:** added

### `tools/check-moon.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,018 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: $, other, shot, command
- **Imports:** node:assert/strict, playwright-core, ./launch-practice.mjs, node:fs/promises, node:os, node:path, node:module
- **Inline audit comment:** added

### `tools/check-pointing-x11.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,852 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: wait, getFocusToken, resolvePid, getConfig, center, aim, run
- **Imports:** node:assert/strict, node:child_process, node:readline, node:timers/promises, ../desktop/ax.mjs, ../desktop/native-route.mjs, ../desktop/control.mjs, ../desktop/control-numbers.mjs, ../desktop/ptt.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `tools/check-recovery-ui.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,407 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:assert/strict, playwright-core, ./demo.mjs
- **Inline audit comment:** added

### `tools/check-setup.mjs`
- **Type:** source code / markup (.mjs); **size:** 37,410 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: launch, $, boot, testLocal, remoteSave
- **Imports:** playwright-core, node:path, node:fs/promises, node:os, node:assert/strict, node:module
- **Inline audit comment:** added

### `tools/check-single-brain.mjs`
- **Type:** source code / markup (.mjs); **size:** 16,245 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: check, meterAudio, sync, observe, addAudioMetrics, fixture, run, $, boot, at
- **Imports:** node:http, node:module, node:fs/promises, node:os, node:path, node:util, playwright-core, ./launch-practice.mjs, ./voice-trial.mjs, ../desktop/voice-intent.mjs
- **Inline audit comment:** added

### `tools/check-ui.mjs`
- **Type:** source code / markup (.mjs); **size:** 8,595 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: checkLayout, $, wait, focusedId, checkSpanishDemo, $
- **Imports:** playwright-core, ./demo.mjs, ./check-incremental-ui.mjs, node:events, node:fs, node:path, node:url, node:assert/strict, /ui/ink.mjs
- **Inline audit comment:** added

### `tools/check-windows-input-verifier.mjs`
- **Type:** source code / markup (.mjs); **size:** 33,933 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Win32Fg, EdgeWin32; callables: sleep, enablePerMonitorDpi, wrapApiWithReadCounter, inspectFocusedRaw, runWinFormsProbe, waitAck, send, b64, runEdgeCasesProbe, waitAck …
- **Imports:** node:child_process, node:fs, node:module, node:os, node:path, ../desktop/ax-windows.mjs, ../desktop/windows-input-verifier.mjs, node:fs
- **Inline audit comment:** added

### `tools/check-x11.mjs`
- **Type:** source code / markup (.mjs); **size:** 10,954 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, take, point, submit, wait, bar, target
- **Imports:** node:child_process, node:fs/promises, node:os, node:path, node:module, playwright-core, ./launch-practice.mjs, node:assert/strict
- **Inline audit comment:** added

### `tools/demo-native.mjs`
- **Type:** source code / markup (.mjs); **size:** 9,167 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: x, idle, event, stop, $, focus, verify, submit, approve
- **Imports:** ./field-guide.mjs, node:assert/strict, node:child_process, node:events, node:fs/promises, node:module, node:os, node:path, node:url, playwright-core, ./launch-practice.mjs
- **Inline audit comment:** added

### `tools/demo-workflow.mjs`
- **Type:** source code / markup (.mjs); **size:** 13,926 bytes
- **Role:** Workflow, task queue, history, memory or action-state persistence.
- **Declarations:** callables: run, pause, phaseWait, startRecord, log, stopRecord, $, create, caption, focus …
- **Imports:** node:child_process, node:fs/promises, node:events, node:url, node:os, node:path, node:module, playwright-core, ./launch-practice.mjs, node:assert/strict
- **Inline audit comment:** added

### `tools/demo.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,068 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: start
- **Imports:** node:http, node:fs/promises, node:url, node:path
- **Inline audit comment:** added

### `tools/doctor.mjs`
- **Type:** source code / markup (.mjs); **size:** 920 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:path, node:url, ../desktop/config.mjs, ../desktop/doctor.mjs
- **Inline audit comment:** added

### `tools/field-guide.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,508 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: fieldGuide
- **Imports:** node:fs/promises
- **Inline audit comment:** added

### `tools/fixtures/captions-walkthrough.html`
- **Type:** test / benchmark (.html); **size:** 6,118 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/captions-walkthrough.js`
- **Type:** test / benchmark (.js); **size:** 7,509 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: $, applyCopy, normalizedRect, render, setAnimation
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/decision.html`
- **Type:** test / benchmark (.html); **size:** 2,260 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/decision.js`
- **Type:** test / benchmark (.js); **size:** 618 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/quotes.html`
- **Type:** test / benchmark (.html); **size:** 2,008 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/schedule.html`
- **Type:** test / benchmark (.html); **size:** 1,921 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/studio.html`
- **Type:** test / benchmark (.html); **size:** 1,832 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/studio.js`
- **Type:** test / benchmark (.js); **size:** 661 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/fixtures/workspace.html`
- **Type:** test / benchmark (.html); **size:** 1,017 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/icons.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,789 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** playwright-core, node:fs/promises
- **Inline audit comment:** added

### `tools/internal-decisions.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,038 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: internalDecisions, jev
- **Imports:** ../desktop/decision-provider.mjs, ../desktop/jev-decision.mjs
- **Inline audit comment:** added

### `tools/launch-practice.mjs`
- **Type:** source code / markup (.mjs); **size:** 713 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: openPractice
- **Imports:** none detected
- **Inline audit comment:** added

### `tools/licenses/Apache-2.0.txt`
- **Type:** documentation (.txt); **size:** 11,358 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tools/notarize-mac.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,188 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: exec, notary, notarize
- **Imports:** node:child_process, node:fs, node:path, node:util, ./stage-app.mjs
- **Inline audit comment:** added

### `tools/package-desktop.mjs`
- **Type:** source code / markup (.mjs); **size:** 14,987 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: appImageFilename, parsePackageArgs, renderAppRun, renderDesktopEntry, findExecutable, populateAppDir, verifyAppDir, checkFile, packAppImage, runCli …
- **Imports:** node:child_process, node:fs, node:path, node:os, node:url, ../desktop/speech.mjs, ./stage-app.mjs, koffi, node:module, node:path, ./desktop/speech.mjs
- **Inline audit comment:** added

### `tools/release-manifest.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,972 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: releaseAssetNames, renderHomebrewCask, verifySidecar, buildReleaseManifest, isMain
- **Imports:** node:fs, node:path, node:fs, node:url, ./stage-app.mjs
- **Inline audit comment:** added

### `tools/stage-app.mjs`
- **Type:** source code / markup (.mjs); **size:** 11,802 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** callables: read, sha256, sha256FileSync, collectBundledVoiceFiles, verifyElectron, copy, stageApp, add, include, addVoiceFile
- **Imports:** node:child_process, node:crypto, node:fs, node:os, node:path, node:url, ../desktop/speech.mjs, ./voice-install.mjs
- **Inline audit comment:** added

### `tools/voice-download.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,051 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceSourceError, TransientFailure; callables: voiceArchiveUrl, secureURL, voiceSources, fetchArchive, responseSize, probeSource, onAbort, rankSources, rate, resolveVoiceSources …
- **Imports:** node:crypto, node:timers/promises, node:fs/promises
- **Inline audit comment:** added

### `tools/voice-install.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,132 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: parseVoiceInstallArgs, installVoice, isMain
- **Imports:** node:fs, ./voice-download.mjs, node:url, ../desktop/speech-packs.mjs
- **Inline audit comment:** added

### `tools/voice-trial.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,217 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: voiceProfile, voiceEnvironment
- **Imports:** node:fs, node:util, ../desktop/config.mjs, ../desktop/valen-decision.mjs
- **Inline audit comment:** added

### `tools/windows.nsi`
- **Type:** other project file (.nsi); **size:** 2,691 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ui/activity.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,876 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: $, time, showReport, number, row, name
- **Imports:** ./language.mjs
- **Inline audit comment:** added

### `ui/app.mjs`
- **Type:** source code / markup (.mjs); **size:** 200,315 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: $, readSavedVoiceTriggerMode, saveVoiceTriggerMode, resolveApprovalTier, readSavedMicDeviceId, saveMicDeviceId, readLocalWorkflows, writeLocalWorkflows, resolveLocalCanvasStep, triggerLocalWorkflow …
- **Imports:** ./studio.mjs, ../src/openai-models.mjs, ../src/key-detect.mjs, ./poster-file.mjs, ./language.mjs, ../src/actions.mjs, ../src/live-paused.mjs, ../src/session.mjs, ../src/workflows.mjs, ../src/background-browser.mjs, ./activity.mjs, ./icons.mjs
- **Inline audit comment:** added

### `ui/art.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,019 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: paint, rnd, fill, stroke, path, circle, ridge, fragment
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/audio-worklet.js`
- **Type:** source code / markup (.js); **size:** 591 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: Microphone
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/desktop-trial.mjs`
- **Type:** source code / markup (.mjs); **size:** 25,813 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: $, trialExampleCommand, isPermissionErrorMessage, isTargetAreaErrorMessage, permissionRecoverySteps, createDesktopTrial, isActive, isFloating, setStatus, showUnsupported …
- **Imports:** ./language.mjs, ../src/local.mjs, ../src/session.mjs
- **Inline audit comment:** added

### `ui/icons.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,459 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: icons
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/index.html`
- **Type:** source code / markup (.html); **size:** 61,372 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/ink.css`
- **Type:** source code / markup (.css); **size:** 3,815 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/ink.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,956 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: item, ink, head
- **Imports:** ./language.mjs
- **Inline audit comment:** added

### `ui/lab.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,100 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: byId, setTitle, setStar, theme, anchors, canvasControls, bounds, setupLab, cancelLab, perform …
- **Imports:** ./language.mjs, ./art.mjs, ../src/actions.mjs, ../src/canvas-state.mjs, ./ink.mjs
- **Inline audit comment:** added

### `ui/language.mjs`
- **Type:** source code / markup (.mjs); **size:** 227,547 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: pick, probeMessage, connectionMessage, translateSpanish, t, localize
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/launch.mjs`
- **Type:** source code / markup (.mjs); **size:** 92,035 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: openKeylessTrial, $, hasValidCustomBaseUrl, formatCodexAssetMeta, formatCodexProgress, confirmCodexLogin, codexPrepareErrorMessage, preferredBrain, askPolicyPreference, preferredAskPolicy …
- **Imports:** ./language.mjs, ./desktop-trial.mjs, ./mac-start.mjs, ../src/session.mjs, ../src/voice-test.mjs, ../src/openai-models.mjs, ../src/key-detect.mjs, ../src/safety-floor.mjs, ./art.mjs, ./media.mjs
- **Inline audit comment:** added

### `ui/live-audio.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,147 bytes
- **Role:** Audio processing, echo/noise handling or speech output.
- **Declarations:** types/classes: LiveAudioPlayer; callables: decodePcm16Base64
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/mac-start.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,105 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: $, createMacStart, shortcut, finished, start, notice, check, request, display, finish …
- **Imports:** ../src/shortcuts.mjs, ./language.mjs, ./art.mjs
- **Inline audit comment:** added

### `ui/media.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,256 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: stopTracks, normalizeDeviceId, audioConstraints, isUnavailableDeviceError, listMicrophones, endMic, openMic
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/moon-art.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,008 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/overlay.html`
- **Type:** source code / markup (.html); **size:** 706 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/overlay.mjs`
- **Type:** source code / markup (.mjs); **size:** 6,339 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: clearVirtualPointer, positionPointer, clampNorm, ensureNumbersLayer, clearControlNumbers, renderControlNumbers, applyOverlayAction
- **Imports:** ./ink.mjs
- **Inline audit comment:** added

### `ui/poster-file.mjs`
- **Type:** source code / markup (.mjs); **size:** 2,520 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: posterDocument, item, image, downloadPoster
- **Imports:** ./moon-art.mjs
- **Inline audit comment:** added

### `ui/ptt.mjs`
- **Type:** source code / markup (.mjs); **size:** 3,486 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: createPttController, clearWatchdog, setState, armWatchdog, start, release, cancel, handlePointerMove
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/ripple.mjs`
- **Type:** source code / markup (.mjs); **size:** 7,994 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: makeScore, pair, hz, noise, fade, add, note, kick, clap, hat …
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/select.html`
- **Type:** source code / markup (.html); **size:** 800 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/select.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,979 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: pick, point, draw
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/studio.css`
- **Type:** source code / markup (.css); **size:** 12,493 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/studio.mjs`
- **Type:** source code / markup (.mjs); **size:** 20,199 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: initial, seating, dayNumber, posterDate, poster, music, studioPlan, instrument, installStudio, tr …
- **Imports:** ./ripple.mjs, ./moon-art.mjs
- **Inline audit comment:** added

### `ui/style.css`
- **Type:** source code / markup (.css); **size:** 56,980 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `ui/window-preview.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,547 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: openWindowPreview, t, request, add, run, point, clamp
- **Imports:** none detected
- **Inline audit comment:** added
