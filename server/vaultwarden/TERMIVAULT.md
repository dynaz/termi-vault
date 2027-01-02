# TermiVault compatible backend — source candidate

This independently branded source candidate is derived from Vaultwarden 1.38.0, commit
`d9c15a57f626348db121e48341e2a4c6b56b5547` (AGPL-3.0-only). It is not the
official TermiVault service and has no affiliation with either upstream project.
The unchanged upstream README, SECURITY, THREAT_MODEL and LICENSE files retain
provenance, historical project references, and relevant security disclosures.

Changes are limited to user-facing admin, email, error-page, configuration display
defaults and CLI labels plus approved TermiVault artwork. Transport paths, JSON
protocol identity, binary command names, OIDC identifiers, crypto, password
hash parameters, access checks, database schema, migrations, and server version
compatibility markers remain unchanged. Legacy technical identifiers and paths
are intentional, not incomplete branding.

The upstream release automation and maintainer issue-routing configuration are
excluded; no credentials, production services, signed binaries or external
deployments are present. For modifications specific to TermiVault, follow
the canonical project's security reporting process. Do not file derivative-only
issues with upstream projects.

## Reproducible development build

Use Rust 1.100.1 and the pinned Cargo.lock. SQLite is the development backend.
Inspect the dependency provenance and licenses before building or distributing.
Keep AGPL corresponding source, modifications, and downstream notices available.
The optional database, S3 storage, SSO, push, and mail integrations are out of
scope for this first validation.

```sh
cargo +1.100.1 test --locked --features sqlite
cargo +1.100.1 build --locked --features sqlite
```

Use a unique disposable data directory and synthetic accounts only. A development
backend can be bound to loopback with the web vault, public registration, push,
SSO and external icon downloads disabled. A separately built and audited
TermiVault web client is required before enabling the web vault. Do not serve
the unrebranded bundled upstream client as TermiVault.

```sh
umask 077
DATA_FOLDER="$(mktemp -d)" \
ROCKET_ADDRESS=127.0.0.1 ROCKET_PORT=18080 \
DOMAIN=http://localhost:18080 WEB_VAULT_ENABLED=false \
SIGNUPS_ALLOWED=false PUSH_ENABLED=false SSO_ENABLED=false \
DISABLE_ICON_DOWNLOAD=true LOG_LEVEL=info \
./target/debug/vaultwarden
```

This is a loopback-only example; it is not a production configuration. Before
production, require verified TLS and origin, a restricted admin endpoint,
explicit private data/backup policy, encrypted and tested restore, secret
management, strong Argon2 admin token if enabled, redacted proxy access logs,
rate limits, egress restrictions, pinned runtime digest, patch/advisory reviews,
deployment approval, and end-to-end synthetic interoperability tests for
registration, unlock, sync and revocation. No real vault data or account is
needed for acceptance.
