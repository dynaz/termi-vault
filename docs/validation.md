# Resource rebranding validation

Status: **verified toolkit and source-only compatible backend and CLI**.
See [backend validation](backend-validation.md) and [CLI validation](../clients/cli/VALIDATION.md).
Other platform snapshots are private development candidates.

Pinned public upstream releases were cloned into an isolated development
workspace and their commit hashes independently verified. The upstream
working trees remained unchanged. A separate candidate tree was used for
resource rewriting; those additional client candidates are not publicly
released or ready for real users.

The original Python 3 toolkit uses no third-party runtime packages:

```sh
python3 -m unittest discover -s tests -v
python3 tools/rebrand_resources.py android /path/to/isolated/android
python3 tools/rebrand_resources.py web /path/to/isolated/clients
python3 tools/rebrand_resources.py browser /path/to/isolated/clients
python3 tools/rebrand_resources.py desktop /path/to/isolated/clients
python3 tools/rebrand_resources.py ios /path/to/isolated/ios
```

The default is a dry run. Add `--apply` only for a reviewed isolated source
copy. `--require-complete` exits nonzero when the scoped resources still
contain unresolved brand review items.

## Verified milestone

| Check | Result |
|---|---:|
| Unit tests | 11 passed |
| Android resource files examined | 68 |
| Android changed resource files / values | 67 / 1,910 |
| Web resource files examined / changed | 69 / 69 |
| Web changed values | 1,858 |
| Browser resource files examined / changed | 66 / 66 |
| Browser changed values | 1,957 |
| Desktop resource files examined / changed | 71 / 71 |
| Desktop changed values | 1,487 |
| iOS resource files examined / changed | 136 / 69 |
| iOS changed values | 955 |
| Repeated transformation | 0 further changes |
| Android unresolved resource references | 3,401 |
| Web unresolved resource references | 9,855 |
| Browser unresolved resource references | 5,339 |
| Desktop unresolved resource references | 2,753 |
| iOS unresolved resource references | 2,869 |

Values are localized resource records, not distinct application features.
The structural regression checks compared every modified Android resource
against its original XML and every modified Web message against original
JSON. Only the approved text values changed; resource identifiers,
markup attributes, placeholders, unrelated fields, and other application
configuration remained intact. The Web title and PWA name were also
changed in the isolated candidate.

## Open source and security gates

The source inventory identified separately licensed commercial source,
vendor publishing workflows, inherited signing/service files, and other
tooling unrelated to the application. These must not enter the public app
snapshot. Binary artwork, fonts, dependencies, SDK provenance, source
notices and technical configuration require further review. Security
reference datasets and passphrase wordlists may not be modified simply
to change their vocabulary.

The remaining branding work includes translations that require semantic
review, technical URLs and callbacks, original artwork replacement, exact
application identifiers, signing identity and only truthful product claims.
External import labels, third-party compatibility facts and required legal
attribution are not automatically rebranded.

**No client APK, browser bundle, production deployment or real credential
storage has been validated or released.** The locally integrated CLI and
backend source-only milestone is documented separately. Other client snapshots
are gated on dependency, build, provenance, branding and security review.

## Expanded source audit and dependency milestone

The full public clients source was separately prepared with restricted-code
trees, vendor release workflows and inherited signing material excluded.
The candidate contains 9,070 tracked source files before local manifest
adjustments. The single restricted SDK package and its nested lock entry
were removed before dependency installation. A pinned install with lifecycle
scripts disabled completed with 3,116 packages; the resolved OSS SDK
reported the expected GPL-3.0 license and version. A metadata scan found
no installed separately licensed commercial package. This does not replace
a full dependency license/security audit or a successful application build.

Android source prep retained 3,063 files, preserved three security-critical
reference datasets byte-for-byte, and excluded an unverified third-party font
and inherited signing/service files. iOS source was verified at the pinned
revision; compilation/signing requires the pinned Xcode 27.2 environment.
No mobile, browser-extension, desktop or CLI release is validated yet.

The Browser, Desktop and iOS value-level checks also passed. They retain
manifest IDs, package IDs, bundle identifiers and entitlements; changing
those requires separate platform integration tests. The iOS source candidate
contains 4,767 selected files with original legal acknowledgments intact.

Approved raster artwork was applied to local packaging-size resource copies:
97 base asset derivatives and 28 state variants. Image decoding, recorded
sizes, distinct browser lock/gray/normal states and Android adaptive-icon
XML structure passed. Native visual behavior, remaining onboarding artwork,
certificate and platform packaging checks are pending.

The first full self-hosted Web build attempt exhausted the configured 4 GiB
Node heap. This is a failed build, not a successful release. The CLI
source rewrite passed the TypeScript parser after repairing a help text
literal; bundle build and isolated runtime smoke tests must pass before
CLI readiness is claimed.

## Final CLI source milestone

The independently reduced GPL-only CLI source dependency closure has been
imported under `clients/cli/` at Git subtree
`5c448740747db2adc27796bab8fa4f6b1a28ba41` (1,690 source, test, manifest
and notice paths; no compiled files or installed dependencies).

- Clean locked build, final tested bundle SHA-256
  `e98f786443c3a3312a342f7e0c98724c9557d9aa75b7a7601353b8d2b08750e9`;
  binary not published.
- 41/41 CLI Jest suites passed: 472 passed, 14 deliberately disabled
  cross-instance Send cases, zero failures.
- Targeted configuration fallback race regression passed for global and active
  user contexts; unconfigured local fallback is emitted without hosted API.
- Exact final offline and dependency tests passed, including unconfigured login,
  inherited Send/server rejection, no external network, password-generator
  character classes, HTML/XML import API, quoted CSV and AES-GCM known-vector
  plus authentication-tag rejection.
- Exact final disposable loopback fixtures passed: compatible backend
  configuration/unauthenticated status, then SDK local registration, CLI
  login, encrypted item create/read/update/delete, sync and logout. No
  non-fixture requests. Test processes stopped and temporary data removed.
- The public registry runtime audit reported zero findings. Full dependency
  audit reported zero high/critical and 18 moderate, one low development
  finding. Independent security review and distribution notice checks remain.

Read the [CLI validation](../clients/cli/VALIDATION.md) for reproduction and
exact dependency scope. This is source development, not release certification.

## Other client status

The second isolated production self-hosted Web build exited 137 under memory
pressure; no Web artifact was accepted. The unconfigured configuration
regression was repaired in the guarded shared source snapshot and its
complete config/endpoint suites passed 89/89 tests. This does not validate
the Web Vault application build or UI. See [platform status](platform-status.md)
for the independent identity, signing, native build and runtime gates.
