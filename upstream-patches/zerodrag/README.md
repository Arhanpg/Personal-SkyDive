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
