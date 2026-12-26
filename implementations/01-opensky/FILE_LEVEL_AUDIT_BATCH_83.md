# File-level code audit — Opensky (batch 83, demo harness and cross-platform test coverage)

**Checkpoint scope:** 41 newly imported, previously untracked source paths: 18 demo/benchmark assets and 23 regression test files. Every file was committed in its own sequential commit to \`main\`. This batch expands the repository's source import from 155 to 196 unique Opensky paths.

**Git range:** Batch 82 final source commit \`8e387fdf5a2a7af615245fc085f8419769597eb26b1840e7e9e8b5a1e76e4ed7\` to the final Batch 83 metadata commit (README update). The 41 file commits are separate commits; the audit report and README are two more commits.

## 1. Source provenance and exact accounting

The selected paths were verified against the Opensky ZIP's \`FILE_AUDIT.csv\` original-size and SHA-256 fields. Each upstream file was fetched from the pinned source revision \`saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e\` and its raw source body was SHA-256 checked before it was committed with a non-executable audit header.

| Group | Files | Original source bytes |
|---|---:|---:|
| Demo UI, renderer, and benchmark utilities | 18 | 99,563 |
| Regression tests | 23 | 203,096 |
| **Total** | **41** | **302,659** |

All 41 raw source bodies match their original ZIP manifest hash and original byte count. The additional audit headers are not part of the executable body. No existing source path was overwritten.

## 2. Demo and benchmark assets — individual file review

The demo is an offline replay/recording harness. It is deliberately separate from the production bar and does not use the main application's desktop-input path. Its README describes the local recipe page, generated speech, provider replay and video rebuild. The code supports a restricted simulated action set, not unrestricted control of the host desktop.

| File | Role and code-level review |
|---|---|
| \`demo/bar.css\` | Styles the demo command-bar surface, settings and response rows, responsive controls, and the theme/motion states. Presentation-only; no external resource import or dynamic CSS execution. |
| \`demo/desktop/build.sh\` | Offline rebuild orchestrator. Uses \`set -euo pipefail\`, quotes user-supplied directory/recording paths, creates a temporary workspace, invokes FFmpeg, Blender Python, Kokoro voice/music scripts and the hidden Electron renderer, then muxes the final MP4. It does not launch the voice assistant or send input to the desktop. |
| \`demo/desktop/cut.html\` | Canvas/WebGL compositor. It loads fixed local image names, compiles fixed shader strings, maps recorded frames onto the rendered monitor and exports canvas JPEG frames. It contains an inline script, but is only loaded by the isolated renderer in \`render.cjs\`; that renderer disables Node integration, enables sandbox/context isolation, denies permissions and cancels all non-\`file:\`/non-\`data:\` requests. |
| \`demo/desktop/music.py\` | Deterministic 40-second synthetic score and foley generator. Uses a seeded NumPy RNG, fixed musical cue patterns, fixed-rate audio buffers, voice samples and writes \`mix.wav\`. No network or shell invocation. |
| \`demo/desktop/render.cjs\` | Hidden Electron video-frame renderer. Copies only the cut HTML/JSON and icon into the output workspace, denies renderer permissions and non-local requests, loads local JSON/camera assets, renders frames and streams them to FFmpeg. Its webContents has no Node integration and uses sandbox/context isolation. |
| \`demo/desktop/studio.py\` | Blender scene builder. Uses deterministic random seed, fixed material/geometry creation, named camera presets and computes the four screen corners for the saved render. The build script runs it with a temporary output directory as the working directory. |
| \`demo/desktop/voice.py\` | Local Kokoro voice recreation for the studio film. Reads the fixed \`cut.json\` line list, synthesizes each line and writes PCM WAV files. No network calls in this script. |
| \`demo/desktop/wallpapers.cpp\` | C++17 RGB24 procedural wallpaper renderer. It validates the palette index (0–3) and output width (16–16384, divisible by 16), streams the pixel buffer to stdout, and has bounded image dimensions. It does not allocate a full image buffer. |
| \`demo/finish.py\` | Offline FFmpeg export utility. Invokes FFmpeg with argument arrays rather than a shell command string, creates H.264/AAC outputs, posters, GIF and WebVTT files, and reads timing/cue metadata from the local build directory. |
| \`demo/label.css\` | CSS for target numbers, pointer marker and text labels. Styling only. |
| \`demo/label.js\` | Places a label using a span and \`textContent\`, so model-provided label text is not parsed as HTML. It calculates marker coordinates and clamps the label box to the viewport. |
| \`demo/report.cjs\` | Offline event-tape scorer. Computes median response time, visual-request latency and per-cue correctness from the local result JSON. It does not contact a provider. |
| \`demo/run.cjs\` | Main demo recorder/replayer. It creates a hidden sandboxed BrowserWindow, blocks remote renderer requests and permissions, sends only a fixed set of simulated actions (\`scroll\`, \`label\`, and \`press Space\`) into the local recipe simulation, and records event timing. It does not import \`app/main\` or invoke native keyboard/mouse drivers. Provider selection is explicit; local model endpoints are constrained to the configured Whisper/Ollama loopback origins. Gemini/OpenRouter secrets are captured before their environment variables are removed from the child renderer's inherited environment. |
| \`demo/scene.css\` | Styles the recipe page, browser chrome, virtual timer, subtitle panel, and end card. Presentation-only. The skyline background resolves to the local \`docs/skyline.svg\` asset after normalizing the relative path. |
| \`demo/scene.html\` | Local recipe simulation document with CSP \`default-src 'none'\`, local/data/file image policy and same-origin script/style rules. Loads local bar/label/scene styles and the label/scene scripts. No remote script or remote image is required. |
| \`demo/scene.js\` | Reconstructs the bar, recipe page, timer, subtitles and target labels from a recorded event tape. Provider/status text is placed with \`textContent\`. The only \`innerHTML\` use is to insert the bar markup read from the repository's own \`app/bar.html\`; this is trusted bundled source, not model/provider text. |
| \`demo/score.py\` | Deterministic score and foley generator. Mixes the recorded speech, ducks music around detected speech and writes a PCM24 output. Fixed cue/recording input; no network or shell execution. |
| \`demo/voice.py\` | Generates the fixed spoken-command track and cue JSON with local Kokoro inference. Uses fixed input phrases and no external service call. |

### Demo findings and hardening opportunities

1. **Low — empty/silent TTS output handling:** both \`demo/desktop/voice.py\` and \`demo/voice.py\` index the first/last sample returned by \`np.flatnonzero(abs(wave) > threshold)\`. If a local TTS package returns an empty or entirely quiet waveform, indexing fails. The desktop voice path also normalizes by \`np.max(abs(a))\`, which can divide by zero for a silent clip. Add an explicit empty/peak check and a clear error naming the cue before writing WAV files.
2. **Low — rendering parameter bounds:** \`demo/desktop/studio.py\` casts width/sample-count CLI values to integers but does not itself enforce the bounds that \`wallpapers.cpp\` applies to width. The checked-in build script supplies fixed values; direct manual invocation with an extreme width/sample count can consume excessive CPU/memory. Validate the numeric range in the Python entrypoint too.
3. **Low — cue/event input schema:** \`demo/report.cjs\`, \`demo/finish.py\`, \`demo/score.py\` and \`demo/desktop/music.py\` read local JSON/cue files and assume expected keys, time ordering, frame ranges and audio lengths. These are local build inputs and no untrusted network payload is used, but malformed local data can raise exceptions or generate incomplete media. Validate the JSON shape, durations, and cue ordering before generating outputs.
4. **Low — label coordinate validation:** \`demo/label.js\` uses numeric \`step.x\`/\`step.y\` values to place a marker. Its clamp keeps the label box inside normal viewports, but it does not explicitly reject non-finite coordinates or values outside the normalized 0–1000 range. Add \`Number.isFinite\` and range checks before applying CSS positions.
5. **Positive trust boundary:** \`demo/run.cjs\` restricts the simulated action vocabulary and checks label coordinates against the target button rectangle after the model proposes them. The renderer is permission-denied, sandboxed and network-blocked. \`demo/scene.js\` displays recorded provider text with text nodes. Do not weaken these constraints or pass arbitrary HTML into the trusted bar-template insertion.
6. **Positive subprocess boundary:** the media scripts use subprocess argument arrays and \`spawn\`/FFmpeg rather than interpolating command strings into a shell. The user-selectable \`FFMPEG\` variable is an executable path, not shell text. The offline builder does leave its temporary workspace for inspection/export rather than deleting it; that is an intentional output-retention behavior, not a leak of a background process.

No production desktop-control logic was changed by this checkpoint.

## 3. Regression test inventory — 23 files

These test sources were imported as test snapshots under \`implementations/01-opensky/source/test/\`. They are not wired into this repository's root CI by this import alone.

| Test file | Declared tests | Main coverage |
|---|---:|---|
| \`test/idle.test.js\` | 5 | Idle accounting, next-whole-second waits, user activity and Stop. |
| \`test/languages.test.js\` | 9 | Language allowlist, localized shortcuts/Stop phrases, Whisper tokens and translated docs/links. |
| \`test/linux.test.js\` | 18 | X11/Hyprland focus and target verification, logical monitor coordinates, key dispatch, browser selection and desktop settings. |
| \`test/local-punctuation.test.js\` | 6 | Punctuation normalization without broadening local command/number/workflow selection. |
| \`test/local-services.test.js\` | 9 | Malformed model metadata, Whisper null/non-JSON output, body-read deadlines, aborts and multiline transcript handling. |
| \`test/local-vision.test.js\` | 28 | LocalVision turn state, cancellation, retry bounds, fresh-frame checks, tool/action validation, privacy and no duplicate input. |
| \`test/login.test.js\` | 14 | Login-item behavior across Linux AppImage, Windows packaged executable and macOS, with ownership/symlink safeguards. |
| \`test/long-approval.test.js\` | 3 | Long-text read-before-approval, held modifiers and short-text behavior. |
| \`test/mac-forward.test.js\` | 6 | macOS foreground window handover, occlusion/overlay detection, timeout and Stop. |
| \`test/mac-release-startup.test.js\` | 1 | macOS official release runner and visible setup-window gate. |
| \`test/mac-scroll.test.js\` | 1 | macOS native scroll direction/distance mapping (platform gated). |
| \`test/mac-typing.test.js\` | 8 | Unicode typing, modifier release, text batching, focus checks and prevention of synthetic input being counted as user input. |
| \`test/minicpm.test.js\` | 4 | MiniCPM stream frame validation, late-response suppression and consecutive response turns. |
| \`test/numbers.test.js\` | 18 | Numbered control mapping, badge uniqueness, expiry, stale-control rejection, approval and no coordinate fallback. |
| \`test/ollama.test.js\` | 10 | Ollama/Studio local vision frame handling, cancellation, schema validation and local voice fast path. |
| \`test/openai.test.js\` | 4 | OpenAI request format, storage setting, incomplete/multiple tool refusal, Stop and audio privacy. |
| \`test/presence.test.js\` | 11 | Tray/menu popup lifecycle, renderer teardown, stale-click handling and platform menu behavior. |
| \`test/proxy.test.js\` | 7 | System proxy selection, loopback bypass, per-origin routing, live changes and proxy inheritance. |
| \`test/realtime.test.js\` | 16 | Realtime WebSocket frames, turn replacement, late capture errors, complete-response validation, atomic tool argument validation and Stop. |
| \`test/share.test.js\` | 15 | Display identity matching, user-selected screen sharing, X11 IDs, screen replacement and share cancellation. |
| \`test/shortcuts.test.js\` | 20 | Named app/folder allowlists, key aliases/chords, invalid shortcut rejection and literal typing. |
| \`test/spoken-workflow.test.js\` | 2 | Spoken workflow transcription/latency benchmark and refusal to count misheard or empty commands as successes. |
| \`test/wave.test.js\` | 3 | PCM16 microphone-slice level calculation, view offsets and empty/partial sample buffers. |

**Security-relevant themes covered repeatedly:** approval must remain a distinct step; stale/superseded turns must not act; action batches are validated before dispatch; provider output must not become a native identifier or arbitrary key; screen-sharing binds to a known display; the app must stop cleanly on Stop/user takeover; and local commands must not become unintended web/model calls.

## 4. Runtime test results

Node: **v22.16.0** (project \`package.json\` declares Node \`>=22.13.0\`).

The 23 suites were run in two groups from an extracted ZIP workspace. Two temporary module-resolution stubs were used under that workspace's \`node_modules\` only: a lightweight \`ws\` stub and a \`koffi\` stub. Tests use fake sockets, recorded native calls, synthetic desktop state, temporary directories and platform overrides; no stub or \`node_modules\` folder was committed.

| Run | Test files | TAP cases | Passed | Skipped | Failed |
|---|---:|---:|---:|---:|---:|
| Group 1 (idle, languages, command parsing, local services, login, approval, MiniCPM, numbered controls, Ollama/OpenAI, presence, proxy, Realtime, shortcuts, waveform) | 15 | 145 | 144 | 1 | 0 |
| Group 2 (Linux, local vision, macOS focus/typing, share, spoken workflow) | 8 | 82 | 80 | 2 | 0 |
| **Total** | **23** | **227** | **224** | **3** | **0** |

The three skips are environment/platform gates: one proxy test requests a newer Node runtime; the macOS release check and native macOS scroll test are skipped on this Linux runner. They are not assertion failures.

### Static checks

- \`node --check\`: all 23 JavaScript test files passed.
- \`node --check\`: demo \`label.js\`, \`report.cjs\`, \`run.cjs\`, \`scene.js\`, \`desktop/render.cjs\`, and the inline script extracted from \`desktop/cut.html\` passed.
- \`python -m py_compile\`: all six Python demo scripts passed (\`desktop/music.py\`, \`desktop/studio.py\`, \`desktop/voice.py\`, \`finish.py\`, \`score.py\`, \`voice.py\`).
- \`bash -n demo/desktop/build.sh\`: passed.
- \`g++ -std=c++17 -fsyntax-only demo/desktop/wallpapers.cpp\`: passed.
- HTML/CSS local-reference check: scene stylesheets/scripts, \`assets/icon.svg\` and the normalized \`docs/skyline.svg\` reference are present. Render-time assets (frames, camera PNGs and model files) are generated or supplied by the documented offline build process.

### What was not run

No Electron app/renderer was launched, no live Google/OpenAI/OpenRouter/local model was contacted, no actual screen/keyboard/mouse action was performed, no macOS/Windows native session was available, and no FFmpeg/Blender/Kokoro media export was rendered. Syntax checks and mocked TAP tests are not a full desktop build, media-render proof, or security certification.

## 5. Batch conclusion and repository progress

Batch 83 imported **41 new unique source paths in 41 separate commits**: 18 demo/benchmark assets and 23 regression suites. Every body matches the ZIP manifest. The primary code-level hardening recommendations concern silent TTS output guards, numeric rendering bounds, validation of local cue/event files, and finite/range validation for demo marker coordinates. The demo's sandboxing, no-network renderer boundary, restricted action vocabulary and text-only model/status output should be preserved.

After this batch, the Opensky subtree contains **196 / 671** source paths. **475 Opensky catalogue paths remain**, and all nine other uploaded project source trees still require their own source-first import and semantic review. This checkpoint does not claim the whole Opensky ZIP or all ten projects are complete.
