# Compatible backend source validation

**Status: source-only, experimental. Not production- or release-ready.**

- Upstream: [Vaultwarden 1.38.0](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0), commit `d9c15a57f626348db121e48341e2a4c6b56b5547`.
- Imported source tree: `01251232b150e79dc0cc957306909e6b6a1516b5` (656 paths); 25 user-facing source files rebranded. Original technical identifiers, API contracts and legal notices retained.
- License: [AGPL-3.0](../server/vaultwarden/LICENSE.txt). See [source provenance](../server/vaultwarden/TERMIVAULT.md), [dependency license inventory](../server/vaultwarden/dependency-licenses.json) and [source audit](../server/vaultwarden/backend-audit.json).
- Source-derived server compiled with Rust 1.100.1 and its locked dependencies. 79 unit tests passed; zero failed or ignored. A separate normal debug build completed and was tested in isolation. No executable, container image, upstream web bundle or signing material is published.

## Local synthetic smoke receipt

The service ran on loopback with ephemeral SQLite and an empty temporary data directory. Web vault, registration, invitation, push, SSO and icon downloads were disabled. No real accounts or passwords were used. The process was stopped after testing.

| Check | Observed result |
|---|---|
| Command-line help | Passed |
| /alive | HTTP 200 |
| /api/alive | HTTP 200 |
| /api/version | 1.38.0 |
| /api/config | Compatible server and version markers retained; registration disabled |
| Unauthenticated /api/sync | HTTP 401 |
| /admin | HTTP 404 |
| Approved branded PNG | HTTP 200 |

This does not validate authenticated vault operations, integrated login or encryption compatibility with TermiVault clients.

## Remaining gates

- The original Dockerfile references the upstream web bundle. It is not a TermiVault deployment recipe. Build and review the independent Web Vault before deployment.
- Complete dependency notices, dependency vulnerabilities, corresponding source obligations and binary distribution review before releasing executables.
- Independently review authentication, authorization, sync and deletion conflicts, encryption interoperability, account recovery and backups using synthetic data only.
- Use separately defined HTTPS origin, approved service configuration and signing identity. Do not host publicly or use real credentials.
- The official server track remains subject to its separate licensed identity dependency gate; see [upstream inventory](upstream-inventory.md).

The code is derived from Vaultwarden; the project is independently maintained and does not imply affiliation with or endorsement by the upstream authors.
