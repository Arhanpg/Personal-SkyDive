# Desktop operator UX prototype — Phase 2

Run from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm desktop:dev
```

The prototype shares the React design system and screens from `packages/ui`. It includes Home, New Task, Plan Preview, Live Task, Approval, History, Workflows, Connections, Permissions/Privacy, Diagnostics and the component catalogue.

**Strict boundary:** this is a browser-rendered interaction prototype. It does not access the OS, capture a screen, request a microphone, invoke native input, connect a model, store credentials or submit a form. Synthetic fixtures are marked and redacted. Tauri and native permissions begin in Phase 3.
