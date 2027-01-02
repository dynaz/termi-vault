# TermiVault CLI source workspace

Experimental, self-hosted CLI source derived from the GPL portions of
[Bitwarden clients web-v2026.11.5](https://github.com/bitwarden/clients/tree/d1b0353cbc60759b0638baaf8b37241b436d3a7f).
The CLI release reference is version 2026.11.2. Original legal notices and
technical compatibility identifiers are retained. All other app workspaces
and separate commercial source are excluded. No packaged executable,
store distribution, signed updates, independent security audit, or
production configuration is included.

Build in an isolated environment with the pinned lockfile:

```sh
npm ci --ignore-scripts
npm run build:cli
node apps/cli/build/tv.js --help
```

The installed command name is `termivault`. An unconfigured instance has no
hosted service; use an explicitly approved HTTPS self-hosted server or
an isolated loopback development server. Desktop integration and update
channel remain disabled pending independent identity/signing validation.

Do not use real credentials or deploy this development candidate. See
[exact validation](VALIDATION.md), the repository security policy and tests
for remaining gates.
