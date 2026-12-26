# Roadmap

## P0 - Foundation and source audit

- Establish a public repository, documentation, source provenance checklist,
  security policy and pre-publication controls.
- Pin compatible upstream Android, Web Vault, SDK and backend releases.
- Generate an SPDX inventory for the exact open-source build variants.
- Record excluded commercial modules, branding assets, generated tooling
  and unrelated metadata, retaining all mandatory legal notices.

Exit criteria: source import, dependency and trademark review approved;
reproducible build inputs recorded.

## P1 - Android and Web Vault

- Import the reviewed open-source snapshot and rebrand permitted UI assets.
- Separate package IDs, deep links, endpoints, signing and release configuration.
- Run deterministic builds without vendor secrets; retain the upstream
  cryptographic and authentication implementations.
- Verify no unintended vendor endpoints, analytics or crash-reporting services.

Exit criteria: compile and launch both clients with synthetic accounts only;
review source notices and build artifacts; no public binaries.

## P2 - Isolated backend compatibility

- Start a pinned local Vaultwarden prototype without public ports.
- Verify sign-in, encrypted record lifecycle, sync conflict and deletion,
  password derivation compatibility, secure notes, SSH keys where supported,
  device lock and logout with synthetic fixtures.
- Check passkey, 2FA, biometric unlock and autofill platform behavior.
- Perform recovery and encrypted backup/restore drills.

Exit criteria: all required compatibility and negative-security tests pass.

## P3 - Review and release readiness

- Independent security assessment, dependency and build artifact scans,
  signed release receipts, documented rollback, privacy review and verified
  reproducibility.
- Only after separate approval, consider production hosting, subscriptions,
  official distribution and support policy.

## P4 - Expanded client surfaces

Stage GPL-only browser extensions (Chrome, Edge, Firefox and Safari), native
desktop (Windows, macOS and Linux), CLI, iOS and the authenticator/watch
components from their pinned sources. Use separate platform build, identity,
asset and dependency gates. Platform-specific signing, store review and
release are separate approvals, not part of source preparation.

## Official server track

Audit the official compatible server source and document separately licensed
modules and the identity-server dependency. Prefer the open-source compatible
backend for local validation while the other server's redistribution rights
remain unresolved. Do not bypass a commercial license gate.

## Later

Integrations with other products only with scoped user authorization and a
separate security review.
