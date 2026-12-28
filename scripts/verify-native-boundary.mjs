#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");
const [configText, capabilityText, buildScript, rustMain, rustDiagnostics, bridge, packageText, iconPng, iconIco] = await Promise.all([
  read("../apps/desktop/src-tauri/tauri.conf.json"),
  read("../apps/desktop/src-tauri/capabilities/main.json"),
  read("../apps/desktop/src-tauri/build.rs"),
  read("../apps/desktop/src-tauri/src/lib.rs"),
  read("../apps/desktop/src-tauri/src/diagnostics.rs"),
  read("../apps/desktop/src/native-bridge.ts"),
  read("../apps/desktop/package.json"),
  read("../apps/desktop/src-tauri/icons/icon.png"),
  read("../apps/desktop/src-tauri/icons/icon.ico"),
]);

const config = JSON.parse(configText);
const capability = JSON.parse(capabilityText);
const desktopPackage = JSON.parse(packageText);

assert.equal(config.app.withGlobalTauri, false, "global Tauri object must stay disabled");
assert.deepEqual(config.app.security.capabilities, ["main"], "only the reviewed main capability may be enabled");
assert.match(config.app.security.csp, /default-src 'self'/);
assert.match(config.app.security.csp, /object-src 'none'/);
assert.match(config.app.security.csp, /base-uri 'self'/);
assert.match(config.app.security.csp, /form-action 'none'/);
assert.doesNotMatch(config.app.security.csp, /https?:\/\/(?!localhost|ipc\.localhost|asset\.localhost)/i, "remote origins must not be allowed in the desktop CSP");

assert.equal(capability.identifier, "main");
assert.deepEqual(capability.windows, ["main"]);
assert.deepEqual(capability.permissions, ["allow-get-runtime-diagnostics"], "native IPC permission list must be exact");
assert.match(buildScript, /commands\(&\["get_runtime_diagnostics"\]\)/, "build manifest must register exactly one command");
assert.match(rustMain, /generate_handler!\[get_runtime_diagnostics\]/, "runtime handler must expose only diagnostics");
assert.doesNotMatch(rustMain, /run_shell|eval\(|open_url\(|read_file\(|write_file\(|spawn_process\(|screenshot\(|capture_screen\(|mouse_event|mouse_move|keyboard_inject|send_keys/i);
assert.match(rustDiagnostics, /NotQueried/);
assert.match(rustDiagnostics, /Ready/);
assert.match(rustDiagnostics, /NeedsPermission/);
assert.match(rustDiagnostics, /Denied/);
assert.match(rustDiagnostics, /Restricted/);
assert.match(rustDiagnostics, /Unsupported/);
assert.match(rustDiagnostics, /RuntimeFailure/);
assert.match(rustDiagnostics, /NotImplemented/);
assert.match(rustDiagnostics, /NotInitialized/);
assert.doesNotMatch(rustDiagnostics, /std::process|std::fs|Command::new|TcpStream|reqwest|screenshot|clipboard/i);
assert.match(bridge, /if \(!isTauri\(\)\) return \{ status: "browser_preview" \}/);
assert.match(bridge, /invoke\("get_runtime_diagnostics"\)/);
assert.doesNotMatch(bridge, /invoke\(\s*[a-zA-Z_$][\w$]*\s*\)/, "native command name must remain literal and allowlisted");
assert.equal(desktopPackage.dependencies["@tauri-apps/api"], "2.13.0");
assert.equal(desktopPackage.devDependencies["@tauri-apps/cli"], "2.13.1");
assert.ok(iconPng.length > 1000 && iconIco.length > 1000, "native PNG and Windows ICO resources must both be present");
assert.deepEqual(config.bundle.icon, ["icons/icon.png", "icons/icon.ico"]);

console.log("Phase 3 native IPC, CSP, permission and no-side-effect boundary checks passed.");
