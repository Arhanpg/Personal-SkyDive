# Ten-repository second-pass audit status

Date: 2026-12-28
Repository: Arhanpg/Personal-SkyDive

Primary register: AUDIT_SUMMARY.md
Per-project report: TEN_REPOSITORY_IMPLEMENTATION_AUDIT_BATCH_1_2026-12-28.md
Machine-readable coverage: SAFETY_REGRESSION_MATRIX_2026-12-28.csv

## Overall disposition

The second source-review pass covers all ten imported projects. Four projects have tracked remediation proposals: Opendive BOT-HARI-01 (F-01), Freefall for Windows (F-02), ZeroDrag (F-03 through F-07), and Open Skydive / Valen (F-08). Six projects received positive-control reviews with no new defect promoted in this pass: OpenSky, Windows Skydive, ThinkFlow, LocalDive, OpenDive / elreco, and Jiwa.

No upstream third-party repository was modified. All proposed diffs and handoff notes remain on review branches inside Personal-SkyDive. They are proposals for application to writable forks, not upstream fixes. The earlier incremental F-04 branch is historical and superseded for strict-launch use by the atomic suspended-process proposal.

## Ten-project disposition

| # | Project | Second-pass disposition | Remaining validation |
|---:|---|---|---|
| 1 | OpenSky, saadkamal/opensky v0.9.19 | Positive control: parsed custom URL policy, root-bound credentials, redirect rejection, per-destination proxy routing and platform-specific permissions. | Current Node/Electron tests and native macOS, Windows, GNOME, Hyprland and X11 integration. |
| 2 | Open Skydive / Valen, Valen-Team/open-skydive v0.6.7 live upstream | F-08: shared bridge runtime accepts any non-empty environment token although discovery validation requires 32–256 printable ASCII characters. Patch staged. | Apply in writable fork; bridge tests on Linux/macOS/Windows; environment and private-IPC token tests; multi-user OS checks. |
| 3 | Windows Skydive, DollarAkshay/Windows-Skydive | Positive control: resolves host once to allowed IPv4 and binds that numeric IP; wildcard Host uses accepted-socket destination; 32-byte bearer token checked constant-time; Origin rejected. | Rust tests and native Windows DHCP/VPN, DNS-change, wildcard-bind, Host and token ACL tests. |
| 4 | ThinkFlow, ThinkFlowLab/openSkydive | Positive control: CodeCheck → Authorizer → final dispatch gate → bounded RPC; per-run confirmation and worker reset. Reset-failure / Act nuance documented. | Current upstream suite; native driver proof that an old worker cannot dispatch during a later Act call after failed or late reset. |
| 5 | LocalDive, EschatiaLabs/localdive v0.3.0 | Positive control: KillSwitch and session serialization prevent old work overlapping a new task; always-confirm payments/credentials and forbidden system dialogs remain under YOLO. Goal-scoped MCP consent scope documented. | Current suite; _ALWAYS actions through MCP run_task with --allow-risky and with/without overlay; consent-scope and Stop/Pause input-hold tests. |
| 6 | Freefall for Windows, voyager67/freefall-windows | F-02: dedicated Escape watcher thread-spawn failure ignored; readiness-gated RAII patch staged. | Rust formatting/build/tests and native Windows thread-creation/readiness failure injection. |
| 7 | ZeroDrag, GeekLuffy/ZeroDrag | F-03 parsed URL loopback; F-04 atomic suspended Job List launch; F-05 PowerShell abort awareness; F-06 MCP in-flight cancellation; F-07 Linux MCP mutating modes require global hooks. | Rust/Cargo and native Windows/Linux tests. F-04 needs process-launcher / handle-inheritance scan; F-05 descendant cleanup still needs a Job Object; F-06 remote writes are non-transactional; F-07 needs Wayland/no-evdev testing. |
| 8 | OpenDive / elreco, elreco/opendive v1.11.6 | Positive control: stdio MCP, one pending request, one-use observation UUID, 30-second expiry, Stop invalidation, Guard review forced to all. | Existing three MCP tests and real stdio smoke; fake-clock expiry, disconnect-during-action and native approval tests. |
| 9 | Opendive / BOT-HARI-01, BOT-HARI-01/opendive | F-01: stop marker can be deleted between PID publication and watcher initialization; watcher-before-PID proposal staged. | Writable fork, TypeScript build/tests and Windows stop-request startup-race test. |
| 10 | Jiwa, AryaBandhu/jiwa v0.9.5 | Positive control: parsed custom URL, root-bound key, redirect rejection and platform-specific permission states; no separate proxy layer like newer OpenSky. | Current Node suite and native Windows standard/elevated target, microphone, macOS TCC and Linux portal tests. |

## Finding and patch register

| Finding | Project | Priority | Review branch | Status |
|---|---|---:|---|---|
| F-01 | Opendive BOT-HARI-01 | P2 | patches/opendive-f01-stop-watcher-race | OPEN; PATCH PROPOSED |
| F-02 | Freefall Windows | P2 | patches/freefall-f02-escape-watcher-failure | OPEN; PATCH PROPOSED |
| F-03 | ZeroDrag | P3 | patches/zerodrag-f03-parsed-loopback-url | OPEN; PATCH PROPOSED |
| F-04 | ZeroDrag | P3 | patches/zerodrag-f04-atomic-job-list-launch | OPEN; STRICT PATCH PROPOSED; supersedes incremental branch |
| F-05 | ZeroDrag | P2 | patches/zerodrag-f05-powershell-abort-aware | OPEN; PATCH PROPOSED |
| F-06 | ZeroDrag | P2 | patches/zerodrag-f06-mcp-inflight-abort | OPEN; PATCH PROPOSED |
| F-07 | ZeroDrag | P2 | patches/zerodrag-f07-mcp-requires-linux-hooks | OPEN; PATCH PROPOSED |
| F-08 | Valen | P3 | patches/valen-f08-strong-env-bridge-token | OPEN; CONFIGURATION-HARDENING PATCH PROPOSED |

The detailed finding reports are linked from the repository README and audit summary. The safety matrix contains 18 subsystem rows including positive-control reviews and remaining validation requirements.

## Validation ledger and limits

Historical captured-snapshot test results, not current-upstream suite results:
- ThinkFlow confirmation/action-gate tests: 488 passed / 0 failed on the imported snapshot.
- LocalDive test_safety.py: 550 passed / 0 failed in an isolated run with temporary stubs for unrelated optional imports PySide6, mss and tomli_w.
- F-01 independent semantic harness: 3/3 passed.

In-session proposal checks:
- F-02: five Node semantic startup scenarios passed; old-side source contexts and hunk counts checked.
- F-03: seven Node harness tests passed; eight patch hunk counts and old-side contexts checked.
- F-04 strict: eight semantic launch-contract scenarios passed; two old-side contexts and hunk counts checked. The committed 11-case Node harness was not run with node --test.
- F-05: three semantic cancellation scenarios passed; two source-context hunks and counts checked. Seven Node test declarations were not run.
- F-06: three semantic cancellation scenarios passed; three source-context hunks and counts checked. Eight Node test declarations were not run.
- F-07: eight mode-policy scenarios passed; three source-context hunks and counts checked. Eight Node test declarations were not run.
- F-08: eight token-pattern examples checked; two source-context hunks and counts checked. Four Node test declarations were not run.

Not run:
- Full upstream Node, Python, Rust or Cargo suites for the second-pass projects.
- cargo fmt, Rust compilation, and native Windows/Linux runtime and failure-injection tests for ZeroDrag and Freefall.
- Native Electron/macOS/Windows/GNOME/Hyprland/X11 permission, network and adapter tests.
- The committed F-04/F-05/F-06/F-07/F-08 Node test files via node --test. The direct download route was unavailable in this environment, so these remain NOT RUN.
- The 296 pre-existing import paths awaiting byte-level reconciliation against the original source ZIPs.

## Upstream mutation boundary

The connected GitHub integration could push to Personal-SkyDive but had read-only access to the reviewed third-party repositories. Patches and handoff notes are staged on Personal-SkyDive branches. Main contains the reports, cross-project audit, source/test evidence and regression matrix. No reviewed upstream repository, release or third-party source file was modified. No patch is marked PATCHED or FIX VERIFIED; those states require application in a writable fork and project-specific runtime tests.

## Recommended next engineering gate

Prioritize: (1) Windows-native F-02 Escape-watcher and F-04 Job List/handle/process-tree tests; (2) ZeroDrag F-05/F-06 cancellation and F-07 Wayland hook-failure tests; (3) Valen F-08 cross-transport token tests; (4) ThinkFlow real-driver reset-failure/late-worker test; (5) LocalDive MCP always-confirm / goal-consent cases; then run platform-specific gateway, permission and MCP suites for positive-control projects.

## Batch 1 live-source revalidation (2026-12-28)

F-01, F-02 and strict F-04 patch proposals were re-fetched from Personal-SkyDive review branches and compared against the current upstream default-branch files. The exact upstream source blob SHAs still match the source pins recorded in their handoff reports. All 11 old-side patch hunk contexts and all unified-diff hunk counts passed.

Additional local deterministic evidence:
- Combined F-01/F-02/F-04 contract-model tests: 16 passed, 0 failed.
- Read-only patch-context validator tests: 5 passed, 0 failed.
- Python bytecode compilation: passed.

These are model and patch-integrity checks, not upstream application tests. TypeScript build/tests, Rust formatting/compilation/Cargo tests, full-checkout git apply checks and native Windows failure-injection tests remain NOT RUN. No third-party upstream source was modified; F-01, F-02 and F-04 remain PATCH PROPOSED.

Detailed evidence: [BATCH_1_LIVE_SOURCE_RECHECK_2026-12-28.md](BATCH_1_LIVE_SOURCE_RECHECK_2026-12-28.md).


## Batch 2 verification checkpoint — ZeroDrag F-05/F-06/F-07 (2026-12-28)

The three staged ZeroDrag proposals were rechecked against current upstream source. All eight diff hunks matched their exact old-side source context and had consistent line counts. A local deterministic Node.js contract-model suite passed 17/17 cases.

The review also recorded two material limitations: F-05's proposed Rust test exercises the interruptible future but does not launch a real PowerShell process or prove descendant cleanup; F-06 cancellation cannot roll back a remote Gmail/Sheets write already accepted by the service. F-07's Linux X11 fallback provides Escape/Right Ctrl state but no physical F8 approval; the MCP path refuses actions that require interactive confirmation.

These are source-compatibility and model-test results, not Rust/Cargo or native platform passes. All three findings remain PATCH PROPOSED, and no upstream third-party source was modified.

- [Batch 2 revalidation report](docs/BATCH_2_ZERODRAG_CANCELLATION_LINUX_HOOKS_2026-12-28.md)
- [17-case deterministic contract suite](scripts/tests/batch2_zerodrag_contracts.test.mjs)


## Batch 3 verification checkpoint — F-03 and F-08 (2026-12-28)

The current ZeroDrag and Valen upstream files were re-fetched. F-03's eight patch hunks match exact source contexts; F-08's revised three-file patch has three of three matching hunks. F-08's Personal-SkyDive review branch now includes a direct private-IPC short-token rejection regression in tests/ipc.test.mjs, in addition to the HTTP/controller regression.

A local deterministic Node.js contract-model suite passed 18/18 cases covering parsed loopback URL policy, proxy-client reconfiguration, token boundaries, whitespace normalization, and the shared HTTP/private-IPC token policy. The discovery validator and runtime guard both apply TOKEN_PATTERN to token.trim(), so leading/trailing whitespace normalization is consistent; embedded whitespace remains rejected.

These results are source-compatibility and model-test evidence only. Rust/Cargo, upstream Node suites, full-checkout patch application and native multi-user/platform validation remain NOT RUN. F-03 and F-08 remain PATCH PROPOSED; no third-party upstream source was modified.

- [Batch 3 revalidation report](docs/BATCH_3_URL_AND_BRIDGE_TOKEN_2026-12-28.md)
- [18-case deterministic contract suite](scripts/tests/batch3_url_and_bridge_token_contracts.test.mjs)


## Batch 4 positive-control revalidation — 2026-12-28

The six positive-control repositories were re-fetched and reviewed with their focused test files: OpenSky, Windows Skydive, ThinkFlow, LocalDive, OpenDive/elreco and Jiwa. No new confirmed defect was promoted. The source review verified gateway/credential/proxy boundaries, network binding and bearer authorization, final dispatch checks and worker reset, MCP goal-scoped consent and KillSwitch behavior, single-use MCP observations and Stop handling, plus stale-target approval revalidation.

The review also records three specific regression improvements: make ThinkFlow's optional computer-use reset integration a dedicated CI job; add a LocalDive allow_risky password/payment negative-path test; and add OpenDive fake-clock observation-expiry and in-flight Stop/disconnect tests. Current upstream project suites and native platform checks were inspected but not executed in this environment.

- [Batch 4 positive-control revalidation report](docs/BATCH_4_POSITIVE_CONTROL_REVALIDATION_2026-12-28.md)
- [Six-repository machine-readable test matrix](docs/BATCH_4_POSITIVE_CONTROL_TEST_MATRIX_2026-12-28.csv)


## Batch 5 regression-hardening proposals (2026-12-28)

Test-only proposals R01 (LocalDive) and R02 (OpenDive/elreco) have been staged on separate Personal-SkyDive review branches. R01 adds an explicit MCP regression for mandatory password/payment confirmation under `allow_risky=True`; R02 adds exact 30-second observation expiry, Stop during an in-flight desktop action, and disconnect during an in-flight action. Their single hunk contexts match the current upstream test files and their line counts are valid. No third-party upstream source was changed.

The proposed upstream tests and full project suites remain NOT RUN. ThinkFlow's unconfirmed-reset Act behavior is intentional and covered by an existing test, but native driver overlap proof remains a high-priority requirement. OpenSky's global proxy runtime test is skipped on Node/Electron versions lacking `http.setGlobalProxyFromEnv`.

See [Batch 5 report](BATCH_5_REGRESSION_HARDENING_PROPOSALS_2026-12-28.md).

## Batch 6 verification checkpoint — ThinkFlow driver-backed CI proposal (2026-12-28)

R03 is staged on Personal-SkyDive branch [patches/thinkflow-driver-reset-ci-coverage](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/thinkflow-driver-reset-ci-coverage). The patch runs the existing optional `bridge/tests/test_code_loop_mcp.py` module in the Linux job after the pinned computer-use agent is installed, and routes changes to that test into the same job through `scripts/ci_jobs.py`.

Validation: local contract harness **5/5 passed**; two patch hunk counts are valid; old-side contexts match the fetched upstream workflow and selector. Source pins are recorded in [Batch 6 report](BATCH_6_THINKFLOW_DRIVER_CI_PROPOSAL_2026-12-28.md), using ThinkFlow head `996823fbbc30996ec81050c121cf8740115e74bd`. The upstream integration test, full project suite, GitHub Actions workflow and native driver tests remain NOT RUN. No ThinkFlow files were modified. This is CI coverage hardening, not proof of the separate failed/late-reset Act overlap case.

