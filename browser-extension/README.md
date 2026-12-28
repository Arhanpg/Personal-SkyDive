# Browser extension boundary

The Chromium extension is intentionally not implemented in Phase 1. Phase 8 introduces an isolated Playwright/CDP worker and, only if needed, a minimal extension/native-messaging bridge. Host permissions will be explicit and narrow; page content remains untrusted input.
