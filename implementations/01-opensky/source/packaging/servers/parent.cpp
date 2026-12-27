/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: packaging/servers/parent.cpp
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: types/classes: Parent
 * Imports/dependencies detected: cstdio, cstdlib, thread
 * Execution context: Electron main app starts at app/main.js; scripts/start.js wires desktop launch; bin/opensky-cli.js is the CLI. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Opensky holds the other end of stdin open for as long as it runs. If the app
// crashes or is force quit, the pipe closes and the server exits too.
#include <cstdio>
#include <cstdlib>
#include <thread>

namespace {
struct Parent {
    Parent() {
        std::thread([] {
            while (std::getchar() != EOF) {
            }
            std::_Exit(0);
        }).detach();
    }
} parent;
}
