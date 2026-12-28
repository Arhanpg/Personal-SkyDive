# ZeroDrag MCP tool metadata and policy alignment review

**Date:** 2026-12-28  
**Upstream:** [GeekLuffy/ZeroDrag](https://github.com/GeekLuffy/ZeroDrag), branch `main`

## Source revisions

- `crates/zerodrag-app/src/mcp.rs`: `723ed0fc15540095485b5822dbf015c7b00c43e3`
- `crates/zerodrag-core/src/safety.rs`: `f379069282ede6b2f9d712833326c10d620e7954`
- `crates/zerodrag-app/src/main.rs`: `0648cbe274cdd1213f811fccb7dcbbc58b429fba`

## Read-only annotation consistency

The six tools in the runtime's read-only whitelist are also advertised with `readOnlyHint: true`:

- `zerodrag_list_windows`
- `zerodrag_snapshot_uia`
- `office_read_csv`
- `gmail_list_threads`
- `gmail_get_message`
- `sheets_read_range`

The remaining three are all marked `readOnlyHint: false`:

- `zerodrag_fast_action`
- `gmail_create_draft`
- `sheets_update_range`

This matches the dispatch whitelist in `execute_tool`.

## Additional annotation checks

| Tool | Destructive hint | Idempotent hint | Open-world hint | Assessment |
|---|---:|---:|---:|---|
| `zerodrag_list_windows` | false | true | false | Consistent local read |
| `zerodrag_snapshot_uia` | false | true | false | Consistent local read |
| `zerodrag_fast_action` | true | false | false | Conservative for broad desktop action surface |
| `office_read_csv` | false | true | false | Consistent bounded local read |
| `gmail_list_threads` | false | true | true | External account read |
| `gmail_get_message` | false | true | true | External account read |
| `gmail_create_draft` | false | false | true | Mutating but draft-only; repeated calls create separate drafts |
| `sheets_read_range` | false | true | true | External account read |
| `sheets_update_range` | true | true | true | Exact-range PUT-style value replacement; repeating the same payload is idempotent |

Every tool declares the four boolean annotation hints; the existing test checks their presence and type. This review confirms the value alignment against the current execution policy as well.

## Positive enforcement controls

- The read-only whitelist is enforced at runtime: tools outside it are refused in Guide and Dry-Run modes.
- `zerodrag_fast_action` resolves only through the deterministic local fast path, checks excluded apps, passes each action through `SafetyGate`, rejects unconfirmed actions, and uses the shared injector / abort state.
- Workspace write tools are permitted only for Drive/Background combined with `PermissionMode::Turbo`. Other combinations fail closed because the MCP stdio client cannot complete an interactive approval flow.
- Gmail draft creation is documented and implemented as draft-only; it does not send mail automatically.
- Sheets update data is validated as a two-dimensional array before the Workspace call.
- MCP Stop handling uses the same shared `SafetyHookState`; the separate F-06 report addresses pending-future cancellation.

## Result

**No metadata/enforcement mismatch found in the current source snapshot.** The existing annotation test could be strengthened to assert that the exact read-only whitelist and key mutator hints stay synchronized, but this review did not identify a present defect requiring an upstream behavior change.

This is a source-level static review only. The upstream Rust tests/build were not run in this environment. No upstream file was modified.
