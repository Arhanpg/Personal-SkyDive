# Motty source audit — 2 January 2027



## Phase 20 — Remote workspace and SSH session architecture reference

**Status:** RESEARCH ONLY. Source: [t8y2/motty](https://github.com/t8y2/motty/tree/1644b5f93654cce3b242f66bb5debbe8ef9181a6), Apache-2.0, revision `1644b5f93654cce3b242f66bb5debbe8ef9181a6`.

The Motty archive is a Go desktop SSH client combining terminal sessions, SFTP, port forwarding, Mosh, remote desktop access, resource monitoring and a local AI assistant. Relevant design ideas for SkyDive research include a unified session workspace, keyboard-first host navigation, explicit host grouping, side-by-side terminal/file views, session-scoped transfers and monitoring, and a local assistant that reads session context.

**Non-adoption boundary:** do not copy the entire Motty application or merge its SSH trust model into SkyDive. SkyDive's local permission broker, observation freshness, approval receipts, cancellation/takeover and native action policy remain authoritative. Remote shell commands and file transfers are high-impact actions and require separate explicit capabilities, host identity verification, scoped credentials, preview and approval. Do not import credentials or SSH keys from source fixtures.

**Exit gate:** threat model for remote host identity and credential custody; capability/permission matrix for SSH, SFTP and forwarding; read-only inventory prototype; cancellation and audit-log tests; platform compatibility review; license review before any source-code reuse. No runtime implementation is claimed by this research phase.


Archive audit: ZIP integrity passed; 4,507 files; Apache-2.0 root license; Go monorepo. Targeted review covered README architecture, SSH/SFTP/forwarding/session features, security guidance, AI assistant and test fixtures. Secret-pattern scans matched synthetic test fixtures (including example PEM/AWS/GitHub strings), not evidence of live credentials. Do not copy test fixture keys into this repository. Full Go test/build suite was not run in this integration pass.
