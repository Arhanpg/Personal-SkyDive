# F-04 strict UIA worker launch — atomic Job Object membership

This proposal supersedes the earlier incremental F-04 patch when strict process startup containment is required.

## Key design

The worker is created with both `CREATE_SUSPENDED` and `PROC_THREAD_ATTRIBUTE_JOB_LIST`. Windows assigns the new process to the specified Job Object as part of process creation, before its primary thread runs. The proposal then verifies membership with `IsProcessInJob`, starts the stdout reader, and only then calls `ResumeThread`.

The proposal also uses `STARTUPINFOEXW` and `PROC_THREAD_ATTRIBUTE_HANDLE_LIST` so the worker receives only the stdin-read, stdout-write and stderr-to-NUL handles. Parent-side pipe handles have inheritance cleared.

This uses Windows 10+ `PROC_THREAD_ATTRIBUTE_JOB_LIST`; the upstream project documents Windows 11 as its Windows target. API references: [UpdateProcThreadAttribute](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute), [CreateProcessW](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw), and [Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects).

## Test plan

On a Windows 11 test runner, apply the patch, run `cargo fmt --all -- --check` and `cargo test -p zerodrag-win`, then run a UIA-worker integration test with failure injection for Job Object creation/configuration, pipe creation, attribute-list initialization/update, CreateProcessW, membership verification, reader-thread startup and ResumeThread.

Instrument the worker's first instruction with an event or pipe marker. Verify that the marker cannot be observed before membership verification and resume. Also verify that only the three explicit stdio handles are inherited, parent pipe endpoints are not inherited, a reader startup failure terminates the suspended process, and closing the Job Object terminates worker descendants.

## Validation boundary

The companion Node harness is a semantic model and diff-integrity check, not the Windows Rust implementation. It must pass locally, and exact old-side patch context is checked against the current upstream source blob. Rust formatting, compilation, Cargo tests, native Windows execution, handle tracing and process-tree termination tests remain NOT RUN because this environment lacks a Rust toolchain and Windows runner. No upstream source files are modified by staging this proposal in Personal-SkyDive.


## Handle-inheritance concurrency note

The three pipe/stdio handles must be marked inheritable to appear in `PROC_THREAD_ATTRIBUTE_HANDLE_LIST`. Parent-side pipe handles have inheritance cleared, and the explicit list restricts the worker process to the three intended handles. However, another thread creating a process without its own handle list during the setup interval could inherit these inheritable handles. Audit all concurrent process launchers and use explicit handle lists or a shared synchronization policy across the application. See [Microsoft's handle-inheritance guidance](https://learn.microsoft.com/en-us/windows/win32/procthread/inheritance) and [the 2026 concurrency note](https://devblogs.microsoft.com/oldnewthing/20260511-00/?p=112313).

The current validation is semantic and source-context based only. Rust formatting/build/tests and all native Windows checks remain NOT RUN. The companion Node harness is committed but has not been run with `node --test`.

## Source/API review correction log

The patch now imports PROCESS_INFORMATION from Win32::System::Threading, closes any partially-created pipe handles on CreatePipe failure, and avoids an unbounded join of the stdout-reader on worker teardown. The --uia-worker CLI path in crates/zerodrag-app/src/main.rs was verified to call run_uia_worker_stdio(), matching the child command line.

Current diff counts: Cargo 47 → 49; UIA worker 113 → 456. Both old-side hunks match the freshly fetched upstream source blocks. The companion Node harness declares 11 tests but was not executed with node --test. Eight semantic launch-contract scenarios were executed separately in the session. Rust/Cargo and native Windows tests remain NOT RUN.
## Process-launcher surface review

The current GitHub code-search sample returned no other raw CreateProcessW/CreateProcessA call sites, but did find standard-library/Tokio process launchers in the app, configuration and Windows input paths. This is not a complete checkout scan. Before integration, search the complete source tree for direct Win32 process creation, FFI wrappers and bInheritHandles=true uses. The current Rust standard library's Windows process implementation itself uses STARTUPINFOEXW plus a handle whitelist; the project's exact toolchain and any custom launchers still require review.
