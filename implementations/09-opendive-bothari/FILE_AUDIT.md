# File-by-file audit — Opendive (BOT-HARI-01)

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **234**
- Source/config files annotated: **189**
- Source snapshot bytes before comments: **13,438,235**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.env.example`
- **Type:** build / runtime configuration (.example); **size:** 2,309 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/CODEOWNERS`
- **Type:** CI / repository automation ([no extension]); **size:** 65 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/ISSUE_TEMPLATE/bug_report.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,338 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/config.yml`
- **Type:** CI / repository automation (.yml); **size:** 638 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/feature_request.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,380 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/PULL_REQUEST_TEMPLATE.md`
- **Type:** CI / repository automation (.md); **size:** 846 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 269 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/mobile.yml`
- **Type:** CI / repository automation (.yml); **size:** 3,396 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/pages.yml`
- **Type:** CI / repository automation (.yml); **size:** 691 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 10,486 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 274 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `build/icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 33,258 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CHANGELOG.md`
- **Type:** documentation (.md); **size:** 39,880 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CODE_OF_CONDUCT.md`
- **Type:** documentation (.md); **size:** 5,591 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 9,952 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/BENCHMARKS.md`
- **Type:** documentation (.md); **size:** 28,791 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo-script.md`
- **Type:** documentation (.md); **size:** 6,388 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive-demo.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 320,624 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive-demo.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 4,099,585 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive-excalidraw-demo.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 135,290 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/demo/opendive-excalidraw-demo.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 961,988 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/linux.md`
- **Type:** documentation (.md); **size:** 21,747 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/PINNED_TESTERS.md`
- **Type:** documentation (.md); **size:** 2,747 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/PLAN-v0.3.0.md`
- **Type:** documentation (.md); **size:** 4,761 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/PLAN.md`
- **Type:** documentation (.md); **size:** 7,201 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/providers.md`
- **Type:** documentation (.md); **size:** 30,465 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/RELEASE_CHECKLIST.md`
- **Type:** documentation (.md); **size:** 2,206 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/security.md`
- **Type:** documentation (.md); **size:** 31,244 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/SIGNING.md`
- **Type:** documentation (.md); **size:** 7,465 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 1,068 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/androidApp/build.gradle.kts`
- **Type:** source code / markup (.kts); **size:** 1,509 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/debug/AndroidManifest.xml`
- **Type:** source code / markup (.xml); **size:** 388 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/debug/kotlin/inc/fun/opendive/DebugInjectReceiver.kt`
- **Type:** source code / markup (.kt); **size:** 686 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: DebugInjectReceiver; callables: onReceive
- **Imports:** android.content.BroadcastReceiver, android.content.Context, android.content.Intent, android.util.Log
- **Inline audit comment:** added

### `mobile/androidApp/src/main/AndroidManifest.xml`
- **Type:** source code / markup (.xml); **size:** 3,166 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/CommandExecutor.kt`
- **Type:** source code / markup (.kt); **size:** 11,111 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: CommandExecutor; callables: CommandExecutor, reset, execute, move, click, dragStart, dragEnd, scroll, press, hotkey …
- **Imports:** android.accessibilityservice.AccessibilityService, android.view.WindowManager, inc.`fun`.opendive.commands.Axis, inc.`fun`.opendive.commands.ExecuteResult, inc.`fun`.opendive.commands.WireCommand, inc.`fun`.opendive.model.CommandStatus, kotlinx.coroutines.delay, kotlinx.coroutines.suspendCancellableCoroutine, kotlin.coroutines.resume
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/ControlsWait.kt`
- **Type:** source code / markup (.kt); **size:** 770 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: ControlsWait, class; callables: ControlsWait, begin, advance
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/CursorIdle.kt`
- **Type:** source code / markup (.kt); **size:** 1,393 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: CursorIdle; callables: reset, move, angle, ease
- **Imports:** kotlin.math.PI, kotlin.math.sin
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/LiveBackend.kt`
- **Type:** source code / markup (.kt); **size:** 23,499 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: LiveTool, LiveToolCall, LiveEvent, UserTranscript, AgentText, AgentAudio, ToolCall, ToolCancel …; callables: sendAudio, sendFrame, sendText, sendToolResult, nextCallId, parseArgs, base64, onOpen, onMessage, onMessage …
- **Imports:** android.util.Base64, android.util.Log, inc.`fun`.opendive.live.LiveProvider, okhttp3.OkHttpClient, okhttp3.Request, okhttp3.Response, okhttp3.WebSocket, okhttp3.WebSocketListener, org.json.JSONArray, org.json.JSONObject, java.net.URLEncoder, java.util.concurrent.TimeUnit
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/LiveCapture.kt`
- **Type:** source code / markup (.kt); **size:** 18,123 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: LiveFrame, LiveScreenCapture, Listener, LiveMic, LiveAudioPlayer, Chunk; callables: LiveFrame, LiveScreenCapture, onFrame, onStopped, onError, onStop, start, resize, captureSize, showDisplay …
- **Imports:** android.Manifest, android.annotation.SuppressLint, android.content.Context, android.content.Intent, android.content.pm.PackageManager, android.graphics.Bitmap, android.graphics.PixelFormat, android.graphics.Rect, android.hardware.display.DisplayManager, android.hardware.display.VirtualDisplay, android.media.AudioAttributes, android.media.AudioFormat
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/LiveSession.kt`
- **Type:** source code / markup (.kt); **size:** 17,406 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: LiveSession, SettleOptions; callables: LiveSession, start, onFrame, onStopped, onError, connect, handleFrame, streamFrame, frameGapMs, scheduleFrameSend …
- **Imports:** android.content.Intent, android.os.Handler, android.os.Looper, android.os.SystemClock, android.util.Log, inc.`fun`.opendive.live.LiveSelection, kotlinx.coroutines.CoroutineScope, kotlinx.coroutines.Dispatchers, kotlinx.coroutines.Job, kotlinx.coroutines.SupervisorJob, kotlinx.coroutines.cancel, kotlinx.coroutines.delay
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/LiveToolRunner.kt`
- **Type:** source code / markup (.kt); **size:** 29,632 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: LiveToolRunner, Cached, LineResult, ControlFact, LastRun; callables: LiveToolRunner, LastRun, removeEldestEntry, handle, runAct, runLine, tapAt, drag, exec, move …
- **Imports:** android.content.Intent, android.os.SystemClock, android.util.Log, inc.`fun`.opendive.commands.Axis, inc.`fun`.opendive.commands.WireCommand, inc.`fun`.opendive.live.LiveCommands, inc.`fun`.opendive.live.LiveLine, inc.`fun`.opendive.model.CommandStatus, kotlinx.coroutines.CancellationException, kotlinx.coroutines.delay, org.json.JSONArray, org.json.JSONObject
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/LiveTools.kt`
- **Type:** source code / markup (.kt); **size:** 8,995 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: liveTools
- **Imports:** org.json.JSONArray, org.json.JSONObject
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/MainActivity.kt`
- **Type:** source code / markup (.kt); **size:** 25,244 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: MainActivity, class, class; callables: onCreate, onSaveInstanceState, show, goBack, refresh, render, renderWelcome, renderProviders, providerField, beforeTextChanged …
- **Imports:** android.Manifest, android.app.AlertDialog, android.app.StatusBarManager, android.content.ActivityNotFoundException, android.content.ComponentName, android.content.ContentResolver, android.content.Intent, android.content.pm.ApplicationInfo, android.content.pm.PackageManager, android.graphics.Color, android.graphics.Typeface, android.graphics.drawable.Icon
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/ProviderStore.kt`
- **Type:** source code / markup (.kt); **size:** 4,792 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: ProviderStore; callables: key, encrypt, decrypt, readKey, storeKey, setGeminiKey, setOpenAiKey, saveSettings, keyFor, clearKeys
- **Imports:** android.content.Context, android.security.keystore.KeyGenParameterSpec, android.security.keystore.KeyProperties, android.util.Base64, inc.`fun`.opendive.live.LiveModels, inc.`fun`.opendive.live.LiveProvider, inc.`fun`.opendive.live.LiveSelection, inc.`fun`.opendive.live.ProviderPreference, inc.`fun`.opendive.live.resolveLiveSelection, java.security.KeyStore, javax.crypto.Cipher, javax.crypto.KeyGenerator
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/ScreenDiff.kt`
- **Type:** source code / markup (.kt); **size:** 2,150 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: GrayThumb, FrameDiff; callables: diff, changed
- **Imports:** kotlin.math.abs
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveAnnouncement.kt`
- **Type:** source code / markup (.kt); **size:** 4,629 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveAnnouncement, Dot; callables: SkydiveAnnouncement, dp, updateDrawState, showConnecting, onLayout, show, fadeOut, dismiss, onDetachedFromWindow
- **Imports:** android.animation.ValueAnimator, android.content.Context, android.graphics.Color, android.text.SpannableString, android.text.Spanned, android.text.TextPaint, android.text.TextUtils, android.text.style.CharacterStyle, android.view.Gravity, android.view.ViewGroup.LayoutParams.WRAP_CONTENT, android.view.animation.LinearInterpolator, android.widget.ImageView
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveBubble.kt`
- **Type:** source code / markup (.kt); **size:** 2,130 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveBubble; callables: SkydiveBubble, fit, onDraw
- **Imports:** android.graphics.Canvas, android.graphics.Paint, android.graphics.Typeface, android.graphics.drawable.ShapeDrawable, android.graphics.drawable.shapes.RectShape, android.graphics.drawable.shapes.Shape, kotlin.math.roundToInt
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveEditor.kt`
- **Type:** source code / markup (.kt); **size:** 7,355 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: sensitive, navigation, apply, mask
- **Imports:** android.os.Bundle, android.os.SystemClock, android.text.InputType, android.view.KeyEvent, android.view.accessibility.AccessibilityNodeInfo, android.view.inputmethod.EditorInfo, inc.`fun`.opendive.editor.EditorPolicy
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveForeground.kt`
- **Type:** source code / markup (.kt); **size:** 11,116 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveForeground; callables: onReceive, onBind, onStartCommand, onConfigurationChanged, currentBounds, currentDensity, onLiveReady, onLiveFrame, keyOf, observe …
- **Imports:** android.accessibilityservice.AccessibilityService, android.app.Notification, android.app.NotificationChannel, android.app.NotificationManager, android.app.PendingIntent, android.content.BroadcastReceiver, android.content.Context, android.content.Intent, android.content.IntentFilter, android.content.pm.ServiceInfo, android.content.res.Configuration, android.graphics.Rect
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveGesture.kt`
- **Type:** source code / markup (.kt); **size:** 5,713 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveGesture, Touch; callables: SkydiveGesture, send, clear, release, cancel, at, apply, dispatch, finish, onCompleted …
- **Imports:** android.accessibilityservice.AccessibilityService, android.accessibilityservice.GestureDescription, android.accessibilityservice.GestureDescription.StrokeDescription, android.graphics.Path, android.graphics.Rect, android.os.Handler, android.os.Looper, android.util.Log
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveInk.kt`
- **Type:** source code / markup (.kt); **size:** 5,176 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveInk; callables: SkydiveInk, clear, add, pen, caption, onDraw
- **Imports:** android.content.Context, android.graphics.*, android.text.Layout, android.text.StaticLayout, android.text.TextPaint, android.text.TextUtils, android.view.View, kotlin.math.ceil, kotlin.math.roundToInt
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveOverlays.kt`
- **Type:** source code / markup (.kt); **size:** 4,503 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveOverlays; callables: SkydiveOverlays, dp, layout, connected, dismissGreeting, announce, draw, clearInk, point, targetChanged …
- **Imports:** android.graphics.*, android.graphics.drawable.GradientDrawable, android.view.*, android.view.WindowManager.LayoutParams.*, android.widget.*, kotlin.math.roundToInt
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydivePointer.kt`
- **Type:** source code / markup (.kt); **size:** 8,597 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydivePointer; callables: SkydivePointer, onDraw, prepareBubble, connecting, greet, finishConnecting, dismissGreeting, targetChanged, stopIdle, onDetachedFromWindow …
- **Imports:** android.animation.ValueAnimator, android.content.Context, android.graphics.*, android.view.Gravity, android.view.View, android.view.ViewGroup.LayoutParams.WRAP_CONTENT, android.view.animation.PathInterpolator, android.widget.FrameLayout, android.widget.ImageView, kotlin.math.roundToInt
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveWindows.kt`
- **Type:** source code / markup (.kt); **size:** 12,031 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: SkydiveWindows, Binding, Target, Control; callables: onServiceConnected, onUnbind, onInterrupt, onAccessibilityEvent, dismissEndAlert, keepEndPill, matches, clearBinding, onCreateInputMethod, onStartInput …
- **Imports:** android.accessibilityservice.AccessibilityService, android.accessibilityservice.InputMethod, android.app.KeyguardManager, android.content.Intent, android.graphics.Rect, android.os.PowerManager, android.text.InputType, android.view.View, android.view.WindowManager, android.view.accessibility.AccessibilityEvent, android.view.accessibility.AccessibilityNodeInfo, android.view.accessibility.AccessibilityWindowInfo
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/StartTile.kt`
- **Type:** source code / markup (.kt); **size:** 309 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: StartTile; callables: onClick, launch
- **Imports:** android.service.quicksettings.TileService
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/StartWidget.kt`
- **Type:** source code / markup (.kt); **size:** 3,260 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: StartWidget; callables: sessionCompleted, takeOffer, requestPin, refresh, startIntent, views, onUpdate
- **Imports:** android.app.PendingIntent, android.appwidget.AppWidgetManager, android.appwidget.AppWidgetProvider, android.content.ComponentName, android.content.Context, android.content.Intent, android.content.SharedPreferences, android.util.Log, android.view.View, android.widget.RemoteViews
- **Inline audit comment:** added

### `mobile/androidApp/src/main/kotlin/inc/fun/opendive/Timing.kt`
- **Type:** source code / markup (.kt); **size:** 423 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/drawable/cursor.xml`
- **Type:** source code / markup (.xml); **size:** 431 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/drawable/ic_launcher.xml`
- **Type:** source code / markup (.xml); **size:** 394 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/drawable/notification_cursor.xml`
- **Type:** source code / markup (.xml); **size:** 334 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/layout/start_widget.xml`
- **Type:** source code / markup (.xml); **size:** 555 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/values/colors.xml`
- **Type:** source code / markup (.xml); **size:** 150 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/values/strings.xml`
- **Type:** source code / markup (.xml); **size:** 2,876 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/values/styles.xml`
- **Type:** source code / markup (.xml); **size:** 644 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/xml/accessibility.xml`
- **Type:** source code / markup (.xml); **size:** 574 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/xml/backup.xml`
- **Type:** source code / markup (.xml); **size:** 268 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/androidApp/src/main/res/xml/start_widget.xml`
- **Type:** source code / markup (.xml); **size:** 382 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/build.gradle.kts`
- **Type:** source code / markup (.kts); **size:** 234 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/docs/benchmark.md`
- **Type:** documentation (.md); **size:** 8,107 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/gradle.properties`
- **Type:** other project file (.properties); **size:** 100 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/gradle/wrapper/gradle-wrapper.jar`
- **Type:** binary / media / bundled asset (.jar); **size:** 48,462 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/gradle/wrapper/gradle-wrapper.properties`
- **Type:** other project file (.properties); **size:** 368 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/gradlew`
- **Type:** other project file ([no extension]); **size:** 8,656 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/gradlew.bat`
- **Type:** source code / markup (.bat); **size:** 2,848 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/README.md`
- **Type:** documentation (.md); **size:** 11,830 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `mobile/scripts/emulator-smoke.sh`
- **Type:** source code / markup (.sh); **size:** 1,866 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: dump_state, fail
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/scripts/release.sh`
- **Type:** source code / markup (.sh); **size:** 1,410 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/settings.gradle.kts`
- **Type:** source code / markup (.kts); **size:** 350 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/build.gradle.kts`
- **Type:** source code / markup (.kts); **size:** 969 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/androidMain/kotlin/inc/fun/opendive/editor/EditorPolicy.android.kt`
- **Type:** source code / markup (.kt); **size:** 464 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** callables: sensitive
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/commands/CommandEvents.kt`
- **Type:** source code / markup (.kt); **size:** 8,274 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: ExecuteResult, CommandEvents, Pending, Ready; callables: interrupt, receive, collect, deliver
- **Imports:** inc.`fun`.opendive.model.CommandResult, inc.`fun`.opendive.model.CommandStatus, kotlinx.coroutines.sync.Mutex, kotlinx.coroutines.sync.withLock
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/commands/CommandParser.kt`
- **Type:** source code / markup (.kt); **size:** 2,983 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: InvalidCommand, Decoded, Move, Click, Drag, Scroll, Key, Text; callables: parseLine, point
- **Imports:** inc.`fun`.opendive.model.FrameSize, inc.`fun`.opendive.model.Point
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/commands/Wire.kt`
- **Type:** source code / markup (.kt); **size:** 1,412 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: Axis, WireCommand, WireUpdate, WireEvent
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/editor/EditorPolicy.kt`
- **Type:** source code / markup (.kt); **size:** 350 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** callables: sensitive
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/live/LiveCommands.kt`
- **Type:** source code / markup (.kt); **size:** 10,207 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: LiveLine, Move, Tap, TapTarget, Drag, Scroll, Type, Press …; callables: parse, clean, unquote, tokens, nums, inGrid, parseLine
- **Imports:** kotlin.math.roundToInt
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/live/LiveProviders.kt`
- **Type:** source code / markup (.kt); **size:** 2,576 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: class, class, LiveSelection; callables: next, defaultFor, next, allowed, sanitize, resolveLiveProvider, resolveLiveSelection
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/model/Models.kt`
- **Type:** source code / markup (.kt); **size:** 933 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: Point, FrameSize, Frame, class, CommandResult, Target
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/session/TypedSession.kt`
- **Type:** source code / markup (.kt); **size:** 7,122 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: class, owns, TypedSession, Receipt; callables: answer, start, created, accepted, receiveCommands, labelUpdated, trackResult, sendResult, disconnect, stop …
- **Imports:** inc.`fun`.opendive.commands.CommandEvents, inc.`fun`.opendive.commands.WireEvent, inc.`fun`.opendive.model.CommandResult, kotlin.random.Random
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/targeting/NavigationPolicy.kt`
- **Type:** source code / markup (.kt); **size:** 1,119 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** callables: allows
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/voice/LiveAudioGate.kt`
- **Type:** source code / markup (.kt); **size:** 4,617 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: LiveAudioGate; callables: reset, push, rms16le
- **Imports:** kotlin.math.sqrt
- **Inline audit comment:** added

### `mobile/shared/src/commonMain/kotlin/inc/fun/opendive/voice/VoiceGate.kt`
- **Type:** source code / markup (.kt); **size:** 821 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceGate; callables: accept
- **Imports:** none detected
- **Inline audit comment:** added

### `mobile/shared/src/commonTest/kotlin/inc/fun/opendive/commands/CommandParserTest.kt`
- **Type:** source code / markup (.kt); **size:** 4,850 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: CommandParserTest
- **Imports:** inc.`fun`.opendive.model.FrameSize, inc.`fun`.opendive.model.Point, kotlin.test.Test, kotlin.test.assertEquals, kotlin.test.assertFailsWith, kotlin.test.assertTrue
- **Inline audit comment:** added

### `mobile/shared/src/commonTest/kotlin/inc/fun/opendive/live/LiveProvidersTest.kt`
- **Type:** source code / markup (.kt); **size:** 3,659 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: LiveProvidersTest, LiveCommandsTest; callables: one
- **Imports:** kotlin.test.Test, kotlin.test.assertEquals, kotlin.test.assertIs, kotlin.test.assertNotNull, kotlin.test.assertNull, kotlin.test.assertTrue
- **Inline audit comment:** added

### `mobile/shared/src/commonTest/kotlin/inc/fun/opendive/targeting/NavigationPolicyTest.kt`
- **Type:** source code / markup (.kt); **size:** 1,439 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: NavigationPolicyTest
- **Imports:** kotlin.test.Test, kotlin.test.assertFalse, kotlin.test.assertTrue
- **Inline audit comment:** added

### `mobile/shared/src/commonTest/kotlin/inc/fun/opendive/voice/LiveAudioGateTest.kt`
- **Type:** source code / markup (.kt); **size:** 2,043 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: LiveAudioGateTest; callables: speech, silence
- **Imports:** kotlin.test.Test, kotlin.test.assertEquals, kotlin.test.assertTrue
- **Inline audit comment:** added

### `mobile/shared/src/commonTest/kotlin/inc/fun/opendive/voice/VoiceGateTest.kt`
- **Type:** source code / markup (.kt); **size:** 781 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceGateTest
- **Imports:** kotlin.test.Test, kotlin.test.assertFalse, kotlin.test.assertTrue
- **Inline audit comment:** added

### `native/linux/atspi_find.py`
- **Type:** source code / markup (.py); **size:** 34,803 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: words, name_matches, state_set, has_state, node_path, node_pid, node_role, node_name, node_extents, control_token …
- **Imports:** hashlib, json, os, re, sys, gi, gi.repository, Xlib
- **Inline audit comment:** added

### `native/macos/opendive-input.js`
- **Type:** source code / markup (.js); **size:** 4,981 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: run, postMouse, buttonCodes, postKey
- **Imports:** Cocoa, CoreGraphics
- **Inline audit comment:** added

### `native/windows/opendive-input.ps1`
- **Type:** source code / markup (.ps1); **size:** 9,785 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: Decode-Command, Move-Pointer, Send-Mouse, Key-Vk, Invoke-CommandObject, Handle-Payload
- **Imports:** none detected
- **Inline audit comment:** added

### `package-lock.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 199,584 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 4,571 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `README.md`
- **Type:** documentation (.md); **size:** 53,313 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/bench-live.mjs`
- **Type:** source code / markup (.mjs); **size:** 12,334 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: usage, parseArgs, distUrl, expandHome, record, percentile, latencyStats, bench, parseLog
- **Imports:** node:fs, node:path, node:url, node:perf_hooks
- **Inline audit comment:** added

### `scripts/bench-nonlive.mjs`
- **Type:** source code / markup (.mjs); **size:** 15,924 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: SimulatedFrames, AdaptiveScriptedActor; callables: usage, parseArgs, distUrl, makeFrame, percentile, stats, sleep, sseChunk, startMockGateway, benchActorRequest …
- **Imports:** node:child_process, node:fs, node:http, node:os, node:path, node:url, node:perf_hooks
- **Inline audit comment:** added

### `scripts/bench-smoke.mjs`
- **Type:** source code / markup (.mjs); **size:** 5,324 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: distUrl, bench
- **Imports:** node:fs, node:path, node:url, node:perf_hooks
- **Inline audit comment:** added

### `scripts/bench-tasks.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 3,639 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/clean.mjs`
- **Type:** source code / markup (.mjs); **size:** 287 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:path, node:url
- **Inline audit comment:** added

### `scripts/make-demo-clips.sh`
- **Type:** source code / markup (.sh); **size:** 554 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: say
- **Imports:** none detected
- **Inline audit comment:** added

### `scripts/postbuild.mjs`
- **Type:** source code / markup (.mjs); **size:** 534 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:fs, node:path, node:url
- **Inline audit comment:** added

### `scripts/release-checksums.mjs`
- **Type:** source code / markup (.mjs); **size:** 4,200 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: sha256File, listChecksumTargets, formatChecksums, parseChecksumManifest, generateChecksums, verifyChecksums, usage, main
- **Imports:** node:crypto, node:fs, node:path, node:url
- **Inline audit comment:** added

### `scripts/start.mjs`
- **Type:** source code / markup (.mjs); **size:** 1,201 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: launchPlan
- **Imports:** node:child_process, node:module, node:url
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 18,380 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/.nojekyll`
- **Type:** other project file ([no extension]); **size:** 0 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/main.js`
- **Type:** source code / markup (.js); **size:** 15,530 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: $, $$, wait, updateScroll, setNav, clamp, targetGeometry, placeCursor, placeHalo, showAnnotation …
- **Imports:** none detected
- **Inline audit comment:** added

### `site/assets/og-card.png`
- **Type:** binary / media / bundled asset (.png); **size:** 36,877 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/og-card.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 3,822 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/assets/styles.css`
- **Type:** source code / markup (.css); **size:** 19,422 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/demo/opendive-demo.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 320,624 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/demo/opendive-demo.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 4,099,585 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/demo/opendive-excalidraw-demo.jpg`
- **Type:** binary / media / bundled asset (.jpg); **size:** 135,290 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/demo/opendive-excalidraw-demo.mp4`
- **Type:** binary / media / bundled asset (.mp4); **size:** 961,988 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/favicon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 348 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/index.html`
- **Type:** source code / markup (.html); **size:** 24,254 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/robots.txt`
- **Type:** documentation (.txt); **size:** 84 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `site/sitemap.xml`
- **Type:** source code / markup (.xml); **size:** 472 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `site/skydive-alternative/index.html`
- **Type:** source code / markup (.html); **size:** 12,946 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/cli.ts`
- **Type:** source code / markup (.ts); **size:** 28,527 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** callables: safeError, parseArgs, which, runCmd, ask, cmdDoctor, line, openLivePortal, cmdPortalCapture, cmdRun …
- **Imports:** node:child_process, node:fs, node:path, node:readline, ./config, ./core/logger, ./core/stopRequest, ./core/controlMode, ./core/localModel, ./core/scrub, ./core/frames, ./core/session
- **Inline audit comment:** added

### `src/config.ts`
- **Type:** source code / markup (.ts); **size:** 18,210 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: findRepoRoot, loadDotEnv, normalizeLocalLiveUrl, selectLiveProvider, numberEnv, boolEnv, imageDetailEnv, whisperServerCandidates, loadConfig, existsFile …
- **Imports:** node:fs, node:os, node:path, ./core/controlMode, ./core/theme
- **Inline audit comment:** added

### `src/core/atspiBridge.ts`
- **Type:** source code / markup (.ts); **size:** 13,860 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AtspiBridgeError, JsonLineDecoder, AtspiBridge; callables: bridgeRestartDelay, isCurrent, cleanup, settleError, onAbort
- **Imports:** node:child_process, ./scrub
- **Inline audit comment:** added

### `src/core/atspiReviewCache.ts`
- **Type:** source code / markup (.ts); **size:** 6,478 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: normalizeBoxes, createCoordinateReviewCache, freshness, startFlight, waitForFlight
- **Imports:** ../types
- **Inline audit comment:** added

### `src/core/controlMode.ts`
- **Type:** source code / markup (.ts); **size:** 4,873 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: of, the; callables: normalizeControlMode, parseControlModeEnv, classifyAction, controlModeInfo, checkControlMode, modeAllowsSystemTools, modeAllowsVisibleInput
- **Imports:** ../types, ./policy
- **Inline audit comment:** added

### `src/core/decider.ts`
- **Type:** source code / markup (.ts); **size:** 19,433 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: LocalHeuristicDecider, StructuredLlmDecider, JevDecider; callables: fold, clampConfidence, localRisk, localCompletion, localAddressing, extractStrictJson, parseAnswerPayload, fetchWithTimeout, onAbort, onControllerAbort …
- **Imports:** ./policy
- **Inline audit comment:** added

### `src/core/discovery.ts`
- **Type:** source code / markup (.ts); **size:** 8,977 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: ollamaBaseUrl, ollamaCandidates, parseOllamaTags, pickOllamaModel, detectOllama, isLoopbackBase, detectEnvProviderHints
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/elementRef.ts`
- **Type:** source code / markup (.ts); **size:** 5,011 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: cleanToken, cleanName, finite, extractElementRef, verifyElementRef, freshRefFromMatch
- **Imports:** ../types
- **Inline audit comment:** added

### `src/core/frameDiff.ts`
- **Type:** source code / markup (.ts); **size:** 3,829 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: diffGray, roiDiff
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/frameGuard.ts`
- **Type:** source code / markup (.ts); **size:** 12,510 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: isPasswordField, validBox, geometryUsable, scaleFieldBox, mergeRects, planFrameRedaction, normalizeField, parseFocusedSnapshot, isReturnKey, returnNeedsConfirmation …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/frameMapping.ts`
- **Type:** source code / markup (.ts); **size:** 6,439 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: clampGrid, gridToScreen, screenToGrid, gridToStreamPixels, boxCenter, mapPair, decideFrameGate, verifyTargetPatches
- **Imports:** ./frameDiff
- **Inline audit comment:** added

### `src/core/frames.ts`
- **Type:** source code / markup (.ts); **size:** 1,744 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: StaticFrameProvider; callables: syntheticFrame
- **Imports:** node:child_process, ./scrub, ../types, ./session
- **Inline audit comment:** added

### `src/core/installHints.ts`
- **Type:** source code / markup (.ts); **size:** 6,972 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: parseOsRelease, createInstallContext, buildCommand, installHintFor, genericInstallHint
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/ipcTrust.ts`
- **Type:** source code / markup (.ts); **size:** 2,094 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: senderIs, isTrustedSenderId, isTrustedSender, senderIdOf
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/keyVault.ts`
- **Type:** source code / markup (.ts); **size:** 11,390 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: isWeakSafeStorageBackend, selectedSafeStorageBackend, keyStorageInfo, safeIsAvailable, canDecrypt, isKeysEnvelope, normalizeKeys, encodeKeysEnvelope, decodeKeysText, writePrivateFile …
- **Imports:** node:fs, node:path
- **Inline audit comment:** added

### `src/core/killSwitch.ts`
- **Type:** source code / markup (.ts); **size:** 4,439 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: InputArbiter; callables: isEscapeKey, stepKillSwitch, distance, pointerMovedByUser
- **Imports:** ./frameMapping
- **Inline audit comment:** added

### `src/core/latency.ts`
- **Type:** source code / markup (.ts); **size:** 2,161 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: liveSettleOptions, liveLineWaitMs, legacyAdaptiveSettleProfile
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/liveCommands.ts`
- **Type:** source code / markup (.ts); **size:** 9,456 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: clean, unquote, nums, inGrid, parseLiveLine, parseLiveLines
- **Imports:** ../types
- **Inline audit comment:** added

### `src/core/localLane.ts`
- **Type:** source code / markup (.ts); **size:** 10,155 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: parseNumberedSelection, stripWrapper, cleanStopPhrase, localActionSignature, parseLiveLocalCommand, recordLocalExecution, findDuplicateLocalExecution, localCommandNote, resolveLiveLocalTranscript
- **Imports:** ./policy, ./workflows, ../types
- **Inline audit comment:** added

### `src/core/localModel.ts`
- **Type:** source code / markup (.ts); **size:** 4,272 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: fileInfo, defaultModelSearchRoots, inspectLocalModels, evaluateLocalModelFit
- **Imports:** node:fs, node:os, node:path
- **Inline audit comment:** added

### `src/core/logger.ts`
- **Type:** source code / markup (.ts); **size:** 1,430 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: EventLogger
- **Imports:** node:fs, node:path, ./scrub
- **Inline audit comment:** added

### `src/core/ocr.ts`
- **Type:** source code / markup (.ts); **size:** 8,174 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** callables: num, parseTesseractTsv, foldText, ocrTokens, tokenHit, groupOcrLines, matchOcrWords, lineKey, ocrLabelAt, clampGrid …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/onboarding.ts`
- **Type:** source code / markup (.ts); **size:** 18,349 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: presetById, isLoopbackUrl, validateBaseUrl, validateApiKey, validateModelName, validatePresetInput, collectOnboardingChecks, summarizeOnboardingChecks, parseOfflineCommand, isOfflineShowNumbersCommand …
- **Imports:** ./policy, ../types, ./installHints
- **Inline audit comment:** added

### `src/core/plannerSplit.ts`
- **Type:** source code / markup (.ts); **size:** 1,724 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: chooseExecutionLane, isLocalDeciderBackend
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/policy.ts`
- **Type:** source code / markup (.ts); **size:** 20,386 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** callables: truncate, textSinceLastClick, recentTypedText, isRiskyContext, keyChordParts, describeAction, isClickLike, semanticLabelFor, isSemanticRiskyLabel, assessSemanticRisk …
- **Imports:** ../types
- **Inline audit comment:** added

### `src/core/preview.ts`
- **Type:** source code / markup (.ts); **size:** 7,698 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: clamp, normalizedBox, planApprovalPreview, buildApprovalPreview, previewTargetForAction
- **Imports:** ../types
- **Inline audit comment:** added

### `src/core/review.ts`
- **Type:** source code / markup (.ts); **size:** 7,985 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: isClickLike, nearestGridControl, resolveSemanticContext, typedRecently, needsDecider, reviewAction, actionNeedsReview
- **Imports:** ../types, ./decider, ./policy, ./targeting
- **Inline audit comment:** added

### `src/core/scrub.ts`
- **Type:** source code / markup (.ts); **size:** 6,882 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: isSecretEnvName, secretValuesFromEnv, scrubSecrets, sanitizedChildEnv, isAllowedChildEnvName, minimalChildEnv
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/session.ts`
- **Type:** source code / markup (.ts); **size:** 29,686 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: AgentSession; callables: abortableSleep, done
- **Imports:** ../types, ./logger, ./latency, ./policy, ./review, ./targeting, ./decider
- **Inline audit comment:** added

### `src/core/shortcuts.ts`
- **Type:** source code / markup (.ts); **size:** 655 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: shortcutLabels, stopAccelerator
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/stopRequest.ts`
- **Type:** source code / markup (.ts); **size:** 1,157 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: requestStop, watchStopRequests
- **Imports:** node:fs, node:path
- **Inline audit comment:** added

### `src/core/streamPlanner.ts`
- **Type:** source code / markup (.ts); **size:** 9,719 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: parseOneLine, createStreamLineParser, isMajorPlanChange, dispatchStreamingPlan, parseStreamedPlannerText
- **Imports:** ./targeting, ./frameDiff, ./liveCommands
- **Inline audit comment:** added

### `src/core/systemTools.ts`
- **Type:** source code / markup (.ts); **size:** 30,272 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: cleanString, cleanPath, cleanIdentifier, isProtectedDelete, stepFromRaw, parseSystemCall, validateSystemCall, quoteValueForSummary, describeSystemCall, riskForSingle …
- **Imports:** ./policy, ./controlMode, ./liveCommands
- **Inline audit comment:** added

### `src/core/targeting.ts`
- **Type:** source code / markup (.ts); **size:** 18,682 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: finiteNumber, parseAtspiHits, parseAtspiMatch, parseAtspiApps, clampGrid, resolveScreenGeometry, shouldUseX11ActiveWindow, clampAtspiHit, atspiHitsToGrid, atspiRectToGrid …
- **Imports:** ../types, ./frameDiff, ./policy
- **Inline audit comment:** added

### `src/core/theme.ts`
- **Type:** source code / markup (.ts); **size:** 7,184 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: normalizeAccent, normalizeCursorStyle, normalizeCursorSize, channels, luminance, contrastRatio, mix, inkOn, readableOnDark, accentColor …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/core/verifier.ts`
- **Type:** source code / markup (.ts); **size:** 10,596 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: isMutatingAction, controlKey, controlDiff, formatSince, evaluateCompletion, classifyClaim, verifyDoneClaim, questionIsSimpleDiff
- **Imports:** ../types, ./frameDiff
- **Inline audit comment:** added

### `src/core/workflows.ts`
- **Type:** source code / markup (.ts); **size:** 8,409 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: defaultWorkflowsFile, normalizeWorkflowName, splitWorkflowLines, validateWorkflowLines, parseWorkflowCommand, loadWorkflows, saveWorkflows, upsertWorkflow, deleteWorkflow, findWorkflow …
- **Imports:** node:fs, node:os, node:path, ./liveCommands
- **Inline audit comment:** added

### `src/electron/main.ts`
- **Type:** source code / markup (.ts); **size:** 249,915 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: DesktopCapturerFrames; callables: appVersion, effectiveControlMode, getSystemBackend, setKillSwitchShortcut, handleUserKey, liveHistoryPath, loadLiveHistory, saveLiveHistory, rememberLive, liveHistoryPrompt …
- **Imports:** electron, node:child_process, node:fs, node:path, ../config, ../core/logger, ../core/onboarding, ../core/installHints, ../core/keyVault, ../core/scrub, ../core/ipcTrust, ../core/frameGuard
- **Inline audit comment:** added

### `src/electron/preload.ts`
- **Type:** source code / markup (.ts); **size:** 3,804 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: applyTheme, listener, listener
- **Imports:** electron
- **Inline audit comment:** added

### `src/electron/renderer/bar.css`
- **Type:** source code / markup (.css); **size:** 8,299 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/bar.html`
- **Type:** source code / markup (.html); **size:** 4,226 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/bar.js`
- **Type:** source code / markup (.js); **size:** 24,434 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: $, postResampled, startRendererMic, stopRendererMic, scheduleLayout, applyGlassLevel, scheduleCollapse, expandedWanted, applyExpanded, formatTime …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/mic-worklet.js`
- **Type:** source code / markup (.js); **size:** 909 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: OpendiveMicProcessor
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/onboarding.css`
- **Type:** source code / markup (.css); **size:** 6,691 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/onboarding.html`
- **Type:** source code / markup (.html); **size:** 3,632 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/onboarding.js`
- **Type:** source code / markup (.js); **size:** 19,125 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: $, showNote, setError, hasExistingKey, presetById, renderDiscovery, renderPresets, renderPresetDetail, selectPreset, collectPresetPatch …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/overlay.css`
- **Type:** source code / markup (.css); **size:** 5,378 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/overlay.html`
- **Type:** source code / markup (.html); **size:** 1,404 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/overlay.js`
- **Type:** source code / markup (.js); **size:** 5,996 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: clamp01, normToPx, desktopToOverlay, setCursorTarget, hideAgentCursor, spawnHaloAt, addHalo, clearLayer, showNumbers, addAnnotation
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/settings.css`
- **Type:** source code / markup (.css); **size:** 13,065 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/settings.html`
- **Type:** source code / markup (.html); **size:** 8,512 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/settings.js`
- **Type:** source code / markup (.js); **size:** 36,553 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: $, renderControlModes, updateControlModeLabels, applyUpdateState, glassWord, applyGlassLevel, providerLabel, applyChromeAccessibility, settingsPreset, presetHasExistingKey …
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/theme-settings.js`
- **Type:** source code / markup (.js); **size:** 2,189 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: choice, show, save
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/renderer/theme.css`
- **Type:** source code / markup (.css); **size:** 288 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/electron/themeIpc.ts`
- **Type:** source code / markup (.ts); **size:** 1,371 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: trayIcon, registerThemeIpc
- **Imports:** electron, ../core/theme
- **Inline audit comment:** added

### `src/live.ts`
- **Type:** source code / markup (.ts); **size:** 43,455 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: BaseLive, GeminiLiveBackend, OpenAiStyleLiveBackend, LocalLiveBackend; callables: nextCallId, resamplePcm16, finiteNumber, gridPoint, localKeyChord, translateLocalActions, localMessageText, parseLooseJson, finish, onFrame …
- **Imports:** ws
- **Inline audit comment:** added

### `src/model/deepseek.ts`
- **Type:** source code / markup (.ts); **size:** 15,732 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: GatewayError, DeepSeekActor; callables: scalePair, normalizeCoordinateFractions, scale, normalizeModelPayload, abortError, isAbortError, shortMessage, isRetryableStatus, toGatewayError, throwIfAborted …
- **Imports:** openai, ./schema, ./prompts, ../types
- **Inline audit comment:** added

### `src/model/index.ts`
- **Type:** source code / markup (.ts); **size:** 190 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./schema, ./prompts, ./deepseek, ./mock
- **Inline audit comment:** added

### `src/model/mock.ts`
- **Type:** source code / markup (.ts); **size:** 1,378 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MockActor
- **Imports:** ./schema, ../types
- **Inline audit comment:** added

### `src/model/prompts.ts`
- **Type:** source code / markup (.ts); **size:** 5,462 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: formatHistoryEntry, stripTimingFields, buildUserPrompt
- **Imports:** ./schema, ../types
- **Inline audit comment:** added

### `src/model/schema.ts`
- **Type:** source code / markup (.ts); **size:** 13,602 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ActionValidationError; callables: isActionType, describe, clamp, isMissing, readNumber, requireNumber, readString, requireNonEmptyString, readKeys, readActionType …
- **Imports:** ../types
- **Inline audit comment:** added

### `src/model/streamPlanner.ts`
- **Type:** source code / markup (.ts); **size:** 4,973 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: buildPlannerUserPrompt, shortError
- **Imports:** openai, ../types, ./deepseek
- **Inline audit comment:** added

### `src/platform/capture.ts`
- **Type:** source code / markup (.ts); **size:** 7,983 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: FrameBus, GstPipeWireCapture; callables: extractJpegs, done
- **Imports:** node:child_process, ../core/scrub, ../types
- **Inline audit comment:** added

### `src/platform/injector.ts`
- **Type:** source code / markup (.ts); **size:** 29,745 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: PortalExecutor, LocalLaunchExecutor, VirtualExecutor; callables: sleep, abortableSleep, done, aborted, clamp, parseExecLine, appTokens, loadDesktopEntries, desktopMatches, resolveDesktopEntry …
- **Imports:** node:child_process, node:fs, node:os, node:path, ../core/scrub, ../types, ./keys, ./native, ./portal
- **Inline audit comment:** added

### `src/platform/keys.ts`
- **Type:** source code / markup (.ts); **size:** 4,667 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: KeyError; callables: charToKeysym, textToKeysyms, isModifier, tokenToKeysym, parseChord
- **Imports:** none detected
- **Inline audit comment:** added

### `src/platform/native.ts`
- **Type:** source code / markup (.ts); **size:** 13,160 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: NativeExecutor; callables: clamp, resolveNativePoint, nativeLaunchCommand, finish, onAbort, finish, onAbort, homeDirectory
- **Imports:** node:child_process, node:fs, node:os, node:path, ../core/scrub, ../types
- **Inline audit comment:** added

### `src/platform/portal.ts`
- **Type:** source code / markup (.ts); **size:** 17,348 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: PortalError, PortalSession; callables: v, vstr, unwrap, waitConnected, portalCapabilities
- **Imports:** dbus-next, dbus-next
- **Inline audit comment:** added

### `src/platform/systemTools.ts`
- **Type:** source code / markup (.ts); **size:** 14,877 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: resolveUserPath, runHelper, helperOutput, firstAvailable, utf8PowerShell, windowsPowerShell, parseWmctrlList, quoteGvariantValue, createPlatformSystemBackend, gio …
- **Imports:** node:child_process, node:fs/promises, node:os, node:path, ../core/scrub, ../core/systemTools, ./injector, ./windowsWindows, node:fs, node:fs, node:fs
- **Inline audit comment:** added

### `src/platform/windowsWindows.ts`
- **Type:** source code / markup (.ts); **size:** 2,820 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: OpendiveWindows; callables: handleScript, focusWindowScript, closeWindowScript
- **Imports:** none detected
- **Inline audit comment:** added

### `src/types.ts`
- **Type:** source code / markup (.ts); **size:** 5,718 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/voice/aec.ts`
- **Type:** source code / markup (.ts); **size:** 3,727 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: pactl, sleepMs, createEchoCancelSource
- **Imports:** node:child_process, ../core/scrub
- **Inline audit comment:** added

### `src/voice/asr.ts`
- **Type:** source code / markup (.ts); **size:** 15,779 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: NimTranscriber, DeepSeekTranscriber, WhisperTranscriber; callables: cleanTranscript, onAbort, onAbort, createTranscriber
- **Imports:** ./gigaam, node:child_process, node:fs, node:os, node:path, ./recorder, ../core/scrub
- **Inline audit comment:** added

### `src/voice/gigaam.ts`
- **Type:** source code / markup (.ts); **size:** 4,702 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: GigaAM; callables: gigaamSetupProblem, load, monoPcm, check
- **Imports:** node:crypto, node:fs, node:path, ./recorder, ./asr, sherpa-onnx-node
- **Inline audit comment:** added

### `src/voice/index.ts`
- **Type:** source code / markup (.ts); **size:** 74 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** ./recorder, ./asr, ./aec
- **Inline audit comment:** added

### `src/voice/recorder.ts`
- **Type:** source code / markup (.ts); **size:** 31,492 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceError, VoiceActivityCollector, RawMicStream, ContinuousVoiceListener, VoiceRecorder, LiveAudioGate; callables: abortError, parseDshowAudioDevices, listDshowAudioDevices, micInputArgs, encodeWav, rms16le, clippingRatio, cleanup, fail, succeed …
- **Imports:** node:child_process, ../core/scrub
- **Inline audit comment:** added

### `SUPPORT.md`
- **Type:** documentation (.md); **size:** 2,961 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `test/atspiBridge.test.ts`
- **Type:** test / benchmark (.ts); **size:** 8,321 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeChild; callables: sleep, makeBridge
- **Imports:** node:test, node:assert/strict, node:events, ../src/core/atspiBridge
- **Inline audit comment:** added

### `test/childEnv.test.ts`
- **Type:** test / benchmark (.ts); **size:** 489 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/scrub
- **Inline audit comment:** added

### `test/controlMode.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,494 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/controlMode, ../src/types
- **Inline audit comment:** added

### `test/core.test.ts`
- **Type:** test / benchmark (.ts); **size:** 45,495 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CountingFrames, ScriptedActor, BatchActor; callables: makeFrame, baseUi, loader, restore, restore
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:path, node:vm, ../src/platform/capture, ../src/platform/injector, ../src/platform/native, ../src/platform/keys, ../src/core/policy, ../src/core/installHints
- **Inline audit comment:** added

### `test/elementRef.test.ts`
- **Type:** test / benchmark (.ts); **size:** 3,579 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/elementRef, ../src/types
- **Inline audit comment:** added

### `test/frameMapping.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,571 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: gray
- **Imports:** node:test, node:assert/strict, ../src/core/frameMapping
- **Inline audit comment:** added

### `test/killSwitch.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,433 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/killSwitch
- **Inline audit comment:** added

### `test/liveLocal.test.ts`
- **Type:** test / benchmark (.ts); **size:** 9,360 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/localLane, ../src/core/liveCommands
- **Inline audit comment:** added

### `test/localLive.test.ts`
- **Type:** test / benchmark (.ts); **size:** 11,545 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: waitForEvent
- **Imports:** node:test, node:assert/strict, node:http, node:net, ../src/config, ../src/live, ../src/core/liveCommands
- **Inline audit comment:** added

### `test/localModel.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,207 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tempDir
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../src/core/localModel
- **Inline audit comment:** added

### `test/micInput.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,872 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: list, none
- **Imports:** node:test, node:assert/strict, ../src/voice/recorder
- **Inline audit comment:** added

### `test/model.test.ts`
- **Type:** test / benchmark (.ts); **size:** 23,357 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: frame, request, withServer, sseChunk, streamToolCall, streamCalls
- **Imports:** node:test, node:assert/strict, node:http, node:net, ../src/model, ../src/model/streamPlanner, ../src/types
- **Inline audit comment:** added

### `test/nativeLaunch.test.ts`
- **Type:** test / benchmark (.ts); **size:** 581 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/platform/native
- **Inline audit comment:** added

### `test/phase2.test.ts`
- **Type:** test / benchmark (.ts); **size:** 47,183 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: ScriptedActor, StaticFrames; callables: makeFrame, makeExecutor, ok, detailExpectedBoxW, fakePreviewOps, fetchImpl, hangingFetch, jevFetch, gray, paint
- **Imports:** node:test, node:assert/strict, ../src/config, ../src/core/preview, ../src/core/policy, ../src/core/review, ../src/core/decider, ../src/core/verifier, ../src/core/streamPlanner, ../src/model/streamPlanner, ../src/core/session, ../src/core/liveCommands
- **Inline audit comment:** added

### `test/phase3.test.ts`
- **Type:** test / benchmark (.ts); **size:** 21,638 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: tempDir, mockSafeStorage, facts
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:vm, node:url, ../src/core/keyVault, ../src/core/scrub, ../src/core/logger, ../src/core/onboarding
- **Inline audit comment:** added

### `test/phase4.test.ts`
- **Type:** test / benchmark (.ts); **size:** 23,716 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeChild; callables: tempDir, emitDataForTest, mockStorage, at
- **Imports:** node:test, node:assert/strict, node:events, node:fs, node:os, node:path, ../src/core/ipcTrust, ../src/core/scrub, ../src/core/keyVault, ../src/core/frameGuard, ../src/core/latency, ../src/core/localLane
- **Inline audit comment:** added

### `test/plannerSplit.test.ts`
- **Type:** test / benchmark (.ts); **size:** 2,254 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/plannerSplit
- **Inline audit comment:** added

### `test/shortcuts.test.ts`
- **Type:** test / benchmark (.ts); **size:** 577 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/core/shortcuts
- **Inline audit comment:** added

### `test/startScript.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,362 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:path, node:url, ../src/config
- **Inline audit comment:** added

### `test/stopRequest.test.ts`
- **Type:** test / benchmark (.ts); **size:** 807 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: close
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, ../src/core/stopRequest
- **Inline audit comment:** added

### `test/stopTooltip.test.ts`
- **Type:** test / benchmark (.ts); **size:** 431 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../src/config
- **Inline audit comment:** added

### `test/systemTools.test.ts`
- **Type:** test / benchmark (.ts); **size:** 13,643 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBackend
- **Imports:** node:test, node:assert/strict, ../src/core/systemTools
- **Inline audit comment:** added

### `test/targeting.test.ts`
- **Type:** test / benchmark (.ts); **size:** 30,251 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CoordType, StateType, StateSet, Ext, Node; callables: writeMockGi, run
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:child_process, ../src/core/liveCommands, ../src/core/targeting, ../src/core/ocr, ../src/types
- **Inline audit comment:** added

### `test/theme.test.ts`
- **Type:** test / benchmark (.ts); **size:** 4,943 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, node:path, ../src/core/theme, ../src/config
- **Inline audit comment:** added

### `test/voice.test.ts`
- **Type:** test / benchmark (.ts); **size:** 23,768 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: silenceFrame, toneFrame, repeated, withServer, frame, fakeListenerChild, flushMicrotasks, feed, feed, speech …
- **Imports:** node:test, node:assert/strict, node:events, node:http, node:net, ../src/voice, ../src/voice/recorder, node:fs, node:os, node:path, ../src/voice/gigaam, ../src/voice/asr
- **Inline audit comment:** added

### `test/whisperDiscovery.test.ts`
- **Type:** test / benchmark (.ts); **size:** 641 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:path, ../src/config
- **Inline audit comment:** added

### `test/whisperSpawn.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,207 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:child_process, ../src/voice/asr
- **Inline audit comment:** added

### `test/windowsBridge.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,820 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: runBridge
- **Imports:** node:test, node:assert/strict, node:child_process, node:path, ../src/config, ../src/platform/keys
- **Inline audit comment:** added

### `test/windowsClipboard.test.ts`
- **Type:** test / benchmark (.ts); **size:** 1,108 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: run
- **Imports:** node:test, node:assert/strict, node:child_process, ../src/platform/systemTools
- **Inline audit comment:** added

### `test/windowsShell.test.ts`
- **Type:** test / benchmark (.ts); **size:** 570 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/platform/systemTools
- **Inline audit comment:** added

### `test/windowsWindows.test.ts`
- **Type:** test / benchmark (.ts); **size:** 954 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, ../src/platform/systemTools
- **Inline audit comment:** added

### `tsconfig.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 441 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type
