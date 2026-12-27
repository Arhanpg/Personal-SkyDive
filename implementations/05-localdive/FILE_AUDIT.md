# File-by-file audit — localdive

This catalogue covers every file in the uploaded ZIP snapshot. Code comments were added to eligible human-readable source/configuration files. Binary assets, JSON/JSONL and lockfiles are catalogued but intentionally not modified.

- Files audited: **361**
- Source/config files annotated: **237**
- Source snapshot bytes before comments: **6,035,348**
- Method: extension-aware static parsing (Python AST where valid; declaration/import scanning for other languages). The inventory is not a runtime proof or formal security review.

### `.editorconfig`
- **Type:** other project file ([no extension]); **size:** 212 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/CODEOWNERS`
- **Type:** CI / repository automation ([no extension]); **size:** 14 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/dependabot.yml`
- **Type:** CI / repository automation (.yml); **size:** 509 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/DISCUSSION_TEMPLATE/ideas.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,000 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/DISCUSSION_TEMPLATE/integrations.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,012 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/DISCUSSION_TEMPLATE/models-and-hardware.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,208 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/DISCUSSION_TEMPLATE/q-a.yml`
- **Type:** CI / repository automation (.yml); **size:** 776 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/DISCUSSION_TEMPLATE/show-and-tell.yml`
- **Type:** CI / repository automation (.yml); **size:** 906 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/bug.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,881 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/config.yml`
- **Type:** CI / repository automation (.yml); **size:** 413 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/feature.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,165 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/integration.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,200 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/model-support.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,436 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/ISSUE_TEMPLATE/translation.yml`
- **Type:** CI / repository automation (.yml); **size:** 1,849 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/labels.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,035 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/PULL_REQUEST_TEMPLATE.md`
- **Type:** CI / repository automation (.md); **size:** 765 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `.github/workflows/ci.yml`
- **Type:** CI / repository automation (.yml); **size:** 5,354 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/claims.yml`
- **Type:** CI / repository automation (.yml); **size:** 796 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/close-bounty-requests.yml`
- **Type:** CI / repository automation (.yml); **size:** 4,263 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/downloads.yml`
- **Type:** CI / repository automation (.yml); **size:** 4,433 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/mcp-registry.yml`
- **Type:** CI / repository automation (.yml); **size:** 2,909 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.github/workflows/release.yml`
- **Type:** CI / repository automation (.yml); **size:** 4,220 bytes
- **Role:** Repository automation, CI/CD or issue workflow configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `.gitignore`
- **Type:** other project file ([no extension]); **size:** 84 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `benchmarks/windows10-x5670-24gb-gtx1080-8gb/balanced/results.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 106,849 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `benchmarks/windows10-x5670-24gb-gtx1080-8gb/patch-core/results.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 188,558 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `benchmarks/windows10-x5670-24gb-gtx1080-8gb/v0.2.5-core/results.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 94,952 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `benchmarks/windows10-x5670-24gb-gtx1080-8gb/visual/results.jsonl`
- **Type:** test / benchmark (.jsonl); **size:** 129,392 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CHANGELOG.md`
- **Type:** documentation (.md); **size:** 18,687 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CITATION.cff`
- **Type:** other project file (.cff); **size:** 591 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CODE_OF_CONDUCT.md`
- **Type:** documentation (.md); **size:** 5,622 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `CONTRIBUTING.md`
- **Type:** documentation (.md); **size:** 5,153 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/architecture.md`
- **Type:** documentation (.md); **size:** 12,637 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/overlay/overlay-dark-acting@2x.png`
- **Type:** binary / media / bundled asset (.png); **size:** 96,355 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/overlay/overlay-dark-idle-orb@2x.png`
- **Type:** binary / media / bundled asset (.png); **size:** 31,847 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/overlay/overlay-light-listening@2x.png`
- **Type:** binary / media / bundled asset (.png); **size:** 61,388 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/readme/how-it-works-dark.png`
- **Type:** binary / media / bundled asset (.png); **size:** 96,806 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/readme/how-it-works-light.png`
- **Type:** binary / media / bundled asset (.png); **size:** 96,402 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/assets/readme/how-it-works.html`
- **Type:** source code / markup (.html); **size:** 7,239 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/benchmark.md`
- **Type:** documentation (.md); **size:** 26,044 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/banner/banner.html`
- **Type:** source code / markup (.html); **size:** 2,669 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `docs/brand/banner/overlay-dark-acting.webp`
- **Type:** binary / media / bundled asset (.webp); **size:** 37,850 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/favicon/apple-touch-icon.png`
- **Type:** binary / media / bundled asset (.png); **size:** 4,439 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/favicon/favicon-32.png`
- **Type:** binary / media / bundled asset (.png); **size:** 1,000 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/favicon/favicon.ico`
- **Type:** binary / media / bundled asset (.ico); **size:** 3,040 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/favicon/favicon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 658 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-appicon-1024.png`
- **Type:** binary / media / bundled asset (.png); **size:** 36,187 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-banner-dark.png`
- **Type:** binary / media / bundled asset (.png); **size:** 125,385 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-banner.png`
- **Type:** binary / media / bundled asset (.png); **size:** 124,088 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-logo-on-dark-1600.png`
- **Type:** binary / media / bundled asset (.png); **size:** 43,216 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-logo-on-light-1600.png`
- **Type:** binary / media / bundled asset (.png); **size:** 43,657 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/png/localdive-mark-1024.png`
- **Type:** binary / media / bundled asset (.png); **size:** 33,079 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/README.md`
- **Type:** documentation (.md); **size:** 2,666 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/svg/localdive-appicon.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 660 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/svg/localdive-logo-on-dark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,864 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/svg/localdive-logo-on-light.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 4,864 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/svg/localdive-mark-on-dark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 546 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/brand/svg/localdive-mark.svg`
- **Type:** binary / media / bundled asset (.svg); **size:** 546 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/cli.md`
- **Type:** documentation (.md); **size:** 4,902 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/comparison.md`
- **Type:** documentation (.md); **size:** 8,322 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/configuration.md`
- **Type:** documentation (.md); **size:** 14,801 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/duplex.md`
- **Type:** documentation (.md); **size:** 8,354 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/faq.md`
- **Type:** documentation (.md); **size:** 5,675 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/grounding-benchmark.md`
- **Type:** documentation (.md); **size:** 2,262 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/hermes.md`
- **Type:** documentation (.md); **size:** 2,490 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/de/install.md`
- **Type:** documentation (.md); **size:** 6,407 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/es/install.md`
- **Type:** documentation (.md); **size:** 7,000 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.ar.md`
- **Type:** documentation (.md); **size:** 34,537 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.bn.md`
- **Type:** documentation (.md); **size:** 42,074 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.de.md`
- **Type:** documentation (.md); **size:** 32,770 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.es.md`
- **Type:** documentation (.md); **size:** 30,101 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.fr.md`
- **Type:** documentation (.md); **size:** 31,114 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.hi.md`
- **Type:** documentation (.md); **size:** 48,570 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.it.md`
- **Type:** documentation (.md); **size:** 31,986 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.ja.md`
- **Type:** documentation (.md); **size:** 33,942 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.ko.md`
- **Type:** documentation (.md); **size:** 31,666 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.md`
- **Type:** documentation (.md); **size:** 1,422 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.pt-BR.md`
- **Type:** documentation (.md); **size:** 32,474 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.sw.md`
- **Type:** documentation (.md); **size:** 29,268 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.tr.md`
- **Type:** documentation (.md); **size:** 33,892 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/i18n/README.zh-CN.md`
- **Type:** documentation (.md); **size:** 28,044 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/install.md`
- **Type:** documentation (.md); **size:** 5,688 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/integrations/mcp-clients.md`
- **Type:** documentation (.md); **size:** 5,923 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/integrations/README.md`
- **Type:** documentation (.md); **size:** 1,215 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/latency.md`
- **Type:** documentation (.md); **size:** 3,961 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/mcp.md`
- **Type:** documentation (.md); **size:** 4,711 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/models.md`
- **Type:** documentation (.md); **size:** 25,047 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/modes.md`
- **Type:** documentation (.md); **size:** 7,191 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/notes/models-sources.md`
- **Type:** documentation (.md); **size:** 3,644 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/safety.md`
- **Type:** documentation (.md); **size:** 5,898 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/troubleshooting.md`
- **Type:** documentation (.md); **size:** 10,511 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `docs/voice.md`
- **Type:** documentation (.md); **size:** 7,313 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `glama.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 93 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/hermes/LICENSE`
- **Type:** other project file ([no extension]); **size:** 11,358 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/hermes/mcp.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 174 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/hermes/plugin-catalog-localdive.yaml`
- **Type:** build / runtime configuration (.yaml); **size:** 716 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `integrations/hermes/plugin.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 434 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/hermes/README.md`
- **Type:** documentation (.md); **size:** 2,908 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/claude-code.md`
- **Type:** documentation (.md); **size:** 907 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/claude-desktop.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 181 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/cline.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 181 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/codex.toml`
- **Type:** build / runtime configuration (.toml); **size:** 139 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `integrations/mcp-clients/continue.yaml`
- **Type:** build / runtime configuration (.yaml); **size:** 170 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `integrations/mcp-clients/cursor.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 204 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/gemini-cli.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 181 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/goose.yaml`
- **Type:** build / runtime configuration (.yaml); **size:** 230 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `integrations/mcp-clients/hermes-agent.yaml`
- **Type:** build / runtime configuration (.yaml); **size:** 147 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `integrations/mcp-clients/lm-studio.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 181 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/opencode.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 262 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/vscode.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 204 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/windsurf.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 181 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-clients/zed.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 203 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-registry/README.md`
- **Type:** documentation (.md); **size:** 608 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/mcp-registry/server.schema.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 22,455 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/claude-desktop.md`
- **Type:** documentation (.md); **size:** 1,026 bytes
- **Role:** Application/window discovery, browser integration or desktop workspace management.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/hermes.md`
- **Type:** documentation (.md); **size:** 1,450 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/llama-cpp.md`
- **Type:** documentation (.md); **size:** 973 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/lm-studio.md`
- **Type:** documentation (.md); **size:** 893 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/mlx.md`
- **Type:** documentation (.md); **size:** 983 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/presets/ollama.md`
- **Type:** documentation (.md); **size:** 893 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `integrations/tests/_miniyaml.py`
- **Type:** test / benchmark (.py); **size:** 8,167 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: MiniYamlError; callables: _error, _strip_comment, _split_inline, _scalar, _tokens, _is_mapping_item, _sequence, _mapping, _block, loads
- **Imports:** __future__, json, re
- **Inline audit comment:** added

### `integrations/tests/_yamlload.py`
- **Type:** test / benchmark (.py); **size:** 468 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: load_yaml
- **Imports:** __future__, _miniyaml, yaml
- **Inline audit comment:** added

### `integrations/tests/test_hermes_package.py`
- **Type:** test / benchmark (.py); **size:** 1,419 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_version_is_the_version_of_localdive, test_the_package_starts_the_installed_localdive, test_a_long_task_is_not_cut_off_by_hermes, test_the_catalog_draft_points_to_this_package
- **Imports:** __future__, json, pathlib, tomllib, _yamlload
- **Inline audit comment:** added

### `integrations/tests/test_integrations_files_parse.py`
- **Type:** test / benchmark (.py); **size:** 5,241 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: files, test_the_expected_files_exist, test_every_json_file_parses, test_every_toml_file_parses, test_every_yaml_file_parses, bad_characters, test_no_invisible_characters_and_no_em_dashes, test_docs_contain_no_invisible_characters_and_no_em_dashes, test_the_preset_files_exist, test_mini_loader_reads_the_subset …
- **Imports:** __future__, json, pathlib, _miniyaml, pytest, tomllib, _yamlload
- **Inline audit comment:** added

### `integrations/tests/test_mcp_registry_server.py`
- **Type:** test / benchmark (.py); **size:** 1,252 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_server_json_matches_the_vendored_schema, test_registry_name_matches_the_repository_owner, test_package_runs_the_mcp_server_over_stdio
- **Imports:** __future__, json, pathlib, jsonschema
- **Inline audit comment:** added

### `LICENSE`
- **Type:** other project file ([no extension]); **size:** 11,358 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `lychee.toml`
- **Type:** build / runtime configuration (.toml); **size:** 46 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `npm/bin/localdive.js`
- **Type:** source code / markup (.js); **size:** 3,264 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: installHelp, buildCommand, main, launch, onSigint, onSigterm, finish
- **Imports:** node:child_process, node:os, ../package.json
- **Inline audit comment:** added

### `npm/LICENSE`
- **Type:** other project file ([no extension]); **size:** 11,358 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `npm/package.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 843 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `npm/README.md`
- **Type:** documentation (.md); **size:** 871 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `npm/test/launcher.test.js`
- **Type:** test / benchmark (.js); **size:** 3,827 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** node:test, node:assert/strict, node:fs, node:os, node:path, node:child_process, ../package.json, ../bin/localdive.js
- **Inline audit comment:** added

### `pyproject.toml`
- **Type:** build / runtime configuration (.toml); **size:** 5,357 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `README.md`
- **Type:** documentation (.md); **size:** 31,080 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `ROADMAP.md`
- **Type:** documentation (.md); **size:** 2,359 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `scripts/check_docs.py`
- **Type:** source code / markup (.py); **size:** 6,335 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** callables: markdown_files, candidates, parse_command, check_commands, link_target, check_links, main
- **Imports:** __future__, re, shlex, subprocess, sys, pathlib, urllib.parse
- **Inline audit comment:** added

### `scripts/render_banner.py`
- **Type:** source code / markup (.py); **size:** 5,092 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: _data_uri, _page, _shoot_playwright, _shoot_chrome, render, main
- **Imports:** __future__, argparse, base64, shutil, subprocess, sys, tempfile, pathlib, playwright.sync_api
- **Inline audit comment:** added

### `scripts/wayland_probe.py`
- **Type:** source code / markup (.py); **size:** 9,728 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: check, exercise, run, paint, wait, call, request, matches, send, sample
- **Imports:** __future__, os, secrets, sys, time, collections.abc, contextlib, typing, gi, gi.repository
- **Inline audit comment:** added

### `SECURITY.md`
- **Type:** documentation (.md); **size:** 1,861 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `server.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 760 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/__init__.py`
- **Type:** source code / markup (.py); **size:** 49 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/__main__.py`
- **Type:** source code / markup (.py); **size:** 70 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.cli
- **Inline audit comment:** added

### `src/localdive/a11y/.ruff.toml`
- **Type:** build / runtime configuration (.toml); **size:** 65 bytes
- **Role:** Build, runtime, dependency or automation configuration.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/a11y/__init__.py`
- **Type:** source code / markup (.py); **size:** 988 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: make_source
- **Imports:** __future__, sys, localdive.a11y.base, localdive.a11y.types, localdive.a11y.uia, localdive.a11y.ax, localdive.a11y.atspi
- **Inline audit comment:** added

### `src/localdive/a11y/atspi.py`
- **Type:** source code / markup (.py); **size:** 22,523 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: _Object, _Round, _Bus, _Look, AtspiSource; callables: _objects, _states, _text, _describe, _bits, _bus_address, ask, get, extents, has …
- **Imports:** __future__, math, os, time, collections, collections.abc, dataclasses, threading, typing, jeepney, jeepney.io.blocking, localdive.a11y.base
- **Inline audit comment:** added

### `src/localdive/a11y/ax.py`
- **Type:** source code / markup (.py); **size:** 10,467 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: AxSource; callables: _load_ax, _window_id, __init__, snapshot, _root, _attribute, _walk, _child_areas, _box, _element …
- **Imports:** __future__, re, time, collections.abc, typing, localdive.a11y.base, localdive.a11y.types, localdive.perception.windows, ApplicationServices, localdive.perception.macos
- **Inline audit comment:** added

### `src/localdive/a11y/base.py`
- **Type:** source code / markup (.py); **size:** 15,009 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Node, TreeSource, TraversalBudget, NullSource; callables: clean_name, normalize_role, is_title_bar_role, _fold_label, is_title_bar_close, clip, flatten, _named, _seen, _repeats …
- **Imports:** __future__, math, re, time, unicodedata, collections.abc, dataclasses, typing, localdive.a11y.types, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/a11y/types.py`
- **Type:** source code / markup (.py); **size:** 1,609 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: Element, Snapshot, ElementSource; callables: center, snapshot
- **Imports:** __future__, dataclasses, typing, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/a11y/uia.py`
- **Type:** source code / markup (.py); **size:** 12,654 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: _UiaState, UiaSource; callables: _load_uia, _create_uia, _start_uia, _close_uia, __init__, close, __del__, __init__, _automation, _definitions …
- **Imports:** __future__, threading, time, traceback, collections.abc, concurrent.futures, contextlib, typing, localdive.a11y.base, localdive.a11y.types, localdive.perception.windows, comtypes
- **Inline audit comment:** added

### `src/localdive/actions/__init__.py`
- **Type:** source code / markup (.py); **size:** 143 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.actions.apps, localdive.actions.input
- **Inline audit comment:** added

### `src/localdive/actions/apps.py`
- **Type:** source code / markup (.py); **size:** 14,516 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** callables: _launch, _normalize, _default_start_menu_dirs, _collect_start_menu_shortcuts, _match_start_menu_shortcut, _default_desktop_entry_dirs, _read_desktop_entry, resolve_linux_desktop_entry, _desktop_entry_command, _lookup_app_path_registry …
- **Imports:** os, re, shlex, shutil, subprocess, sys, collections.abc, pathlib, urllib.parse, winreg
- **Inline audit comment:** added

### `src/localdive/actions/input.py`
- **Type:** source code / markup (.py); **size:** 16,136 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: InputBackend, _MouseInput, _InputEvent, PynputBackend, PynputActuator; callables: make_backend, _send_move, _x11_keyboard, position, move_to, mouse_down, mouse_up, scroll_by, key_down, key_up …
- **Imports:** atexit, ctypes, re, sys, time, unicodedata, collections.abc, contextlib, typing, localdive.perception.screen, localdive.safety.killswitch, localdive.actions.x11
- **Inline audit comment:** added

### `src/localdive/actions/macos.py`
- **Type:** source code / markup (.py); **size:** 7,832 bytes
- **Role:** Desktop action execution, input injection, command parsing or control surface.
- **Declarations:** types/classes: MacBackend; callables: _front_pid, __init__, position, move_to, mouse_down, mouse_up, scroll_by, key_down, key_up, type_character …
- **Imports:** __future__, os, time, Quartz, AppKit
- **Inline audit comment:** added

### `src/localdive/actions/x11.py`
- **Type:** source code / markup (.py); **size:** 11,200 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: _XkbDisplay, X11Keyboard; callables: _xlib, _levels, _pair, _plain, _text, _texts, __init__, __call__, close, __init__ …
- **Imports:** __future__, ctypes, ctypes.util, importlib.util, time, unicodedata, collections.abc, functools, pathlib, typing, Xlib, Xlib.ext
- **Inline audit comment:** added

### `src/localdive/agent/__init__.py`
- **Type:** source code / markup (.py); **size:** 0 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/agent/commands.py`
- **Type:** source code / markup (.py); **size:** 49,214 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Command, _Language; callables: _number, _without_case, _on, _toggle, _clicks, _press, _key_alone, _from_menu, _pick_from, _set …
- **Imports:** re, sys, unicodedata, collections.abc, dataclasses, functools, urllib.parse, localdive.agent.phrases, localdive.agent.targets
- **Inline audit comment:** added

### `src/localdive/agent/decision.py`
- **Type:** source code / markup (.py); **size:** 40,321 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: ActionOption, DecisionLoop; callables: _tokens, _relevance, rank_elements, _named_in, _quoted_text, _contains_text, _element_option, build_options, _focused_state, _snapshot_signature …
- **Imports:** __future__, difflib, inspect, json, re, time, collections.abc, dataclasses, datetime, functools, pathlib, typing
- **Inline audit comment:** added

### `src/localdive/agent/executor.py`
- **Type:** source code / markup (.py); **size:** 55,058 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: StepResult, _LookAgain, Executor; callables: _event, _unproven, _no_effect, _in_front, _no_window, _for_the_user, _landed, _field, _row, _whole …
- **Imports:** json, re, time, collections.abc, contextlib, dataclasses, datetime, functools, pathlib, typing, urllib.parse, PIL
- **Inline audit comment:** added

### `src/localdive/agent/finder.py`
- **Type:** source code / markup (.py); **size:** 18,915 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Spot, Finder; callables: spot_of, usable, innermost, same_app, title, short, _cut, role, box, __init__ …
- **Imports:** time, collections.abc, dataclasses, functools, typing, localdive, localdive.a11y.types, localdive.agent.result, localdive.agent.scene, localdive.agent.targets, localdive.events, localdive.grounding.ensemble
- **Inline audit comment:** added

### `src/localdive/agent/instant.py`
- **Type:** source code / markup (.py); **size:** 2,152 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: carry_out, _run, _pointing
- **Imports:** dataclasses, localdive.agent.commands, localdive.agent.executor, localdive.agent.result, localdive.safety.killswitch
- **Inline audit comment:** added

### `src/localdive/agent/loop.py`
- **Type:** source code / markup (.py); **size:** 27,467 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: ActionParseError, TargetNotFound, ToolCall, AgentLoop; callables: _boolean, _json_value, parse_json_calls, reply_calls, __init__, run, _validate_call, _execute_proven, _confirm_on_screen, _confirm …
- **Imports:** json, time, collections.abc, dataclasses, datetime, pathlib, typing, localdive, localdive.actions.apps, localdive.agent.commands, localdive.agent.executor, localdive.agent.prompts
- **Inline audit comment:** added

### `src/localdive/agent/phrases.py`
- **Type:** source code / markup (.py); **size:** 66,426 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/agent/prompts.py`
- **Type:** source code / markup (.py); **size:** 1,763 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: system_prompt, with_wishes, with_context
- **Imports:** localdive.agent.tools
- **Inline audit comment:** added

### `src/localdive/agent/result.py`
- **Type:** source code / markup (.py); **size:** 2,556 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: ConfirmationUnavailable, CommandFailed, AgentResult; callables: declined, time_limit, failure, __init__, __init__
- **Imports:** dataclasses, localdive.interfaces, localdive.safety.killswitch
- **Inline audit comment:** added

### `src/localdive/agent/route.py`
- **Type:** source code / markup (.py); **size:** 1,765 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: route, _route
- **Imports:** localdive, localdive.agent.commands, localdive.decide.types, localdive.events
- **Inline audit comment:** added

### `src/localdive/agent/scene.py`
- **Type:** source code / markup (.py); **size:** 5,824 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Scene; callables: holds, center, distance, desktop_box, control_at, changed, dirty_box, same_view, moving_area, _in_use …
- **Imports:** dataclasses, PIL, localdive.a11y.types, localdive.interfaces, localdive.perception.change, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/agent/scope.py`
- **Type:** source code / markup (.py); **size:** 3,058 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: ScopedWindows; callables: scoped, __init__, matches, windows, target, activate, close, minimize, bring_forward, _open_apps_fix
- **Imports:** __future__, localdive.agent.result, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/agent/targets.py`
- **Type:** source code / markup (.py); **size:** 19,871 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** types/classes: Reading; callables: fold, clean, _kinds, split_kind, readings, place_of, sides, window_named, _parts, normal …
- **Imports:** re, unicodedata, collections.abc, dataclasses, functools, localdive.a11y.types, localdive.grounding, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/agent/tools.py`
- **Type:** source code / markup (.py); **size:** 3,846 bytes
- **Role:** Task planning, agent orchestration, task/session loop or decision logic.
- **Declarations:** callables: _schema, normalize_mode, tool_schemas, tool_names
- **Imports:** copy, typing
- **Inline audit comment:** added

### `src/localdive/api.py`
- **Type:** source code / markup (.py); **size:** 23,417 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: _UnavailableGrounder, Runtime; callables: _question_open, _refuse_while_asking, configure, use_runtime, attach_overlay, attach_voice, _get_runtime, _policy, _ask, action_log …
- **Imports:** threading, collections.abc, contextlib, contextvars, dataclasses, pathlib, typing, urllib.parse, numpy, platformdirs, localdive, localdive.a11y.types
- **Inline audit comment:** added

### `src/localdive/benchmark/__init__.py`
- **Type:** source code / markup (.py); **size:** 52 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/benchmark/duplex.py`
- **Type:** source code / markup (.py); **size:** 7,959 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Stamp; callables: stamp, measure, environment, percentile90, result, summary, report, phase_status, fake_run, record
- **Imports:** __future__, os, platform, statistics, dataclasses, importlib, typing, localdive, localdive.session.events, localdive.benchmark.simulated
- **Inline audit comment:** added

### `src/localdive/benchmark/grounding.py`
- **Type:** source code / markup (.py); **size:** 7,148 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: LabeledTarget; callables: default_dataset_dir, point_in_box, _parse_box, load_grounding_dataset, resolve_eyes_info, run_grounding_benchmark
- **Imports:** __future__, json, statistics, time, dataclasses, pathlib, typing, PIL, localdive, localdive.benchmark.duplex, localdive.config, localdive.interfaces
- **Inline audit comment:** added

### `src/localdive/benchmark/grounding_data/01_settings_dialog.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 509 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/01_settings_dialog.png`
- **Type:** binary / media / bundled asset (.png); **size:** 15,074 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/02_editor_toolbar.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 495 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/02_editor_toolbar.png`
- **Type:** binary / media / bundled asset (.png); **size:** 10,445 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/03_confirmation_modal.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 385 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/03_confirmation_modal.png`
- **Type:** binary / media / bundled asset (.png); **size:** 14,640 bytes
- **Role:** Binary or visual asset used by the application, documentation, tests or packaging.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/grounding_data/README.md`
- **Type:** documentation (.md); **size:** 833 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/benchmark/live.py`
- **Type:** source code / markup (.py); **size:** 7,329 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: collect, set_muted, session_voice_models, live_run
- **Imports:** __future__, queue, time, collections.abc, typing, localdive, localdive.benchmark.duplex, localdive.session.events, localdive.config, localdive.voice, localdive, localdive.config
- **Inline audit comment:** added

### `src/localdive/benchmark/simulated.py`
- **Type:** source code / markup (.py); **size:** 4,313 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: _Listener, _Speaker, _Voice, _Backend; callables: _attempt, run, __init__, hold, mute, close, say, __init__, speak, stop …
- **Imports:** __future__, queue, threading, time, collections.abc, typing, localdive.benchmark.duplex, localdive.session.duplex, localdive.session.events
- **Inline audit comment:** added

### `src/localdive/cli.py`
- **Type:** source code / markup (.py); **size:** 51,846 bytes
- **Role:** Application entry point, startup wiring or command-line bootstrap.
- **Declarations:** types/classes: _TemporaryOverlay, MemoryStatus; callables: _config_error, _load_cli_config, _instance_control, _autostart_manager, run_headless, up, root, benchmark_duplex, benchmark_grounding, up_command …
- **Imports:** importlib.util, json, math, os, platform, queue, shlex, shutil, subprocess, sys, threading, time
- **Inline audit comment:** added

### `src/localdive/config.py`
- **Type:** source code / markup (.py); **size:** 17,217 bytes
- **Role:** Configuration, settings, provider preferences or environment loading.
- **Declarations:** callables: config_path, _profile_data, available_profiles, available_deciders, available_voice_presets, normalize_language, resolve_voice, resolve_decider, _connection, configured_secrets …
- **Imports:** json, os, re, sys, collections.abc, copy, functools, importlib.resources, pathlib, typing, urllib.parse, tomli_w
- **Inline audit comment:** added

### `src/localdive/decide/__init__.py`
- **Type:** source code / markup (.py); **size:** 225 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** .engine, .types
- **Inline audit comment:** added

### `src/localdive/decide/calibrate.py`
- **Type:** source code / markup (.py); **size:** 2,738 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: _valid_temperature, rescale, temperature_for, load_calibration
- **Imports:** __future__, json, math, collections.abc, importlib, pathlib, typing
- **Inline audit comment:** added

### `src/localdive/decide/calibration/deem-4b.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 420 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/decide/calibration/karar-4b.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 420 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/decide/calibration/wahler-4b.json`
- **Type:** JSON configuration / data / fixture (.json); **size:** 416 bytes
- **Role:** Structured data, application configuration, test fixture or captured results.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/decide/engine.py`
- **Type:** source code / markup (.py); **size:** 7,203 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: JevDecider; callables: make_decider, __init__, load, decide, _from_tokens, _from_answers, _messages
- **Imports:** __future__, json, time, collections, collections.abc, dataclasses, pathlib, typing, httpx, PIL, localdive.providers, .calibrate
- **Inline audit comment:** added

### `src/localdive/decide/prompt.py`
- **Type:** source code / markup (.py); **size:** 6,338 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: CompiledField, CompiledPrompt; callables: _text, _options, compile_request, chat_messages, render_tail, render_prompt
- **Imports:** __future__, json, dataclasses, typing, .types
- **Inline audit comment:** added

### `src/localdive/decide/readout.py`
- **Type:** source code / markup (.py); **size:** 979 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: answer_logits, softmax
- **Imports:** __future__, math, collections.abc
- **Inline audit comment:** added

### `src/localdive/decide/types.py`
- **Type:** source code / markup (.py); **size:** 1,341 bytes
- **Role:** Shared types, utilities, schemas, logging or common support routines.
- **Declarations:** types/classes: Question, FieldResult, Decision, Decider; callables: load, decide
- **Imports:** __future__, dataclasses, typing, PIL
- **Inline audit comment:** added

### `src/localdive/doctor.png`
- **Type:** binary / media / bundled asset (.png); **size:** 9,071 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `src/localdive/doctor.py`
- **Type:** source code / markup (.py); **size:** 14,602 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: Check; callables: prove, prove_models, ping_models, _ping, _attempt, _permissions, _may_record, _responsible_app, _screenshot, _controls …
- **Imports:** __future__, os, platform, sys, time, collections.abc, dataclasses, importlib, typing, httpx, PIL, localdive.agent.tools
- **Inline audit comment:** added

### `src/localdive/events.py`
- **Type:** source code / markup (.py); **size:** 853 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: EventBus; callables: __init__, on, emit, unsubscribe
- **Imports:** collections, collections.abc, threading, typing
- **Inline audit comment:** added

### `src/localdive/gpu.py`
- **Type:** source code / markup (.py); **size:** 2,497 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: adapter_memory_gb, windows_sizes, registry_size, linux_sizes
- **Imports:** __future__, sys, collections.abc, pathlib, winreg
- **Inline audit comment:** added

### `src/localdive/grounding/__init__.py`
- **Type:** source code / markup (.py); **size:** 299 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.grounding.ensemble, localdive.grounding.grounder
- **Inline audit comment:** added

### `src/localdive/grounding/answer.py`
- **Type:** source code / markup (.py); **size:** 5,396 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: read_answer, _numbers, _read, _number, point_from, place, no_position
- **Imports:** json, math, re, typing, localdive.interfaces
- **Inline audit comment:** added

### `src/localdive/grounding/deixis.py`
- **Type:** source code / markup (.py); **size:** 2,230 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: schema_for, build_deixis_prompt
- **Imports:** typing
- **Inline audit comment:** added

### `src/localdive/grounding/ensemble.py`
- **Type:** source code / markup (.py); **size:** 7,775 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: EnsembleGrounder; callables: _annotate_candidates, __init__, locate, _call, _safe_call, _locate_fallback, _locate_parallel, _arbitrate
- **Imports:** __future__, json, math, concurrent.futures, contextlib, typing, PIL, localdive.grounding.grounder, localdive.interfaces, localdive.perception.windows, localdive.providers.openai_compat
- **Inline audit comment:** added

### `src/localdive/grounding/generic_json.py`
- **Type:** source code / markup (.py); **size:** 539 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: build_generic_prompt
- **Imports:** localdive.grounding.deixis
- **Inline audit comment:** added

### `src/localdive/grounding/grounder.py`
- **Type:** source code / markup (.py); **size:** 6,265 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Adapter, VLMLocator; callables: adapter_for, clean_target, close_up, _area, __init__, locate, _ask, _fit
- **Imports:** math, re, collections.abc, dataclasses, typing, PIL, localdive.grounding.answer, localdive.grounding.deixis, localdive.grounding.generic_json, localdive.grounding.holo, localdive.grounding.os_atlas, localdive.grounding.qwen25_vl
- **Inline audit comment:** added

### `src/localdive/grounding/holo.py`
- **Type:** source code / markup (.py); **size:** 190 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: build_holo_prompt
- **Imports:** localdive.grounding.deixis
- **Inline audit comment:** added

### `src/localdive/grounding/os_atlas.py`
- **Type:** source code / markup (.py); **size:** 1,656 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: build_os_atlas_prompt, parse_os_atlas
- **Imports:** math, re, localdive.grounding.answer, localdive.interfaces
- **Inline audit comment:** added

### `src/localdive/grounding/qwen25_vl.py`
- **Type:** source code / markup (.py); **size:** 1,331 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: build_qwen25_vl_prompt, parse_qwen25_vl
- **Imports:** re, localdive.grounding.answer, localdive.grounding.uitars, localdive.interfaces
- **Inline audit comment:** added

### `src/localdive/grounding/uitars.py`
- **Type:** source code / markup (.py); **size:** 2,364 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** callables: build_uitars_prompt, _round_by_factor, _ceil_by_factor, _floor_by_factor, smart_resize, parse_uitars
- **Imports:** math, localdive.grounding.answer, localdive.interfaces
- **Inline audit comment:** added

### `src/localdive/hotkeys/__init__.py`
- **Type:** source code / markup (.py); **size:** 9,319 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: HotkeyError, Hotkey, GlobalHotkeys; callables: parse_hotkey, _system, _choices, _news, __init__, __init__, defaults, start, stop, _register …
- **Imports:** __future__, logging, os, re, sys, threading, time, collections.abc, contextlib, dataclasses, pathlib, typing
- **Inline audit comment:** added

### `src/localdive/hotkeys/macos.py`
- **Type:** source code / markup (.py); **size:** 5,526 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: _EventType, _HotkeyId, Registration; callables: _code_of, key_state, _on_main_thread, _shortcuts_of_macos, _code, __init__, close, _open, _release, _handle …
- **Imports:** __future__, ctypes, itertools, threading, collections.abc, concurrent.futures, ctypes, typing, objc, Quartz, AppKit, PyObjCTools
- **Inline audit comment:** added

### `src/localdive/hotkeys/windows.py`
- **Type:** source code / markup (.py); **size:** 5,752 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Registration; callables: key_state, _code, _typed_with_alt_gr, _is_down, __init__, close, _run
- **Imports:** __future__, ctypes, threading, collections.abc, concurrent.futures, ctypes, localdive.hotkeys
- **Inline audit comment:** added

### `src/localdive/hotkeys/x11.py`
- **Type:** source code / markup (.py); **size:** 4,003 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** types/classes: Registration; callables: key_state, _connect, _code, _is_down, __init__, close, _grab, _run
- **Imports:** __future__, os, select, threading, collections.abc, typing, Xlib, Xlib.display, Xlib.error, localdive.hotkeys
- **Inline audit comment:** added

### `src/localdive/install.py`
- **Type:** source code / markup (.py); **size:** 5,169 bytes
- **Role:** Build, installation, update, diagnostics or release tooling.
- **Declarations:** types/classes: NoRuntime, Plan; callables: plan, _plan, models_of, _has, no_runtime, recommend_profile, too_large, keep_settings, __init__, pulls …
- **Imports:** __future__, shutil, sys, dataclasses, pathlib, typing, localdive.config, localdive.providers.detect
- **Inline audit comment:** added

### `src/localdive/interfaces.py`
- **Type:** source code / markup (.py); **size:** 4,143 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Shot, Point, BrainReply, ModelError, Screen, Grounder, Brain, Actuator …; callables: __post_init__, __init__, capture, locate, step, move, click, double_click, right_click, drag …
- **Imports:** math, dataclasses, typing, numpy, PIL, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/ledger.py`
- **Type:** source code / markup (.py); **size:** 18,169 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: Origin, _Open, _Scope, Ledger, TimedScreen, TimedActuator; callables: _merge, configure, task, span, start, stop, mark, note, note_ollama, note_usage …
- **Imports:** json, math, threading, time, collections, collections.abc, contextlib, dataclasses, pathlib, typing
- **Inline audit comment:** added

### `src/localdive/linux_session.py`
- **Type:** source code / markup (.py); **size:** 2,026 bytes
- **Role:** Operating-system integration, accessibility tree or platform-specific desktop backend.
- **Declarations:** callables: _session_manager, adopt_desktop
- **Imports:** os, subprocess, pathlib
- **Inline audit comment:** added

### `src/localdive/mcp_server.py`
- **Type:** source code / markup (.py); **size:** 21,756 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: RiskConfirmation; callables: _can_elicit, _approved, _policy, _target_closes_window, _checked, create_server, parse_address, main, _action_confirmation, _click_confirmation …
- **Imports:** asyncio, json, socket, sys, collections.abc, typing, anyio, mcp.server.mcpserver, mcp.types, pydantic, localdive, localdive.agent.result
- **Inline audit comment:** added

### `src/localdive/models.toml`
- **Type:** build / runtime configuration (.toml); **size:** 3,305 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/overlay/__init__.py`
- **Type:** source code / markup (.py); **size:** 227 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/overlay/app.py`
- **Type:** source code / markup (.py); **size:** 33,026 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: ScriptEvent, FakeEventBus, FakeSession, TrayController, _GlideState, SessionOverlay, _ActionQueue, OverlayApp; callables: _tray_icon, _set_dpi_awareness, run_up, __init__, subscribe, publish, __init__, start, submit_text, cancel …
- **Imports:** __future__, logging, queue, signal, sys, threading, time, collections.abc, contextlib, dataclasses, typing, PySide6.QtCore
- **Inline audit comment:** added

### `src/localdive/overlay/compositor.py`
- **Type:** source code / markup (.py); **size:** 2,277 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: _screen_number, x11_compositor_running
- **Imports:** __future__, ctypes, ctypes.util, os, re, sys
- **Inline audit comment:** added

### `src/localdive/overlay/confirm.py`
- **Type:** source code / markup (.py); **size:** 10,704 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: InlineConfirm, ConfirmCard; callables: spoken_answer, _color, ask_confirm, __init__, _display_option, choose, eventFilter, keyPressEvent, _apply_styles, __init__ …
- **Imports:** __future__, PySide6.QtCore, PySide6.QtGui, PySide6.QtWidgets, localdive.overlay, localdive.overlay.theme, localdive.voice.commands
- **Inline audit comment:** added

### `src/localdive/overlay/model_settings.py`
- **Type:** source code / markup (.py); **size:** 60,948 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: _ChevronComboBox, _ModelItemDelegate, _ScanState, ModelSettingsDialog, ModelCheckDialog; callables: _resolve_palette, _dialog_icon, _apply_dialog_theme, _format_model_size, _is_embedding_model, _catalog_vision_lookup, _infer_vision, _catalog_decider_entry, _detect_hardware, __init__ …
- **Imports:** __future__, platform, sys, tempfile, threading, time, collections.abc, contextlib, copy, pathlib, typing, PySide6.QtCore
- **Inline audit comment:** added

### `src/localdive/overlay/pill.py`
- **Type:** source code / markup (.py); **size:** 54,326 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: GlassPanel, StatusDot, IdleOrb, ElidedLabel, CommandLineEdit, FadingLabel, MicWaveButton, ActionState …; callables: css, rule, tinted_standard_icon, _gear_icon, __init__, fade, _finish_fade, body_rect, paintEvent, __init__ …
- **Imports:** __future__, math, sys, collections, dataclasses, enum, PySide6.QtCore, PySide6.QtGui, PySide6.QtWidgets, localdive.interfaces, localdive.overlay, localdive.overlay.confirm
- **Inline audit comment:** added

### `src/localdive/overlay/pointer.py`
- **Type:** source code / markup (.py); **size:** 25,348 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: PointerLayer, PointerOverlay; callables: exclude_from_capture, _exclude_windows, _exclude_macos, screen_index, __init__, screen_name, origin, device_pixel_ratio, global_geometry, to_local …
- **Imports:** __future__, collections.abc, PySide6.QtCore, PySide6.QtGui, PySide6.QtWidgets, localdive.overlay, localdive.overlay.compositor, localdive.overlay.theme, ctypes, objc, AppKit
- **Inline audit comment:** added

### `src/localdive/overlay/strings.py`
- **Type:** source code / markup (.py); **size:** 78,538 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** callables: resolve_locale, system_locale, layout_direction, text, format_text, mic_label
- **Imports:** __future__, PySide6.QtCore
- **Inline audit comment:** added

### `src/localdive/overlay/theme.py`
- **Type:** source code / markup (.py); **size:** 7,943 bytes
- **Role:** Desktop UI, floating overlay, pointer guidance or visual target annotation.
- **Declarations:** types/classes: Status, Palette; callables: _font_stack, font, rgba, set_reduced_motion, reduced_motion, motion_duration, _os_prefers_reduced_motion, _gnome_animations_disabled, draw_shadow, draw_glass …
- **Imports:** __future__, functools, shutil, subprocess, sys, enum, PySide6.QtCore, PySide6.QtGui, AppKit, ctypes
- **Inline audit comment:** added

### `src/localdive/perception/__init__.py`
- **Type:** source code / markup (.py); **size:** 183 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.perception.screen
- **Inline audit comment:** added

### `src/localdive/perception/change.py`
- **Type:** source code / markup (.py); **size:** 8,344 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: ScreenSignature; callables: _measure, difference, changed_box, sign, moved_on, wait_until_still, _pixels, _pieces
- **Imports:** __future__, math, time, collections.abc, dataclasses, numpy, PIL, localdive.interfaces, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/perception/macos.py`
- **Type:** source code / markup (.py); **size:** 6,509 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: MacWindows; callables: attribute, window_id, _process_info, read, activate, close, minimize, _element, _wait_gone, parent …
- **Imports:** __future__, ctypes, os, struct, time, pathlib, typing, ApplicationServices, objc, Quartz, AppKit, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/perception/screen.py`
- **Type:** source code / markup (.py); **size:** 13,266 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: _WinRect, WindowInfo, MSSScreen; callables: enable_dpi_awareness, _load_win32_dpi_functions, _cached_win32_dpi_functions, _windows_display_scale, _read_x11_resources, _parse_xft_dpi, _env_display_scale, _x11_display_scale, _cursor_position, downscale …
- **Imports:** base64, ctypes, math, os, subprocess, sys, collections.abc, contextlib, dataclasses, functools, io, typing
- **Inline audit comment:** added

### `src/localdive/perception/win32.py`
- **Type:** source code / markup (.py); **size:** 11,721 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: _MouseInput, _Input, _Process, Win32Windows; callables: _is_front, _box, _cloaked, _title, _class_name, _pid, _image, _runs_elevated, _self_elevated, _description …
- **Imports:** __future__, ctypes, time, collections.abc, ctypes, ctypes.wintypes, functools, pathlib, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/perception/windows.py`
- **Type:** source code / markup (.py); **size:** 6,120 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: Window, WindowSource, NoWindows, DesktopWindows; callables: make_windows, _platform_windows, ancestors, _tmux_clients, windows, target, activate, close, minimize, __init__ …
- **Imports:** __future__, os, subprocess, sys, collections.abc, contextlib, dataclasses, functools, typing, localdive.perception.x11, localdive.perception.win32, localdive.perception.macos
- **Inline audit comment:** added

### `src/localdive/perception/x11.py`
- **Type:** source code / markup (.py); **size:** 9,183 bytes
- **Role:** Screen capture, visual perception, OCR or frame preprocessing.
- **Declarations:** types/classes: X11Windows; callables: _seen, __init__, read, activate, close, minimize, _request, _wait_hidden, _visible, parent …
- **Imports:** __future__, time, contextlib, pathlib, threading, typing, Xlib, Xlib.protocol, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/providers/__init__.py`
- **Type:** source code / markup (.py); **size:** 4,408 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** callables: _resolve_api_key, _wants_api_key, make_brain
- **Imports:** os, typing, httpx, localdive.config, localdive.interfaces, localdive.providers.detect, localdive.providers.ollama, localdive.providers.openai_compat
- **Inline audit comment:** added

### `src/localdive/providers/detect.py`
- **Type:** source code / markup (.py); **size:** 2,933 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: RuntimeInfo, _RuntimeSpec; callables: detect_runtimes, _ask
- **Imports:** concurrent.futures, dataclasses, httpx
- **Inline audit comment:** added

### `src/localdive/providers/ollama.py`
- **Type:** source code / markup (.py); **size:** 10,724 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: OllamaBrain, OllamaClient; callables: _native_messages, __init__, load, step, first_token, stream, _payload, _emit, _errors, _status_error …
- **Imports:** json, time, collections.abc, contextlib, typing, httpx, localdive, localdive.interfaces, localdive.providers.openai_compat
- **Inline audit comment:** added

### `src/localdive/providers/openai_compat.py`
- **Type:** source code / markup (.py); **size:** 17,692 bytes
- **Role:** LLM/provider integration, model selection, prompts or inference adapter.
- **Declarations:** types/classes: ProviderError, OpenAICompatBrain; callables: strip_reasoning, json_text, token_table, _ask_for_json, error_text, model_error, request_errors, image_data_url, vision_message, parse_tool_call …
- **Imports:** base64, json, math, time, collections.abc, contextlib, io, typing, httpx, PIL, localdive, localdive.config
- **Inline audit comment:** added

### `src/localdive/report.py`
- **Type:** source code / markup (.py); **size:** 11,642 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** types/classes: RunReport, RunLog; callables: describe_error, fix_for, failure, _seconds, _action_target, print_events, log_path, logged_run, use_safe_output, __init__ …
- **Imports:** platform, re, sys, time, collections.abc, contextlib, pathlib, typing, platformdirs, localdive, localdive.config, localdive.events
- **Inline audit comment:** added

### `src/localdive/safety/__init__.py`
- **Type:** source code / markup (.py); **size:** 334 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.safety.killswitch, localdive.safety.policy, localdive.safety.takeover
- **Inline audit comment:** added

### `src/localdive/safety/killswitch.py`
- **Type:** source code / markup (.py); **size:** 3,165 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: StoppedError, PausedError, KillSwitch; callables: __init__, stopped, paused, stop, pause, resume, reset, check, wait, during …
- **Imports:** time, collections.abc, contextlib, queue, threading, typing, localdive.events
- **Inline audit comment:** added

### `src/localdive/safety/policy.py`
- **Type:** source code / markup (.py); **size:** 24,183 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: PolicyDecision, SafetyPolicy; callables: _collapse_key, _canonical_key, _normalize_keys, _truthy, press_risk, is_system_dialog, _in, _valid_card_number, __init__, judge …
- **Imports:** re, dataclasses, typing, urllib.parse, localdive.agent.targets, localdive.perception.windows
- **Inline audit comment:** added

### `src/localdive/safety/takeover.py`
- **Type:** source code / markup (.py); **size:** 6,079 bytes
- **Role:** Safety, permissions, approval gates, privacy filters or credential protection.
- **Declarations:** types/classes: TakeoverWatcher; callables: _distance, __init__, active, poll_once, start, close, __enter__, __exit__, _run, _read_position …
- **Imports:** __future__, math, threading, time, collections.abc, typing, localdive.events, localdive.safety.killswitch
- **Inline audit comment:** added

### `src/localdive/session/__init__.py`
- **Type:** source code / markup (.py); **size:** 223 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.session.duplex, localdive.session.events
- **Inline audit comment:** added

### `src/localdive/session/autostart.py`
- **Type:** source code / markup (.py); **size:** 5,802 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: AutostartManager; callables: _python, _desktop_argument, __init__, enable, disable, refresh, status, _macos_path, _linux_path, _registry
- **Imports:** __future__, os, plistlib, subprocess, sys, pathlib, types, winreg
- **Inline audit comment:** added

### `src/localdive/session/backend.py`
- **Type:** source code / markup (.py); **size:** 8,703 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: LocalBackend; callables: context_text, _clip, _command, __init__, preload, reset_stop, route, run, answer, _question …
- **Imports:** __future__, itertools, threading, collections.abc, typing, localdive.interfaces, localdive.session.duplex, localdive, localdive, localdive.perception.screen, localdive.providers.openai_compat
- **Inline audit comment:** added

### `src/localdive/session/bus.py`
- **Type:** source code / markup (.py); **size:** 83 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** localdive.session.events
- **Inline audit comment:** added

### `src/localdive/session/duplex.py`
- **Type:** source code / markup (.py); **size:** 33,282 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Backend, _Reply, _Request, _Question, _Speech, DuplexSession; callables: _explain, create_local_session, preload, route, run, answer, cancel, __init__, add, end …
- **Imports:** __future__, itertools, logging, queue, re, threading, time, collections, collections.abc, dataclasses, typing, localdive
- **Inline audit comment:** added

### `src/localdive/session/events.py`
- **Type:** source code / markup (.py); **size:** 2,044 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: Event, EventBus; callables: __init__, publish, subscribe, stream
- **Imports:** __future__, asyncio, queue, threading, time, collections.abc, dataclasses
- **Inline audit comment:** added

### `src/localdive/session/instance.py`
- **Type:** source code / markup (.py); **size:** 7,630 bytes
- **Role:** Local service, inter-process bridge, network transport, MCP or session protocol.
- **Declarations:** types/classes: _InstanceState, InstanceControl; callables: instance_directory, notify_instance, _take, _receive_message, read, write, __init__, start, close, _serve …
- **Imports:** __future__, json, os, secrets, socket, sys, threading, time, collections.abc, contextlib, dataclasses, pathlib
- **Inline audit comment:** added

### `src/localdive/voice/__init__.py`
- **Type:** source code / markup (.py); **size:** 270 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `src/localdive/voice/audio.py`
- **Type:** source code / markup (.py); **size:** 19,538 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: AudioError, SilentMicrophone, Device, Microphone, AudioPlayer; callables: _portaudio, _default_device_index, check_device_rate, refresh_devices, list_devices, _host_api_rank, _clean_name, _strip_wave_suffix, _logical_name, _is_mme_truncation …
- **Imports:** __future__, threading, time, collections, collections.abc, dataclasses, types, typing, numpy, sounddevice
- **Inline audit comment:** added

### `src/localdive/voice/commands.py`
- **Type:** source code / markup (.py); **size:** 14,100 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** callables: _tokens, _has_no_spaces, _plain, _words, _phrases, _only, fixed_request, is_question, is_plain_no, yes_or_no …
- **Imports:** __future__, unicodedata, collections.abc, difflib, typing
- **Inline audit comment:** added

### `src/localdive/voice/echo.py`
- **Type:** source code / markup (.py); **size:** 7,564 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: EchoFilter; callables: _power, _smooth, __init__, played, reference, clean, _forget, _rewind, _filter, _filter_part …
- **Imports:** __future__, threading, numpy, localdive.voice.audio
- **Inline audit comment:** added

### `src/localdive/voice/listener.py`
- **Type:** source code / markup (.py); **size:** 9,939 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: Detector, Recognizer, Sentences, Listener; callables: _rms, _keep, is_speech, reset, begin, __init__, feed, hold, reset, _begin …
- **Imports:** __future__, queue, threading, time, collections, collections.abc, typing, numpy, localdive, localdive.voice.audio, localdive.voice.echo, localdive.voice.stt
- **Inline audit comment:** added

### `src/localdive/voice/models.py`
- **Type:** source code / markup (.py); **size:** 15,891 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: ModelError, ChecksumError, ModelInfo; callables: get, cache_root, sha256_file, format_size, _file_name, _is_archive, _sidecar, _recorded_digest, _single_child, _digest_matches …
- **Imports:** __future__, hashlib, shutil, tarfile, threading, time, collections.abc, dataclasses, pathlib, typing, urllib.parse, httpx
- **Inline audit comment:** added

### `src/localdive/voice/setup.py`
- **Type:** source code / markup (.py); **size:** 10,174 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoiceUnavailable, VoiceSetup; callables: _ignore, microphone_unavailable, microphone_silent, __init__, __init__, missing, require, download, listener, speaker …
- **Imports:** __future__, importlib.util, queue, sys, threading, time, collections.abc, typing, localdive.config, localdive.report, localdive.voice, localdive.voice.commands
- **Inline audit comment:** added

### `src/localdive/voice/stt.py`
- **Type:** source code / markup (.py); **size:** 8,418 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: STTError, Utterance, SherpaSTT, _WholeUtterance; callables: whisper_language, _pick, build_recognizer, load_stt, feed, text, __init__, begin, transcribe, __init__ …
- **Imports:** __future__, logging, time, pathlib, typing, httpx, numpy, sherpa_onnx, localdive.voice.models
- **Inline audit comment:** added

### `src/localdive/voice/tts.py`
- **Type:** source code / markup (.py); **size:** 10,518 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: TTSError, Speaker, SherpaTTS; callables: _pick, _or_empty, voice_sid, build_tts, load_tts, make_tts, __init__, _synthesize, speak, _work …
- **Imports:** __future__, threading, collections.abc, pathlib, httpx, numpy, sherpa_onnx, localdive.voice.audio, localdive.voice.models, localdive.voice.voxcpm
- **Inline audit comment:** added

### `src/localdive/voice/vad.py`
- **Type:** source code / markup (.py); **size:** 1,348 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VadError, SpeechDetector; callables: __init__, is_speech, reset
- **Imports:** __future__, pathlib, numpy, sherpa_onnx
- **Inline audit comment:** added

### `src/localdive/voice/voxcpm.py`
- **Type:** source code / markup (.py); **size:** 5,198 bytes
- **Role:** Voice capture, speech recognition, voice activity detection or spoken interaction.
- **Declarations:** types/classes: VoxCPMTTS; callables: _optional_string, _path_string, __init__, from_settings, _synthesize, _load_model
- **Imports:** __future__, importlib, pathlib, typing, numpy, localdive.voice.audio, localdive.voice.tts
- **Inline audit comment:** added

### `SUPPORT.md`
- **Type:** documentation (.md); **size:** 616 bytes
- **Role:** Documentation, project guidance, change log or technical explanation.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/conftest.py`
- **Type:** test / benchmark (.py); **size:** 3,696 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _BlockedWindows; callables: _run_log_outside_the_home_folder, _user_folders_of_the_test, _blocked_screen, _blocked_input, _no_real_desktop, folder, _blocked
- **Imports:** os, collections.abc, functools, importlib.util, pathlib, mss, pytest
- **Inline audit comment:** added

### `tests/desktop/assets/landscape.svg`
- **Type:** test / benchmark (.svg); **size:** 851 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/desktop/assets/map.svg`
- **Type:** test / benchmark (.svg); **size:** 999 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/desktop/assets/market.svg`
- **Type:** test / benchmark (.svg); **size:** 1,076 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/desktop/drivers.py`
- **Type:** test / benchmark (.py); **size:** 8,702 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Watch, Microphone, Utterance, Recognizer, Detector, Voice; callables: write_config, through_api, through_mcp, record_session, through_bar, through_talk_key, answer, call, note, create_and_listen …
- **Imports:** asyncio, json, sys, threading, time, collections.abc, pathlib, typing, localdive.config, localdive, localdive.config, mcp
- **Inline audit comment:** added

### `tests/desktop/linux-desktop.sh`
- **Type:** test / benchmark (.sh); **size:** 642 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tests/desktop/page.html`
- **Type:** test / benchmark (.html); **size:** 1,774 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** added

### `tests/desktop/practice_app.py`
- **Type:** test / benchmark (.py); **size:** 22,631 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Canvas, PhotoScene, Presses, Window; callables: news, _activate_macos, main, __init__, card_place, paintEvent, mousePressEvent, mouseMoveEvent, mouseReleaseEvent, __init__ …
- **Imports:** argparse, contextlib, json, os, sys, threading, time, collections.abc, pathlib, PySide6.QtCore, PySide6.QtGui, PySide6.QtSvg
- **Inline audit comment:** added

### `tests/desktop/run.py`
- **Type:** test / benchmark (.py); **size:** 48,726 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Run, Mouse; callables: shot, actions_file, action_lines, mode_of, execute, use_cli, use_driver, words_for_bar, use_bar, fits …
- **Imports:** argparse, contextlib, hashlib, json, os, platform, re, shutil, statistics, subprocess, sys, tempfile
- **Inline audit comment:** added

### `tests/desktop/tasks.py`
- **Type:** test / benchmark (.py); **size:** 16,380 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Task; callables: _opened
- **Imports:** sys, dataclasses, typing
- **Inline audit comment:** added

### `tests/desktop/test_judge.py`
- **Type:** test / benchmark (.py); **size:** 28,718 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: verdict, test_names_are_unique, test_true_success_passes, test_success_without_effect_is_a_false_claim, test_printed_done_without_effect_is_false_even_when_the_task_reports_failure, test_clicking_twice_fails, test_done_but_reported_as_failure_fails, test_click_that_never_reached_the_app_is_counted, test_change_in_another_window_fails, test_needless_question_fails …
- **Imports:** json, sys, contextlib, pathlib, types, typing, pytest, run, run, tasks, localdive, localdive
- **Inline audit comment:** added

### `tests/desktop/test_practice_app.py`
- **Type:** test / benchmark (.py); **size:** 2,861 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeApp, FakeRunningApplication; callables: test_buttons_without_another_effect_show_a_line, test_everything_else_shows_nothing, test_every_language_has_every_line, test_picture_assets_are_local_apache_licensed_and_renderable, test_activate_macos_is_noop_outside_darwin, test_activate_macos_activates_current_app_on_darwin, activateWithOptions_, currentApplication
- **Imports:** sys, types, pathlib, xml.etree, pytest, practice_app, PySide6.QtSvg
- **Inline audit comment:** added

### `tests/desktop/test_real.py`
- **Type:** test / benchmark (.py); **size:** 6,071 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: practice, reaches, inside, center, actuator, test_front_window_is_the_target, test_window_can_be_brought_to_the_front, test_accessibility_sees_every_control, test_click_lands_on_the_button, test_typed_text_arrives_unchanged …
- **Imports:** os, sys, time, collections.abc, pathlib, typing, pytest, worlds, localdive.actions.input, localdive.perception.windows, localdive.perception.windows, localdive.a11y
- **Inline audit comment:** added

### `tests/desktop/test_spoken.py`
- **Type:** test / benchmark (.py); **size:** 4,516 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Overlay; callables: practice, overlay, held, test_a_spoken_request_clicks_the_button_once, __init__, events, wait, found
- **Imports:** contextlib, json, os, subprocess, sys, time, collections.abc, pathlib, typing, pytest, worlds, pynput.keyboard
- **Inline audit comment:** added

### `tests/desktop/worlds.py`
- **Type:** test / benchmark (.py); **size:** 15,157 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: NotReady, PracticeWindow, World, Practice, Calculator, Editor, Browser, Handler; callables: wait_for, spawn, end, _ax_texts, _pids, __init__, open, read, __init__, start …
- **Imports:** contextlib, json, os, shutil, subprocess, sys, tempfile, threading, time, collections.abc, http.server, pathlib
- **Inline audit comment:** added

### `tests/fake_desktop.py`
- **Type:** test / benchmark (.py); **size:** 13,079 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Control, Pane, Clock, Monitor, Desktop; callables: button, __init__, monotonic, sleep, after, __init__, windows, target, activate, close …
- **Imports:** time, collections.abc, dataclasses, typing, PIL, localdive.a11y.types, localdive.interfaces, localdive.perception.windows
- **Inline audit comment:** added

### `tests/fixtures/decide/mock_desktop_http_replay.json`
- **Type:** test / benchmark (.json); **size:** 4,161 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/ollama_generate.json`
- **Type:** test / benchmark (.json); **size:** 602 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/ollama_handwritten_gemma4_e4b.json`
- **Type:** test / benchmark (.json); **size:** 693 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/ollama_handwritten_qwen3_5_9b.json`
- **Type:** test / benchmark (.json); **size:** 693 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/openai_completions.json`
- **Type:** test / benchmark (.json); **size:** 556 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/recorded_qwen2vl_desktop.json`
- **Type:** test / benchmark (.json); **size:** 25,760 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/fixtures/decide/synthetic_http_replay.json`
- **Type:** test / benchmark (.json); **size:** 1,902 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type

### `tests/hotkeys/test_hotkeys.py`
- **Type:** test / benchmark (.py); **size:** 11,121 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeSystem, FakeRegistration; callables: test_shortcuts_are_written_in_many_ways, test_what_is_no_shortcut_is_explained, folder, system, run_once, test_the_shortcuts_run_their_callbacks, test_a_default_that_is_not_free_moves_to_the_next_one, test_a_default_without_a_free_alternative_names_the_first_reason, test_a_shortcut_of_the_user_is_never_replaced, test_a_default_makes_room_for_a_shortcut_of_the_user …
- **Imports:** __future__, logging, socket, sys, threading, time, collections.abc, dataclasses, pathlib, types, typing, pytest
- **Inline audit comment:** added

### `tests/hotkeys/test_real_keys.py`
- **Type:** test / benchmark (.py); **size:** 11,586 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: XTestKeyboard, User, IdleBackend, SilentVoice, Events; callables: user, test_the_default_shortcuts_work_also_for_a_second_program, test_escape_stops_only_when_it_is_pressed_twice, another_program, test_the_session_tells_which_keys_work_once_the_defaults_are_taken, test_localdive_up_opens_its_bar_with_the_key_it_moved_to, __init__, _send, key_down, key_up …
- **Imports:** __future__, contextlib, os, queue, sys, threading, time, collections.abc, pathlib, types, typing, pytest
- **Inline audit comment:** added

### `tests/integration/test_xvfb_click.py`
- **Type:** test / benchmark (.py); **size:** 3,074 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, ScriptedBrain, ScriptedGrounder; callables: test_real_pynput_click_fires_ok_button, capture, __init__, step, __init__, locate
- **Imports:** json, os, sys, time, pytest, PIL, localdive.actions.input, localdive.agent.loop, localdive.interfaces, localdive.perception.windows
- **Inline audit comment:** added

### `tests/model_http_fixture.py`
- **Type:** test / benchmark (.py); **size:** 5,744 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RecordFixture, ReplayFixture, RoleRecorder, _RecordingTransport; callables: _rgb_png_key, _ollama_png_pixels, _openai_png_pixels, request_key, _kept_reply, __init__, handle_request, dump, __init__, handle_request …
- **Imports:** base64, hashlib, io, json, httpx, PIL
- **Inline audit comment:** added

### `tests/overlay/conftest.py`
- **Type:** test / benchmark (.py); **size:** 4,629 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Backdrop, DesktopScene; callables: qapp, wide_font, pump, backdrop, desktop_scene, wider, run, __init__, paintEvent, __init__ …
- **Imports:** os, collections.abc, pytest, PySide6.QtCore, PySide6.QtGui, PySide6.QtTest, PySide6.QtWidgets, localdive.overlay
- **Inline audit comment:** added

### `tests/overlay/test_model_settings.py`
- **Type:** test / benchmark (.py); **size:** 20,918 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeProcess; callables: test_model_settings_saves_selected_game_model_and_adapter, test_profile_change_uses_profile_models_and_preserves_user_settings, test_profile_change_applies_new_defaults_but_keeps_custom_values, test_save_and_check_persists_settings_and_requests_model_check, test_model_check_launches_unbuffered_non_desktop_doctor_command, test_model_check_finished_updates_localized_status_without_key_error, test_model_check_cancel_and_close_terminate_running_process, test_model_check_closing_real_subprocess_leaves_no_running_process, test_model_settings_detects_runtimes_off_main_thread_and_supports_refresh, test_closing_model_settings_mid_scan_ignores_late_detection_result …
- **Imports:** sys, threading, time, pathlib, pytest, PySide6.QtCore, PySide6.QtTest, PySide6.QtWidgets, localdive, localdive.overlay, localdive.overlay.model_settings, localdive.providers.detect
- **Inline audit comment:** added

### `tests/overlay/test_overlay_app.py`
- **Type:** test / benchmark (.py); **size:** 35,427 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, FakeAutostart, FakeHotkeys, CountedEvent, CountedEvent, SettingsDialog, StubSettings, StubCheck …; callables: wait_for, make_app, test_notices_replace_the_bar_message_and_leave_text_input_usable, test_a_notice_preserves_the_running_reply_and_action_chips, test_scripted_events_drive_every_overlay_surface, _glide_on_a_worker, test_session_overlay_reports_the_arrival_of_the_ghost, test_session_overlay_glide_jumps_at_once_under_reduced_motion, test_session_overlay_glide_off_every_screen_returns_at_once, test_session_overlay_drops_every_arrival_after_it_fires …
- **Imports:** gc, threading, time, PySide6.QtCore, PySide6.QtGui, PySide6.QtTest, PySide6.QtWidgets, localdive.events, localdive.interfaces, localdive.overlay, localdive.overlay.app, localdive.overlay.pill
- **Inline audit comment:** added

### `tests/overlay/test_overlay_confirm.py`
- **Type:** test / benchmark (.py); **size:** 6,275 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_spoken_answer, test_a_typed_y_or_n_still_answers_the_standalone_card, test_inline_confirm_supports_arbitrary_options, test_inline_confirm_localizes_standard_options_and_keeps_canonical_values, test_arabic_confirm_mirrors_prompt_and_standard_options, test_inline_confirm_keyboard_defaults_to_first_and_last_option, test_standalone_confirm_keeps_allow_deny_and_timeout_behavior, _synthetic_key, test_a_key_sent_by_the_program_never_answers_the_inline_question, test_a_click_sent_by_the_program_never_answers_the_inline_question …
- **Imports:** pytest, PySide6.QtCore, PySide6.QtGui, PySide6.QtTest, PySide6.QtWidgets, localdive.overlay.confirm
- **Inline audit comment:** added

### `tests/overlay/test_overlay_pill.py`
- **Type:** test / benchmark (.py); **size:** 25,633 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, Watch; callables: wait_for, pill, test_bar_has_the_duplex_controls_and_accessible_names, test_settings_button_paints_custom_gear_instead_of_qt_logo, test_open_modal_dialog_keeps_pill_in_use_and_blocks_collapse, test_compact_bar_keeps_settings_and_hides_transcript, test_window_is_frameless_translucent_and_always_on_top, test_session_state_selects_the_highest_priority_state, test_partial_transcript_is_muted_and_final_is_full_strength, test_audio_level_updates_the_mic_waveform …
- **Imports:** time, collections.abc, pytest, shiboken6, PySide6.QtCore, PySide6.QtGui, PySide6.QtTest, PySide6.QtWidgets, localdive.overlay, localdive.overlay.pill
- **Inline audit comment:** added

### `tests/overlay/test_overlay_pointer.py`
- **Type:** test / benchmark (.py); **size:** 18,408 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, Backdrop; callables: screens, overlay, test_global_physical_points_route_across_two_hidpi_screens, test_macos_points_are_not_divided_by_the_retina_ratio, test_macos_points_reach_the_retina_screen_they_are_on, test_pointer_clears_the_previous_screen, test_box_is_a_position_and_a_size, test_pointer_hide_clears_every_layer, test_layer_is_click_through_and_paints_the_ring, test_layer_has_no_window_manager_frame_on_x11 …
- **Imports:** sys, time, collections.abc, types, pytest, PySide6.QtCore, PySide6.QtGui, PySide6.QtTest, localdive, localdive.interfaces, localdive.overlay, localdive.overlay.pointer
- **Inline audit comment:** added

### `tests/overlay/test_overlay_shots.py`
- **Type:** test / benchmark (.py); **size:** 4,700 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen; callables: render_2x, apply_state, test_overlay_states_render_at_two_times_scale, __init__, name, geometry, availableGeometry, devicePixelRatio
- **Imports:** os, pathlib, PySide6.QtCore, PySide6.QtGui, PySide6.QtWidgets, localdive.overlay, localdive.overlay.pill, localdive.overlay.pointer
- **Inline audit comment:** added

### `tests/overlay/test_overlay_strings.py`
- **Type:** test / benchmark (.py); **size:** 3,540 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_every_overlay_locale_has_every_string, test_mic_label_matches_the_locale_then_its_language_then_english, test_system_locale_names_resolve_to_a_shipped_locale, test_overlay_layout_direction_follows_the_resolved_locale, test_linux_lang_localizes_the_bar_reply_card_and_tray
- **Imports:** json, os, subprocess, sys, pytest, PySide6.QtCore, localdive.overlay
- **Inline audit comment:** added

### `tests/overlay/test_overlay_theme.py`
- **Type:** test / benchmark (.py); **size:** 4,448 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _luminance, _contrast, test_palette_keeps_text_and_controls_at_wcag_aa, test_light_and_dark_palettes_are_distinct, test_every_operating_state_has_a_colour, test_motion_uses_the_brief_duration_and_respects_reduction, test_linux_follows_the_gnome_animation_setting, test_linux_without_gsettings_keeps_motion, test_linux_keeps_motion_when_gsettings_fails, test_geometry_tokens_match_the_overlay_brief …
- **Imports:** math, subprocess, pytest, PySide6.QtGui, localdive.overlay, localdive.overlay.theme
- **Inline audit comment:** added

### `tests/session/test_autostart.py`
- **Type:** test / benchmark (.py); **size:** 5,794 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeRegistryKey, FakeRegistry; callables: no_xdg_folder, test_linux_autostart_round_trip_uses_xdg_file, test_linux_autostart_quotes_an_executable_path_with_spaces, test_linux_autostart_follows_the_configured_folder, test_linux_autostart_switched_off_by_the_desktop_counts_as_off, test_the_login_start_runs_this_python_without_a_console_window, test_refresh_updates_an_enabled_start_and_enables_nothing, test_macos_autostart_round_trip_uses_launch_agent, test_windows_autostart_round_trip_uses_current_user_run_key, __init__ …
- **Imports:** __future__, plistlib, sys, pathlib, pytest, localdive.session.autostart
- **Inline audit comment:** added

### `tests/session/test_backend.py`
- **Type:** test / benchmark (.py); **size:** 10,030 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBrain, FakeRuntime; callables: runtime, run, test_a_model_that_does_not_load_names_itself_and_its_server, test_models_load_in_the_order_the_first_request_needs_them, test_the_agent_gets_the_request_and_the_conversation_apart, test_routing_is_the_one_of_the_agent, test_progress_of_the_agent_becomes_commands_results_and_pointers, test_a_risky_action_is_the_users_decision, test_a_stop_that_came_before_the_task_started_still_counts, test_an_answer_sees_the_conversation_and_the_screen …
- **Imports:** __future__, threading, collections.abc, types, typing, pytest, localdive, localdive.a11y.types, localdive.events, localdive.interfaces, localdive.safety.killswitch, localdive.session.backend
- **Inline audit comment:** added

### `tests/session/test_duplex.py`
- **Type:** test / benchmark (.py); **size:** 44,510 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: EventLog, FakeBackend, FakeListener, FakeSpeaker, FakeVoice, Broken, Flaky, Broken …; callables: wait_for, live, ready, test_typing_works_while_voice_is_still_loading, test_missing_voice_package_is_one_notice_and_typing_works, test_an_unexpected_voice_error_does_not_end_the_session, test_missing_models_are_downloaded_after_one_question, test_declined_download_says_how_to_get_voice_and_unmuting_asks_again, test_without_a_question_missing_models_are_one_notice, test_broken_microphone_keeps_spoken_replies …
- **Imports:** __future__, queue, threading, time, collections.abc, contextlib, types, typing, pytest, localdive.hotkeys, localdive.interfaces, localdive.session
- **Inline audit comment:** added

### `tests/session/test_events.py`
- **Type:** test / benchmark (.py); **size:** 1,077 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_event_uses_monotonic_time_and_subscribers_receive_every_event, test_async_stream_receives_events_published_from_another_thread, consume
- **Imports:** asyncio, time, localdive.session.events
- **Inline audit comment:** added

### `tests/session/test_instance.py`
- **Type:** test / benchmark (.py); **size:** 4,342 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: wait_for, test_second_instance_shows_the_first_and_exits, test_the_next_start_works_after_the_first_one_ended, test_stop_command_reaches_the_running_instance, test_a_killed_instance_does_not_block_the_next_start, test_an_instance_that_hangs_is_named, test_a_start_waits_for_one_that_is_just_ending, test_unknown_instance_command_is_rejected
- **Imports:** __future__, json, os, signal, stat, subprocess, sys, threading, pathlib, pytest, localdive.session, localdive.session.instance
- **Inline audit comment:** added

### `tests/test_a11y_atspi.py`
- **Type:** test / benchmark (.py); **size:** 19,525 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Item, FakeBus, FakeWindows, Buses, Connection; callables: states, tree, walk, buses, names, test_the_controls_of_a_window_with_names_states_and_values, test_the_app_is_found_by_its_title_when_a_sandbox_hides_its_process, test_a_window_that_counts_from_its_own_corner_is_placed_on_the_screen, test_an_app_that_does_not_answer_is_named_and_costs_only_the_time_given, test_a_page_that_shows_nothing_yet_is_asked_again …
- **Imports:** __future__, itertools, os, collections, types, typing, pytest, jeepney, localdive.a11y, localdive.a11y.types, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_a11y_ax.py`
- **Type:** test / benchmark (.py); **size:** 13,022 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeValueRef, FakeElement, FakeWindows; callables: make_source, test_ax_snapshot_maps_filters_and_reads_values, test_ax_snapshot_reports_missing_permission, test_ax_names_controls_from_every_readable_fallback, test_ax_snapshot_enforces_depth_first_node_budget, test_ax_keeps_a_control_outside_its_scroll_area_as_hidden, test_ax_uses_a_sibling_scrollbar_as_the_content_viewport, test_ax_snapshot_stops_at_timeout, test_ax_marks_only_ax_close_button_subrole_as_closing_window, test_ax_reports_selected_for_tabs_list_rows_and_tree_rows …
- **Imports:** __future__, types, typing, pytest, localdive.a11y, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_a11y_base.py`
- **Type:** test / benchmark (.py); **size:** 15,032 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeWindows, Source, SessionBus; callables: test_clean_name_collapses_whitespace_and_caps_length, test_role_tables_normalize_backend_names, test_map_box_uses_monitor_origin_and_display_scale, test_keep_element_filters, test_keep_element_rejects_empty_boxes, test_traversal_budget_stops_at_node_limit, test_traversal_budget_stops_at_timeout, test_null_source_returns_explanatory_empty_snapshot, test_make_source_selects_platform, test_make_source_handles_missing_dependency …
- **Imports:** __future__, types, pytest, localdive.a11y, localdive.a11y, localdive.a11y.base, localdive.a11y.types, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_a11y_uia.py`
- **Type:** test / benchmark (.py); **size:** 20,309 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeCache, FakeResult, FakeNode, FakeAutomation, FakeWindows, Recorder, Cache, Pointer …; callables: make_source, test_uia_snapshot_uses_cached_control_view_and_maps_elements, test_uia_snapshot_enforces_depth_first_node_budget, test_uia_keeps_a_control_outside_its_scroll_area_as_hidden, test_uia_snapshot_stops_at_timeout, test_uia_reads_the_window_it_is_asked_for, test_uia_explains_a_window_that_cannot_be_read, test_uia_runs_on_one_thread_of_its_own, test_uia_source_in_cycle_does_not_block_collection, test_uia_releases_pointers_before_uninitializing_com_on_the_worker …
- **Imports:** __future__, gc, sys, threading, types, typing, pytest, localdive.a11y, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_actions.py`
- **Type:** test / benchmark (.py); **size:** 10,201 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: RecordingBackend, Broken, Pause; callables: make_actuator, test_click_double_right_and_scroll, test_scroll_direction_deltas, test_scroll_rejects_unknown_direction_without_scrolling, test_typing_sends_every_character_and_real_keys_for_line_breaks, test_key_spellings, test_unknown_key_presses_nothing_and_names_the_choices, test_drag_moves_in_steps_and_releases_once, test_cursor_speed_is_the_time_to_the_target, test_stop_ends_a_slow_move …
- **Imports:** os, time, pathlib, typing, pytest, localdive.actions.apps, localdive.actions.input, localdive.safety.killswitch
- **Inline audit comment:** added

### `tests/test_actions_apps.py`
- **Type:** test / benchmark (.py); **size:** 16,626 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _FakeKey; callables: _make_start_menu, test_windows_resolves_start_menu_shortcuts_and_aliases, test_windows_resolves_unicode_shortcut_names, test_windows_open_target_falls_back_to_start_menu_and_app_paths, test_windows_open_target_raises_when_app_missing, test_windows_excludes_uninstaller_shortcuts, test_windows_resolves_unaliased_app_via_app_paths_and_which, test_windows_registry_and_start_menu_dir_helpers_cross_platform, test_windows_open_target_passes_urls_and_paths_directly, _write_desktop_entry …
- **Imports:** __future__, pathlib, types, pytest, localdive.actions.apps, sys
- **Inline audit comment:** added

### `tests/test_actions_macos.py`
- **Type:** test / benchmark (.py); **size:** 6,345 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: sent, test_double_click_carries_the_click_count, test_moving_with_a_held_button_is_a_drag, test_shortcut_carries_its_modifiers, test_shortcut_uses_active_keyboard_layout, test_shortcut_falls_back_to_us_layout, test_shortcut_respects_dvorak_command_switch, test_keyboard_event_is_posted_to_the_front_app, test_special_key_release_clears_the_system_fn_flag, test_typed_text_is_the_character_itself …
- **Imports:** sys, types, typing, pytest, Quartz, localdive.actions.macos, localdive.actions.macos
- **Inline audit comment:** added

### `tests/test_actions_windows.py`
- **Type:** test / benchmark (.py); **size:** 5,321 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeKey, FakeKeyCode, FakeMouse; callables: fake_backend, fake_windll, test_the_move_travels_the_whole_virtual_desktop, test_a_move_the_desktop_refuses_is_false, test_a_desktop_too_small_to_scale_is_refused, test_without_windows_there_is_no_input_queue, test_on_windows_the_move_goes_first_through_the_input_queue, test_the_plain_position_takes_over_when_the_queue_says_no, test_a_move_the_queue_misplaces_goes_through_the_plain_position, test_elsewhere_the_pointer_moves_the_plain_way …
- **Imports:** ctypes, enum, sys, types, typing, pytest, localdive.actions
- **Inline audit comment:** added

### `tests/test_actions_x11.py`
- **Type:** test / benchmark (.py); **size:** 12,436 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDisplay, FakeKey, FakeKeyCode, Controller; callables: key, keyboard_for, sent, test_a_character_is_pressed_as_its_key_and_a_capital_with_shift, test_the_third_and_fourth_character_of_a_key_need_alt_gr, test_the_second_group_finds_its_alt_gr_characters_when_the_first_has_none, test_a_key_of_one_group_is_typed_in_the_second_group, test_a_failed_reopen_leaves_the_old_keyboard_open, test_the_new_keyboard_opens_before_the_old_one_closes, test_caps_lock_counts_for_typed_text_and_not_for_shortcuts …
- **Imports:** enum, sys, types, typing, pytest, Xlib, Xlib.protocol, localdive.actions, localdive.actions, localdive.actions.x11
- **Inline audit comment:** added

### `tests/test_agent.py`
- **Type:** test / benchmark (.py); **size:** 25,506 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBrain, FakeScreen, FakeGrounder, FakeWindows, MonitorScreen, MonitorWindows, RecordingActuator, FakeOverlay …; callables: native, make_loop, test_three_step_task_uses_one_capture_per_step, test_loop_captures_the_monitor_of_the_active_window, test_vision_brain_receives_downscaled_screenshot_on_every_step, test_text_brain_receives_action_results_and_grounder_notes, test_executor_receives_tolerant_arguments_and_its_result_reaches_history, test_a_no_ends_the_task_without_clicking, test_a_changed_screen_after_a_yes_asks_again_and_never_clicks_on_the_old_yes, test_a_new_window_after_a_yes_asks_again_in_the_llm_path …
- **Imports:** base64, json, threading, io, pathlib, typing, pytest, PIL, fake_desktop, localdive.agent.executor, localdive.agent.loop, localdive.agent.scope
- **Inline audit comment:** added

### `tests/test_api.py`
- **Type:** test / benchmark (.py); **size:** 35,979 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, FakeGrounder, FakeActuator, FakeBrain, FakeTTS, FakeSTT, FakeElements, FakeVoice …; callables: install_runtime, desktop_runtime, test_screenshot_and_voice, test_direct_actions_say_what_they_did, test_a_direct_action_without_an_effect_is_no_success, test_locate_touches_nothing_and_tells_where_it_looked, voice_runtime, test_the_voice_is_loaded_when_it_is_needed, test_a_missing_voice_says_what_to_do, test_the_eyes_get_the_window_in_use_and_the_picture_in_full …
- **Imports:** base64, json, threading, pathlib, typing, numpy, pytest, PIL, fake_desktop, localdive, localdive.a11y.types, localdive.agent.result
- **Inline audit comment:** added

### `tests/test_api_key_env.py`
- **Type:** test / benchmark (.py); **size:** 12,074 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_make_brain_reads_api_key_from_env, test_literal_api_key_wins_over_api_key_env_and_both_are_redacted, test_env_backed_key_redacted_in_provider_error_log_file_and_logs_cli, test_make_brain_missing_api_key_env_raises_clear_error, test_resolve_decider_and_make_brain_keep_both_api_key_env_and_prefer_ipv4, test_redact_secrets_and_config_show_mask_literal_api_key, test_encoded_secret_forms_redacted_in_errors_and_logs, test_short_placeholder_key_redacts_whole_tokens_without_corrupting_words, handler, handler …
- **Imports:** __future__, pathlib, httpx, pytest, typer.testing, localdive, localdive.config, localdive.events, localdive.providers, localdive.config
- **Inline audit comment:** added

### `tests/test_change.py`
- **Type:** test / benchmark (.py); **size:** 12,237 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: shot, test_same_picture_is_no_change, test_faint_noise_is_no_change, test_blinking_caret_is_no_change, test_check_mark_is_a_change, test_clock_counts_only_inside_a_box, test_toggle_in_a_toolbar_below_the_menu_bar_is_a_change, test_caret_beside_a_real_change_is_not_counted, test_new_page_is_a_large_change, test_box_is_in_mouse_units_on_a_second_scaled_monitor …
- **Imports:** __future__, collections.abc, pytest, PIL, localdive.interfaces, localdive.perception.change, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_check_docs.py`
- **Type:** test / benchmark (.py); **size:** 1,801 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_markdown_files_includes_translated_pages, test_a_package_requirement_is_not_a_command, test_an_unknown_command_is_still_reported, test_command_lists_match_the_typer_app
- **Imports:** importlib.util, pathlib, pytest, typer.core, typer.main, localdive.cli
- **Inline audit comment:** added

### `tests/test_commands.py`
- **Type:** test / benchmark (.py); **size:** 66,175 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: plain, test_sentence, test_a_shortcut_after_a_click_may_be_a_menu_item, test_private_characters_are_not_taken_for_hidden_text, test_random_words_never_break_the_parser, test_the_parser_takes_no_noticeable_time
- **Imports:** random, time, pytest, localdive.agent.commands
- **Inline audit comment:** added

### `tests/test_compositor.py`
- **Type:** test / benchmark (.py); **size:** 3,632 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeX11; callables: test_screen_number_parses_display, test_compositor_unknown_without_display, _fake_x11, test_compositor_unknown_without_libx11, test_compositor_unknown_when_libx11_fails_to_load, test_compositor_unknown_when_display_cannot_open, test_compositor_unknown_when_atom_missing, test_compositor_follows_selection_owner, __init__, missing …
- **Imports:** types, pytest, localdive.overlay, localdive.overlay.compositor
- **Inline audit comment:** added

### `tests/test_config.py`
- **Type:** test / benchmark (.py); **size:** 6,391 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: old_file, test_the_decider_follows_the_brain_to_another_runtime, test_a_decider_chosen_by_the_user_stays, test_a_dict_decider_keeps_its_catalog_defaults, test_a_new_catalog_default_reaches_users_who_never_changed_it, test_saving_keeps_only_what_differs_from_the_profile, test_saving_never_stores_a_literal_api_key, test_roles_with_the_same_model_share_the_context, test_models_are_found_under_the_names_of_each_runtime, test_a_profile_on_another_runtime_uses_the_models_installed_there …
- **Imports:** pathlib, typing, pytest, tomli_w, tomllib, localdive, localdive.config
- **Inline audit comment:** added

### `tests/test_config_cli.py`
- **Type:** test / benchmark (.py); **size:** 55,726 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDuplexSession, FakeInstanceControl, FakeAutostartManager, FakeTemporaryOverlay, FakeScreen, FakeActuator, FakeGrounder, FakeElements …; callables: own_instance, run_log, test_profiles_are_complete_and_verified, test_models_list_reports_profiles_and_runtime, test_decider_catalog_lookup_and_raw_tag, test_config_round_trip_and_deep_merge, test_voice_doctor_marks_default_microphone, test_voice_doctor_lists_speakers_and_checks_the_output_device, test_voice_doctor_reports_no_speakers, test_voice_doctor_detects_a_silent_capture …
- **Imports:** builtins, io, json, re, sys, threading, collections.abc, pathlib, types, typing, anyio, pytest
- **Inline audit comment:** added

### `tests/test_decide_engine.py`
- **Type:** test / benchmark (.py); **size:** 15,610 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeServer; callables: test_other_models_are_asked_for_a_letter_in_their_own_template, test_brain_and_decider_never_make_the_server_load_the_model_twice, test_the_decider_loads_ahead_and_says_why_it_cannot, test_the_field_is_named_only_where_the_model_needs_it, test_models_trained_on_the_jev_format_get_it_as_a_raw_prompt, test_decisions_work_on_every_openai_compatible_runtime, test_a_base_url_that_ends_in_v1_is_not_extended, test_real_response_formats_are_read, test_new_decider_entries_read_a_handwritten_response, test_new_deciders_fall_back_when_the_first_token_is_not_an_option …
- **Imports:** __future__, json, pathlib, typing, httpx, pytest, PIL, localdive.config, localdive.decide, localdive.decide.calibrate, localdive.decide.readout, localdive.decide.types
- **Inline audit comment:** added

### `tests/test_decide_prompt.py`
- **Type:** test / benchmark (.py); **size:** 4,295 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_render_prompt_matches_jev_chatml, test_unknown_text_uses_requested_language, test_question_and_global_abstain_flags, test_reserved_marker_is_rejected_in_state_and_schema, test_invalid_questions_are_rejected, test_open_prompt_stops_before_answer_tail
- **Imports:** __future__, pytest, localdive.decide.prompt, localdive.decide.types
- **Inline audit comment:** added

### `tests/test_decide_readout.py`
- **Type:** test / benchmark (.py); **size:** 5,252 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: _fixture, test_completions_shape_and_missing_symbols, test_chat_shape, test_ollama_shape, test_no_legal_answer_and_no_probabilities, test_builtin_calibration_group_fallbacks, test_builtin_karar_calibration, test_builtin_wahler_calibration, test_rescale_applies_temperature_and_preserves_argmax, test_calibration_file_and_unknown_builtin …
- **Imports:** __future__, json, math, pathlib, typing, pytest, localdive.decide.calibrate, localdive.decide.readout, localdive.providers.openai_compat
- **Inline audit comment:** added

### `tests/test_decision_agent.py`
- **Type:** test / benchmark (.py); **size:** 36,835 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDecider, FakeElements, FakeScreen, FakeGrounder, FakeWindows, MonitorScreen, MonitorWindows, RecordingActuator …; callables: snapshot_with, make_loop, test_dark_mode_switch_uses_accessibility_element, test_decision_loop_captures_the_monitor_of_the_active_window, test_accessibility_click_publishes_point_before_input, test_todo_text_is_typed_once_then_enter_then_done, test_a_yes_for_a_low_confidence_click_does_not_survive_a_changed_screen, test_a_screen_that_keeps_changing_ends_the_low_confidence_question, test_a_yes_on_an_unchanged_screen_still_acts_once, test_low_confidence_asks_and_no_stops …
- **Imports:** __future__, threading, collections.abc, pathlib, typing, pytest, PIL, fake_desktop, localdive.a11y.types, localdive.agent.commands, localdive.agent.decision, localdive.agent.executor
- **Inline audit comment:** added

### `tests/test_doctor.py`
- **Type:** test / benchmark (.py); **size:** 17,905 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Screen, Mouse, Brain, PingBrain, Decider, Eyes, Elements, Slow; callables: runtime, no_other_system, results, test_a_working_system_proves_every_part_and_puts_the_mouse_back, test_a_broken_part_is_never_ok, test_what_could_not_run_is_not_checked, test_an_empty_desktop_of_one_color_is_not_called_broken, test_macos_without_the_permission_is_not_called_ok, test_an_app_without_readable_controls_is_a_note_with_the_reason, test_loading_is_told_apart_from_answering …
- **Imports:** json, re, sys, types, typing, httpx, pytest, PIL, typer.testing, localdive, localdive.a11y.types, localdive.config
- **Inline audit comment:** added

### `tests/test_duplex_benchmark.py`
- **Type:** test / benchmark (.py); **size:** 10,310 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Session, StubSession; callables: stamps, test_fake_run_separates_warmup_and_measured, test_fake_run_measures_session_delays, test_fake_run_reports_backend_failure, test_correlates_ids_and_ignores_unrelated_events, test_report_discards_content_and_keeps_failures_and_timeouts, test_percentile_interpolates, test_live_collector_waits_for_correlated_response, test_live_collector_records_timeout_and_error, test_mute_waits_for_current_session_acknowledgement …
- **Imports:** json, queue, time, pytest, typer.testing, localdive.benchmark.duplex, localdive.benchmark.live, localdive.cli, localdive.session.events, localdive.benchmark, localdive.benchmark, localdive
- **Inline audit comment:** added

### `tests/test_ensemble_grounder.py`
- **Type:** test / benchmark (.py); **size:** 9,193 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: StubGrounder, StubReferee; callables: _shot, test_fallback_mode_skips_advisor_when_primary_finds_target, test_fallback_mode_uses_advisor_on_miss_or_error, test_parallel_mode_runs_both_models_concurrently_and_uses_primary_on_consensus, test_parallel_mode_arbitrates_disagreement_with_visual_ab_referee, test_parallel_mode_recovers_when_one_model_errors_or_misses, test_runtime_wires_ensemble_grounder_reusing_brain_when_advisor_omits_model, test_ensemble_rejects_invalid_mode, test_parallel_mode_scales_agree_radius_with_display_scale, test_parallel_mode_does_not_double_scale_macos_retina …
- **Imports:** __future__, threading, typing, pytest, PIL, localdive.api, localdive.grounding.ensemble, localdive.interfaces
- **Inline audit comment:** added

### `tests/test_event_bus.py`
- **Type:** test / benchmark (.py); **size:** 749 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_unsubscribing_twice_keeps_other_handler, test_unsubscribing_one_handler_keeps_other_handler
- **Imports:** localdive.events
- **Inline audit comment:** added

### `tests/test_executor.py`
- **Type:** test / benchmark (.py); **size:** 62,267 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Seer, Bench, ArrivalGuard; callables: clock, bench, practice, test_a_button_is_pressed_exactly_once, test_back_goes_back_once, test_a_click_on_a_monitor_left_of_the_primary, test_a_click_at_double_scale_is_seen_in_the_changed_picture, test_going_back_on_macos_presses_command_bracket, test_a_missing_button_is_an_error_and_nothing_else_is_pressed, test_an_approved_risk_is_asked_once_and_done_once …
- **Imports:** json, threading, time, collections.abc, dataclasses, pathlib, typing, pytest, fake_desktop, localdive.a11y.types, localdive.agent.commands, localdive.agent.executor
- **Inline audit comment:** added

### `tests/test_gpu.py`
- **Type:** test / benchmark (.py); **size:** 5,145 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeKey; callables: fake_winreg, test_windows_reads_the_64_bit_size_of_the_largest_card, test_windows_skips_adapters_without_a_size, test_registry_size_reads_each_value_type, test_linux_reads_amdgpu_memory, test_adapter_memory_is_the_largest_card_in_gib, test_adapter_memory_is_zero_when_the_driver_cannot_be_read, test_adapter_memory_is_zero_on_macos, test_gpu_memory_asks_the_driver_without_nvidia_smi, test_nvidia_smi_comes_before_the_driver …
- **Imports:** sys, pathlib, types, typing, pytest, localdive
- **Inline audit comment:** added

### `tests/test_grounding.py`
- **Type:** test / benchmark (.py); **size:** 15,607 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeBrain; callables: shot, test_point_is_read_from_every_common_form, test_pixels_of_the_sent_image_are_accepted_above_the_grid, test_box_becomes_position_and_size, test_refusal_is_not_found, test_answer_without_a_position_is_shown, test_a_repeated_schema_is_not_an_answer, test_deixis_prompt_includes_refusal_and_holo_omits_it, test_uitars_answers_in_pixels_after_its_own_resizing, test_unknown_adapter_names_the_choices …
- **Imports:** base64, io, typing, pytest, PIL, localdive.grounding.answer, localdive.grounding.deixis, localdive.grounding.grounder, localdive.grounding.holo, localdive.grounding.uitars, localdive.interfaces, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_grounding_benchmark.py`
- **Type:** test / benchmark (.py); **size:** 9,258 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _FakeEyesBrain, _CenterGrounder; callables: _write_labeled_sample, test_cli_benchmark_grounding_runs_with_fake_brain_and_writes_json, test_bundled_dataset_loads_and_scores_with_fake_grounder, test_point_in_box_and_dataset_validation, _build_wheel, test_built_wheel_runs_grounding_benchmark_outside_checkout, __init__, step, locate
- **Imports:** __future__, importlib.util, json, shutil, subprocess, sys, zipfile, pathlib, typing, pytest, PIL, typer.testing
- **Inline audit comment:** added

### `tests/test_install.py`
- **Type:** test / benchmark (.py); **size:** 11,997 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Slow; callables: ollama, pulled, test_the_profile_fits_what_the_system_reports, test_setup_alone_changes_nothing, test_setup_yes_downloads_saves_and_proves, test_only_what_is_missing_is_downloaded, test_a_separate_decision_model_is_installed_too, test_a_model_that_does_not_work_ends_with_exit_code_1, test_a_failed_download_saves_nothing, test_other_settings_survive_a_change_of_the_profile …
- **Imports:** __future__, json, threading, time, http.server, pathlib, httpx, pytest, typer.testing, localdive, localdive.config, localdive.doctor
- **Inline audit comment:** added

### `tests/test_ledger.py`
- **Type:** test / benchmark (.py); **size:** 22,582 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Ticks, Utterance, Recognizer, Detector, Backend, Decider, Plain; callables: made, spans_of, test_a_span_has_its_start_its_length_and_its_number, test_task_total_covers_the_task_and_every_span_names_its_task, test_a_spoken_request_has_its_clock_zero_at_the_end_of_the_speech, test_a_typed_request_has_its_clock_zero_when_it_arrived, test_a_task_inside_a_task_joins_it, test_a_span_outside_a_task_is_dropped, test_notes_go_to_the_innermost_open_span_and_numbers_add_up, test_spans_of_other_threads_join_the_task …
- **Imports:** __future__, json, pathlib, typing, httpx, numpy, pytest, fake_desktop, localdive, localdive.agent.commands, localdive.agent.decision, localdive.agent.executor
- **Inline audit comment:** added

### `tests/test_ledger_report.py`
- **Type:** test / benchmark (.py); **size:** 1,326 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_the_report_command_prints_the_table_and_the_json, test_the_report_command_says_so_when_nothing_was_run
- **Imports:** __future__, json, pathlib, localdive.ledger, typer.testing, localdive.cli, typer.testing, localdive.cli
- **Inline audit comment:** added

### `tests/test_linux_session.py`
- **Type:** test / benchmark (.py); **size:** 1,829 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: no_session, test_a_given_display_stays, test_the_session_manager_names_the_desktop, test_the_only_display_is_used_and_two_are_not_a_guess, test_a_missing_display_error_gets_the_fix
- **Imports:** pathlib, pytest, localdive, localdive.report
- **Inline audit comment:** added

### `tests/test_mcp_server.py`
- **Type:** test / benchmark (.py); **size:** 32,452 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeScreen, FakeGrounder, FakeActuator, LowConfidenceDecider, FakeElements, FormElements, BrokenElements, Probe …; callables: test_status_tool_output_shape_without_models, test_http_rejects_non_loopback_and_invalid_ports, fake_port_probe, fake_http_server, test_http_accepts_loopback, test_http_refuses_a_port_in_use, letter_runtime, structured, test_mcp_screenshot_schema_describes_and_validates_monitor, test_mcp_point_explains_how_to_open_the_overlay …
- **Imports:** asyncio, errno, json, socket, sys, threading, pathlib, types, typing, pytest, mcp, mcp.types
- **Inline audit comment:** added

### `tests/test_model_http_fixture.py`
- **Type:** test / benchmark (.py); **size:** 4,092 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_ordered_replies_fail_closed_and_omit_credentials, test_out_of_scope_fixture_request_is_rejected, test_synthetic_png_replay_accepts_reencoding_but_rejects_changed_pixels, test_synthetic_openai_png_replay_preserves_non_image_request_fields, key, key
- **Imports:** json, httpx, pytest, model_http_fixture, base64, io, PIL, model_http_fixture, base64, io, PIL, model_http_fixture
- **Inline audit comment:** added

### `tests/test_ollama_brain.py`
- **Type:** test / benchmark (.py); **size:** 7,446 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeOllama; callables: reply, test_every_request_disables_reasoning_and_sets_the_context, test_loading_has_its_own_limit_and_is_reported, test_a_model_loaded_with_another_context_is_loaded_again, test_images_tools_and_tool_results_use_the_native_format, test_schema_is_sent_and_a_broken_answer_is_an_error, test_reasoning_that_still_arrives_is_removed, test_stream_yields_text, test_server_errors_say_what_to_do, test_connection_failures_have_a_kind_and_a_fix …
- **Imports:** json, collections.abc, typing, httpx, pytest, PIL, localdive.interfaces, localdive.providers, localdive.providers.ollama, localdive.providers.openai_compat
- **Inline audit comment:** added

### `tests/test_perception_macos.py`
- **Type:** test / benchmark (.py); **size:** 2,019 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_window_order_is_used_without_querying_keyboard_focus, test_zero_size_windows_are_ignored, keyboard_focus, entry
- **Imports:** sys, pytest, Quartz, localdive.perception.macos
- **Inline audit comment:** added

### `tests/test_prefer_ipv4.py`
- **Type:** test / benchmark (.py); **size:** 1,597 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_make_brain_binds_ipv4_transport_when_prefer_ipv4_enabled, test_make_brain_leaves_default_transport_when_prefer_ipv4_unset, test_resolve_decider_inherits_prefer_ipv4_from_brain
- **Imports:** __future__, httpx, localdive.config, localdive.providers
- **Inline audit comment:** added

### `tests/test_providers.py`
- **Type:** test / benchmark (.py); **size:** 17,006 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeServer; callables: test_openai_compat_sends_images_and_tools, test_openai_compat_turns_reasoning_off_for_every_server, test_openai_compat_remembers_a_refused_field, test_openai_compat_schema_and_its_fallback, test_openai_compat_loading_has_its_own_limit_and_is_reported, test_lmstudio_loads_the_model_with_the_needed_context_once, test_openai_compat_errors_have_a_kind_and_a_fix, test_openai_compat_streams_text_deltas, test_detect_runtimes_and_models, test_ollama_list_and_pull_progress …
- **Imports:** json, threading, typing, httpx, pytest, PIL, localdive.interfaces, localdive.providers, localdive.providers.detect, localdive.providers.ollama, localdive.providers.openai_compat
- **Inline audit comment:** added

### `tests/test_real_model_http_replay.py`
- **Type:** test / benchmark (.py); **size:** 6,688 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: OrderedRoleReplay; callables: _fixture, no_network, _run_case, test_recorded_qwen2vl_task, test_missing_recorded_qwen2vl_reply_names_request, test_recorder_writes_what_the_replay_reads, test_record_qwen2vl_tasks, __init__, transport, unexpected_network …
- **Imports:** json, os, socket, pathlib, httpx, pytest, PIL, localdive, localdive.decide, localdive.grounding, localdive.providers.openai_compat, model_http_fixture
- **Inline audit comment:** added

### `tests/test_safety.py`
- **Type:** test / benchmark (.py); **size:** 28,783 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: names, test_a_risky_button_needs_a_yes_in_every_language, test_a_harmless_button_asks_nothing, test_every_language_of_the_overlay_has_its_risk_words, test_only_the_control_itself_counts, test_input_that_can_do_harm_needs_a_yes, test_every_overlay_language_has_system_dialog_titles, test_system_dialogs_are_left_to_the_user, test_ordinary_window_titles_are_not_system_dialogs, test_risky_actions_require_confirmation …
- **Imports:** threading, time, pytest, localdive.events, localdive.overlay.strings, localdive.perception.windows, localdive.safety.killswitch, localdive.safety.policy, localdive.actions.input, localdive.safety.policy
- **Inline audit comment:** added

### `tests/test_scope.py`
- **Type:** test / benchmark (.py); **size:** 3,102 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: two_apps, test_target_is_the_window_of_the_app_even_when_another_app_is_in_front, test_own_and_launcher_windows_never_count_as_the_app, test_bring_forward_raises_the_app_when_another_app_is_in_front, test_bring_forward_leaves_the_app_alone_when_it_is_in_front, test_an_app_without_a_window_names_the_app_and_the_open_ones, test_an_app_that_cannot_come_forward_names_the_app, test_no_app_keeps_the_source, test_the_run_log_names_the_scope_next_to_planner_and_profile
- **Imports:** pathlib, pytest, fake_desktop, localdive, localdive.agent.result, localdive.agent.scope
- **Inline audit comment:** added

### `tests/test_screen.py`
- **Type:** test / benchmark (.py); **size:** 24,462 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeCapture, FakeMSS, CountingMSS, GenericScreen, FakeWindows, LostDisplay, ThreadBoundMSS, CountingMSS …; callables: test_macos_cursor_position_does_not_use_pynput, test_capture_monitor_under_cursor_with_retina_scale, test_capture_specific_monitor_and_invalid_monitor, test_capture_for_chooses_the_monitor_of_the_window, test_capture_at_uses_one_mss_session, test_capture_place_works_for_screens_without_monitor_at, test_downscale_returns_model_coordinate_factor, test_png_base64_round_trip, test_active_window_is_the_window_to_work_in, test_active_window_is_empty_when_no_window_can_be_read …
- **Imports:** base64, ctypes, sys, contextlib, io, types, typing, pytest, PIL, localdive.grounding.answer, localdive.grounding.grounder, localdive.interfaces
- **Inline audit comment:** added

### `tests/test_smoke.py`
- **Type:** test / benchmark (.py); **size:** 2,691 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_import, test_cli_help, test_cli_version_option, test_every_command_has_one_line_help, test_dependency_markers_and_extras
- **Imports:** sys, pathlib, typer.testing, localdive, localdive.cli, tomllib, tomli
- **Inline audit comment:** added

### `tests/test_takeover.py`
- **Type:** test / benchmark (.py); **size:** 6,042 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeClock, FakeCursor, FakeActuatorState; callables: test_small_jitter_does_not_pause_but_deliberate_move_pauses_and_resumes, test_synthetic_actuator_moves_are_ignored_unless_user_yanks_cursor, test_position_errors_and_external_stop_are_handled_cleanly, test_context_manager_polls_in_background_and_resumes_on_exit, test_api_watch_takeover_respects_config_mode_and_dry_run, __init__, __call__, advance, __init__, __call__ …
- **Imports:** __future__, threading, types, pytest, localdive, localdive.config, localdive.events, localdive.safety.killswitch, localdive.safety.takeover
- **Inline audit comment:** added

### `tests/test_targets.py`
- **Type:** test / benchmark (.py); **size:** 4,701 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: controls, found, test_fold_keeps_the_length_and_every_other_script, test_the_kind_of_a_control_is_no_part_of_its_name, test_coordinates_that_a_model_adds_are_dropped, test_a_description_finds_the_control_by_its_exact_name, test_a_close_name_is_only_for_the_last_look, test_a_side_of_the_window_is_understood, test_a_window_is_found_by_its_title_and_by_what_it_is, test_no_window_is_better_than_a_wrong_one …
- **Imports:** pytest, localdive.a11y.types, localdive.agent.targets, localdive.perception.windows
- **Inline audit comment:** added

### `tests/test_wayland_probe.py`
- **Type:** test / benchmark (.py); **size:** 3,184 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_wayland_doctor, test_probe_requires_both_input_and_a_new_frame, send, frame, run
- **Imports:** importlib.util, pathlib, typing, pytest, localdive
- **Inline audit comment:** added

### `tests/test_windows.py`
- **Type:** test / benchmark (.py); **size:** 5,841 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Desk, Nested, Tmux; callables: window, no_tmux, test_target_is_the_focused_window, test_target_is_the_front_window_behind_the_terminal_and_localdive, test_target_keeps_whether_its_app_runs_as_administrator, test_own_process_does_not_run_elevated_unless_localdive_does, test_window_that_stays_on_top_is_the_last_choice, test_focused_window_wins_also_when_it_stays_on_top, test_no_target_when_only_the_terminal_is_open, test_desktop_shell_is_never_the_launcher …
- **Imports:** __future__, os, subprocess, sys, dataclasses, types, pytest, localdive.perception.windows, localdive.perception.windows, localdive.perception.x11, localdive.perception
- **Inline audit comment:** added

### `tests/voice/test_voice_audio.py`
- **Type:** test / benchmark (.py); **size:** 25,289 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: CallbackStop, FakeStream, FakePortAudio; callables: test_voice_modules_import_without_an_audio_server, pa, test_list_devices, test_missing_sounddevice_module_is_reported_plainly, test_portaudio_initialization_failure_is_an_audio_error, test_microphone_hands_out_mono_16khz_blocks_until_it_is_closed, test_microphone_that_does_not_open_says_why_and_can_be_tried_again, test_player_plays_chunks_without_gaps_and_returns_at_the_end, test_player_is_silent_one_block_after_stop, test_player_closes_the_device_when_nothing_is_said …
- **Imports:** subprocess, sys, threading, time, numpy, pytest, localdive.voice, localdive.voice.audio, builtins, builtins
- **Inline audit comment:** added

### `tests/voice/test_voice_commands.py`
- **Type:** test / benchmark (.py); **size:** 8,264 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: test_stop_is_understood_in_every_language, test_requests_that_contain_a_stop_word_are_not_a_stop, test_clear_and_start_over_need_no_model, test_answers_to_a_question, test_a_question_or_a_bare_ok_never_approves, test_requests_for_later_are_told_apart_from_corrections, test_own_voice_is_removed_from_a_transcript
- **Imports:** __future__, pytest, localdive.voice.commands
- **Inline audit comment:** added

### `tests/voice/test_voice_echo.py`
- **Type:** test / benchmark (.py); **size:** 4,420 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** callables: voice, room, hear, loudness, quiet, test_the_reply_disappears_from_the_microphone, test_the_user_is_understood_over_the_reply, test_nothing_is_changed_while_localdive_is_silent, test_another_delay_is_learned_again, test_nothing_is_lost_with_headphones …
- **Imports:** __future__, numpy, pytest, localdive.voice.echo
- **Inline audit comment:** added

### `tests/voice/test_voice_listener.py`
- **Type:** test / benchmark (.py); **size:** 12,945 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeDetector, FakeUtterance, FakeRecognizer, Ear, FakeMicrophone, FakeEcho; callables: test_a_sentence_ends_after_a_pause_and_is_reported_once, test_a_short_pause_does_not_cut_a_sentence, test_a_complete_command_does_not_wait_for_the_long_pause, test_the_beginning_of_the_first_word_is_kept, test_two_sentences_do_not_share_audio, test_talking_without_a_pause_is_cut_after_a_while, test_push_to_talk_hears_only_while_the_key_is_down, test_reset_forgets_the_running_sentence, microphone, make_listener …
- **Imports:** __future__, queue, time, collections.abc, numpy, pytest, localdive.voice, localdive.voice.audio, localdive.voice.echo, localdive.voice.listener
- **Inline audit comment:** added

### `tests/voice/test_voice_models.py`
- **Type:** test / benchmark (.py); **size:** 13,575 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: _Handler; callables: server, make_archive, serve_archive, make_info, register, test_registry_entries_are_complete, test_defaults_point_at_the_right_kinds, test_unknown_model_is_rejected, test_format_size, test_download_extracts_and_caches …
- **Imports:** hashlib, io, random, re, tarfile, threading, http.server, pathlib, types, typing, pytest, localdive.voice
- **Inline audit comment:** added

### `tests/voice/test_voice_setup.py`
- **Type:** test / benchmark (.py); **size:** 14,111 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeListener, FakeOfflineRecognizer; callables: installed, test_a_missing_package_is_named_with_the_way_to_get_it, test_missing_models_follow_the_configuration, test_voxcpm_needs_no_model_of_ours_to_speak, test_using_a_part_without_its_models_names_them_and_the_command, test_download_reports_the_bytes_of_each_model, test_a_failed_download_says_why, fake_modules, test_the_voice_is_loaded_once_and_reports_it, test_a_damaged_model_says_what_to_delete …
- **Imports:** __future__, sys, threading, types, typing, pytest, localdive.voice, localdive.voice, localdive.voice.setup, localdive.config, localdive.config, localdive.voice
- **Inline audit comment:** added

### `tests/voice/test_voice_stt.py`
- **Type:** test / benchmark (.py); **size:** 11,680 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeStream, FakeRecognizer, FakeOfflineRecognizer, CountingRecognizer, Clock; callables: fake_sherpa, info, write, test_moonshine_v2_layout, test_moonshine_v2_needs_a_new_sherpa, test_moonshine_v1_layout, test_sense_voice_prefers_int8_and_auto_language, test_unknown_engine_is_rejected, test_missing_model_file_is_reported, test_loader_failures_become_stt_errors …
- **Imports:** types, numpy, pytest, localdive.voice, localdive.voice.models, localdive.voice.stt
- **Inline audit comment:** added

### `tests/voice/test_voice_tts.py`
- **Type:** test / benchmark (.py); **size:** 12,936 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: Config, FakeTtsConfig, FakeSynth, FakePlayer, FakeGenerationConfig, SupertonicSynth; callables: reset_synth, fake_sherpa, info, kokoro_dir, test_speak_streams_every_chunk_to_the_player, test_chunks_are_copied_because_sherpa_reuses_its_memory, test_stop_during_synthesis_keeps_earlier_chunks_only, test_stop_returns_at_once_although_the_model_still_works, test_empty_text_does_nothing, test_a_reply_is_spoken_while_it_is_still_being_written …
- **Imports:** queue, threading, time, types, numpy, pytest, localdive.voice, localdive.voice.models, localdive.voice.tts
- **Inline audit comment:** added

### `tests/voice/test_voice_vad.py`
- **Type:** test / benchmark (.py); **size:** 1,802 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeVadModel; callables: fake_sherpa, test_each_block_is_speech_or_not, test_a_broken_model_says_which_file, __init__, create, is_speech, reset
- **Imports:** types, numpy, pytest, localdive.voice, localdive.voice.vad
- **Inline audit comment:** added

### `tests/voice/test_voice_voxcpm.py`
- **Type:** test / benchmark (.py); **size:** 5,875 bytes
- **Role:** Test, benchmark, mock or fixture supporting verification of project behavior.
- **Declarations:** types/classes: FakeModel, FakePlayer; callables: fake_voxcpm, test_engine_selection_uses_voxcpm_with_the_default_model, test_sherpa_remains_the_default_engine, test_generation_settings_are_passed_through, test_missing_package_names_the_install_command, test_stop_interrupts_playback, __init__, generate, __init__, begin …
- **Imports:** sys, threading, collections.abc, types, numpy, pytest, localdive.voice, localdive.voice.tts, localdive.voice.voxcpm
- **Inline audit comment:** added

### `uv.lock`
- **Type:** build / runtime configuration (.lock); **size:** 1,246,134 bytes
- **Role:** Project support file; inspect the path and project documentation for its exact role.
- **Declarations:** no function/class declarations detected by static scanner
- **Imports:** none detected
- **Inline audit comment:** not added — non-source or opaque file type
