/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: qa/live/windows.swift
 * Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: CoreGraphics, Foundation
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// The Dock ("程序坞" on a Chinese system) is a full-display layer-20 window on its display.
// Print on-screen windows of the apps a run uses, plus anything above normal level (e.g. Dock overlays), as JSON.
import CoreGraphics
import Foundation
let names = Set(CommandLine.arguments.dropFirst())
let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as! [[String: Any]]
var out: [[String: Any]] = []
for w in list {
  let owner = (w[kCGWindowOwnerName as String] as? String) ?? ""
  let layer = (w[kCGWindowLayer as String] as? Int) ?? 0
  if names.contains(owner) || (layer > 0 && layer < 1000 && (owner == "Dock" || owner == "程序坞")) {
    out.append(["owner": owner, "pid": w[kCGWindowOwnerPID as String] ?? 0, "layer": layer,
                "bounds": w[kCGWindowBounds as String] ?? [:]])
  }
}
print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)
