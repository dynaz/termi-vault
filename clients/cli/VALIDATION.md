# CLI development validation

This source-only workspace is extracted from the GPL portions of the upstream
[clients source at web-v2026.11.5](https://github.com/bitwarden/clients/tree/d1b0353cbc60759b0638baaf8b37241b436d3a7f).
The CLI package version in that source is 2026.11.2. The independently reviewed
source dependency closure includes the CLI and its required shared modules;
other app workspaces and separately licensed commercial source are excluded.
Original legal notices are retained. The CLI now installs the vendored
`@termivault/sdk-internal` package. All package workspaces are marked private
to prevent accidental registry publication.

## Exact locked dependency review

- Node.js 24.24.0, npm 11.21.3.
- Lock SHA-256:
  `9327cf34fb6b5bb7f44e2b886ada60e790675506be314131c555b4a343138613`.
- GPL SDK dependency: vendored `@termivault/sdk-internal@0.2.0-main.1277` from the published upstream package; original GPL notice retained.
- Locked non-workspace packages: 723, of which 668 installed for this platform
  and 55 inactive optional platform packages. No installed package version
  mismatch or unknown license metadata after inspecting the two original MIT
  license files. See the [third-party inventory](THIRD_PARTY_NOTICES/dependency-inventory.json).
- Targeted dependency upgrades remediated inherited runtime vulnerabilities.
  Independent public registry audit on this lock returned zero runtime
  vulnerabilities. Full development+runtime audit returned zero critical/high,
  18 moderate and one low finding in the development dependency chain. These
  remain a release gate; no unsupported forced update was used.

An automated registry audit is not an independent security audit, and does
not prove the application has no vulnerabilities. Binary distribution requires
a complete corresponding-source and notice review.

## Tested development behavior

- The CLI OSS build compiles from a clean locked installation.
- The complete CLI Jest suite: 41/41 suites passed, 472 tests passed, 14 skipped,
  zero failures. The skipped scenarios specifically cover cross-instance Send
  access disabled pending independent trust review. The two unconfigured
  configuration regressions verify first-subscriber local fallback emission
  for both global and active-user contexts, with no hosted API call.
- Dependency checks: real HTML/XML DOMParser, quoted CSV parsing, a standard
  AES-GCM known vector and tampered authentication tag rejection, SemVer.
- Strict isolated CLI runtime check: branded help/version, unconfigured server
  state, inherited hosted destination rejection, disabled update channel,
  unconfigured login and cross-instance Send rejection. Synthetic password
  generator returns the requested length and character classes. No sample or
  network connection leaves the fixture.
- Loopback-only compatible backend: explicit server configuration, actual
  /api/config response, unauthenticated status, zero non-fixture requests.
- Disposable loopback signup fixture: the pinned upstream SDK's no-email
  registration flow, CLI login, encrypted item create/read/update/delete, sync
  and logout passed. Random test credentials and data were discarded, and
  the backend process and temporary data were removed. No actual account or
  external signup was used.

The final exact-lock rebuild completed and its private CLI bundle has SHA-256
`bca9992b15611cd58e1a801e5f995e7ac6f05f8f3b1a64c94cfd0b9d96ec569a`.
Both source-contained loopback fixture tests and the offline/dependency checks
were repeated against that exact rebuilt bundle and passed.
No executable or generated bundle is included in this repository.

## Reproduce tests in isolation

```sh
npm ci --ignore-scripts
npm run build:cli
npm test --workspace @termivault/cli -- --runInBand
npm run test:dependency-compatibility
npm run test:offline
```

The integration scripts require an independently started **disposable test
backend on 127.0.0.1 only**. The SDK/CLI test creates and deletes synthetic vault
records and creates a synthetic account; never point it at any existing vault
database, including a local personal instance. Enable registration only inside
the temporary fixture, disable external email/push/invitations/icon downloads,
and remove its entire temporary data directory after the test.

```sh
bash tests/verify-loopback.sh <fixture-port>
TERMIVAULT_FIXTURE_ONLY=disposable node tests/verify-sdk-vault.cjs <fixture-port>
```

The integration helpers enforce fixture-only network destinations and discard
test outputs. They are not production setup commands.

## Remaining release gates

Desktop discovery, automatic updates and cross-instance Send access are disabled.
No client installer, integrated Web Vault, browser extension, native mobile or
desktop package, signing identity, production endpoint, real credentials, or
independent application security audit is included. Review account recovery,
backup/restore, cross-platform sync, advanced autofill/passkey integration,
dependency advisories, native permissions and signed releases before any
distribution or production use.
