# Web / iOS PWA operator UX prototype — Phase 2

Run from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm web:dev
```

The responsive operator surface shares the same screens and design system as the desktop prototype. The web build includes an installable PWA manifest and a small app-shell service worker.

The offline simulation demonstrates that Pause/Stop are **not delivered** and are never queued when the paired desktop is unavailable. This Phase 2 prototype has no actual device pairing, authentication, websocket, push notification or cloud API. It cannot control a desktop or perform native iOS automation.

For iOS testing, serve the production build from HTTPS and use Safari's Add to Home Screen flow. Actual device pairing and remote control are later phases.
