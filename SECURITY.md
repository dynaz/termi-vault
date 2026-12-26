# Security policy

TermiVault is experimental and must not be used with real passwords, tokens,
passkeys, keys, personal data, or production accounts at this stage.

## Reporting

Do not post vulnerability details or sensitive vault data in public issues.
Use GitHub's private vulnerability reporting if it is enabled. If unavailable,
wait for a private maintainer reporting channel rather than opening a public issue.

## Release criteria

- Independent threat model and review of exact build revisions.
- Complete upstream provenance, license inventory and reproducible build records.
- No application-specific credentials, production data, private signing keys,
  or unintended inherited service endpoints in source, logs or artifacts.
- No custom encryption, password derivation, or authentication protocol changes
  without separate expert review.
- Synthetic compatibility, negative authorization, sync conflict and deletion,
  local lock, clipboard expiry, autofill origin, passkey origin, recovery,
  backup and restore tests.
- Review browser content security policy, platform secure storage, update
  authenticity, crash reporting, rate limits and dependency vulnerabilities.
- Explicit approval before public binaries, real-account use or deployment.
