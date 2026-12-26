# Architecture and trust boundaries

## Android

Candidate: the native open-source Bitwarden Android client, using its
established vault encryption, secure storage and sync protocol. An import
must be pinned and license-audited, including its SDK and dependency graph.
A separate application ID, icons, deep links, signing setup, and service
configuration are required. Do not reuse upstream certificate or service
credentials.

## Web Vault

Candidate: the GPL portion of Bitwarden's browser-based Web Vault in the
clients repository. Keep it on a dedicated origin, with reviewed CSP,
dependency lockfiles and no external analytics or unnecessary requests.
Only trusted client code handles decrypted vault data.

## Backend prototype

Candidate: a pinned, AGPL-licensed Vaultwarden release in a disposable local
environment. It is a community compatible implementation, not the official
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
