# Architecture and trust boundaries

## Android

Candidate: the native open-source Bitwarden Android client, using its
established vault encryption, secure storage and sync protocol. An import
must be pinned and license-audited, including its SDK and dependency graph.
A separate application ID, icons, deep links, signing setup, and service
configuration are required. Do not reuse upstream certificate or service
credentials.

## iOS and watch components

Candidate: native iOS password manager and companion extensions from the
pinned public source, with GPL-only SDK outputs. Require a separate team,
bundle IDs, App Groups, keychain access groups, credential provider,
universal links, entitlements and signing, plus real-device and simulator
tests on a supported Xcode environment. Do not inherit vendor service
configuration.

## Web Vault

Candidate: the GPL portion of Bitwarden's browser-based Web Vault in the
clients repository. Keep it on a dedicated origin, with reviewed CSP,
dependency lockfiles and no external analytics or unnecessary requests.
Only trusted client code handles decrypted vault data.

## Browser extensions

Stage the OSS build paths for Chromium (Chrome and Edge), Firefox and Safari.
Independently review manifest IDs, permissions, host access, content scripts,
credential provider behavior, app links, update URLs and store signing. The
Safari distribution build additionally requires a suitable Apple environment.
Never install a release extension into a normal browser profile before audit.

## Desktop and CLI

Stage the OSS desktop build for Windows, macOS and Linux, retaining reviewed
native SDK and OS-specific secure storage. Use separate application IDs,
installer names, file associations, update sources, vault data directories,
keychain namespaces, and signing. Command-line tools must have distinct
packaging and safe app data defaults; preserve deliberate protocol and
migration compatibility, not inherited user sessions or credentials.

## Backend prototype

Candidate: a pinned, AGPL-licensed Vaultwarden release in a disposable local
environment. The official server is also a source-audit target, but the
pinned build references a separate commercial identity-server package; do not
build or distribute it for production without verified redistribution rights. It is a community compatible implementation, not the official
Bitwarden service. Validate API version and feature negotiation against the
pinned clients. No production service, external exposure, real accounts, or
modified backend code in this phase. Any later modified service must satisfy
applicable AGPL source-offer requirements.

## Trust boundaries

- Master passwords, private keys, and decrypted vault records are client secrets.
- Server access requires authenticated, scoped requests, and the service stores
  only the encrypted vault payload plus necessary account metadata.
- Separate identity from subscription entitlements and administrative operations;
  billing must not be able to decrypt or export vault contents.
- Third-party integration is out of scope until a separate approval and
  per-use consent design. Never permit unreviewed clients to access decrypted
  vault content.
- All test fixtures are synthetic and all secrets reside outside version control.

## Failure behavior

Unsupported protocol versions fail closed. Do not silently downgrade KDF
parameters, cryptography, passkey verification, transport, or authentication.
Use explicit statuses, clear error messages, deterministic sync and tested
recovery paths.
