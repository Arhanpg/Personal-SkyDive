# Motty source reference snapshot

**Upstream:** https://github.com/t8y2/motty/tree/1644b5f93654cce3b242f66bb5debbe8ef9181a6  
**Revision:** `1644b5f93654cce3b242f66bb5debbe8ef9181a6`  
**License:** Apache-2.0; upstream `LICENSE` and `NOTICE` are preserved here.  
**Status:** selective, read-only architecture/source reference; not part of the Personal-SkyDive build.

## Why selected

This subset captures terminal and Mosh design docs, AI session context/redaction, SSH known-host trust, session multiplexing, monitoring and forwarding primitives. It is not a complete Motty checkout. The exact selected files and omissions are enumerated in `IMPORT_MANIFEST.json`.

## Safety boundary

- Do not import test private keys, sample credentials, SSH config or host state.
- Do not disable host-key verification or merge Motty credential storage into SkyDive.
- SSH, SFTP, remote shell, port forwarding and file transfer are high-impact capabilities. They require SkyDive-owned capability scopes, host identity checks, explicit previews/approvals, audit events and cancellation.
- Source files remain read-only reference. No code is compiled, linked, executed or automatically installed.
- Review upstream transitive dependencies and security advisories before any future code reuse.
