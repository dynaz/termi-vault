# Upstream inventory

The compatible backend source is included under `server/vaultwarden/`;
see [backend validation](backend-validation.md) for exact provenance and scope.
The separately reviewed CLI source-only workspace is included under `clients/cli/`;
its [validation receipt](../clients/cli/VALIDATION.md) records exact source,
locked dependencies, synthetic interoperability and release blockers. Other
pinned release candidates remain isolated; real-account use, packaged releases
and production deployment remain gated.

| Component | Candidate | Commit | License evidence |
|---|---|---|---|
| Android client | [v2026.12.0-bwpm](https://github.com/bitwarden/android/releases/tag/v2026.12.0-bwpm) | `ea356b94ff090bde8329fd0a73589deeff7b8d0e` | GPL-3.0, subject to dependency review |
| Web Vault | [web-v2026.11.5](https://github.com/bitwarden/clients/releases/tag/web-v2026.11.5) | `d1b0353cbc60759b0638baaf8b37241b436d3a7f` | GPL-3.0 portions only |
| Android SDK | [source revision](https://github.com/bitwarden/sdk-internal/commit/569e77563934bc7ad4a2d685c5bce2ed0e95c398) | `569e77563934bc7ad4a2d685c5bce2ed0e95c398` | GPL-only build output required |
| Web SDK | [package](https://www.npmjs.com/package/@bitwarden/sdk-internal) `0.2.0-main.1277` | `42c83915711d555a032d577a8f6b05f1efafde8a` | GPL-3.0 declaration in pinned lockfile and installed metadata |
| Browser extension release reference | [browser-v2026.11.2](https://github.com/bitwarden/clients/releases/tag/browser-v2026.11.2) | `61d70e5541e3db02d7a426dceede0a4a4f25c8d0` | GPL-3.0 portions only |
| Desktop release reference | [desktop-v2026.11.2](https://github.com/bitwarden/clients/releases/tag/desktop-v2026.11.2) | `07abacdd9dd21011647c7b679b7ce9a6a7b725a7` | GPL-3.0 portions only |
| CLI release reference | [cli-v2026.11.2](https://github.com/bitwarden/clients/releases/tag/cli-v2026.11.2) | `18917c0e7b189e7231d073c6b28e4a3de3d212cb` | GPL-3.0 portions only |
| iOS client | [v2026.12.0-bwpm](https://github.com/bitwarden/ios/releases/tag/v2026.12.0-bwpm) | `081eafd8886c4a8b252cf8d306ce7784e5ebd940` | GPL-3.0, dependencies pending |
| Swift SDK binding | [sdk-swift](https://github.com/bitwarden/sdk-swift) | `a1344e32c2b8937bfb05c27a549b87f025a02eba` | Verify corresponding GPL source and binary |
| Backend | [Vaultwarden 1.38.0](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0) | `d9c15a57f626348db121e48341e2a4c6b56b5547` | AGPL-3.0 |
| Official server audit | [v2026.11.4](https://github.com/bitwarden/server/releases/tag/v2026.11.4) | `36b47626c1d3924dc2f5a406aa2883f04359b94d` | AGPL-3.0 portions; commercial identity dependency gate |

Vaultwarden's release notes identify the bundled Web Vault version as
2026.11.5 and require this backend version for clients at 2026.12.0 or above.
They describe V2 encryption support. This is published compatibility
information, not a successful TermiVault interoperability test.

The Android catalog pins SDK artifact `4.0.0-10849-569e7756`.
The Web lockfile declares the GPL-only `@termivault/sdk-internal`
package version `0.2.0-main.1277` with integrity:

```
sha512-KAhDHZyagcL2aNVraaesBj5KDKl+4Jqu+AJ4clkw3blCxoKhyZ3bcTkFvhOMKjrxemJFEp1xc+o1/ehHNBrfjQ==
```

Public registry metadata verified the Web SDK source commit in the table and
matched the exact lockfile integrity above. A complete SPDX inventory and
build artifact dependency closure are still required.

The Web 2026.11.5 commit is the initial coherent clients monorepo baseline.
It contains Browser/Desktop package version 2026.11.1 and CLI 2026.11.2.
The shared cipher-service source and regression test blobs are byte-identical
with Browser/Desktop 2026.11.2. Reconcile the separate platform manifests
and version metadata before platform-specific release validation.

The official server's Core project references Duende IdentityServer 7.4.6
even in its OSS configuration. Review its [licensing terms](https://docs.duendesoftware.com/general/licensing/)
before production use or distribution. Do not copy its separately licensed
modules or claim an unrestricted, verified replacement.

## Import process

1. Verify these immutable commits and signatures, advisories, license documents,
   source headers, dependency graphs and source archive integrity.
2. Create separately reviewed source snapshots and record every omission and
   modification while preserving original copyright and license notices.
3. Exclude separate commercial-license trees, irrelevant tooling, vendor
   publishing pipelines, inherited signing files and service configuration.
4. Web: prune the commercial SDK package and commercial aliases/workspace
   references before dependency installation. Do not use default commercial
   build targets; the candidate open-source self-hosted target is
   `dist:oss:selfhost`. Regenerate and audit the lockfile without restricted
   packages; inspect compiler and bundle closure.
5. Android: audit the open-source F-Droid-style build flavor and local
   GPL-only SDK build or verified corresponding source. Do not inherit
   vendor billing, push, crash-reporting credentials or signing configuration.
6. Retain the cryptographic, authentication, autofill and sync behavior.
   Replace only permitted branding and app identity surfaces as described in
   [branding](branding.md). Never change mandatory legal notices, password
   generation wordlists, or public-suffix security tables to satisfy cosmetic
   requirements.
7. Build both clients in isolation, inspect all new files and outputs,
   and test against the pinned disposable backend with synthetic accounts only.

## Licensing references

- [Upstream license overview](https://github.com/bitwarden/server/blob/main/LICENSE_FAQ.md)
- [Client license](https://github.com/bitwarden/clients/blob/d1b0353cbc60759b0638baaf8b37241b436d3a7f/LICENSE.txt)
- [SDK license](https://github.com/bitwarden/sdk-internal/blob/569e77563934bc7ad4a2d685c5bce2ed0e95c398/LICENSE)
- [Trademark guidelines](https://github.com/bitwarden/server/blob/main/TRADEMARK_GUIDELINES.md)

If the requirements of an applicable license cannot be met, stop the
import rather than removing or changing required attribution.
