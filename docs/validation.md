# Resource rebranding validation

Status: **verified toolkit; application import and builds pending**.

Pinned public upstream releases were cloned into an isolated development
workspace and their commit hashes independently verified. The upstream
working trees remained unchanged. A separate candidate tree was used for
resource rewriting; it is not published, buildable or ready for real users.

The original Python 3 toolkit uses no third-party runtime packages:

```sh
python3 -m unittest discover -s tests -v
python3 tools/rebrand_resources.py android /path/to/isolated/android
python3 tools/rebrand_resources.py web /path/to/isolated/clients
```

The default is a dry run. Add `--apply` only for a reviewed isolated source
copy. `--require-complete` exits nonzero when the scoped resources still
contain unresolved brand review items.

## Verified milestone

| Check | Result |
|---|---:|
| Unit tests | 7 passed |
| Android resource files examined | 68 |
| Android changed resource files / values | 67 / 1,910 |
| Web resource files examined / changed | 69 / 69 |
| Web changed values | 1,858 |
| Repeated transformation | 0 further changes |
| Android unresolved resource references | 3,401 |
| Web unresolved resource references | 9,855 |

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

**No client APK, browser bundle, backend, production deployment or
credential storage has been validated or released.** The application
snapshot may be published only after dependency, build, provenance,
branding and security gates pass.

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
