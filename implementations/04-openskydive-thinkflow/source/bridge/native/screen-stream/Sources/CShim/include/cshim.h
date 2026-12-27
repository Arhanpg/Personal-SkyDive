/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: bridge/native/screen-stream/Sources/CShim/include/cshim.h
 * Role: Screen capture, visual perception, OCR or frame preprocessing.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: sys/mman.h, fcntl.h, spawn.h
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

#include <sys/mman.h>
#include <fcntl.h>
#include <spawn.h>
// shm_open is variadic in C, which Swift cannot call directly.
static inline int osd_shm_open(const char *name, int oflag, mode_t mode) { return shm_open(name, oflag, mode); }
// A full memory fence, for the frame slots' sequence lock.
static inline void osd_fence(void) { __atomic_thread_fence(__ATOMIC_SEQ_CST); }
// Private libsystem call: a child spawned with this attribute becomes its own "responsible
// process", so macOS privacy (TCC) checks are made against the child's own code signature
// instead of the app that started the parent (Terminal, an IDE, the bridge's Python, ...).
int responsibility_spawnattrs_setdisclaim(posix_spawnattr_t *attrs, int disclaim);
