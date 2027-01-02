# TermiVault

![TermiVault](assets/TermiVault-logo.png)

An independent, open-source password manager project. The staged targets are
Android and iOS, a Web Vault, browser extensions, desktop clients, CLI, and
an isolated self-hosted compatible backend.

**Status: experimental source development.** The compatible backend and
standalone CLI sources are included. The local CLI-to-backend synthetic account
and vault lifecycle tests passed. No signed client package, production vault
service or independent security audit is available. Do not store real
credentials in development environments.

## Design priorities

- Keep established upstream cryptography and protocol behavior unchanged.
- Give TermiVault distinct branding, package identifiers, signing keys and
  service endpoints. Never use inherited vendor keys or endpoints.
- Keep every vault secret on the client in its unencrypted form.
- Support Android autofill, passkeys, biometric unlock, and Web Vault only
  after platform and interoperability validation.
- Use synthetic test accounts until independent security review and release gates pass.

See [roadmap](docs/roadmap.md), [architecture](docs/architecture.md),
[upstream inventory](docs/upstream-inventory.md), [branding](docs/branding.md),
and [security](SECURITY.md).

## Development

The repository contains the source-only [compatible backend](server/vaultwarden/)
and [standalone CLI workspace](clients/cli/), design documentation, pinned
source candidates, a capability contract and a tested resource rebranding toolkit.
Other app snapshots remain in development; see the [platform status](docs/platform-status.md).

Build the CLI in an isolated environment with the locked dependencies:

```sh
cd clients/cli
npm ci --ignore-scripts
npm run build:cli
npm test --workspace @termivault/cli -- --runInBand
npm run test:offline
```

See [CLI validation](clients/cli/VALIDATION.md) and [backend validation](docs/backend-validation.md)
for the source-only milestones and remaining security gates. No binaries are
included.

Run the standalone toolkit tests:

```sh
python3 -m unittest discover -s tests -v
```

See [resource validation](docs/validation.md) for the exact scope and
remaining release blockers.

## Licensing

Original client-side project materials in this repository use GPL-3.0-only;
third-party materials retain their applicable licenses and notices.
The [CLI workspace](clients/cli/) contains the GPL portions of the pinned
upstream clients source with its [original licensing notice](clients/cli/LICENSE.txt),
[GPL text](clients/cli/LICENSE_GPL.txt) and third-party notices. The
[compatible backend source](server/vaultwarden/) is separately licensed
under [AGPL-3.0](server/vaultwarden/LICENSE.txt), with original notices and
[upstream provenance](server/vaultwarden/TERMIVAULT.md) retained. Other
implementation snapshots remain gated. See the upstream inventory before
importing any component. TermiVault is not affiliated with or endorsed by Bitwarden.
