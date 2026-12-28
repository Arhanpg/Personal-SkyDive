# Batch 6 — ThinkFlow driver-backed MCP CI coverage proposal

Date: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Upstream: https://github.com/ThinkFlowLab/openSkydive  
Scope: CI-only proposal to make an existing optional real-driver MCP regression module execute in CI. No runtime source change and no new defect finding.

## Executive result

R03 is staged on the Personal-SkyDive review branch:

- Branch: [patches/thinkflow-driver-reset-ci-coverage](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/thinkflow-driver-reset-ci-coverage)
- Patch: [R03-driver-backed-mcp-reset-ci.patch](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/thinkflow-driver-reset-ci-coverage/upstream-patches/thinkflow/R03-driver-backed-mcp-reset-ci.patch)
- Local contract harness: [r03-driver-backed-mcp-reset-ci.test.mjs](https://github.com/Arhanpg/Personal-SkyDive/blob/patches/thinkflow-driver-reset-ci-coverage/upstream-patches/thinkflow/r03-driver-backed-mcp-reset-ci.test.mjs)

The local Node contract harness passed **5/5 tests**. Both diff hunks have internally consistent line counts and their old-side contexts were checked against the fetched upstream files at the source pins below.

No upstream ThinkFlow file or workflow was changed. The upstream test module, workflow and full project suite were NOT RUN in this environment.

## Why CI coverage is incomplete today

The existing `bridge/tests/test_code_loop_mcp.py` module includes:

```python
pytest.importorskip("computer_use_agent.connection")
```

The ordinary bridge test job installs the bridge's `.[dev,mcp,live]` extras but does not install the separate computer-use agent. That means this test module can be skipped when the optional driver package is absent.

The Linux `linux-remote-start` job already calls:

```bash
scripts/setup-agent.sh "$RUNNER_TEMP/computer-use"
```

The setup script installs the pinned computer-use checkout and its `[agent]` extra into `bridge/.venv`. However, the job did not then run `bridge/tests/test_code_loop_mcp.py`.

## R03 proposal

The two-file patch:

1. Adds an explicit import check for `computer_use_agent.connection` after the existing driver setup step. Missing dependency becomes a hard failure rather than a pytest skip.
2. Runs `bridge/.venv/bin/python -m pytest -q -rs bridge/tests/test_code_loop_mcp.py` in that driver-equipped Linux job.
3. Adds `bridge/tests/test_code_loop_mcp.py` to the `linux-remote-start` path map in `scripts/ci_jobs.py`, so a pull request changing this test causes the driver-equipped job to run.

The existing tests exercise a synthetic MCP server over the real computer-use connection. They verify server-side worker input stops after a cut/deadline, Pause and cancellation/Stop. They do not require a live desktop, live model or user API key.

## Upstream source pins

Latest upstream head checked for this proposal: `996823fbbc30996ec81050c121cf8740115e74bd` (2026-12-28).

| File | Blob SHA |
|---|---|
| `.github/workflows/tests.yml` | `08faacd9161e453180d26d998d0d6d7bb70b8357` |
| `scripts/ci_jobs.py` | `4575689a34ef9480a1e61d61ebbe2ff8bca5d8bb` |
| `bridge/tests/test_code_loop_mcp.py` | `b06f55e1145b2647b33205e5ffb1e1450d5770fd` |
| `scripts/setup-agent.sh` | `a3322c8af039ab070ef5d0bfbcc9b2c044e44542` |

## Validation and limits

- R03 local patch-contract harness: **5 passed, 0 failed**.
- Two unified-diff hunk counts: checked.
- Old-side contexts: checked against the source pins above.
- Upstream pytest module: **NOT RUN**.
- Upstream workflow / GitHub Actions: **NOT RUN**.
- Full ThinkFlow test suite: **NOT RUN**.
- Native desktop / driver input test: **NOT RUN**.
- Application of the patch in a writable ThinkFlow fork: **NOT RUN**.

R03 addresses test selection and dependency availability only. It does **not** prove that a failed or late worker reset cannot leave an old input loop executing concurrently with a later Act call. Act-mode continuation after an unconfirmed reset retry is explicitly asserted by the existing `test_a_run_that_may_click_still_runs`; this behavior is not labelled a vulnerability here. A deterministic driver-level reset-failure/late-response overlap test remains a separate engineering requirement.

## Overall ten-repository completion scorecard

This audit uses separate measures rather than one blended percentage:

| Workstream | Current status | Evidence / remaining work |
|---|---|---|
| Source import | **Complete for readable text paths** | 10/10 projects; 3,953/3,953 source paths tracked (100% path coverage). |
| Static source annotation | **Complete for the recorded eligible set** | 3,093 readable source/config files received static audit comment headers. |
| Second-pass implementation review | **Complete** | 10/10 projects reviewed; 18 subsystem rows in the safety regression matrix. |
| Supplemental commit review | **Complete for the sampled scope** | 150 unique upstream commit SHAs reviewed across the ten projects. |
| Finding analysis | **Complete for current tracked findings** | F-01 through F-08 across four projects, with remediation and regression proposals staged. |
| Positive-control reviews | **Complete for current scope** | Six projects reviewed without promoting a new confirmed defect. |
| Regression / CI proposals | **Staged for review** | R01 LocalDive, R02 OpenDive and R03 ThinkFlow, in addition to F-01–F-08 proposals. |
| Upstream fix application and verification | **Outstanding** | Third-party upstream repositories are read-only to this connector; patches need writable forks, project suites and native validation. |
| Original ZIP byte reconciliation | **Outstanding** | 296 pre-existing Git paths still need byte-level comparison to original ZIP members. |
| Binary/non-UTF-8 source assets | **Inventoried, not imported** | 449 files (292.39 MiB) are recorded in the asset manifest but not uploaded in the text-source import. |

The **100% figure applies only to readable source-tree path coverage**. It does not mean all archive artifacts are uploaded, every line/function has been manually reviewed, or applications have been runtime-tested.

## Upstream mutation boundary

This branch contains review material only. No ThinkFlow workflow, test, implementation source, release or other third-party repository was modified. R03 remains a **CI coverage proposal**, not an upstream fix or a passed upstream test.
