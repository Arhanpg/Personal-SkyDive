# Opensky file-level audit — Batch 85

**Checkpoint:** Batch 85  
**Repository:** `Arhanpg/Personal-SkyDive`  
**Branch:** `main`  
**ZIP source of truth:** `Personal-SkyDive-01-opensky.zip` and `implementations/01-opensky/FILE_AUDIT.csv`  
**Previous checkpoint:** Batch 84 at `db7fc920d033c533fb7edcbdb1630fb29ed93fc413dc527a2ab7ccee827d46ca`

## 1. Outcome

Batch 85 imports **41 additional unique Opensky source paths**: 31 build, runtime, diagnostics and fixture scripts, plus 10 regression test/fixture sources. Each source file was committed separately to `main`. The source bodies were checked after commit against the ZIP manifest's exact `original_bytes` and `sha256_before` values.

- Opensky source paths before Batch 85: **237 / 671**
- Newly imported unique paths: **41**
- Opensky source paths after Batch 85: **278 / 671 (41.4%)**
- Catalogue paths not yet imported: **393**
- Original source-body bytes in this batch: **131,315**
  - 31 script files: **69,435 bytes**
  - 10 test/fixture files: **61,880 bytes**
- ZIP-manifest provenance verified after commit: **41 / 41**
- Focused Node test cases: **66 passed, 0 failed, 0 skipped**
- Separate JavaScript syntax checks: **42 files passed**
- Python syntax check: `test/x11-fields.py` passed `py_compile`

The checkpoint is still partial. **393 Opensky catalogue paths remain**, and the other nine project ZIPs still require their own full source-first review/import.

## 2. File-by-file source register

The byte counts and SHA-256 hashes refer to the original source body, before the additional non-executable Batch 85 audit comment. The full body remains unchanged after that header. The committed copies were re-fetched from GitHub and verified against the ZIP manifest.

### Build, runtime, helper and verification scripts

| # | Imported source path | Original bytes | ZIP SHA-256 |
|---:|---|---:|---|
| 1 | `scripts/assets.js` | 411 | `22db7bde3cf02590f9cfa058204fbd3da4eff9e941fa2e8334cfbd39048e4816` |
| 2 | `scripts/screen-fixture.js` | 574 | `c0dc382d2780eec35e9abf186954dd5e3f5e7de2ce196659ddc566f459990b0b` |
| 3 | `scripts/start.js` | 660 | `6bdc0e602565a47cfd667cb67c67e22107ae59be97e8d765f05eef6a9071b6f1` |
| 4 | `scripts/browser-fixture.js` | 756 | `542eae4890834e4b58f43c255e91c163dc1403d7d3e3f2363f2b598409092fee` |
| 5 | `scripts/synthetic-speech.js` | 833 | `54eb19e85f74a3ce4d9256c900bdccf827baec70ae4f9f8000df3dc9d37f8709` |
| 6 | `scripts/windows-focus-peer.js` | 835 | `8747a538c812eb316d8115d2deb4149e1f380bb992d952bfd8bad35714a726a0` |
| 7 | `scripts/check-dependencies.js` | 990 | `fc814858974fb753fbaabc605d2269b9864697a9375c2b6fe6e0acb1a7217abe` |
| 8 | `scripts/pointing.js` | 1,071 | `db6b73719d95a52192549b4eb1b69d1b06f42ca1ea2905360ccf7716239b7592` |
| 9 | `scripts/llama.js` | 1,151 | `e546e67e50598a6a9541c21a3bb4b819e07c5032003831157b41a28b12490234` |
| 10 | `scripts/demo-previews.js` | 1,670 | `ddf133d50373821d630f3e2bcfce7c512f6dcaf03ff37cc052381eabe31d4c6e` |
| 11 | `scripts/run-window.js` | 1,727 | `0201a2e0af32caf5727d0f1ba840ad5713726c464920ff099ef0cf874064aed5` |
| 12 | `scripts/check-lockfile.js` | 2,028 | `eb52a5b7b2f499921630a3d66d3616393f5ca6fae7fcdccef64808022d910b80` |
| 13 | `scripts/check-device-model.js` | 2,116 | `b09b5d6b7647fb9b9680549df563a2d0458b7fd2276bbf00683b3a4947296c86` |
| 14 | `scripts/check-llama.js` | 2,153 | `1068117b66dc9da4aa5983fbf999b825bce826009b754a99ebe1b68275a41441` |
| 15 | `scripts/spoken-workflow.js` | 2,413 | `6cda58f7c4caab882ebe2b36034d040db8dad2930a598e9310c613033217d2e5` |
| 16 | `scripts/verify-programs.js` | 2,419 | `b082b45322c8931c408b182b5f484e4a8b8113d9b2d5a6584f8aead0d9cdbb81` |
| 17 | `scripts/shopping-gif.js` | 2,420 | `fc2867d7c7ccb4a441a3d3c9a8ff5fd19772ffc2423ec26ff4b7aef7b28fbb85` |
| 18 | `scripts/check-chatgpt.js` | 2,501 | `3f8a43c447bcb33d12c7f811379fbea05c222c500b5ec9548bba2784f150fb4b` |
| 19 | `scripts/verify-sources.js` | 2,801 | `88b04dc7ac35f741c542f8692ef7dc51b14d6c940f0900c1fd92049c244c0f57` |
| 20 | `scripts/check-mac-launch.js` | 2,884 | `2484a758b1c1e5b49f57fe883c8b82fd3032e7f02b8e20f967d450c46194ec67` |
| 21 | `scripts/smoke-diagnostics.js` | 2,935 | `52f6afce265c27e739cb540275f5d3285059dd8364cecf295fc66bbc5fcb1a1c` |
| 22 | `scripts/check-overlay-pixels.js` | 2,966 | `73debea5e69688846a8a767090da70ae93818f553be7d130bf62c98a1f2c1cfe` |
| 23 | `scripts/whisper.js` | 3,072 | `55dd1e78b1859b2c12b3c683919d2ad71c5f64e18a885d18e291abf0c541944e` |
| 24 | `scripts/windows-typing-fixture.js` | 3,087 | `acc2c7a4127936630016e18a370ffbc5f0055a50c6fa96f3066ee2e651485ce1` |
| 25 | `scripts/windows-arrow-fixture.js` | 3,211 | `b406e82b56ee3d4227f82f7204f9b0fda9cedb47d882b045243abdf326095e72` |
| 26 | `scripts/check-languages.js` | 3,331 | `0da5ea3bebf82a953a6b66ebf4f5f3449ab73435835599383a3c81903b19c75a` |
| 27 | `scripts/covers.js` | 3,403 | `09c4d0102b3054308e25b9c9eb4ddaff2c8dd2bebed51159508004a2aa1d28db` |
| 28 | `scripts/check-gemini.js` | 3,644 | `4dbd53b87993618a1b1f596db22df923e03de14e2bffa17eb89c52883982aa29` |
| 29 | `scripts/screenshots.js` | 3,683 | `8bf1dfa9ead3ce8c8dfe7bfa889355963f24f9572f1d2baf04766faa82f6609a` |
| 30 | `scripts/desktop-bench-fixture.js` | 3,698 | `c8c0aa162546f74f4194026d551d5752bbaf6b35f01072b8708e894fe1cba388` |
| 31 | `scripts/desktop-bench-window.js` | 3,992 | `bee3b35c5e0808c6374c03baa1898039c6fd43ce1333cff6f68c3927ba126c26` |

### Regression tests and fixtures

| # | Imported source path | Original bytes | ZIP SHA-256 |
|---:|---|---:|---|
| 32 | `test/website.test.js` | 1,966 | `a2694c58c8ab6a0c8f1f8b24ead3c9cff51f786181c1582abb5d2a9db60194ae` |
| 33 | `test/window-lifecycle.test.js` | 10,268 | `759862358ebde79fd58fc84191f44c83af778c31cfece8ae040653014069ad61` |
| 34 | `test/window-only.test.js` | 5,269 | `77334cc511995a59a930e1992e799e2430bda51d4360417b4d665d8704b7f5e3` |
| 35 | `test/windows-arrow-fixture.test.js` | 3,891 | `feac381008473f48a415d15658b7b23b3836f2cde862efc15a563557a7c4d877` |
| 36 | `test/windows-wheel-fixture.test.js` | 7,556 | `7e81fa27d0a9193f8e08a80c4be424e8f8a79c9b1209dbc2ce139144e9a27e45` |
| 37 | `test/x11-capture.test.js` | 2,433 | `5a72c4be12a04f7883d368bccb23c60584eb0d2e57cb03b329237e70b2d58f63` |
| 38 | `test/x11-fields.py` | 1,234 | `7fd7a0ef9be6eb6fdac7245459c19e1b631134ead7dbb8e102811d57d4084d92` |
| 39 | `test/x11-idle.test.js` | 6,180 | `edb2ddc61684d34c36b8e8765180ee50065b94e2cd5513d1f31cd8bbbb607066` |
| 40 | `test/x11-keys.test.js` | 6,087 | `9720eb29cd38da4cb6b90d7d3404b32af1e24009ca473542a5ce57b6099f47b8` |
| 41 | `test/zoom.test.js` | 16,996 | `f1114a76e433c9e0be4302af99e4c03af7c73752a21eb613c92c355707f73fd6` |

## 3. Source-level review observations

### Build, dependency and release integrity

- `check-lockfile.js` validates the npm v3 lockfile structure, package path/name conventions, resolved npm registry tarball URLs, integrity metadata, and unexpected package install hooks. The Koffi native-install exception is explicitly documented in the script.
- `check-dependencies.js` calls the lockfile check and inspects the installed dependency tree. It allows only the documented missing Squirrel.Windows peer because the project ships an NSIS installer.
- `verify-programs.js` checks the exact contents of packaged Whisper, Llama and Windows control-helper folders, verifies the speech model SHA-256 and checks Windows PE architecture. It also accounts for the x64/ARM64 distribution arrangement.
- `verify-sources.js` compares application source files against packaged ASAR contents in both directions, checks external Linux resources and rejects private-file patterns such as environment files, credentials and key material. Its runtime path requires `@electron/asar`, which was not available for a full packaging verification in this workspace.
- `run-window.js` restricts invocation to a fixed list of window-test names, uses a fresh temporary profile, removes the inherited `ELECTRON_RUN_AS_NODE` variable for the child, and removes the temporary profile in a `finally` block.
- `start.js` builds the Windows helper before launch and selects the X11 overlay flag only when the shared platform detector says it is needed.

### Local inference and speech pipeline

- `llama.js` pins the llama.cpp source revision and builds only the server target, explicitly disabling several optional build features, including subprocess and OpenSSL support.
- `whisper.js` pins the whisper.cpp source revision and model URL, checks the downloaded model against the configured SHA-256, and uses bounded retry delays rather than silently switching model sources.
- `check-device-model.js` and `check-llama.js` exercise local model-server readiness and answer behavior. These were treated as integration checks and were not run because they can download or start large local model assets.
- `spoken-workflow.js` feeds a bundled synthetic PCM fixture through the packaged Whisper path and verifies that the resulting command reaches the workflow handler rather than a direct action path.
- `synthetic-speech.js` uses fixed local macOS speech utilities and temporary audio files; it cleans up its scratch directory in a `finally` block.
- `check-languages.js` is macOS-specific, uses synthesized voice samples and a local Whisper service, and does not require a physical microphone. It was syntax-checked but not run because the current environment is Linux and lacks the macOS speech toolchain.

### Windows, X11 and desktop fixtures

- `windows-arrow-fixture.js` and `windows-focus-peer.js` include restrictive Windows CI environment checks and explicitly reject self-hosted/non-Windows environments. The helper fixture uses an isolated process for focus checks.
- `windows-typing-fixture.js` constrains the test to fixed literal typing commands, re-checks foreground ownership during delivery and stops after focus changes or cancellation.
- `screen-fixture.js` and `browser-fixture.js` provide deterministic screen/window data and paint synchronization for isolated browser tests.
- `check-overlay-pixels.js` uses device emulation and pixel-coordinate checks for the overlay pointer/label, including an in-flight tap animation.
- `desktop-bench-fixture.js` and `desktop-bench-window.js` use synthetic UI state and an offscreen Chromium document with sandboxing, context isolation, disabled Node integration and a restrictive content security policy. They test guard behavior and stale-target changes without a real desktop driver.
- `x11-capture.test.js` validates that capture only proceeds against the expected Xvfb job context and that the sample changes rather than accepting a stale/centered-cursor image.
- `x11-idle.test.js` and `x11-keys.test.js` use local fake X servers to test protocol framing, Xauthority selection, timeout/reconnect behavior and key-map restoration. Their tests do not connect to an external X server.
- `x11-fields.py` creates two disposable Tk windows, handles only `reset`, `switch` and `state` commands, and reports the values and Tab-key counters. It requires a real display/Xvfb environment to run.

### Screenshots, website and diagnostics

- `screenshots.js` clears provider-key-like environment variables, uses temporary app data, stubs login/provider status and permission responses, and captures isolated app windows for documentation. It does not need a real provider session for its intended screenshot-generation scenario.
- `demo-previews.js`, `shopping-gif.js`, `covers.js` and `assets.js` are build/documentation asset generators. They read local inputs and write generated preview/icon assets. The FFmpeg invocation in `shopping-gif.js` uses an argument array rather than interpolating a shell command.
- `covers.js` inserts markup derived from the local `docs/icon.svg` asset. That is a local build-time asset path, not provider/model-generated content; it should remain treated as trusted repository input.
- `pointing.js` records fixed screenshot/control coordinates and maps percentage positions to image dimensions for benchmark scoring.
- `smoke-diagnostics.js` replaces media/IPC behavior with controlled synthetic inputs and checks cleanup, repeated checks and the one-window setting.
- `check-chatgpt.js` and `check-gemini.js` are opt-in provider integration checks. ChatGPT requires a signed-in desktop/Codex session; Gemini requires a configured API key and uses generated speech when spoken mode is selected. Neither was run here.

## 4. Regression tests and their results

The following nine JavaScript test files were run with Node.js **v22.16.0**:

1. `test/website.test.js`
2. `test/window-lifecycle.test.js`
3. `test/window-only.test.js`
4. `test/windows-arrow-fixture.test.js`
5. `test/windows-wheel-fixture.test.js`
6. `test/x11-capture.test.js`
7. `test/x11-idle.test.js`
8. `test/x11-keys.test.js`
9. `test/zoom.test.js`

**Result: 66 TAP cases, 66 passed, 0 failed, 0 skipped.**

Coverage themes:
- Website local-link and download-version checks, plus checks for externally loaded assets.
- Window lifecycle visibility, restore/park behavior, focus takeover, destroyed windows, polling cleanup and topmost behavior.
- Window-only mode selection and validation, foreground ownership, capture invalidation, cancellation, scoped action allowlists and keyboard input segmentation.
- Strict Windows CI gating, event-pair verification, lost-focus handling, wheel/click evidence and no-retry behavior.
- X11 capture markers, local Xauthority cookie selection, idle query protocol, keymap mutation/restoration and cancellation.
- Zoom/close-up behavior across Custom Gateway, OpenAI Responses and local vision flows; bounds validation, single-use bindings, stale-frame handling, image separation and Stop behavior.

The Node tests used the extracted local Opensky workspace. Temporary module-resolution stubs for Electron/WebSocket/native dependencies existed only in that local test workspace; none of those stubs were committed. The test suites use fake windows, synthetic event streams, loopback sockets and simulated X11 protocol responses. Passing these tests does not establish successful operation with physical Windows input, a real GNOME/Wayland/X11 session or a production model/provider.

## 5. Static checks and unrun integration work

- `node --check` passed for **42 JavaScript files**: the 31 Batch 85 script sources, the nine JavaScript test files and two supporting fixture scripts used by those tests (`scripts/windows-wheel-fixture.js` and `scripts/x11-capture.js`). The two supporting fixture scripts are dependencies exercised by this checkpoint; they are not part of the 41 newly imported paths.
- `python -m py_compile test/x11-fields.py` passed.
- `test/x11-fields.py` was not run as a GUI scenario because a real Tk/X11/Xvfb display and authorization context were not provided.
- The optional local-model build/download scripts were not run; no Whisper model download or Llama build was triggered.
- Live ChatGPT/Gemini provider smoke checks were not run.
- Windows-specific native input and macOS launch/speech tests were not run on their target platforms.
- ASAR/source package verification was not run because `@electron/asar` was unavailable in the extracted environment.
- No full Electron distribution build, live provider session, physical desktop input, actual model inference or media rendering was performed.

## 6. Provenance and commit discipline

- Each of the 41 source paths was verified against the ZIP manifest's original byte count and SHA-256. This verification was repeated against the content fetched from the committed GitHub files after stripping only the newly inserted Batch 85 header.
- `test/x11-fields.py` has an original module docstring, so the audit comment was inserted after that docstring. The original Python source body and docstring were preserved and re-verified.
- Every new source path was committed as an individual commit on `main`. No existing source path was overwritten. No PR or force-push was used.
- The source batch contains **41 source commits**. This report and the README progress update are the two additional checkpoint commits, for **43 commits in total**.
- The next eligible source candidates remain unimported and will be chosen from the ZIP manifest, not by substituting mismatched upstream snapshots.

## 7. Remaining work

1. Continue importing the remaining **393 Opensky catalogue paths**, validating every source against the ZIP manifest before commit.
2. Run the platform-bound X11/Tk, native Windows, macOS and packaging checks in their supported environments when available.
3. Complete the Opensky review/import before moving through the other nine uploaded project ZIPs.
4. Keep source import counts separate from batch numbers; a completed batch does not mean the archive is complete.

**Batch 85 is a 41-file source-import and regression-audit checkpoint. It is not a claim that the Opensky ZIP, the other nine projects or the complete application has been fully audited or certified.**
