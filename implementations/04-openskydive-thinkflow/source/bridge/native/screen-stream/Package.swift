/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: bridge/native/screen-stream/Package.swift
 * Role: Screen capture, visual perception, OCR or frame preprocessing.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: PackageDescription
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// swift-tools-version:5.9
// The macOS screen stream helper for bridge/openskydive_bridge/screen_stream.py. Build: scripts/build-screen-stream.sh
import PackageDescription

let package = Package(
    name: "openskydive-screen-stream",
    platforms: [.macOS(.v14)],
    targets: [
        .target(name: "CShim", path: "Sources/CShim"),
        .executableTarget(name: "openskydive-screen-stream", dependencies: ["CShim"],
                          path: "Sources/openskydive-screen-stream"),
    ]
)
