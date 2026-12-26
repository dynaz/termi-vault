# Resource rebranding validation

Status: **verified toolkit; client application import and builds pending**.
The separate compatible backend has a [source validation receipt](backend-validation.md).

Pinned public upstream releases were cloned into an isolated development
workspace and their commit hashes independently verified. The upstream
working trees remained unchanged. A separate candidate tree was used for
resource rewriting; it is not published, buildable or ready for real users.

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

**No client APK, browser bundle, integrated vault service, production
deployment or credential storage has been validated or released.** The
client application snapshot may be published only after dependency,
build, provenance, branding and security gates pass.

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

## CLI isolated validation

The OSS CLI bundle compiled successfully after independent server configuration,
network isolation and disabled upstream update/desktop discovery changes.
The locally tested bundle SHA-256 was
`8ddb9096f79514e2576022395048f8bd7839607c125ddada4bee81a4fdad5921`.
This is a private build receipt, not a released binary.

- Branded help, version and explicit unconfigured server state passed.
- Upstream hosted server configuration was rejected, and the release channel
  remained disabled. Unconfigured commands made zero intercepted network requests.
- Synthetic password generator returned a 16-character sample with all four
  requested character classes. The sample was discarded.
- Configuring the isolated compatible backend over loopback passed. The actual
  `/api/config` endpoint was observed, unauthenticated status was correct, and
  zero non-fixture network requests were made. Signup stayed disabled, no
  credentials were used, and the backend process and data were removed.

Authenticated vault creation, encrypted CRUD, lock/unlock, sync, and recovery are
not yet validated. The CLI client source and executable are not publicly
released. Remaining visible branding, application identity, dependencies and
independent security review still block distribution.
